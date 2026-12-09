// "Apuntar" by voice (Vistazo, test): what was said → what to keep, with plain rules, no paid service.
//   "recuérdame sacar la basura esta noche a las nueve" → a calendar reminder today at 21:00, "Sacar la basura"
//   "compra leche, pan y huevos" / "añade leche a la compra" → three (or one) items in Compra
//   "llamar al fontanero" / "recuérdame llamar al fontanero" (no time) → a note in Pared
// Pure: understand() gets the words and the time now. save()/undo() talk to the Google script.

const H = 3600000, MIN = 60000;
const WORDS = {
  un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12,
  trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20,
  veinticinco: 25, treinta: 30, cuarenta: 40, cuarentaicinco: 45, cincuenta: 50,
};
const NUMW = Object.keys(WORDS).sort((a, b) => b.length - a.length).join('|');
const NUM = `(\\d{1,2}|${NUMW})`;
const num = (s) => (s == null ? null : /^\d+$/.test(s) ? Number(s) : WORDS[s] ?? null);
const DAYS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lower case, no accents, same length as the input (so spans found here can be cut from the original). */
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// the words that say "remind me" and "write this down"; they are cut from what is kept
const REMIND = /\b(?:(?:ponme|pon|pone|crea(?:me)?|hazme|haz|programa(?:me)?|anade|anademe|mete(?:me)?)\s+(?:un|una)\s+(?:recordatorio|aviso|alarma)(?:\s+(?:para|de|que))?|(?:un|una)\s+(?:recordatorio|aviso|alarma)\s+(?:para|de|que)|recuerdame|recordarme|recuerda(?:me)?|avisame|avisa(?:me)?|acuerdate(?: de)?|no (?:me )?(?:dejes|olvides)(?: de)?|que no se me olvide|tengo que acordarme de)\b/g;
const GENERIC = /\b(?:apuntame|apunta(?:r)?|anademe|anade(?:lo|la|los|las)?|anadir|anota(?:r)?|ponme|pon(?:lo|la|los|las)?|poner|mete(?:lo|la|los|las)?|meter|incluye)\b/g;
// shopping: "la (lista de la) compra", "la lista", "el súper" anywhere; or it starts with "compra", "hay que comprar",
// "falta", "se ha acabado", "no queda", "necesito" (then not a verb: "necesito llamar…" is not shopping)
const SHOP_ANY = /\b(?:(?:a|en|para|de)\s+)?(?:la\s+)?lista\s+de\s+(?:la\s+)?compras?\b|\b(?:a|en|para|de)\s+(?:la\s+)?compras?\b|\b(?:a|en|para)\s+(?:la\s+)?lista\b|\b(?:(?:para|en)\s+)?(?:el\s+)?super(?:mercado)?\b/g;
const SHOP_START = /^[^a-z0-9]*((?:compras?|comprar|(?:hay|tengo|tenemos) que comprar|necesito|necesitamos|nos faltan?|faltan?|se (?:ha|han) acabado|se acabo|se acabaron|no (?:queda|quedan|hay|tenemos)))\b/;
const WALL = /\b(?:en|a|para)\s+la\s+pared\b|^\W*(?:una\s+)?nota\b:?/g;
const NOUNS_IN_AR = new Set(['azucar', 'nectar', 'collar', 'hogar', 'lugar', 'mar', 'bar', 'alfiler', 'taller', 'alquiler', 'yogur', 'licor', 'jaguar']);
/** "llamar", "revisarlo": a verb, so a thing to do and not a thing to buy. */
const isVerb = (w) => /^[a-z]+(?:ar|er|ir)(?:me|te|se|le|la|lo|les|los|las|nos)?$/.test(w) && !NOUNS_IN_AR.has(w);
/** Every part ("ajo", "papel de cocina") short and none starting with a verb: things to buy. */
const looksLikeThings = (s) => {
  const parts = plain(s).split(/\s*,\s*|\s+(?:y|e)\s+/).map((x) => x.trim()).filter(Boolean);
  return parts.length > 0 && parts.every((x) => { const w = x.split(/\s+/); return w.length <= 4 && !isVerb(w[0]); });
};

/**
 * What to keep from a sentence: { kind: 'recordatorio' | 'compra' | 'pared', title, items, when, said }.
 * `when` (a Date) only for a reminder.
 */
