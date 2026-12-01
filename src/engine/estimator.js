// Хүлээлт тооцоолох хөдөлгүүр.
//
// 1) Үйлчилгээний дундаж хугацаа: тухайн цэгт сүүлд дууссан ≤30 үйлчилгээний медиан утгыг
//    үндсэн (default) хугацаатай Bayes маягаар холино — түүх цөөн үед хэт хэлбэлзэхээс сэргийлнэ.
// 2) Хүлээлт: c ажилтантай дарааллыг дараалсан симуляцаар тооцно. Одоо үйлчилж буй хүн бүрийн
//    үлдсэн хугацаа + дараалалд байгаа хүн бүрт дундаж хугацаа.
// 3) Тав тух: хүлээлтийг үйлчилгээний төрлийн «тухтай хүлээлт»-тэй харьцуулж 3 түвшинд ангилна.

const PRIOR_WEIGHT = 5;     // default хугацааг хэдэн ажиглалттай тэнцүүлэх вэ
const SAMPLE_LIMIT = 30;
const MIN_REMAINING_FRACTION = 0.15; // дундаж хугацаагаа хэтэрсэн ч дор хаяж ийм хувь үлдсэн гэж үзнэ

// Байгууллагын цагийн бүс (Монгол: UTC+8, зуны цаг байхгүй). Сервер UTC дээр ажилласан ч зөв тооцно.
export const TZ_OFFSET_HOURS = Number(process.env.TZ_OFFSET_HOURS ?? 8);
const TZ_MOD = `${TZ_OFFSET_HOURS >= 0 ? '+' : ''}${TZ_OFFSET_HOURS} hours`;

/** Огнооны орон нутгийн цаг, гараг (0=Ням). */
export function localParts(date) {
  const d = new Date(new Date(date).getTime() + TZ_OFFSET_HOURS * 3600000);
  return { hour: d.getUTCHours(), minute: d.getUTCMinutes(), weekday: d.getUTCDay(), day: d.toISOString().slice(0, 10) };
}

export const minutesBetween = (a, b) => (new Date(b) - new Date(a)) / 60000;

