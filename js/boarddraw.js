// How each card of Vistazo is drawn: every function returns the HTML of one card. What a tap opens is in data-open.
import { icon } from './icons.js';
import { ti as tabler } from './tabler.js';
import { boatLayers } from './cards.js';
import { feastArt } from './feasts.js';

const S = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const BULB = '<path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"/><path d="M9.7 17l4.6 0"/>';
const MORE = {
  walk: S('<path d="M12 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 21l3 -4"/><path d="M16 21l-2 -4l-3 -3l1 -6"/><path d="M6 12l2 -3l4 -1l3 3l3 1"/>'),
  on: S(`<path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"/>${BULB}`), off: S(BULB),
  tv: S('<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M16 3l-4 4l-4 -4"/>'),
  plug: S('<path d="M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054z"/><path d="M4 20l3.5 -3.5"/><path d="M15 4l-3.5 3.5"/><path d="M20 9l-3.5 3.5"/>'),
  dots: S('<path d="M5 12v.01"/><path d="M12 12v.01"/><path d="M19 12v.01"/>'),
  power: S('<path d="M7 6a7.75 7.75 0 1 0 10 0"/><path d="M12 4l0 8"/>'),
  moon: S('<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454"/>'),
  'door-exit': S('<path d="M13 12v.01"/><path d="M3 21h18"/><path d="M5 21v-16a2 2 0 0 1 2 -2h7.5m2.5 10.5v7.5"/><path d="M14 7h7m-3 -3l3 3l-3 3"/>'),
  mail: S('<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"/><path d="M3 7l9 6l9 -6"/>'),
  mobile: S('<path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14z"/><path d="M11 4h2"/><path d="M12 17v.01"/>'),
  home: S('<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/>'),
  next: S('<path fill="currentColor" d="M4 5v14l11 -7z"/><path d="M19 5v14"/>'),
  play: S('<path fill="currentColor" d="M7 4.5v15l12 -7.5z"/>'),
  pause: S('<path fill="currentColor" d="M7 5h3v14h-3z"/><path fill="currentColor" d="M14 5h3v14h-3z"/>'),
};
export const ti = (n) => MORE[n] ?? tabler(n);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (hex, to, k) => `rgb(${rgb(hex).map((c, i) => Math.round(c + (to[i] - c) * k)).join(',')})`;
const WHITE = [255, 255, 255], CARD = [22, 27, 44];
const euro = (v) => v.toFixed(2).replace('.', ',');
const comma = (v) => String(v).replace('.', ',');
let ctx = null;
const widthOf = (text, font) => { ctx = ctx ?? document.createElement('canvas').getContext('2d'); ctx.font = `${font} Archivo, system-ui, sans-serif`; return ctx.measureText(text).width; };

/* ---------- the clock and the date ---------- */

export function clock(m) {
  const pill = (p) => `<span class="pill${p.xmas ? ' v5-xmas' : ''}"${p.xmas ? ` role="button" title="${esc(p.text)}"` : ''}${p.ref != null ? ` data-open="event" data-ref="${p.ref}"` : ''}${p.short ? ` data-short="${esc(p.short)}"` : ''}><span class="pi" style="color:${mix(p.color, WHITE, 0.35)}">${ti(p.icon)}</span><span class="pt">${esc(p.text)}</span></span>`;
  const song = m.mini ? `<span class="pill" data-open="music"><span class="pi" style="color:#ffc38a">${ti('music')}</span><span class="pt">${esc(m.music.title)}</span></span>` : '';
  return `<b class="w-time">${m.clock}</b><p class="w-date"><span class="day">${m.date}</span>${song}${m.pills.map(pill).join('')}</p>`;
}

/* ---------- the weather and the sea ---------- */

