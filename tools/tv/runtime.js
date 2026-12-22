// Runs before the wall on the TV (Samsung 2020, Chromium 69). Built into tv/app.js by tools/build-tv.mjs.
// - fills in the few newer JavaScript functions the wall uses
// - CSS clamp()/min()/max() (Chrome 79+): the build turns each into a variable, worked out here for this screen
// - flex gap (Chrome 84+): the build turns gap into --tvgap-r / --tvgap-c, and this lays it out with margins
// - opens the wall as Vistazo
// - TEST: a small line in a corner with start-up time, smoothness and errors
import { MATH, AUTO_MARGINS, ASPECTS } from './math.gen.js';

/* ---------- missing functions ---------- */
if (typeof window.structuredClone !== 'function') {
  window.structuredClone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
}
if (typeof Promise.allSettled !== 'function') {
  Promise.allSettled = (list) => Promise.all(Array.from(list, (p) => Promise.resolve(p).then(
    (value) => ({ status: 'fulfilled', value }),
    (reason) => ({ status: 'rejected', reason }),
  )));
}
if (typeof String.prototype.matchAll !== 'function') {
  // eslint-disable-next-line no-extend-native
  String.prototype.matchAll = function* matchAll(re) {
    const flags = re.flags.includes('g') ? re.flags : `${re.flags}g`;
    const r = new RegExp(re.source, flags);
    let m;
    while ((m = r.exec(this)) !== null) { yield m; if (m[0] === '') r.lastIndex++; }
  };
}
if (typeof window.globalThis === 'undefined') window.globalThis = window;
if (typeof window.queueMicrotask !== 'function') window.queueMicrotask = (f) => Promise.resolve().then(f);

/* ---------- Vistazo ---------- */
try { localStorage.setItem('ipad-wall:prueba', 'v5'); } catch (e) { /* private mode */ }

/* ---------- clamp() / min() / max() ---------- */
function viewport() {
  const w = window.innerWidth, h = window.innerHeight;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const k = window.__tvScale || 1; // the size chosen in tv/index.html: every px of the wall times this
  return { w, h, min: Math.min(w, h), max: Math.max(w, h), rem, k };
}
function setMath() {
  const V = viewport();
  const st = document.documentElement.style;
  for (const [name, f, unit] of MATH) {
    let v = f(V);
    if (!isFinite(v)) continue;
    v = Math.round(v * 100) / 100;
    st.setProperty(name, unit ? v + unit : String(v));
  }
}
setMath();
addEventListener('resize', setMath);

