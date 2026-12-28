// Shares out the screen. The clock and the weather never move; the rest is put together again each time: what is urgent,
// then the day, then two columns that grow until the screen is full, so no card is left half empty.
// Drawn on a stage of its own size (1920 wide on the TV, 1500 on the iPad, 1125 upright) scaled to the screen.
import * as draw from './boarddraw.js';

const WIDE = {
  name: 'tv', W: 1920, PAD: 44, GAP: 24, LEFT: 600, TOP: 236, AW: 676, KMIN: 1.27, KMAX: 1.6, LMIN: 1.05, LMAX: 1.5, // at KMIN the smallest letter of the agenda is 24: the least that reads well from the sofa
  calm: 640, slot: [220, 400], strip: 92, heroCar: 264, heroRow: 158, powerW: 380, dayPad: 32, seaText: 190, lightsHead: 300, roundMax: 118,
  size: { music: [122, 148, 196], luz: [178, 206, 380], lights: [220, 290, 428] },
};
const PAD43 = {
  name: 'pad', W: 1500, PAD: 32, GAP: 18, LEFT: 440, TOP: 204, AW: 566, KMIN: 1.06, KMAX: 1.5, LMIN: 0.98, LMAX: 1.4,
  calm: 820, slot: [200, 400], strip: 82, heroCar: 240, heroRow: 142, powerW: 340, dayPad: 26, seaText: 170, lightsHead: 280, roundMax: 112,
  size: { music: [112, 136, 186], luz: [168, 196, 360], lights: [206, 280, 410] },
};
const UPRIGHT = { ...PAD43, name: 'pad upright', W: 1125, AW: 610 };
export function geometry(w, h) {
  const g = w < h ? UPRIGHT : w / h >= 1.55 ? WIDE : PAD43, k = w / g.W;
  return { ...g, k, H: Math.round(h / k) };
}
// the average colour of each background behind the clock (made with the pictures in img/fondo-*.jpg)
const TONE = { amanecer: [142, 83, 64], sol: [250, 230, 180], atardecer: [152, 82, 72], noche: [29, 36, 78], lluvia: [37, 83, 120], tormenta: [39, 57, 98], nublado: [81, 93, 109] };
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const sum = (a) => a.reduce((s, x) => s + x, 0);

export class Stage {
  constructor(root) {
    this.root = root; this.cards = new Map(); this.known = new Map(); this.still = false; this.g = null;
    root.innerHTML = '<div class="w-clock"></div>';
    this.lab = document.createElement('div'); this.lab.className = 'lab-bench still'; this.lab.setAttribute('aria-hidden', 'true'); root.append(this.lab);
  }

  /**
   * The height a card needs at a given size. Kept, because measuring is what costs on the TV: from one minute to the next
   * only a few figures change ("en 3 h 25 min"), and all the figures are measured as zeros, the widest one.
   */
  need(cls, html, w, k = 1) {
    html = html.replace(/>([^<]+)</g, (_, x) => `>${x.replace(/(&#?\w+;)|\d/g, (c, sign) => sign || '0')}<`);
    const key = `${this.g.name}|${cls}|${w}|${k}|${html}`, had = this.known.get(key);
    if (had) { this.cut = had.cut; return had.h; }
    const e = document.createElement('div'); e.className = `w-card ${cls}`; e.style.cssText = `width:${w}px;--k:${k}`; e.innerHTML = `<div class="in" style="height:auto">${html}</div>`;
    this.lab.append(e);
    const h = e.firstChild.offsetHeight + 1;
    this.cut = [...e.querySelectorAll('h4')].some((x) => x.scrollWidth > x.clientWidth + 1) || [...e.querySelectorAll('.tt, li span')].some((x) => x.offsetHeight > 1.7 * parseFloat(getComputedStyle(x).fontSize));
    e.remove();
    if (this.known.size > 600) this.known.clear();
    this.known.set(key, { h, cut: this.cut });
    return h;
  }
  /** The letters have arrived: what was measured with others is no use. */
  forget() { this.known.clear(); }
  /** The biggest size between lo and hi at which it fits the height and wraps nothing; null if not even the smallest fits. */
  fit(cls, html, w, room, lo, hi) {
    if (this.need(cls, html, w, lo) > room) return null;
    if (this.cut) return lo;
    const ok = (k) => this.need(cls, html, w, k) <= room && !this.cut;
    if (ok(hi)) return hi;
    let a = lo, b = hi;
    for (let i = 0; i < 6; i++) { const c = (a + b) / 2; if (ok(c)) a = c; else b = c; }
    return a;
  }

