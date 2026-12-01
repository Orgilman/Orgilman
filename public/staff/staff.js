// Ажилтны самбар: дараалал удирдах (дуудах → эхлүүлэх → дуусгах), цэг нээх/хаах, шинжилгээ.
// Өвчтөний нэр харуулахгүй — зөвхөн тасалбарын дугаар. Токеныг санах ойд л хадгална.
const $view = document.getElementById('view');
const $who = document.getElementById('who');
const $tabBoard = document.getElementById('tab-board');
const $tabStats = document.getElementById('tab-stats');
const $tabTat = document.getElementById('tab-tat');
let token = null;
let me = null;
let tatDays = 7;
let tab = 'board';
let timer = null;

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
const min = (x) => (x == null ? '—' : `${Math.round(x)} мин`);

async function api(method, path, body) {
  const res = await fetch(path, {
    method, headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(data?.error?.message || `HTTP ${res.status}`); e.status = res.status; throw e; }
  return data;
}

async function act(fn) {
  try { await fn(); } catch (e) { alert(e.message); }
  refresh();
}

function pointCard(p) {
  const stepBtn = (id, action, label, primary) => h('button', { class: primary ? 'primary' : '', onclick: () => act(() => api('POST', `/api/v1/staff/steps/${id}/${action}`)) }, label);
  return h('section', { class: `card${p.is_open ? '' : ' closed-card'}` },
    h('div', { class: 'point-head' },
      h('div', {}, h('h3', {}, `${p.room} · ${p.name}`), h('div', { class: 'muted small' }, `${p.service} · ${p.floor}-р давхар ${p.wing}`)),
      chip(p.comfort)),
    h('div', { class: 'ctrls' },
      h('button', { onclick: () => act(() => api('PATCH', `/api/v1/staff/points/${p.id}`, { is_open: !p.is_open })) }, p.is_open ? 'Хаах' : 'Нээх'),
      h('button', { 'aria-label': 'Ажилтан хасах', onclick: () => act(() => api('PATCH', `/api/v1/staff/points/${p.id}`, { staff_count: Math.max(0, p.staff_count - 1) })) }, '−'),
      h('span', { class: 'small' }, `${p.staff_count} ажилтан`),
      h('button', { 'aria-label': 'Ажилтан нэмэх', onclick: () => act(() => api('PATCH', `/api/v1/staff/points/${p.id}`, { staff_count: p.staff_count + 1 })) }, '+'),
      h('span', { class: 'muted small' }, `дундаж ${min(p.avg_service_min)} · шинэ хүн ~${min(p.wait_new_min)}`)),
    h('ul', { class: 'q' },
      p.in_service.map((s) => h('li', {},
        h('span', {}, h('span', { class: 't' }, s.ticket_no), h('span', { class: 'muted small' }, ` · үйлчилж байна ${min(s.elapsed_min)} · TAT ${min(s.tat_so_far_min)}`),
          s.over_target ? h('span', { class: 'warn' }, ` ⚠ TAT зорилт (${p.tat_target_min} мин) хэтэрсэн`) : null),
        h('span', { class: 'acts' }, stepBtn(s.step_id, 'finish', 'Дуусгах', true)))),
      p.queue.map((q, i) => h('li', {},
        h('span', {}, h('span', { class: 't' }, q.ticket_no),
          h('span', { class: 'muted small' }, ` · ${q.status === 'called' ? 'дуудсан' : `${i + 1}-р ээлж`} · ${min(q.waited_min)} хүлээсэн${q.locked ? ' · захиалгат' : ''}`),
          q.at_risk ? h('span', { class: 'warn' }, ' ⚠ TAT эрсдэлтэй') : null),
        h('span', { class: 'acts' },
          q.status === 'queued' ? stepBtn(q.step_id, 'call', 'Дуудах', i === 0) : null,
          stepBtn(q.step_id, 'start', 'Эхлүүлэх', q.status === 'called'),
          stepBtn(q.step_id, 'skip', 'Ирээгүй')))),
      !p.in_service.length && !p.queue.length ? h('li', { class: 'muted small' }, 'Дараалал хоосон') : null));
}

const fmt = (x) => (x == null ? '—' : String(x));
const pctCell = (v) => h('td', { class: `num ${v == null ? '' : v >= 90 ? 'good' : v >= 75 ? 'fair' : 'bad'}` },
  v == null ? '—' : `${v}%`, v == null ? null : h('span', { class: 'sr' }, v >= 90 ? ' (сайн)' : v >= 75 ? ' (дунд)' : ' (муу)'));
const heat = (v, target) => {
  if (v == null) return h('td', { class: 'num' }, '—');
  const r = v / target;
  return h('td', { class: `num heat ${r <= 0.5 ? 'h1' : r <= 0.8 ? 'h2' : r <= 1 ? 'h3' : 'h4'}`, title: `${v} мин / зорилт ${target}` }, Math.round(v));
};

/** TAT тайлан — HIS-ийн удирдлага, тасгийн эрхлэгчид. */
function tatView(r) {
  const v = r.visit;
  const parts = [['wait', 'Хүлээлт', 'seg-wait'], ['response', 'Дуудлагаас орох', 'seg-resp'], ['service', 'Үйлчилгээ', 'seg-svc'], ['other', 'Шилжилт, алхалт', 'seg-other']];
  const canResult = me?.permissions.includes('result');
  const daysSel = h('select', { 'aria-label': 'Хугацаа', onchange: (e) => { tatDays = Number(e.target.value); refresh(); } },
    [1, 7, 30, 90].map((d) => h('option', { value: d, selected: d === tatDays }, `Сүүлийн ${d} хоног`)));
  return [
    h('section', { class: 'card full' },
      h('div', { class: 'point-head' }, h('h2', {}, 'Turnaround time (TAT)'), daysSel),
      h('p', { class: 'muted small' }, 'TAT = дараалалд орсноос үйлчилгээ дуусах хүртэл. Хариуны TAT = үйлчилгээ дууссанаас хариу баталгаажих хүртэл.'),
      h('div', { class: 'kpi-row' },
        h('div', { class: 'kpi' }, h('b', {}, v.completed), h('small', {}, 'дууссан ирэлт')),
        h('div', { class: 'kpi' }, h('b', {}, min(v.total.median)), h('small', {}, 'ирэлтийн TAT медиан')),
        h('div', { class: 'kpi' }, h('b', {}, min(v.total.p90)), h('small', {}, 'ирэлтийн TAT p90')),
        h('div', { class: 'kpi' }, h('b', {}, r.pending_results.filter((x) => x.overdue).length), h('small', {}, 'хоцорсон хариу'))),
      v.breakdown_pct ? h('div', {},
        h('div', { class: 'tatbar', role: 'img', 'aria-label': parts.map(([k, l]) => `${l} ${v.breakdown_pct[k]}%`).join(', ') },
          parts.filter(([k]) => v.breakdown_pct[k] > 0).map(([k, , c]) => h('span', { class: c, style: `width:${v.breakdown_pct[k]}%` }))),
        h('ul', { class: 'legend' }, parts.map(([k, l, c]) => h('li', {}, h('span', { class: `sw ${c}`, 'aria-hidden': 'true' }),
          `${l}: `, h('b', {}, `${v.breakdown_pct[k]}% (${min(v.breakdown_avg_min[k])})`))))) : null),

    h('section', { class: 'card full' },
      h('h2', {}, 'Үйлчилгээ бүрийн TAT (медиан)'),
      h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Үйлчилгээ', 'Тоо', 'Хүлээлт', 'Дуудлагаас орох', 'Үйлчилгээ', 'TAT медиан', 'TAT p90', 'Зорилт', 'Зорилтод', 'Хариу медиан', 'Хариу p90', 'Хариу зорилтод', 'Хүлээгдэж буй хариу']
          .map((t, i) => h('th', { class: i ? 'num' : '' }, t)))),
        h('tbody', {}, r.services.map((x) => h('tr', {},
          h('td', {}, x.name), h('td', { class: 'num' }, x.n),
          h('td', { class: 'num' }, min(x.wait.median)), h('td', { class: 'num' }, min(x.response.median)),
          h('td', { class: 'num' }, min(x.service.median)), h('td', { class: 'num' }, h('b', {}, min(x.total.median))),
          h('td', { class: 'num' }, min(x.total.p90)), h('td', { class: 'num' }, `≤${x.tat_target_min}`), pctCell(x.within_target_pct),
          h('td', { class: 'num' }, x.result ? min(x.result.median) : '—'), h('td', { class: 'num' }, x.result ? min(x.result.p90) : '—'),
          x.result ? pctCell(x.result.within_target_pct) : h('td', { class: 'num' }, '—'),
          h('td', { class: 'num' }, x.result ? `${x.result.pending}${x.result.overdue ? ` (${x.result.overdue} хоцорсон)` : ''}` : '—')))))),
      h('p', { class: 'muted small' }, 'Зорилтод: TAT зорилтод багтсан хувь. 90%+ сайн, 75–89% дунд, 75%-иас доош муу.')),

    h('section', { class: 'card full' },
      h('h2', {}, 'Цаг тутмын TAT медиан (мин)'),
      h('div', { class: 'table-wrap' }, h('table', { class: 'heatmap' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Үйлчилгээ'), r.services[0]?.by_hour.map((x) => h('th', { class: 'num' }, `${x.hour}`)))),
        h('tbody', {}, r.services.map((x) => h('tr', {}, h('td', {}, x.code), x.by_hour.map((b) => heat(b.median_total_min, x.tat_target_min))))))),
      h('p', { class: 'muted small' }, 'Өнгө нь TAT зорилттой харьцуулсан: цайвар — зорилтын хагаст, бараан — зорилтоос хэтэрсэн. Тоо нь минут.')),

    h('section', { class: 'card full' },
      h('h2', {}, 'Өрөө бүрээр'),
      h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Өрөө', 'Үйлчилгээ', 'Тоо', 'Хүлээлт', 'Үйлчилгээ', 'TAT медиан', 'TAT p90', 'Зорилтод'].map((t, i) => h('th', { class: i > 1 ? 'num' : '' }, t)))),
        h('tbody', {}, r.services.flatMap((x) => x.by_point.map((p) => h('tr', {},
          h('td', {}, `${p.room} · ${p.name}`), h('td', {}, x.code), h('td', { class: 'num' }, p.n),
          h('td', { class: 'num' }, min(p.median_wait_min)), h('td', { class: 'num' }, min(p.median_service_min)),
          h('td', { class: 'num' }, h('b', {}, min(p.median_total_min))), h('td', { class: 'num' }, min(p.p90_total_min)), pctCell(p.within_target_pct)))))))),

    h('section', { class: 'card full' },
      h('h2', {}, `Хариу хүлээгдэж буй (${r.pending_results.length})`),
      r.pending_results.length ? h('ul', { class: 'q' }, r.pending_results.map((x) => h('li', {},
        h('span', {}, h('span', { class: 't' }, x.ticket_no), h('span', { class: 'muted small' }, ` · ${x.service} · ${x.room} · ${min(x.waiting_min)} / ${x.target_min} мин`),
          x.overdue ? h('span', { class: 'warn' }, ' ⚠ хоцорсон') : null),
        canResult ? h('span', { class: 'acts' }, h('button', { class: 'primary', onclick: () => act(() => api('POST', `/api/v1/staff/steps/${x.step_id}/result`)) }, 'Хариу бэлэн')) : null)))
        : h('p', { class: 'muted' }, 'Байхгүй'),
      h('p', { class: 'muted small' }, 'LIS/HIS холбогдсон үед хариу баталгаажмагц автоматаар бүртгэгдэнэ.')),

    h('section', { class: 'card full' },
      h('h2', {}, 'TAT зорилтоос хамгийн их хэтэрсэн'),
      r.outliers.length ? h('ul', { class: 'q' }, r.outliers.map((o) => h('li', {},
        h('span', {}, h('span', { class: 't' }, o.ticket_no), h('span', { class: 'muted small' }, ` · ${o.service} · ${o.room} · ${new Date(o.at).toLocaleString('mn-MN', { hour12: false })}`)),
        h('span', { class: 'warn' }, `${min(o.total_min)} (зорилт ${o.target_min}, ×${o.ratio})`)))) : h('p', { class: 'muted' }, 'Байхгүй')),
  ];
}

