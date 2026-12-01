// HTTP API. Бүх хүсэлтэд байгууллагын ID-г токеноос авч, query бүрт сервер талд шалгана.
import { readFile } from 'node:fs/promises';
import { join, normalize, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRouter, readJson, send, sendError, unauthorized, forbidden, badRequest, notFound } from './http/util.js';
import { verifyToken, issuePatientToken, issueStaffToken, safeEqual, STAFF_ROLES } from './auth.js';
import {
  createVisit, checkIn, updateLocation, switchPoint, cancelVisit, staffTransition, updatePoint,
  buildGuide, publicLoad, staffBoard, getVisit, markResultReady,
} from './services/visits.js';
import { tatReport, visitTat } from './engine/tat.js';
import { submitSurvey, exportSurveys, analytics } from './services/surveys.js';
import { createEmitter } from './services/events.js';
import { audit } from './services/audit.js';

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };

// Үүрэг бүрийн эрх
const CAN = {
  board: STAFF_ROLES,
  step: STAFF_ROLES,
  point: ['admin', 'reception', 'nurse'],
  analytics: ['admin'],
  tat: STAFF_ROLES,                          // нэгтгэсэн TAT — өвчтөний мэдээлэлгүй
  result: ['lab', 'doctor', 'nurse', 'admin'], // хариу баталгаажсаныг тэмдэглэх
};

const STEP_ACTIONS = ['call', 'start', 'finish', 'skip', 'result'];

