// Turnaround time (TAT) — үйлчилгээнд зарцуулсан хугацааг үйлчилгээ бүрээр тооцно.
//
// Нэг алхмын (үйлчилгээний) хугацааны хэсгүүд:
//
//   queued_at ──wait──> called_at ──response──> started_at ──service──> ended_at ──result──> result_ready_at
//   └───────────────────────── step TAT (total) ─────────────────────────┘
//
//   wait      — дараалалд хүлээсэн (дуудагдах хүртэл)
//   response  — дуудагдсанаас өрөөнд орж үйлчилгээ эхлэх хүртэл (алхалт, хоцролт)
//   service   — үйлчилгээ үзүүлсэн хугацаа
//   total     — үйлчлүүлэгчийн тухайн үйлчилгээнд зарцуулсан нийт хугацаа (TAT)
//   result    — хариу гарах хугацаа (шинжилгээ, дүрс оношилгоо). HIS/LIS хариуг баталгаажуулахад бүртгэнэ
//
// Ирэлтийн түвшинд: visit TAT = бүртгүүлснээс бүх үйлчилгээ дуусах хүртэл;
//   other = visit TAT − Σ step total (үйлчилгээ хооронд шилжих, төлбөр хүлээх гэх мэт).
import { minutesBetween, localParts, round1 } from './estimator.js';

export const SEGMENTS = ['wait_min', 'response_min', 'service_min', 'total_min', 'result_min'];

const span = (a, b) => (a && b ? round1(Math.max(0, minutesBetween(a, b))) : null);

/** Нэг алхмын TAT хэсгүүд. Дуусаагүй алхамд elapsed_min (одоог хүртэл) өгнө. */
export function stepSegments(s, now = new Date()) {
  const startedOrCalled = s.called_at || s.started_at;
  return {
    wait_min: span(s.queued_at, startedOrCalled),
    response_min: s.started_at ? (s.called_at ? span(s.called_at, s.started_at) : 0) : null,
    service_min: span(s.started_at, s.ended_at),
    total_min: span(s.queued_at, s.ended_at),
    result_min: span(s.ended_at, s.result_ready_at),
    elapsed_min: s.queued_at && !s.ended_at ? span(s.queued_at, now) : null,
  };
}

/** Үйлчилгээний төрлийн TAT зорилт. Тохируулаагүй бол тухтай хүлээлт + үндсэн үйлчилгээний хугацаа. */
export function targetsOf(type) {
  return {
    tat_target_min: type.tat_target_min ?? round1(type.comfort_minutes + type.default_minutes),
    result_target_min: type.result_target_min ?? null,
  };
}

export function percentile(values, p) {
  const xs = values.filter((v) => v != null && Number.isFinite(v)).sort((a, b) => a - b);
  if (!xs.length) return null;
  const idx = (xs.length - 1) * p;
  const lo = Math.floor(idx); const hi = Math.ceil(idx);
  return round1(xs[lo] + (xs[hi] - xs[lo]) * (idx - lo));
}

export function summarize(values) {
  const xs = values.filter((v) => v != null && Number.isFinite(v));
  if (!xs.length) return { n: 0, avg: null, median: null, p90: null, max: null };
  return {
    n: xs.length,
    avg: round1(xs.reduce((a, b) => a + b, 0) / xs.length),
    median: percentile(xs, 0.5),
    p90: percentile(xs, 0.9),
    max: round1(Math.max(...xs)),
  };
}

const pct = (part, whole) => (whole ? Math.round((100 * part) / whole) : null);

