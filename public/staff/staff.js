// Ажилтны самбар: дараалал удирдах (дуудах → эхлүүлэх → дуусгах), цэг нээх/хаах, шинжилгээ.
// Өвчтөний нэр харуулахгүй — зөвхөн тасалбарын дугаар. Токеныг санах ойд л хадгална.
const $view = document.getElementById('view');
const $who = document.getElementById('who');
const $tabBoard = document.getElementById('tab-board');
const $tabStats = document.getElementById('tab-stats');
let token = null;
let tab = 'board';
let timer = null;

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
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
        h('span', {}, h('span', { class: 't' }, s.ticket_no), h('span', { class: 'muted small' }, ` · үйлчилж байна ${min(s.elapsed_min)}`)),
        h('span', { class: 'acts' }, stepBtn(s.step_id, 'finish', 'Дуусгах', true)))),
      p.queue.map((q, i) => h('li', {},
        h('span', {}, h('span', { class: 't' }, q.ticket_no),
          h('span', { class: 'muted small' }, ` · ${q.status === 'called' ? 'дуудсан' : `${i + 1}-р ээлж`} · ${min(q.waited_min)} хүлээсэн${q.locked ? ' · захиалгат' : ''}`)),
        h('span', { class: 'acts' },
          q.status === 'queued' ? stepBtn(q.step_id, 'call', 'Дуудах', i === 0) : null,
          stepBtn(q.step_id, 'start', 'Эхлүүлэх', q.status === 'called'),
          stepBtn(q.step_id, 'skip', 'Ирээгүй')))),
      !p.in_service.length && !p.queue.length ? h('li', { class: 'muted small' }, 'Дараалал хоосон') : null));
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
        h('span', { class: 'muted small' }, new Date(f.created_at).toLocaleString('mn-MN'))))) : h('p', { class: 'muted' }, 'Байхгүй')),
  ];
}

async function refresh() {
  clearTimeout(timer);
  try {
    const nodes = tab === 'board' ? boardView(await api('GET', '/api/v1/staff/board')) : statsView(await api('GET', '/api/v1/staff/analytics?days=7'));
    $view.replaceChildren(...nodes);
  } catch (e) {
    $view.replaceChildren(h('section', { class: 'card full' }, h('p', { class: 'error' }, e.status === 401 ? 'Сешний хугацаа дууссан. Дахин нэвтэрнэ үү.' : e.message)));
    if (e.status === 401) return;
  }
  timer = setTimeout(refresh, tab === 'board' ? 5000 : 30000);
}

function setTab(t) {
  tab = t;
  $tabBoard.setAttribute('aria-selected', String(t === 'board'));
  $tabStats.setAttribute('aria-selected', String(t === 'stats'));
  refresh();
}

(async function init() {
  token = new URLSearchParams(location.hash.slice(1)).get('token');
  history.replaceState(null, '', location.pathname);
  if (!token) { $view.replaceChildren(h('section', { class: 'card full' }, h('p', {}, 'HIS-ээр дамжуулан нэвтэрнэ үү.'))); return; }
  try {
    const me = await api('GET', '/api/v1/staff/me');
    $who.textContent = `Хэрэглэгч: ${me.user_id} · үүрэг: ${me.role}`;
    if (me.permissions.includes('analytics')) $tabStats.hidden = false;
  } catch (e) { $view.replaceChildren(h('section', { class: 'card full' }, h('p', { class: 'error' }, e.message))); return; }
  $tabBoard.addEventListener('click', () => setTab('board'));
  $tabStats.addEventListener('click', () => setTab('stats'));
  refresh();
}());
