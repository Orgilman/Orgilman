// Ухаалаг чиглүүлэгч:
//  • Ижил үйлчилгээ үзүүлдэг цэгүүдээс (жишээ нь 3 цус авах өрөө) хүлээлт + алхах зай хамгийн бага нэгийг сонгоно.
//  • Олон үйлчилгээтэй ирэлтийн дарааллыг (ЭХО → цус → эмч ...) нийт зарцуулах хугацааг багасгахаар
//    оновчлоно. Урьдчилсан нөхцөл (requires), эрэмбэ (priority)-г заавал хүндэтгэнэ.
//  • Дараалал хүлээж байх үед өөр цэг мэдэгдэхүйц сул болвол шилжих санал гаргана.
import { pointLoad, typicalWait, localParts, round1 } from './estimator.js';
import { parseJson } from '../db.js';

const DECAY_MIN = 30;          // одоогийн ачаалал түүхэн ердийн түвшин рүү хэдэн минутад шилжих вэ
const SWITCH_MIN_GAIN = 5;     // шилжих санал гаргах хамгийн бага хэмнэлт (минут)
const MAX_EXACT_STEPS = 7;     // үүнээс олон алхамтай бол шунахай (greedy) аргаар

/** Байршил хоорондын алхах хугацаа (минут): давхар солих 1.5 мин, жигүүр солих 2 мин. */
export function walkMinutes(from, point) {
  if (!from || from.floor == null) return 2;
  const floors = Math.abs(Number(from.floor) - point.floor);
  const wing = from.wing && from.wing !== point.wing ? 2 : 0;
  return round1(1 + 1.5 * floors + wing);
}

/** Байгууллагын бүх цэгийн ачааллыг нэг дор тооцож, хүсэлтийн туршид дахин ашиглана. */
export function loadContext(db, orgId, now = new Date()) {
  const types = new Map();
  for (const t of db.prepare('SELECT * FROM service_types WHERE org_id = ?').all(orgId)) {
    types.set(t.id, { ...t, prep_tips: parseJson(t.prep_tips, []) });
  }
  const points = db.prepare('SELECT * FROM service_points WHERE org_id = ? ORDER BY room').all(orgId);
  const loads = new Map();
  const pointsByType = new Map();
  for (const p of points) {
    loads.set(p.id, pointLoad(db, p, types.get(p.service_type_id), now));
    if (!pointsByType.has(p.service_type_id)) pointsByType.set(p.service_type_id, []);
    pointsByType.get(p.service_type_id).push(p);
  }
  const typesByCode = new Map([...types.values()].map((t) => [t.code, t]));
  return { db, orgId, now, types, typesByCode, points, pointsById: new Map(points.map((p) => [p.id, p])), loads, pointsByType, _typical: new Map() };
}

/** t минутын дараах хүлээлтийн таамаг: ойрын хугацаанд одоогийн, холын хугацаанд түүхэн ердийн хүлээлт. */
export function projectedWait(ctx, pointId, tMin) {
  const load = ctx.loads.get(pointId);
  const w0 = load._waitNew;
  if (!Number.isFinite(w0)) return Infinity;
  if (tMin <= 0) return w0;
  const { hour } = localParts(new Date(ctx.now.getTime() + tMin * 60000));
  const key = `${pointId}:${hour}`;
  if (!ctx._typical.has(key)) ctx._typical.set(key, typicalWait(ctx.db, pointId, hour, ctx.now));
  const typical = ctx._typical.get(key) ?? w0;
  const a = Math.exp(-tMin / DECAY_MIN);
  return w0 * a + typical * (1 - a);
}

/**
 * Тухайн үйлчилгээний хамгийн тохиромжтой цэг.
 * Виртуал дараалалд апп-аар орох тул алхах болон хүлээх нь зэрэг явагдана: зардал = max(хүлээлт, алхалт) + үйлчилгээ.
 */
export function bestPointFor(ctx, typeId, from, { tMin = 0, lockedPointId = null } = {}) {
  const candidates = (lockedPointId ? [ctx.pointsById.get(lockedPointId)] : ctx.pointsByType.get(typeId) || [])
    .filter(Boolean)
    .map((p) => {
      const load = ctx.loads.get(p.id);
      const wait = projectedWait(ctx, p.id, tMin);
      const walk = walkMinutes(from, p);
      const cost = Math.max(wait, walk) + load.avg_service_min;
      return { point: p, load, wait, walk, cost };
    })
    .filter((c) => Number.isFinite(c.cost))
    .sort((a, b) => a.cost - b.cost || a.load.waiting - b.load.waiting || a.walk - b.walk);
  return candidates[0] ? { ...candidates[0], alternatives: candidates.slice(1) } : null;
}