/** Үйлчилгээний төрөл бүрийн ердийн TAT (сүүлийн 28 хоног) — мобайлд «ихэвчлэн ~X мин» гэж харуулна. */
export function typicalTatByType(db, orgId, now = new Date()) {
  const since = new Date(now.getTime() - 28 * 86400000).toISOString();
  const rows = db.prepare(`SELECT service_type_id, queued_at, called_at, started_at, ended_at, result_ready_at
    FROM visit_steps WHERE org_id = ? AND status = 'done' AND ended_at >= ? AND queued_at IS NOT NULL`).all(orgId, since);
  const by = new Map();
  for (const r of rows) {
    if (!by.has(r.service_type_id)) by.set(r.service_type_id, { total: [], result: [], service: [] });
    const seg = stepSegments(r, now);
    const b = by.get(r.service_type_id);
    b.total.push(seg.total_min); b.service.push(seg.service_min);
    if (seg.result_min != null) b.result.push(seg.result_min);
  }
  const out = new Map();
  for (const [typeId, b] of by) {
    out.set(typeId, {
      n: b.total.length,
      median_total_min: percentile(b.total, 0.5), p90_total_min: percentile(b.total, 0.9),
      median_service_min: percentile(b.service, 0.5),
      median_result_min: percentile(b.result, 0.5), p90_result_min: percentile(b.result, 0.9),
    });
  }
  return out;
}

/** Хариуны төлөв (мобайл, HIS). Хариугүй үйлчилгээнд null. */
export function resultStatus(step, type, typical, now = new Date()) {
  const { result_target_min: target } = targetsOf(type);
  if (target == null || step.status !== 'done' || !step.ended_at) return null;
  if (step.result_ready_at) {
    const tat = span(step.ended_at, step.result_ready_at);
    return { status: 'ready', ready_at: step.result_ready_at, result_min: tat, target_min: target, within_target: tat <= target };
  }
  const expectMin = typical?.median_result_min ?? target;
  const ended = new Date(step.ended_at).getTime();
  const expectedAt = new Date(ended + expectMin * 60000);
  const sinceEnd = (now.getTime() - ended) / 60000;
  return {
    status: 'pending', expected_at: expectedAt.toISOString(),
    expected_in_min: Math.max(0, Math.round(expectMin - sinceEnd)),
    target_min: target, overdue: sinceEnd > target,
  };
}

/**
 * HIS / удирдлагын TAT тайлан: үйлчилгээ бүр, өрөө бүр, цаг тутам, өдөр тутам, ирэлтийн түвшин, хэтэрсэн тохиолдлууд.
 * Өвчтөний мэдээлэлгүй — зөвхөн тасалбарын дугаар, өрөө.
 */