const tone = (k) => (k === 'rain' || k === 'storm' ? ' wet' : k === 'sun' || k === 'partly' ? '' : ' dull');
const segIcon = (k) => icon(k);
function segs(list, short) {
  const end = (i) => list[i + 1]?.from;
  if (short && list.length > 2) return `<div class="segs"><p class="bar">${list.map((s) => `<i class="k-${s.k}" style="flex:${s.n}"></i>`).join('')}</p><p class="keys">${list.map((s, i) => `<span class="k-${s.k}">${segIcon(s.k)}${i === 0 ? `hasta ${end(0)} h` : end(i) ? `${s.from}–${end(i)} h` : `desde ${s.from} h`}</span>`).join('')}</p></div>`;
  return `<div class="segs"><p class="bar">${list.map((s) => `<i class="k-${s.k}" style="flex:${s.n}"></i>`).join('')}</p><p class="keys">${list.map((s, i) => `<span class="k-${s.k}">${segIcon(s.k)}${i === 0 ? `hasta las ${end(0)}` : end(i) ? `${s.from} a ${end(i)} h` : `desde las ${s.from}`}</span>`).join('')}</p></div>`;
}
export function wx(m, g) {
  const v = m.weather;
  if (v.empty) return `<div class="w-now"><p class="rest"><b>${v.empty}</b></p></div>`;
  const first = `<b>${esc(v.text)}</b>${v.soon ? `<em class="wet">, ${v.soon}</em>` : v.feels != null ? `, sensación ${v.feels}°` : ''}`;
  const now = `<div class="w-now" data-open="hours"><div class="now-main${tone(v.kind)}">${icon(v.kind)}<b class="w-temp">${v.temp}°</b></div><p class="rest">${first}${v.segs || !v.rest ? '' : `<br><span${v.wet ? ' class="wet"' : ''}>${v.rest}</span>`}</p>${v.segs ? segs(v.segs, g.name !== 'tv') : ''}${v.air ? `<p class="rest air">${esc(v.air)}</p>` : ''}</div>`;
  const warn = m.warn ? `<div class="strip ${m.warn.level}">${ti(m.warn.icon)}<p><b>Aviso ${m.warn.level} por ${esc(m.warn.what)}</b><span>${m.warn.when}</span></p></div>` : '';
  const days = v.days.length ? `<div class="w-days" data-open="week" style="grid-template-columns:repeat(${v.days.length}, 1fr)">${v.days.map((d) => `<div class="k-${d.k}"><p class="n">${d.name}</p>${icon(d.k)}<p class="t">${d.max}°<span>${d.min}°</span></p></div>`).join('')}</div>` : '';
  return `${now}${warn}${days}${m.sea ? `<div class="seabox${m.sea.out ? ' out' : ''}" data-open="sea" data-sea></div>` : ''}`;
}
/** The boat takes whatever height is left in the column; in a tall box it goes above the words. */
export function seaBox(m, g, w, h, xmas) {
  const s = m.sea, tall = h > w * 0.72, room = tall ? h - g.seaText - 26 : Math.min(h - 24, 236);
  const aw = tall ? Math.min(room * 1.58, w * 0.72) : Math.min(room * 1.56, w * (s.out ? 0.42 : 0.455));
  const bw = Math.round(tall ? w : aw), art = aw > 70 ? `<div class="boat ${s.level}" style="width:${bw}px;height:${Math.round(aw / 1.58)}px"><div class="hold" style="width:${Math.round(aw)}px;left:${Math.round((bw - aw) / 2)}px">${boatLayers(s.level, s.sky, { lights: xmas })}</div></div>` : '';
  const more = s.warn ? `<p class="best bad">Aviso ${s.warn.level}: ${s.warn.when.toLowerCase()}</p>` : s.best && h > 170 ? `<p class="best">${s.best}</p>` : '';
  return { tall, html: `${art}<div class="say${h < 126 ? ' low' : ''}"><p class="nh"><span class="tag">${s.when}</span></p><h3><i class="${s.level}"></i>${s.word}</h3><p class="nums"><span>${ti('wind')}${s.gust} kn ${s.dir}</span>${s.wave != null ? `<span>${ti('ripple')}${comma(s.wave)} m</span>` : ''}${s.out && s.water != null && h > 200 ? `<span>${ti('droplet')}agua ${s.water}°</span>` : ''}</p>${more}</div>` };
}

/* ---------- the top slot ---------- */