/* ---------- flex gap ---------- */
// Margins stand in for the gap: the gap goes on top of whatever margin the wall's CSS gives an item (read the first
// time this script meets it), and items with an auto margin (it soaks up the free space anyway) are left alone.
const owned = new Map(); // item -> { val: { marginLeft: '10px', … } as written, set: { … } as the TV reads it back, base: { marginLeft: 0, … } }
const KEBAB = { marginLeft: 'margin-left', marginRight: 'margin-right', marginTop: 'margin-top', marginBottom: 'margin-bottom' };
const AUTO = AUTO_MARGINS.filter((sel) => { try { document.querySelector(sel); return true; } catch (e) { return false; } }).join(',');
function toPx(text, el) {
  const s = String(text || '').trim();
  if (!s || s === 'normal') return 0;
  const m = s.match(/^(-?[\d.]+)(px|vh|vw|vmin|vmax|rem|em)?$/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const u = m[2] || 'px';
  if (u === 'px') return n;
  const V = viewport();
  if (u === 'vh') return n * V.h / 100;
  if (u === 'vw') return n * V.w / 100;
  if (u === 'vmin') return n * V.min / 100;
  if (u === 'vmax') return n * V.max / 100;
  if (u === 'rem') return n * V.rem;
  return n * (parseFloat(getComputedStyle(el).fontSize) || 16); // em
}
const px = (n) => `${Math.round(n * 100) / 100}px`;
// unset reads as '' (some engines say 'initial'); a gap of 0 needs nothing either
const gapValue = (cs, name) => { const v = cs.getPropertyValue(name).trim(); return v === 'initial' || v === '0' || v === '0px' ? '' : v; };
/** Give an item the gaps in `want` ({ marginLeft: gap, … }) on top of its own margins; take back the rest. */
function apply(el, want) {
  const mine = owned.get(el) || { set: {}, base: {}, val: {} };
  for (const p of Object.keys(mine.set)) {
    if (!want[p]) {
      if (el.style[p] === mine.set[p] || pulled.has(el)) el.style.removeProperty(KEBAB[p]);
      delete mine.set[p]; delete mine.base[p]; delete mine.val[p];
    }
  }
  if (AUTO && el.matches(AUTO)) want = {};
  for (const p of Object.keys(want)) {
    const g = want[p];
    if (!g) continue;
    // the wall set this margin itself since: read it again (a wrapping row this script pulls back is not that)
    if (mine.set[p] !== undefined && el.style[p] !== mine.set[p] && !pulled.has(el)) { delete mine.set[p]; delete mine.base[p]; delete mine.val[p]; }
    if (mine.base[p] === undefined) mine.base[p] = parseFloat(getComputedStyle(el)[p]) || 0;
    const val = px(mine.base[p] + g);
    if (mine.val[p] !== val || el.style[p] !== mine.set[p]) el.style.setProperty(KEBAB[p], val, 'important'); // beats the wall's !important too
    mine.val[p] = val;
    mine.set[p] = el.style[p]; // as the TV hands it back: with decimals it is not quite what was written, and must not pass for a change of the wall's
  }
  if (Object.keys(mine.set).length) owned.set(el, mine); else owned.delete(el);
}
/** The gap this script added to an item's margin (not the item's own margin). */
const added = (el, p) => { const m = owned.get(el); return m && m.set[p] !== undefined ? parseFloat(m.set[p]) - (m.base[p] || 0) : 0; };

const LEAD = { row: 'marginLeft', 'row-reverse': 'marginRight', column: 'marginTop', 'column-reverse': 'marginBottom' };
const TRAIL = { row: 'marginRight', 'row-reverse': 'marginLeft', column: 'marginBottom', 'column-reverse': 'marginTop' };
let gapCost = 0;
function layoutGaps() {
  const t0 = performance.now();
  const all = document.body.getElementsByTagName('*');
  const stage = document.getElementById('v5Stage'); // Vistazo's stage has no gaps to stand in for, and redraws a lot
  const touched = new Set();
  wrapped = new Set();
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    if (stage && stage.contains(el)) continue;
    const cs = getComputedStyle(el);
    const r = gapValue(cs, '--tvgap-r');
    const c = gapValue(cs, '--tvgap-c');
    if (!r && !c) continue;
    const d = cs.display;
    if (d === 'grid' || d === 'inline-grid') {
      // grid gap works on this TV: give it back as a real gap
      const rv = px(toPx(r, el)), cv = px(toPx(c, el));
      if (el.style.rowGap !== rv) el.style.rowGap = rv;
      if (el.style.columnGap !== cv) el.style.columnGap = cv;
      continue;
    }
    if (d !== 'flex' && d !== 'inline-flex') continue;
    const rg = toPx(r, el), cg = toPx(c, el);
    const dir = cs.flexDirection;
    const row = dir === 'row' || dir === 'row-reverse';
    // the flex items: elements in the flow, and bits of text (they are items too, without margins of their own)
    const items = [];
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) { if (/\S/.test(n.data)) items.push(n); continue; }
      if (n.nodeType !== 1) continue;
      const ks = getComputedStyle(n);
      if (ks.display === 'none' || ks.position === 'absolute' || ks.position === 'fixed') continue;
      items.push(n);
    }
    const want = new Map();
    items.forEach((it) => { if (it.nodeType === 1) { touched.add(it); want.set(it, {}); } });
    if (cs.flexWrap !== 'nowrap') {
      // the usual trick: every item gets the gap before it (along and across), and the row is pulled back by
      // the same amount, so the first item of each line lines up and lines break where a real gap would break them
      want.forEach((w) => { w.marginLeft = cg; w.marginTop = rg; });
      want.forEach((w, k) => apply(k, w));
      pullBack(el, cg, rg);
      wrapped.add(el);
      continue;
    }
    const g = row ? cg : rg;
    for (let k = 1; k < items.length; k++) {
      if (items[k].nodeType === 1) want.get(items[k])[LEAD[dir]] = g;
      else if (items[k - 1].nodeType === 1) want.get(items[k - 1])[TRAIL[dir]] = g;
    }
    want.forEach((w, k) => apply(k, w));
  }
  // aspect-ratio (Chrome 88+): a box with no width gets it from its height, or no height from its width
  for (const [sel, ratio] of ASPECTS) {
    let list = [];
    try { list = document.querySelectorAll(sel); } catch (e) { continue; }
    for (let k = 0; k < list.length; k++) {
      const el = list[k];
      if (el.dataset.tvAspect) { el.style.removeProperty(el.dataset.tvAspect); delete el.dataset.tvAspect; }
      const w = el.offsetWidth, h = el.offsetHeight;
      if (w < 2 && h >= 2) { el.style.width = px(h * ratio); el.dataset.tvAspect = 'width'; }
      else if (h < 2 && w >= 2) { el.style.height = px(w / ratio); el.dataset.tvAspect = 'height'; }
    }
  }
  // items that left a gapped row (or were removed) give their margins back
  // (one taken out of the page may come back, as the Christmas sign does: it must not keep a stale margin)
  for (const el of Array.from(owned.keys())) {
    if (!el.isConnected) { for (const p of Object.keys(owned.get(el).set)) el.style.removeProperty(KEBAB[p]); owned.delete(el); continue; }
    if (!touched.has(el)) apply(el, {});
  }
  for (const el of Array.from(pulled.keys())) {
    if (!el.isConnected) { el.style.removeProperty('margin-left'); el.style.removeProperty('margin-top'); pulled.delete(el); continue; }
    if (!wrapped.has(el)) pullBack(el, 0, 0);
  }
  gapCost = performance.now() - t0;
}

