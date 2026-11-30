// Тохиргоог орчны хувьсагчаас уншина. Нууц түлхүүрийг клиент кодонд хэзээ ч оруулахгүй.
import { randomBytes } from 'node:crypto';

function int(name, fallback) {
  const v = Number.parseInt(process.env[name] ?? '', 10);
  return Number.isFinite(v) ? v : fallback;
}

export function loadConfig(overrides = {}) {
  const isProd = process.env.NODE_ENV === 'production';
  const tokenSecret = process.env.TOKEN_SECRET || (isProd ? '' : randomBytes(32).toString('hex'));
  if (!tokenSecret || tokenSecret.length < 32) {
    throw new Error('TOKEN_SECRET хамгийн багадаа 32 тэмдэгт байх ёстой');
  }
  return {
    port: int('PORT', 8080),
    dbPath: process.env.DB_PATH || './data/guide.db',
    tokenSecret,
    // "org_id:key,org_id2:key2" — түлхүүр бүр зөвхөн өөрийн байгууллагад хандана
    integrationKeys: parseKeys(process.env.INTEGRATION_API_KEYS || (isProd ? '' : 'clinico:dev-integration-key')),
    trustProxy: process.env.TRUST_PROXY === '1',
    patientTokenTtlHours: int('PATIENT_TOKEN_TTL_HOURS', 24),
    staffTokenTtlHours: int('STAFF_TOKEN_TTL_HOURS', 12),
    eventsWebhookUrl: process.env.EVENTS_WEBHOOK_URL || '',
    eventsWebhookSecret: process.env.EVENTS_WEBHOOK_SECRET || '',
    corsOrigins: (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),
    ...overrides,
  };
}

function parseKeys(raw) {
  const map = new Map();
  for (const pair of raw.split(',').map((s) => s.trim()).filter(Boolean)) {
    const i = pair.indexOf(':');
    const org = pair.slice(0, i).trim();
    const key = pair.slice(i + 1).trim();
    if (i < 1 || key.length < 16) throw new Error('INTEGRATION_API_KEYS формат: org_id:key (key 16+ тэмдэгт)');
    map.set(key, org);
  }
  return map;
}