export function understand(said, now) {
  const text = String(said ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  const n = plain(text);
  const cuts = []; // [start, end] in the text: the words that are not the thing itself
  const cut = (re) => {
    const out = [];
    for (const m of n.matchAll(re)) { cuts.push([m.index, m.index + m[0].length]); out.push(m); }
    return out;
  };

  // when: the day, the part of the day, the hour, or "in 20 minutes"
  let day = null, part = null, hour = null, minute = 0, inMs = null, dayGiven = false;
  const rel = cut(new RegExp(`\\b(?:en|dentro de)\\s+(?:${NUM}|media)\\s*(minutos?|min|horas?)(\\s+y\\s+media)?\\b`, 'g'))[0];
  if (rel) {
    const amount = rel[1] ? num(rel[1]) ?? 1 : 0.5; // no number: "media hora"
    const unit = /^h/.test(rel[2]) ? H : MIN;
    inMs = (amount + (rel[3] ? 0.5 : 0)) * unit;
  }
  if (cut(/\bpasado manana\b/g).length) { day = 2; dayGiven = true; }
  else if (cut(/(?<!\b(?:la|esta) )\bmanana\b/g).length) { day = 1; dayGiven = true; } // not "por la mañana", "esta mañana"
  if (cut(/\bhoy\b/g).length) { day = 0; dayGiven = true; }
  const wd = cut(new RegExp(`\\b(?:(?:el|este|el proximo|el siguiente|el que viene)\\s+)?(${DAYS.join('|')})(?:\\s+que viene)?\\b`, 'g'))[0];
  if (wd) { const d = DAYS.indexOf(wd[1]); day = (d - now.getDay() + 7) % 7 || 7; dayGiven = true; }
  const date = cut(new RegExp(`\\b(?:el\\s+(?:dia\\s+)?|dia\\s+)(\\d{1,2})(?:\\s+de\\s+(${MONTHS.join('|')}))?\\b|\\b(\\d{1,2})\\s+de\\s+(${MONTHS.join('|')})\\b`, 'g'))[0];
  if (date) {
    const dd = Number(date[1] ?? date[3]), mm = date[2] ?? date[4];
    const target = new Date(now.getFullYear(), mm ? MONTHS.indexOf(mm) : now.getMonth(), dd);
    if (!mm && target < new Date(now.getFullYear(), now.getMonth(), now.getDate())) target.setMonth(target.getMonth() + 1);
    if (mm && target < new Date(now.getFullYear(), now.getMonth(), now.getDate())) target.setFullYear(target.getFullYear() + 1);
    day = Math.round((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / (24 * H)); dayGiven = true;
  }
  const pm = cut(/\b(?:(?:por|de|a) la (manana|tarde|noche|madrugada)|(esta) (manana|tarde|noche)|(?:al|a|a la hora de)l? ?(medio ?dia))\b/g)[0];
  if (pm) {
    part = pm[1] ?? pm[3] ?? 'mediodia';
    if (part === 'medio dia' || part === 'mediodia' || pm[4]) part = 'mediodia';
    if (pm[2] === 'esta' && day == null) { day = 0; dayGiven = true; }
  }
  const at = cut(new RegExp(`\\b(?:a|sobre|hacia|para|antes de)\\s+las?\\s+${NUM}(?:[:.h](\\d{2}))?(?:\\s+y\\s+(cuarto|media|${NUM.slice(1, -1)})|\\s+menos\\s+(cuarto|${NUM.slice(1, -1)}))?(?:\\s*(?:h|horas|en punto))?\\b`, 'g'))[0];
  if (at) {
    hour = num(at[1]);
    minute = at[2] ? Number(at[2]) : at[3] === 'cuarto' ? 15 : at[3] === 'media' ? 30 : at[3] ? num(at[3]) ?? 0 : 0;
    if (at[4]) { hour -= 1; minute = 60 - (at[4] === 'cuarto' ? 15 : num(at[4]) ?? 0); }
  }

  let when = null;
  if (inMs != null) when = new Date(now.getTime() + inMs);
  else if (hour != null || part || dayGiven) {
    const base = new Date(now); base.setHours(0, 0, 0, 0); base.setDate(base.getDate() + (day ?? 0));
    let h = hour;
    if (h == null) h = { manana: 9, madrugada: 7, mediodia: 14, tarde: 17, noche: 21 }[part] ?? 9;
    else if ((part === 'tarde' || part === 'noche') && h < 12) h += 12;
    else if (part === 'mediodia' && h < 6) h += 12;
    else if (!part && h >= 1 && h <= 6) h += 12; // "a las 5": the afternoon, at home
    when = new Date(base); when.setHours(h % 24, minute, 0, 0);
    const late = now.getHours() >= 20 || now.getHours() < 6;
    if (!part && hour === 12 && day == null && late) {
      // "a las doce y media" said at night: half past midnight, not lunchtime
      const night = new Date(now); night.setHours(0, minute, 0, 0);
      if (night <= now) night.setDate(night.getDate() + 1);
      when = night;
    } else if (!part && hour != null && hour < 12 && h === hour && day == null && when <= now) {
      // "a las 9" said at 19:30: tonight; said at 22:00: tomorrow morning
      const later = new Date(when); later.setHours(h + 12);
      if (later > now) when = later; else when.setDate(when.getDate() + 1);
    } else if (day == null && when <= now) when.setDate(when.getDate() + 1);
  }

  // what kind of thing, and the words that are left
  cut(REMIND);
  const generic = cut(GENERIC).length > 0;
  const wall = cut(WALL).length > 0;
  let shop = false;
  if (!when && !wall) {
    const kept = plain(keep()); // same length as the text: what has been cut is blank
    const start = SHOP_START.exec(kept);
    const span = start ? [start[0].length - start[1].length, start[0].length] : null;
    if (new RegExp(SHOP_ANY.source).test(kept)) shop = true; // "a la lista de la compra", "para el súper"
    else if (start && !start[1].startsWith('necesit')) shop = true; // "compra …", "se ha acabado …"
    else if (start) shop = looksLikeThings(kept.slice(span[1])); // "necesito ajo", not "necesito llamar…"
    else if (generic) shop = looksLikeThings(tidy(keep())); // "añade ajo", "apunta leche y huevos"
    if (shop) {
      cut(SHOP_ANY);
      if (span) cuts.push(span);
    }
  }
  const left = tidy(keep());
  if (shop) {
    const items = left.split(/\s*,\s*|\s+(?:y|e)\s+/i).map((s) => cap(tidy(s.replace(/^(?:de|del|unas?|unos?)\s+/i, '')))).filter(Boolean);
    return { kind: 'compra', title: items.join(', '), items, when: null, said: text };
  }
  if (when && !wall) return { kind: 'recordatorio', title: cap(left) || 'Recordatorio', items: [], when, said: text };
  return { kind: 'pared', title: cap(left), items: [], when: null, said: text };

  function keep() {
    const gone = new Array(text.length).fill(false);
    for (const [a, b] of cuts) for (let i = a; i < b; i++) gone[i] = true;
    return [...text].map((c, i) => (gone[i] ? ' ' : c)).join('');
  }
}

/** Spaces, stray commas and the little words left at the ends when the date and the "remind me" are gone. */
function tidy(s) {
  let t = s.replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
  for (let i = 0; i < 4; i++) {
    t = t.replace(/^(?:[,.;:¡!¿?]\s*|(?:que|de|para|a|y|tengo que|hay que|tienes que|tenemos que)\s+(?=\S))/i, '').trim();
    t = t.replace(/(?:\s*[,.;:!?]|\s+(?:a|de|el|la|para|y|que|por|sobre|hacia))$/i, '').trim();
  }
  return t;
}
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const WEEKDAY = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
/** "Hoy 21:00", "Mañana 09:00", "El viernes 17:00", "El 15 de enero 10:00" */
export function whenText(when, now) {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  const d1 = new Date(when); d1.setHours(0, 0, 0, 0);
  const days = Math.round((d1 - d0) / (24 * H));
  const hm = `${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
  const word = days === 0 ? 'Hoy' : days === 1 ? 'Mañana' : days === 2 ? 'Pasado mañana' : days < 7 ? `El ${WEEKDAY[when.getDay()]}`
    : `El ${when.getDate()} de ${MONTHS[when.getMonth()]}`;
  return `${word} ${hm}`;
}

/* ---------- the Google script ---------- */

async function call(scriptUrl, query) {
  const res = await fetch(`${scriptUrl}?${query}`, { cache: 'no-store' });
  return res.json();
}

/** Keep it: { ok, undo } (undo: what to take away again, or null when the script cannot say). */
export async function save(scriptUrl, it) {
  const q = (o) => Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  if (it.kind === 'recordatorio') {
    const j = await call(scriptUrl, q({ recuerda: it.title, inicio: it.when.toISOString() }));
    return { ok: j?.ok === true, undo: j?.id ? { kind: 'evento', ids: [j.id] } : null, old: j?.ok !== true && Array.isArray(j?.eventos) };
  }
  const list = it.kind === 'compra' ? 'compra' : 'pared';
  const j = await call(scriptUrl, q({ apunta: list, texto: it.kind === 'compra' ? it.items.join(', ') : it.title }));
  return { ok: j?.ok === true, undo: Array.isArray(j?.ids) && j.ids.length ? { kind: list, ids: j.ids } : null };
}

/** Take it away again; true when the script confirms each one. */
export async function undo(scriptUrl, u) {
  const all = await Promise.all(u.ids.map((id) => call(scriptUrl, `deshaz=${u.kind}&id=${encodeURIComponent(id)}`).catch(() => null)));
  return all.every((j) => j?.ok === true);
}
