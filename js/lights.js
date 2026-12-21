// The house lights, switched with one touch. The wall never talks to Home Assistant itself: Alex's Google script does
// (?luces=1 lists them, ?luz=<id>&pon=on|off switches one, id "todas" all of them), so its address and key stay there.
// While the script does not know about lights, or has no Home Assistant yet, there is simply no lights card.

export const LIGHTS_EVERY = 20000; // switched somewhere else, right on the wall within 20 seconds
const EVERY_DARK = 5 * 60000, EVERY_NONE = 30 * 60000; // nobody is looking / not connected yet
const HOLD = 8000; // after a touch the wall believes itself this long: Home Assistant may still say the old thing
export const MAX = 5; // and a sixth key that changes ("Me voy", "Buenas noches", "Apagar todo")

/** The script's answer → [{ id, name, on, ok }], or null when it does not know about lights. */
export function parseLights(json) {
  if (!Array.isArray(json?.luces)) return null;
  return json.luces.filter((l) => l && l.id).slice(0, MAX).map((l) => ({ id: String(l.id), name: String(l.nombre || l.id).trim(), on: !!l.on, ok: l.ok !== false }));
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

  /** Switch one light, or all of them off with id "all". It shows at once and goes back if the house says no. */
  async function tap(id) {
    if (!s.list || s.off) return;
    const now = mine(), ids = id === 'all' ? now.filter((l) => l.on).map((l) => l.id) : [id], one = now.find((l) => l.id === id);
    if (id !== 'all' && (!one || !one.ok)) return;
    const on = id === 'all' ? false : !one.on;
    for (const i of ids) s.held.set(i, { on, until: clock() + HOLD });
    changed();
    let ok = false;
    try { ok = (await fetchJson(`${scriptUrl()}?luz=${encodeURIComponent(id === 'all' ? 'todas' : id)}&pon=${on ? 'on' : 'off'}`))?.ok === true; } catch { ok = false; }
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
