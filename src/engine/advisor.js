// Үйлчилгээ авахаас өмнөх зөвлөмж: бэлтгэл, ирэх тохиромжтой цаг, одоогийн ачаалал.
import { hourlyProfile, localParts } from './estimator.js';

export const GENERAL_TIPS = [
  'Иргэний үнэмлэх, эрүүл мэндийн даатгалын мэдээллээ авч ирээрэй.',
  'Захиалсан цагаасаа 10 минутын өмнө ирвэл бүртгэл хурдан шийдэгдэнэ.',
  'Дараалал апп дээр явагдах тул хүлээлгийн танхимд зогсох шаардлагагүй — таны ээлж ойртоход мэдэгдэнэ.',
];

export function prepTips(ctx, typeIds) {
  const seen = new Set();
  const perService = [];
  for (const id of typeIds) {
    const t = ctx.types.get(id);
    if (!t || seen.has(id)) continue;
    seen.add(id);
    if (t.prep_tips.length) perService.push({ service: t.name, code: t.code, tips: t.prep_tips });
  }
  return { general: GENERAL_TIPS, services: perService };
}

/** Ирэх хамгийн тохиромжтой цагууд (өнөөдөр бол одоогийн цагаас хойш). */
export function bestTimes(ctx, typeIds, { scheduledAt = null } = {}) {
  const target = scheduledAt ? new Date(scheduledAt) : ctx.now;
  const profile = hourlyProfile(ctx.db, ctx.orgId, typeIds, ctx.now, { weekday: localParts(target).weekday });
  const sameDay = localParts(target).day === localParts(ctx.now).day;
  const fromHour = sameDay ? localParts(ctx.now).hour : 0;
  const ranked = profile
    .filter((h) => h.expected_wait_min != null && h.hour >= fromHour)
    .sort((a, b) => a.expected_wait_min - b.expected_wait_min);
  return {
    profile,
    recommended: ranked.slice(0, 3).map((h) => ({
      hour: h.hour, label: `${String(h.hour).padStart(2, '0')}:00–${String(h.hour + 1).padStart(2, '0')}:00`,
      expected_wait_min: h.expected_wait_min,
    })),
    busiest: [...ranked].reverse().slice(0, 2).map((h) => h.hour),
  };
}