export function tatReport(db, orgId, { days = 7, serviceCode = null } = {}, now = new Date()) {
  const d = Math.min(Math.max(Number(days) || 7, 1), 90);
  const since = new Date(now.getTime() - d * 86400000).toISOString();
  const types = db.prepare('SELECT * FROM service_types WHERE org_id = ? ORDER BY priority DESC, name').all(orgId)
    .filter((t) => !serviceCode || t.code === serviceCode);
  const points = new Map(db.prepare('SELECT id, name, room, service_type_id FROM service_points WHERE org_id = ?').all(orgId).map((p) => [p.id, p]));
  const rows = db.prepare(`SELECT id, visit_id, service_type_id, service_point_id, ticket_no, queued_at, called_at, started_at, ended_at, result_ready_at
    FROM visit_steps WHERE org_id = ? AND status = 'done' AND ended_at >= ? AND queued_at IS NOT NULL`).all(orgId, since);
  // Хариу хүлээгдэж буй (сүүлийн 2 хоног) — лаборатори, оношилгооны ажлын жагсаалт
  const pendingResults = db.prepare(`SELECT id, service_type_id, service_point_id, ticket_no, ended_at FROM visit_steps
    WHERE org_id = ? AND status = 'done' AND result_ready_at IS NULL AND ended_at >= ? ORDER BY ended_at`)
    .all(orgId, new Date(now.getTime() - 2 * 86400000).toISOString());

  const services = [];
  const outliers = [];
  for (const t of types) {
    const tg = targetsOf(t);
    const mine = rows.filter((r) => r.service_type_id === t.id).map((r) => ({ ...r, seg: stepSegments(r, now) }));
    const seg = (k) => mine.map((r) => r.seg[k]);
    const totals = seg('total_min');
    const results = seg('result_min').filter((x) => x != null);
    const hours = [];
    for (let h = 8; h <= 17; h++) {
      const xs = mine.filter((r) => localParts(r.queued_at).hour === h).map((r) => r.seg.total_min);
      hours.push({ hour: h, n: xs.length, median_total_min: percentile(xs, 0.5) });
    }
    const daysMap = new Map();
    for (const r of mine) {
      const day = localParts(r.queued_at).day;
      if (!daysMap.has(day)) daysMap.set(day, []);
      daysMap.get(day).push(r.seg.total_min);
    }
    const byPoint = [...points.values()].filter((p) => p.service_type_id === t.id).map((p) => {
      const pr = mine.filter((r) => r.service_point_id === p.id);
      const tot = pr.map((r) => r.seg.total_min);
      return {
        point_id: p.id, room: p.room, name: p.name, n: pr.length,
        median_wait_min: percentile(pr.map((r) => r.seg.wait_min), 0.5),
        median_service_min: percentile(pr.map((r) => r.seg.service_min), 0.5),
        median_total_min: percentile(tot, 0.5), p90_total_min: percentile(tot, 0.9),
        within_target_pct: pct(tot.filter((x) => x <= tg.tat_target_min).length, tot.length),
      };
    });
    const pend = pendingResults.filter((r) => r.service_type_id === t.id);
    services.push({
      code: t.code, name: t.name, ...tg,
      n: mine.length,
      wait: summarize(seg('wait_min')),
      response: summarize(seg('response_min')),
      service: summarize(seg('service_min')),
      total: summarize(totals),
      within_target_pct: pct(totals.filter((x) => x <= tg.tat_target_min).length, totals.length),
      result: tg.result_target_min == null ? null : {
        ...summarize(results),
        within_target_pct: pct(results.filter((x) => x <= tg.result_target_min).length, results.length),
        pending: pend.length,
        overdue: pend.filter((r) => (now.getTime() - new Date(r.ended_at).getTime()) / 60000 > tg.result_target_min).length,
      },
      by_hour: hours,
      by_day: [...daysMap.entries()].sort().map(([day, xs]) => ({ day, n: xs.length, median_total_min: percentile(xs, 0.5) })),
      by_point: byPoint,
    });
    for (const r of mine) {
      if (r.seg.total_min > tg.tat_target_min) {
        outliers.push({ step_id: r.id, ticket_no: r.ticket_no, service: t.name, code: t.code,
          room: points.get(r.service_point_id)?.room ?? null, total_min: r.seg.total_min, target_min: tg.tat_target_min,
          ratio: round1(r.seg.total_min / tg.tat_target_min), at: r.queued_at });
      }
    }
  }
  outliers.sort((a, b) => b.ratio - a.ratio);

  const typeById = new Map(types.map((t) => [t.id, t]));
  const pendingList = pendingResults
    .filter((r) => typeById.has(r.service_type_id) && targetsOf(typeById.get(r.service_type_id)).result_target_min != null)
    .map((r) => {
      const t = typeById.get(r.service_type_id);
      const waiting = span(r.ended_at, now);
      const target = targetsOf(t).result_target_min;
      return { step_id: r.id, ticket_no: r.ticket_no, service: t.name, code: t.code, room: points.get(r.service_point_id)?.room ?? null,
        ended_at: r.ended_at, waiting_min: waiting, target_min: target, overdue: waiting > target };
    })
    .sort((a, b) => (b.waiting_min / b.target_min) - (a.waiting_min / a.target_min));

  // Ирэлтийн түвшин
  const visits = db.prepare(`SELECT id, checked_in_at, completed_at FROM visits
    WHERE org_id = ? AND status = 'completed' AND completed_at >= ? AND checked_in_at IS NOT NULL`).all(orgId, since);
  const stepsByVisit = new Map();
  for (const r of rows) {
    if (!stepsByVisit.has(r.visit_id)) stepsByVisit.set(r.visit_id, []);
    stepsByVisit.get(r.visit_id).push(stepSegments(r, now));
  }
  const vt = visits.map((v) => {
    const total = span(v.checked_in_at, v.completed_at);
    const st = stepsByVisit.get(v.id) || [];
    const sum = (k) => st.reduce((a, s) => a + (s[k] || 0), 0);
    return { total, wait: sum('wait_min'), response: sum('response_min'), service: sum('service_min'), other: Math.max(0, total - sum('total_min')) };
  });
  const avgOf = (k) => (vt.length ? round1(vt.reduce((a, v) => a + v[k], 0) / vt.length) : null);
  const avgTotal = avgOf('total');

  return {
    period_days: d,
    generated_at: now.toISOString(),
    visit: {
      completed: vt.length,
      total: summarize(vt.map((v) => v.total)),
      breakdown_avg_min: { wait: avgOf('wait'), response: avgOf('response'), service: avgOf('service'), other: avgOf('other') },
      breakdown_pct: avgTotal ? {
        wait: pct(avgOf('wait'), avgTotal), response: pct(avgOf('response'), avgTotal),
        service: pct(avgOf('service'), avgTotal), other: pct(avgOf('other'), avgTotal),
      } : null,
    },
    services,
    outliers: outliers.slice(0, 20),
    pending_results: pendingList.slice(0, 50),
  };
}

