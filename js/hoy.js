// What to do today: the workout of the Fitness app and a few tasks of the projects' panel. Both come from a private place in
// the Fitness app's database, which only answers to a wall that has been paired: the iPad with a code typed once in Ajustes,
// the TV with the calendar script they share. No code and nothing personal is kept in this repository, which is public.
// A tap opens the panel itself (/proyectos/, next to the wall) at the task's project.
import { eventIcon } from './vistazo.js';

const API = 'https://fddploeseaizodobaksy.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_2V0yzhV0zNu7QygnxXu8Uw_NR-uL921'; // publishable: by itself it opens nothing
const SAVED = 'ipad-wall:hoy', LINKED = 'ipad-wall:hoy-enlace';
export const HOY_EVERY = 5 * 60000;
const TASKS_LAST = 36 * 3600000; // the wall could not ask for this long: better none than old ones
const MOST = 3;
const ROOM = /^[\w-]{1,60}$/, WORK_ROOM = 'fitness';

const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const text = (s, n) => String(s ?? '').trim().slice(0, n);
const num = (v) => (Number(v) > 0 ? Number(v) : null);

/** The code as it was given, however it is typed: "abcd-efgh j" and "ABCDEFGHJ" are the same, and O is 0, I and L are 1. */
export const cleanCode = (s) => String(s ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');

/** The database's answer → { day, work, tasks, tasksAt }, or null if the wall is not paired. */
export function parseHoy(j) {
  if (!j || typeof j !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(j.day)) return null;
  const w = j.workout, at = new Date(j.tasksAt ?? NaN);
  return {
    day: j.day,
    work: w && w.type ? { label: text(w.label, 60), type: String(w.type), exercises: num(w.exercises) ?? 0, km: num(w.km), min: num(w.min), done: w.done === true } : null,
    tasks: (Array.isArray(j.tasks) ? j.tasks : []).filter((x) => text(x?.title, 1)).map((x) => ({ title: text(x.title, 90), project: text(x.project, 30), room: ROOM.test(x.room ?? '') ? x.room : null, icon: text(x.icon, 20), color: /^#[0-9a-f]{6}$/i.test(x.color ?? '') ? x.color : null, date: /^\d{4}-\d\d-\d\d$/.test(x.date ?? '') ? x.date : null })),
    tasksAt: Number.isNaN(at.getTime()) ? null : at.toISOString(),
  };
}

const ICONS = { email: 'mail', movil: 'mobile', hablar: 'users', presentar: 'briefcase', firmar: 'pencil', casa: 'home', comprar: 'shopping-cart', llamar: 'phone', estudiar: 'book', viaje: 'plane', reunion: 'calendar-event' };
// A task without an icon of its own gets it from what it says, as in the panel
const WORDS = [[/email|correo|escribir|mandar|responder|contestar|confirma/i, 'email'], [/llamar/i, 'llamar'], [/hablar|preguntar|reuni/i, 'hablar'], [/compra/i, 'comprar'], [/present/i, 'presentar'],
  [/estudiar|preparar|repasar/i, 'estudiar'], [/probar|comprobar|m[oó]vil/i, 'movil'], [/casa|tele|llegada/i, 'casa']];
const iconOf = (title) => WORDS.find(([r]) => r.test(title))?.[1];
const COLORS = ['#7fb4ff', '#f2a2cf', '#ffb98a'];
/** The panel's page, at one project (its room) or the whole of it. */
export const panelUrl = (room) => `proyectos/?desde=pared${room ? `#${room}` : ''}`;
/** What the board shows at `t`: { work, tasks }, or null when there is nothing left to do. */
export function planFor(d, t) {
  if (!d) return null;
  const today = ymd(t), w = d.day === today ? d.work : null;
  let work = null;
  if (w) {
    const rest = w.type === 'rest', n = w.exercises, km = w.km ? `${String(w.km).replace('.', ',')} km` : w.min ? `${w.min} min` : null;
    const sub = rest ? 'Sin entreno' : [n ? `${n} ${n > 1 ? 'ejercicios' : 'ejercicio'}` : null, km].filter(Boolean).join(' y ');
    work = { title: rest ? 'Descanso' : w.label || 'Entreno', sub: w.done ? 'Hecho' : sub, room: WORK_ROOM, rest, done: w.done,
      icon: w.done ? 'check' : rest ? 'moon' : w.type === 'cardio' ? eventIcon(w.label) ?? 'run' : 'barbell', color: w.done ? '#8fe0a0' : rest ? '#b9c3d8' : '#8fb8ff' };
  }
  const fresh = d.tasksAt && t - new Date(d.tasksAt) < TASKS_LAST;
  const tasks = (fresh ? d.tasks : []).slice(0, MOST).map((x, i) => ({ title: x.title, project: x.project, room: x.room, icon: ICONS[x.icon] ?? ICONS[iconOf(x.title)] ?? 'pencil', color: x.color ?? COLORS[i], due: !!x.date && x.date <= today }));
  return tasks.length || (work && !work.rest && !work.done) ? { work, tasks } : null;
}

/* ---------- asking for it ---------- */

const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
async function ask(name, body) {
  const r = await fetch(API + name, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store' });
  if (!r.ok) throw new Error(`Hoy ${r.status}`);
  return r.json();
}
const keep = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage full */ } };

/** With the code; on the TV, with the calendar's address, which the iPad has let in (never sent as it is, only its hash). */
export async function fetchHoy({ hoyCode, calendarUrl }, tv = false) {
  if (!hoyCode && !(tv && calendarUrl)) return null;
  const d = parseHoy(await ask('wall_today', { k: hoyCode || await hex(calendarUrl) }));
  if (d) keep(SAVED, JSON.stringify(d)); else forgetHoy();
  if (d && hoyCode && calendarUrl) await link(hoyCode, calendarUrl).catch((e) => console.warn('Hoy: the TV is not let in yet', e));
  return d;
}
async function link(code, calendarUrl) {
  const other = await hex(calendarUrl);
  let had = null;
  try { had = localStorage.getItem(LINKED); } catch { /* ask again */ }
  if (had !== other && await ask('wall_link', { k: code, other })) keep(LINKED, other);
}
/** The TV is no longer let in, and this wall forgets what it had. */
export async function unpairHoy({ hoyCode }) {
  if (hoyCode) await ask('wall_link', { k: hoyCode, other: null });
  forgetHoy();
}
export function loadCachedHoy() {
  try { return JSON.parse(localStorage.getItem(SAVED) || 'null'); } catch { return null; }
}
function forgetHoy() {
  try { localStorage.removeItem(SAVED); localStorage.removeItem(LINKED); } catch { /* ignore */ }
}
