// "Compra" and "Pared": two Google Tasks lists, read and ticked off through the Google script.
// Items are added from the phone (Google Tasks app or the Siri shortcuts, see docs/siri.md).

export const LISTS = { compra: 'Compra', pared: 'Pared' };

export const DEMO = {
  compra: [
    { id: 'd1', title: 'Leche' }, { id: 'd2', title: 'Pan' }, { id: 'd3', title: 'Huevos' },
    { id: 'd4', title: 'Tomates' }, { id: 'd5', title: 'Café' }, { id: 'd6', title: 'Papel de cocina' },
  ],
  pared: [{ id: 'd7', title: 'Llamar al fontanero' }, { id: 'd8', title: 'Devolver el paquete de Correos' }],
};

/** Lists from the script's JSON, or null when the script does not know about lists yet. */
export function parseTasks(json) {
  if (!json || typeof json.listas !== 'object' || json.listas === null) return null;
  const out = {};
  for (const key of Object.keys(LISTS)) {
    const items = Array.isArray(json.listas[key]) ? json.listas[key] : [];
    out[key] = items
      .map((t) => ({ id: String(t.id ?? ''), title: String(t.titulo ?? '').trim() }))
      .filter((t) => t.id && t.title);
  }
  return out;
}

/** The first `max` items and how many more there are. */
export function visibleItems(items, max) {
  const n = Math.max(0, max);
  return { shown: items.slice(0, n), more: Math.max(0, items.length - n) };
}

export async function fetchTasks(scriptUrl) {
  const res = await fetch(`${scriptUrl}?tareas=1`, { cache: 'no-store' });
  return res.json();
}

/** Tick an item off; true when the script confirms. */
export async function completeTask(scriptUrl, list, id) {
  const res = await fetch(`${scriptUrl}?hecho=${encodeURIComponent(id)}&lista=${encodeURIComponent(list)}`, { cache: 'no-store' });
  const j = await res.json();
  return j?.ok === true;
}