/** Нэг ирэлтийн TAT (HIS-ийн өвчний түүх / мобайлын хураангуй). */
export function visitTat(db, orgId, visit, now = new Date(), { typical = typicalTatByType(db, orgId, now) } = {}) {
  const types = new Map(db.prepare('SELECT * FROM service_types WHERE org_id = ?').all(orgId).map((t) => [t.id, t]));
  const steps = db.prepare(`SELECT s.*, p.room FROM visit_steps s LEFT JOIN service_points p ON p.id = s.service_point_id
    WHERE s.visit_id = ? AND s.org_id = ? ORDER BY COALESCE(s.queued_at, '9999'), s.rowid`).all(visit.id, orgId);
  const items = steps.map((s) => {
    const t = types.get(s.service_type_id);
    const seg = stepSegments(s, now);
    const tg = targetsOf(t);
    return {
      step_id: s.id, code: t.code, service: t.name, status: s.status, room: s.room, ticket_no: s.ticket_no,
      queued_at: s.queued_at, called_at: s.called_at, started_at: s.started_at, ended_at: s.ended_at, result_ready_at: s.result_ready_at,
      ...seg, ...tg,
      within_target: seg.total_min == null ? null : seg.total_min <= tg.tat_target_min,
      typical_total_min: typical.get(t.id)?.median_total_min ?? null,
      result: resultStatus(s, t, typical.get(t.id), now),
    };
  });
  const done = items.filter((i) => i.total_min != null);
  const sum = (k) => round1(done.reduce((a, i) => a + (i[k] || 0), 0));
  const total = visit.checked_in_at ? span(visit.checked_in_at, visit.completed_at || now) : null;
  return {
    visit_id: visit.id, status: visit.status, checked_in_at: visit.checked_in_at, completed_at: visit.completed_at,
    total_min: total,
    wait_min: sum('wait_min'), response_min: sum('response_min'), service_min: sum('service_min'),
    other_min: total == null ? null : round1(Math.max(0, total - sum('total_min') - (items.find((i) => i.elapsed_min != null)?.elapsed_min || 0))),
    results_pending: items.filter((i) => i.result?.status === 'pending').length,
    results_ready: items.filter((i) => i.result?.status === 'ready').length,
    steps: items,
  };
}
