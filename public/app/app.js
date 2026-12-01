// Эрхэм найз апп-д WebView-ээр суулгах ухаалаг хөтөч.
// Токеныг: 1) URL fragment (#token=…, сервер рүү явахгүй, логт үлдэхгүй) эсвэл
//          2) native апп-аас window.postMessage({ type: 'erhem-guide:token', token }) -ээр авна.
// Токен, эрүүл мэндийн мэдээллийг localStorage/sessionStorage-д хадгалахгүй.
import { ErhemGuideClient } from '../sdk/erhem-guide-sdk.js';

const $view = document.getElementById('view');
const $alert = document.getElementById('alert');
let client = null;
let state = null;
let stop = null;
let surveyDraft = null; // зөвхөн санах ойд

// ───────── DOM туслах (textContent ашиглан XSS-ээс хамгаална) ─────────
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v; // CSSOM — CSP style-src 'self'-тэй нийцнэ
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}
const chip = (c) => h('span', { class: `chip ${c.level}` }, h('span', { 'aria-hidden': 'true' }, c.symbol), c.label);
const min = (x) => (x == null ? '—' : `${Math.max(0, Math.round(x))} мин`);
const where = (p) => (p ? `${p.floor}-р давхар, ${p.room} тоот` : 'Түр хаалттай');
const hhmm = (iso) => new Date(iso).toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit', hour12: false });

// ───────── TAT (үйлчилгээнд зарцуулсан хугацаа) ─────────
const TAT_PARTS = [
  ['wait_min', 'Хүлээлт', 'seg-wait'], ['response_min', 'Дуудлагаас орох', 'seg-resp'],
  ['service_min', 'Үйлчилгээ', 'seg-svc'], ['other_min', 'Шилжилт, алхалт', 'seg-other'],
];

/** Ирэлтийн нийт хугацааг хэсгүүдээр нь харуулах зурвас + текст тайлбар. */
function tatBar(t) {
  const total = TAT_PARTS.reduce((a, [k]) => a + (t[k] || 0), 0) || 1;
  return h('div', {},
    h('div', { class: 'tatbar', role: 'img', 'aria-label': TAT_PARTS.map(([k, l]) => `${l} ${min(t[k])}`).join(', ') },
      TAT_PARTS.filter(([k]) => t[k] > 0).map(([k, , cls]) => h('span', { class: cls, style: `width:${(100 * t[k]) / total}%` }))),
    h('ul', { class: 'legend' }, TAT_PARTS.map(([k, l, cls]) => h('li', {}, h('span', { class: `sw ${cls}`, 'aria-hidden': 'true' }), `${l}: `, h('b', {}, min(t[k]))))));
}

function resultLine(r) {
  if (!r) return null;
  if (r.status === 'ready') return h('span', { class: 'chip low' }, h('span', { 'aria-hidden': 'true' }, '✓'), `Хариу бэлэн (${hhmm(r.ready_at)})`);
  if (r.overdue) return h('span', { class: 'chip medium' }, h('span', { 'aria-hidden': 'true' }, '▲'), 'Хариу удахгүй гарна');
  return h('span', { class: 'chip closed' }, h('span', { 'aria-hidden': 'true' }, '◷'), `Хариу ~${hhmm(r.expected_at)}`);
}

/** Шинжилгээ, оношилгооны хариуны төлөв (утга биш — зөвхөн бэлэн эсэх). */
function resultsCard(s) {
  if (!s.results?.length) return null;
  return h('section', { class: 'card' },
    h('h2', {}, 'Хариуны төлөв'),
    h('ul', { class: 'list' }, s.results.map((r) => h('li', {},
      h('div', {}, h('div', {}, r.service), h('div', { class: 'sub' },
        r.status === 'ready' ? `${min(r.result_min)}-д гарсан` : r.overdue ? 'Хүлээгдэж буй хугацаанаас удааширч байна'
          : `ойролцоогоор ${r.expected_in_min} минутын дараа`)),
      resultLine(r)))),
    h('p', { class: 'muted small' }, 'Хариу бэлэн болоход мэдэгдэнэ. Хариуг эмч тань эсвэл Эрхэм найз апп-ын «Шинжилгээний хариу» хэсгээс харна.'));
}