export function createApp({ db, cfg, clock = () => new Date(), emitter = createEmitter(cfg) }) {
  const r = createRouter();

  const bearer = (req) => {
    const h = req.headers.authorization || '';
    return h.startsWith('Bearer ') ? h.slice(7).trim() : null;
  };
  const ipOf = (req) => (cfg.trustProxy && req.headers['x-forwarded-for']
    ? String(req.headers['x-forwarded-for']).split(',')[0].trim() : req.socket.remoteAddress) || null;

  const auth = (req, typ) => {
    const p = verifyToken(bearer(req), cfg.tokenSecret, clock().getTime());
    if (!p) throw unauthorized();
    if (typ && p.typ !== typ) throw forbidden();
    return p;
  };
  const staff = (req, perm) => {
    const p = auth(req, 'staff');
    if (!CAN[perm].includes(p.role)) throw forbidden();
    return { ...p, actor: { type: 'staff', id: p.sub } };
  };
  /** Үйлчлүүлэгч зөвхөн өөрийн ирэлтэд хандана. Бусдынхыг 404 гэж хариулна (оршин буйг ч задлахгүй). */
  const patientFor = (req, visitId) => {
    const p = auth(req, 'patient');
    if (p.visit !== visitId) throw notFound();
    return { ...p, actor: { type: 'patient', id: p.sub } };
  };
  const integration = (req) => {
    const key = req.headers['x-api-key'];
    for (const [k, org] of cfg.integrationKeys) if (safeEqual(key, k)) return { org, actor: { type: 'integration', id: `key:${org}` } };
    throw unauthorized();
  };
  const ctxOf = (req, actor) => ({ actor, ip: ipOf(req), emitter, now: clock() });
  /** HIS-ээс ирсэн үйл явдлын цаг: өгөөгүй бол одоо; ирээдүй эсвэл 24 цагаас хуучин бол татгалзана. */
  const eventTime = (at) => {
    const now = clock();
    if (at == null) return now;
    const t = new Date(at);
    if (Number.isNaN(t.getTime())) throw badRequest('at буруу огноо');
    if (t.getTime() > now.getTime() + 60000) throw badRequest('at ирээдүйн цаг байна');
    if (t.getTime() < now.getTime() - 86400000) throw badRequest('at 24 цагаас хуучин байна');
    return t;
  };

  // ── Олон нийтэд нээлттэй (өвчтөний мэдээлэлгүй) ──
  r.get('/api/v1/health', () => ({ ok: true }));
  r.get('/api/v1/orgs/:org/load', ({ params }) => publicLoad(db, params.org, clock()));

  // ── Эрхэм найз апп (үйлчлүүлэгчийн токен) ──
  r.get('/api/v1/visits/:id/guide', ({ req, params }) => {
    const p = patientFor(req, params.id);
    return buildGuide(db, p.org, params.id, clock());
  });
  r.post('/api/v1/visits/:id/checkin', ({ req, params, body }) => {
    const p = patientFor(req, params.id);
    checkIn(db, p.org, params.id, body.location, ctxOf(req, p.actor));
    return buildGuide(db, p.org, params.id, clock());
  });
  r.post('/api/v1/visits/:id/location', ({ req, params, body }) => {
    const p = patientFor(req, params.id);
    updateLocation(db, p.org, params.id, body.location ?? body);
    return buildGuide(db, p.org, params.id, clock());
  });
  r.post('/api/v1/visits/:id/steps/:stepId/switch', ({ req, params, body }) => {
    const p = patientFor(req, params.id);
    switchPoint(db, p.org, params.id, params.stepId, body.service_point_id, ctxOf(req, p.actor));
    return buildGuide(db, p.org, params.id, clock());
  });
  r.get('/api/v1/visits/:id/tat', ({ req, params }) => {
    const p = patientFor(req, params.id);
    return visitTat(db, p.org, getVisit(db, p.org, params.id), clock());
  });
  r.post('/api/v1/visits/:id/cancel', ({ req, params }) => {
    const p = patientFor(req, params.id);
    cancelVisit(db, p.org, params.id, ctxOf(req, p.actor));
    return buildGuide(db, p.org, params.id, clock());
  });
  r.post('/api/v1/visits/:id/survey', ({ req, params, body }) => {
    const p = patientFor(req, params.id);
    return { status: 201, data: submitSurvey(db, p.org, params.id, body, ctxOf(req, p.actor)) };
  });

  // ── Ажилтан ──
  r.get('/api/v1/staff/me', ({ req }) => {
    const p = auth(req, 'staff');
    return { user_id: p.sub, role: p.role, org_id: p.org, permissions: Object.keys(CAN).filter((k) => CAN[k].includes(p.role)) };
  });
  r.get('/api/v1/staff/board', ({ req }) => staffBoard(db, staff(req, 'board').org, clock()));
  r.post('/api/v1/staff/steps/:stepId/:action', ({ req, params }) => {
    if (!STEP_ACTIONS.includes(params.action)) throw notFound();
    const p = staff(req, params.action === 'result' ? 'result' : 'step');
    if (params.action === 'result') return markResultReady(db, p.org, params.stepId, ctxOf(req, p.actor));
    staffTransition(db, p.org, params.stepId, params.action, ctxOf(req, p.actor));
    return { ok: true };
  });
  r.get('/api/v1/staff/tat', ({ req, url }) => {
    const p = staff(req, 'tat');
    return tatReport(db, p.org, { days: url.searchParams.get('days'), serviceCode: url.searchParams.get('service') }, clock());
  });
  r.patch('/api/v1/staff/points/:id', ({ req, params, body }) => {
    const p = staff(req, 'point');
    return updatePoint(db, p.org, params.id, body, ctxOf(req, p.actor));
  });
  r.get('/api/v1/staff/analytics', ({ req, url }) => {
    const p = staff(req, 'analytics');
    return analytics(db, p.org, { days: url.searchParams.get('days') }, clock());
  });

  // ── Сервер хоорондын интеграц (Эрхэм найз backend, HIS) ──
  r.post('/api/v1/integration/visits', ({ req, body }) => {
    const i = integration(req);
    const visitId = createVisit(db, { orgId: i.org, patientRef: body.patient_ref, scheduledAt: body.scheduled_at, steps: body.steps }, ctxOf(req, i.actor));
    const token = issuePatientToken({ orgId: i.org, visitId, patientRef: body.patient_ref }, cfg, clock().getTime());
    return { status: 201, data: { visit_id: visitId, patient_token: token } };
  });
  r.post('/api/v1/integration/visits/:id/token', ({ req, params }) => {
    const i = integration(req);
    const v = getVisit(db, i.org, params.id);
    return { patient_token: issuePatientToken({ orgId: i.org, visitId: v.id, patientRef: v.patient_ref }, cfg, clock().getTime()) };
  });
  r.post('/api/v1/integration/staff-tokens', ({ req, body }) => {
    const i = integration(req);
    if (!body.user_id || typeof body.user_id !== 'string' || body.user_id.length > 64) throw badRequest('user_id шаардлагатай');
    if (!STAFF_ROLES.includes(body.role)) throw badRequest(`role: ${STAFF_ROLES.join(', ')}`);
    audit(db, { orgId: i.org, actor: i.actor, action: 'create', resourceType: 'staff_token', resourceId: body.user_id, ip: ipOf(req), now: clock() });
    return { staff_token: issueStaffToken({ orgId: i.org, userId: body.user_id, role: body.role }, cfg, clock().getTime()) };
  });
  r.get('/api/v1/integration/surveys', ({ req, url }) => {
    const i = integration(req);
    return { surveys: exportSurveys(db, i.org, { since: url.searchParams.get('since'), limit: url.searchParams.get('limit') }, ctxOf(req, i.actor)) };
  });
  // HIS / LIS урсгалын цагийг өөрөө илгээх (бодит цагаар `at`). TAT-ыг HIS-ийн цагаар тооцно.
  r.post('/api/v1/integration/steps/:stepId/events', ({ req, params, body }) => {
    const i = integration(req);
    if (!STEP_ACTIONS.includes(body.action)) throw badRequest(`action: ${STEP_ACTIONS.join(', ')}`);
    const ctx = { ...ctxOf(req, i.actor), now: eventTime(body.at) };
    if (body.action === 'result') return markResultReady(db, i.org, params.stepId, ctx);
    staffTransition(db, i.org, params.stepId, body.action, ctx);
    return { ok: true };
  });
  r.get('/api/v1/integration/tat', ({ req, url }) => {
    const i = integration(req);
    return tatReport(db, i.org, { days: url.searchParams.get('days'), serviceCode: url.searchParams.get('service') }, clock());
  });
  r.get('/api/v1/integration/visits/:id/tat', ({ req, params }) => {
    const i = integration(req);
    const v = getVisit(db, i.org, params.id);
    audit(db, { orgId: i.org, actor: i.actor, action: 'read', resourceType: 'visit_tat', resourceId: v.id, patientRef: v.patient_ref, ip: ipOf(req), now: clock() });
    return visitTat(db, i.org, v, clock());
  });
  r.get('/api/v1/integration/analytics', ({ req, url }) => {
    const i = integration(req);
    return analytics(db, i.org, { days: url.searchParams.get('days') }, clock());
  });

  const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'",
  };

  async function serveStatic(req, res, pathname) {
    let p = pathname;
    if (p === '/' ) { res.writeHead(302, { Location: '/app/' }); return res.end(); }
    if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(PUBLIC_DIR, p));
    if (!file.startsWith(PUBLIC_DIR)) throw notFound();
    let data;
    try { data = await readFile(file); } catch { throw notFound(); }
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', ...securityHeaders });
    res.end(data);
  }

  function cors(req, res) {
    const origin = req.headers.origin;
    if (origin && cfg.corsOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    }
  }

  return async function handler(req, res) {
    const started = Date.now();
    const url = new URL(req.url, 'http://localhost');
    try {
      cors(req, res);
      if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
      if (!url.pathname.startsWith('/api/')) {
        if (req.method !== 'GET') throw notFound();
        return await serveStatic(req, res, url.pathname);
      }
      const m = r.match(req.method, url.pathname);
      if (!m) throw notFound();
      const body = await readJson(req);
      const out = await m.handler({ req, res, params: m.params, body, url });
      if (out && out.status && out.data) send(res, out.status, out.data, securityHeaders);
      else send(res, 200, out, securityHeaders);
    } catch (err) {
      sendError(res, err);
    } finally {
      // Зөвхөн метод, зам (UUID), статус — хүсэлтийн бие, токен, query логлохгүй
      if (cfg.logRequests) console.log(`${req.method} ${url.pathname} ${res.statusCode} ${Date.now() - started}ms`);
    }
  };
}
