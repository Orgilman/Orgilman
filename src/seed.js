// Жишээ өгөгдөл: эмнэлгийн үйлчилгээний төрөл, цэгүүд, 3 долоо хоногийн түүхэн урсгал.
// Бодит өвчтөний мэдээлэл огт агуулахгүй — patient_ref бүр санамсаргүй UUID.
import { randomUUID } from 'node:crypto';
import { tx } from './db.js';
import { TZ_OFFSET_HOURS } from './engine/estimator.js';

export const SERVICE_TYPES = [
  { code: 'LAB', name: 'Цус, шинжилгээний дээж авах', default_minutes: 5, comfort_minutes: 10, priority: 50, tat_target_min: 15, result_target_min: 60,
    prep_tips: ['Цусны шинжилгээний өмнө 8–12 цаг өлөн байна (ус уухыг зөвшөөрнө).', 'Өглөөний эм уух эсэхээ эмчээсээ асуугаарай.'] },
  { code: 'US', name: 'Хэт авиан (ЭХО) шинжилгээ', default_minutes: 14, comfort_minutes: 15, priority: 10, tat_target_min: 30, result_target_min: 20,
    prep_tips: ['Хэвлийн ЭХО: 6–8 цаг өлөн байна.', 'Бага аарцгийн ЭХО: шинжилгээнээс 1 цагийн өмнө 1 литр ус ууж давсгаа дүүргэнэ.'] },
  { code: 'XRAY', name: 'Рентген зураг', default_minutes: 7, comfort_minutes: 15, priority: 10, tat_target_min: 20, result_target_min: 40,
    prep_tips: ['Төмөр эдлэл, гоёл чимэглэлээ авч ирэхгүй байх нь тохиромжтой.', 'Жирэмсэн байж болзошгүй бол ажилтанд заавал хэлнэ үү.'] },
  { code: 'ECG', name: 'Зүрхний цахилгаан бичлэг (ЭКГ)', default_minutes: 8, comfort_minutes: 10, priority: 10, tat_target_min: 20, result_target_min: 15,
    prep_tips: ['Шинжилгээний өмнө 10 минут тайван амраарай.', 'Биеийн тос, крем түрхэхгүй байх.'] },
  { code: 'GP', name: 'Эмчийн үзлэг', default_minutes: 18, comfort_minutes: 20, priority: 0, tat_target_min: 40, result_target_min: null,
    prep_tips: ['Өмнөх шинжилгээний хариу, ууж буй эмийн жагсаалтаа бэлдээрэй.'] },
  { code: 'PAY', name: 'Төлбөр тооцоо', default_minutes: 4, comfort_minutes: 5, priority: -10, tat_target_min: 10, result_target_min: null, prep_tips: [] },
];

export const SERVICE_POINTS = [
  { code: 'LAB', name: 'Цус авах 1', room: '104', floor: 1, wing: 'A' },
  { code: 'LAB', name: 'Цус авах 2', room: '105', floor: 1, wing: 'A' },
  { code: 'LAB', name: 'Цус авах 3', room: '210', floor: 2, wing: 'B' },
  { code: 'US', name: 'ЭХО 1', room: '301', floor: 3, wing: 'A' },
  { code: 'US', name: 'ЭХО 2', room: '315', floor: 3, wing: 'B' },
  { code: 'XRAY', name: 'Рентген', room: '120', floor: 1, wing: 'B' },
  { code: 'ECG', name: 'ЭКГ 1', room: '205', floor: 2, wing: 'A' },
  { code: 'ECG', name: 'ЭКГ 2', room: '212', floor: 2, wing: 'B' },
  { code: 'GP', name: 'Дотрын эмч 1', room: '401', floor: 4, wing: 'A' },
  { code: 'GP', name: 'Дотрын эмч 2', room: '402', floor: 4, wing: 'A' },
  { code: 'GP', name: 'Ерөнхий эмч', room: '410', floor: 4, wing: 'B' },
  { code: 'PAY', name: 'Касс 1', room: '101', floor: 1, wing: 'A' },
  { code: 'PAY', name: 'Касс 2', room: '102', floor: 1, wing: 'A' },
];