export function median(values) {
  if (!values.length) return null;
  const s = [...values].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Үйлчилгээний цэгийн дундаж үйлчилгээний хугацаа (минут). */
export function serviceTimeStats(db, pointId, defaultMinutes, now = new Date()) {
  const since = new Date(now.getTime() - 14 * 86400000).toISOString();
  const rows = db.prepare(`
    SELECT (julianday(ended_at) - julianday(started_at)) * 1440 AS d
    FROM visit_steps
    WHERE service_point_id = ? AND status = 'done'
      AND started_at IS NOT NULL AND ended_at IS NOT NULL AND ended_at >= ?
    ORDER BY ended_at DESC LIMIT ?`).all(pointId, since, SAMPLE_LIMIT);
  const samples = rows.map((r) => r.d).filter((d) => d > 0.2 && d < 240);
  const med = median(samples);
  const n = samples.length;
  const avg = med == null ? defaultMinutes : (n * med + PRIOR_WEIGHT * defaultMinutes) / (n + PRIOR_WEIGHT);
  return { avgMin: round1(avg), samples: n };
}

/**
 * c серверийн дарааллын симуляц.
 * @param servers   ажиллаж буй ажилтны тоо
 * @param remaining одоо үйлчилж буй хүмүүсийн үлдсэн хугацаа (минут)
 * @param waiting   дараалалд хүлээж буй хүний тоо
 * @param avg       нэг хүнд зарцуулах дундаж хугацаа
 * @returns { starts: дараалалд байгаа хүн бүрийн эхлэх хүртэлх минут, nextWait: шинээр ирсэн хүний хүлээлт }
 */
export function simulateQueue({ servers, remaining, waiting, avg }) {
  if (!servers || servers < 1) return { starts: new Array(waiting).fill(Infinity), nextWait: Infinity };
  const free = new Array(servers).fill(0);
  // Одоо үйлчилж байгаа хүмүүсийг серверүүдэд хуваарилна (сервер тооноос олон байж болно — давхар бүртгэл)
  const busy = [...remaining].sort((a, b) => a - b);
  for (const r of busy) {
    const i = argmin(free);
    free[i] += Math.max(0, r);
  }
  const starts = [];
  for (let k = 0; k < waiting; k++) {
    const i = argmin(free);
    starts.push(free[i]);
    free[i] += avg;
  }
  return { starts, nextWait: free[argmin(free)] };
}

/** Тав тухын түвшин. Өнгөнөөс гадна тэмдэг, текстээр давхар илэрхийлнэ. */
export function comfortLevel(waitMin, comfortMinutes) {
  if (!Number.isFinite(waitMin)) return { level: 'closed', label: 'Хаалттай', symbol: '✕' };
  if (waitMin <= comfortMinutes) return { level: 'low', label: 'Тухтай', symbol: '●' };
  if (waitMin <= comfortMinutes * 2) return { level: 'medium', label: 'Дунд зэрэг', symbol: '▲' };
  return { level: 'high', label: 'Ачаалалтай', symbol: '■' };
}

/** Нэг үйлчилгээний цэгийн одоогийн ачаалал, хүлээж буй алхам бүрийн тооцоолсон эхлэх хугацаа. */
export function pointLoad(db, point, type, now = new Date()) {
  const { avgMin, samples } = serviceTimeStats(db, point.id, type.default_minutes, now);
  const active = db.prepare(`
    SELECT id, status, ticket_no, queued_at, called_at, started_at FROM visit_steps
    WHERE service_point_id = ? AND status IN ('queued','called','in_service')`).all(point.id);
  const inService = active.filter((s) => s.status === 'in_service');
  // Дуудагдсан хүмүүс түрүүлнэ, дараа нь дараалалд орсон дарааллаар
  const waiting = active.filter((s) => s.status !== 'in_service').sort((a, b) => {
    if (a.status !== b.status) return a.status === 'called' ? -1 : 1;
    // Ижил цагт орсон бол тасалбарын дугаараар (цэг дээр дараалалд орсон дараалал)
    return String(a.queued_at).localeCompare(String(b.queued_at))
      || String(a.ticket_no ?? '').localeCompare(String(b.ticket_no ?? '')) || a.id.localeCompare(b.id);
  });
  const remaining = inService.map((s) => {
    const elapsed = minutesBetween(s.started_at, now);
    return Math.max(avgMin - elapsed, avgMin * MIN_REMAINING_FRACTION);
  });
  const servers = point.is_open ? Math.max(0, point.staff_count) : 0;
  const sim = simulateQueue({ servers, remaining, waiting: waiting.length, avg: avgMin });
  const startByStep = new Map(waiting.map((s, i) => [s.id, { minutes: sim.starts[i], ahead: i }]));
  const waitNew = sim.nextWait;
  return {
    point_id: point.id,
    service_type_id: type.id,
    is_open: !!point.is_open,
    servers,
    in_service: inService.length,
    waiting: waiting.length,
    avg_service_min: avgMin,
    service_samples: samples,
    wait_new_min: Number.isFinite(waitNew) ? round1(waitNew) : null,
    comfort: comfortLevel(waitNew, type.comfort_minutes),
    queue: waiting.map((s) => s.id),
    startByStep,
    _waitNew: waitNew,
  };
}

/**
 * Түүхэн «ердийн» хүлээлт: сүүлийн 28 хоногт тухайн цагт дараалалд орсон хүмүүсийн
 * бодит хүлээлтийн дундаж (дараалалд орсон → үйлчилгээ эхэлсэн).
 */
export function typicalWait(db, pointId, hour, now = new Date()) {
  const since = new Date(now.getTime() - 28 * 86400000).toISOString();
  const row = db.prepare(`
    SELECT AVG((julianday(started_at) - julianday(queued_at)) * 1440) AS w, COUNT(*) AS n
    FROM visit_steps
    WHERE service_point_id = ? AND started_at IS NOT NULL AND queued_at IS NOT NULL
      AND queued_at >= ? AND CAST(strftime('%H', queued_at, ?) AS INTEGER) = ?`)
    .get(pointId, since, TZ_MOD, hour);
  return row && row.n >= 3 ? round1(row.w) : null;
}

/**
 * Цаг тутмын ачааллын профайл (08–18 цаг): тухайн үйлчилгээнүүдийн түүхэн дундаж хүлээлтийн нийлбэр.
 * Үйлчилгээ авахаас өмнө «хамгийн тохиромжтой цаг»-ийг зөвлөхөд ашиглана.
 */
export function hourlyProfile(db, orgId, typeIds, now = new Date(), { weekday = localParts(now).weekday } = {}) {
  if (!typeIds.length) return [];
  const since = new Date(now.getTime() - 28 * 86400000).toISOString();
  const placeholders = typeIds.map(() => '?').join(',');
  const rows = db.prepare(`
    SELECT service_type_id AS t,
           CAST(strftime('%H', queued_at, ?) AS INTEGER) AS h,
           CAST(strftime('%w', queued_at, ?) AS INTEGER) AS wd,
           AVG((julianday(started_at) - julianday(queued_at)) * 1440) AS w,
           COUNT(*) AS n
    FROM visit_steps
    WHERE org_id = ? AND service_type_id IN (${placeholders})
      AND started_at IS NOT NULL AND queued_at IS NOT NULL AND queued_at >= ?
    GROUP BY t, h, wd`).all(TZ_MOD, TZ_MOD, orgId, ...typeIds, since);

  const hours = [];
  for (let h = 8; h <= 17; h++) {
    let total = 0; let n = 0; let covered = 0;
    for (const t of typeIds) {
      const same = rows.filter((r) => r.t === t && r.h === h && r.wd === weekday);
      const pool = same.reduce((s, r) => s + r.n, 0) >= 3 ? same : rows.filter((r) => r.t === t && r.h === h);
      const cnt = pool.reduce((s, r) => s + r.n, 0);
      if (cnt) {
        total += pool.reduce((s, r) => s + r.w * r.n, 0) / cnt;
        n += cnt; covered++;
      }
    }
    hours.push({ hour: h, expected_wait_min: covered ? round1(total) : null, samples: n });
  }
  return hours;
}

function argmin(arr) {
  let best = 0;
  for (let i = 1; i < arr.length; i++) if (arr[i] < arr[best]) best = i;
  return best;
}

export const round1 = (x) => Math.round(x * 10) / 10;