export function hero(m) {
  const x = m.hero;
  if (x.kind === 'warn') return `<div class="info w-row"><p class="go">${ti(x.warn.icon)}<b class="fit">Aviso ${x.warn.level} por ${esc(x.warn.what)}</b></p><div class="w-side"><p class="what">${x.warn.when}</p></div></div>`;
  if (x.kind === 'remind') return `<div class="info w-row" data-open="event" data-ref="${x.ref}"><p class="go">${ti(x.icon)}<b class="fit">${esc(x.title)}</b></p><div class="w-side"><p class="what">${x.time}</p><p class="how"><span>${x.when}</span></p></div></div>`;
  const go = x.wait > 0 ? `Sal en ${x.wait} min` : 'Sal ya', wet = x.wet ? `<span class="wet">${ti('umbrella')}coge paraguas</span>` : '';
  if (x.walk || !x.map) {
    return `<div class="info w-row" data-open="event" data-ref="${x.ref}"><p class="go">${ti(x.walk ? 'walk' : 'car')}<b>${go}</b></p><div class="w-side"><p class="what">${esc(x.title)} a las ${x.time}</p><p class="how"><span>${x.min} min ${x.walk ? 'andando' : 'en coche'}</span>${wet || (x.walk ? '' : `<span>llegas a las ${x.arrive}</span>`)}</p></div></div>`;
  }
  const jam = { fluido: ['ok', 'tráfico fluido'], denso: ['mid', 'tráfico denso'], atasco: ['bad', 'mucho tráfico'] }[x.traffic];
  return `<div class="info" data-open="event" data-ref="${x.ref}"><p class="go">${ti('car')}<b>${go}</b></p><p class="what">${esc(x.title)} a las ${x.time}${x.place ? ` <span>en ${esc(x.place)}</span>` : ''}</p>
    <p class="how"><span>${x.min} min en coche</span>${jam ? `<span class="${jam[0]}"><i></i>${jam[1]}</span>` : ''}<span>llegas a las ${x.arrive}</span>${wet}</p></div><div class="map" data-map></div>`;
}

/* ---------- the free top ---------- */

/** The sun's arc from sunrise to sunset: how far it has got, and the best hours to be out in green. */
function arc(x, w, h) {
  const R = Math.min((w - 90) / 2, h - 66), cx = w / 2, cy = h - 40, n = (v) => v.toFixed(1);
  const pt = (a) => { const r = Math.PI * (1 - a); return [cx + Math.cos(r) * R, cy - Math.sin(r) * R]; };
  const seg = (a, b) => { const [p, q] = [pt(a), pt(b)]; return `M${n(p[0])} ${n(p[1])}A${n(R)} ${n(R)} 0 0 1 ${n(q[0])} ${n(q[1])}`; };
  const sun = x.now != null ? pt(x.now) : null;
  const beams = sun ? Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a); return `M${n(sun[0] + c * 23)} ${n(sun[1] + s * 23)}L${n(sun[0] + c * 30)} ${n(sun[1] + s * 30)}`; }).join('') : '';
  return `<svg class="arc" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" aria-hidden="true"><path stroke="rgba(255,255,255,.22)" stroke-width="3" d="M${n(cx - R - 26)} ${cy}H${n(cx + R + 26)}"/>
    <path stroke="#e9bd62" stroke-width="8" d="${seg(0, 1)}"/>${x.now ? `<path stroke="#8d95a8" stroke-width="8" d="${seg(0, x.now)}"/>` : ''}${x.best ? `<path stroke="#4cbb5f" stroke-width="15" d="${seg(...x.best)}"/>` : ''}
    ${sun ? `<circle cx="${n(sun[0])}" cy="${n(sun[1])}" r="29" fill="#172139"/><circle cx="${n(sun[0])}" cy="${n(sun[1])}" r="15" fill="#ffc94a"/><path stroke="#ffc94a" stroke-width="4" d="${beams}"/>` : ''}
    <g fill="rgba(255,255,255,.78)" font-size="24" font-weight="600" text-anchor="middle"><text x="${n(cx - R)}" y="${h - 9}">${x.rise}</text><text x="${n(cx + R)}" y="${h - 9}">${x.set}</text></g></svg>`;
}
/** One thing about the day, big, with its drawing. The letters grow with the card; a long title takes two lines. */
export function slot(m, g, w, h) {
  const x = m.slot, tv = g.name === 'tv', padX = tv ? 44 : 34, a = Math.round(Math.min(h - 44, tv ? 270 : 240)), sun = x.kind === 'sun', aw = sun ? Math.round(Math.min(w * 0.4, (h - 100) * 2 + 90, tv ? 480 : 400)) : a;
  const room = w - 2 * padX - aw - 40, most = Math.min(tv ? 92 : 76, Math.round(h * 0.34)), size = (n) => `700 ${n}px`;
  let fs = most; while (fs > 40 && widthOf(x.title, size(fs)) > room * 0.97) fs -= 2;
  const small = Math.round(most * 0.66), two = fs < small; // better two lines than tiny letters
  const pic = sun ? arc(x, aw, Math.min(h - 40, Math.round((aw - 90) / 2) + 72)) : x.art ? feastArt(x.art) : `<span class="disc" style="border-color:${x.color};background:${mix(x.color, CARD, 0.62)}">${ti(x.icon)}</span>`;
  const open = x.open ? x.open : x.ref != null ? ` data-open="event" data-ref="${x.ref}"` : sun ? ' data-open="hours"' : m.calendar === 'ok' && !x.xmas ? ' data-open="agenda"' : '';
  return `<div class="tell${x.xmas ? ' v5-xmas' : ''}"${x.xmas ? ' role="button"' : ''}${open} style="padding:0 ${padX}px"><div class="pic" style="width:${aw}px;${sun ? '' : `height:${a}px`}">${pic}</div><div class="txt"><p class="ti2${two ? ' two' : ''}" style="font-size:${two ? small : fs}px">${esc(x.title)}</p>
    <p class="more2">${x.tag ? `<b>${x.tag}</b>` : ''}${x.sub.map((s) => `<span>${esc(s)}</span>`).join('')}</p></div></div>`;
}