/** A wrapping row's own margins, less the gap (on top of its own margins, and its gap as an item of another row). */
const pulled = new Map(); // row -> true while this script moves it
let wrapped = new Set();
function pullBack(el, cg, rg) {
  const asItemL = added(el, 'marginLeft'), asItemT = added(el, 'marginTop');
  el.style.removeProperty('margin-left'); el.style.removeProperty('margin-top');
  const cs = getComputedStyle(el);
  const left = (parseFloat(cs.marginLeft) || 0) + asItemL - cg, top = (parseFloat(cs.marginTop) || 0) + asItemT - rg;
  if (!cg && !rg) {
    pulled.delete(el);
    if (asItemL) el.style.setProperty('margin-left', px(left), 'important');
    if (asItemT) el.style.setProperty('margin-top', px(top), 'important');
    return;
  }
  el.style.setProperty('margin-left', px(left), 'important');
  el.style.setProperty('margin-top', px(top), 'important');
  pulled.set(el, true);
  const m = owned.get(el); // keep the item record in step with what is on the element now
  if (m) for (const p of ['marginLeft', 'marginTop']) if (m.set[p] !== undefined) { m.set[p] = el.style[p]; m.val[p] = px(p === 'marginLeft' ? left : top); }
}
let gapTimer = 0, dirty = false, inLayout = false, started = false, gapRuns = 0;
/** Did anything change outside Vistazo's stage? (The remote's ring has no gaps either, and moves with every key.) */
function outside(records) {
  const stage = document.getElementById('v5Stage');
  return records.some((r) => (!stage || !stage.contains(r.target)) && !(r.target.classList && r.target.classList.contains('v5-ring')));
}
const mo = new MutationObserver((records) => { if (outside(records)) scheduleGaps(); });
function runGaps() {
  if (inLayout) return;
  inLayout = true;
  try { layoutGaps(); gapRuns++; } finally {
    mo.takeRecords(); // our own margin changes are not news
    dirty = false; inLayout = false;
  }
}
function scheduleGaps() {
  dirty = true;
  if (gapTimer) return;
  gapTimer = setTimeout(() => { gapTimer = 0; if (dirty) runGaps(); }, 30);
}
// The wall measures what it has just drawn (does this text fit?) before a timer could add the gaps, so any read
// of a size or position lays the gaps out first if something changed since the last time.
function flush() {
  if (!started || inLayout) return;
  if (outside(mo.takeRecords())) dirty = true;
  if (dirty) runGaps();
}
function hookGetters(proto, names) {
  for (const n of names) {
    const d = Object.getOwnPropertyDescriptor(proto, n);
    if (!d) continue;
    if (d.get) Object.defineProperty(proto, n, { ...d, get() { flush(); return d.get.call(this); } });
    else if (typeof d.value === 'function') {
      const f = d.value;
      Object.defineProperty(proto, n, { ...d, value: function hooked(...a) { flush(); return f.apply(this, a); } });
    }
  }
}
hookGetters(Element.prototype, ['scrollWidth', 'scrollHeight', 'clientWidth', 'clientHeight', 'getBoundingClientRect', 'getClientRects']);
hookGetters(HTMLElement.prototype, ['offsetWidth', 'offsetHeight', 'offsetLeft', 'offsetTop']);
function startGaps() {
  started = true;
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
  runGaps();
  addEventListener('resize', scheduleGaps);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startGaps);
