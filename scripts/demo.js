// Туршилтын орчин: санах ойн өгөгдлийн сан + 3 долоо хоногийн түүх + хурдасгасан цаг + урсгалын симулятор.
// Хэрэглээ: npm run demo            (цаг 10 дахин хурдан)
//           DEMO_SPEED=1 npm run demo (бодит хурдаар)
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { loadConfig } from '../src/config.js';
import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { seedOrg, seedHistory, mulberry32, VISIT_TEMPLATES } from '../src/seed.js';
import { createVisit, checkIn, staffTransition, markResultReady } from '../src/services/visits.js';
import { issuePatientToken, issueStaffToken } from '../src/auth.js';
import { serviceTimeStats, minutesBetween } from '../src/engine/estimator.js';

const SPEED = Number(process.env.DEMO_SPEED || 10);
const ORG = 'clinico';
const cfg = loadConfig({ dbPath: ':memory:', logRequests: false, patientTokenTtlHours: 24 * 7 });
const db = openDb(':memory:');

const realStart = Date.now();
let simStart = new Date();
// Ажлын цаг биш бол туршилтыг өнөөдрийн 10:00 (УБ) цагаас эхлүүлнэ
const ubHour = (simStart.getUTCHours() + 8) % 24;
if (ubHour < 9 || ubHour >= 17) {
  const d = new Date(simStart.getTime() + 8 * 3600000);
  simStart = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 10 - 8, 0, 0));
}
const clock = () => new Date(simStart.getTime() + (Date.now() - realStart) * SPEED);

seedOrg(db, ORG);
const n = seedHistory(db, ORG, { days: 21, now: clock() });
console.log(`Түүхэн ${n} ирэлт үүсгэв`);

const rand = mulberry32(7);
const sys = { actor: { type: 'system', id: 'demo' }, ip: null, emitter: null };
const tpl = (name) => VISIT_TEMPLATES.find((t) => t.name === name);

// Одоо эмнэлэгт байгаа бусад үйлчлүүлэгчид
function newWalkIn() {
  const t = VISIT_TEMPLATES[Math.floor(rand() * VISIT_TEMPLATES.length)];
  const id = createVisit(db, { orgId: ORG, patientRef: randomUUID(), steps: t.steps }, { ...sys, now: clock() });
  checkIn(db, ORG, id, { floor: 1, wing: 'A' }, { ...sys, now: clock() });
}
for (let i = 0; i < 18; i++) newWalkIn();

// Туршилтын хэрэглэгчийн ирэлт (Эрхэм найз апп-аас нээнэ)
const demoVisit = createVisit(db, { orgId: ORG, patientRef: randomUUID(), scheduledAt: clock().toISOString(),
  steps: tpl('Урьдчилан сэргийлэх үзлэг').steps }, { ...sys, now: clock() });
const patientToken = issuePatientToken({ orgId: ORG, visitId: demoVisit, patientRef: 'demo' }, cfg, clock().getTime());
const staffToken = issueStaffToken({ orgId: ORG, userId: 'demo-admin', role: 'admin' }, cfg, clock().getTime());

// ── Симулятор: ажилтнуудын үйлдлийг дуурайна ──
const plannedDur = new Map();
function tick() {
  const now = clock();
  const points = db.prepare('SELECT * FROM service_points WHERE org_id = ? AND is_open = 1').all(ORG);
  for (const p of points) {
    const type = db.prepare('SELECT * FROM service_types WHERE id = ?').get(p.service_type_id);
    const { avgMin } = serviceTimeStats(db, p.id, type.default_minutes, now);
    const busy = db.prepare(`SELECT * FROM visit_steps WHERE service_point_id = ? AND status = 'in_service'`).all(p.id);
    for (const s of busy) {
      if (!plannedDur.has(s.id)) plannedDur.set(s.id, avgMin * (0.6 + rand() * 0.8));
      if (minutesBetween(s.started_at, now) >= plannedDur.get(s.id)) {
        staffTransition(db, ORG, s.id, 'finish', { ...sys, now });
      }
    }
    const inService = db.prepare(`SELECT COUNT(*) c FROM visit_steps WHERE service_point_id = ? AND status = 'in_service'`).get(p.id).c;
    if (inService < p.staff_count) {
      const next = db.prepare(`SELECT * FROM visit_steps WHERE service_point_id = ? AND status IN ('queued','called')
        ORDER BY CASE status WHEN 'called' THEN 0 ELSE 1 END, queued_at LIMIT 1`).get(p.id);
      if (next?.status === 'queued') staffTransition(db, ORG, next.id, 'call', { ...sys, now });
      else if (next?.status === 'called' && minutesBetween(next.called_at, now) >= 1.5) staffTransition(db, ORG, next.id, 'start', { ...sys, now });
    }
  }
  // LIS / оношилгооны эмчийг дуурайж хариуг баталгаажуулна
  const awaiting = db.prepare(`SELECT s.id, s.ended_at, t.result_target_min FROM visit_steps s JOIN service_types t ON t.id = s.service_type_id
    WHERE s.org_id = ? AND s.status = 'done' AND s.result_ready_at IS NULL AND t.result_target_min IS NOT NULL AND s.ended_at >= ?`)
    .all(ORG, new Date(now.getTime() - 6 * 3600000).toISOString());
  for (const s of awaiting) {
    if (!plannedDur.has(`r:${s.id}`)) plannedDur.set(`r:${s.id}`, s.result_target_min * (0.4 + rand() * 0.9));
    if (minutesBetween(s.ended_at, now) >= plannedDur.get(`r:${s.id}`)) markResultReady(db, ORG, s.id, { ...sys, now });
  }
  if (rand() < 0.25) newWalkIn();
}
const timer = setInterval(() => { try { tick(); } catch (e) { console.error('[demo tick]', e.message); } }, 1000);

const server = createServer(createApp({ db, cfg, clock }));
const port = Number(process.env.PORT || 8080);
server.listen(port, () => {
  console.log(`\nТуршилтын сервер: http://localhost:${port}  (цаг ${SPEED}× хурдан)`);
  console.log(`\n📱 Эрхэм найз — үйлчлүүлэгчийн хөтөч:\n   http://localhost:${port}/app/#token=${patientToken}`);
  console.log(`\n🖥  Ажилтны самбар:\n   http://localhost:${port}/staff/#token=${staffToken}\n`);
});
process.on('SIGINT', () => { clearInterval(timer); server.close(); process.exit(0); });