/* ---------- what to do today: the workout and up to three tasks ---------- */

const disc = (icon, color, d) => `<span class="disc" style="width:${d}px;height:${d}px;border-color:${color};color:${color}">${ti(icon)}</span>`;
/** A tap opens the projects' panel at that project (or the whole of it). Not on the TV: it has no way to sign in there. */
const go = (p, tv, room) => (p.panel && !tv ? ` data-open="panel"${room ? ` data-room="${room}"` : ''}` : '');
/** The biggest letter, from `most` down to `least`, at which the text fits. */
const fitted = (text, room, most, least) => { let s = most; while (s > least && widthOf(text, `700 ${s}px`) > room * 0.97) s -= 2; return s; };
export function plan(m, g, w, h) {
  const { work, tasks } = m.slot, tv = g.name === 'tv', wide = !tasks.length;
  if (wide) return slot({ ...m, calendar: 'off', slot: { ...work, sub: work.sub ? [work.sub] : [], open: go(m.slot, tv, work.room) } }, g, w, h);
  const lw = work ? Math.round(w * 0.36) : 0, tall = h >= 290, padX = tv ? 40 : 30, big = tv ? 50 : 42;
  const d = tall ? Math.round(Math.min(h - (tv ? 178 : 156), tv ? 190 : 170)) : tv ? 104 : 88, room = tall ? lw - 40 : lw - padX - d - 38;
  const side = work ? `<div class="work${tall ? '' : ' flat'}"${go(m.slot, tv, work.room)} style="width:${lw}px;padding:0 ${tall ? 20 : 0}px 0 ${tall ? 20 : padX}px">${disc(work.icon, work.color, d)}<div><b style="font-size:${fitted(work.title, room, big, 28)}px">${esc(work.title)}</b>${work.sub ? `<span${work.done ? ' class="ok"' : ''}>${work.sub}</span>` : ''}</div></div>` : '';
  const row = tv ? 88 : 76, n = Math.max(1, Math.min(tasks.length, Math.floor((h - 32) / row)));
  const each = Math.round(Math.min((h - 32) / n, row * 1.35)), two = each >= (tv ? 116 : 100); // a long one takes two lines if there is room
  return `<div class="plan">${side}<ul class="todo${work ? ' by' : ''}${two ? ' two' : ''}" style="padding:0 ${padX}px">${tasks.slice(0, n).map((x) => `<li${go(m.slot, tv, x.room)} style="height:${each}px">${disc(x.icon, mix(x.color, WHITE, 0.4), tv ? 64 : 56)}<div><b>${esc(x.title)}</b>${x.project ? `<span>${esc(x.project)}</span>` : ''}</div>${x.due ? '<em>Hoy</em>' : ''}</li>`).join('')}</ul></div>`;
}
/** The same in one line, for a day that already has hours to tell. */
export function strip(m, g, w) {
  const { work, tasks } = m.strip, x = tasks[0], d = 50, tv = g.name === 'tv', pad = tv ? 52 : 40;
  // what the task has to do comes first: if it does not fit, its project goes, and then what the workout is made of
  const big = (s) => widthOf(s, `650 ${tv ? 29 : 27}px`), small = (s) => (s ? widthOf(s, `600 ${tv ? 26 : 24}px`) + 16 : 0);
  let sub = work?.sub, project = x?.project;
  const over = () => (work ? pad + d + 14 + big(work.title) + small(sub) : 0) + pad + d + 14 + big(x.title) + small(project) + (x.due ? 90 : 0) + (tasks.length > 1 ? small('y 2 más') + 18 : 0) > w;
  if (x && over()) project = null;
  if (x && work && !work.done && over()) sub = null;
  return `<div class="strip1">${work ? `<div class="w${x ? '' : ' alone'}"${go(m.strip, tv, work.room)}>${disc(work.icon, work.color, d)}<b>${esc(work.title)}</b>${sub ? `<span${work.done ? ' class="ok"' : ''}>${sub}</span>` : ''}</div>` : ''}${x ? `<div class="t${work ? ' by' : ''}"${go(m.strip, tv, x.room)}>${disc(x.icon, mix(x.color, WHITE, 0.4), d)}<b>${esc(x.title)}</b>${project ? `<span>${esc(project)}</span>` : ''}${x.due ? '<em>Hoy</em>' : ''}${tasks.length > 1 ? `<span class="n"${go(m.strip, tv)}>y ${tasks.length - 1} más</span>` : ''}</div>` : ''}</div>`;
}

