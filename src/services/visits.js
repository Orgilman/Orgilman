// Үйлчлүүлэгчийн урсгал: ирэлт үүсгэх → бүртгүүлэх → дараалал → дуудах → үйлчилгээ → дуусгах.
// Алхам бүрийн цагийг (queued/called/started/ended) бүртгэж, хүлээлтийн таамаглалд ашиглана.
import { randomUUID } from 'node:crypto';
import { tx, parseJson } from '../db.js';
import { loadContext, planSteps, bestPointFor, switchSuggestion, walkMinutes } from '../engine/router.js';
import { minutesBetween, localParts, round1, comfortLevel } from '../engine/estimator.js';
import { prepTips, bestTimes } from '../engine/advisor.js';
import { audit } from './audit.js';
import { stepSegments, targetsOf, typicalTatByType, resultStatus, visitTat } from '../engine/tat.js';
import { badRequest, conflict, notFound, UUID_RE } from '../http/util.js';

const ACTIVE = ['queued', 'called', 'in_service'];
const MAX_STEPS = 12;

export function getVisit(db, orgId, visitId) {
  const v = db.prepare('SELECT * FROM visits WHERE id = ? AND org_id = ?').get(visitId, orgId);
  if (!v) throw notFound();
  return v;
}

function getSteps(db, orgId, visitId) {
  return db.prepare('SELECT * FROM visit_steps WHERE visit_id = ? AND org_id = ? ORDER BY rowid').all(visitId, orgId)
    .map((s) => ({ ...s, requires: parseJson(s.requires, []) }));
}

function validLocation(loc) {
  if (!loc || loc.floor === undefined || loc.floor === null) return null;
  const floor = Number(loc.floor);
  if (!Number.isInteger(floor) || floor < -3 || floor > 30) throw badRequest('floor буруу');
  const wing = loc.wing == null ? null : String(loc.wing).slice(0, 4).toUpperCase();
  return { floor, wing };
}

/** HIS / Эрхэм найз-аас ирсэн захиалгаар ирэлт үүсгэнэ. */
export function createVisit(db, { orgId, patientRef, scheduledAt = null, steps }, { actor, ip, now = new Date() }) {
  if (!UUID_RE.test(String(patientRef || ''))) badRequestThrow('patient_ref нь UUID байх ёстой (нэр, РД бүү илгээ)');
  if (!Array.isArray(steps) || !steps.length || steps.length > MAX_STEPS) badRequestThrow(`steps 1–${MAX_STEPS} алхам байна`);
  if (scheduledAt && Number.isNaN(Date.parse(scheduledAt))) badRequestThrow('scheduled_at буруу огноо');
  const typeByCode = new Map(db.prepare('SELECT * FROM service_types WHERE org_id = ?').all(orgId).map((t) => [t.code, t]));
  const prepared = steps.map((s, i) => {
    const type = typeByCode.get(String(s?.service_code || ''));
    if (!type) badRequestThrow(`steps[${i}].service_code тодорхойгүй`);
    const requires = Array.isArray(s.requires) ? s.requires.map(String).filter((c) => typeByCode.has(c)) : [];
    let pointId = null;
    if (s.service_point_id) {
      const p = db.prepare('SELECT * FROM service_points WHERE id = ? AND org_id = ?').get(String(s.service_point_id), orgId);
      if (!p || p.service_type_id !== type.id) badRequestThrow(`steps[${i}].service_point_id тохирохгүй`);
      pointId = p.id;
    }
    return { id: randomUUID(), typeId: type.id, requires, pointId };
  });
  const visitId = randomUUID();
  tx(db, () => {
    db.prepare(`INSERT INTO visits (id, org_id, patient_ref, status, scheduled_at, created_at)
      VALUES (?, ?, ?, 'planned', ?, ?)`).run(visitId, orgId, patientRef, scheduledAt ? new Date(scheduledAt).toISOString() : null, now.toISOString());
    const ins = db.prepare(`INSERT INTO visit_steps (id, visit_id, org_id, service_type_id, service_point_id, point_locked, requires, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`);
    for (const s of prepared) ins.run(s.id, visitId, orgId, s.typeId, s.pointId, s.pointId ? 1 : 0, JSON.stringify(s.requires));
    audit(db, { orgId, actor, action: 'create', resourceType: 'visit', resourceId: visitId, patientRef, ip, now,
      changes: { after: { status: 'planned', steps: prepared.length } } });
  });
  return visitId;
}