/**
 * Үлдсэн алхмуудын оновчтой дараалал.
 * @param steps   [{ id, service_type_id, requires:[code], service_point_id, point_locked }]
 * @param doneCodes  аль хэдийн дууссан үйлчилгээний кодууд
 * @param startOffset  одоогийн алхам дуусах хүртэлх минут
 */
export function planSteps(ctx, steps, { doneCodes = new Set(), from = null, startOffset = 0 } = {}) {
  if (!steps.length) return { order: [], total_min: 0 };
  const presentCodes = new Set(steps.map((s) => ctx.types.get(s.service_type_id)?.code));
  const reqOf = (s) => (s.requires || []).filter((c) => presentCodes.has(c) || false);

  const eligible = (remaining, done) => {
    let el = remaining.filter((s) => reqOf(s).every((c) => done.has(c)));
    if (!el.length) el = remaining; // цикл үүссэн бол түгжрэлээс сэргийлнэ
    const maxP = Math.max(...el.map((s) => ctx.types.get(s.service_type_id)?.priority ?? 0));
    return el.filter((s) => (ctx.types.get(s.service_type_id)?.priority ?? 0) === maxP);
  };

  const placeStep = (s, t, loc) => {
    const best = bestPointFor(ctx, s.service_type_id, loc, {
      tMin: t, lockedPointId: s.point_locked ? s.service_point_id : null,
    });
    if (!best) return null;
    const waitEff = Math.max(best.wait, best.walk);
    return {
      step_id: s.id, service_type_id: s.service_type_id, point_id: best.point.id,
      start_offset_min: round1(t + waitEff), wait_min: round1(best.wait), walk_min: best.walk,
      service_min: best.load.avg_service_min, end_offset_min: round1(t + waitEff + best.load.avg_service_min),
      _point: best.point,
    };
  };

  let bestOrder = null; let bestTotal = Infinity;
  const exact = steps.length <= MAX_EXACT_STEPS;

  const dfs = (remaining, done, t, loc, acc) => {
    if (t >= bestTotal) return; // branch & bound
    if (!remaining.length) { bestTotal = t; bestOrder = acc; return; }
    let options = eligible(remaining, done)
      .map((s) => placeStep(s, t, loc) || { step_id: s.id, service_type_id: s.service_type_id, point_id: null, unavailable: true, start_offset_min: null, end_offset_min: t, _point: loc })
      .sort((a, b) => a.end_offset_min - b.end_offset_min);
    if (!exact) options = options.slice(0, 1);
    for (const o of options) {
      const s = remaining.find((x) => x.id === o.step_id);
      const nextDone = new Set(done); nextDone.add(ctx.types.get(s.service_type_id)?.code);
      dfs(remaining.filter((x) => x !== s), nextDone, o.end_offset_min, o._point, [...acc, o]);
    }
  };
  dfs(steps, new Set(doneCodes), startOffset, from, []);
  return {
    order: (bestOrder || []).map(({ _point, ...o }) => o),
    total_min: Number.isFinite(bestTotal) ? round1(bestTotal) : null,
  };
}

/** Дараалалд байгаа алхмыг өөр цэг рүү шилжүүлбэл хэмнэлт гарах эсэх. */
export function switchSuggestion(ctx, step, from) {
  if (step.point_locked || step.status !== 'queued' || !step.service_point_id) return null;
  const cur = ctx.loads.get(step.service_point_id);
  const curPoint = ctx.pointsById.get(step.service_point_id);
  const mine = cur.startByStep.get(step.id);
  if (!mine) return null;
  const curCost = Math.max(mine.minutes, walkMinutes(from, curPoint)) + cur.avg_service_min;
  let best = null;
  for (const p of ctx.pointsByType.get(step.service_type_id) || []) {
    if (p.id === step.service_point_id) continue;
    const l = ctx.loads.get(p.id);
    if (!Number.isFinite(l._waitNew)) continue;
    const cost = Math.max(l._waitNew, walkMinutes(from, p)) + l.avg_service_min;
    if (!best || cost < best.cost) best = { point: p, cost, wait: l._waitNew };
  }
  if (!best || curCost - best.cost < SWITCH_MIN_GAIN) return null;
  return {
    point_id: best.point.id, room: best.point.room, floor: best.point.floor, name: best.point.name,
    wait_min: round1(best.wait), saves_min: Math.round(curCost - best.cost),
  };
}
