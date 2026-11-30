// Үйл явдлыг Эрхэм найз backend руу webhook-оор илгээнэ (push мэдэгдэл, CRM).
// Payload-д зөвхөн ID, төлөв, тоон үзүүлэлт орно — нэр, РД, чөлөөт текст илгээхгүй.
import { createHmac, randomUUID } from 'node:crypto';

export function createEmitter(cfg, { fetchImpl = globalThis.fetch } = {}) {
  const listeners = new Set();
  return {
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    emit(type, data) {
      const event = { id: randomUUID(), type, created_at: new Date().toISOString(), data };
      for (const fn of listeners) { try { fn(event); } catch { /* listener алдааг үл тооно */ } }
      if (!cfg.eventsWebhookUrl || !fetchImpl) return event;
      const body = JSON.stringify(event);
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.eventsWebhookSecret) {
        headers['X-Guide-Signature'] = 'sha256=' + createHmac('sha256', cfg.eventsWebhookSecret).update(body).digest('hex');
      }
      fetchImpl(cfg.eventsWebhookUrl, { method: 'POST', headers, body, signal: AbortSignal.timeout(5000) })
        .then((r) => { if (!r.ok) console.warn(`[webhook] ${type} ${event.id} -> HTTP ${r.status}`); })
        .catch((e) => console.warn(`[webhook] ${type} ${event.id} failed: ${e?.name}`));
      return event;
    },
  };
}