// ───────── Native апп руу мэдэгдэл дамжуулах ─────────
function notifyNative(type, payload) {
  const msg = JSON.stringify({ source: 'erhem-guide', type, ...payload });
  try { window.ReactNativeWebView?.postMessage(msg); } catch { /* */ }
  try { window.webkit?.messageHandlers?.erhemGuide?.postMessage(msg); } catch { /* */ }
  try { window.ErhemNaizBridge?.postMessage?.(msg); } catch { /* */ }
  try { if (window.parent !== window) window.parent.postMessage(msg, '*'); } catch { /* */ }
}

function onCalled(cur) {
  try { navigator.vibrate?.([300, 150, 300]); } catch { /* */ }
  notifyNative('called', { step_id: cur.step_id, room: cur.point?.room, floor: cur.point?.floor, ticket_no: cur.ticket_no });
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('Таны ээлж ирлээ', { body: `${where(cur.point)} руу орно уу (${cur.ticket_no})` }); } catch { /* */ }
  }
}

// ───────── Шатны заагч ─────────
function renderPhases(phase) {
  const order = ['pre', 'in', 'post'];
  const idx = phase === 'closed' ? 3 : order.indexOf(phase);
  document.querySelectorAll('.phases li').forEach((li, i) => {
    li.classList.toggle('done', i < idx);
    if (i === idx) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
}

function renderAlert(s) {
  const a = s.alerts?.[0];
  if (a) { $alert.textContent = a.message; $alert.hidden = false; } else { $alert.hidden = true; $alert.textContent = ''; }
}

// ───────── 1. Үйлчилгээ авахаас өмнө ─────────
function viewPre(s) {
  const pre = s.pre;
  const services = h('section', { class: 'card' },
    h('h2', {}, 'Таны өнөөдрийн үйлчилгээ'),
    h('ul', { class: 'list' }, pre.services_now.map((x) => h('li', {},
      h('div', {}, h('div', {}, x.service), h('div', { class: 'sub' },
        x.open_points ? `${x.open_points} өрөө нээлттэй · ${x.waiting} хүн хүлээж байна · хүлээлт ~${min(x.min_wait_min)}` : 'Одоогоор хаалттай'),
        x.typical_tat_min != null ? h('div', { class: 'sub' }, `Ихэвчлэн нийт ~${min(x.typical_tat_min)}`
          + (x.typical_result_min != null ? ` · хариу ~${min(x.typical_result_min)}` : '')) : null),
      chip(x.comfort)))),
    pre.estimated_total_if_now_min != null
      ? h('p', { class: 'muted small' }, `Хэрэв одоо ирвэл бүх үйлчилгээг ойролцоогоор ${Math.round(pre.estimated_total_if_now_min)} минутад авч дуусна.`)
      : null);

  const bt = pre.best_times;
  const maxW = Math.max(1, ...bt.profile.map((p) => p.expected_wait_min || 0));
  const bestSet = new Set(bt.recommended.map((r) => r.hour));
  const nowHour = new Date().getHours();
  const times = h('section', { class: 'card' },
    h('h2', {}, 'Ирэхэд тохиромжтой цаг'),
    bt.recommended.length
      ? h('p', {}, 'Ачаалал хамгийн бага: ', h('strong', {}, bt.recommended.map((r) => r.label).join(', ')))
      : h('p', { class: 'muted' }, 'Өнөөдөр үлдсэн цагийн түүхэн мэдээлэл хангалтгүй байна.'),
    h('div', { class: 'hours', role: 'img', 'aria-label': 'Цаг тутмын дундаж хүлээлт: ' + bt.profile.map((p) => `${p.hour} цаг ${min(p.expected_wait_min)}`).join(', ') },
      bt.profile.map((p) => h('div', {
        class: `bar${bestSet.has(p.hour) ? ' best' : ''}${p.hour === nowHour ? ' now' : ''}`,
        style: `height:${Math.max(4, ((p.expected_wait_min || 0) / maxW) * 100)}%`,
        title: `${p.hour}:00 — ${min(p.expected_wait_min)}`,
      }))),
    h('div', { class: 'hours-labels', 'aria-hidden': 'true' }, bt.profile.map((p) => h('span', {}, p.hour))),
    h('p', { class: 'muted small' }, 'Өнгөтэй багана — зөвлөж буй цаг. Сүүлийн 4 долоо хоногийн ижил гарагийн дундаж хүлээлт.'));

  const tips = h('section', { class: 'card' },
    h('h2', {}, 'Бэлтгэл зөвлөмж'),
    pre.tips.services.map((t) => h('details', { open: true }, h('summary', {}, t.service), h('ul', { class: 'tips' }, t.tips.map((x) => h('li', {}, x))))),
    h('details', {}, h('summary', {}, 'Ерөнхий зөвлөмж'), h('ul', { class: 'tips' }, pre.tips.general.map((x) => h('li', {}, x)))));

  const floorSel = h('select', { id: 'floor', name: 'floor' },
    h('option', { value: '' }, 'Мэдэхгүй'), [1, 2, 3, 4].map((f) => h('option', { value: f }, `${f}-р давхар`)));
  const wingSel = h('select', { id: 'wing', name: 'wing' }, ['A', 'B'].map((w) => h('option', { value: w }, `${w} жигүүр`)));
  const err = h('p', { class: 'error', role: 'status' });
  const btn = h('button', { class: 'btn', type: 'button', onclick: async () => {
    btn.disabled = true; err.textContent = '';
    try {
      const loc = floorSel.value ? { floor: Number(floorSel.value), wing: wingSel.value } : null;
      update(await client.checkIn(loc));
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
    } catch (e) { err.textContent = e.message; btn.disabled = false; }
  } }, 'Ирлээ — дараалалд орох');
  const checkin = h('section', { class: 'card hero' },
    h('h2', {}, 'Эмнэлэгт ирсэн үү?'),
    h('p', { class: 'muted' }, 'Та хаана байгаагаа сонговол хамгийн ойр, сул өрөө рүү чиглүүлнэ.'),
    h('div', { class: 'fields' },
      h('label', { class: 'field', for: 'floor' }, 'Давхар', floorSel),
      h('label', { class: 'field', for: 'wing' }, 'Жигүүр', wingSel)),
    btn, err,
    h('button', { class: 'btn link', type: 'button', onclick: cancelVisit }, 'Ирэх боломжгүй болсон — цуцлах'));

  return [checkin, services, times, tips];
}

// ───────── 2. Үйлчилгээ авч байх үед ─────────
function viewIn(s) {
  const out = [];
  const c = s.current;
  if (c) {
    const sug = c.switch_suggestion;
    out.push(h('section', { class: `card hero${c.status === 'called' ? ' called' : ''}` },
      h('div', { class: 'row-gap' },
        h('div', { style: 'display:flex;justify-content:space-between;gap:8px;align-items:center' },
          h('h2', { style: 'margin:0' }, c.service), chip(c.comfort)),
        h('div', {}, h('span', { class: 'muted small' }, 'Таны дугаар'), h('div', { class: 'ticket' }, c.ticket_no))),
      h('div', { class: 'where' },
        h('span', { class: 'room' }, c.point?.room ?? '—'),
        h('div', {}, h('div', {}, c.point?.name ?? ''), h('div', { class: 'muted small' }, where(c.point)))),
      c.status === 'in_service' ? null : h('div', { class: 'kpis' },
        h('div', { class: 'kpi' }, h('b', {}, c.ahead), h('small', {}, 'хүн өмнө')),
        h('div', { class: 'kpi' }, h('b', {}, min(c.wait_min)), h('small', {}, 'хүлээлт')),
        h('div', { class: 'kpi' }, h('b', {}, min(c.walk_min)), h('small', {}, 'алхах'))),
      h('p', {}, c.message),
      c.tat ? h('p', { class: 'muted small' }, `Энэ үйлчилгээнд нийт ~${min(c.tat.expected_total_min)} зарцуулна`
        + (c.tat.elapsed_min ? ` (одоогоор ${min(c.tat.elapsed_min)})` : '')
        + (c.tat.result_expected_min != null ? `. Хариу ~${min(c.tat.result_expected_min)}-ын дараа гарна.` : '.')) : null));
    if (sug) {
      const b = h('button', { class: 'btn', type: 'button', onclick: async () => {
        b.disabled = true;
        try { update(await client.switchPoint(c.step_id, sug.point_id)); } catch (e) { b.disabled = false; alert(e.message); }
      } }, `${sug.room} тоот руу шилжих`);
      out.push(h('section', { class: 'card' },
        h('h3', {}, '💡 Илүү хурдан сонголт байна'),
        h('p', {}, `${sug.name} (${sug.floor}-р давхар, ${sug.room} тоот) — хүлээлт ~${min(sug.wait_min)}. Шилжвэл ойролцоогоор `, h('strong', {}, `${sug.saves_min} минут`), ' хэмнэнэ.'),
        b));
    }
  } else {
    out.push(h('section', { class: 'card' }, h('h2', {}, 'Дараагийн үйлчилгээг тооцоолж байна…'),
      h('p', { class: 'muted' }, 'Тохирох өрөө нээгдэхэд автоматаар дараалалд оруулна.')));
  }

  const items = [
    ...s.completed.map((x) => h('li', { class: 'done' }, h('span', { class: 'dot', 'aria-hidden': 'true' }),
      h('div', { class: 'row' }, h('span', {}, '✓ ', x.service), h('span', { class: 'muted small' }, x.status === 'skipped' ? 'алгассан' : `нийт ${min(x.tat?.total_min)}`)),
      x.status === 'done' ? h('div', { class: 'muted small' }, `хүлээлт ${min(x.wait_min)} · үйлчилгээ ${min(x.service_min)}`) : null,
      x.result ? h('div', {}, resultLine(x.result)) : null)),
    c ? h('li', { class: 'now' }, h('span', { class: 'dot', 'aria-hidden': 'true' }),
      h('div', { class: 'row' }, h('strong', {}, c.service), h('span', { class: 'small' }, 'Одоо'))) : null,
    ...s.upcoming.map((u) => h('li', {}, h('span', { class: 'dot', 'aria-hidden': 'true' }),
      h('div', { class: 'row' }, h('span', {}, u.service), chip(u.comfort)),
      h('div', { class: 'muted small' }, u.available ? `${where(u.point)} · ~${min(u.eta_min)}-ийн дараа · нийт ~${min(u.tat_min)}` : 'Одоогоор хаалттай'))),
  ];
  out.push(h('section', { class: 'card' },
    h('h2', {}, 'Таны маршрут'),
    h('p', { class: 'muted small' }, 'Ачаалал багатай дарааллаар автоматаар эрэмбэлэв. Ачаалал өөрчлөгдөхөд шинэчлэгдэнэ.'),
    h('ol', { class: 'timeline' }, items),
    h('p', { class: 'small' }, `Эхэлснээс хойш ${min(s.visit.elapsed_min)} · Үлдсэн ~${min(s.estimated_remaining_min)}`)));
  out.push(resultsCard(s));

  const fsel = h('select', { 'aria-label': 'Одоо байгаа давхар' }, [1, 2, 3, 4].map((f) => h('option', { value: f, selected: s.visit.location?.floor === f }, `${f}-р давхар`)));
  const wsel = h('select', { 'aria-label': 'Жигүүр' }, ['A', 'B'].map((w) => h('option', { value: w, selected: s.visit.location?.wing === w }, `${w} жигүүр`)));
  out.push(h('section', { class: 'card' },
    h('h3', {}, 'Би одоо хаана байна?'),
    h('div', { class: 'fields' }, fsel, wsel),
    h('button', { class: 'btn secondary', type: 'button', onclick: async () => {
      try { update(await client.updateLocation(Number(fsel.value), wsel.value)); } catch (e) { alert(e.message); }
    } }, 'Байршил шинэчлэх')));
  return out;
}

// ───────── 3. Үйлчилгээний дараа ─────────
function stars(name, legend, onPick, value) {
  const group = h('div', { class: 'stars' });
  for (let i = 5; i >= 1; i--) {
    const id = `${name}-${i}`;
    group.append(
      h('input', { type: 'radio', name, id, value: i, checked: value === i, onchange: () => onPick(i) }),
      h('label', { for: id, title: `${i} од`, 'aria-label': `${i} од` }, '★'));
  }
  return h('fieldset', {}, h('legend', {}, legend), group);
}

function viewPost(s) {
  surveyDraft ||= { overall: null, wait_rating: null, staff_rating: null, guide_rating: null, nps: null, step_ratings: {}, tags: [], comment: '' };
  const d = surveyDraft;
  const summary = h('section', { class: 'card' },
    h('div', { class: 'center' }, h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, '✅'), h('h2', {}, 'Үйлчилгээ дууслаа')),
    h('p', { class: 'center muted' }, `Нийт ${min(s.visit.elapsed_min)} зарцуулсан`),
    s.tat ? tatBar(s.tat) : null,
    h('h3', { class: 'mt' }, 'Үйлчилгээ бүрээр'),
    h('ul', { class: 'list' }, s.completed.map((x) => h('li', {},
      h('div', {}, h('div', {}, x.service), h('div', { class: 'sub' }, x.point ? where(x.point) : ''),
        x.status === 'done' ? h('div', { class: 'sub' }, `хүлээлт ${min(x.wait_min)} · үйлчилгээ ${min(x.service_min)}`
          + (x.tat?.typical_min != null ? ` · ихэвчлэн ${min(x.tat.typical_min)}` : '')) : null),
      h('div', { class: 'num-col' }, x.status === 'skipped' ? 'алгассан' : h('b', {}, min(x.tat?.total_min)))))));

  const npsGroup = h('div', { class: 'nps' });
  for (let i = 0; i <= 10; i++) {
    npsGroup.append(
      h('input', { type: 'radio', name: 'nps', id: `nps-${i}`, value: i, checked: d.nps === i, onchange: () => { d.nps = i; } }),
      h('label', { for: `nps-${i}` }, i));
  }
  const err = h('p', { class: 'error', role: 'status' });
  const comment = h('textarea', { id: 'comment', rows: 3, maxlength: 1000, placeholder: 'Санал, хүсэлтээ бичнэ үү…', oninput: (e) => { d.comment = e.target.value; } });
  comment.value = d.comment;
  const submit = h('button', { class: 'btn', type: 'submit' }, 'Илгээх');
  const form = h('form', { class: 'card', onsubmit: async (e) => {
    e.preventDefault(); err.textContent = '';
    if (!d.overall) { err.textContent = 'Ерөнхий үнэлгээгээ сонгоно уу.'; return; }
    submit.disabled = true;
    try {
      const res = await client.submitSurvey({ ...d, comment: d.comment.trim() || null });
      notifyNative('survey_submitted', { needs_followup: res.needs_followup });
      surveyDraft = null;
      update(await client.getGuide());
    } catch (e2) { err.textContent = e2.message; submit.disabled = false; }
  } },
  h('h2', {}, 'Сэтгэл ханамжийн үнэлгээ'),
  h('p', { class: 'muted small' }, 'Таны үнэлгээг үйлчилгээний чанарыг сайжруулахад ашиглана. 1 минут орчим.'),
  stars('overall', 'Нийт үйлчилгээнд хэр сэтгэл хангалуун байна вэ? *', (v) => { d.overall = v; }, d.overall),
  s.survey.steps.length > 1 ? h('div', {}, s.survey.steps.map((st) => stars(`step-${st.step_id}`, st.service, (v) => { d.step_ratings[st.step_id] = v; }, d.step_ratings[st.step_id]))) : null,
  stars('wait', 'Хүлээлтийн хугацаа', (v) => { d.wait_rating = v; }, d.wait_rating),
  stars('staff', 'Ажилтны харилцаа', (v) => { d.staff_rating = v; }, d.staff_rating),
  stars('guide', 'Ухаалаг хөтөч танд тусалсан уу?', (v) => { d.guide_rating = v; }, d.guide_rating),
  h('fieldset', {}, h('legend', {}, 'Биднийг найз нөхөддөө санал болгох уу? (0–10)'), npsGroup,
    h('div', { class: 'nps-ends', 'aria-hidden': 'true' }, h('span', {}, 'Огт үгүй'), h('span', {}, 'Заавал'))),
  h('fieldset', {}, h('legend', {}, 'Юу онцгой байсан бэ?'),
    h('div', { class: 'tags' }, s.survey.tags.map((t, i) => [
      h('input', { type: 'checkbox', id: `tag-${i}`, value: t, checked: d.tags.includes(t), onchange: (e) => {
        d.tags = e.target.checked ? [...d.tags, t] : d.tags.filter((x) => x !== t);
      } }),
      h('label', { for: `tag-${i}` }, t)]))),
  h('label', { class: 'field', for: 'comment' }, 'Сэтгэгдэл (заавал биш)', comment),
  h('p', { class: 'muted small' }, 'Онош, шинжилгээний хариу зэрэг эрүүл мэндийн нарийн мэдээлэл бичих шаардлагагүй.'),
  err, submit);
  return [summary, resultsCard(s), form];
}

function viewClosed(s) {
  const cancelled = s.visit.status === 'cancelled';
  return [h('section', { class: 'card center' },
    h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, cancelled ? '🗓' : '💚'),
    h('h2', {}, cancelled ? 'Ирэлт цуцлагдсан' : 'Баярлалаа!'),
    h('p', { class: 'muted' }, cancelled ? 'Эрхэм найз апп-аас шинэ цаг захиалах боломжтой.'
      : 'Таны үнэлгээ хүлээн авлаа. Эрүүл энх байхыг хүсье.')),
  cancelled ? null : resultsCard(s),
  !cancelled && s.tat?.total_min ? h('section', { class: 'card' }, h('h2', {}, `Нийт ${min(s.tat.total_min)} зарцуулсан`), tatBar(s.tat)) : null];
}