function badRequestThrow(msg) { throw badRequest(msg); }

function nextTicket(db, point, type, now) {
  const day = localParts(now).day;
  db.prepare(`INSERT INTO ticket_counters (service_point_id, day, last_no) VALUES (?, ?, 1)
    ON CONFLICT(service_point_id, day) DO UPDATE SET last_no = last_no + 1`).run(point.id, day);
  const { last_no } = db.prepare('SELECT last_no FROM ticket_counters WHERE service_point_id = ? AND day = ?').get(point.id, day);
  return `${type.code}-${point.room}-${String(last_no).padStart(3, '0')}`;
}

/**
 * Идэвхтэй алхам байхгүй бол дараагийн оновчтой алхмыг ачаалал багатай цэгийн дараалалд оруулна.
 * Бүх алхам дууссан бол ирэлтийг дуусгана. Транзакц дотор дуудна.
 */
function advance(db, visit, { actor, emitter, now }) {
  const steps = getSteps(db, visit.org_id, visit.id);
  if (steps.some((s) => ACTIVE.includes(s.status))) return null;
  const pending = steps.filter((s) => s.status === 'pending');
  if (!pending.length) {
    db.prepare(`UPDATE visits SET status = 'completed', completed_at = ? WHERE id = ?`).run(now.toISOString(), visit.id);
    audit(db, { orgId: visit.org_id, actor, action: 'update', resourceType: 'visit', resourceId: visit.id,
      patientRef: visit.patient_ref, now, changes: { before: { status: visit.status }, after: { status: 'completed' } } });
    emitter?.emit('visit.completed', { visit_id: visit.id, org_id: visit.org_id, patient_ref: visit.patient_ref });
    return null;
  }
  const ctx = loadContext(db, visit.org_id, now);
  const doneCodes = new Set(steps.filter((s) => s.status === 'done').map((s) => ctx.types.get(s.service_type_id).code));
  const from = visit.current_floor != null ? { floor: visit.current_floor, wing: visit.current_wing } : null;
  const plan = planSteps(ctx, pending, { doneCodes, from });
  const first = plan.order.find((o) => o.point_id);
  if (!first) return null; // бүх цэг хаалттай — ажилтан нээхэд дахин оролдоно
  const step = pending.find((s) => s.id === first.step_id);
  const point = ctx.pointsById.get(first.point_id);
  const type = ctx.types.get(step.service_type_id);
  const ticket = nextTicket(db, point, type, now);
  db.prepare(`UPDATE visit_steps SET status = 'queued', service_point_id = ?, ticket_no = ?, predicted_wait_min = ?, queued_at = ?
    WHERE id = ?`).run(point.id, ticket, first.wait_min, now.toISOString(), step.id);
  audit(db, { orgId: visit.org_id, actor, action: 'update', resourceType: 'visit_step', resourceId: step.id,
    patientRef: visit.patient_ref, now, changes: { before: { status: 'pending' }, after: { status: 'queued', point: point.id, predicted_wait_min: first.wait_min } } });
  emitter?.emit('step.queued', { visit_id: visit.id, step_id: step.id, org_id: visit.org_id, patient_ref: visit.patient_ref,
    service_code: type.code, room: point.room, floor: point.floor, ticket_no: ticket, predicted_wait_min: first.wait_min });
  return step.id;
}

/** Үйлчлүүлэгч эмнэлэгт ирж бүртгүүлэх (апп-аас QR уншуулах, эсвэл товч дарах). */
export function checkIn(db, orgId, visitId, location, { actor, ip, emitter, now = new Date() }) {
  return tx(db, () => {
    const v = getVisit(db, orgId, visitId);
    if (v.status !== 'planned') throw conflict('Ирэлт аль хэдийн бүртгэгдсэн эсвэл хаагдсан байна');
    const loc = validLocation(location);
    db.prepare(`UPDATE visits SET status = 'active', checked_in_at = ?, current_floor = ?, current_wing = ? WHERE id = ?`)
      .run(now.toISOString(), loc?.floor ?? null, loc?.wing ?? null, v.id);
    audit(db, { orgId, actor, action: 'update', resourceType: 'visit', resourceId: v.id, patientRef: v.patient_ref, ip, now,
      changes: { before: { status: 'planned' }, after: { status: 'active' } } });
    const updated = { ...v, status: 'active', current_floor: loc?.floor ?? null, current_wing: loc?.wing ?? null };
    advance(db, updated, { actor, emitter, now });
    return true;
  });
}

