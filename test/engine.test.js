import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { openDb } from '../src/db.js';
import { seedOrg } from '../src/seed.js';
import { simulateQueue, comfortLevel, median, serviceTimeStats } from '../src/engine/estimator.js';
import { loadContext, planSteps, walkMinutes, bestPointFor } from '../src/engine/router.js';
import { createVisit, checkIn, staffTransition } from '../src/services/visits.js';

const sys = { actor: { type: 'system', id: 'test' }, ip: null, emitter: null };
const T0 = new Date('2026-11-30T02:00:00Z'); // УБ 10:00
const at = (min) => new Date(T0.getTime() + min * 60000);

test('simulateQueue: c серверийн дараалал', () => {
  // 1 сервер, одоо үйлчилж буй хүнд 3 мин үлдсэн, 2 хүн хүлээж байна, дундаж 5 мин
  const r = simulateQueue({ servers: 1, remaining: [3], waiting: 2, avg: 5 });
  assert.deepEqual(r.starts, [3, 8]);
  assert.equal(r.nextWait, 13);
  // 2 сервер, нэг нь сул
  const r2 = simulateQueue({ servers: 2, remaining: [4], waiting: 2, avg: 5 });
  assert.deepEqual(r2.starts, [0, 4]);
  assert.equal(r2.nextWait, 5);
  // хаалттай
  assert.equal(simulateQueue({ servers: 0, remaining: [], waiting: 1, avg: 5 }).nextWait, Infinity);
});

test('comfortLevel нь өнгөнөөс гадна тэмдэг, текст өгнө', () => {
  assert.equal(comfortLevel(5, 10).level, 'low');
  assert.equal(comfortLevel(15, 10).level, 'medium');
  assert.equal(comfortLevel(25, 10).level, 'high');
  assert.equal(comfortLevel(Infinity, 10).level, 'closed');
  for (const w of [5, 15, 25]) { const c = comfortLevel(w, 10); assert.ok(c.symbol && c.label); }
});

test('median', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 2, 3]), 2.5);
  assert.equal(median([]), null);
});

test('walkMinutes: давхар, жигүүрийн зай', () => {
  const p = { floor: 3, wing: 'B' };
  assert.equal(walkMinutes({ floor: 3, wing: 'B' }, p), 1);
  assert.equal(walkMinutes({ floor: 1, wing: 'B' }, p), 4);
  assert.equal(walkMinutes({ floor: 1, wing: 'A' }, p), 6);
  assert.equal(walkMinutes(null, p), 2);
});

test('serviceTimeStats түүх байхгүй үед default, түүхтэй үед холимог', () => {
  const db = openDb(); seedOrg(db);
  const s0 = serviceTimeStats(db, 'clinico-p104', 5, T0);
  assert.equal(s0.avgMin, 5); assert.equal(s0.samples, 0);
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'LAB' }] }, { ...sys, now: T0 });
  db.prepare(`UPDATE visit_steps SET service_point_id='clinico-p104', status='done', started_at=?, ended_at=? WHERE visit_id=?`)
    .run(at(-20).toISOString(), at(-5).toISOString(), v);
  const s1 = serviceTimeStats(db, 'clinico-p104', 5, T0);
  assert.equal(s1.samples, 1);
  assert.ok(s1.avgMin > 5 && s1.avgMin < 15); // (1*15 + 5*5)/6 ≈ 6.7
});

test('чиглүүлэгч: ачаалал багатай цэгийг сонгоно', () => {
  const db = openDb(); seedOrg(db);
  // 104 өрөөнд 4 хүн дараалалд оруулна
  for (let i = 0; i < 4; i++) {
    const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'LAB', service_point_id: 'clinico-p104' }] }, { ...sys, now: T0 });
    checkIn(db, 'clinico', v, { floor: 1, wing: 'A' }, { ...sys, now: at(i * 0.1) });
  }
  const ctx = loadContext(db, 'clinico', at(1));
  const best = bestPointFor(ctx, 'clinico-lab', { floor: 1, wing: 'A' });
  assert.equal(best.point.id, 'clinico-p105'); // ижил давхарт сул өрөө
  assert.ok(ctx.loads.get('clinico-p104').waiting >= 3);
});

test('planSteps: requires болон priority-г хүндэтгэнэ', () => {
  const db = openDb(); seedOrg(db);
  const ctx = loadContext(db, 'clinico', T0);
  const steps = [
    { id: 'gp', service_type_id: 'clinico-gp', requires: ['LAB', 'US', 'ECG'] },
    { id: 'pay', service_type_id: 'clinico-pay', requires: [] },
    { id: 'us', service_type_id: 'clinico-us', requires: [] },
    { id: 'lab', service_type_id: 'clinico-lab', requires: [] },
    { id: 'ecg', service_type_id: 'clinico-ecg', requires: [] },
  ];
  const plan = planSteps(ctx, steps, { from: { floor: 1, wing: 'A' } });
  const order = plan.order.map((o) => o.step_id);
  assert.equal(order[0], 'lab', 'өлөн үед цус эхэлнэ (priority)');
  assert.ok(order.indexOf('gp') > order.indexOf('us') && order.indexOf('gp') > order.indexOf('ecg'));
  assert.equal(order.at(-1), 'pay', 'төлбөр хамгийн сүүлд (priority -10)');
  assert.ok(plan.total_min > 0);
});