else startGaps();

/* ---------- TEST: start-up time, smoothness, errors ---------- */
const hud = { el: null, start: null, errors: 0, last: '', fps: null, worst: null, sampling: false };
addEventListener('error', (e) => { hud.errors++; hud.last = `${e.message || 'Error'} (${String(e.filename || '').split('/').pop()}:${e.lineno || ''})`; drawHud(); });
addEventListener('unhandledrejection', (e) => { hud.errors++; hud.last = `Promesa: ${(e.reason && e.reason.message) || e.reason}`; drawHud(); });
function drawHud() {
  if (!hud.el) return;
  const parts = ['Prueba tele'];
  parts.push(hud.start == null ? 'arrancando…' : `arranque ${(hud.start / 1000).toFixed(1).replace('.', ',')} s`);
  if (hud.fps != null) parts.push(`${hud.fps} fps (peor ${hud.worst} ms)`);
  parts.push(`huecos ${gapCost.toFixed(0)} ms ×${gapRuns}`);
  parts.push(hud.errors ? `${hud.errors} error${hud.errors > 1 ? 'es' : ''}: ${hud.last}` : 'sin errores');
  hud.el.textContent = parts.join(' · ');
}
function sample(ms) {
  if (hud.sampling) return;
  hud.sampling = true;
  let frames = 0, worst = 0, prev = performance.now();
  const until = prev + ms;
  const step = (t) => {
    frames++; worst = Math.max(worst, t - prev); prev = t;
    if (t < until) { requestAnimationFrame(step); return; }
    hud.fps = Math.round(frames / (ms / 1000)); hud.worst = Math.round(worst); hud.sampling = false; drawHud();
  };
  requestAnimationFrame(step);
}
function startHud() {
  const el = document.createElement('div');
  el.id = 'tvHud';
  el.style.cssText = 'position:fixed;right:10px;bottom:6px;z-index:9999;pointer-events:none;font:13px/1.3 sans-serif;'
    + 'color:rgba(120,120,120,0.9);background:rgba(255,255,255,0.6);padding:2px 8px;border-radius:6px;max-width:70vw;'
    + 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
  document.body.appendChild(el);
  hud.el = el;
  const wait = () => {
    if (window.wallStarted) { hud.start = performance.now(); drawHud(); sample(10000); return; } // ms since the page was asked for
    setTimeout(wait, 100);
  };
  wait();
  drawHud();
  // measure again after each click or key: opening a card is where it could stutter
  addEventListener('click', () => sample(3000), true);
  addEventListener('keydown', () => sample(3000), true);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startHud);
else startHud();