async function cancelVisit() {
  if (!confirm('Ирэлтээ цуцлах уу?')) return;
  try { update(await client.cancel()); } catch (e) { alert(e.message); }
}

// ───────── Үндсэн ─────────
function update(s) {
  const focusId = document.activeElement?.id;
  const phaseChanged = !state || state.phase !== s.phase;
  state = s;
  renderPhases(s.phase);
  renderAlert(s);
  // Хэрэглэгч сонголт хийж / судалгаа бөглөж байх үед дахин зурж оролтыг алдагдуулахгүй
  if (!phaseChanged && s.phase === 'post' && $view.querySelector('form')) return;
  const active = document.activeElement;
  if (!phaseChanged && active && $view.contains(active) && ['SELECT', 'TEXTAREA', 'INPUT'].includes(active.tagName)) return;
  const views = { pre: viewPre, in: viewIn, post: viewPost, closed: viewClosed };
  $view.replaceChildren(...views[s.phase](s).filter(Boolean));
  if (focusId) document.getElementById(focusId)?.focus();
  if (phaseChanged) notifyNative('phase', { phase: s.phase });
}

function showError(msg) {
  $view.replaceChildren(h('section', { class: 'card center' }, h('h2', {}, 'Холбогдож чадсангүй'), h('p', { class: 'muted' }, msg)));
}

