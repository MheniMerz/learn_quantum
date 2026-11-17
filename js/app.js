import * as THREE from '../vendor/three.module.js';
import * as kit from './kit.js';
import { Stage } from './stage.js';
import { QSim } from './qsim.js';
import { drawCircuit } from './circuit.js';
import { icon } from './icons.js';
import { LESSON_FILES, TRACKS } from './lessons/index.js';
import { REFERENCE } from './reference.js';

const $ = (s, r = document) => r.querySelector(s);
const h = (tag, attrs = {}, html) => {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'class') e.className = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
  }
  if (html != null) e.innerHTML = html;
  return e;
};
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

const store = {
  get(k, d) { try { const v = localStorage.getItem('lq.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('lq.' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

const state = {
  lessons: [], idx: 0, inst: null, ctx: null, running: false, tab: 'overview',
  done: new Set(store.get('done', [])),
  settings: Object.assign({ outline: true, callouts: true, circuit: true }, store.get('settings', {})),
  thumbs: {}, tweens: [], epoch: 0, callouts: [], keys: new Set(),
};

const stageEl = $('#stage'), canvas = $('#gl'), leaders = $('#leaders'), calloutBox = $('#callouts');
let stage;

/* ---------- lesson context ---------- */
function tween(dur, fn, easing = 'inOut') {
  const ez = typeof easing === 'function' ? easing : kit.ease[easing] || kit.ease.inOut;
  return new Promise((resolve) => { state.tweens.push({ t: 0, dur: Math.max(dur, 1e-4), fn, ez, resolve }); });
}
function cancelTweens() { state.tweens.length = 0; state.epoch++; }

function makeCtx(live) {
  const noop = () => {};
  return {
    THREE, kit, C: kit.C, QSim, root: stage.root, live,
    tween: live ? tween : () => new Promise(noop),
    wait: live ? (s) => tween(s, noop, 'linear') : () => new Promise(noop),
    log: live ? log : noop,
    clearLog: live ? () => { $('#monitor').replaceChildren(); } : noop,
    ui: { set: live ? setControl : noop },
    setCircuit: live ? (spec) => { state.circuit = spec; state.hi = -1; redrawCircuit(); } : noop,
    highlight: live ? (i) => { state.hi = i; redrawCircuit(); } : noop,
  };
}

function log(text, kind = '') {
  const m = $('#monitor');
  m.append(h('div', { class: 'ln ' + kind }, esc(text)));
  while (m.children.length > 200) m.firstChild.remove();
  m.scrollTop = m.scrollHeight;
}
function setControl(id, value) {
  const e = document.querySelector(`[data-cid="${id}"]`);
  if (!e) return;
  if (e.matches('input[type=range]')) { e.value = value; e.dispatchEvent(new Event('sync')); }
  else if (e.matches('input[type=checkbox]')) e.checked = !!value;
  else if (e.matches('select')) e.value = value;
  else e.textContent = value;
}
function redrawCircuit() {
  const box = $('#circuit');
  box.hidden = !state.circuit || !state.settings.circuit;
  $('#btn-circuit').classList.toggle('on', !box.hidden);
  if (state.circuit) drawCircuit($('#circuit-svg'), state.circuit, state.hi ?? -1);
}

/* ---------- lesson loading ---------- */
function unload() {
  cancelTweens();
  if (state.inst) { try { state.inst.dispose?.(); } catch (e) { console.error(e); } }
  kit.disposeTree(stage.root); stage.root.clear();
  state.inst = null; setRunning(false);
}

function build(lesson, live) {
  const ctx = makeCtx(live);
  let inst;
  try { inst = lesson.build(ctx) || {}; } catch (e) { console.error(`Lesson "${lesson.id}" failed to build`, e); inst = { error: e }; }
  return { ctx, inst };
}

function openLesson(i, { keepTab = false } = {}) {
  i = Math.max(0, Math.min(state.lessons.length - 1, i));
  unload();
  state.idx = i;
  const L = state.lessons[i];
  $('#monitor').replaceChildren();
  state.circuit = L.circuit || null; state.hi = -1;
  const { ctx, inst } = build(L, true);
  state.ctx = ctx; state.inst = inst;
  stage.setView(inst.view || {});
  if (!keepTab) state.tab = 'overview';
  renderPanel(); renderControls(); renderCode(); renderCallouts(); redrawCircuit(); renderStrip(); renderStatus();
  if (inst.error) log('This lesson failed to load: ' + inst.error.message, 'warn');
  else log('Ready. Press ▶ to run the experiment.', 'dim');
  store.set('last', L.id);
  try { if (location.hash.slice(1) !== L.id) history.replaceState(null, '', '#' + L.id); } catch { /* sandboxed */ }
  showSheet(null);
}

/* ---------- right panel ---------- */
const TABS = [['overview', 'Overview'], ['deeper', 'Go deeper'], ['math', 'Math'], ['facts', 'Facts'], ['quiz', 'Quiz']];
function renderPanel() {
  const L = state.lessons[state.idx];
  const tabs = $('#tabs'); tabs.replaceChildren();
  for (const [id, name] of TABS) {
    if (id === 'deeper' && !L.deeper) continue;
    tabs.append(h('button', { class: 'tab' + (state.tab === id ? ' on' : ''), role: 'tab', 'aria-selected': state.tab === id, onclick: () => { state.tab = id; renderPanel(); } }, name));
  }
  const body = $('#tabbody'); body.replaceChildren();
  body.scrollTop = 0;
  if (state.tab === 'overview') {
    body.append(h('h2', {}, esc(L.kicker || L.title)));
    body.append(h('p', {}, L.overview.text));
    const ul = h('ul', { class: 'bullets' });
    for (const b of L.overview.bullets || []) ul.append(h('li', {}, `<span class="bico">${icon(b.icon)}</span><span>${b.text}</span>`));
    body.append(ul);
  } else if (state.tab === 'deeper' && L.deeper) {
    body.append(h('h2', {}, 'Go deeper'));
    body.append(h('div', { class: 'prose' }, L.deeper));
  } else if (state.tab === 'math') {
    body.append(h('h2', {}, 'The math'));
    body.append(h('div', { class: 'prose' }, L.math || '<p>No formulas needed for this one.</p>'));
  } else if (state.tab === 'facts') {
    body.append(h('h2', {}, 'Key facts'));
    const t = h('table', { class: 'facts' });
    for (const [k, v] of L.facts?.rows || []) t.append(h('tr', {}, `<th>${k}</th><td>${v}</td>`));
    body.append(t);
    if (L.facts?.note) body.append(h('p', { class: 'note' }, L.facts.note));
  } else {
    const qs = L.quiz ? [].concat(L.quiz) : [];
    body.append(h('h2', {}, 'Check yourself'));
    if (!qs.length) { body.append(h('p', {}, 'No quiz for this lesson.')); return; }
    let right = 0;
    qs.forEach((q, n) => {
      body.append(h('p', { class: 'question' }, (qs.length > 1 ? `${n + 1}. ` : '') + q.q));
      const opts = h('div', { class: 'opts' }); const why = h('p', { class: 'why', hidden: true });
      q.options.forEach((o, k) => {
        opts.append(h('button', {
          class: 'opt', onclick: (ev) => {
            const ok = k === q.answer;
            for (const b of opts.children) b.classList.remove('bad');
            ev.currentTarget.classList.add(ok ? 'good' : 'bad');
            why.hidden = false;
            why.innerHTML = ok ? `<b>Correct.</b> ${q.why}` : 'Not quite. Try the experiment again and have another go.';
            if (ok) { for (const b of opts.children) b.disabled = true; if (++right === qs.length) markDone(L.id, true); }
          },
        }, `<span class="k">${'ABCD'[k]}</span><span>${o}</span>`));
      });
      body.append(opts, why);
    });
  }
}

function renderControls() {
  const box = $('#controls'); box.replaceChildren();
  const list = state.inst?.controls || [];
  box.hidden = !list.length;
  for (const c of list) {
    const safe = (fn) => (...a) => { try { fn?.(...a); } catch (e) { console.error(e); log(String(e.message || e), 'warn'); } };
    if (c.type === 'button') {
      box.append(h('button', { class: 'ctl-btn' + (c.primary ? ' primary' : ''), 'data-cid': c.id, title: c.hint || null, onclick: safe(c.onClick) }, (c.icon ? icon(c.icon, 16) : '') + `<span>${esc(c.label)}</span>`));
    } else if (c.type === 'slider') {
      const out = h('output', {}, '');
      const fmt = (v) => (c.format ? c.format(+v) : v + (c.unit || ''));
      const inp = h('input', { type: 'range', min: c.min, max: c.max, step: c.step ?? 1, value: c.value, 'data-cid': c.id, id: 'ctl-' + (c.id || c.label.replace(/\W+/g, '-')) });
      out.textContent = fmt(c.value);
      inp.addEventListener('input', () => { out.textContent = fmt(inp.value); safe(c.onInput)(+inp.value); });
      inp.addEventListener('sync', () => { out.textContent = fmt(inp.value); });
      const row = h('label', { class: 'ctl-slider' }); row.append(h('span', {}, esc(c.label)), inp, out);
      box.append(row);
    } else if (c.type === 'toggle') {
      const inp = h('input', { type: 'checkbox', 'data-cid': c.id, id: 'ctl-' + (c.id || c.label.replace(/\W+/g, '-')) }); inp.checked = !!c.value;
      inp.addEventListener('change', () => safe(c.onChange)(inp.checked));
      const row = h('label', { class: 'ctl-toggle' }); row.append(inp, h('span', { class: 'sw' }), h('span', {}, esc(c.label)));
      box.append(row);
    } else if (c.type === 'select') {
      const sel = h('select', { 'data-cid': c.id, id: 'ctl-' + (c.id || c.label.replace(/\W+/g, '-')) });
      for (const [v, t] of c.options) sel.append(h('option', { value: v, selected: v === c.value }, esc(t)));
      sel.addEventListener('change', () => safe(c.onChange)(sel.value));
      const row = h('label', { class: 'ctl-select' }); row.append(h('span', {}, esc(c.label)), sel);
      box.append(row);
    } else if (c.type === 'readout') {
      box.append(h('div', { class: 'ctl-readout' }, `<span>${esc(c.label)}</span><b data-cid="${c.id}">${esc(c.value ?? '')}</b>`));
    } else if (c.type === 'break') {
      box.append(h('div', { class: 'ctl-break' }));
    }
  }
}

const KW = /^(from|import|def|for|in|if|else|elif|return|while|as|and|or|not|True|False|None|range|print)$/;
function highlight(code) {
  return code.split('\n').map((lineTxt) => {
    let out = ''; const re = /(#.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)|([^\w#"']+)/g; let m;
    while ((m = re.exec(lineTxt))) {
      if (m[1]) out += `<i class="t-c">${esc(m[1])}</i>`;
      else if (m[2]) out += `<i class="t-s">${esc(m[2])}</i>`;
      else if (m[3]) out += `<i class="t-n">${m[3]}</i>`;
      else if (m[4]) out += KW.test(m[4]) ? `<i class="t-k">${m[4]}</i>` : `<i class="t-f">${m[4]}</i>`;
      else if (m[5]) out += KW.test(m[5]) ? `<i class="t-k">${m[5]}</i>` : m[5];
      else out += esc(m[0]);
    }
    return `<span class="cl">${out || ' '}</span>`;
  }).join('');
}
function renderCode() {
  const L = state.lessons[state.idx];
  $('#code').innerHTML = highlight((L.code || '').trim());
}

/* ---------- callouts ---------- */
const SLOTS = {
  tl: { left: '1.5%', top: '9%' }, t: { left: '38%', top: '4%' }, tr: { right: '1.5%', top: '13%' },
  l: { left: '1.5%', top: '42%' }, r: { right: '1.5%', top: '42%' },
  bl: { left: '1.5%', bottom: '15%' }, b: { left: '31%', bottom: '13%' }, br: { right: '1.5%', bottom: '36%' },
};
function renderCallouts() {
  calloutBox.replaceChildren(); leaders.replaceChildren(); state.callouts = [];
  const NS = 'http://www.w3.org/2000/svg';
  for (const c of state.inst?.callouts || []) {
    const color = typeof c.color === 'number' ? kit.css(c.color) : c.color || '#f26a1b';
    const card = h('div', { class: 'callout' }, `<span class="cico">${icon(c.icon || 'info', 26)}</span><div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`);
    Object.assign(card.style, c.pos || SLOTS[c.side] || SLOTS.tl);
    calloutBox.append(card);
    const path = document.createElementNS(NS, 'path'); path.setAttribute('stroke', color);
    const d1 = document.createElementNS(NS, 'circle'); d1.setAttribute('r', 5); d1.setAttribute('fill', color); d1.setAttribute('class', 'dot');
    const d2 = document.createElementNS(NS, 'circle'); d2.setAttribute('r', 4); d2.setAttribute('fill', color);
    leaders.append(path, d2, d1);
    state.callouts.push({ c, card, path, d1, d2, v: new THREE.Vector3(), p: {} });
  }
  calloutBox.hidden = leaders.hidden = !state.settings.callouts;
}
function updateCallouts() {
  if (!state.callouts.length || !state.settings.callouts) return;
  const base = stageEl.getBoundingClientRect();
  for (const k of state.callouts) {
    let a;
    try { a = typeof k.c.at === 'function' ? k.c.at() : k.c.at; } catch { a = null; }
    if (!a) continue;
    if (Array.isArray(a)) k.v.set(a[0], a[1], a[2]); else k.v.copy(a);
    stage.project(k.v, k.p);
    const r = k.card.getBoundingClientRect();
    const x0 = r.left - base.left, y0 = r.top - base.top;
    const cx = Math.max(x0, Math.min(x0 + r.width, k.p.x)), cy = Math.max(y0, Math.min(y0 + r.height, k.p.y));
    // leave from the card edge, travel horizontally or vertically first, then go straight to the anchor
    const dx = k.p.x - cx, dy = k.p.y - cy;
    const mid = Math.abs(dx) > Math.abs(dy) ? `L${(cx + dx * 0.35).toFixed(1)} ${cy.toFixed(1)}` : `L${cx.toFixed(1)} ${(cy + dy * 0.35).toFixed(1)}`;
    k.path.setAttribute('d', `M${cx.toFixed(1)} ${cy.toFixed(1)}${mid}L${k.p.x.toFixed(1)} ${k.p.y.toFixed(1)}`);
    k.d1.setAttribute('cx', k.p.x); k.d1.setAttribute('cy', k.p.y);
    k.d2.setAttribute('cx', cx); k.d2.setAttribute('cy', cy);
  }
}

/* ---------- run / stop ---------- */
function setRunning(on) {
  state.running = on;
  $('#btn-run').classList.toggle('busy', on);
  $('#btn-run').innerHTML = icon(on ? 'stop' : 'play', 18);
  $('#btn-run').setAttribute('aria-label', on ? 'Stop experiment' : 'Run experiment');
  $('#mon-state').textContent = on ? 'Running' : 'Stopped';
  $('#mon-state').classList.toggle('on', on);
}
async function run() {
  if (state.running) return stop();
  const inst = state.inst; if (!inst?.run) return;
  const epoch = ++state.epoch;
  $('#monitor').replaceChildren();
  setRunning(true);
  try { await inst.run(); } catch (e) { console.error(e); log(String(e.message || e), 'warn'); }
  if (epoch === state.epoch && inst === state.inst) { setRunning(false); state.hi = -1; redrawCircuit(); }
}
function stop() {
  cancelTweens();
  try { state.inst?.stop?.(); } catch (e) { console.error(e); }
  setRunning(false); state.hi = -1; redrawCircuit();
  log('Stopped.', 'dim');
}

/* ---------- progress, strip, status ---------- */
function markDone(id, on) {
  on ? state.done.add(id) : state.done.delete(id);
  store.set('done', [...state.done]);
  renderStrip(); renderStatus();
}
function renderStrip() {
  const row = $('#strip-row'); const keep = row.scrollLeft;
  row.replaceChildren();
  state.lessons.forEach((L, i) => {
    const card = h('div', { class: 'lcard' + (i === state.idx ? ' on' : ''), role: 'button', tabindex: 0, 'data-track': L.track });
    card.innerHTML = `<img alt="" src="${state.thumbs[L.id] || ''}"><span class="lt">${i + 1}. ${esc(L.short || L.title)}</span>`;
    const tick = h('button', { class: 'tick' + (state.done.has(L.id) ? ' on' : ''), 'aria-label': state.done.has(L.id) ? 'Mark as not done' : 'Mark as done', onclick: (e) => { e.stopPropagation(); markDone(L.id, !state.done.has(L.id)); } }, icon('check', 14));
    card.append(tick);
    card.addEventListener('click', () => openLesson(i));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLesson(i); } });
    row.append(card);
  });
  row.scrollLeft = keep;
  const on = row.querySelector('.lcard.on');
  if (on) { const a = on.offsetLeft - row.offsetLeft, b = a + on.offsetWidth; if (a < row.scrollLeft || b > row.scrollLeft + row.clientWidth) { row.style.scrollBehavior = 'auto'; row.scrollLeft = Math.max(0, a - 40); row.style.scrollBehavior = ''; } }
}
function renderStatus() {
  const L = state.lessons[state.idx]; const n = state.lessons.length;
  $('#st-track').textContent = TRACKS[L.track] || L.track;
  $('#st-count').textContent = `${state.done.size}/${n}`;
  $('#st-bar').style.width = (100 * state.done.size / n) + '%';
}
function tickClock() {
  const d = new Date();
  $('#st-date').textContent = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase();
  $('#st-time').textContent = d.toLocaleTimeString('en-GB');
}

/* ---------- sheets (lessons / glossary / reference / settings) ---------- */
function showSheet(name) {
  const sheet = $('#sheet');
  for (const b of document.querySelectorAll('.rail button[data-view]')) b.classList.toggle('on', b.dataset.view === (name || 'home'));
  if (!name || name === 'home') { sheet.hidden = true; return; }
  sheet.hidden = false;
  const body = $('#sheet-body'); body.replaceChildren(); body.scrollTop = 0;
  if (name === 'lessons') {
    $('#sheet-title').textContent = 'Lessons';
    for (const tr of Object.keys(TRACKS)) {
      const items = state.lessons.map((L, i) => [L, i]).filter(([L]) => L.track === tr);
      if (!items.length) continue;
      body.append(h('h3', {}, esc(TRACKS[tr])));
      const grid = h('div', { class: 'lgrid' });
      for (const [L, i] of items) {
        grid.append(h('button', { class: 'ltile' + (state.done.has(L.id) ? ' done' : ''), onclick: () => openLesson(i) },
          `<img alt="" src="${state.thumbs[L.id] || ''}"><span class="num">${String(i + 1).padStart(2, '0')}</span><b>${esc(L.title)}</b><span>${esc(L.blurb || '')}</span>${state.done.has(L.id) ? `<i class="badge">${icon('check', 14)} Done</i>` : ''}`));
      }
      body.append(grid);
    }
  } else if (name === 'glossary') {
    $('#sheet-title').textContent = 'Glossary';
    const terms = new Map();
    state.lessons.forEach((L, i) => { for (const [t, d] of L.terms || []) if (!terms.has(t.toLowerCase())) terms.set(t.toLowerCase(), { t, d, i, L }); });
    const all = [...terms.values()].sort((a, b) => a.t.localeCompare(b.t));
    const search = h('input', { type: 'search', id: 'gloss-search', placeholder: `Search ${all.length} terms`, 'aria-label': 'Search the glossary' });
    const list = h('div', { class: 'gloss' });
    const draw = () => {
      const q = search.value.trim().toLowerCase(); list.replaceChildren();
      for (const g of all) {
        if (q && !(g.t.toLowerCase().includes(q) || g.d.toLowerCase().includes(q))) continue;
        const item = h('div', { class: 'gitem' }, `<b>${esc(g.t)}</b><p>${g.d}</p>`);
        item.append(h('button', { class: 'glink', onclick: () => openLesson(g.i) }, `Lesson ${g.i + 1}: ${esc(g.L.title)} ${icon('chevr', 14)}`));
        list.append(item);
      }
      if (!list.children.length) list.append(h('p', { class: 'note' }, 'No term matches that search.'));
    };
    search.addEventListener('input', draw);
    body.append(search, list); draw();
  } else if (name === 'reference') {
    $('#sheet-title').textContent = 'Reference';
    body.append(h('div', { class: 'prose ref' }, REFERENCE));
  } else if (name === 'settings') {
    $('#sheet-title').textContent = 'Settings';
    const S = state.settings;
    const tog = (key, label, hint, apply) => {
      const inp = h('input', { type: 'checkbox', id: 'set-' + key }); inp.checked = S[key];
      inp.addEventListener('change', () => { S[key] = inp.checked; store.set('settings', S); apply(); });
      const row = h('label', { class: 'setrow' }); const txt = h('div', {}, `<b>${label}</b><span>${hint}</span>`);
      const sw = h('span', { class: 'ctl-toggle' }); sw.append(inp, h('span', { class: 'sw' }));
      row.append(txt, sw); return row;
    };
    body.append(
      tog('outline', 'Ink outlines', 'Draw dark outlines around the 3D models.', () => stage.setOutline(S.outline)),
      tog('callouts', 'Callout cards', 'Show the labelled cards that point at parts of the model.', () => { calloutBox.hidden = leaders.hidden = !S.callouts; }),
      tog('circuit', 'Circuit diagram', 'Show the circuit diagram in the corner of the workbench.', redrawCircuit),
    );
    const reset = h('div', { class: 'setrow' }, '<div><b>Progress</b><span>Clear the ticks on every lesson. This only affects this browser.</span></div>');
    const btn = h('button', { class: 'ctl-btn' }, '<span>Reset progress</span>');
    btn.addEventListener('click', () => {
      if (btn.dataset.arm) { state.done.clear(); store.set('done', []); renderStrip(); renderStatus(); btn.innerHTML = '<span>Progress cleared</span>'; btn.disabled = true; }
      else { btn.dataset.arm = 1; btn.classList.add('primary'); btn.innerHTML = '<span>Click again to confirm</span>'; }
    });
    reset.append(btn); body.append(reset);
    body.append(h('p', { class: 'note' }, 'Controls: drag or WASD to pan, Q / E to rotate, scroll or pinch to zoom.'));
  }
}

/* ---------- maximise one of the two right-hand cards ---------- */
// which: 'info' (lesson notes) or 'try' (Try it yourself). Pressing the same one again restores the split.
const MAX_LABELS = { info: 'the lesson notes', try: 'Try it yourself' };
function setMax(which) {
  state.max = state.max === which ? null : which;
  const panel = $('.panel');
  panel.classList.toggle('max-info', state.max === 'info');
  panel.classList.toggle('max-try', state.max === 'try');
  for (const id of ['info', 'try']) {
    const b = $('#btn-max-' + id), on = state.max === id;
    b.innerHTML = icon(on ? 'shrink' : 'expand', id === 'info' ? 16 : 18);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', (on ? 'Restore ' : 'Expand ') + MAX_LABELS[id]);
    b.title = on ? 'Restore' : 'Expand';
  }
}

/* ---------- input ---------- */
function bindInput() {
  let drag = null; const pts = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag = { x: e.clientX, y: e.clientY }; pinch = 0; canvas.classList.add('grab');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) {
      const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) stage.zoomBy(d / pinch); pinch = d; return;
    }
    if (drag) { stage.pan(e.clientX - drag.x, e.clientY - drag.y); drag = { x: e.clientX, y: e.clientY }; }
  });
  const up = (e) => { pts.delete(e.pointerId); pinch = 0; drag = null; canvas.classList.remove('grab'); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); stage.zoomBy(Math.exp(-e.deltaY * 0.0012)); }, { passive: false });

  const typing = () => /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '');
  window.addEventListener('keydown', (e) => {
    if (typing() || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'q') stage.rotate(-1); else if (k === 'e') stage.rotate(1);
    else if (k === '+' || k === '=') stage.zoomBy(1.15); else if (k === '-') stage.zoomBy(1 / 1.15);
    else if ('wasd'.includes(k) && k.length === 1) state.keys.add(k);
    else if (k === 'escape') { if (!$('#sheet').hidden) showSheet(null); else if (state.max) setMax(state.max); }
  });
  window.addEventListener('keyup', (e) => state.keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur', () => state.keys.clear());

  $('#btn-rotl').onclick = () => stage.rotate(-1);
  $('#btn-rotr').onclick = () => stage.rotate(1);
  $('#btn-zout').onclick = () => stage.zoomBy(1 / 1.2);
  $('#btn-zin').onclick = () => stage.zoomBy(1.2);
  $('#btn-reset').onclick = () => stage.resetView();
  $('#btn-circuit').onclick = () => { state.settings.circuit = !state.settings.circuit; store.set('settings', state.settings); redrawCircuit(); };
  $('#circuit-close').onclick = () => { state.settings.circuit = false; store.set('settings', state.settings); redrawCircuit(); };
  $('#btn-run').onclick = run;
  $('#btn-max-info').onclick = () => setMax('info');
  $('#btn-max-try').onclick = () => setMax('try');
  $('#btn-copy').onclick = async () => {
    const txt = (state.lessons[state.idx].code || '').trim(); const b = $('#btn-copy');
    try { await navigator.clipboard.writeText(txt); b.innerHTML = icon('check', 18); }
    catch { const r = document.createRange(); r.selectNodeContents($('#code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    setTimeout(() => { b.innerHTML = icon('copy', 18); }, 1200);
  };
  $('#strip-prev').onclick = () => $('#strip-row').scrollBy({ left: -420, behavior: 'smooth' });
  $('#strip-next').onclick = () => $('#strip-row').scrollBy({ left: 420, behavior: 'smooth' });
  $('#sheet-close').onclick = () => showSheet(null);
  for (const b of document.querySelectorAll('.rail button[data-view]')) b.onclick = () => showSheet(b.dataset.view);
  window.addEventListener('hashchange', () => {
    const i = state.lessons.findIndex((L) => L.id === location.hash.slice(1));
    if (i >= 0 && i !== state.idx) openLesson(i);
  });
  new ResizeObserver(() => { const r = stageEl.getBoundingClientRect(); stage.setSize(r.width, r.height); }).observe(stageEl);
}

/* ---------- main loop ---------- */
let last = performance.now(), time = 0, slow = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  const dt = Math.min(0.05, rawDt); last = now; time += dt;
  // slow device: after a run of slow frames, render at 1x pixel ratio
  if (!stage.lowQuality && !document.hidden) {
    slow = rawDt > 0.045 && rawDt < 1 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 40) { stage.lowQuality = true; const r = stageEl.getBoundingClientRect(); stage.setSize(r.width, r.height); }
  }
  if (state.keys.size) {
    const s = 420 * dt;
    stage.pan((state.keys.has('a') ? s : 0) - (state.keys.has('d') ? s : 0), (state.keys.has('w') ? s : 0) - (state.keys.has('s') ? s : 0));
  }
  for (let i = 0; i < state.tweens.length; i++) {
    const t = state.tweens[i]; t.t += dt;
    const k = Math.min(1, t.t / t.dur);
    try { t.fn(t.ez(k), k); } catch (e) { console.error(e); }
    if (k >= 1) { state.tweens.splice(state.tweens.indexOf(t), 1); i--; t.resolve(); }
  }
  if (state.inst?.update) { try { state.inst.update(dt, time); } catch (e) { if (!state.inst._err) { console.error(e); state.inst._err = 1; } } }
  stage.render(dt);
  updateCallouts();
}

/* ---------- boot ---------- */
async function boot() {
  for (const e of document.querySelectorAll('[data-ico]')) e.innerHTML = icon(e.dataset.ico, +e.dataset.size || 20) + e.innerHTML;
  const bar = $('#load-bar'), msg = $('#load-msg');
  try { await Promise.all(['600 20px "Barlow Semi Condensed"', '700 20px "Barlow Semi Condensed"'].map((f) => document.fonts.load(f))); } catch { /* fallback font */ }

  stage = new Stage(canvas);
  stage.setOutline(state.settings.outline);
  const r = stageEl.getBoundingClientRect(); stage.setSize(r.width, r.height);

  const mods = await Promise.allSettled(LESSON_FILES.map((f) => import(`./lessons/${f}.js`)));
  mods.forEach((m, i) => { if (m.status === 'fulfilled' && m.value.default) state.lessons.push(m.value.default); else console.error('Could not load lesson', LESSON_FILES[i], m.reason); });
  if (!state.lessons.length) { msg.textContent = 'No lessons could be loaded.'; return; }

  const only = new URLSearchParams(location.search).get('nothumbs');
  for (let i = 0; i < state.lessons.length; i++) {
    const L = state.lessons[i];
    msg.textContent = `Drawing the lessons · ${i + 1} / ${state.lessons.length}`;
    bar.style.width = (100 * (i + 1) / state.lessons.length) + '%';
    if (only) continue;
    const { inst } = build(L, false);
    const v = inst.thumb || inst.view || {};
    stage.setView({ ...v, zoom: (v.zoom ?? 1) * (inst.thumb ? 1 : 1.25) });
    try { state.thumbs[L.id] = stage.snapshot(200, 150); } catch (e) { console.error(e); }
    try { inst.dispose?.(); } catch { /* ignore */ }
    kit.disposeTree(stage.root); stage.root.clear();
    await new Promise((res) => setTimeout(res, 0));
  }

  bindInput(); tickClock(); setInterval(tickClock, 1000);
  const want = location.hash.slice(1) || store.get('last', '');
  const start = Math.max(0, state.lessons.findIndex((L) => L.id === want));
  openLesson(start);
  requestAnimationFrame(frame);
  $('#loader').classList.add('gone');
  setTimeout(() => { $('#loader').hidden = true; }, 500);
  window.__lq = { state, stage, openLesson, run }; // handy for testing in the console
}
boot().catch((e) => { console.error(e); $('#load-msg').textContent = 'Something went wrong while loading. Reload the page to try again.'; });