export function updateLocation(db, orgId, visitId, location) {
  const v = getVisit(db, orgId, visitId);
  if (v.status !== 'active' && v.status !== 'planned') throw conflict('Ирэлт идэвхгүй байна');
  const loc = validLocation(location);
  if (!loc) throw badRequest('floor заавал шаардлагатай');
  db.prepare('UPDATE visits SET current_floor = ?, current_wing = ? WHERE id = ?').run(loc.floor, loc.wing, v.id);
}

/** Чиглүүлэгчийн саналыг хүлээн авч өөр (ачаалал багатай) цэг рүү шилжих. */
export function switchPoint(db, orgId, visitId, stepId, pointId, { actor, ip, emitter, now = new Date() }) {
  return tx(db, () => {
    const v = getVisit(db, orgId, visitId);
    const step = db.prepare('SELECT * FROM visit_steps WHERE id = ? AND visit_id = ? AND org_id = ?').get(stepId, v.id, orgId);
    if (!step) throw notFound();
    if (step.status !== 'queued') throw conflict('Зөвхөн дуудагдаагүй дарааллыг шилжүүлнэ');
    if (step.point_locked) throw conflict('Энэ үйлчилгээ тодорхой өрөөнд захиалагдсан');
    const point = db.prepare('SELECT * FROM service_points WHERE id = ? AND org_id = ?').get(String(pointId), orgId);
    if (!point || point.service_type_id !== step.service_type_id || !point.is_open || point.id === step.service_point_id) {
      throw badRequest('Шилжих боломжгүй цэг');
    }
    const ctx = loadContext(db, orgId, now);
    const from = v.current_floor != null ? { floor: v.current_floor, wing: v.current_wing } : null;
    const best = bestPointFor(ctx, step.service_type_id, from, { lockedPointId: point.id });
    const type = ctx.types.get(step.service_type_id);
    const ticket = nextTicket(db, point, type, now);
    // Шинэ цэгийн дарааллын төгсгөлд орно (бусдад шударга)
    db.prepare(`UPDATE visit_steps SET service_point_id = ?, ticket_no = ?, queued_at = ?, predicted_wait_min = ? WHERE id = ?`)
      .run(point.id, ticket, now.toISOString(), round1(best.wait), step.id);
    audit(db, { orgId, actor, action: 'update', resourceType: 'visit_step', resourceId: step.id, patientRef: v.patient_ref, ip, now,
      changes: { before: { point: step.service_point_id }, after: { point: point.id } } });
    emitter?.emit('step.rerouted', { visit_id: v.id, step_id: step.id, org_id: orgId, patient_ref: v.patient_ref, room: point.room, ticket_no: ticket });
    return true;
  });
}

export function cancelVisit(db, orgId, visitId, { actor, ip, now = new Date() }) {
  return tx(db, () => {
    const v = getVisit(db, orgId, visitId);
    if (v.status === 'completed' || v.status === 'cancelled') throw conflict('Ирэлт аль хэдийн хаагдсан');
    db.prepare(`UPDATE visit_steps SET status = 'skipped' WHERE visit_id = ? AND status IN ('pending','queued','called')`).run(v.id);
    db.prepare(`UPDATE visits SET status = 'cancelled', completed_at = ? WHERE id = ?`).run(now.toISOString(), v.id);
    audit(db, { orgId, actor, action: 'update', resourceType: 'visit', resourceId: v.id, patientRef: v.patient_ref, ip, now,
      changes: { before: { status: v.status }, after: { status: 'cancelled' } } });
  });
}

const TRANSITIONS = {
  call: { from: ['queued'], to: 'called', stamp: 'called_at', event: 'step.called' },
  start: { from: ['queued', 'called'], to: 'in_service', stamp: 'started_at', event: 'step.started' },
  finish: { from: ['in_service'], to: 'done', stamp: 'ended_at', event: 'step.finished' },
  skip: { from: ['queued', 'called'], to: 'skipped', stamp: 'ended_at', event: 'step.skipped' },
};