/* ---------- the day, and next to it the price ---------- */

const LINK = /^(con|de|del|en|y|a|al|la|el|los|las|para|por)$/i;
/** The title in whole words, from the full one down to its first word, then nothing (the icon already says what it is). */
export function shorter(title) {
  const w = title.split(' '), out = [];
  for (let n = w.length; n > 0; n--) { const c = w.slice(0, n); while (c.length > 1 && LINK.test(c[c.length - 1])) c.pop(); const s = c.join(' '); if (out[out.length - 1] !== s) out.push(s); }
  return [...out, ''];
}
// where everything goes on the line, worked out once: the card is only as tall as its labels need
function dayPlan(m, g, w) {
  const L = m.line, big = !m.hero, r1 = big ? 42 : 34, r0 = big ? 32 : 28, cy = big ? 100 : 83, nameW = L.sub ? 142 : 88;
  const beside = m.powerAt === 'line', x0 = g.dayPad + nameW + 22, tw = w - (beside ? g.powerW + 1 : 0) - x0 - (beside ? 38 : 52);
  // two events too close for their circles share one
  const stops = [];
  for (const s of L.stops) {
    const last = stops[stops.length - 1];
    const x = s.past || L.now == null ? s.at * tw : Math.max(s.at * tw, L.now * tw + (s.next ? r1 : r0) + 12); // never on top of "now"
    if (last && !s.past && !last.past && x - last.x < (last.next ? r1 : r0) + r0 + 8) { last.refs.push(s.ref); continue; }
    stops.push({ ...s, x, refs: [s.ref] });
  }
  // labels: the full title if there is room; if two would touch, the longer one loses words until they do not
  const lab = stops.filter((s) => !s.past).map((s) => ({ s, x: s.x, opts: shorter(s.title), i: 0 }));
  const wide = (l) => Math.ceil(Math.max(widthOf(l.s.time, l.s.next ? '700 31px' : '700 27px'), widthOf(l.opts[l.i], l.s.next ? '600 27px' : '400 25px'))) + 6;
  for (const l of lab) while (l.i < l.opts.length - 2 && wide(l) > 300) l.i++;
  for (let again = true, n = 0; again && n < 80; n++) {
    again = false;
    for (let i = 0; i + 1 < lab.length; i++) {
      const a = lab[i], b = lab[i + 1];
      if ((wide(a) + wide(b)) / 2 + 14 <= b.x - a.x) continue;
      const c = [a, b].filter((l) => l.i < l.opts.length - 1).sort((p, q) => wide(q) - wide(p))[0];
      if (c) { c.i++; again = true; }
    }
  }
  for (const l of lab) { l.w = wide(l); const over = l.x + l.w / 2 - (tw + 26); l.cx = over > 0 ? l.x - over : Math.max(l.x, l.w / 2 - x0 + 40); }
  const ly = cy + r1 + 9;
  const h = ly + 35 + (lab.some((l) => l.opts[l.i]) ? 30 : 0) + (big && lab.some((l) => l.s.next && l.s.leave) ? 31 : 0) + (big ? 20 : 16);
  return { L, big, r1, r0, cy, x0, tw, stops, lab, ly, h: lab.length ? h : cy + 46 };
}
export const dayHeight = (m, g, w) => dayPlan(m, g, w).h;
export function day(m, g, w) {
  const { L, big, r1, r0, cy, x0, tw, stops, lab, ly } = dayPlan(m, g, w), px = (a) => Math.round(a * tw * 10) / 10;
  // marks above the line: kept inside it, and one that would touch another gives way
  let last = -Infinity;
  const marks = L.marks.slice().sort((a, b) => a.at - b.at).map((s) => {
    const mw = widthOf(s.text, '650 24px') + 34 + (s.dusk != null ? 58 : 0), x = Math.max(mw / 2 - x0 + 20, Math.min(tw + 30 - mw / 2, px(s.at)));
    if (x - mw / 2 < last + 12) return '';
    last = x + mw / 2;
    return `<span class="mark${s.fest ? ' fest' : ''}" style="left:${Math.round(x)}px">${ti(s.icon)}${esc(s.text)}${s.dusk != null ? [1, 2, 3, 4].map((n) => `<i class="${n <= s.dusk ? 'on' : ''}"></i>`).join('') : ''}</span>`;
  }).join('');
  const dots = stops.map((s) => {
    const r = s.past ? 8 : s.next ? r1 : r0, more = s.refs.length - 1;
    return `<i class="stop${s.past ? ' past' : ''}${s.next ? ' w-next' : ''}" data-open="event" data-ref="${s.refs.join(',')}" style="left:${Math.round(s.x) - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-color:${s.color};background:${s.past ? '#e8ecf4' : mix(s.color, CARD, 0.62)}">${s.past ? '' : `<span style="width:${Math.round(r * 1.02)}px;height:${Math.round(r * 1.02)}px">${ti(s.icon)}</span>`}${more && !s.past ? `<b class="more">+${more}</b>` : ''}</i>`;
  }).join('');
  const labels = lab.map((l) => `<p class="lab${l.s.next ? ' w-next' : ''}" style="left:${Math.round(l.cx)}px;top:${ly}px;width:${Math.ceil(l.w) + 2}px"><b>${l.s.time}</b>${l.opts[l.i] ? `<span>${esc(l.opts[l.i])}</span>` : ''}${big && l.s.next && l.s.leave ? `<em>${ti(l.s.walk ? 'walk' : 'car')}sal ${l.s.leave}</em>` : ''}</p>`).join('');
  return `<div class="w-hours" data-open="agenda"><p class="name" style="top:${cy - (L.sub ? 34 : 18)}px;left:${g.dayPad}px">${L.name}${L.sub ? `<small>${L.sub}</small>` : ''}</p>
    <div class="track" style="left:${x0}px;width:${tw}px"><i class="rail" style="top:${cy - 5}px"></i><i class="light" style="top:${cy - 5}px;left:${px(L.light[0])}px;width:${Math.max(0, px(L.light[1] - L.light[0]))}px"></i>${L.now != null ? `<i class="gone" style="top:${cy - 5}px;width:${px(L.now)}px"></i><i class="nowm" style="top:${cy - 23}px;left:${px(L.now)}px"></i>` : ''}${marks}${dots}${labels}</div></div>${m.powerAt === 'line' ? `<i class="sep"></i>${luz(m, g.powerW)}` : ''}`;
}
/** A tall card also says which hour is which. */
export function luz(m, w = 0, h = 0) {
  const p = m.power, top = Math.max(...p.bars.map((b) => b.v)), axis = h >= 236;
  const hours = axis ? `<p class="axis">${p.bars.map((b, i) => (b.cur ? '<span class="cur"><b>ahora</b></span>' : b.h % 6 === 0 && !p.bars.slice(Math.max(0, i - 2), i + 3).some((q) => q.cur) && i < p.bars.length - 1 ? `<span><b>${b.h} h</b></span>` : '<span></span>')).join('')}</p>` : '';
  return `<div class="luz" data-open="power"${w ? ` style="width:${w}px"` : ''}><p class="head">${ti('bolt')}<b>${euro(p.now)} €</b><span>el kWh, <em class="${p.level}">${p.level}</em></span></p><div class="pbars">${p.bars.map((b) => `<i class="${b.l}${b.past ? ' past' : ''}${b.cur ? ' cur' : ''}" style="height:${Math.max(14, Math.round((b.v / top) * 100))}%"></i>`).join('')}</div>${hours}<p class="note ${p.note.tone}">${p.note.text}</p></div>`;
}