function start(token) {
  try { client = new ErhemGuideClient({ token }); } catch (e) { showError(e.message); return; }
  stop?.();
  stop = client.subscribe(update, {
    onCalled,
    onResultReady: (r) => notifyNative('result_ready', { step_id: r.step_id, service: r.service }),
    onError: (e) => { if (e.status === 401) showError('Сешний хугацаа дууссан. Эрхэм найз апп-аас дахин нээнэ үү.'); },
  });
}

function tick() {
  const el = document.getElementById('clock');
  el.textContent = new Date().toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit', hour12: false });
}

(function init() {
  tick(); setInterval(tick, 30000);
  const params = new URLSearchParams(location.hash.slice(1));
  const token = params.get('token');
  if (token) {
    history.replaceState(null, '', location.pathname); // токеныг хаягийн мөрөөс арилгана
    start(token);
  } else {
    showError('Эрхэм найз апп-аас нээнэ үү.');
  }
  window.addEventListener('message', (e) => {
    const d = e.data;
    // Зөвхөн ижил origin (native апп-ын injectJavaScript) -оос ирсэн токеныг хүлээн авна
    if (e.origin !== location.origin) return;
    if (d && typeof d === 'object' && d.type === 'erhem-guide:token' && typeof d.token === 'string') start(d.token);
  });
  notifyNative('ready', {});
}());