/** Ажилтны үйлдэл: дуудах, эхлүүлэх, дуусгах, ирээгүй гэж алгасах. */
export function staffTransition(db, orgId, stepId, action, { actor, ip, emitter, now = new Date() }) {
  const t = TRANSITIONS[action];
  if (!t) throw badRequest('Тодорхойгүй үйлдэл');
  return tx(db, () => {
    const step = db.prepare('SELECT * FROM visit_steps WHERE id = ? AND org_id = ?').get(stepId, orgId);
    if (!step) throw notFound();
    if (!t.from.includes(step.status)) throw conflict(`Төлөв «${step.status}» үед «${action}» хийх боломжгүй`);
    const iso = now.toISOString();
    // TAT зөв гарахын тулд цагийн дараалал алдагдахгүй (HIS хоцорч илгээсэн үед ч)
    const last = [step.queued_at, step.called_at, step.started_at].filter(Boolean).sort().at(-1);
    if (last && iso < last) throw badRequest('Үйл явдлын цаг өмнөх үйл явдлаас эрт байна');
    const extra = action === 'start' && !step.called_at ? ', called_at = @iso' : '';
    db.prepare(`UPDATE visit_steps SET status = @to, ${t.stamp} = @iso${extra} WHERE id = @id`).run({ to: t.to, iso, id: step.id });
    const visit = getVisit(db, orgId, step.visit_id);
    audit(db, { orgId, actor, action: 'update', resourceType: 'visit_step', resourceId: step.id, patientRef: visit.patient_ref, ip, now,
      changes: { before: { status: step.status }, after: { status: t.to } } });
    const point = step.service_point_id ? db.prepare('SELECT room, floor FROM service_points WHERE id = ?').get(step.service_point_id) : null;
    emitter?.emit(t.event, { visit_id: visit.id, step_id: step.id, org_id: orgId, patient_ref: visit.patient_ref,
      ticket_no: step.ticket_no, room: point?.room ?? null, floor: point?.floor ?? null });
    if (t.to === 'done' || t.to === 'skipped') {
      // Үйлчлүүлэгч үйлчилгээ авсан өрөөнд байгаа гэж байршлыг шинэчилнэ
      if (point && t.to === 'done') db.prepare('UPDATE visits SET current_floor = ? , current_wing = (SELECT wing FROM service_points WHERE id = ?) WHERE id = ?').run(point.floor, step.service_point_id, visit.id);
      const fresh = getVisit(db, orgId, visit.id);
      if (fresh.status === 'active') advance(db, fresh, { actor: { type: 'system', id: 'router' }, emitter, now });
    }
    return true;
  });
}

/**
 * Хариу баталгаажсан (LIS/HIS-ээс, эсвэл ажилтан). Зөвхөн хариутай үйлчилгээнд (result_target_min тохируулсан).
 * Хариуны утга энэ системд ирэхгүй — зөвхөн «бэлэн болсон» цаг.
 */
export function markResultReady(db, orgId, stepId, { actor, ip, emitter, now = new Date() }) {
  return tx(db, () => {
    const step = db.prepare('SELECT * FROM visit_steps WHERE id = ? AND org_id = ?').get(stepId, orgId);
    if (!step) throw notFound();
    const type = db.prepare('SELECT * FROM service_types WHERE id = ?').get(step.service_type_id);
    if (targetsOf(type).result_target_min == null) throw conflict('Энэ үйлчилгээ хариугүй');
    if (step.status !== 'done') throw conflict('Үйлчилгээ дуусаагүй байна');
    if (step.result_ready_at) throw conflict('Хариу аль хэдийн бүртгэгдсэн');
    const iso = now.toISOString();
    if (iso < step.ended_at) throw badRequest('Хариуны цаг үйлчилгээ дуусахаас эрт байна');
    db.prepare('UPDATE visit_steps SET result_ready_at = ? WHERE id = ?').run(iso, step.id);
    const visit = getVisit(db, orgId, step.visit_id);
    const tat = stepSegments({ ...step, result_ready_at: iso }, now).result_min;
    audit(db, { orgId, actor, action: 'update', resourceType: 'visit_step', resourceId: step.id, patientRef: visit.patient_ref, ip, now,
      changes: { before: { result_ready_at: null }, after: { result_ready_at: iso } } });
    emitter?.emit('step.result_ready', { visit_id: visit.id, step_id: step.id, org_id: orgId, patient_ref: visit.patient_ref,
      service_code: type.code, result_tat_min: tat, within_target: tat <= type.result_target_min });
    return { result_ready_at: iso, result_min: tat };
  });
}

