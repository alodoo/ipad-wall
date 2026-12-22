// The TV's remote in Vistazo (only inside the TV's own app, tizen/): the arrows move a ring from card to card, OK is a touch,
// Atrás closes what is open. The ring is drawn over the wall, so no card changes for it.

export const KEY = { left: 37, up: 38, right: 39, down: 40, ok: 13, back: 10009, esc: 27, imeDone: 65376, imeCancel: 65385 };
const DIR = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' };
const HIDE_AFTER = 12000; // without a key the ring goes: the wall is there to be looked at

const mid = ([a, b]) => (a + b) / 2;
/** The place to go from `from` towards `dir`: the nearest one that way, and rather one in line than one off to a side. -1 if none. */
export function pick(from, list, dir) {
  const flat = dir === 'left' || dir === 'right', s = dir === 'right' || dir === 'down' ? 1 : -1;
  const along = (r) => (flat ? [r.left, r.right] : [r.top, r.bottom]), across = (r) => (flat ? [r.top, r.bottom] : [r.left, r.right]);
  const a = along(from), c = across(from);
  let best = -1, least = Infinity;
  list.forEach((r, i) => {
    const b = along(r), d = across(r);
    const gap = s > 0 ? b[0] - a[1] : a[0] - b[1];
    if (s * (mid(b) - mid(a)) <= 4 || gap < -0.5 * Math.min(a[1] - a[0], b[1] - b[0])) return; // not that way
    const off = Math.max(0, d[0] - c[1], c[0] - d[1]); // 0 when they face each other
    const cost = Math.max(0, gap) + off * 3 + Math.abs(mid(d) - mid(c)) * 0.25;
    if (cost < least) { least = cost; best = i; }
  });
  return best;
}

const OPPOSITE = { left: 'right', right: 'left', up: 'down', down: 'up' };
const ON_BOARD = '[data-open],[data-light],[data-music],.v5-xmas';
const IN_CARD = 'button,input,li[data-id]';

/** What tells one place from another after the board is drawn again. */
function nameOf(el) {
  const d = el.dataset;
  return ['light', 'open', 'ref', 'music', 'act', 'i', 'day', 'wview', 'mact', 'id'].map((k) => (d[k] != null ? `${k}=${d[k]}` : '')).join('|') + (el.name || el.id || '');
}

/**
 * root: Vistazo. scope(): the part in use now (board, opened card, panel). back(): closes what is open, false if nothing is.
 * touched(): a key was pressed with a card open. exit(): Atrás with nothing open.
 */