/* ---------- agenda, lists, lights, music ---------- */

/** `rows`: how many events after today's to show. The look of this card is settled (docs of the project): only its size changes. */
export function agenda(m, rows) {
  const today = m.today.map((e, i) => `<div class="ev${i ? '' : ' first'}" data-open="event" data-ref="${e.ref}"><i class="c" style="background:${e.color}"></i><div><p class="tt">${esc(e.title)}</p><p class="tm">${e.from} – ${e.to}</p>${e.place ? `<p class="sub">${ti('map-pin')}<span>${esc(e.place)}</span></p>` : ''}</div><span class="when" style="background:rgba(${rgb(e.color).join(',')},.38);color:${mix(e.color, WHITE, 0.72)}">${e.when}</span></div>`).join('');
  let left = rows, out = '';
  for (const g of m.groups) {
    if (left <= 0) break;
    const list = g.list.slice(0, left);
    left -= list.length;
    out += `<p class="sub-h">${g.name}</p>${list.map((e, i) => `<div class="ev later${i ? '' : ' first'}" data-open="event" data-ref="${e.ref}"><i class="c" style="background:${e.color}"></i><div><p class="tt">${esc(e.title)}</p></div><span class="when">${e.from ?? 'todo el día'}</span></div>`).join('')}`;
  }
  return `<h4>${ti('calendar-event')}Agenda</h4>${today}${m.more ? `<p class="sub-h">y ${m.more} más hoy</p>` : ''}${out}`;
}
export const note = (text) => `<h4>${ti('calendar-event')}Agenda</h4><p class="msg">${text}</p>`;