/** Ажилтан цэгийг нээх/хаах, ажилтны тоог өөрчлөх. Хаахад дарааллыг бусад цэг рүү автоматаар шилжүүлнэ. */
export function updatePoint(db, orgId, pointId, body, { actor, ip, emitter, now = new Date() }) {
  return tx(db, () => {
    const p = db.prepare('SELECT * FROM service_points WHERE id = ? AND org_id = ?').get(pointId, orgId);
    if (!p) throw notFound();
    const next = { ...p };
    if (body.is_open !== undefined) next.is_open = body.is_open ? 1 : 0;
    if (body.staff_count !== undefined) {
      const n = Number(body.staff_count);
      if (!Number.isInteger(n) || n < 0 || n > 20) throw badRequest('staff_count 0–20');
      next.staff_count = n;
    }
    db.prepare('UPDATE service_points SET is_open = ?, staff_count = ? WHERE id = ?').run(next.is_open, next.staff_count, p.id);
    audit(db, { orgId, actor, action: 'update', resourceType: 'service_point', resourceId: p.id, ip, now,
      changes: { before: { is_open: p.is_open, staff_count: p.staff_count }, after: { is_open: next.is_open, staff_count: next.staff_count } } });
    let moved = 0;
    if (!next.is_open || next.staff_count === 0) {
      const queued = db.prepare(`SELECT * FROM visit_steps WHERE service_point_id = ? AND status = 'queued' AND point_locked = 0 ORDER BY queued_at`).all(p.id);
      for (const s of queued) {
        const ctx = loadContext(db, orgId, now);
        const v = getVisit(db, orgId, s.visit_id);
        const from = v.current_floor != null ? { floor: v.current_floor, wing: v.current_wing } : null;
        const best = bestPointFor(ctx, s.service_type_id, from);
        if (!best || best.point.id === p.id) continue;
        const ticket = nextTicket(db, best.point, ctx.types.get(s.service_type_id), now);
        // queued_at хэвээр — аль хэдийн хүлээсэн хүн шинэ цэгт түрүүлнэ
        db.prepare('UPDATE visit_steps SET service_point_id = ?, ticket_no = ? WHERE id = ?').run(best.point.id, ticket, s.id);
        audit(db, { orgId, actor: { type: 'system', id: 'router' }, action: 'update', resourceType: 'visit_step', resourceId: s.id,
          patientRef: v.patient_ref, now, changes: { before: { point: p.id }, after: { point: best.point.id } } });
        emitter?.emit('step.rerouted', { visit_id: v.id, step_id: s.id, org_id: orgId, patient_ref: v.patient_ref, room: best.point.room, ticket_no: ticket });
        moved++;
      }
    } else {
      // Цэг нээгдсэн: цэг олдохгүй байсан идэвхтэй ирэлтүүдийг дахин чиглүүлнэ
      const stuck = db.prepare(`SELECT * FROM visits v WHERE v.org_id = ? AND v.status = 'active'
        AND NOT EXISTS (SELECT 1 FROM visit_steps s WHERE s.visit_id = v.id AND s.status IN ('queued','called','in_service'))`).all(orgId);
      for (const v of stuck) advance(db, v, { actor: { type: 'system', id: 'router' }, emitter, now });
    }
    return { moved };
  });
}

// ───────────────────────── Хөтчийн (guide) мэдээлэл ─────────────────────────

function pointView(p) {
  return p ? { id: p.id, name: p.name, room: p.room, floor: p.floor, wing: p.wing } : null;
}

