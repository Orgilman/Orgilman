import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { openDb } from '../src/db.js';
import { seedOrg } from '../src/seed.js';
import { stepSegments, percentile, summarize, targetsOf, resultStatus, tatReport, visitTat } from '../src/engine/tat.js';
import { createVisit, checkIn, staffTransition, markResultReady, buildGuide } from '../src/services/visits.js';

const sys = { actor: { type: 'system', id: 'test' }, ip: null, emitter: null };
const T0 = new Date('2026-11-30T02:00:00Z'); // УБ 10:00
const at = (m) => new Date(T0.getTime() + m * 60000);
const iso = (m) => at(m).toISOString();

test('stepSegments: хүлээлт, дуудлагаас орох, үйлчилгээ, нийт, хариу', () => {
  const s = { queued_at: iso(0), called_at: iso(10), started_at: iso(12), ended_at: iso(20), result_ready_at: iso(65) };
  assert.deepEqual(stepSegments(s, at(70)), { wait_min: 10, response_min: 2, service_min: 8, total_min: 20, result_min: 45, elapsed_min: null });
  // дуудлагагүй шууд эхэлсэн
  const s2 = stepSegments({ queued_at: iso(0), started_at: iso(5), ended_at: iso(9) }, at(10));
  assert.equal(s2.wait_min, 5); assert.equal(s2.response_min, 0); assert.equal(s2.total_min, 9);
  // явагдаж буй
  assert.equal(stepSegments({ queued_at: iso(0), called_at: iso(3) }, at(7)).elapsed_min, 7);
});

test('percentile, summarize', () => {
  assert.equal(percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.5), 5.5);
  assert.equal(percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.9), 9.1);
  assert.equal(percentile([], 0.5), null);
  assert.deepEqual(summarize([2, 4, null, 6]), { n: 3, avg: 4, median: 4, p90: 5.6, max: 6 });
});

test('targetsOf: зорилтгүй бол тухтай хүлээлт + үйлчилгээ', () => {
  assert.equal(targetsOf({ tat_target_min: null, comfort_minutes: 10, default_minutes: 5 }).tat_target_min, 15);
  assert.equal(targetsOf({ tat_target_min: 25, comfort_minutes: 10, default_minutes: 5, result_target_min: 60 }).result_target_min, 60);
});

test('resultStatus: хүлээгдэж буй, хоцорсон, бэлэн', () => {
  const type = { tat_target_min: 15, comfort_minutes: 10, default_minutes: 5, result_target_min: 60 };
  const step = { status: 'done', ended_at: iso(0), result_ready_at: null };
  const p = resultStatus(step, type, { median_result_min: 40 }, at(10));
  assert.equal(p.status, 'pending'); assert.equal(p.expected_in_min, 30); assert.equal(p.overdue, false);
  assert.equal(resultStatus(step, type, null, at(61)).overdue, true);
  const r = resultStatus({ ...step, result_ready_at: iso(50) }, type, null, at(70));
  assert.equal(r.status, 'ready'); assert.equal(r.result_min, 50); assert.equal(r.within_target, true);
  assert.equal(resultStatus(step, { ...type, result_target_min: null }, null, at(1)), null, 'хариугүй үйлчилгээ');
});

function flow() {
  const db = openDb(); seedOrg(db);
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(),
    steps: [{ service_code: 'LAB' }, { service_code: 'GP', requires: ['LAB'] }] }, { ...sys, now: T0 });
  checkIn(db, 'clinico', v, { floor: 1, wing: 'A' }, { ...sys, now: T0 });
  const lab = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'queued'`).get(v);
  staffTransition(db, 'clinico', lab.id, 'call', { ...sys, now: at(6) });
  staffTransition(db, 'clinico', lab.id, 'start', { ...sys, now: at(8) });
  staffTransition(db, 'clinico', lab.id, 'finish', { ...sys, now: at(13) });
  return { db, v, lab };
}

test('урсгал: TAT алхам бүрээр, хариу бэлэн болох', () => {
  const { db, v, lab } = flow();
  const gp = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'queued'`).get(v);
  staffTransition(db, 'clinico', gp.id, 'start', { ...sys, now: at(20) });
  staffTransition(db, 'clinico', gp.id, 'finish', { ...sys, now: at(38) });
  assert.throws(() => markResultReady(db, 'clinico', gp.id, { ...sys, now: at(40) }), /хариугүй/);
  const r = markResultReady(db, 'clinico', lab.id, { ...sys, now: at(55) });
  assert.equal(r.result_min, 42);
  assert.throws(() => markResultReady(db, 'clinico', lab.id, { ...sys, now: at(56) }), /аль хэдийн/);

  const vt = visitTat(db, 'clinico', db.prepare('SELECT * FROM visits WHERE id = ?').get(v), at(60));
  assert.equal(vt.total_min, 38);
  const l = vt.steps.find((s) => s.code === 'LAB');
  assert.deepEqual([l.wait_min, l.response_min, l.service_min, l.total_min, l.result_min], [6, 2, 5, 13, 42]);
  assert.equal(l.within_target, true); // зорилт 15
  const g = vt.steps.find((s) => s.code === 'GP');
  assert.equal(g.total_min, 25); assert.equal(g.result, null);
  assert.equal(vt.service_min, 23);
  assert.equal(vt.other_min, 0, 'алхам дуусмагц дараагийнх шууд дараалалд орсон');
  assert.equal(vt.results_ready, 1);
});