export function createRemote({ root, scope, board, back, touched, exit }) {
  const ring = document.createElement('div');
  ring.className = 'v5-ring'; ring.setAttribute('aria-hidden', 'true');
  let at = null; // { el, name, rect, scope } the place the ring is on
  let home = null; // the board's place while a card is open
  let was = null; // the part in use when last looked at
  let seen = 0, timer = 0, came = null; // came: { name, dir }, to go straight back
  const drawn = {}; // the ring's place as last written
  let changed = 0; // when the last card opened or closed

  /** Everything that can be pressed now: [{ el, rect }]. A card that holds other places is pressed by its title. */
  function places() {
    const s = scope(), all = [...s.querySelectorAll(s === board ? ON_BOARD : IN_CARD)].filter((el) => {
      if (el.disabled || el.classList.contains('v5-open-x') || el.classList.contains('stop')) return false; // Atrás closes; the day's line is one place
      return !(s === board && el.closest('li'));
    });
    const list = [], view = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
    for (const el of all) {
      let box = el.matches('[data-light], .rd') && el.querySelector('i') ? el.querySelector('i') : el; // a round key: the ring goes round the circle
      if (all.some((o) => o !== el && el.contains(o))) { box = el.querySelector('h4, .cover'); if (!box || all.some((o) => o !== el && o.contains(box))) continue; }
      else {
        const card = s === board && el.closest('.w-card');
        if (box === el && card && all.filter((o) => card.contains(o)).length === 1) box = card;
      }
      const r = box.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || getComputedStyle(box).visibility === 'hidden') continue;
      if (s === board && (r.left >= view.right || r.right <= view.left || r.top >= view.bottom || r.bottom <= view.top)) continue;
      list.push({ el, box, name: nameOf(el), rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } });
    }
    return list;
  }

  /** Where the ring starts: what is on now in an opened card; on the board, the card that says when to leave, else the first event. */
  function first(list, s) {
    if (list[0] && list[0].el.tagName === 'INPUT') return list[0];
    if (s !== board) return list.find((p) => p.el.classList.contains('on')) ?? list.find((p) => p.el.classList.contains('primary') || p.el.classList.contains('main')) ?? list[0];
    return list.find((p) => p.el.classList.contains('info')) ?? list.find((p) => p.el.classList.contains('ev')) ?? list[0];
  }

  function show(p) {
    at = p ?? null;
    if (!p) { if (ring.classList.contains('on')) ring.classList.remove('on'); return; }
    const r = p.rect, rr = root.getBoundingClientRect(), row = p.el.matches('.ev, li') || p.box.tagName === 'H4', pad = row ? 14 : 7, up = p.box.tagName === 'H4' ? 4 : row ? 0 : 7; // rows are close together
    const round = parseFloat(getComputedStyle(p.box).borderTopLeftRadius) || 0, w = r.right - r.left, h = r.bottom - r.top;
    if (!ring.isConnected) root.append(ring);
    // only what changes: it looks again five times a second, and on the TV each change to the page costs work
    for (const [k, v] of Object.entries({
      width: `${Math.round(w + pad * 2)}px`, height: `${Math.round(h + up * 2)}px`,
      borderRadius: `${Math.round(Math.min(round ? round + pad : 18, (Math.min(w, h) + up * 2) / 2))}px`,
      transform: `translate(${Math.round(r.left - rr.left - pad)}px, ${Math.round(r.top - rr.top - up)}px)`,
    })) if (drawn[k] !== v) { ring.style[k] = v; drawn[k] = v; }
    if (!ring.classList.contains('on')) ring.classList.add('on');
  }

  const awake = () => Date.now() - seen < HIDE_AFTER;
  /** The board draws itself again and cards open and close: the ring follows its place, or takes the nearest. */
  function follow() {
    const s = scope();
    if (!awake() && s === board) { stop(); return; }
    const list = places();
    if (was !== s) { // a card has opened or closed: its first place, or back where we were
      const before = s === board && home ? list.find((p) => p.name === home.name) ?? near(list, home) : null;
      was = s; came = null; changed = Date.now();
      show(before ?? first(list, s) ?? null);
      return;
    }
    const same = at && (list.find((p) => p.el === at.el) ?? list.find((p) => p.name === at.name));
    show(same ?? near(list, at) ?? null);
    if (at && s === board) home = at;
  }
  function near(list, to) {
    if (!to) return first(list, scope());
    const x = mid([to.rect.left, to.rect.right]), y = mid([to.rect.top, to.rect.bottom]);
    return list.slice().sort((a, b) => far(a) - far(b))[0];
    function far(p) { return Math.hypot(mid([p.rect.left, p.rect.right]) - x, mid([p.rect.top, p.rect.bottom]) - y); }
  }
  function start() { if (!timer) timer = setInterval(follow, 200); }
  function stop() { clearInterval(timer); timer = 0; ring.classList.remove('on'); }

  const scrolls = (el) => el.scrollHeight > el.clientHeight + 8 && /auto|scroll/.test(getComputedStyle(el).overflowY);
  /** Only the part that scrolls inside the card: scrollIntoView would also move the wall itself. */
  function reveal(p, s) {
    let el = p.box.parentElement;
    while (el && el !== s.parentElement && !scrolls(el)) el = el.parentElement;
    if (!el || el === s.parentElement) return;
    const v = el.getBoundingClientRect(), by = p.rect.bottom > v.bottom ? p.rect.bottom - v.bottom + 16 : p.rect.top < v.top ? p.rect.top - v.top - 16 : 0;
    el.scrollTop += by;
    const r = p.box.getBoundingClientRect();
    p.rect = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  }

  function move(dir) {
    const s = scope(), list = places();
    if (!at || was !== s || !ring.classList.contains('on')) { follow(); return; } // the first press only shows where you are
    const here = list.find((p) => p.el === at.el) ?? list.find((p) => p.name === at.name) ?? near(list, at);
    const others = list.filter((p) => p !== here);
    const undo = here && came && came.dir === OPPOSITE[dir] ? others.find((p) => p.name === came.name) : null;
    const i = here ? pick(here.rect, others.map((p) => p.rect), dir) : -1;
    const next = undo ?? (i >= 0 ? others[i] : null);
    if (next) {
      came = { name: here.name, dir };
      if (s !== board) reveal(next, s);
      show(next);
    } else if (s !== board && (dir === 'up' || dir === 'down')) { const el = [...s.querySelectorAll('*')].find(scrolls); if (el) el.scrollTop += (dir === 'down' ? 1 : -1) * innerHeight * 0.3; }
  }

  function press() {
    const s = scope();
    if (Date.now() - changed < 450 && s !== board) return; // OK twice by mistake does not tick the first thing of a list
    if (!ring.classList.contains('on')) { if (s !== board && !places().length) back(); else follow(); return; }
    const p = at && (places().find((q) => q.el === at.el) ?? places().find((q) => q.name === at.name));
    if (!p) { follow(); return; }
    if (p.el.tagName === 'INPUT') { p.el.focus({ preventScroll: true }); return; } // the TV's own keyboard
    ring.classList.remove('hit'); void ring.offsetWidth; ring.classList.add('hit');
    if (s === board) home = p;
    p.el.click();
    setTimeout(follow, 30);
  }

  /** True if the key was for us. */
  function key(code) {
    const typing = document.activeElement?.tagName === 'INPUT' ? document.activeElement : null;
    if (code === KEY.imeDone || code === KEY.imeCancel) { typing?.blur(); return true; }
    if (typing && (code === KEY.left || code === KEY.right || code === KEY.ok)) return false; // writing
    if (!DIR[code] && code !== KEY.ok && code !== KEY.back && code !== KEY.esc) return false;
    typing?.blur();
    seen = Date.now(); start();
    if (scope() !== board) touched();
    if (DIR[code]) move(DIR[code]);
    else if (code === KEY.ok) press();
    else if (!back()) { if (ring.classList.contains('on')) stop(); exit(); } else setTimeout(follow, 30);
    return true;
  }

  addEventListener('keydown', (e) => { if (key(e.keyCode)) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('resize', () => { if (timer) follow(); });
  return { key };
}
