{
/* Datos (tabla panel de la base de datos, ver docs/proyectos.md; Claude los lee y escribe con panel_put):
   projects/<id>  {name, summary, status, scene, order, blocked?, links:[{label,url}], archived?,
                   kind: "app" | "proceso" | "grupo", phase: 1-5, waiting?: a qué esperan los otros}
   tasks/<id>     {project, title, done, order, now, doneAt?, who?: "yo" | "claude" | "otros", date?: "AAAA-MM-DD", when?: texto en vez de la fecha, icon?}
                  La de order más bajo sin hacer es la siguiente, y su who dice de quién es el turno.
   log/<id>       {project, at (ISO), text, by: "yo" | "claude"}
   live/<proyecto> {at (ISO), text}   Claude está trabajando en ello ahora; caduca a los 30 minutos
   meta/panel     {look?: "casa" | "maqueta", fases?: los cinco nombres de las fases de un "proceso"} */
const {html, render, useState, useEffect, useRef} = htmPreact;
const {FASES, iconoDe, ICONO, cara} = PERSONAS;
const ESTADOS = {activo: 'Activo', pausa: 'En pausa', bloqueado: 'Bloqueado', idea: 'Idea', hecho: 'Hecho'};
const DIAS_PARADO = 14, MIN_VIVO = 30;
const ICONOS_FASE = {app: ['idea', 'regla', 'construir', 'movil', 'bandera'], proceso: ['hablar', 'gente', 'presentar', 'balanza', 'firmar']};
const $ = (i) => document.getElementById(i);
const S = {db: null, dentro: false, entreno: null, porque: '', yendo: false, copia: false, fallo: '', lento: false, listo: {}, projects: [], tasks: [], log: [], live: [], meta: {},
  abierto: null, creando: false, listado: false, tarea: null, foco: null, nueva: false, mas: false, pag: 0, borrador: {}, saliendo: {}, aviso: null};
const mias = new Map(); // lo escrito desde esta página hace un momento, para no anunciarlo como novedad
let pintar = () => {};
const PARED = (() => { try { if (/[?&]desde=pared\b/.test(location.search)) sessionStorage.setItem('proyectos:pared', '1'); return !!sessionStorage.getItem('proyectos:pared'); } catch { return false; } })();

/* ---------- Fechas ---------- */
const fecha = (v) => { const d = new Date(/^\d{4}-\d\d-\d\d$/.test(v) ? v + 'T12:00' : v); return v && !isNaN(d) ? d : null; };
const medianoche = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const diasHasta = (v) => { const d = fecha(v); return d ? Math.round((medianoche(d) - medianoche(new Date())) / 864e5) : null; };
const diasDesde = (v) => { const n = diasHasta(v); return n === null ? null : -n; };
const DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const corta = (t) => { if (t.when) return t.when; const d = fecha(t.date), n = diasHasta(t.date); return !d ? '' : n === 0 ? 'hoy' : n === 1 ? 'mañana' : n > 1 && n < 7 ? `${DS[d.getDay()]} ${d.getDate()}` : `${d.getDate()} ${MS[d.getMonth()]}`; };
const faltan = (n) => (n < 0 ? 'tarde' : n === 0 ? 'hoy' : n === 1 ? 'mañana' : `${n} días`);
const cuando = (v) => {
  const d = fecha(v); if (!d) return 'Sin fecha';
  const min = (Date.now() - d) / 6e4, n = diasDesde(v), sinHora = /^\d{4}-\d\d-\d\d$/.test(v);
  const hora = sinHora ? '' : ', ' + d.toLocaleTimeString('es-ES', {hour: '2-digit', minute: '2-digit'});
  if (!sinHora && min >= 0 && min < 60) return min < 1 ? 'Ahora mismo' : `Hace ${Math.floor(min)} min`;
  if (n === 0) return 'Hoy' + hora;
  if (n === 1) return 'Ayer' + hora;
  if (n > 1 && n < 7) return `Hace ${n} días`;
  return d.toLocaleDateString('es-ES', {day: 'numeric', month: 'long', ...(d.getFullYear() !== new Date().getFullYear() && {year: 'numeric'})});
};
const milis = (v) => fecha(v)?.getTime() ?? 0;

/* ---------- Lectura ---------- */
const orden = (a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || (a.id < b.id ? -1 : 1);
const estado = (p) => (ESTADOS[p.status] ? p.status : 'activo');
const tipo = (p) => (p.kind === 'proceso' || p.kind === 'grupo' ? p.kind : 'app');
const todos = () => S.projects.filter((p) => !p.archived).sort(orden);
const vivos = () => todos().filter((p) => estado(p) !== 'hecho');
const procesos = () => vivos().filter((p) => tipo(p) === 'proceso');
const apps = () => vivos().filter((p) => tipo(p) === 'app');
const grupo = () => vivos().find((p) => tipo(p) === 'grupo');
const proyecto = (id) => S.projects.find((p) => p.id === id);
const nombre = (p) => p?.name || 'Sin nombre';
const deProyecto = (id) => S.tasks.filter((t) => t.project === id).sort(orden);
const pendientes = (id) => deProyecto(id).filter((t) => !t.done || S.saliendo[t.id]);
const hechas = (id) => deProyecto(id).filter((t) => t.done && !S.saliendo[t.id]).sort((a, b) => String(b.doneAt || '').localeCompare(String(a.doneAt || '')));
const diario = (id) => [
  ...S.log.filter((l) => l.project === id).map((l) => ({id: l.id, at: l.at, text: l.text || '', claude: l.by === 'claude', log: l})),
  ...hechas(id).filter((t) => t.doneAt).map((t) => ({id: 'h-' + t.id, at: t.doneAt, text: 'Hecha: ' + (t.title || '')})),
].sort((a, b) => milis(b.at) - milis(a.at));
const faseDe = (p) => Math.min(5, Math.max(1, Math.round(p.phase) || (estado(p) === 'idea' ? 1 : estado(p) === 'hecho' ? 5 : 3)));
const nombreFase = (p) => FASES[tipo(p) === 'proceso' ? 'proceso' : 'app'][faseDe(p) - 1];

// Todo lo que el dibujo y la ficha necesitan saber de un proyecto
function ver(p) {
  const pend = pendientes(p.id).filter((t) => !t.done), tarea = pend[0], ds = diario(p.id), ultimo = ds[0];
  const vivo = S.live.find((l) => l.id === p.id && Date.now() - milis(l.at) < MIN_VIVO * 6e4 && Date.now() - milis(l.at) > -6e4);
  const plazo = pend.filter((t) => fecha(t.date)).sort((a, b) => milis(a.date) - milis(b.date))[0];
  let turno = tarea ? (['claude', 'otros'].includes(tarea.who) ? tarea.who : 'yo') : tipo(p) === 'proceso' ? 'otros' : 'yo', cita = null, espera = '';
  if (tarea && turno === 'yo' && p.waiting && diasHasta(tarea.date) > 1) { turno = 'otros'; cita = {t: tarea, texto: corta(tarea)}; }
  else if (turno === 'otros' && tarea?.date) espera = corta(tarea);
  const n = ultimo ? diasDesde(ultimo.at) : null, parado = tipo(p) === 'app' && !vivo && n !== null && n >= DIAS_PARADO ? n : 0;
  return {p, fase: faseDe(p), pend, hechas: hechas(p.id), tarea, turno, cita, espera, plazo, vivo, parado, ultimo, estado: estado(p),
    texto: turno === 'yo' && plazo === tarea ? aviso(plazo) : ''};
}
const aviso = (t) => { const n = t ? diasHasta(t.date) : 0; return !t ? '' : n < 7 && n > 1 ? corta(t) : faltan(n); };

/* ---------- Escritura: de una en una por documento ---------- */
const cola = {};
const ahoraISO = () => new Date().toISOString();
const nuevoId = (c) => { const id = S.db.collection(c).doc().id; mias.set(id, Date.now()); return id; };
function escribe(ruta, modo, datos) {
  if (!S.db) { avisa('Todavía no hay conexión con los datos. Prueba en unos segundos.'); return Promise.resolve(false); }
  mias.set(ruta.split('/')[1], Date.now());
  const va = () => { const d = S.db.doc(ruta); return modo === 'delete' ? d.delete() : d[modo](datos); };
  return cola[ruta] = (cola[ruta] || Promise.resolve()).then(va).then(() => true, (e) => {
    console.error('No se ha guardado', ruta, e);
    avisa(navigator.onLine === false ? 'Sin conexión: eso no se ha guardado.' : 'Eso no se ha guardado. Prueba otra vez.');
    return false;
  });
}
let reloj;
function avisa(texto, deshacer) {
  clearTimeout(reloj); S.aviso = {texto, deshacer}; reloj = setTimeout(() => { S.aviso = null; pintar(); }, deshacer ? 7000 : 4500); pintar();
}
const sinId = ({id, ...d}) => d;

/* ---------- Acciones ---------- */
function marcar(t) {
  S.saliendo[t.id] = true;
  setTimeout(() => { delete S.saliendo[t.id]; pintar(); }, 750);
  escribe('tasks/' + t.id, 'update', {done: true, doneAt: ahoraISO(), now: false});
  avisa('Hecha: ' + t.title, () => { delete S.saliendo[t.id]; escribe('tasks/' + t.id, 'update', {done: false, doneAt: null, now: !!t.now}); });
}
const desmarcar = (t) => escribe('tasks/' + t.id, 'update', {done: false, doneAt: null});
const crearTarea = (id, title, who = 'yo') => escribe('tasks/' + nuevoId('tasks'), 'set',
  {project: id, title, done: false, now: false, who, order: Math.max(0, ...deProyecto(id).map((t) => t.order || 0)) + 1});
function recolocar(lista, i, j, col) {
  if (j < 0 || j >= lista.length) return;
  const l = [...lista]; l.splice(j, 0, l.splice(i, 1)[0]);
  l.forEach((x, k) => x.order !== k + 1 && escribe(`${col}/${x.id}`, 'update', {order: k + 1}));
}
function borrar(col, x, texto) {
  escribe(`${col}/${x.id}`, 'delete'); avisa(texto, () => escribe(`${col}/${x.id}`, 'set', sinId(x)));
}
const cambiar = (p, d) => escribe('projects/' + p.id, 'update', d);
const anotar = (id, text) => escribe('log/' + nuevoId('log'), 'set', {project: id, at: ahoraISO(), text, by: 'yo'});
function ponerFase(p, n) {
  const antes = p.phase ?? null; if (n === antes) return;
  cambiar(p, {phase: n}); avisa(`${nombre(p)} pasa a ${FASES[tipo(p) === 'proceso' ? 'proceso' : 'app'][n - 1]}`, () => cambiar(p, {phase: antes}));
}
function archivar(p) { abrir(null); cambiar(p, {archived: true}); avisa(`Archivado: ${nombre(p)}`, () => cambiar(p, {archived: false})); }
function crearProyecto(d) {
  const base = d.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'proyecto';
  let id = base; for (let n = 2; proyecto(id); n++) id = `${base}-${n}`;
  escribe('projects/' + id, 'set', {...d, links: [], order: Math.max(0, ...S.projects.map((p) => p.order || 0)) + 1});
  S.creando = false; pintar(); setTimeout(() => proyecto(id) && abrir(id), 400);
}
// Abrir es entrar: la vista se acerca al cuarto y lo de dentro aparece encima
let volverA = null;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const nivelDe = (id) => [...document.querySelectorAll('#mundo [data-id]')].find((x) => x.dataset.id === id);
const CURVA = 'cubic-bezier(.3,.7,.1,1)';
// La dirección puede traer un cuarto (#barco): así entra la pared de casa. Desde entonces la dirección sigue a lo que está abierto.
const cuarto = () => location.hash.slice(1) || null;
function abrir(id) {
  if (id === S.abierto) return;
  if (cuarto() && cuarto() !== id) location.hash = id || '';
  const antes = S.abierto, d = $('dentro'), f = $('fantasma');
  if (id && !antes) volverA = id;
  if (!quieto.matches && antes) { // lo que había se desvanece encima
    f.replaceChildren(...[...d.childNodes].map((q) => q.cloneNode(true))); f.querySelectorAll('[id]').forEach((q) => q.removeAttribute('id')); f.hidden = false; f.getAnimations().forEach((a) => a.cancel());
    f.animate([{opacity: 1}, {opacity: 0}], {duration: id ? 300 : 380, easing: 'ease-in', fill: 'forwards'}).finished.then(() => { f.hidden = true; f.replaceChildren(); }, () => {});
  }
  Object.assign(S, {abierto: id, tarea: null, foco: null, nueva: false, mas: false, pag: 0}); pintar();
  if (!id) { nivelDe(volverA)?.focus({preventScroll: true}); volverA = null; return; }
  d.querySelector('h2')?.focus({preventScroll: true});
  if (quieto.matches) return;
  if (!antes) d.animate([{opacity: 0}, {opacity: 1}], {duration: 360, delay: 160, easing: 'ease-out', fill: 'backwards'});
  d.querySelector('.fondo')?.animate([{transform: 'scale(1.08)'}, {transform: 'none'}], {duration: 800, easing: CURVA});
  d.querySelectorAll('.orbe,.item,.linea').forEach((b) => b.animate([{opacity: 0, translate: '0 10px'}, {opacity: 1, translate: '0 0'}], {duration: 340, delay: 260 + 40 * (+b.style.getPropertyValue('--i') || 0), easing: 'ease-out', fill: 'backwards'}));
}

const instrucciones = (p) => `Este proyecto tiene su sitio en mi panel de proyectos: ${location.origin + location.pathname}#${p.id}
Su id en el panel es "${p.id}".

Mantenlo al día sin que te lo pida. Los datos están en Supabase, proyecto ${NUBE.ref}, tabla public.panel (path, data). Usa el conector de Supabase con execute_sql:
- Leer: select path, data from public.panel where path = 'projects/${p.id}' or (path like 'tasks/%' and data->>'project' = '${p.id}') order by path;
- Cambiar solo algunos campos de algo que ya existe: select public.panel_put('<path>', '<json>'::jsonb, true);
- Crear o sustituir entero: select public.panel_put('<path>', '<json>'::jsonb, false);
- Borrar: select public.panel_put('<path>', null);

1. Al empezar un trabajo: crea live/${p.id} con {at: fecha y hora actual en ISO UTC, text: qué estás haciendo, en pocas palabras}. Así te veo trabajando. Repítelo si pasas de 25 minutos y bórralo al terminar.
2. Tarea terminada: cambia tasks/<id> con {done: true, doneAt: fecha y hora actual en ISO UTC, now: false}.
3. Tarea nueva: crea tasks/<id nuevo> con {project: "${p.id}", title: frase corta que empiece por un verbo, done: false, now: false, order: número, who: "yo" si depende de mí, "claude" si puedes hacerla tú, "otros" si esperamos a alguien}. Si tiene día, añade date: "AAAA-MM-DD". La de order más bajo sin hacer es la siguiente y decide de quién es el turno.
4. Avance que no sea una tarea: crea log/<id nuevo> con {project: "${p.id}", at: fecha y hora actual en ISO UTC, text: una frase corta en español, by: "claude"}.
5. Cambio de fase: cambia projects/${p.id} con phase: ${FASES[tipo(p) === 'proceso' ? 'proceso' : 'app'].map((f, i) => `${i + 1} ${f.toLowerCase()}`).join(', ')}. Súbela solo con algo terminado que lo demuestre.
6. Si se para: cambia projects/${p.id} con status "pausa" o "bloqueado" (y blocked: el motivo). Al retomarlo, "activo".

Los id llevan solo letras, números y guiones. Hazlo una vez por bloque de trabajo, no en cada mensaje. No borres nada más, no toques otros proyectos ni otras tablas. Al terminar, dime en una línea qué has cambiado. Si no tienes ese conector, dímelo.`;

// Lo que toca hoy en la app de entrenos
function textoEntreno(w) {
  if (!w?.type || diasHasta(w.day) !== 0) return '';
  if (w.type === 'rest') return 'descanso';
  const n = w.exercises, c = w.km ? `${String(w.km).replace('.', ',')} km` : w.min ? `${w.min} min` : '';
  return [w.label, n && `${n} ejercicio${n > 1 ? 's' : ''}`, c].filter(Boolean).join(', ') + (w.done ? '. Hecho' : '');
}

/* ---------- Piezas ---------- */
const Ico = ({k}) => html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ICONO[k] || k}/></svg>`;
const EQUIS = 'M6 6l12 12M18 6L6 18';
const Cara = ({q, c}) => html`<i class="cara" dangerouslySetInnerHTML=${{__html: cara(q, c)}}></i>`;
const quienDe = (t) => (['claude', 'otros'].includes(t.who) ? t.who : 'yo');

// Campo de texto. Lo escrito y sin guardar vive en S.borrador: sobrevive a los cambios que llegan de fuera y a una versión nueva.
function Campo({id, valor = '', guarda, alta, largo, ...resto}) {
  const guardar = () => {
    const v = (S.borrador[id] ?? valor).trim(); delete S.borrador[id];
    if (alta ? v : v !== valor) guarda(v); pintar();
  };
  const campo = html`<${largo ? 'textarea' : 'input'} class="campo" id=${id} type=${largo ? undefined : 'text'} rows=${largo ? 2 : undefined} autocomplete="off" value=${S.borrador[id] ?? valor} ...${resto}
    onInput=${(e) => { S.borrador[id] = e.target.value; }} onBlur=${alta ? undefined : guardar}
    onKeyDown=${(e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); alta ? guardar() : e.target.blur(); } }}/>`;
  return alta ? html`<div class="alta">${campo}<button type="button" class="b f" onClick=${guardar}>${alta}</button></div>` : campo;
}

/* ---------- La vista general: un cuarto por proyecto ---------- */
// dia = te toca (luz o color), claude = lo tiene Claude (luz), noche = esperas a otros y gris = parado (a oscuras o en blanco)
const tono = (v) => (v.vivo ? 'claude' : v.parado || v.estado === 'pausa' || v.estado === 'bloqueado' ? 'gris' : v.turno === 'otros' ? 'noche' : v.turno === 'claude' ? 'claude' : 'dia');
const accion = (v) => v.vivo?.text || (v.estado === 'bloqueado' && v.p.blocked) || (v.turno === 'otros' && v.p.waiting) || v.tarea?.title || 'Apunta el siguiente paso';
const quienTiene = (v) => ({dia: 'Te toca a ti', noche: 'Esperas respuesta', claude: v.vivo ? 'Claude está trabajando' : 'Le toca a Claude', gris: v.parado ? `Parado desde hace ${v.parado} días` : v.estado === 'bloqueado' ? 'Bloqueado' : 'En pausa'})[tono(v)];
const pantalla = () => ({w: document.documentElement.clientWidth, h: innerHeight});
const mayus = (t) => t.slice(0, 1).toUpperCase() + t.slice(1);
const GLIFO = {dia: null, noche: 'esperar', claude: null, gris: 'M9 6v12M15 6v12'};
const DIBUJOS = [['gimnasio', 'Gimnasio', 'fitness'], ['pantalla', 'Pantalla de casa', 'pared'], ['academia', 'Academia', 'academia'], ['persiana', 'Ventana', 'persiana'], ['barco', 'Barco', 'barco'], ['caja', 'Cajas', 'otro']];
const SALAS = 6; // cuántos procesos caben en la casa, cada uno en su sala
const plano = (l, o) => IMAGENES[l][o][Math.max(1, Math.min(SALAS, procesos().length))]; // la casa se dibuja según cuántas hay
const look = () => (S.look || S.meta.look) === 'maqueta' ? 'maq' : 'casa';
// Qué cuarto le toca a cada uno. El que no tiene cuarto propio va en la fila de abajo.
function cuartos() {
  const de = {}, usado = new Set(), pon = (p, k) => { de[p.id] = {k, sitio: k !== 'otro' && !usado.has(k)}; usado.add(k); };
  for (const p of apps()) pon(p, DIBUJOS.find(([d]) => d === p.scene)?.[2] || 'otro');
  procesos().forEach((p, i) => { de[p.id] = {k: 'p' + i % SALAS, sitio: i < SALAS}; });
  const g = grupo(); if (g) de[g.id] = {k: 'planta', sitio: false};
  return de;
}
const orienta = ({w, h}) => (w < h * 0.9 ? 'v' : 'h');
function encuadre(I, {w, h}, o, extra) { // la imagen cubre la ventana sin cortar la casa
  const m = o === 'v' ? 6 : 16, T = o === 'v' ? 62 : 14, B = (o === 'v' ? 10 : 14) + (extra ? 58 : 0), [x0, y0, x1, y1] = I.todo;
  const cabe = Math.min((w - 2 * m) / ((x1 - x0) * I.w), (h - T - B) / ((y1 - y0) * I.h)), s = Math.min(cabe, Math.max(w / I.w, h / I.h)), W = I.w * s, H = I.h * s;
  const pega = (v, t, l) => (t >= l ? Math.max(l - t, Math.min(0, v)) : v);
  return {W, H, x: pega(w / 2 - (x0 + x1) / 2 * W, W, w), y: pega(Math.max(T - y0 * H, Math.min(h - B - y1 * H, T + (h - T - B) / 2 - (y0 + y1) / 2 * H)), H, h)};
}
const clasePlazo = (t) => { const n = t?.date && !t.when ? diasHasta(t.date) : null; return n === null ? '' : n <= 0 ? 'hoy' : n === 1 ? 'man' : ''; };
const Fecha = ({t}) => { const c = clasePlazo(t), n = t?.date ? diasHasta(t.date) : 0; return t && (t.date || t.when) && html`<em class=${'f ' + c}>${c === 'hoy' && n < 0 ? 'Tarde' : mayus(corta(t))}</em>`; };
const Marca = ({v}) => { const m = tono(v); return m === 'claude' ? html`<${Cara} q="claude"/>` : GLIFO[m] ? html`<${Ico} k=${GLIFO[m]}/>` : null; };
const etiqueta = (v) => { const f = v.cita?.t || v.plazo; return `${nombre(v.p)}. ${quienTiene(v)}: ${accion(v)}. Fase ${v.fase} de 5, ${nombreFase(v.p)}${f ? `. Fecha: ${corta(f)}` : ''}`; };
const Rotulo = ({v}) => html`<span class="rotulo"><b>${nombre(v.p)}</b><${Marca} v=${v}/><${Fecha} t=${v.cita?.t || v.plazo}/></span>`;
function Mundo() {
  if (!S.listo.projects || !S.listo.tasks || !S.listo.meta) return html`<p class="espera">${S.fallo || (S.lento ? 'Los datos tardan en llegar. Sigo intentándolo.' : 'Abriendo tus proyectos…')}</p>`;
  const P = pantalla(), o = orienta(P), l = look(), I = plano(l, o), de = cuartos(), vs = [...procesos(), ...apps()].map(ver), g = grupo(), fuera = vs.filter((v) => !de[v.p.id].sitio), E = encuadre(I, P, o, fuera.length > 0);
  const px = ([a, b, c, d]) => `left:${a * E.W}px;top:${b * E.H}px;width:${(c - a) * E.W}px;height:${(d - b) * E.H}px`, R = S.abierto && I.sitio[de[S.abierto]?.sitio ? de[S.abierto].k : 'planta'];
  let zoom = '';
  if (R) { const x = (R[0] + R[2]) / 2 * E.W, y = (R[1] + R[3]) / 2 * E.H, q = Math.min(4.5, Math.max(1.6, Math.min(P.w / ((R[2] - R[0]) * E.W), P.h / ((R[3] - R[1]) * E.H)))); zoom = `transform:translate(${P.w / 2 - E.x - x * q}px,${P.h / 2 - E.y - y * q}px) scale(${q})`; }
  const letra = Math.max(P.h < 480 ? 12 : 14, Math.min(25, (l === 'casa' ? (I.todo[2] - I.todo[0]) * (o === 'v' ? 0.0345 : 0.0243) : o === 'v' ? 0.041 : 0.0125) * E.W));
  return html`${I.suelo && html`<i class="cielo" style=${`background:linear-gradient(#4b6492 ${E.y + I.suelo * E.H}px,#071f44 0)`}></i>`}<div class=${`lejos ${l} ${o}${procesos().length > 4 ? ' muchas' : ''}`} style=${`left:${E.x}px;top:${E.y}px;width:${E.W}px;height:${E.H}px;--letra:${letra.toFixed(1)}px;${zoom}`}>
      <img src=${I.base} alt="" draggable="false"/>
      ${vs.filter((v) => de[v.p.id].sitio).map((v) => { const k = de[v.p.id].k, [a, b, c, d] = I.sitio[k], luz = tono(v) === 'dia' || tono(v) === 'claude', z = I.luces?.[k];
        return html`<img key=${'l' + l + o + k} class=${'luz' + (luz ? ' si' : '')} alt="" draggable="false" src=${I.luz || z.src} style=${I.luz ? `clip-path:inset(${b * 100}% ${(1 - c) * 100}% ${(1 - d) * 100}% ${a * 100}%)` : px(z.caja)}/>`; })}
      ${vs.filter((v) => de[v.p.id].sitio).map((v) => { const p = v.p, k = de[p.id].k, m = tono(v);
        return html`<button type="button" key=${p.id} class=${'sitio ' + m + (tipo(p) === 'proceso' ? ' proc' : '')} data-id=${p.id} style=${px(I.sitio[k])} onPointerEnter=${() => trae(l, o, k)} onClick=${() => abrir(p.id)} aria-label=${etiqueta(v)}><${Rotulo} v=${v}/><span class="dice">${accion(v)}</span></button>`; })}
      ${g && (l === 'maq' || o === 'h') && html`<button type="button" class="grupo" data-id=${g.id} style=${`left:${I.grupo[0] * E.W}px;top:${I.grupo[1] * E.H}px;--alto:${(I.grupo[2] || 0) * E.H}px`} onClick=${() => abrir(g.id)} aria-label=${`${nombre(g)}. ${procesos().length} procesos en marcha`}>${nombre(g)}</button>`}
    </div>
    ${g && l === 'casa' && o === 'v' && html`<button type="button" class="pild arriba" data-id=${g.id} onClick=${() => abrir(g.id)}>${nombre(g)}</button>`}
    ${fuera.length > 0 && html`<div class="fuera">${fuera.map((v) => html`<button type="button" class=${'pild ' + tono(v)} key=${v.p.id} data-id=${v.p.id} onClick=${() => abrir(v.p.id)} aria-label=${etiqueta(v)}><${Rotulo} v=${v}/></button>`)}</div>`}
    ${!vs.length && html`<p class="espera">Todavía no hay ningún proyecto. Añade el primero con el botón +.</p>`}`;
}
const traidas = new Set(); // las imágenes de dentro se piden antes de entrar, para que no tarden
const trae = (l, o, k) => { const u = IMAGENES[l].dentro(k, o); if (!traidas.has(u)) { traidas.add(u); new Image().src = u; } };
function cambiaLook() {
  const n = look() === 'casa' ? 'maqueta' : 'casa'; S.look = n; pintar(); escribe('meta/panel', S.meta.look || S.meta.fases ? 'update' : 'set', {look: n});
}
const APared = () => html`<a class="red larga apared" href="../" aria-label="Volver a Pared"><${Ico} k="casa"/><span>Pared</span></a>`;
function Cabecera() {
  const casa = look() === 'casa', t = casa ? 'Cambiar a la maqueta blanca' : 'Cambiar a la casa de noche';
  return html`<h1 class="sr">Tus proyectos</h1><div class="botones">${PARED && html`<${APared}/>`}
      <button type="button" class="red" id="look" aria-label=${t} title=${t} onClick=${cambiaLook}><${Ico} k=${casa ? 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19' : 'M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z'}/></button>
      <button type="button" class="red" id="verlista" aria-label="Todos los proyectos" title="Todos los proyectos" onClick=${() => { S.listado = true; pintar(); }}><${Ico} k="M4 7h16M4 12h16M4 17h16"/></button>
      <button type="button" class="red" id="nuevo" aria-label="Añadir proyecto" title="Añadir proyecto" onClick=${() => { S.creando = true; pintar(); }}><${Ico} k="M12 5v14M5 12h14"/></button></div>`;
}

/* ---------- Dentro: un círculo con lo siguiente y, en un arco, lo que viene ---------- */
const lim = (a, x, b) => Math.max(a, Math.min(b, x));
function medidas({w, h}) {
  if (w >= 640 && w > h * 0.95) {
    const s = Math.min(h / 1000, w / 1600), R = lim(116, 205 * s, 260), q = lim(23, 46 * s, 58), X = Math.max(R + 28, w * 0.215), Y = Math.max(h * 0.52, R + 74), A = R + q + lim(28, 67 * s, 84);
    return {ancho: true, R, q, X, Y, A, max: h < 480 ? 3 : 4, letra: lim(15, 27 * s, 32), tope: w * 0.6};
  }
  const R = lim(88, Math.min(w * 0.31, h * 0.168), 190), q = lim(21, R * 0.21, 34), Y = 126 + R, y0 = Y + R + q + 16, paso = q * 2 + 10, max = lim(2, Math.floor((h * 0.74 - y0) / paso) + 1, 3);
  return {R, q, X: w / 2, Y, y0, paso, max, x0: Math.max(q + 18, w / 2 - R - 30), letra: lim(15, R * 0.14, 22), tope: Math.min(w - 14, w / 2 + 230)};
}
const sitioDe = (M, i, n) => { // el centro de cada círculo pequeño
  if (!M.ancho) { const u = n > 1 ? i / (n - 1) : 0; return {x: M.x0 + 26 * Math.sin(Math.PI * (0.15 + 0.7 * u)) - 13, y: M.y0 + i * M.paso}; }
  const paso = Math.min(43, 128 / Math.max(1, n - 1)), a = (i - (n - 1) / 2) * paso; return {a, x: M.X + M.A * Math.cos(a * Math.PI / 180), y: M.Y + M.A * Math.sin(a * Math.PI / 180)};
};
const tamano = (t, R) => { const larga = Math.max(...t.split(/\s+/).map((x) => x.length)), n = t.length; return Math.max(15, Math.min(R * (n > 60 ? 0.138 : n > 44 ? 0.156 : n > 28 ? 0.178 : 0.212), R * 1.62 / (larga * 0.56))); };
const Dia = ({t}) => { const d = !t.when && fecha(t.date); return d ? html`<small>${mayus(diasHasta(t.date) < 7 ? DS[d.getDay()] : MS[d.getMonth()])}</small><b>${d.getDate()}</b>` : quienDe(t) === 'claude' ? html`<${Cara} q="claude"/>` : html`<${Ico} k=${quienDe(t) === 'otros' ? 'esperar' : iconoDe(t)}/>`; };
function Orbe({p, v, M}) {
  const g = tipo(p) === 'grupo', ts = pendientes(p.id), centro = S.nueva ? null : ts.find((t) => t.id === S.foco) || ts[0], hs = hechas(p.id);
  const tope = M.max + (g ? (M.ancho ? 1 : Math.max(1, Math.min(2, procesos().length + 1 - M.max))) : 0), cola = [...(g ? procesos().map((q) => ({proc: ver(q), id: 'p-' + q.id})) : []), ...ts.filter((t) => t !== centro)], conHecha = hs.length && !g && cola.length < tope ? 1 : 0;
  const caben = tope - conHecha, sobra = cola.length > caben, por = Math.max(1, caben - 1), pag = sobra ? (S.pag || 0) % Math.ceil(cola.length / por) : 0, ven = sobra ? cola.slice(pag * por, pag * por + por) : cola;
  const L = [...ven.map((t) => (t.proc ? {id: t.id, dentro: html`<${Ico} k=${GLIFO[tono(t.proc)] || iconoDe(t.proc.tarea)}/>`, texto: nombre(t.proc.p), mas: html`<${Fecha} t=${t.proc.cita?.t || t.proc.plazo}/>`, clase: clasePlazo(t.proc.plazo), va: () => abrir(t.proc.p.id), di: `${nombre(t.proc.p)}. ${quienTiene(t.proc)}: ${accion(t.proc)}`}
      : {id: t.id, dentro: html`<${Dia} t=${t}/>`, texto: t.title, mas: (t.when || (t.date && clasePlazo(t))) && html`<${Fecha} t=${t}/>`, clase: clasePlazo(t), va: () => { S.foco = t.id; S.nueva = false; pintar(); }, di: 'Ver: ' + t.title})),
    sobra && {id: 'mas', dentro: html`<b>+${cola.length - ven.length}</b>`, texto: 'Ver más', va: () => { S.pag = pag + 1; pintar(); }},
    conHecha && {id: 'h-' + hs[0].id, dentro: html`<${Ico} k="hacer"/>`, texto: hs[0].title, clase: 'hecha', va: () => { S.mas = true; pintar(); }, di: 'Hecha: ' + hs[0].title},].filter(Boolean);
  const S1 = L.map((_, i) => sitioDe(M, i, L.length)), corte = (Math.asin(Math.min(1, M.q / M.A)) * 180) / Math.PI, pt = (a) => `${M.X + M.A * Math.cos(a * Math.PI / 180)} ${M.Y + M.A * Math.sin(a * Math.PI / 180)}`;
  const linea = M.ancho ? S1.slice(1).map((s, i) => `M${pt(S1[i].a + corte)}A${M.A} ${M.A} 0 0 1 ${pt(s.a - corte)}`).join('') : S1.slice(1).map((s, i) => { const r = S1[i], d = Math.hypot(s.x - r.x, s.y - r.y), u = M.q / d; return d > 2 * M.q ? `M${r.x + (s.x - r.x) * u} ${r.y + (s.y - r.y) * u}L${s.x - (s.x - r.x) * u} ${s.y - (s.y - r.y) * u}` : ''; }).join('');
  const caja = `left:${M.X - M.R}px;top:${M.Y - M.R}px;width:${2 * M.R}px;height:${2 * M.R}px`;
  return html`<svg class="linea" aria-hidden="true"><path d=${linea}/></svg>
    ${centro ? html`<div class=${'orbe' + (centro.done ? ' sale' : '')} key=${centro.id} style=${caja}><${Estado} t=${centro}/>
        <button type="button" class="texto" style=${`font-size:${tamano(centro.title, M.R).toFixed(1)}px`} onClick=${() => { S.tarea = centro.id; pintar(); }} aria-label=${'Cambiar: ' + centro.title}>${centro.title}</button>
        <button type="button" class="hecho" id=${'p-' + centro.id} aria-label=${'Marcar como hecha: ' + centro.title} title="Hecho" onClick=${() => marcar(centro)}><${Ico} k="hacer"/></button></div>`
      : html`<${Componer} p=${p} caja=${caja} vacio=${!ts.length}/>`}
    ${L.map((t, i) => html`<button type="button" class=${'item ' + (t.clase || '')} key=${t.id} style=${`left:${S1[i].x - M.q}px;top:${S1[i].y - Math.max(M.q, 22)}px;height:${Math.max(M.q, 22) * 2}px;--i:${i + 1};--q:${2 * M.q}px;--l:${M.letra}px;max-width:${M.tope - S1[i].x + M.q}px`} onClick=${t.va} aria-label=${t.di}><i class="bola">${t.dentro}</i><span>${t.texto}</span>${t.mas}</button>`)}`;
}
const Estado = ({t}) => { const q = quienDe(t); return html`<p class="cual">${q === 'otros' && html`<${Ico} k="esperar"/>`}${q === 'claude' && html`<${Cara} q="claude"/>`}${t.date || t.when ? html`<${Fecha} t=${t}/>` : q !== 'yo' && html`<span>${q === 'otros' ? 'Esperas' : 'Claude'}</span>`}</p>`; };
function Componer({p, caja, vacio}) { // el círculo se vuelve un hueco para escribir
  const id = 'nt-' + p.id, q = S.borrador.quien || 'yo';
  const crear = (e) => { e?.preventDefault(); const t = (S.borrador[id] || '').trim(); if (!t) { S.nueva = false; return vacio ? $(id)?.focus() : pintar(); } delete S.borrador[id]; delete S.borrador.quien; S.nueva = false; crearTarea(p.id, t, q); pintar(); };
  return html`<form class="orbe papel" key="papel" style=${caja} onSubmit=${crear}><fieldset><legend class="sr">De quién depende</legend>${[['yo', 'De mí', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-9 16-9 16 0'], ['otros', 'De otra persona', 'esperar'], ['claude', 'De Claude']].map(([k, t, i]) => html`<label title=${t}><input type="radio" name="quien" checked=${q === k} aria-label=${t} onChange=${() => { S.borrador.quien = k; pintar(); }}/><i>${i ? html`<${Ico} k=${i}/>` : html`<${Cara} q="claude"/>`}</i></label>`)}</fieldset>
    <textarea id=${id} rows="3" placeholder=${vacio ? '¿Cuál es el siguiente paso?' : '¿Qué hay que hacer?'} aria-label="Nueva tarea" enterkeyhint="done" value=${S.borrador[id] || ''}
      onInput=${(e) => { S.borrador[id] = e.target.value; }} onKeyDown=${(e) => { if (e.key === 'Enter' && !e.isComposing) crear(e); }}></textarea>
    <button type="submit" class="hecho" aria-label="Añadir" title="Añadir"><${Ico} k="M12 5v14M5 12h14"/></button></form>`;
}
function Fases({p}) {
  const k = tipo(p) === 'proceso' ? 'proceso' : 'app', f = faseDe(p);
  return html`<fieldset class="fases"><legend class="sr">Fase</legend><span>${FASES[k][f - 1]}</span>${FASES[k].map((n, i) => html`<label class=${i < f ? 'ya' : ''} title=${n}><input type="radio" name="fase" id=${'fa-' + i} aria-label=${n} checked=${i + 1 === f} onChange=${() => ponerFase(p, i + 1)}/><i></i></label>`)}</fieldset>`;
}
const CLAUDE = /^https:\/\/claude\.ai\/(code\/)?(project|chat)\//;
function Dentro({p}) {
  const v = ver(p), m = tono(v), g = tipo(p) === 'grupo', P = pantalla(), M = medidas(P), enl = (Array.isArray(p.links) ? p.links : []).filter((l) => CLAUDE.test(l.url)), claude = enl.find((l) => l.url.includes('/code/project/')) || enl[0];
  const linea = v.vivo ? v.vivo.text : m === 'noche' ? p.waiting || 'Esperas respuesta' : m === 'gris' ? (v.estado === 'bloqueado' && p.blocked) || quienTiene(v) : '';
  const hoy = !linea && p.scene === 'gimnasio' ? textoEntreno(S.entreno) : '';
  return html`<img class="fondo" alt="" draggable="false" src=${IMAGENES[look()].dentro(cuartos()[p.id]?.k || 'otro', M.ancho ? 'h' : 'v')}/>
    <header class="tope"><button type="button" class="red" id="volver" aria-label="Volver" title="Volver" onClick=${() => abrir(null)}><${Ico} k="M19 12H5M11 5l-7 7 7 7"/></button>
      <div class="quees"><h2 tabindex="-1">${nombre(p)}</h2>${claude && html`<a class="irclaude" href=${claude.url} target="_blank" rel="noopener noreferrer" aria-label=${'Abrir ' + nombre(p) + ' en Claude'}><${Cara} q="claude"/><span><i>Abrir en </i>Claude</span><${Ico} k="M8 16 17 7M9 7h8v8"/></a>`}${!g && html`<${Fases} p=${p}/>`}${!g && linea && html`<p class="estado"><${Marca} v=${v}/><span>${linea}</span></p>`}${hoy && html`<p class="estado"><${Ico} k="pesa"/><span>Hoy: ${hoy}</span></p>`}</div>
      ${PARED && html`<${APared}/>`}<button type="button" class="red" id="anadir" aria-label="Nueva tarea" title="Nueva tarea" onClick=${() => { S.nueva = true; pintar(); $('nt-' + p.id)?.focus(); }}><${Ico} k="M12 5v14M5 12h14"/></button>
      <button type="button" class="red" id="masde" aria-label="Avances, enlaces y ajustes" title="Avances, enlaces y ajustes" onClick=${() => { S.mas = true; pintar(); }}><${Ico} k="M5 12h.01M12 12h.01M19 12h.01"/></button></header>
    <${Orbe} p=${p} v=${v} M=${M}/>`;
}
function Obra({t}) {
  const p = proyecto(t.project), lista = pendientes(t.project), i = lista.findIndex((x) => x.id === t.id);
  return html`<div class="fila2"><label>Tarea<${Campo} id=${'e-' + t.id} valor=${t.title} largo guarda=${(v) => v && escribe('tasks/' + t.id, 'update', {title: v})}/></label>
    <div class="dos"><label>De quién depende<select class="campo" id=${'w-' + t.id} value=${quienDe(t)} onChange=${(e) => escribe('tasks/' + t.id, 'update', {who: e.target.value})}><option value="yo">De mí</option><option value="claude">De Claude</option><option value="otros">${tipo(p) === 'proceso' ? 'De ' + nombre(p) : 'De otra persona'}</option></select></label>
      <label>Día<input class="campo" type="date" id=${'f-' + t.id} value=${t.date || ''} onChange=${(e) => escribe('tasks/' + t.id, 'update', {date: e.target.value || null, when: null})}/></label></div>
    <div class="fila3">${i > 0 && html`<button type="button" class="b f" onClick=${() => { recolocar(lista, i, 0, 'tasks'); S.foco = null; S.tarea = null; pintar(); }}>Hacer esta primero</button>`}
      <button type="button" class="b" onClick=${() => { S.tarea = null; S.foco = null; borrar('tasks', t, 'Tarea borrada'); }}>Borrar</button></div></div>`;
}
function Mas({p}) {
  const v = ver(p), e = estado(p), ds = diario(p.id), hs = hechas(p.id), links = Array.isArray(p.links) ? p.links : [], i = todos().findIndex((x) => x.id === p.id), g = tipo(p) === 'grupo';
  const [todo, verTodo] = useState(false), [copiado, copiar] = useState('');
  const enlace = () => {
    const et = $('en-t'), ur = $('en-u'); let url = ur.value.trim(); if (!url) return ur.focus();
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    cambiar(p, {links: [...links, {label: et.value.trim() || url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0], url}]}); et.value = ur.value = '';
  };
  const texto = g ? `${procesos().map((q) => `${nombre(q)} es "${q.id}".`).join(' ')}\n\n${instrucciones(p).replace(`phase: ${FASES.app.map((f, k) => `${k + 1} ${f.toLowerCase()}`).join(', ')}`, `phase: ${FASES.proceso.map((f, k) => `${k + 1} ${f.toLowerCase()}`).join(', ')}`).replace('no toques otros proyectos', 'no toques proyectos que no sean estos').replace('\n\nLos id llevan', '\n7. Proceso nuevo: crea projects/<id nuevo> con {name, kind: "proceso", phase: 1, status: "activo", scene: "maletin", order: uno más que el último, summary: una frase} y su primera tarea. Le sale su sala sola. Si un proceso se acaba, cámbialo con archived: true.\n\nLos id llevan')}` : instrucciones(p);
  return html`${p.summary && html`<p class="suave" style="padding:6px 0 12px">${p.summary}</p>`}
    <details open><summary>Avances${v.ultimo ? html`<small>${cuando(v.ultimo.at).toLowerCase()}</small>` : ''}</summary><${Campo} id=${'na-' + p.id} alta="Apuntar" placeholder="Qué ha cambiado" aria-label="Nuevo avance" enterkeyhint="done" guarda=${(x) => anotar(p.id, x)}/>
      <ul class="diario">${(todo ? ds : ds.slice(0, 4)).map((d) => html`<li key=${d.id}><div><time>${cuando(d.at)}${d.claude ? ', lo apuntó Claude' : ''}</time><p>${d.text}</p></div>${d.log && html`<button type="button" class="ico" aria-label="Borrar este avance" onClick=${() => borrar('log', d.log, 'Avance borrado')}><${Ico} k=${EQUIS}/></button>`}</li>`)}</ul>
      ${ds.length > 4 && html`<button type="button" class="b" style="margin-top:10px" onClick=${() => verTodo(!todo)}>${todo ? 'Ver menos' : `Ver los ${ds.length}`}</button>`}</details>
    ${hs.length > 0 && html`<details><summary>Tareas hechas<small>${hs.length}</small></summary><ul class="lista">${hs.map((t) => html`<li key=${t.id}><span>${t.title}</span><button type="button" class="b" onClick=${() => desmarcar(t)}>Recuperar</button></li>`)}</ul></details>`}
    <details><summary>Enlaces${links.length ? html`<small>${links.length}</small>` : ''}</summary><ul class="enl">${links.map((l, k) => html`<li key=${l.url + k}>${/^https?:\/\//i.test(l.url) ? html`<a href=${l.url} target="_blank" rel="noopener noreferrer">${l.label || l.url}</a>` : html`<span>${l.label}</span>`}
        <button type="button" class="ico" aria-label=${'Quitar enlace ' + (l.label || '')} onClick=${() => { cambiar(p, {links: links.filter((_, j) => j !== k)}); avisa('Enlace quitado', () => cambiar(p, {links})); }}><${Ico} k=${EQUIS}/></button></li>`)}</ul>
      <div class="fila2"><input class="campo" id="en-t" type="text" placeholder="Nombre" aria-label="Nombre del enlace"/><input class="campo" id="en-u" type="url" inputmode="url" placeholder="Dirección" aria-label="Dirección del enlace" onKeyDown=${(ev) => ev.key === 'Enter' && enlace()}/><button type="button" class="b" onClick=${enlace}>Añadir enlace</button></div></details>
    <details><summary>Que lo actualice Claude</summary><p>Pega este texto en las instrucciones del proyecto en Claude. Desde ahí marcará tareas, apuntará avances y subirá de fase.</p>
      <button type="button" class="b f" style="margin-top:12px" onClick=${() => navigator.clipboard.writeText(texto).then(() => copiar('si'), () => copiar('no')).then(() => setTimeout(() => copiar(''), 4000))}>${copiado === 'si' ? 'Copiado' : 'Copiar instrucciones'}</button>
      ${copiado === 'no' && html`<p>No he podido copiarlo. Mantén pulsado el texto para copiarlo.</p>`}<pre class="txtc">${texto}</pre></details>
    <details><summary>Ajustes</summary><div class="fila2"><label>Estado<select class="campo" id=${'st-' + p.id} value=${e} onChange=${(ev) => cambiar(p, {status: ev.target.value})}>${Object.entries(ESTADOS).map(([k, n]) => html`<option value=${k}>${n}</option>`)}</select></label>
      ${e === 'bloqueado' && html`<label>Qué lo bloquea<${Campo} id=${'bl-' + p.id} valor=${p.blocked || ''} guarda=${(x) => cambiar(p, {blocked: x})}/></label>`}
      <label>Nombre<${Campo} id=${'n-' + p.id} valor=${p.name || ''} guarda=${(x) => x && cambiar(p, {name: x})}/></label><label>De qué va<${Campo} id=${'d-' + p.id} valor=${p.summary || ''} largo guarda=${(x) => cambiar(p, {summary: x})}/></label>
      ${!g && html`<label>A qué esperan los otros<${Campo} id=${'es-' + p.id} valor=${p.waiting || ''} largo guarda=${(x) => cambiar(p, {waiting: x})}/></label>`}
      ${tipo(p) === 'app' && html`<label>Dibujo<select class="campo" id=${'di-' + p.id} value=${p.scene} onChange=${(ev) => cambiar(p, {scene: ev.target.value})}>${DIBUJOS.map(([k, n]) => html`<option value=${k}>${n}</option>`)}</select></label>`}
      <div class="fila3"><button type="button" class="b" disabled=${i <= 0} onClick=${() => recolocar(todos(), i, i - 1, 'projects')}>Mover antes</button><button type="button" class="b" disabled=${i >= todos().length - 1} onClick=${() => recolocar(todos(), i, i + 1, 'projects')}>Mover después</button><button type="button" class="b" onClick=${() => archivar(p)}>Archivar</button></div></div></details>`;
}

/* ---------- Ventanas: proyecto nuevo y la lista completa ---------- */
function Hoja({cerrar, titulo, children}) {
  const r = useRef(); useEffect(() => { r.current.showModal(); }, []);
  return html`<dialog class="hoja" ref=${r} aria-label=${titulo} onClose=${cerrar} onClick=${(e) => e.target === r.current && r.current.close()}><div class="titular"><h2>${titulo}</h2><button type="button" class="b ico" aria-label="Cerrar" onClick=${() => r.current.close()}><${Ico} k=${EQUIS}/></button></div>${children}</dialog>`;
}
function Nuevo() {
  const b = S.borrador, pon = (k) => (e) => { b['c-' + k] = e.target.value; pintar(); }, k = b['c-tipo'] || 'app';
  const crear = (e) => { e.preventDefault(); const name = (b['c-nombre'] || '').trim(); if (!name) return $('c-nombre').focus();
    const d = {name, summary: (b['c-de'] || '').trim(), kind: k, scene: k === 'app' ? b['c-dibujo'] || 'caja' : 'maletin', status: 'activo', phase: +(b['c-fase'] || 1)};
    for (const q of ['nombre', 'de', 'dibujo', 'tipo', 'fase']) delete b['c-' + q]; crearProyecto(d); };
  return html`<form class="fila2" onSubmit=${crear}><label>Nombre<input class="campo" id="c-nombre" type="text" autocomplete="off" value=${b['c-nombre'] || ''} onInput=${pon('nombre')}/></label>
    <label>Qué es<select class="campo" id="c-tipo" value=${k} onChange=${pon('tipo')}><option value="app">Un proyecto mío</option><option value="proceso">Un proceso con otros</option></select></label>
    <label>De qué va<input class="campo" id="c-de" type="text" autocomplete="off" placeholder="En una frase, si quieres" value=${b['c-de'] || ''} onInput=${pon('de')}/></label>
    <label>Fase<select class="campo" id="c-fase" value=${b['c-fase'] || 1} onChange=${pon('fase')}>${FASES[k].map((n, i) => html`<option value=${i + 1}>${n}</option>`)}</select></label>
    ${k === 'app' && html`<label>Dibujo<select class="campo" id="c-dibujo" value=${b['c-dibujo'] || 'caja'} onChange=${pon('dibujo')}>${DIBUJOS.map(([q, n]) => html`<option value=${q}>${n}</option>`)}</select></label>`}
    <button type="submit" class="b f">Crear</button></form>`;
}
function Listado() {
  const fila = (p, boton) => html`<li key=${p.id}><span><b>${nombre(p)}</b><small>${tipo(p) === 'grupo' ? 'Grupo' : nombreFase(p)}</small></span>${boton}</li>`;
  const ir = (p) => html`<button type="button" class="b" onClick=${() => { S.listado = false; abrir(p.id); }}>Abrir</button>`, sueltas = S.tasks.filter((t) => !t.done && !proyecto(t.project));
  return html`${[['En marcha', vivos(), ir], ['Terminados', todos().filter((p) => estado(p) === 'hecho'), ir], ['Archivados', S.projects.filter((p) => p.archived), (p) => html`<button type="button" class="b" onClick=${() => cambiar(p, {archived: false})}>Recuperar</button>`]]
    .map(([t, l, b]) => l.length > 0 && html`<h3>${t}</h3><ul class="todos">${l.map((p) => fila(p, b(p)))}</ul>`)}
    ${sueltas.length > 0 && html`<h3>Tareas sin proyecto</h3><ul class="todos">${sueltas.map((t) => html`<li key=${t.id}><span>${t.title}</span><select class="campo" id=${'s-' + t.id} aria-label=${'Proyecto de: ' + t.title} onChange=${(e) => escribe('tasks/' + t.id, 'update', {project: e.target.value})}><option value="">Elige</option>${todos().map((p) => html`<option value=${p.id}>${nombre(p)}</option>`)}</select></li>`)}</ul>`}
    <div class="cuenta"><span>Has entrado como ${NUBE.quien()?.email}</span><button type="button" class="b" onClick=${NUBE.salir}>Salir</button></div>`;
}
const Aviso = () => html`<div class="aviso" role="status" hidden=${!S.aviso}><span>${S.aviso?.texto}</span>${S.aviso?.deshacer && html`<button type="button" class="b" onClick=${() => { const f = S.aviso.deshacer; S.aviso = null; f(); pintar(); }}>Deshacer</button>`}</div>`;
function Encima() {
  const p = S.abierto && proyecto(S.abierto), t = S.tarea && S.tasks.find((x) => x.id === S.tarea && !x.done), quita = (k, v = false) => () => { S[k] = v; pintar(); };
  return html`${S.creando && html`<${Hoja} key="nuevo" titulo="Proyecto nuevo" cerrar=${quita('creando')}><${Nuevo}/></${Hoja}>`}
    ${S.listado && html`<${Hoja} key="lista" titulo="Todos los proyectos" cerrar=${quita('listado')}><${Listado}/></${Hoja}>`}
    ${p && S.mas && html`<${Hoja} key="mas" titulo=${nombre(p)} cerrar=${quita('mas')}><${Mas} key=${p.id} p=${p}/></${Hoja}>`}
    ${t && html`<${Hoja} key=${'t' + t.id} titulo="Cambiar tarea" cerrar=${quita('tarea', null)}><${Obra} t=${t}/></${Hoja}>`}<${Aviso}/>`;
}


/* ---------- Arranque ---------- */
pintar = () => {
  $('puerta').hidden = S.dentro; render(S.dentro ? null : html`<${Entrada}/>`, $('puerta')); $('cabecera').hidden = !S.dentro; if (!S.dentro) { for (const k of ['cabecera', 'mundo', 'dentro', 'encima']) render(null, $(k)); $('dentro').hidden = true; document.body.classList.remove('metido'); document.body.dataset.look = 'casa'; return; }
  const p = S.abierto && proyecto(S.abierto); if (S.abierto && S.listo.projects && (!p || p.archived)) S.abierto = null;
  render(html`<${Cabecera}/>`, $('cabecera')); render(html`<${Mundo}/>`, $('mundo')); render(p && html`<${Dentro} key=${p.id} p=${p}/>`, $('dentro')); render(html`<${Encima}/>`, $('encima'));
  $('dentro').hidden = !p; $('cabecera').inert = !!p; document.body.classList.toggle('metido', !!p); document.body.dataset.look = look();
};
function novedades(c, snap) { // lo que llega de fuera (Claude u otro dispositivo) hace saltar su sitio
  for (const x of snap.docChanges()) {
    if (x.type === 'removed' || Date.now() - (mias.get(x.doc.id) || 0) < 9000) continue;
    const d = x.doc.data(), p = proyecto(c === 'projects' || c === 'live' ? x.doc.id : d.project); if (!p) continue;
    nivelDe(p.id)?.querySelector('.rotulo')?.animate([{translate: '0 0'}, {translate: '0 -8px'}, {translate: '0 0'}], {duration: 620, iterations: quieto.matches ? 0 : 3, easing: 'ease-in-out'});
    if (c === 'log' && x.type === 'added') avisa(`${nombre(p)}: ${d.text}`);
  }
}
async function conectar() {
  const db = S.db = await NUBE.abre(alSalir);
  const cols = {projects: db.collection('projects'), tasks: db.collection('tasks'), log: db.collection('log').orderBy('at', 'desc').limit(500), live: db.collection('live')};
  const espera = setTimeout(() => { S.lento = true; pintar(); }, 10000);
  for (const [c, q] of Object.entries(cols)) q.onSnapshot((snap) => {
    S[c] = snap.docs.map((d) => ({...d.data(), id: d.id}));
    const antes = S.listo[c] && !S.copia; S.listo[c] = true;
    if (S.listo.projects && S.listo.tasks && S.listo.log) { clearTimeout(espera); S.lento = false; }
    pintar(); if (antes) novedades(c, snap);
  });
  db.doc('meta/panel').onSnapshot((s) => { S.meta = s.data() || {}; if (S.meta.fases?.length === 5) FASES.proceso = S.meta.fases; S.look = null; S.listo.meta = true; pintar(); });
  S.copia = S.listo.projects; // lo que llegue primero sustituye a la copia guardada: no son novedades
  db.alDia().then(() => { S.copia = false; }, (e) => { console.error(e); S.copia = false; if (!S.listo.projects) { clearTimeout(espera); S.fallo = 'No he podido traer tus proyectos. Comprueba la conexión: lo vuelvo a intentar solo.'; pintar(); } });
  entreno();
}
const pideEntreno = () => NUBE.entreno().then((w) => { S.entreno = w; pintar(); }, () => {});
let relojEntreno;
function entreno() { pideEntreno(); clearInterval(relojEntreno); relojEntreno = setInterval(() => document.hidden || pideEntreno(), 10 * 60000); }
document.addEventListener('visibilitychange', () => { if (S.db && !document.hidden) pideEntreno(); });

/* ---------- Entrar ---------- */
function Entrada() {
  return html`<img class="fondo" alt="" draggable="false" src=${plano('casa', orienta(pantalla())).base}/><div class="puerta"><h1>Proyectos</h1><p>${S.porque || 'Aquí solo entras tú, con tu cuenta de Google. Usa la misma que en la app de entrenos.'}</p>
    <button type="button" class="b" id="entrar" disabled=${S.yendo} onClick=${entrar}>${S.yendo ? 'Abriendo Google…' : 'Entrar con Google'}</button>${PARED && html`<a class="volver" href="../">Volver a Pared</a>`}</div>`;
}
async function entrar() {
  S.yendo = true; S.porque = ''; pintar();
  try { await NUBE.entrar(); setTimeout(() => { S.yendo = false; pintar(); }, 8000); } catch (e) { console.error(e); S.yendo = false; S.porque = 'No hay conexión. Prueba otra vez en un momento.'; pintar(); }
}
function alSalir() {
  clearInterval(relojEntreno);
  Object.assign(S, {db: null, dentro: false, listo: {}, projects: [], tasks: [], log: [], live: [], meta: {}, entreno: null, abierto: null, creando: false, listado: false, tarea: null, nueva: false, mas: false, borrador: {}, aviso: null, fallo: ''}); pintar();
}

/* ---------- Desde la pared de casa (?desde=pared): botón para volver, y vuelve sola si nadie la toca ---------- */
function vuelveSola() {
  const QUIETO = 3 * 60000; let toque = Date.now();
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(e, () => { toque = Date.now(); }, {passive: true});
  setInterval(async () => {
    if (Date.now() - toque < QUIETO || Object.entries(S.borrador).some(([k, x]) => k !== 'quien' && String(x || '').trim())) return;
    if (await fetch('../version.json', {cache: 'no-store'}).then((r) => r.ok, () => false)) location.replace('../'); // sin red la pared no abriría: mejor seguir aquí
  }, 5000);
  const despierta = () => { if (!document.hidden) navigator.wakeLock?.request('screen').catch(() => {}); };
  despierta(); document.addEventListener('visibilitychange', despierta);
}
addEventListener('keydown', (e) => {
  if (e.defaultPrevented || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') { if (S.nueva) { S.nueva = false; pintar(); } else if (S.abierto) abrir(null); }
});
addEventListener('hashchange', () => { const id = cuarto(); if (id && !S.listo.projects) S.abierto = id; else if (!id || proyecto(id)) abrir(id); });
let cuadro = 0;
addEventListener('resize', () => { cancelAnimationFrame(cuadro); cuadro = requestAnimationFrame(() => pintar()); });

addEventListener('storage', (e) => { if (e.key === 'proyectos:sesion' && S.dentro && !e.newValue) alSalir(); });

async function arrancar() {
  if (PARED) vuelveSola();
  S.porque = await NUBE.volver(); S.dentro = !!NUBE.quien(); S.abierto = S.dentro ? cuarto() : null;
  pintar(); if (S.dentro) conectar(); setInterval(pintar, 60000);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(console.error);
}
arrancar();
}