/** Ирэлтийн загварууд (HIS-ийн захиалгаас ирэх алхмууд). */
export const VISIT_TEMPLATES = [
  { weight: 3, name: 'Урьдчилан сэргийлэх үзлэг', steps: [
    { service_code: 'LAB' }, { service_code: 'US' }, { service_code: 'ECG' },
    { service_code: 'GP', requires: ['LAB', 'US', 'ECG'] }, { service_code: 'PAY' }] },
  { weight: 4, name: 'Эмчийн үзлэг + шинжилгээ', steps: [
    { service_code: 'GP' }, { service_code: 'LAB', requires: ['GP'] }, { service_code: 'PAY' }] },
  { weight: 3, name: 'Зөвхөн шинжилгээ', steps: [{ service_code: 'LAB' }, { service_code: 'PAY' }] },
  { weight: 2, name: 'Дүрс оношилгоо', steps: [{ service_code: 'US' }, { service_code: 'XRAY' }, { service_code: 'PAY' }] },
];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedOrg(db, orgId = 'clinico', name = 'Клинико эмнэлэг') {
  return tx(db, () => {
    db.prepare('INSERT OR IGNORE INTO organizations (id, name) VALUES (?, ?)').run(orgId, name);
    const typeIds = {};
    for (const t of SERVICE_TYPES) {
      const id = `${orgId}-${t.code.toLowerCase()}`;
      db.prepare(`INSERT OR IGNORE INTO service_types (id, org_id, code, name, default_minutes, comfort_minutes, priority, prep_tips,
        tat_target_min, result_target_min) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, orgId, t.code, t.name, t.default_minutes,
        t.comfort_minutes, t.priority, JSON.stringify(t.prep_tips), t.tat_target_min ?? null, t.result_target_min ?? null);
      typeIds[t.code] = id;
    }
    for (const p of SERVICE_POINTS) {
      db.prepare(`INSERT OR IGNORE INTO service_points (id, org_id, service_type_id, name, room, floor, wing, staff_count, is_open)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1)`).run(`${orgId}-p${p.room}`, orgId, typeIds[p.code], p.name, p.room, p.floor, p.wing);
    }
    return typeIds;
  });
}

const pick = (rand, items) => {
  const total = items.reduce((s, i) => s + i.weight, 0);
  let x = rand() * total;
  for (const i of items) { x -= i.weight; if (x <= 0) return i; }
  return items[items.length - 1];
};

/** Ирэлтийн цагийн хуваарь: 9–11 цагт оргил, үдийн цайны үеэр бага. */
const HOURLY_RATE = { 8: 7, 9: 13, 10: 15, 11: 12, 12: 5, 13: 6, 14: 9, 15: 10, 16: 7, 17: 3 };

/**
 * Түүхэн урсгалыг дарааллын бодит симуляцаар үүсгэнэ (хүлээлт, үйлчилгээний хугацаа логик уялдаатай).
 */
export function seedHistory(db, orgId = 'clinico', { days = 21, now = new Date(), seed = 42 } = {}) {
  const rand = mulberry32(seed);
  const types = new Map(db.prepare('SELECT * FROM service_types WHERE org_id = ?').all(orgId).map((t) => [t.code, t]));
  const points = db.prepare('SELECT * FROM service_points WHERE org_id = ?').all(orgId);
  const lognormal = (mean) => Math.max(1, mean * Math.exp(0.35 * gauss(rand) - 0.06));
  // Цэг бүрийн «хурд» өөр (туршлагатай ажилтан хурдан)
  const speed = new Map(points.map((p) => [p.id, 0.8 + rand() * 0.45]));
  const offsetMs = TZ_OFFSET_HOURS * 3600000;
  const localMidnight = (d) => {
    const local = new Date(d.getTime() + offsetMs);
    return Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - offsetMs;
  };
  let count = 0;
  tx(db, () => {
    const insVisit = db.prepare(`INSERT INTO visits (id, org_id, patient_ref, status, scheduled_at, checked_in_at, completed_at, created_at)
      VALUES (?, ?, ?, 'completed', ?, ?, ?, ?)`);
    const insStep = db.prepare(`INSERT INTO visit_steps (id, visit_id, org_id, service_type_id, service_point_id, requires, status,
      ticket_no, predicted_wait_min, queued_at, called_at, started_at, ended_at, result_ready_at)
      VALUES (?, ?, ?, ?, ?, ?, 'done', ?, ?, ?, ?, ?, ?, ?)`);
    const insSurvey = db.prepare(`INSERT INTO surveys (id, visit_id, org_id, overall, wait_rating, staff_rating, guide_rating, nps,
      step_ratings, tags, comment, needs_followup, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, '{}', ?, NULL, ?, ?)`);
    for (let d = days; d >= 1; d--) {
      const dayStart = localMidnight(new Date(now.getTime() - d * 86400000));
      const weekday = new Date(dayStart + offsetMs).getUTCDay();
      if (weekday === 0) continue; // Ням гараг амарна
      const dayFactor = weekday === 6 ? 0.45 : weekday === 1 ? 1.2 : 1;
      // Цэг бүрийн завгүй интервалууд — дараалсан бус боловсруулалтад ч цаг хугацааны хувьд зөв байна
      const busy = new Map(points.map((p) => [p.id, []]));
      const earliest = (pid, t, dur) => {
        let start = t;
        for (const [a, b] of busy.get(pid)) {
          if (start + dur <= a) break;
          if (b > start) start = b;
        }
        return start;
      };
      const reserve = (pid, a, b) => {
        const list = busy.get(pid);
        list.push([a, b]);
        list.sort((x, y) => x[0] - y[0]);
      };
      const arrivals = [];
      for (let h = 8; h <= 17; h++) {
        const n = Math.round(HOURLY_RATE[h] * dayFactor * (0.8 + rand() * 0.4));
        for (let i = 0; i < n; i++) arrivals.push(dayStart + (h * 60 + rand() * 60) * 60000);
      }
      arrivals.sort((a, b) => a - b);
      for (const arrive of arrivals) {
        const tpl = pick(rand, VISIT_TEMPLATES);
        const visitId = randomUUID();
        let t = arrive;
        const stepRows = [];
        // Түүхэнд энгийн дараалал: эрэмбэ → загварын дараалал
        const ordered = [...tpl.steps].sort((a, b) => types.get(b.service_code).priority - types.get(a.service_code).priority);
        let totalWait = 0;
        for (const s of ordered) {
          const type = types.get(s.service_code);
          const cands = points.filter((p) => p.service_type_id === type.id);
          // Хуучин системд ихэнх хүн хамгийн ойрын (эхний) өрөө рүү очдог байсан гэж загварчилна
          const chosen = rand() < 0.3 ? cands[0] : cands[Math.floor(rand() * cands.length)];
          const dur = lognormal(type.default_minutes) * speed.get(chosen.id) * 60000;
          const start = earliest(chosen.id, t, dur);
          const end = start + dur;
          reserve(chosen.id, start, end);
          const waitMin = (start - t) / 60000;
          totalWait += waitMin;
          stepRows.push([randomUUID(), visitId, orgId, type.id, chosen.id, JSON.stringify(s.requires || []),
            `${type.code}-${chosen.room}-H`, Math.max(0, waitMin * (0.7 + rand() * 0.6)),
            iso(t), iso(Math.max(t, start - (0.5 + rand() * 2) * 60000)), iso(start), iso(end),
            type.result_target_min ? iso(end + lognormal(type.result_target_min * 0.75) * 60000) : null]);
          t = end + (1 + rand() * 3) * 60000;
        }
        insVisit.run(visitId, orgId, randomUUID(), iso(arrive), iso(arrive), iso(t), iso(arrive));
        for (const row of stepRows) insStep.run(...row);
        if (rand() < 0.35) {
          const base = totalWait < 15 ? 5 : totalWait < 35 ? 4 : totalWait < 60 ? 3 : 2;
          const overall = clamp(Math.round(base + (rand() - 0.5) * 1.5), 1, 5);
          const nps = clamp(Math.round(overall * 2 + (rand() - 0.5) * 3), 0, 10);
          const tags = overall <= 2 ? ['Хүлээлт урт байсан'] : overall >= 5 ? ['Хурдан шуурхай', 'Ажилтан эелдэг'] : [];
          insSurvey.run(randomUUID(), visitId, orgId, overall, clamp(base, 1, 5), clamp(overall + 1, 1, 5), null, nps,
            JSON.stringify(tags), overall <= 2 || nps <= 4 ? 1 : 0, iso(t + 600000));
        }
        count++;
      }
    }
  });
  return count;
}

const iso = (ms) => new Date(ms).toISOString();
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function gauss(rand) {
  const u = Math.max(rand(), 1e-9);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}
