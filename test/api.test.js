import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { seedOrg } from '../src/seed.js';
import { issueStaffToken, signToken } from '../src/auth.js';
import { createEmitter } from '../src/services/events.js';

const cfg = loadConfig({
  tokenSecret: 'x'.repeat(48),
  integrationKeys: new Map([['key-clinico-0123456789', 'clinico'], ['key-other-0123456789', 'other']]),
  corsOrigins: [],
});
let now = new Date('2026-11-30T02:00:00Z');
const clock = () => now;
const advance = (min) => { now = new Date(now.getTime() + min * 60000); };
const db = openDb();
seedOrg(db, 'clinico', 'Клинико');
seedOrg(db, 'other', 'Өөр эмнэлэг');
const events = [];
const emitter = createEmitter({ ...cfg, eventsWebhookUrl: '' });
emitter.on((e) => events.push(e));
let base;
let server;

before(async () => {
  server = createServer(createApp({ db, cfg, clock, emitter }));
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function call(method, path, { token, key, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (key) headers['X-Api-Key'] = key;
  if (body) headers['Content-Type'] = 'application/json';
  const res = await fetch(base + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json().catch(() => null) };
}

const staffA = issueStaffToken({ orgId: 'clinico', userId: 'nurse-1', role: 'nurse' }, cfg, now.getTime());
const adminA = issueStaffToken({ orgId: 'clinico', userId: 'admin-1', role: 'admin' }, cfg, now.getTime());
const staffB = issueStaffToken({ orgId: 'other', userId: 'nurse-9', role: 'admin' }, cfg, now.getTime());

async function newVisit(steps = [{ service_code: 'LAB' }, { service_code: 'GP', requires: ['LAB'] }]) {
  const r = await call('POST', '/api/v1/integration/visits', { key: 'key-clinico-0123456789',
    body: { patient_ref: randomUUID(), scheduled_at: now.toISOString(), steps } });
  assert.equal(r.status, 201);
  return r.body;
}

test('бүтэн урсгал: өмнө → явц → дараа → сэтгэл ханамж', async () => {
  const { visit_id, patient_token } = await newVisit();

  // 1. Өмнө
  let g = await call('GET', `/api/v1/visits/${visit_id}/guide`, { token: patient_token });
  assert.equal(g.status, 200);
  assert.equal(g.body.phase, 'pre');
  assert.ok(g.body.pre.tips.services.some((t) => t.code === 'LAB'));
  assert.equal(g.body.pre.services_now.length, 2);
  assert.equal(g.body.upcoming[0].service_code, 'LAB');

  // 2. Бүртгүүлэх
  g = await call('POST', `/api/v1/visits/${visit_id}/checkin`, { token: patient_token, body: { location: { floor: 1, wing: 'A' } } });
  assert.equal(g.status, 200);
  assert.equal(g.body.phase, 'in');
  assert.equal(g.body.current.service_code, 'LAB');
  assert.equal(g.body.current.status, 'queued');
  assert.ok(g.body.current.ticket_no);
  assert.ok(g.body.current.message);
  assert.ok(events.some((e) => e.type === 'step.queued' && e.data.visit_id === visit_id));
  const step1 = g.body.current.step_id;

  // Ажилтан дуудна → апп-д дуудлага харагдана
  advance(3);
  assert.equal((await call('POST', `/api/v1/staff/steps/${step1}/call`, { token: staffA })).status, 200);
  g = await call('GET', `/api/v1/visits/${visit_id}/guide`, { token: patient_token });
  assert.equal(g.body.current.status, 'called');
  assert.equal(g.body.alerts[0].type, 'called');

  advance(1);
  await call('POST', `/api/v1/staff/steps/${step1}/start`, { token: staffA });
  advance(6);
  await call('POST', `/api/v1/staff/steps/${step1}/finish`, { token: staffA });
  g = await call('GET', `/api/v1/visits/${visit_id}/guide`, { token: patient_token });
  assert.equal(g.body.current.service_code, 'GP', 'дараагийн алхам автоматаар');
  assert.equal(g.body.completed.length, 1);
  assert.equal(g.body.completed[0].wait_min, 4);
  assert.equal(g.body.completed[0].service_min, 6);

  const step2 = g.body.current.step_id;
  await call('POST', `/api/v1/staff/steps/${step2}/start`, { token: staffA });
  advance(15);
  await call('POST', `/api/v1/staff/steps/${step2}/finish`, { token: staffA });

  // 3. Дараа
  g = await call('GET', `/api/v1/visits/${visit_id}/guide`, { token: patient_token });
  assert.equal(g.body.phase, 'post');
  assert.equal(g.body.survey.steps.length, 2);
  assert.equal(g.body.visit.elapsed_min, 25);

  const bad = await call('POST', `/api/v1/visits/${visit_id}/survey`, { token: patient_token, body: { overall: 9 } });
  assert.equal(bad.status, 400);

  const s = await call('POST', `/api/v1/visits/${visit_id}/survey`, { token: patient_token, body: {
    overall: 2, wait_rating: 2, nps: 3, guide_rating: 5, step_ratings: { [step1]: 4, [step2]: 2 },
    tags: ['Хүлээлт урт байсан', 'бүртгэлгүй таг'], comment: 'Эмчийн өрөөний өмнө удаан хүлээсэн' } });
  assert.equal(s.status, 201);
  assert.equal(s.body.needs_followup, true);
  const ev = events.find((e) => e.type === 'survey.submitted' && e.data.visit_id === visit_id);
  assert.ok(ev);
  assert.equal(ev.data.comment, undefined, 'чөлөөт текст webhook-оор явахгүй');
  assert.equal(ev.data.has_comment, true);

  const dup = await call('POST', `/api/v1/visits/${visit_id}/survey`, { token: patient_token, body: { overall: 5 } });
  assert.equal(dup.status, 409);

  g = await call('GET', `/api/v1/visits/${visit_id}/guide`, { token: patient_token });
  assert.equal(g.body.phase, 'closed');

  // Систем рүү экспорт (CRM / чанарын алба)
  const ex = await call('GET', '/api/v1/integration/surveys?since=2026-01-01', { key: 'key-clinico-0123456789' });
  assert.equal(ex.status, 200);
  const row = ex.body.surveys.find((x) => x.visit_id === visit_id);
  assert.deepEqual(row.tags, ['Хүлээлт урт байсан']);
  assert.equal(row.needs_followup, true);

  const an = await call('GET', '/api/v1/staff/analytics?days=7', { token: adminA });
  assert.equal(an.status, 200);
  assert.ok(an.body.satisfaction.responses >= 1);
  assert.ok(an.body.followups.some((f) => f.visit_id === visit_id));
});

test('шилжих санал: өөр өрөө мэдэгдэхүйц сул болвол санал болгож, шилжүүлнэ', async () => {
  // 104 өрөөнд олон хүн захиалгаар (locked) оруулна
  for (let i = 0; i < 5; i++) {
    const v = await newVisit([{ service_code: 'ECG', service_point_id: 'clinico-p205' }]);
    await call('POST', `/api/v1/visits/${v.visit_id}/checkin`, { token: v.patient_token, body: {} });
  }
  // 212 өрөөг түр хаагаад манай үйлчлүүлэгчийг 205 руу оруулна
  await call('PATCH', '/api/v1/staff/points/clinico-p212', { token: staffA, body: { is_open: false } });
  const me = await newVisit([{ service_code: 'ECG' }]);
  let g = await call('POST', `/api/v1/visits/${me.visit_id}/checkin`, { token: me.patient_token, body: { location: { floor: 2, wing: 'A' } } });
  assert.equal(g.body.current.point.room, '205');
  assert.equal(g.body.current.switch_suggestion, null);
  // 212 дахин нээгдэхэд санал гарна
  await call('PATCH', '/api/v1/staff/points/clinico-p212', { token: staffA, body: { is_open: true } });
  g = await call('GET', `/api/v1/visits/${me.visit_id}/guide`, { token: me.patient_token });
  const sug = g.body.current.switch_suggestion;
  assert.ok(sug, 'шилжих санал байх ёстой');
  assert.equal(sug.room, '212');
  assert.ok(sug.saves_min >= 5);
  g = await call('POST', `/api/v1/visits/${me.visit_id}/steps/${g.body.current.step_id}/switch`, { token: me.patient_token, body: { service_point_id: sug.point_id } });
  assert.equal(g.status, 200);
  assert.equal(g.body.current.point.room, '212');
  assert.equal(g.body.current.ahead, 0);
});

test('нууцлал: үйлчлүүлэгч зөвхөн өөрийн ирэлтийг харна', async () => {
  const a = await newVisit();
  const b = await newVisit();
  const r = await call('GET', `/api/v1/visits/${b.visit_id}/guide`, { token: a.patient_token });
  assert.equal(r.status, 404);
  assert.equal((await call('GET', `/api/v1/visits/${a.visit_id}/guide`)).status, 401);
  // Үйлчлүүлэгчийн токеноор ажилтны API руу хандахгүй
  assert.equal((await call('GET', '/api/v1/staff/board', { token: a.patient_token })).status, 403);
});

test('байгууллага хоорондын тусгаарлалт: Б байгууллагын ажилтан А-гийн өгөгдөлд хандахгүй', async () => {
  const a = await newVisit();
  await call('POST', `/api/v1/visits/${a.visit_id}/checkin`, { token: a.patient_token, body: {} });
  const g = await call('GET', `/api/v1/visits/${a.visit_id}/guide`, { token: a.patient_token });
  const stepId = g.body.current.step_id;

  const boardB = await call('GET', '/api/v1/staff/board', { token: staffB });
  assert.equal(boardB.status, 200);
  const ticketsB = boardB.body.points.flatMap((p) => [...p.queue, ...p.in_service]);
  assert.equal(ticketsB.length, 0, 'Б байгууллагын самбарт А-гийн дараалал 0 мөр');
  assert.equal((await call('POST', `/api/v1/staff/steps/${stepId}/call`, { token: staffB })).status, 404);
  assert.equal((await call('PATCH', '/api/v1/staff/points/clinico-p104', { token: staffB, body: { is_open: false } })).status, 404);
  const exB = await call('GET', '/api/v1/integration/surveys?since=2026-01-01', { key: 'key-other-0123456789' });
  assert.equal(exB.body.surveys.length, 0);
  assert.equal((await call('POST', `/api/v1/integration/visits/${a.visit_id}/token`, { key: 'key-other-0123456789' })).status, 404);
});

test('токен: хуурамч, хугацаа дууссан, буруу түлхүүр', async () => {
  const a = await newVisit();
  const [body, sig] = a.patient_token.split('.');
  const forged = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(body, 'base64url')), visit: randomUUID() })).toString('base64url');
  assert.equal((await call('GET', `/api/v1/visits/${a.visit_id}/guide`, { token: `${forged}.${sig}` })).status, 401, 'гарын үсэг таарахгүй');
  const expired = signToken({ typ: 'patient', org: 'clinico', visit: a.visit_id, sub: 'x', exp: Math.floor(now / 1000) - 1 }, cfg.tokenSecret);
  assert.equal((await call('GET', `/api/v1/visits/${a.visit_id}/guide`, { token: expired })).status, 401);
  assert.equal((await call('POST', '/api/v1/integration/visits', { key: 'wrong', body: {} })).status, 401);
});

