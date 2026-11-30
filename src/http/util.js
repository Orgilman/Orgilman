// HTTP туслах функцууд. Алдааны мессежид өвчтөний мэдээлэл оруулахгүй.
import { randomUUID } from 'node:crypto';

export class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const notFound = () => new HttpError(404, 'not_found', 'Олдсонгүй');
export const forbidden = () => new HttpError(403, 'forbidden', 'Хандах эрхгүй');
export const unauthorized = () => new HttpError(401, 'unauthorized', 'Нэвтрэх шаардлагатай эсвэл токены хугацаа дууссан');
export const badRequest = (message) => new HttpError(400, 'bad_request', message);
export const conflict = (message) => new HttpError(409, 'conflict', message);

const MAX_BODY = 64 * 1024;

export async function readJson(req) {
  if (req.method === 'GET' || req.method === 'HEAD') return {};
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, 'too_large', 'Хүсэлт хэт том байна');
    chunks.push(chunk);
  }
  if (!size) return {};
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (body === null || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw badRequest('JSON буруу байна');
  }
}

export function send(res, status, data, headers = {}) {
  const body = data === undefined ? '' : JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(body);
}

/** Серверийн алдааг нууц ID-аар бүртгэж, хэрэглэгчид зөвхөн тэр ID-г харуулна. */
export function sendError(res, err) {
  if (err instanceof HttpError) return send(res, err.status, { error: { code: err.code, message: err.message } });
  const errorId = randomUUID();
  // Зөвхөн алдааны төрөл, stack — хүсэлтийн бие, өвчтөний мэдээлэл логлохгүй
  console.error(`[error ${errorId}]`, err?.name, err?.message, err?.stack?.split('\n').slice(1, 4).join(' | '));
  return send(res, 500, { error: { code: 'internal', message: 'Системийн алдаа гарлаа', error_id: errorId } });
}

/** Энгийн маршрутчлагч: '/api/v1/visits/:id' хэлбэрийн загвар. */
export function createRouter() {
  const routes = [];
  const add = (method, pattern, handler) => {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/\/:([a-zA-Z_]+)/g, (_, k) => { keys.push(k); return '/([^/]+)'; }) + '/?$');
    routes.push({ method, re, keys, handler });
  };
  const match = (method, path) => {
    for (const r of routes) {
      if (r.method !== method) continue;
      const m = r.re.exec(path);
      if (m) {
        const params = {};
        r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
        return { handler: r.handler, params };
      }
    }
    return null;
  };
  return {
    get: (p, h) => add('GET', p, h), post: (p, h) => add('POST', p, h),
    patch: (p, h) => add('PATCH', p, h), match,
  };
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function intIn(v, min, max, name, { optional = false } = {}) {
  if (v === undefined || v === null || v === '') {
    if (optional) return null;
    throw badRequest(`${name} заавал шаардлагатай`);
  }
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) throw badRequest(`${name} ${min}–${max} хооронд бүхэл тоо байна`);
  return n;
}