function boardView(b) {
  return b.points.map(pointCard);
}

function statsView(a) {
  const s = a.satisfaction;
  const kpi = (v, l) => h('div', { class: 'kpi' }, h('b', {}, v ?? '—'), h('small', {}, l));
  return [
    h('section', { class: 'card full' },
      h('h2', {}, `Сүүлийн ${a.period_days} хоног`),
      h('div', { class: 'kpi-row' },
        kpi(a.visits.completed, 'дууссан ирэлт'),
        kpi(min(a.visits.avg_total_min), 'дундаж нийт хугацаа'),
        kpi(s.avg_overall != null ? `${s.avg_overall} / 5` : null, 'сэтгэл ханамж'),
        kpi(s.nps, 'NPS'),
        kpi(s.response_rate_pct != null ? `${s.response_rate_pct}%` : null, 'үнэлгээ өгсөн'),
        kpi(s.followups_open, 'эргэн холбогдох'))),
    h('section', { class: 'card full' },
      h('h2', {}, 'Үйлчилгээ тус бүрээр'),
      h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Үйлчилгээ', 'Үйлчилсэн', 'Дундаж хүлээлт', 'Дундаж үйлчилгээ', 'Тухтай хүлээлт', 'Таамаглалын алдаа'].map((t, i) => h('th', { class: i ? 'num' : '' }, t)))),
        h('tbody', {}, a.services.map((x) => h('tr', {},
          h('td', {}, x.name), h('td', { class: 'num' }, x.served), h('td', { class: 'num' }, min(x.avg_wait_min)),
          h('td', { class: 'num' }, min(x.avg_service_min)),
          h('td', { class: 'num' }, x.comfortable_pct == null ? '—' : `${x.comfortable_pct}% (≤${x.comfort_minutes} мин)`),
          h('td', { class: 'num' }, x.prediction_mae_min == null ? '—' : `±${x.prediction_mae_min} мин`))))))),
    h('section', { class: 'card full' },
      h('h2', {}, 'Эргэн холбогдох шаардлагатай үнэлгээ'),
      a.followups.length ? h('ul', { class: 'list' }, a.followups.map((f) => h('li', {},
        h('div', {}, h('div', {}, `★ ${f.overall}${f.nps != null ? ` · NPS ${f.nps}` : ''} · ${f.tags.join(', ')}`),
          f.comment ? h('div', { class: 'sub' }, f.comment) : null),
        h('span', { class: 'muted small' }, new Date(f.created_at).toLocaleString('mn-MN', { hour12: false }))))) : h('p', { class: 'muted' }, 'Байхгүй')),
  ];
}