/** Эрхэм найз апп-д харуулах бүх мэдээллийг нэг дор бэлтгэнэ (өмнө / явц / дараа). */
export function buildGuide(db, orgId, visitId, now = new Date()) {
  const v = getVisit(db, orgId, visitId);
  const steps = getSteps(db, orgId, v.id);
  const ctx = loadContext(db, orgId, now);
  const from = v.current_floor != null ? { floor: v.current_floor, wing: v.current_wing } : null;
  const typeName = (s) => ctx.types.get(s.service_type_id)?.name;
  const survey = db.prepare('SELECT id, created_at FROM surveys WHERE visit_id = ?').get(v.id);
  const typical = typicalTatByType(db, orgId, now);

  const phase = v.status === 'planned' ? 'pre'
    : v.status === 'active' ? 'in'
      : v.status === 'completed' && !survey ? 'post' : 'closed';

  const completed = steps.filter((s) => s.status === 'done' || s.status === 'skipped').map((s) => {
    const type = ctx.types.get(s.service_type_id);
    const seg = stepSegments(s, now);
    return {
      step_id: s.id, service: type.name, service_code: type.code, status: s.status,
      point: pointView(ctx.pointsById.get(s.service_point_id)),
      // хүлээлт = дараалалд орсноос үйлчилгээ эхлэх хүртэл (дуудлагын дараах алхалтыг оруулаад)
      wait_min: s.started_at && s.queued_at ? round1(minutesBetween(s.queued_at, s.started_at)) : null,
      service_min: seg.service_min,
      tat: { wait_min: seg.wait_min, response_min: seg.response_min, service_min: seg.service_min, total_min: seg.total_min,
        target_min: targetsOf(type).tat_target_min, typical_min: typical.get(type.id)?.median_total_min ?? null },
      result: resultStatus(s, type, typical.get(type.id), now),
    };
  });

  const result = {
    visit: {
      id: v.id, status: v.status, scheduled_at: v.scheduled_at, checked_in_at: v.checked_in_at, completed_at: v.completed_at,
      elapsed_min: v.checked_in_at ? round1(minutesBetween(v.checked_in_at, v.completed_at || now)) : null,
      location: from,
    },
    phase,
    generated_at: now.toISOString(),
    current: null, upcoming: [], completed, alerts: [], pre: null, survey: null,
  };

  // Одоогийн алхам
  const cur = steps.find((s) => ACTIVE.includes(s.status));
  let startOffset = 0;
  if (cur) {
    const load = ctx.loads.get(cur.service_point_id);
    const point = ctx.pointsById.get(cur.service_point_id);
    const type = ctx.types.get(cur.service_type_id);
    const pos = load.startByStep.get(cur.id);
    const walk = walkMinutes(from, point);
    const rawWait = cur.status === 'in_service' ? 0 : (pos?.minutes ?? 0);
    const pointClosed = !Number.isFinite(rawWait);
    const waitMin = pointClosed ? 0 : round1(rawWait);
    const remainingService = cur.status === 'in_service'
      ? Math.max(load.avg_service_min - minutesBetween(cur.started_at, now), load.avg_service_min * 0.15)
      : load.avg_service_min;
    startOffset = round1(Math.max(waitMin, cur.status === 'in_service' ? 0 : walk) + remainingService);
    const freeMinutes = cur.status === 'queued' ? Math.max(0, Math.floor(waitMin - walk - 3)) : 0;
    let message;
    if (pointClosed) {
      message = `${point.room} тоот түр хаагдсан байна. Ажилтан таныг өөр өрөөнд шилжүүлэх хүртэл түр хүлээнэ үү.`;
      result.alerts.push({ type: 'point_closed', message });
    } else if (cur.status === 'called') {
      message = `Таныг дуудаж байна! ${point.floor}-р давхрын ${point.room} тоот (${point.name}) руу орно уу.`;
      result.alerts.push({ type: 'called', message });
    } else if (cur.status === 'in_service') {
      message = `${type.name} үйлчилгээ явагдаж байна. Ойролцоогоор ${Math.ceil(remainingService)} минут.`;
    } else if (freeMinutes >= 5) {
      message = `Таны ээлж ойролцоогоор ${Math.round(waitMin)} минутын дараа. Та ${freeMinutes} минут чөлөөтэй — `
        + `${point.floor}-р давхрын ${point.room} тоот руу ээлжээсээ ${Math.ceil(walk) + 3} минутын өмнө хөдлөөрэй. Ээлж ойртоход мэдэгдэнэ.`;
    } else {
      message = `${point.floor}-р давхрын ${point.room} тоот (${point.name}) руу очно уу. Таны өмнө ${pos?.ahead ?? 0} хүн байна.`;
    }
    result.current = {
      step_id: cur.id, service: type.name, service_code: type.code, status: cur.status, ticket_no: cur.ticket_no,
      point: pointView(point), ahead: pos?.ahead ?? 0, wait_min: waitMin, walk_min: walk,
      comfort: comfortLevel(pointClosed ? Infinity : waitMin, type.comfort_minutes), free_minutes: freeMinutes,
      expected_service_min: round1(remainingService), message,
      switch_suggestion: switchSuggestion(ctx, cur, from),
      // TAT: энэ үйлчилгээнд одоог хүртэл зарцуулсан + дуусах хүртэл үлдсэн
      tat: {
        elapsed_min: stepSegments(cur, now).elapsed_min,
        expected_total_min: round1((stepSegments(cur, now).elapsed_min || 0) + startOffset),
        target_min: targetsOf(type).tat_target_min,
        typical_min: typical.get(type.id)?.median_total_min ?? null,
        result_expected_min: targetsOf(type).result_target_min == null ? null
          : (typical.get(type.id)?.median_result_min ?? targetsOf(type).result_target_min),
      },
    };
  }

  // Үлдсэн алхмуудын оновчтой дараалал
  const pending = steps.filter((s) => s.status === 'pending');
  const doneCodes = new Set(steps.filter((s) => s.status === 'done').map((s) => ctx.types.get(s.service_type_id).code));
  const curPoint = cur ? ctx.pointsById.get(cur.service_point_id) : null;
  const plan = planSteps(ctx, pending, { doneCodes, from: curPoint || from, startOffset });
  result.upcoming = plan.order.map((o) => {
    const type = ctx.types.get(o.service_type_id);
    const load = o.point_id ? ctx.loads.get(o.point_id) : null;
    return {
      step_id: o.step_id, service: type.name, service_code: type.code,
      point: pointView(ctx.pointsById.get(o.point_id)), available: !!o.point_id,
      eta_min: o.start_offset_min, wait_min: o.wait_min ?? null, service_min: o.service_min ?? null,
      tat_min: o.end_offset_min != null && o.point_id ? round1(o.end_offset_min - (o.start_offset_min - Math.max(o.wait_min, o.walk_min))) : null,
      typical_tat_min: typical.get(type.id)?.median_total_min ?? null,
      comfort: load ? comfortLevel(load._waitNew, type.comfort_minutes) : comfortLevel(Infinity, 0),
    };
  });
  result.estimated_remaining_min = plan.total_min;

  if (phase === 'pre') {
    const typeIds = steps.map((s) => s.service_type_id);
    result.pre = {
      tips: prepTips(ctx, typeIds),
      best_times: bestTimes(ctx, typeIds, { scheduledAt: v.scheduled_at }),
      estimated_total_if_now_min: plan.total_min,
      services_now: [...new Set(typeIds)].map((tid) => {
        const type = ctx.types.get(tid);
        const pts = (ctx.pointsByType.get(tid) || []).map((p) => ctx.loads.get(p.id)).filter((l) => l.is_open);
        const minWait = pts.length ? Math.min(...pts.map((l) => l._waitNew)) : Infinity;
        const ty = typical.get(tid);
        return { service: type.name, service_code: type.code, open_points: pts.length,
          waiting: pts.reduce((s, l) => s + l.waiting, 0),
          typical_tat_min: ty?.median_total_min ?? null, p90_tat_min: ty?.p90_total_min ?? null,
          typical_result_min: targetsOf(type).result_target_min == null ? null : (ty?.median_result_min ?? targetsOf(type).result_target_min),
          min_wait_min: Number.isFinite(minWait) ? round1(minWait) : null, comfort: comfortLevel(minWait, type.comfort_minutes) };
      }),
    };
  }

  // Ирэлтийн TAT хураангуй ба хариуны төлөв (явц / дараа / хаагдсан)
  if (phase !== 'pre') {
    const vt = visitTat(db, orgId, v, now, { typical });
    result.tat = {
      total_min: vt.total_min, wait_min: vt.wait_min, response_min: vt.response_min, service_min: vt.service_min,
      other_min: vt.other_min, results_pending: vt.results_pending, results_ready: vt.results_ready,
    };
    result.results = completed.filter((c) => c.result).map((c) => ({ step_id: c.step_id, service: c.service, ...c.result }));
  }

  if (phase === 'post' || phase === 'closed') {
    result.survey = {
      submitted: !!survey,
      steps: completed.filter((c) => c.status === 'done').map((c) => ({ step_id: c.step_id, service: c.service })),
      tags: SURVEY_TAGS,
    };
  }
  return result;
}