test('эрх: сувилагч шинжилгээ харахгүй, цэг удирдана', async () => {
  assert.equal((await call('GET', '/api/v1/staff/analytics', { token: staffA })).status, 403);
  const cashier = issueStaffToken({ orgId: 'clinico', userId: 'c-1', role: 'cashier' }, cfg, now.getTime());
  assert.equal((await call('PATCH', '/api/v1/staff/points/clinico-p101', { token: cashier, body: { staff_count: 2 } })).status, 403);
  assert.equal((await call('GET', '/api/v1/staff/board', { token: cashier })).status, 200);
});

test('интеграц: patient_ref-д нэр, РД оруулбал татгалзана', async () => {
  const r = await call('POST', '/api/v1/integration/visits', { key: 'key-clinico-0123456789',
    body: { patient_ref: 'УБ99010112', steps: [{ service_code: 'LAB' }] } });
  assert.equal(r.status, 400);
  const r2 = await call('POST', '/api/v1/integration/visits', { key: 'key-clinico-0123456789',
    body: { patient_ref: randomUUID(), steps: [{ service_code: 'NOPE' }] } });
  assert.equal(r2.status, 400);
});

test('аудитын бүртгэл: үйлдэл бүр бичигдэж, засах/устгах боломжгүй', () => {
  const n = db.prepare(`SELECT COUNT(*) c FROM audit_log WHERE org_id = 'clinico'`).get().c;
  assert.ok(n > 10);
  const staffRows = db.prepare(`SELECT * FROM audit_log WHERE actor_type = 'staff' AND resource_type = 'visit_step'`).all();
  assert.ok(staffRows.length > 0 && staffRows.every((r) => r.actor_id && r.timestamp && r.changes));
  assert.ok(db.prepare(`SELECT 1 FROM audit_log WHERE action = 'export'`).get(), 'экспорт аудитлагдсан');
  assert.throws(() => db.prepare(`UPDATE audit_log SET actor_id = 'x'`).run(), /append-only/);
  assert.throws(() => db.prepare(`DELETE FROM audit_log`).run(), /append-only/);
});