async function refresh() {
  clearTimeout(timer);
  try {
    const nodes = tab === 'board' ? boardView(await api('GET', '/api/v1/staff/board'))
      : tab === 'tat' ? tatView(await api('GET', `/api/v1/staff/tat?days=${tatDays}`))
        : statsView(await api('GET', '/api/v1/staff/analytics?days=7'));
    $view.replaceChildren(...nodes);
  } catch (e) {
    $view.replaceChildren(h('section', { class: 'card full' }, h('p', { class: 'error' }, e.status === 401 ? 'Сешний хугацаа дууссан. Дахин нэвтэрнэ үү.' : e.message)));
    if (e.status === 401) return;
  }
  // TAT таб дээр сонголт хийж байх үед дахин зурахгүй
  timer = setTimeout(() => { if (tab === 'tat' && document.activeElement?.tagName === 'SELECT') { timer = setTimeout(refresh, 30000); return; } refresh(); },
    tab === 'board' ? 5000 : 30000);
}

function setTab(t) {
  tab = t;
  $tabBoard.setAttribute('aria-selected', String(t === 'board'));
  $tabStats.setAttribute('aria-selected', String(t === 'stats'));
  $tabTat.setAttribute('aria-selected', String(t === 'tat'));
  refresh();
}

(async function init() {
  token = new URLSearchParams(location.hash.slice(1)).get('token');
  history.replaceState(null, '', location.pathname);
  if (!token) { $view.replaceChildren(h('section', { class: 'card full' }, h('p', {}, 'HIS-ээр дамжуулан нэвтэрнэ үү.'))); return; }
  try {
    me = await api('GET', '/api/v1/staff/me');
    $who.textContent = `Хэрэглэгч: ${me.user_id} · үүрэг: ${me.role}`;
    if (me.permissions.includes('analytics')) $tabStats.hidden = false;
  } catch (e) { $view.replaceChildren(h('section', { class: 'card full' }, h('p', { class: 'error' }, e.message))); return; }
  $tabBoard.addEventListener('click', () => setTab('board'));
  $tabStats.addEventListener('click', () => setTab('stats'));
  $tabTat.addEventListener('click', () => setTab('tat'));
  refresh();
}());