test('HIS-ийн цаг (at) өмнөх үйл явдлаас эрт бол татгалзана', () => {
  const db = openDb(); seedOrg(db);
  const v = createVisit(db, { orgId: 'clinico', patientRef: randomUUID(), steps: [{ service_code: 'LAB' }] }, { ...sys, now: T0 });
  checkIn(db, 'clinico', v, null, { ...sys, now: at(5) });
  const s = db.prepare('SELECT * FROM visit_steps WHERE visit_id = ?').get(v);
  assert.throws(() => staffTransition(db, 'clinico', s.id, 'start', { ...sys, now: at(4) }), /эрт/);
  staffTransition(db, 'clinico', s.id, 'start', { ...sys, now: at(9) });
  staffTransition(db, 'clinico', s.id, 'finish', { ...sys, now: at(12) });
  assert.throws(() => markResultReady(db, 'clinico', s.id, { ...sys, now: at(11) }), /эрт/);
});

test('мобайл guide: дууссан алхамд TAT, хариуны төлөв; явцын TAT', () => {
  const { db, v, lab } = flow();
  let g = buildGuide(db, 'clinico', v, at(14));
  const c = g.completed.find((x) => x.step_id === lab.id);
  assert.equal(c.tat.total_min, 13); assert.equal(c.tat.target_min, 15);
  assert.equal(c.result.status, 'pending');
  assert.equal(g.results.length, 1);
  assert.equal(g.current.service_code, 'GP');
  assert.ok(g.current.tat.expected_total_min > 0);
  assert.equal(g.current.tat.result_expected_min, null);
  assert.equal(g.tat.total_min, 14);
  markResultReady(db, 'clinico', lab.id, { ...sys, now: at(30) });
  g = buildGuide(db, 'clinico', v, at(31));
  assert.equal(g.results[0].status, 'ready');
});

test('HIS тайлан: үйлчилгээ, өрөө, хариу, хэтэрсэн тохиолдол', () => {
  const { db, v, lab } = flow();
  // зорилтоос хэтэрсэн GP
  const gp = db.prepare(`SELECT * FROM visit_steps WHERE visit_id = ? AND status = 'queued'`).get(v);
  staffTransition(db, 'clinico', gp.id, 'start', { ...sys, now: at(50) });
  staffTransition(db, 'clinico', gp.id, 'finish', { ...sys, now: at(70) });
  const r = tatReport(db, 'clinico', { days: 1 }, at(80));
  const L = r.services.find((s) => s.code === 'LAB');
  assert.equal(L.n, 1); assert.equal(L.total.median, 13); assert.equal(L.within_target_pct, 100);
  assert.equal(L.result.pending, 1); assert.equal(L.result.overdue, 1, '67 мин > 60 зорилт');
  assert.equal(L.by_point.find((p) => p.n === 1).median_total_min, 13);
  assert.equal(L.by_hour.find((h) => h.hour === 10).n, 1, 'УБ цагаар бүлэглэнэ');
  const G = r.services.find((s) => s.code === 'GP');
  assert.equal(G.total.median, 57); assert.equal(G.within_target_pct, 0);
  assert.equal(r.outliers[0].code, 'GP');
  assert.equal(r.pending_results[0].step_id, lab.id);
  assert.equal(r.pending_results[0].overdue, true);
  assert.equal(r.visit.completed, 1);
  assert.equal(r.visit.total.median, 70);
  assert.ok(!JSON.stringify(r).includes('patient_ref'), 'тайланд өвчтөний мэдээлэл байхгүй');
});

test('миграц: хуучин схемтэй өгөгдлийн санд шинэ багана нэмэгдэнэ', async () => {
  const { DatabaseSync } = await import('node:sqlite');
  const { mkdtempSync } = await import('node:fs');
  const { join } = await import('node:path');
  const { tmpdir } = await import('node:os');
  const file = join(mkdtempSync(join(tmpdir(), 'guide-')), 'old.db');
  const old = new DatabaseSync(file);
  old.exec(`CREATE TABLE service_types (id TEXT PRIMARY KEY, org_id TEXT, code TEXT, name TEXT, default_minutes REAL, comfort_minutes REAL, priority INTEGER, prep_tips TEXT);
    CREATE TABLE visit_steps (id TEXT PRIMARY KEY, visit_id TEXT, org_id TEXT, service_type_id TEXT, service_point_id TEXT, point_locked INTEGER,
      requires TEXT, status TEXT, ticket_no TEXT, predicted_wait_min REAL, queued_at TEXT, called_at TEXT, started_at TEXT, ended_at TEXT);`);
  old.close();
  const db = openDb(file);
  const cols = (t) => db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
  assert.ok(cols('service_types').includes('tat_target_min'));
  assert.ok(cols('service_types').includes('result_target_min'));
  assert.ok(cols('visit_steps').includes('result_ready_at'));
  db.close();
});