export const SURVEY_TAGS = [
  'Хүлээлт богино байсан', 'Хүлээлт урт байсан', 'Ажилтан эелдэг', 'Чиглүүлэг ойлгомжтой',
  'Өрөөгөө олоход хэцүү', 'Цэвэр цэмцгэр', 'Мэдээлэл дутуу', 'Хурдан шуурхай',
];

/** Олон нийтэд нээлттэй ачааллын тойм (Эрхэм найз нүүр хуудасны виджет). Өвчтөний мэдээлэлгүй. */
export function publicLoad(db, orgId, now = new Date()) {
  const org = db.prepare('SELECT id, name FROM organizations WHERE id = ?').get(orgId);
  if (!org) throw notFound();
  const ctx = loadContext(db, orgId, now);
  return {
    org: { id: org.id, name: org.name },
    generated_at: now.toISOString(),
    services: [...ctx.types.values()].map((t) => {
      const loads = (ctx.pointsByType.get(t.id) || []).map((p) => ctx.loads.get(p.id)).filter((l) => l.is_open);
      const minWait = loads.length ? Math.min(...loads.map((l) => l._waitNew)) : Infinity;
      return {
        code: t.code, name: t.name, open_points: loads.length, waiting: loads.reduce((s, l) => s + l.waiting, 0),
        min_wait_min: Number.isFinite(minWait) ? round1(minWait) : null, comfort: comfortLevel(minWait, t.comfort_minutes),
      };
    }),
  };
}