export function lists(m, rows) {
  const col = (key, name, ic, list) => {
    if (!list.length) return '';
    const cut = list.length > rows ? rows - 1 : list.length;
    return `<div><h4>${ti(ic)}${name}<span>${list.length}</span></h4><ul data-list="${key}">${list.slice(0, cut).map((x) => `<li data-id="${esc(x.id)}"><i></i><span>${esc(x.title)}</span></li>`).join('')}${cut < list.length ? `<li class="more"><i></i><span>y ${list.length - cut} más</span></li>` : ''}</ul></div>`;
  };
  return col('compra', 'Compra', 'shopping-cart', m.lists.compra) + col('pared', 'Notas', 'notes', m.lists.notas);
}

/** How many round keys fit, in how many columns, and how big: as big as the height and the width leave. Null if not even small ones. */
export function keys(n, g, w, h, long) {
  const head = h >= g.lightsHead ? 82 : 20, least = 44;
  let best = null;
  for (let cols = n <= 4 ? n : 3; cols <= Math.min(n, 5); cols++) {
    const rows = Math.ceil(n / cols), cell = (w - 40) / cols, two = long && cols > 3; // narrow cells: a long name goes in two lines
    if (cell < 74) break;
    const c = Math.floor(Math.min(g.roundMax, cell - 18, (h - head) / rows - (two ? 48 : 31)));
    if (c >= least && (!best || c > best.c)) best = { cols, rows, c, two, tight: cols > 3 };
  }
  return best;
}
/** The height that so many keys want: the least, comfortable, the most. */
export function keysHeight(n, g) {
  const [a, b, c] = g.size.lights, rows = n <= 6 ? 2 : n <= 8 ? 2 : 3;
  return rows === 2 ? (n > 6 ? [a + 24, b + 10, c] : [a, b, c]) : [a + 60, b + 70, c + 60];
}
export const houseIcon = S('<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/>');
const ICON = { light: ['off', 'on'], tv: ['tv', 'tv'], plug: ['plug', 'plug'] };
export const switchKey = (l, cls = 'rd') => `<button type="button" class="${cls} is-${l.kind ?? 'light'}${l.on ? ' on' : ''}${l.ok === false ? ' gone' : ''}" data-light="${esc(l.id)}" aria-pressed="${!!l.on}"><i>${ti(ICON[l.kind ?? 'light'][l.on ? 1 : 0])}</i><span>${esc(l.name)}</span></button>`;