test('planSteps: ачаалалтай үйлчилгээг хойш тавина', () => {
  const db = openDb(); seedOrg(db);
  // ЭХО-ны 2 өрөөг хоёуланг нь ачаалалтай болгоно
  for (const room of ['301', '315']) {
    for (let i = 0; i < 4; i++) {
      const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'US', service_point_id: `clinico-p${room}` }] }, { ...sys, now: T0 });
      checkIn(db, 'clinico', v, null, { ...sys, now: T0 });
    }
  }
  const ctx = loadContext(db, 'clinico', T0);
  const steps = [
    { id: 'us', service_type_id: 'clinico-us', requires: [] },
    { id: 'ecg', service_type_id: 'clinico-ecg', requires: [] },
    { id: 'xray', service_type_id: 'clinico-xray', requires: [] },
  ];
  const plan = planSteps(ctx, steps, { from: { floor: 2, wing: 'A' } });
  assert.equal(plan.order.at(-1).step_id, 'us', 'дараалал ихтэй ЭХО-г сүүлд хийснээр нийт хугацаа багасна');
});

test('point_locked: тодорхой эмчид захиалсан бол солихгүй', () => {
  const db = openDb(); seedOrg(db);
  for (let i = 0; i < 3; i++) {
    const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'GP', service_point_id: 'clinico-p401' }] }, { ...sys, now: T0 });
    checkIn(db, 'clinico', v, null, { ...sys, now: T0 });
  }
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'GP', service_point_id: 'clinico-p401' }] }, { ...sys, now: T0 });
  checkIn(db, 'clinico', v, null, { ...sys, now: at(1) });
  const step = db.prepare('SELECT * FROM visit_steps WHERE visit_id = ?').get(v);
  assert.equal(step.service_point_id, 'clinico-p401');
  assert.equal(step.status, 'queued');
});

test('урсгал: дуусахад дараагийн алхам автоматаар дараалалд орж, сүүлд ирэлт дуусна', () => {
  const db = openDb(); seedOrg(db);
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(),
    steps: [{ service_code: 'GP' }, { service_code: 'LAB', requires: ['GP'] }] }, { ...sys, now: T0 });
  checkIn(db, 'clinico', v, { floor: 1, wing: 'A' }, { ...sys, now: T0 });
  const s1 = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'queued'`).get(v);
  assert.equal(s1.service_type_id, 'clinico-gp', 'LAB нь GP-г шаардах тул GP эхэлнэ');
  assert.ok(s1.ticket_no.startsWith('GP-'));
  staffTransition(db, 'clinico', s1.id, 'call', { ...sys, now: at(2) });
  staffTransition(db, 'clinico', s1.id, 'start', { ...sys, now: at(3) });
  staffTransition(db, 'clinico', s1.id, 'finish', { ...sys, now: at(20) });
  const s2 = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'queued'`).get(v);
  assert.equal(s2.service_type_id, 'clinico-lab');
  assert.equal(s2.queued_at, at(20).toISOString());
  staffTransition(db, 'clinico', s2.id, 'start', { ...sys, now: at(25) });
  staffTransition(db, 'clinico', s2.id, 'finish', { ...sys, now: at(30) });
  const visit = db.prepare('SELECT * FROM visits WHERE id = ?').get(v);
  assert.equal(visit.status, 'completed');
  const done = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'done'`).all(v);
  assert.equal(done.length, 2);
  assert.ok(done.every((s) => s.queued_at && s.started_at && s.ended_at), 'урсгалын бүх цаг бүртгэгдсэн');
});

test('цэг хаахад дараалал бусад цэг рүү шилжинэ, хүлээсэн хугацаа хадгалагдана', async () => {
  const { updatePoint } = await import('../src/services/visits.js');
  const db = openDb(); seedOrg(db);
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'LAB' }] }, { ...sys, now: T0 });
  checkIn(db, 'clinico', v, { floor: 1, wing: 'A' }, { ...sys, now: T0 });
  const before = db.prepare('SELECT * FROM visit_steps WHERE visit_id = ?').get(v);
  const res = updatePoint(db, 'clinico', before.service_point_id, { is_open: false }, { ...sys, now: at(1) });
  assert.equal(res.moved, 1);
  const after = db.prepare('SELECT * FROM visit_steps WHERE visit_id = ?').get(v);
  assert.notEqual(after.service_point_id, before.service_point_id);
  assert.equal(after.queued_at, before.queued_at);
});