/** Ажилтны самбар: цэг бүрийн ачаалал, дараалал (зөвхөн тасалбарын дугаар — нэргүй). */
export function staffBoard(db, orgId, now = new Date()) {
  const ctx = loadContext(db, orgId, now);
  const rows = db.prepare(`SELECT id, service_point_id, status, ticket_no, queued_at, called_at, started_at, point_locked
    FROM visit_steps WHERE org_id = ? AND status IN ('queued','called','in_service')`).all(orgId);
  return {
    generated_at: now.toISOString(),
    points: ctx.points.map((p) => {
      const load = ctx.loads.get(p.id);
      const type = ctx.types.get(p.service_type_id);
      const mine = rows.filter((r) => r.service_point_id === p.id);
      return {
        ...pointView(p), service: type.name, service_code: type.code, is_open: !!p.is_open, staff_count: p.staff_count,
        avg_service_min: load.avg_service_min, wait_new_min: load.wait_new_min, comfort: load.comfort,
        tat_target_min: targetsOf(type).tat_target_min,
        in_service: mine.filter((r) => r.status === 'in_service').map((r) => {
          const tatSoFar = round1(minutesBetween(r.queued_at, now));
          return { step_id: r.id, ticket_no: r.ticket_no, elapsed_min: round1(minutesBetween(r.started_at, now)),
            tat_so_far_min: tatSoFar, over_target: tatSoFar > targetsOf(type).tat_target_min,
            over_service: minutesBetween(r.started_at, now) > load.avg_service_min * 1.5 };
        }),
        queue: load.queue.map((id) => {
          const r = mine.find((x) => x.id === id);
          const waited = round1(minutesBetween(r.queued_at, now));
          const est = round1(load.startByStep.get(id).minutes);
          return { step_id: id, ticket_no: r.ticket_no, status: r.status, locked: !!r.point_locked,
            waited_min: waited, est_start_min: est,
            // хүлээсэн + үлдсэн хүлээлт + үйлчилгээ > TAT зорилт бол эрт анхааруулна
            at_risk: waited + (Number.isFinite(est) ? est : 0) + load.avg_service_min > targetsOf(type).tat_target_min };
        }),
      };
    }),
  };
}
