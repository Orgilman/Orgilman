// Үйлчилгээний дараах сэтгэл ханамж: хүлээн авах, шинжилгээ, системд экспортлох.
import { randomUUID } from 'node:crypto';
import { tx, parseJson } from '../db.js';
import { audit } from './audit.js';
import { getVisit, SURVEY_TAGS } from './visits.js';
import { badRequest, conflict, intIn } from '../http/util.js';
import { minutesBetween, round1 } from '../engine/estimator.js';

const MAX_COMMENT = 1000;

export function submitSurvey(db, orgId, visitId, body, { actor, ip, emitter, now = new Date() }) {
  return tx(db, () => {
    const v = getVisit(db, orgId, visitId);
    if (v.status !== 'completed') throw conflict('Үйлчилгээ дууссаны дараа үнэлгээ өгнө');
    if (db.prepare('SELECT 1 FROM surveys WHERE visit_id = ?').get(v.id)) throw conflict('Үнэлгээ аль хэдийн илгээгдсэн');

    const overall = intIn(body.overall, 1, 5, 'overall');
    const wait = intIn(body.wait_rating, 1, 5, 'wait_rating', { optional: true });
    const staff = intIn(body.staff_rating, 1, 5, 'staff_rating', { optional: true });
    const guide = intIn(body.guide_rating, 1, 5, 'guide_rating', { optional: true });
    const nps = intIn(body.nps, 0, 10, 'nps', { optional: true });

    const stepIds = new Set(db.prepare(`SELECT id FROM visit_steps WHERE visit_id = ? AND status = 'done'`).all(v.id).map((r) => r.id));
    const stepRatings = {};
    if (body.step_ratings != null) {
      if (typeof body.step_ratings !== 'object' || Array.isArray(body.step_ratings)) throw badRequest('step_ratings буруу');
      for (const [k, val] of Object.entries(body.step_ratings)) {
        if (!stepIds.has(k)) throw badRequest('step_ratings-д энэ ирэлтэд хамаарахгүй алхам байна');
        stepRatings[k] = intIn(val, 1, 5, 'step_ratings');
      }
    }
    const tags = Array.isArray(body.tags) ? [...new Set(body.tags.filter((t) => SURVEY_TAGS.includes(t)))] : [];
    let comment = body.comment == null ? null : String(body.comment).trim();
    if (comment && comment.length > MAX_COMMENT) throw badRequest(`Сэтгэгдэл ${MAX_COMMENT} тэмдэгтээс хэтрэхгүй`);
    if (!comment) comment = null;

    const lowStep = Object.values(stepRatings).some((r) => r <= 2);
    const needsFollowup = overall <= 2 || (nps != null && nps <= 4) || lowStep ? 1 : 0;
    const id = randomUUID();
    db.prepare(`INSERT INTO surveys (id, visit_id, org_id, overall, wait_rating, staff_rating, guide_rating, nps,
      step_ratings, tags, comment, needs_followup, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, v.id, orgId, overall, wait, staff, guide, nps, JSON.stringify(stepRatings), JSON.stringify(tags), comment, needsFollowup, now.toISOString());
    audit(db, { orgId, actor, action: 'create', resourceType: 'survey', resourceId: id, patientRef: v.patient_ref, ip, now });
    // Чөлөөт текст (comment) webhook-оор явуулахгүй — шаардлагатай бол export API-аар аудиттай татна
    emitter?.emit('survey.submitted', {
      survey_id: id, visit_id: v.id, org_id: orgId, patient_ref: v.patient_ref,
      overall, wait_rating: wait, staff_rating: staff, guide_rating: guide, nps, tags,
      has_comment: !!comment, needs_followup: !!needsFollowup,
    });
    return { id, needs_followup: !!needsFollowup };
  });
}

/** Сэтгэл ханамжийн бүртгэлийг CRM / чанарын алба руу экспортлох (аудиттай). */
export function exportSurveys(db, orgId, { since, limit = 500 }, { actor, ip, now = new Date() }) {
  const sinceIso = since && !Number.isNaN(Date.parse(since)) ? new Date(since).toISOString() : new Date(now - 7 * 86400000).toISOString();
  const n = Math.min(Math.max(Number(limit) || 500, 1), 5000);
  const rows = db.prepare(`SELECT s.*, v.patient_ref FROM surveys s JOIN visits v ON v.id = s.visit_id
    WHERE s.org_id = ? AND s.created_at >= ? ORDER BY s.created_at LIMIT ?`).all(orgId, sinceIso, n)
    .map((r) => ({ ...r, step_ratings: parseJson(r.step_ratings, {}), tags: parseJson(r.tags, []), needs_followup: !!r.needs_followup }));
  audit(db, { orgId, actor, action: 'export', resourceType: 'survey', resourceId: `since:${sinceIso}`, ip, now,
    changes: { after: { count: rows.length } } });
  return rows;
}

/** Удирдлагын шинжилгээ: хүлээлт, үйлчилгээний хугацаа, таамаглалын нарийвчлал, сэтгэл ханамж. */
export function analytics(db, orgId, { days = 7 } = {}, now = new Date()) {
  const d = Math.min(Math.max(Number(days) || 7, 1), 90);
  const since = new Date(now - d * 86400000).toISOString();
  const services = db.prepare(`
    SELECT t.id, t.code, t.name, t.comfort_minutes,
      COUNT(s.id) AS served,
      AVG((julianday(s.started_at) - julianday(s.queued_at)) * 1440) AS avg_wait,
      AVG((julianday(s.ended_at) - julianday(s.started_at)) * 1440) AS avg_service,
      AVG(ABS(s.predicted_wait_min - (julianday(s.started_at) - julianday(s.queued_at)) * 1440)) AS mae,
      SUM(CASE WHEN (julianday(s.started_at) - julianday(s.queued_at)) * 1440 <= t.comfort_minutes THEN 1 ELSE 0 END) AS comfy
    FROM service_types t
    LEFT JOIN visit_steps s ON s.service_type_id = t.id AND s.status = 'done' AND s.ended_at >= ? AND s.queued_at IS NOT NULL
    WHERE t.org_id = ?
    GROUP BY t.id ORDER BY t.priority DESC, t.name`).all(since, orgId)
    .map((r) => ({
      code: r.code, name: r.name, served: r.served, comfort_minutes: r.comfort_minutes,
      avg_wait_min: r.avg_wait == null ? null : round1(r.avg_wait),
      avg_service_min: r.avg_service == null ? null : round1(r.avg_service),
      prediction_mae_min: r.mae == null ? null : round1(r.mae),
      comfortable_pct: r.served ? Math.round((100 * r.comfy) / r.served) : null,
    }));

  const visits = db.prepare(`SELECT checked_in_at, completed_at FROM visits
    WHERE org_id = ? AND status = 'completed' AND completed_at >= ? AND checked_in_at IS NOT NULL`).all(orgId, since);
  const totalTimes = visits.map((v) => minutesBetween(v.checked_in_at, v.completed_at));

  const s = db.prepare(`SELECT overall, wait_rating, staff_rating, guide_rating, nps, tags, needs_followup FROM surveys
    WHERE org_id = ? AND created_at >= ?`).all(orgId, since);
  const avg = (k) => { const xs = s.map((r) => r[k]).filter((x) => x != null); return xs.length ? round1(xs.reduce((a, b) => a + b, 0) / xs.length) : null; };
  const npsVals = s.map((r) => r.nps).filter((x) => x != null);
  const npsScore = npsVals.length
    ? Math.round((100 * (npsVals.filter((x) => x >= 9).length - npsVals.filter((x) => x <= 6).length)) / npsVals.length) : null;
  const tagCounts = {};
  for (const r of s) for (const t of parseJson(r.tags, [])) tagCounts[t] = (tagCounts[t] || 0) + 1;

  const followups = db.prepare(`SELECT id, visit_id, overall, nps, tags, comment, created_at FROM surveys
    WHERE org_id = ? AND needs_followup = 1 AND created_at >= ? ORDER BY created_at DESC LIMIT 20`).all(orgId, since)
    .map((r) => ({ ...r, tags: parseJson(r.tags, []), comment: r.comment ? r.comment.slice(0, 200) : null }));

  return {
    period_days: d,
    services,
    visits: {
      completed: visits.length,
      avg_total_min: totalTimes.length ? round1(totalTimes.reduce((a, b) => a + b, 0) / totalTimes.length) : null,
    },
    satisfaction: {
      responses: s.length,
      response_rate_pct: visits.length ? Math.round((100 * s.length) / visits.length) : null,
      avg_overall: avg('overall'), avg_wait: avg('wait_rating'), avg_staff: avg('staff_rating'), avg_guide: avg('guide_rating'),
      nps: npsScore, tags: tagCounts, followups_open: s.filter((r) => r.needs_followup).length,
    },
    followups,
  };
}
