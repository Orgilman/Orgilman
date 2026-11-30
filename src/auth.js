// HMAC-SHA256 гарын үсэгтэй, хугацаатай токен.
//   patient: { typ:'patient', org, visit, sub(patient_ref), exp }
//   staff:   { typ:'staff',   org, sub(user_id), role, exp }
// Токенд нэр, РД зэрэг хувийн мэдээлэл оруулахгүй.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const STAFF_ROLES = ['reception', 'nurse', 'doctor', 'lab', 'cashier', 'admin'];

const b64 = (buf) => Buffer.from(buf).toString('base64url');

export function signToken(payload, secret) {
  const body = b64(JSON.stringify(payload));
  const sig = createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifyToken(token, secret, now = Date.now()) {
  if (typeof token !== 'string' || token.length > 2048) return null;
  const [body, sig, extra] = token.split('.');
  if (!body || !sig || extra !== undefined) return null;
  const expected = createHmac('sha256', secret).update(body).digest();
  let given;
  try { given = Buffer.from(sig, 'base64url'); } catch { return null; }
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  let payload;
  try { payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')); } catch { return null; }
  if (!payload || typeof payload.exp !== 'number' || payload.exp * 1000 <= now) return null;
  if (payload.typ !== 'patient' && payload.typ !== 'staff') return null;
  return payload;
}

export function issuePatientToken({ orgId, visitId, patientRef }, cfg, now = Date.now()) {
  return signToken({
    typ: 'patient', org: orgId, visit: visitId, sub: patientRef,
    exp: Math.floor(now / 1000) + cfg.patientTokenTtlHours * 3600,
  }, cfg.tokenSecret);
}

export function issueStaffToken({ orgId, userId, role }, cfg, now = Date.now()) {
  if (!STAFF_ROLES.includes(role)) throw new Error('unknown role');
  return signToken({
    typ: 'staff', org: orgId, sub: userId, role,
    exp: Math.floor(now / 1000) + cfg.staffTokenTtlHours * 3600,
  }, cfg.tokenSecret);
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ''));
  const y = Buffer.from(String(b ?? ''));
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
}