test('нийтийн ачаалал өвчтөний мэдээлэлгүй', async () => {
  const r = await call('GET', '/api/v1/orgs/clinico/load');
  assert.equal(r.status, 200);
  assert.ok(r.body.services.length >= 6);
  const text = JSON.stringify(r.body);
  assert.ok(!text.includes('patient_ref') && !text.includes('ticket'));
  assert.equal((await call('GET', '/api/v1/orgs/nope/load')).status, 404);
});

test('статик файл: апп, SDK, замын халдлага', async () => {
  const app = await fetch(`${base}/app/`);
  assert.equal(app.status, 200);
  assert.match(app.headers.get('content-security-policy'), /default-src 'self'/);
  assert.equal((await fetch(`${base}/sdk/erhem-guide-sdk.js`)).status, 200);
  assert.equal((await fetch(`${base}/..%2f..%2fpackage.json`)).status, 404);
  assert.equal((await fetch(`${base}/app/../../src/config.js`)).status, 404);
});

test('серверийн алдаа: хэрэглэгчид зөвхөн error_id харагдана', async () => {
  const r = await fetch(`${base}/api/v1/visits/x/checkin`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert.equal(r.status, 400);
  const j = await r.json();
  assert.equal(j.error.code, 'bad_request');
});

test('HIS интеграц: бодит цагаар (at) урсгал илгээж TAT тооцоолох, хариу бэлэн', async () => {
  const key = 'key-clinico-0123456789';
  const v = await newVisit([{ service_code: 'XRAY' }]);
  await call('POST', `/api/v1/visits/${v.visit_id}/checkin`, { token: v.patient_token, body: {} });
  const g = await call('GET', `/api/v1/visits/${v.visit_id}/guide`, { token: v.patient_token });
  const stepId = g.body.current.step_id;
  const t0 = new Date(now);
  advance(30);
  const ev = (action, offsetMin) => call('POST', `/api/v1/integration/steps/${stepId}/events`, { key,
    body: { action, at: new Date(t0.getTime() + offsetMin * 60000).toISOString() } });
  assert.equal((await ev('call', 4)).status, 200);
  assert.equal((await ev('start', 3)).status, 400, 'дуудлагаас өмнөх цаг');
  assert.equal((await ev('start', 6)).status, 200);
  assert.equal((await ev('finish', 13)).status, 200);
  assert.equal((await call('POST', `/api/v1/integration/steps/${stepId}/events`, { key, body: { action: 'result', at: new Date(now.getTime() + 3600000).toISOString() } })).status, 400, 'ирээдүйн цаг');
  assert.equal((await call('POST', `/api/v1/integration/steps/${stepId}/events`, { key, body: { action: 'nope' } })).status, 400);
  const res = await ev('result', 28);
  assert.equal(res.status, 200);
  assert.equal(res.body.result_min, 15);
  assert.ok(events.some((e) => e.type === 'step.result_ready' && e.data.step_id === stepId && e.data.result_tat_min === 15));

  const vt = await call('GET', `/api/v1/integration/visits/${v.visit_id}/tat`, { key });
  const x = vt.body.steps[0];
  assert.deepEqual([x.wait_min, x.response_min, x.service_min, x.total_min, x.result_min], [4, 2, 7, 13, 15]);
  assert.ok(db.prepare(`SELECT 1 FROM audit_log WHERE resource_type = 'visit_tat' AND action = 'read'`).get());
  // Б байгууллагын түлхүүрээр хандахгүй
  assert.equal((await call('GET', `/api/v1/integration/visits/${v.visit_id}/tat`, { key: 'key-other-0123456789' })).status, 404);
  assert.equal((await call('POST', `/api/v1/integration/steps/${stepId}/events`, { key: 'key-other-0123456789', body: { action: 'result' } })).status, 404);

  // Мобайл: өөрийн TAT
  const mine = await call('GET', `/api/v1/visits/${v.visit_id}/tat`, { token: v.patient_token });
  assert.equal(mine.status, 200);
  assert.equal(mine.body.steps[0].result.status, 'ready');

  const rep = await call('GET', '/api/v1/integration/tat?days=1&service=XRAY', { key });
  assert.equal(rep.status, 200);
  assert.equal(rep.body.services.length, 1);
  assert.ok(rep.body.services[0].n >= 1);
});

test('TAT эрх: бүх ажилтан тайлан харна, хариу тэмдэглэх нь лаб/эмч/сувилагч/админ', async () => {
  const cashier = issueStaffToken({ orgId: 'clinico', userId: 'c-2', role: 'cashier' }, cfg, now.getTime());
  const lab = issueStaffToken({ orgId: 'clinico', userId: 'l-1', role: 'lab' }, cfg, now.getTime());
  assert.equal((await call('GET', '/api/v1/staff/tat?days=7', { token: cashier })).status, 200);
  const v = await newVisit([{ service_code: 'ECG' }]);
  await call('POST', `/api/v1/visits/${v.visit_id}/checkin`, { token: v.patient_token, body: {} });
  const sid = (await call('GET', `/api/v1/visits/${v.visit_id}/guide`, { token: v.patient_token })).body.current.step_id;
  await call('POST', `/api/v1/staff/steps/${sid}/start`, { token: lab });
  advance(8);
  await call('POST', `/api/v1/staff/steps/${sid}/finish`, { token: lab });
  advance(5);
  assert.equal((await call('POST', `/api/v1/staff/steps/${sid}/result`, { token: cashier })).status, 403);
  assert.equal((await call('POST', `/api/v1/staff/steps/${sid}/result`, { token: staffB })).status, 404, 'өөр байгууллага');
  const r = await call('POST', `/api/v1/staff/steps/${sid}/result`, { token: lab });
  assert.equal(r.status, 200);
  assert.equal(r.body.result_min, 5);
  const t = await call('GET', '/api/v1/staff/tat?days=1', { token: lab });
  const ecg = t.body.services.find((s) => s.code === 'ECG');
  assert.ok(ecg.result.n >= 1);
  assert.equal((await call('GET', '/api/v1/staff/tat', { token: v.patient_token })).status, 403);
});
