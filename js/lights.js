// The house: lights, plugs and TVs, switched with one touch. The wall never talks to Home Assistant itself: Alex's Google
// script does (?luces=1 lists them, ?luz=<id>&pon=on|off switches one), so its address and key stay there. Whatever is added
// to Home Assistant shows up here by itself. While the script has no Home Assistant yet, there is simply no such card.

export const LIGHTS_EVERY = 20000; // switched somewhere else, right on the wall within 20 seconds
const EVERY_DARK = 5 * 60000, EVERY_NONE = 5 * 60000; // nobody is looking / not connected yet
const HOLD = { tv: 60000, light: 8000, plug: 8000 }; // after a touch the wall believes itself this long: Home Assistant may still say the old thing, and a TV takes its time
const KIND = { luz: 'light', tele: 'tv', enchufe: 'plug' };

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** "Luz mesita habitación" in "Habitación" → "Mesita", as long as no other one is left with the same name. */
export function shortNames(list) {
  const short = list.map((l) => {
    let n = l.name;
    if (l.room) n = n.replace(new RegExp(`(^|\\s)(de(l| la)?\\s+)?${esc(l.room)}(?=\\s|$)`, 'i'), ' ').trim();
    if (l.room && /^luz\s+\d+$/i.test(n)) return cap(n.replace(/^luz/i, l.room)); // "luz 1" in the bedroom: "Dormitorio 1"
    n = n.replace(/^(luz|luces)\s+(de\s+(la|los|las)\s+|del\s+|de\s+)?(?=\S{3})/i, '').trim();
    return !n || /^(luz|luces|light)$/i.test(n) ? cap(l.room ?? l.name) : cap(n); // "Luz cocina" in the kitchen: "Cocina"
  });
  return list.map((l, i) => ({ ...l, name: short.filter((x) => x.toLowerCase() === short[i].toLowerCase()).length > 1 ? cap(l.name) : short[i] }));
}

/** The script's answer → [{ id, name, room, kind: 'light'|'tv'|'plug', on, ok }], or null when it does not know about them. */
export function parseLights(json) {
  if (!Array.isArray(json?.luces)) return null;
  return shortNames(json.luces.filter((l) => l && l.id).map((l) => ({ id: String(l.id), name: String(l.nombre || l.id).trim(), room: l.sala || null, kind: KIND[l.tipo] ?? 'light', on: !!l.on, ok: l.ok !== false })));
}

export function createLights({ scriptUrl, isDark = () => false, changed = () => {}, fetchJson = async (u) => (await fetch(u, { cache: 'no-store' })).json(), clock = () => Date.now() }) {
  const s = { list: null, off: false, at: 0, busy: false, held: new Map() };
  const mine = () => { for (const [id, h] of s.held) if (h.until < clock()) s.held.delete(id); return s.list.map((l) => (s.held.has(l.id) ? { ...l, on: s.held.get(l.id).on } : l)); };

  async function refresh() {
    if (!scriptUrl() || s.busy) return;
    s.busy = true; s.at = clock();
    try {
      const list = parseLights(await fetchJson(`${scriptUrl()}?luces=1`));
      if (list) { s.list = list; s.off = false; } else if (s.list) s.off = true; // it knew them and now Home Assistant does not answer
    } catch { if (s.list) s.off = true; } finally { s.busy = false; }
    changed();
  }

  /** Switch one, or off: every light ("todas"), or every light and the TV ("casa"). It shows at once and goes back if the house says no. */
  async function tap(id) {
    if (!s.list || s.off) return;
    const now = mine(), many = id === 'todas' || id === 'casa', one = now.find((l) => l.id === id);
    if (!many && (!one || !one.ok)) return;
    const them = many ? now.filter((l) => l.on && (l.kind === 'light' || (id === 'casa' && l.kind === 'tv'))) : [one], on = many ? false : !one.on, ids = them.map((l) => l.id);
    for (const l of them) s.held.set(l.id, { on, until: clock() + HOLD[l.kind] });
    changed();
    let ok = false;
    try { ok = (await fetchJson(`${scriptUrl()}?luz=${encodeURIComponent(id)}&pon=${on ? 'on' : 'off'}`))?.ok === true; } catch { ok = false; }
    if (ok) s.list = s.list.map((l) => (ids.includes(l.id) ? { ...l, on } : l));
    else for (const i of ids) s.held.delete(i);
    changed();
  }

  function tick() {
    const every = !s.list ? EVERY_NONE : isDark() || (typeof document !== 'undefined' && document.hidden) ? EVERY_DARK : LIGHTS_EVERY;
    if (clock() - s.at >= every) refresh();
  }
  return { refresh, tap, tick, data: () => (s.list && s.list.length ? { list: mine(), off: s.off } : null) };
}