/** Round, in one card: what can be switched at home, and a last key that changes. What does not fit is behind "y N más". */
export function lights(m, g, w, h) {
  const x = m.lights, long = x.list.some((l) => l.name.length > 10);
  let n = x.list.length, k = keys(n + 1, g, w, h, long);
  while (!k && n > 2) { n--; k = keys(n + 2, g, w, h, long); } // one more place, for "y N más"
  k = k ?? { cols: 3, c: 40, two: false, tight: false };
  const rest = x.list.length - n, head = h >= g.lightsHead, lit = x.lit ? `${x.lit} ${x.name === 'Casa' ? (x.lit > 1 ? 'luces encendidas' : 'luz encendida') : x.lit > 1 ? 'encendidas' : 'encendida'}` : x.name === 'Casa' ? 'luces apagadas' : 'apagadas';
  return `<div class="all" data-open="home">${head ? `<h4>${x.name}<span>${x.off ? 'sin conexión' : lit}</span></h4>` : ''}<div class="rounds${x.off ? ' off' : ''}${k.tight ? ' tight' : ''}${k.two ? ' two' : ''}" style="--c:${k.c}px;grid-template-columns:repeat(${k.cols}, minmax(0,1fr))">${x.list.slice(0, n).map((l) => switchKey(l)).join('')}${rest ? `<button type="button" class="rd" data-open="home"><i>${ti('dots')}</i><span>y ${rest} más</span></button>` : ''}<button type="button" class="rd act" data-light="${x.action.id}"><i>${ti(x.action.icon)}</i><span>${esc(k.tight ? x.action.short : x.action.label)}</span></button></div></div>`;
}

export function music(m, w, h) {
  const c = Math.round(h >= 168 ? h - 44 : Math.min(h - 36, 112)), s = m.music;
  return `<div class="cover${s.art ? ' art' : ''}" style="width:${c}px;height:${c}px${s.art ? `;background-image:url('${esc(s.art)}')` : ''}">${s.art ? '' : ti('music')}</div><div class="talk"><p class="t"><b>${esc(s.title)}</b><span>${esc(s.artist)}</span></p><p class="ctl"><button type="button" class="main" data-music="toggle" aria-label="${s.playing ? 'Pausar' : 'Reproducir'}">${ti(s.playing ? 'pause' : 'play')}</button><button type="button" data-music="next" aria-label="Siguiente">${ti('next')}</button></p></div>`;
}