  /** The agenda for a given height: as many days as read well, then as big as they fit. Null when there is nothing in it. */
  agenda(m, w, room, maxRows = 9) {
    const { KMIN, KMAX } = this.g;
    if (m.calendar === 'off' || (!m.today.length && !m.groups.length)) {
      const text = m.calendar === 'off' ? 'Conecta tu Google Calendar en Ajustes.' : m.calendar === 'loading' ? 'Cargando la agenda…' : null;
      if (!text) return null;
      const html = draw.note(text), k = Math.min(KMAX, KMIN + 0.15);
      return { html, k, rows: 0, x: 0, h: this.need('w-agenda', html, w, k) };
    }
    const total = sum(m.groups.map((g) => g.list.length));
    let best = null;
    for (let rows = Math.min(maxRows, total); rows >= (m.today.length ? 0 : 1) && !best; rows--) {
      const html = draw.agenda(m, rows), k = this.fit('w-agenda', html, w, room, KMIN, KMAX);
      if (k) best = { html, k, rows };
    }
    for (let n = m.today.length - 1; !best && n > 0; n--) {
      const html = draw.agenda({ ...m, today: m.today.slice(0, n), more: m.today.length - n }, 0), k = this.fit('w-agenda', html, w, room, KMIN, KMAX);
      if (k) best = { html, k, rows: 0 };
    }
    if (!best) best = { html: draw.agenda({ ...m, today: m.today.slice(0, 1) }, m.today.length ? 0 : 1), k: KMIN, rows: 0 };
    best.h = this.need('w-agenda', best.html, w, best.k);
    const n = (best.html.match(/class="ev/g) || []).length + (best.html.match(/sub-h/g) || []).length;
    best.x = Math.min(16, Math.max(0, (room - best.h) / (2 * Math.max(1, n)))); // the last bit of slack goes between the rows
    return best;
  }

  /** Some cards sharing one column: { parts, hs, L, h, ok }. `fill`: up to the last pixel. */
  column(m, w, room, parts, fill) {
    const { GAP, LMIN, LMAX } = this.g, size = { ...this.g.size };
    if (m.lights) size.lights = draw.keysHeight(m.lights.list.length + 1, this.g);
    parts = parts.slice();
    let L = null, ok = true;
    const bar = (n) => GAP * (n - 1);
    if (parts.includes('lists')) {
      const one = !m.lists.compra.length || !m.lists.notas.length ? ' one' : '', cls = `w-lists${one}`, most = Math.max(m.lists.compra.length, m.lists.notas.length);
      const others = (i) => sum(parts.filter((p) => p !== 'lists').map((p) => size[p][i])), space = room - bar(parts.length) - others(0), comfy = room - bar(parts.length) - others(1);
      for (let rows = Math.min(most, 12); rows >= Math.min(2, most) && !L; rows--) {
        const html = draw.lists(m, rows);
        let k = this.fit(cls, html, w, Math.max(comfy, 0), LMIN, LMAX);
        if (k == null) k = this.fit(cls, html, w, space, LMIN, LMIN + 0.07);
        if (k != null) L = { html, k, cls, rows, whole: rows >= most };
      }
      if (!L) { parts.splice(parts.indexOf('lists'), 1); ok = false; } else { L.h = this.need(L.cls, L.html, w, L.k); size.lists = [L.h, L.h, Math.round(L.h * (parts.includes('lights') ? 1.2 : 1.4))]; if (!L.whole && L.rows < 4) ok = false; }
    }
    // everyone starts at the comfortable size; then all shrink or grow together until the column is exactly full
    const hs = {}, g = bar(parts.length), slack = () => room - g - sum(parts.map((p) => hs[p]));
    for (const p of parts) hs[p] = size[p][1];
    for (let pass = 0; pass < 6 && Math.abs(slack()) > 0.5; pass++) {
      const diff = slack(), lim = diff > 0 ? 2 : 0, open = parts.filter((p) => Math.abs(size[p][lim] - hs[p]) > 0.5);
      if (!open.length) break;
      const tot = sum(open.map((p) => Math.abs(size[p][lim] - hs[p])));
      for (const p of open) { const cap = size[p][lim] - hs[p]; hs[p] += Math.sign(diff) * Math.min(Math.abs(cap), (Math.abs(diff) * Math.abs(cap)) / tot); }
    }
    if (slack() < -1) ok = false;
    if (fill && slack() > 0.5 && parts.length) { const last = ['lights', 'luz', 'lists', 'music'].find((p) => parts.includes(p)); hs[last] += slack(); }
    return { parts, hs, L, w, h: g + sum(parts.map((p) => hs[p])), ok };
  }

  /** Every card with its place: [{ id, cls, x, y, w, h, html, k }]. */
  compose(m, xmas) {
    const g = this.g, { W, H, PAD, GAP, LEFT, TOP } = g, upright = g.name.includes('upright'), out = [];
    const put = (id, cls, x, y, w, h, html, k = 1, extra = {}) => out.push({ id, cls, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), html, k, ...extra });
    const bottom = H - PAD;

    // the weather: always the same place. Upright, to the right of the clock
    const wxX = upright ? PAD + LEFT + GAP : PAD, wxW = upright ? W - PAD - wxX : LEFT, wxY = upright ? PAD : PAD + TOP + GAP, wxRoom = upright ? 560 : bottom - wxY;
    const wxCls = `wx${m.warn ? '' : ' roomy'}`, wxHtml = draw.wx(m, g), used = this.need(wxCls, wxHtml, wxW);
    const seaH = wxRoom - used, sea = m.sea && seaH > 90 ? draw.seaBox(m, g, wxW, seaH, xmas) : null;
    const full = sea || (m.sea && !upright); // no height for the boat: the rest spreads out down to the bottom
    put('wx', `${wxCls}${sea || !full ? '' : ' spread'}`, wxX, wxY, wxW, full ? wxRoom : used, sea ? wxHtml.replace(/(<div class="seabox[^"]*)("[^>]*) data-sea><\/div>/, (_, a, b) => `${a}${sea.tall ? ' tall' : ''}${b}>${sea.html}</div>`) : wxHtml.replace(/<div class="seabox[^>]*><\/div>/, ''));

    // what goes in the columns, most useful first
    const extras = ['lists', 'music', 'luz', 'lights'].filter((p) => ({ lists: m.lists, music: m.music, luz: m.power, lights: m.lights })[p]);
    const ZX = upright ? PAD : PAD + LEFT + GAP, ZW = W - PAD - ZX;
    let top = PAD, side = null;
    if (upright) { // under the clock, beside the weather: the lights and the lists
      const parts = extras.filter((p) => p === 'lights' || p === 'lists' || (p === 'luz' && !(m.lights && m.lists))), y = PAD + TOP + GAP, room = PAD + wxRoom - y;
      side = this.column(m, LEFT, room, parts, true);
      this.stack(put, m, side, PAD, y);
      top = PAD + wxRoom + GAP;
    }
    const taken = side ? side.parts : [];
    const compact = !!m.hero && !!m.line;
    // with little room the music shrinks to a pill by the date, never the shopping list
    m.mini = !!m.music && compact && (!!m.lists || !!m.lights || !m.hero.walk) && !(upright && !m.lists);
    const inCol = extras.filter((p) => !taken.includes(p) && !(p === 'music' && m.mini));

    const heroH = m.hero ? (m.hero.kind === 'leave' && m.hero.map ? g.heroCar : g.heroRow) : 0;
    // the price goes by the day line, or in the column when that leaves the column better filled
    // what to do today, in one line, only if the rest keeps its room
    const plan = (at, strip) => {
      m.powerAt = m.power && !taken.includes('luz') ? at : null;
      const lineH = m.line ? draw.dayHeight(m, g, ZW) : 0, y = top + (heroH ? heroH + GAP : 0) + (lineH ? lineH + GAP : 0) + (strip ? g.strip + GAP : 0), room = bottom - y;
      const parts = inCol.filter((p) => p !== 'luz' || at === 'col');
      return { at, strip, lineH, y, room: room - least, parts, floor: m.slot ? room - g.slot[1] - GAP : 0 };
    };
    const order = !m.line ? ['col'] : g.name === 'tv' ? (m.lists && m.lights ? ['line', 'col'] : ['col', 'line']) : ['col', 'line'];
    let P = null, A = null, R = null;
    const calm = !m.hero && !m.line; // nothing to do today: natural sizes, at the bottom, and the top is for m.slot
    const least = m.slot ? g.slot[0] + GAP : 0; // kept for it; the cards below grow rather than leave it more than it can fill
    for (const [at, strip] of [...(m.strip ? order.map((x) => [x, true]) : []), ...order.map((x) => [x, false])]) {
      const p = plan(at, strip), two = p.parts.length > 0;
      const cap = calm ? Math.min(p.room, g.calm + (m.lists ? 76 : 0)) : p.room;
      let a = this.agenda(m, two ? g.AW : ZW, cap, calm ? 6 : 9), r = null;
      if (two && a) {
        const rw = ZW - g.AW - GAP;
        if (calm) {
          r = this.column(m, rw, Math.min(p.room, Math.max(a.h, 560, p.floor)), p.parts, false);
          const body = Math.min(p.room, Math.max(a.h, r.h, p.floor));
          a = this.agenda(m, g.AW, body, Math.max(1, a.rows)); r = this.column(m, rw, body, p.parts, true); p.y = bottom - body; p.room = body;
        } else r = this.column(m, rw, p.room, p.parts, true);
      } else if (!a && two) { // no agenda at all: its column goes to the first of the others
        const first = p.parts[0], restParts = p.parts.slice(1), lw = restParts.length ? g.AW : ZW;
        const l = this.column(m, lw, Math.min(p.room, 520), [first], false), q = restParts.length ? this.column(m, ZW - g.AW - GAP, Math.min(p.room, 640), restParts, false) : null;
        const body = Math.min(p.room, Math.max(l.h, q ? q.h : 0, p.floor));
        a = { cards: this.column(m, lw, body, [first], true) }; r = q ? this.column(m, ZW - g.AW - GAP, body, restParts, true) : null; p.y = calm ? bottom - body : p.y; p.room = body;
      }
      if (calm && m.slot && a && !two) { p.room = Math.min(p.room, Math.max(a.h, p.floor)); p.y = bottom - p.room; } // the agenda by itself
      const good = (!r || r.ok) && !(strip && (p.room < 340 || /más hoy/.test(a?.html)));
      if (!P || good || (P.strip && !strip)) { P = p; A = a; R = r; }
      if (good) break;
    }
    m.powerAt = m.power && !taken.includes('luz') ? P.at : null;

    let y = top;
    if (heroH) { put('hero', `hero h-${m.hero.kind}${m.hero.wait <= 0 ? ' late' : ''}`, ZX, y, ZW, heroH, draw.hero(m)); y += heroH + GAP; }
    if (P.lineH) { put('day', 'day', ZX, y, ZW, P.lineH, draw.day(m, g, ZW)); y += P.lineH + GAP; }
    if (P.strip) put('strip', 'today1', ZX, y, ZW, g.strip, draw.strip(m, g, ZW));
    if (m.slot) { // all the room above the others
      const h = Math.min(g.slot[1] + 60, (A || R ? P.y - GAP : bottom) - top);
      if (h >= g.slot[0] - 1) put('slot', `slot s-${m.slot.kind}`, ZX, top, ZW, h, m.slot.kind === 'plan' ? draw.plan(m, g, ZW, h) : draw.slot(m, g, ZW, h));
    }
    y = P.y;
    if (A?.cards) this.stack(put, m, A.cards, ZX, y); else if (A) put('agenda', 'w-agenda', ZX, y, R ? g.AW : ZW, R || !calm || m.slot ? P.room : A.h, A.html, A.k, { gap: A.x });
    if (R) this.stack(put, m, R, ZX + g.AW + GAP, y);
    return out;
  }
  stack(put, m, c, x, y) {
    const { GAP } = this.g;
    for (const p of c.parts) {
      const h = c.hs[p];
      if (p === 'lists') { const n = Math.max(1, ...(c.L.html.match(/<ul.*?<\/ul>/g) || []).map((u) => (u.match(/<li/g) || []).length)); put(p, c.L.cls, x, y, c.w, h, c.L.html, c.L.k, { gap: Math.min(26, Math.max(0, h - c.L.h) / n) }); }
      else if (p === 'music') put(p, h >= 168 ? 'w-music big' : 'w-music', x, y, c.w, h, draw.music(m, c.w, h));
      else if (p === 'luz') put(p, 'price', x, y, c.w, h, draw.luz(m, 0, h));
      else put(p, 'lights', x, y, c.w, h, draw.lights(m, this.g, c.w, h));
      y += h + GAP;
    }
  }

  /** `w`, `h`: the room on the screen in px. `mapSrc`: the picture of the route, kept as one element so it never blinks. */
  render(m, { w, h, mapSrc = null, xmas = false }) {
    this.g = geometry(w, h);
    const { W, H, k, name } = this.g, r = this.root;
    const cls = `stage ${name}${this.still ? ' still' : ''}`;
    if (this.base !== cls) { this.base = cls; r.className = cls; }
    Object.assign(r.style, { width: `${W}px`, height: `${H}px`, transform: `scale(${k})` });
    this.mood(m.bg);
    const cards = this.compose(m, xmas), seen = new Set();
    const ck = r.querySelector('.w-clock'), html = draw.clock(m);
    if (ck.dataset.h !== `${name}${html}`) { ck.innerHTML = html; ck.dataset.h = `${name}${html}`; this.fitDate(ck.querySelector('.w-date')); }
    for (const c of cards) {
      seen.add(c.id);
      let e = this.cards.get(c.id);
      const fresh = !e;
      if (fresh) { e = document.createElement('div'); e.style.opacity = 0; e.innerHTML = '<div class="in"></div>'; r.append(e); this.cards.set(c.id, e); }
      e.className = `w-card ${c.cls}`; e.dataset.card = c.id;
      const open = { agenda: 'agenda', lists: 'lists', music: 'music' }[c.id]; if (open) e.dataset.open = open;
      Object.assign(e.style, { left: `${c.x}px`, top: `${c.y}px`, width: `${c.w}px`, height: `${c.h}px` });
      const body = e.firstChild;
      const set = () => {
        e.style.setProperty('--k', c.k.toFixed(3)); e.style.setProperty('--x', `${(c.gap ?? 0).toFixed(1)}px`);
        body.innerHTML = c.html; e.classList.remove('swap');
        const map = body.querySelector('[data-map]'); if (map && mapSrc) map.append(this.mapImage(mapSrc));
        this.shrink(body); this.sail(body);
      };
      const key = `${c.html}|${c.k.toFixed(2)}|${c.gap ?? ''}|${c.id === 'hero' && m.hero?.map ? String(mapSrc).length : ''}`, box = [c.x, c.y, c.w, c.h, c.cls].join();
      const calm = e.dataset.box === box && Math.abs(c.k - (parseFloat(e.style.getPropertyValue('--k')) || c.k)) < 0.09;
      e.dataset.box = box;
      if (e.dataset.k !== key) { e.dataset.k = key; clearTimeout(e.swapTimer); if (fresh || calm || this.still) set(); else { e.classList.add('swap'); e.swapTimer = setTimeout(set, 240); } }
      if (fresh) { if (this.still) e.style.opacity = 1; else requestAnimationFrame(() => { e.style.opacity = 1; }); }
    }
    for (const [id, e] of this.cards) if (!seen.has(id)) { this.cards.delete(id); clearTimeout(e.swapTimer); if (this.still) e.remove(); else { e.style.opacity = 0; setTimeout(() => e.remove(), 420); } }
  }

  mapImage(src) {
    if (!this.map || this.map.src !== src) { this.map = new Image(); this.map.alt = ''; this.map.src = src; }
    return this.map;
  }
  /** The date's line: a sign that does not fit uses its short words, then the last ones go. */
  fitDate(d) {
    const over = () => d.scrollWidth > d.clientWidth + 1, pills = [...d.querySelectorAll('.pill')];
    for (const p of pills.slice().reverse()) { if (!over()) return; if (p.dataset.short) p.querySelector('.pt').textContent = p.dataset.short; }
    while (pills.length > 1 && over()) pills.pop().remove();
    if (over() && pills[0]) pills[0].classList.add('squeeze');
  }
  /** One-line titles of the top slot: smaller until they fit. */
  shrink(body) {
    for (const e of body.querySelectorAll('.fit')) { let s = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > e.clientWidth + 1 && s > 34) { s -= 3; e.style.fontSize = `${s}px`; } }
  }
  /** A new drawing of the boat carries on where the clock says the sea is, so it never jumps. */
  sail(body) {
    const now = new Date(), T = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    for (const e of body.querySelectorAll('.bo')) e.style.animationDelay = `${(-T - (e.classList.contains('r1') ? 0.45 : 0)).toFixed(2)}s`;
  }

  /** Behind the cards: two still pictures of soft colour, the second one more or less see-through. Moving along the day only changes that. */
  mood({ a, b, t }) {
    const pair = `${a}|${b}`, old = this.back;
    if (pair !== this.pair) {
      const e = document.createElement('div');
      e.className = 'mood'; e.innerHTML = [a, b].map((n) => `<i style="background-image:url(img/fondo-${n}.jpg)"></i>`).join(''); e.lastChild.style.opacity = t;
      if (old) old.after(e); else this.root.prepend(e);
      this.back = e; this.pair = pair;
      if (old && !this.still) { e.style.opacity = 0; requestAnimationFrame(() => requestAnimationFrame(() => { e.style.opacity = 1; })); setTimeout(() => old.remove(), 2200); } else if (old) old.remove();
    } else old.lastChild.style.opacity = t;
    // the clock sits straight on the colour: dark letters when it is light, white when it is dark, whichever reads better
    const c = TONE[a].map((v, i) => v * (1 - t) + TONE[b][i] * t), L = 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    this.root.classList.toggle('light', (L + 0.05) / 0.063 > 1.05 / (L + 0.05));
    this.root.classList.toggle('dark', (a === 'noche' && t < 0.5) || (b === 'noche' && t >= 0.5));
  }
}
