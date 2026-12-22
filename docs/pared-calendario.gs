// Pared · calendario y avisos
// Devuelve tus próximos eventos de Google Calendar en JSON para la pantalla de la pared.
// Con ?avisos=<zona> devuelve los avisos de AEMET (vía MeteoAlarm) de esa zona.
// Con ?radar=<código> devuelve la última imagen del radar regional de AEMET (p. ej. "va", Valencia).
// Con ?estacion=<código> devuelve la temperatura que mide ahora una estación de Meteoclimatic (gratis, sin clave).
//   La clave de AEMET OpenData va en Configuración del proyecto › Propiedades del script › AEMET_KEY.
// Pared nueva (prueba):
//   ?tareas=1                         listas "Compra" y "Pared" de Google Tasks (servicio avanzado Tasks API)
//   ?apunta=compra|pared&texto=…      añade (lo usan los atajos de Siri; en compra, "leche, pan y huevos" son 3)
//   ?hecho=<id>&lista=compra|pared    tacha
//   ?viaje=1&desde=lat,lon            cuánto se tarda hasta el próximo evento con lugar (24 h): en coche con el tráfico
//                                     de ahora y el mapa de la ruta, o andando si está a 10 minutos o menos
//   ?luces=1                          luces, enchufes y teles de casa (Home Assistant): [{ id, nombre, sala, tipo, on, ok }]
//   ?luz=<id>|todas|casa&pon=on|off   enciende o apaga uno; todas = las luces; casa = las luces y la tele
//   Necesitan HA_URL y HA_TOKEN en las propiedades del script (los pega el usuario). Sale todo solo; para elegir a mano:
//   HA_LUCES = light.salon=Salón, switch.lampara=Lámpara, …
//   ?saludo=1&desde=lat,lon           lo que dice el altavoz al llegar a casa, y al despertarse (por la mañana, con el tiempo del día): { frase }
//   ?recuerda=<título>&inicio=<ISO>   crea un recordatorio en tu calendario principal (15 min, aviso a esa hora)
//   ?deshaz=evento|compra|pared&id=…  quita lo que se acaba de apuntar (el botón "Apuntar" de la pared)
//   ?borra=<id>&inicio=<ISO>          borra un evento (si se repite, solo ese día)
//   ?cambia=<id>&inicio=<ISO>&titulo=…&empieza=<ISO>&acaba=<ISO>   (o &dia=yyyy-MM-dd&dias=n si es de todo el día)
//   ?spotify=conectar                 abre el permiso de Spotify (una vez); ?spotify=token da un token de 1 h
//   Spotify necesita SPOTIFY_ID y SPOTIFY_SECRET en las propiedades del script (los pega el usuario).
// Pégalo en https://script.google.com y publícalo como "Aplicación web" (ver docs/calendario.md).

const DIAS = 8;          // hoy y la semana siguiente (la agenda de Vistazo enseña 7 días al abrirla)
const CALENDARIOS = [];  // vacío = los calendarios que tienes marcados en Google Calendar.
                         // Para elegir: ['Personal', 'Familia']

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.code && p.state === 'pared-spotify') return spotifyVuelta(p.code);
  if (p.error && p.state === 'pared-spotify') return pagina('Spotify no se ha conectado: ' + p.error);
  if (p.spotify === 'conectar') return spotifyConectar();
  if (p.spotify === 'token') return json(spotifyToken());
  if (p.tareas) return json(intenta(tareas));
  if (p.apunta) return json(intenta(() => apunta(p.apunta, p.texto)));
  if (p.hecho) return json(intenta(() => hecho(p.lista, p.hecho)));
  if (p.recuerda) return json(intenta(() => recuerda(p.recuerda, p.inicio)));
  if (p.deshaz) return json(intenta(() => deshaz(p.deshaz, p.id)));
  if (p.borra) return json(intenta(() => borra(p.borra, p.inicio)));
  if (p.cambia) return json(intenta(() => cambia(p.cambia, p.inicio, p)));
  if (p.viaje) return json(intenta(() => viaje(p.desde)));
  if (p.saludo) return json(intenta(() => saludo(p.desde)));
  if (p.luces) return json(intenta(luces));
  if (p.luz) return json(intenta(() => luz(p.luz, p.pon)));
  if (p.radar) return json(radar(p.radar));
  if (p.estacion) return json(intenta(() => estacion(p.estacion)));
  return json(p.avisos ? avisos(p.avisos) : eventos());
}

function intenta(fn) {
  try { return fn(); } catch (err) { return { error: String(err && err.message || err) }; }
}

function pagina(texto) {
  return HtmlService.createHtmlOutput('<p style="font:18px -apple-system,sans-serif;margin:40px">' + texto + '</p>');
}

function calendarios() {
  return CalendarApp.getAllCalendars().filter((c) =>
    CALENDARIOS.length ? CALENDARIOS.indexOf(c.getName()) !== -1 : c.isSelected() && !c.isHidden());
}

// The event's own colour; for a repeating event Google may keep it on the series instead.
function colorDe(ev) {
  try {
    const propio = ev.getColor();
    if (propio) return propio;
    if (ev.isRecurringEvent()) return ev.getEventSeries().getColor() || '';
  } catch (err) { /* an event we cannot read in full: the calendar's colour will do */ }
  return '';
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function eventos() {
  const desde = new Date();
  desde.setHours(0, 0, 0, 0);
  const hasta = new Date(desde.getTime() + DIAS * 24 * 60 * 60 * 1000);

  const lista = [];
  const cals = calendarios();
  const colores = coloresGoogle(cals, desde, hasta);
  cals.forEach((cal) => {
    cal.getEvents(desde, hasta).forEach((ev) => {
      if (ev.getMyStatus() === CalendarApp.GuestStatus.NO) return; // invitaciones rechazadas
      const todoElDia = ev.isAllDayEvent();
      lista.push({
        titulo: ev.getTitle(),
        inicio: ev.getStartTime().toISOString(),
        fin: ev.getEndTime().toISOString(),
        todoElDia: todoElDia,
        dia: todoElDia ? Utilities.formatDate(ev.getAllDayStartDate(), cal.getTimeZone(), 'yyyy-MM-dd') : null,
        color: moderno(colores.calendario[cal.getId()] || cal.getColor()),
        // its own colour: "#rrggbb" when it was picked in the phone app (an event label), else "1"–"11"; the wall prefers it
        colorEvento: colores.evento[ev.getId() + '|' + (todoElDia ? Utilities.formatDate(ev.getAllDayStartDate(), cal.getTimeZone(), 'yyyy-MM-dd') : ev.getStartTime().getTime())] || colorDe(ev),
        lugar: ev.getLocation() || '',
        calendario: cal.getName(),
        notas: limpiaNotas(ev.getDescription()),
        id: ev.getId(),
        repite: ev.isRecurringEvent(),
        editable: !/@group\.v\.calendar\.google\.com$/.test(cal.getId()), // festivos y cumpleaños no se pueden tocar
      });
    });
  });

  lista.sort((a, b) => (a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0));
  return { actualizado: new Date().toISOString(), eventos: lista };
}

// Los colores tal como los ve Google Calendar. El móvil guarda el color de un evento como "etiqueta" (eventLabelId,
// con su color en el calendario) y CalendarApp solo ve el colorId antiguo; y el color del calendario elegido en el móvil
// solo está bien en calendarList.backgroundColor. Se pide a la API de Calendar con el mismo permiso que ya tiene el script.
// → { calendario: { idCalendario: '#rrggbb' }, evento: { 'idEvento|inicio': '#rrggbb' } }; vacío si algo falla.
function coloresGoogle(cals, desde, hasta) {
  const res = { calendario: {}, evento: {} };
  const api = 'https://www.googleapis.com/calendar/v3/';
  const pide = (ruta) => {
    const r = UrlFetchApp.fetch(api + ruta, { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null;
  };
  cals.forEach((cal) => {
    try {
      const id = encodeURIComponent(cal.getId());
      const entrada = pide('users/me/calendarList/' + id + '?fields=backgroundColor');
      if (entrada && entrada.backgroundColor) res.calendario[cal.getId()] = entrada.backgroundColor;
      if (/@group\.v\.calendar\.google\.com$/.test(cal.getId())) return; // festivos: sin colores propios
      const info = pide('calendars/' + id + '?eventLabelVersion=1');
      const etiquetas = {};
      ((info && info.labelProperties && info.labelProperties.eventLabels) || []).forEach((l) => { if (l.backgroundColor) etiquetas[l.id] = l.backgroundColor; });
      if (!Object.keys(etiquetas).length) return;
      let token = '';
      do {
        const p = 'calendars/' + id + '/events?singleEvents=true&maxResults=250&eventLabelVersion=1' +
          '&timeMin=' + encodeURIComponent(desde.toISOString()) + '&timeMax=' + encodeURIComponent(hasta.toISOString()) +
          '&fields=nextPageToken,items(iCalUID,start,eventLabelId)' + (token ? '&pageToken=' + encodeURIComponent(token) : '');
        const j = pide(p);
        if (!j) break;
        (j.items || []).forEach((e) => {
          const color = e.eventLabelId && etiquetas[e.eventLabelId];
          if (!color || !e.start) return;
          const cuando = e.start.date || new Date(e.start.dateTime).getTime();
          res.evento[e.iCalUID + '|' + cuando] = color;
        });
        token = j.nextPageToken || '';
      } while (token);
    } catch (err) { /* sin los colores nuevos: se queda el colorId de siempre */ }
  });
  return res;
}

// La web de Google Calendar pinta los calendarios con su juego de colores "moderno"; la API da siempre el antiguo.
const MODERNO = {
  '#ac725e': '#795548', '#d06b64': '#e67c73', '#f83a22': '#d50000', '#fa573c': '#f4511e', '#ff7537': '#ef6c00',
  '#ffad46': '#f09300', '#42d692': '#009688', '#16a765': '#0b8043', '#7bd148': '#c0ca33', '#b3dc6c': '#7cb342',
  '#fbe983': '#e4c441', '#fad165': '#f6bf26', '#92e1c0': '#33b679', '#9fe1e7': '#039be5', '#9fc6e7': '#4285f4',
  '#4986e7': '#3f51b5', '#9a9cff': '#7986cb', '#b99aff': '#b39ddb', '#c2c2c2': '#616161', '#cabdbf': '#a79b8e',
  '#cca6ac': '#ad1457', '#f691b2': '#d81b60', '#cd74e6': '#8e24aa', '#a47ae2': '#9e69af',
};
function moderno(hex) {
  const h = String(hex || '').toLowerCase();
  return MODERNO[h] || hex;
}

// Para ver qué colores da Google (en el editor: elige esta función y Ejecutar; sale en el registro)
function probarColores() {
  const desde = new Date(); desde.setHours(0, 0, 0, 0);
  const hasta = new Date(desde.getTime() + DIAS * 24 * 3600 * 1000);
  const cals = calendarios();
  const c = coloresGoogle(cals, desde, hasta);
  cals.forEach((cal) => console.log(cal.getName(), 'CalendarApp', cal.getColor(), 'API', c.calendario[cal.getId()] || '-'));
  Object.keys(c.evento).forEach((k) => console.log('evento', k, c.evento[k]));
  eventos().eventos.forEach((e) => console.log(e.titulo, e.color, e.colorEvento));
}

// La descripción del evento en texto llano y corta (Google la guarda a veces con HTML)
function limpiaNotas(html) {
  return String(html || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 400);
}

// Avisos de AEMET publicados en MeteoAlarm, solo de una zona (p. ej. "Litoral norte de Valencia").
function avisos(zona) {
  const cache = CacheService.getScriptCache();
  const clave = 'avisos:' + zona;
  const guardado = cache.get(clave);
  if (guardado) return JSON.parse(guardado);

  const res = UrlFetchApp.fetch('https://feeds.meteoalarm.org/api/v1/warnings/feeds-spain', { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) return { actualizado: new Date().toISOString(), zona: zona, avisos: [], error: res.getResponseCode() };

  const datos = JSON.parse(res.getContentText());
  const lista = [];
  (datos.warnings || []).forEach((w) => {
    ((w.alert && w.alert.info) || []).forEach((i) => {
      if (i.language !== 'es-ES') return;
      if (!(i.area || []).some((a) => a.areaDesc === zona)) return;
      const param = (nombre) => ((i.parameter || []).find((p) => p.valueName === nombre) || {}).value || '';
      lista.push({
        evento: i.event,
        nivel: param('awareness_level'),
        tipo: param('awareness_type'),
        inicio: i.onset || i.effective,
        fin: i.expires,
      });
    });
  });

  const resultado = { actualizado: new Date().toISOString(), zona: zona, avisos: lista };
  cache.put(clave, JSON.stringify(resultado), 600); // 10 minutos
  return resultado;
}

// Última imagen del radar regional de AEMET OpenData, como data URL (GIF de unos 10 KB).
function radar(codigo) {
  if (!/^[a-z]{2}$/.test(codigo)) return { error: 'radar-desconocido' };
  const cache = CacheService.getScriptCache();
  const clave = 'radar:' + codigo;
  const guardado = cache.get(clave);
  if (guardado) return JSON.parse(guardado);

  const key = PropertiesService.getScriptProperties().getProperty('AEMET_KEY');
  if (!key) return { error: 'sin-clave' };
  const pide = (url) => UrlFetchApp.fetch(url, { headers: { api_key: key }, muteHttpExceptions: true });

  const r1 = pide('https://opendata.aemet.es/opendata/api/red/radar/regional/' + codigo);
  if (r1.getResponseCode() !== 200) return { error: 'aemet-' + r1.getResponseCode() };
  const j = JSON.parse(r1.getContentText());
  if (j.estado !== 200 || !j.datos) return { error: 'aemet-' + j.estado, descripcion: j.descripcion };

  const r2 = pide(j.datos);
  if (r2.getResponseCode() !== 200) return { error: 'imagen-' + r2.getResponseCode() };
  const resultado = {
    actualizado: new Date().toISOString(),
    radar: codigo,
    imagen: 'data:image/gif;base64,' + Utilities.base64Encode(r2.getBlob().getBytes()),
  };
  cache.put(clave, JSON.stringify(resultado), 300); // 5 minutos; AEMET publica cada 10
  return resultado;
}

/* ---------- Temperatura medida (Meteoclimatic) ---------- */

// La temperatura grande de la pared sale de un termómetro de verdad cerca de casa: una estación de Meteoclimatic
// (red de estaciones de aficionados, gratis y sin clave; p. ej. ESPVA4600000046021B, Valencia - Caravaca).
// El navegador no puede leer su feed (CORS); el script sí. Se guarda 4 minutos.
function estacion(codigo) {
  if (!/^[A-Z]{5}\d{13}[A-Z]$/.test(codigo)) return { error: 'estacion-desconocida' };
  const cache = CacheService.getScriptCache();
  const clave = 'estacion:' + codigo;
  const guardado = cache.get(clave);
  if (guardado) return JSON.parse(guardado);

  const res = UrlFetchApp.fetch('https://www.meteoclimatic.net/feed/xml/' + codigo, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) return { error: 'meteoclimatic-' + res.getResponseCode() };
  let xml;
  try { xml = res.getContentText('ISO-8859-15'); } catch (err) { xml = res.getContentText(); } // el feed viene en ISO-8859-15
  const dentro = (etiqueta, txt) => {
    const m = new RegExp('<' + etiqueta + '\\b[^>]*>([\\s\\S]*?)</' + etiqueta + '>', 'i').exec(txt || '');
    return m ? m[1].replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '').trim() : '';
  };
  const temperatura = parseFloat(dentro('now', dentro('temperature', xml)).replace(',', '.'));
  const fecha = dentro('pubDate', dentro('station', xml)); // la de la estación (la primera es la del feed, la hora de la consulta)
  const medido = fechaEstacion(fecha);
  const resultado = {
    estacion: codigo,
    nombre: dentro('location', xml),
    temperatura: isFinite(temperatura) ? temperatura : null,
    medido: medido ? medido.toISOString() : null,
    fecha: fecha,
    actualizado: new Date().toISOString(),
  };
  cache.put(clave, JSON.stringify(resultado), 240);
  return resultado;
}

// "Tue, 15 Dec 2026 10:33:00 +0000" (o "15-12-2026 10:33 UTC", como en su web).
function fechaEstacion(txt) {
  const d = new Date(txt);
  if (txt && !isNaN(d.getTime())) return d;
  const m = /(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})\D+(\d{1,2}):(\d{2})/.exec(txt || '');
  return m ? new Date(Date.UTC(+m[3], +m[2] - 1, +m[1], +m[4], +m[5])) : null;
}

// Para probar desde el editor (Ejecutar › probarEstacion): enseña el feed y lo que devolvería la pared.
function probarEstacion() {
  const codigo = 'ESPVA4600000046021B';
  const res = UrlFetchApp.fetch('https://www.meteoclimatic.net/feed/xml/' + codigo, { muteHttpExceptions: true });
  Logger.log(res.getResponseCode() + ' ' + res.getContentText().slice(0, 1500));
  CacheService.getScriptCache().remove('estacion:' + codigo);
  Logger.log(JSON.stringify(estacion(codigo)));
}

/* ---------- Listas "Compra" y "Pared" (Google Tasks) ---------- */

const LISTAS = { compra: 'Compra', pared: 'Pared' };

function listaId(clave) {
  const nombre = LISTAS[clave];
  if (!nombre) throw new Error('lista-desconocida');
  const props = PropertiesService.getScriptProperties();
  const guardada = props.getProperty('LISTA_' + clave);
  if (guardada) return guardada;
  const todas = (Tasks.Tasklists.list({ maxResults: 100 }).items || []);
  const hay = todas.filter((l) => (l.title || '').toLowerCase() === nombre.toLowerCase())[0];
  const id = hay ? hay.id : Tasks.Tasklists.insert({ title: nombre }).id;
  props.setProperty('LISTA_' + clave, id);
  return id;
}

// si la lista se borró desde la app, se busca o se crea otra vez
function conLista(clave, fn) {
  try { return fn(listaId(clave)); } catch (err) {
    PropertiesService.getScriptProperties().deleteProperty('LISTA_' + clave);
    return fn(listaId(clave));
  }
}

function tareas() {
  const listas = {};
  Object.keys(LISTAS).forEach((clave) => {
    const items = conLista(clave, (id) => Tasks.Tasks.list(id, { showCompleted: false, showHidden: false, maxResults: 100 }).items || []);
    listas[clave] = items
      .filter((t) => t.title && t.title.trim() && t.status !== 'completed')
      .sort((a, b) => (a.position < b.position ? -1 : a.position > b.position ? 1 : 0))
      .map((t) => ({ id: t.id, titulo: t.title.trim() }));
  });
  return { actualizado: new Date().toISOString(), listas: listas };
}

function apunta(clave, texto) {
  const limpio = String(texto || '').trim().slice(0, 200);
  if (!limpio) return { error: 'sin-texto' };
  const cosas = clave === 'compra'
    ? limpio.split(/\s*,\s*|\s+y\s+/i).map((t) => t.trim()).filter(Boolean)
    : [limpio];
  const ids = [];
  conLista(clave, (id) => cosas.forEach((c) => ids.push(Tasks.Tasks.insert({ title: c.charAt(0).toUpperCase() + c.slice(1) }, id).id)));
  return { ok: true, apuntado: cosas, ids: ids };
}

/* ---------- Apuntar por voz desde la pared: recordatorios con hora, y deshacer ---------- */

function recuerda(titulo, inicio) {
  const limpio = String(titulo || '').trim().slice(0, 120);
  const cuando = new Date(inicio);
  if (!limpio || isNaN(cuando.getTime())) return { error: 'sin-texto-o-hora' };
  const ev = CalendarApp.getDefaultCalendar().createEvent(limpio, cuando, new Date(cuando.getTime() + 15 * 60 * 1000),
    { description: 'Apuntado desde la pared' });
  ev.removeAllReminders();
  ev.addPopupReminder(0); // el aviso del móvil, justo a esa hora
  return { ok: true, id: ev.getId(), inicio: cuando.toISOString() };
}

function deshaz(tipo, id) {
  if (!id) return { error: 'sin-id' };
  if (tipo === 'evento') {
    const ev = CalendarApp.getEventById(id);
    if (ev) ev.deleteEvent();
    return { ok: true };
  }
  if (!LISTAS[tipo]) return { error: 'lista-desconocida' };
  conLista(tipo, (lista) => Tasks.Tasks.remove(lista, id));
  return { ok: true };
}

/* ---------- Cambiar o borrar un evento desde la pared (toca el evento › ⋯) ---------- */

// El evento de ese día: por id y hora de inicio, así en uno que se repite solo cambia ese día.
function eventoDe(id, inicio) {
  const cuando = new Date(inicio);
  if (!id || isNaN(cuando.getTime())) return null;
  const hasta = new Date(cuando.getTime() + 60 * 1000);
  const cals = CalendarApp.getAllCalendars();
  for (let i = 0; i < cals.length; i++) {
    const ev = cals[i].getEvents(cuando, hasta).filter((e) => e.getId() === id && e.getStartTime().getTime() === cuando.getTime())[0];
    if (ev) return ev;
  }
  return null;
}

function borra(id, inicio) {
  const ev = eventoDe(id, inicio);
  if (!ev) return { error: 'no-encontrado' };
  const titulo = ev.getTitle();
  ev.deleteEvent();
  return { ok: true, titulo: titulo };
}

function cambia(id, inicio, p) {
  const ev = eventoDe(id, inicio);
  if (!ev) return { error: 'no-encontrado' };
  const titulo = String(p.titulo || '').trim().slice(0, 120);
  if (titulo && titulo !== ev.getTitle()) ev.setTitle(titulo);
  if (p.dia) {
    const d = String(p.dia).split('-').map(Number);
    const dias = Math.max(1, Number(p.dias) || 1);
    const desde = new Date(d[0], d[1] - 1, d[2]);
    if (dias === 1) ev.setAllDayDate(desde);
    else ev.setAllDayDates(desde, new Date(d[0], d[1] - 1, d[2] + dias));
  } else if (p.empieza && p.acaba) {
    const empieza = new Date(p.empieza), acaba = new Date(p.acaba);
    if (isNaN(empieza.getTime()) || isNaN(acaba.getTime()) || acaba <= empieza) return { error: 'hora-mal' };
    if (empieza.getTime() !== ev.getStartTime().getTime() || acaba.getTime() !== ev.getEndTime().getTime()) ev.setTime(empieza, acaba);
  }
  return { ok: true, id: ev.getId(), inicio: ev.getStartTime().toISOString() };
}

function hecho(clave, idTarea) {
  conLista(clave, (id) => Tasks.Tasks.patch({ status: 'completed' }, id, idTarea));
  return { ok: true };
}

/* ---------- Cuánto se tarda hasta el próximo evento con lugar ---------- */

const ANDANDO_MAX = 10; // minutos: hasta aquí se va andando (sin mapa ni coche)

function viaje(desde) {
  const m = /^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/.exec(desde || '');
  if (!m) return { error: 'sin-origen' };
  const ahora = new Date(), hasta = new Date(ahora.getTime() + 24 * 3600 * 1000);
  let proximo = null;
  calendarios().forEach((cal) => cal.getEvents(ahora, hasta).forEach((ev) => {
    if (ev.isAllDayEvent() || ev.getStartTime() <= ahora || !(ev.getLocation() || '').trim()) return;
    if (ev.getMyStatus() === CalendarApp.GuestStatus.NO) return;
    if (!proximo || ev.getStartTime() < proximo.getStartTime()) proximo = ev;
  }));
  if (!proximo) return { evento: null };

  const base = { titulo: proximo.getTitle(), inicio: proximo.getStartTime().toISOString(), lugar: proximo.getLocation() };
  const cerca = proximo.getStartTime() - ahora < 90 * 60 * 1000; // falta poco: se mira el tráfico a menudo, y con mapa
  const cache = CacheService.getScriptCache();
  const clave = 'viaje2:' + huella(proximo.getId() + base.inicio + base.lugar + desde);
  const guardado = cache.get(clave + (cerca ? ':ya' : ''));
  if (guardado) return conMapa(JSON.parse(guardado), cerca, clave);

  const coche = ruta(m, base.lugar, Maps.DirectionFinder.Mode.DRIVING);
  if (!coche) return Object.assign(base, { error: 'sin-ruta' });
  let resultado = null;
  if (coche.tramo.distance.value <= 2500) { // cerca de casa: ¿se llega andando?
    const pie = ruta(m, base.lugar, Maps.DirectionFinder.Mode.WALKING);
    const min = pie ? Math.max(1, Math.round(pie.tramo.duration.value / 60)) : 99;
    if (min <= ANDANDO_MAX) resultado = Object.assign(base, { modo: 'pie', min: min, km: km(pie.tramo) });
  }
  if (!resultado) {
    const trafico = coche.tramo.duration_in_traffic; // solo lo da para salidas que aún no han pasado
    resultado = Object.assign(base, { modo: 'coche', min: Math.round((trafico || coche.tramo.duration).value / 60), km: km(coche.tramo) });
    if (trafico) resultado.libre = Math.max(1, Math.round(coche.tramo.duration.value / 60)); // sin tráfico: la pared los compara
    resultado.linea = coche.linea;
  }
  cache.put(clave + (cerca ? ':ya' : ''), JSON.stringify(resultado), cerca ? 230 : 900); // 4 minutos, o 15 si falta mucho
  return conMapa(resultado, cerca, clave);
}

const km = (tramo) => Math.round(tramo.distance.value / 100) / 10;

function huella(texto) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, texto, Utilities.Charset.UTF_8));
}

function ruta(origen, destino, modo) {
  const r = Maps.newDirectionFinder()
    .setOrigin(Number(origen[1]), Number(origen[2]))
    .setDestination(destino)
    .setMode(modo)
    .setLanguage('es')
    .setDepart(new Date(Date.now() + 60 * 1000))
    .getDirections();
  const una = r && r.routes && r.routes[0], tramo = una && una.legs && una.legs[0];
  return tramo ? { tramo: tramo, linea: (una.overview_polyline || {}).points || '' } : null;
}

// Con el dibujo de la ruta (de Google Maps, sin clave), solo en la última hora y media, que es cuando se enseña.
function conMapa(viaje, cerca, clave) {
  const linea = viaje.linea;
  delete viaje.linea; // la pared no la necesita
  if (!cerca || viaje.modo !== 'coche' || !linea) return viaje;
  const cache = CacheService.getScriptCache(), claveMapa = 'mapa:' + huella(clave + linea);
  let mapa = cache.get(claveMapa);
  if (!mapa) {
    try {
      mapa = 'data:image/jpeg;base64,' + Utilities.base64Encode(dibujo(linea).getBytes());
      if (mapa.length < 99000) cache.put(claveMapa, mapa, 3600);
    } catch (err) { console.log('mapa: ' + err); return viaje; } // sin mapa: la pared pone la tarjeta sin él
  }
  viaje.mapa = mapa;
  return viaje;
}

function dibujo(linea) {
  const puntos = Maps.decodePolyline(linea), n = puntos.length;
  const nuevo = () => Maps.newStaticMap().setSize(640, 374).setLanguage('es').setFormat(Maps.StaticMap.Format.JPG)
    .setMarkerStyle(Maps.StaticMap.MarkerSize.SMALL, Maps.StaticMap.Color.BLUE, 'A').addMarker(puntos[0], puntos[1])
    .setMarkerStyle(Maps.StaticMap.MarkerSize.MID, Maps.StaticMap.Color.RED, 'B').addMarker(puntos[n - 2], puntos[n - 1]);
  try { return nuevo().setPathStyle(6, '0x1a73e8ff', '0x00000000').addPath(linea).getBlob(); } // azul, sin relleno
  catch (err) { return nuevo().addPath(linea).getBlob(); }
}

// Para probar desde el editor (Ejecutar › probarViaje): lo que devolvería la pared (el mapa, solo su tamaño).
function probarViaje() {
  const v = viaje('39.4699,-0.3763');
  Logger.log(JSON.stringify(Object.assign({}, v, { mapa: v.mapa ? v.mapa.length + ' letras' : 'sin mapa' })));
}

/* ---------- El saludo del altavoz al llegar a casa ---------- */

const NOMBRE = 'Alex';

function saludo(desde) {
  const t = new Date(), hasta = new Date(t);
  hasta.setHours(0, 0, 0, 0);
  hasta.setDate(hasta.getDate() + 2); // lo que queda de hoy y todo mañana
  const lista = [], vistos = {};
  calendarios().forEach((cal) => {
    const deOtros = /@group\.v\.calendar\.google\.com$/.test(cal.getId()); // festivos y demás: no son cosas suyas
    cal.getEvents(t, hasta).forEach((ev) => {
      if (deOtros || ev.getMyStatus() === CalendarApp.GuestStatus.NO) return;
      const dia = ev.isAllDayEvent(), inicio = dia ? ev.getAllDayStartDate() : ev.getStartTime(), clave = ev.getTitle() + '|' + inicio.getTime();
      if (vistos[clave]) return; // el mismo evento en dos calendarios
      vistos[clave] = true;
      lista.push({ titulo: ev.getTitle(), inicio: inicio, fin: dia ? ev.getAllDayEndDate() : ev.getEndTime(), todoElDia: dia });
    });
  });
  lista.sort((a, b) => a.inicio - b.inicio);
  let horas = [];
  try { horas = horasDeTiempo(desde); } catch (err) { console.log('saludo, sin tiempo: ' + err); } // sin tiempo, se dice lo demás
  return { frase: fraseSaludo(t, lista, horas) };
}

// [{ t: Date, siente: °C, lluvia: %, mm, grados, codigo, racha: km/h }], de Open-Meteo.
function horasDeTiempo(desde) {
  if (!/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(desde || '')) return [];
  const donde = desde.split(',').map((x) => Number(x).toFixed(2)); // con dos decimales basta, y no se manda dónde está la casa
  const cache = CacheService.getScriptCache(), clave = 'horas2:' + donde.join(',');
  let texto = cache.get(clave);
  if (!texto) {
    const r = UrlFetchApp.fetch('https://api.open-meteo.com/v1/forecast?latitude=' + donde[0] + '&longitude=' + donde[1] +
      '&hourly=apparent_temperature,precipitation_probability,precipitation,temperature_2m,weather_code,wind_gusts_10m&forecast_days=3&timeformat=unixtime&timezone=Europe%2FMadrid', { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) throw new Error('tiempo-' + r.getResponseCode());
    texto = r.getContentText();
    cache.put(clave, texto, 900);
  }
  const h = JSON.parse(texto).hourly;
  return h.time.map((x, i) => ({ t: new Date(x * 1000), siente: h.apparent_temperature[i], lluvia: h.precipitation_probability[i] || 0, mm: h.precipitation[i] || 0,
    grados: h.temperature_2m[i], codigo: h.weather_code[i], racha: h.wind_gusts_10m[i] || 0 }));
}

const MISMO_DIA = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const HORA_MS = 3600000;

// "a las 7 y media de la tarde", como lo diría una persona.
function horaHablada(d) {
  const m = d.getMinutes(), h = d.getHours();
  const doce = (x) => x % 12 || 12;
  const parte = h < 6 ? 'de la madrugada' : h < 12 ? 'de la mañana' : h < 14 ? 'del mediodía' : h < 21 ? 'de la tarde' : 'de la noche';
  const menos = m > 30 && m % 5 === 0, hora = doce(menos ? h + 1 : h);
  const min = { 0: '', 15: ' y cuarto', 30: ' y media', 45: ' menos cuarto' }[m];
  return (hora === 1 ? 'a la 1' : 'a las ' + hora) + (min !== undefined ? min : menos ? ' menos ' + (60 - m) : ' y ' + m) + ' ' + parte;
}

// El título como se lee en voz alta: sin emojis ni símbolos.
function tituloHablado(x) {
  const limpio = String(x || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '').replace(/<+[-/]*>+|[|/•·]+/g, ', ').replace(/\s+,/g, ',').replace(/\s+/g, ' ').replace(/^[\s,.]+|[\s,.]+$/g, '');
  return limpio || 'una cosa sin título';
}

function seguidas(partes) {
  const u = partes[partes.length - 1];
  return partes.length < 2 ? u || '' : partes.slice(0, -1).join('; ') + (/^h?i(?!e)/i.test(u) ? '; e ' : '; y ') + u;
}

const MOJA = (x) => x.lluvia >= 50 || x.mm >= 0.3; // lo mismo que en la pared

// El cielo de unas horas, por mayoría: 'sol' | 'sol y nubes' | 'nublado' | 'niebla'; la lluvia se dice aparte.
function cielo(horas) {
  const cuenta = {};
  horas.forEach((x) => { const c = x.codigo, k = c <= 1 ? 'sol' : c === 2 ? 'sol y nubes' : c === 45 || c === 48 ? 'niebla' : 'nublado'; cuenta[k] = (cuenta[k] || 0) + 1; });
  return Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a])[0] || '';
}

// "Hoy hará sol, con 17 grados de máxima." Por la mañana, antes de la agenda. '' si no se sabe el tiempo.
function tiempoDeHoy(t, horas) {
  const dia = horas.filter((x) => MISMO_DIA(x.t, t) && x.t.getHours() >= Math.max(8, t.getHours()) && x.t.getHours() <= 21 && x.grados != null);
  if (!dia.length) return [];
  const am = cielo(dia.filter((x) => x.t.getHours() < 14)), pm = cielo(dia.filter((x) => x.t.getHours() >= 14 && x.t.getHours() < 20));
  const solo = { sol: 'hará sol', 'sol y nubes': 'habrá sol y nubes', nublado: 'estará nublado', niebla: 'habrá niebla' };
  const max = Math.round(Math.max.apply(null, dia.map((x) => x.grados)));
  const frases = ['Hoy ' + (!am || !pm || am === pm ? solo[pm || am] : 'habrá ' + (am === 'nublado' ? 'nubes' : am) + ' por la mañana y ' + (pm === 'nublado' ? 'nubes' : pm) + ' por la tarde') +
    ', con ' + max + (Math.abs(max) === 1 ? ' grado' : ' grados') + ' de máxima.'];
  const moja = dia.filter(MOJA)[0], siente = Math.max.apply(null, dia.filter((x) => x.siente != null).map((x) => x.siente));
  const abrigo = siente <= 9 ? 'abrígate bien' : siente <= 15 ? 'coge chaqueta' : '';
  if (moja) frases.push('Coge paraguas' + (abrigo ? ' y ' + abrigo.replace(/^coge /, '') : '') + ', que ' + (moja.t <= t ? 'está para llover' : 'puede llover ' + horaHablada(moja.t).replace(/^a /, 'hacia ')) + '.');
  else if (abrigo) frases.push('Si sales, ' + abrigo + '.');
  if (dia.some((x) => x.racha >= 50)) frases.push('Ojo, que habrá rachas de viento fuertes.');
  return frases;
}

// Todo lo que decide qué se dice. eventos: [{ titulo, inicio, fin, todoElDia }] por orden; horas: las de horasDeTiempo.
function fraseSaludo(t, eventos, horas) {
  const h = t.getHours(), manana = new Date(t);
  manana.setDate(manana.getDate() + 1);
  const dice = (e) => tituloHablado(e.titulo) + ' ' + horaHablada(e.inicio);
  const hoy = eventos.filter((e) => !e.todoElDia && e.inicio > t && MISMO_DIA(e.inicio, t));
  const deManana = eventos.filter((e) => !e.todoElDia && MISMO_DIA(e.inicio, manana));
  const enteros = eventos.filter((e) => e.todoElDia && e.inicio <= t && e.fin > t);
  const frases = [(h >= 5 && h < 13 ? 'Buenos días, ' : 'Hola, ') + NOMBRE + '.'];

  const despertar = h >= 5 && h < 13 ? tiempoDeHoy(t, horas) : []; // por la mañana (el despertador, o al volver), el tiempo de todo el día
  Array.prototype.push.apply(frases, despertar);

  // hoy
  if (hoy.length) {
    const partes = hoy.slice(0, 3).map(dice), mas = hoy.length - 3;
    if (mas > 0) partes.push(mas === 1 ? 'una cosa más' : mas + ' cosas más');
    frases.push((h < 13 ? 'Hoy tienes ' : 'Hoy te queda' + (hoy.length > 1 ? 'n ' : ' ')) + seguidas(partes) + '.');
  } else frases.push(h < 13 ? 'Hoy no tienes nada en el calendario.' : 'Hoy ya no te queda nada.');
  if (enteros.length) frases.push('Para todo el día tienes apuntado: ' + seguidas(enteros.slice(0, 2).map((e) => tituloHablado(e.titulo))) + '.');

  // si va a salir: hasta que acabe lo último de hoy; si no le queda nada, las próximas cuatro horas (y de noche, ya no)
  const fin = despertar.length ? 0 : hoy.length ? Math.max.apply(null, hoy.map((e) => e.fin.getTime())) : h < 21 && h >= 5 ? t.getTime() + 4 * HORA_MS : 0;
  const luego = horas.filter((x) => x.t.getTime() > t.getTime() - HORA_MS && x.t.getTime() <= fin);
  if (luego.length) {
    const lluvia = luego.filter(MOJA)[0];
    const frio = luego.filter((x) => x.siente != null).reduce((a, x) => (!a || x.siente < a.siente ? x : a), null), ahora = luego[0].siente;
    const abrigo = frio && (frio.siente <= 9 && (hoy.length || ahora - frio.siente >= 4) ? 'abrígate' : frio.siente <= 15 && ahora - frio.siente >= 4 ? 'coge chaqueta' : '');
    const grados = frio && Math.round(frio.siente), sensacion = 'que la sensación será de ' + grados + (Math.abs(grados) === 1 ? ' grado' : ' grados');
    const si = h < 13 ? 'Si sales, ' : 'Si vuelves a salir, ';
    const cuando = lluvia && (lluvia.t <= t ? 'que está para llover' : 'que puede llover ' + horaHablada(lluvia.t).replace(/^a /, 'hacia '));
    if (lluvia) frases.push(si + 'coge paraguas, ' + cuando + '.' + (abrigo ? ' Y ' + abrigo + ', ' + sensacion + '.' : ''));
    else if (abrigo) frases.push(si + abrigo + ', ' + sensacion + '.');
  }

  // mañana: por la noche, o si hoy ya no queda nada
  if (h >= 19 || !hoy.length) {
    if (deManana.length) {
      const resto = deManana.length - 1;
      frases.push('Mañana ' + (resto ? 'lo primero es ' : 'tienes ') + dice(deManana[0]) + (resto ? ', y luego ' + (resto === 1 ? 'una cosa más' : resto + ' cosas más') : '') + '.');
    }
    const moja = h >= 19 && horas.filter((x) => MISMO_DIA(x.t, manana) && x.t.getHours() >= 7 && x.lluvia >= 60)[0];
    if (moja) frases.push('Y mañana puede llover ' + horaHablada(moja.t).replace(/^a /, 'desde ') + ': deja el paraguas a mano.');
  }
  return frases.join(' ');
}

// Para probar desde el editor (Ejecutar › probarSaludo): lo que diría ahora mismo.
function probarSaludo() { Logger.log(saludo('39.47,-0.38').frase); }

/* ---------- Las luces de casa (Home Assistant) ---------- */

// La pared nunca habla con Home Assistant: lo hace el script, y la dirección y la clave se quedan en sus propiedades.
function casa(camino, cuerpo) {
  const props = PropertiesService.getScriptProperties();
  const url = String(props.getProperty('HA_URL') || '').trim().replace(/\/+$/, ''), clave = String(props.getProperty('HA_TOKEN') || '').trim();
  if (!url || !clave) throw new Error('sin-casa');
  const r = UrlFetchApp.fetch(url + '/api/' + camino, {
    method: cuerpo ? 'post' : 'get', contentType: 'application/json', payload: cuerpo ? JSON.stringify(cuerpo) : undefined,
    headers: { Authorization: 'Bearer ' + clave }, muteHttpExceptions: true,
  });
  if (r.getResponseCode() !== 200 && r.getResponseCode() !== 201) throw new Error('casa-' + r.getResponseCode());
  return JSON.parse(r.getContentText() || '[]');
}

// Todo lo que se puede encender: luces, enchufes y teles. Sale solo en cuanto se añade a Home Assistant, con su nombre y su
// habitación. Lo que se oculta allí (la entidad › engranaje › Visible) no sale aquí.
const PLANTILLA = `{% set ns = namespace(l=[]) %}
{%- for s in states.light | list + states.switch | list + states.media_player | list if not is_hidden_entity(s.entity_id) -%}
{%- set ns.l = ns.l + [{'id': s.entity_id, 'nombre': s.name, 'estado': s.state, 'sala': area_name(s.entity_id), 'aparato': device_id(s.entity_id),
 'clase': s.attributes.get('device_class'), 'puede': s.attributes.get('supported_features', 0) | int(0), 'grupo': s.attributes.get('is_hue_group', false)}] -%}
{%- endfor %}{{ ns.l | to_json }}`;
const NO_SON = /\bdnd\b|\bautomation\b|automatizaci[oó]n|no molestar|do not disturb|indicador|indicator|segment[o]? \d|pre-?release|beta|bloqueo|child lock/i; // ajustes de los aparatos, no aparatos
const LAMPARA = /\b(luz|luces|l[aá]mparas?|bombillas?|focos?|flexos?|leds?|guirnaldas?|navidad|[aá]rbol|apliques?|light|lamp)\b/i;

function aparatosDeCasa() {
  let todo;
  try { todo = casa('template', { template: PLANTILLA }); } catch (err) { // sin permiso para plantillas: sin habitaciones ni ocultos
    if (!/^casa-4(00|01|03|04)$/.test(err.message) || err.message === 'casa-401') throw err;
    todo = casa('states').filter((x) => /^(light|switch|media_player)\./.test(x.entity_id)).map((x) => { const t = x.attributes || {}; return { id: x.entity_id, nombre: t.friendly_name, estado: x.state, clase: t.device_class, puede: t.supported_features || 0, grupo: t.is_hue_group }; });
  }
  const es = (x, tipo) => x.id.indexOf(tipo + '.') === 0;
  const reales = todo.filter((x) => !x.grupo && !NO_SON.test(x.nombre || '')); // Meross pone una luz «Dnd» a cada enchufe, y Hue sus automatizaciones como interruptores
  const conLuz = {}; reales.forEach((x) => { if (x.aparato && !es(x, 'switch')) conLuz[x.aparato] = true; });
  return reales.filter((x) => {
    if (es(x, 'media_player')) return x.clase === 'tv' && (x.puede & 128) > 0 && (x.puede & 256) > 0; // las que se dejan encender y apagar
    return es(x, 'light') || !(x.aparato && conLuz[x.aparato]); // el interruptor de algo que ya es una luz no se repite
  }).map((x) => ({
    id: x.id, nombre: String(x.nombre || x.id.split('.')[1].replace(/_/g, ' ')).trim(), sala: x.sala || null,
    tipo: es(x, 'media_player') ? 'tele' : es(x, 'light') || LAMPARA.test(x.nombre || '') ? 'luz' : 'enchufe',
    on: !/^(off|unavailable|unknown|standby)$/.test(x.estado), ok: x.estado !== 'unavailable',
  }));
}

function luces() {
  const cache = CacheService.getScriptCache(), guardado = cache.get('luces');
  if (guardado) return JSON.parse(guardado);
  const todo = aparatosDeCasa(), orden = { luz: 0, tele: 1, enchufe: 2 };
  // HA_LUCES, si se quiere elegir a mano: "light.salon=Salón, switch.lampara=Lámpara"
  const elegidas = String(PropertiesService.getScriptProperties().getProperty('HA_LUCES') || '').split(',')
    .map((x) => x.split('=').map((y) => y.trim())).filter((x) => /^(light|switch|media_player)\.[a-z0-9_]+$/.test(x[0]));
  const lista = elegidas.length
    ? elegidas.map((x) => { const e = todo.filter((y) => y.id === x[0])[0] || { id: x[0], nombre: x[0].split('.')[1].replace(/_/g, ' '), sala: null, tipo: 'luz', on: false, ok: false }; return Object.assign({}, e, x[1] ? { nombre: x[1] } : {}); })
    : todo.sort((a, b) => orden[a.tipo] - orden[b.tipo] || (a.sala || 'zz').localeCompare(b.sala || 'zz') || a.nombre.localeCompare(b.nombre));
  const resultado = { actualizado: new Date().toISOString(), luces: lista.slice(0, 40) };
  cache.put('luces', JSON.stringify(resultado), 12); // la tele y el iPad preguntan cada 20 segundos: se comparte la respuesta
  return resultado;
}

// Solo se puede tocar lo que está en la lista, nunca otra cosa de la casa. "todas": las luces. "casa": las luces y la tele.
function luz(id, pon) {
  if (pon !== 'on' && pon !== 'off') return { error: 'pon-on-u-off' };
  const cuales = luces().luces.filter((l) => (id === 'todas' ? l.tipo === 'luz' : id === 'casa' ? l.tipo !== 'enchufe' : l.id === id)).map((l) => l.id);
  if (!cuales.length) return { error: 'luz-desconocida' };
  casa('services/homeassistant/turn_' + pon, { entity_id: cuales });
  CacheService.getScriptCache().remove('luces');
  return { ok: true, luces: cuales, pon: pon };
}

// Para probar desde el editor (Ejecutar › probarLuces): qué sale en la pared, y qué hay que se haya quedado fuera.
function probarLuces() {
  CacheService.getScriptCache().remove('luces');
  const r = intenta(luces);
  if (r.error) { Logger.log('Sin luces: ' + r.error); return; }
  Logger.log('En la pared:\n' + r.luces.map((l) => [l.tipo, l.sala || '-', l.nombre, l.id, l.on ? 'encendida' : l.ok ? 'apagada' : 'no responde'].join(' | ')).join('\n'));
  const dentro = r.luces.map((l) => l.id);
  Logger.log('Fuera:\n' + casa('states').filter((x) => /^(light|switch|media_player)\./.test(x.entity_id) && dentro.indexOf(x.entity_id) < 0)
    .map((x) => x.entity_id + ' | ' + ((x.attributes && x.attributes.friendly_name) || '') + ' | ' + x.state).join('\n'));
}

/* ---------- Spotify: permiso una vez, luego tokens de 1 hora para la pared ---------- */

const SPOTIFY_PERMISOS = 'user-read-currently-playing user-read-playback-state user-modify-playback-state';

function spotifyDatos() {
  const props = PropertiesService.getScriptProperties();
  return { id: props.getProperty('SPOTIFY_ID'), secreto: props.getProperty('SPOTIFY_SECRET'), props: props };
}

function spotifyConectar() {
  const d = spotifyDatos();
  if (!d.id || !d.secreto) return pagina('Faltan SPOTIFY_ID y SPOTIFY_SECRET en las propiedades del script.');
  const url = 'https://accounts.spotify.com/authorize?client_id=' + encodeURIComponent(d.id) +
    '&response_type=code&redirect_uri=' + encodeURIComponent(ScriptApp.getService().getUrl()) +
    '&scope=' + encodeURIComponent(SPOTIFY_PERMISOS) + '&state=pared-spotify&show_dialog=true';
  return HtmlService.createHtmlOutput('<div style="font:20px -apple-system,sans-serif;margin:40px">' +
    '<p><a href="' + url + '" target="_top">Conectar Spotify con la pared</a></p>' +
    '<p style="font-size:15px;color:#555">Si Spotify dice que la Redirect URI no es válida, en su panel pon exactamente:<br>' +
    ScriptApp.getService().getUrl() + '</p></div>');
}

function spotifyPide(campos) {
  const d = spotifyDatos();
  const res = UrlFetchApp.fetch('https://accounts.spotify.com/api/token', {
    method: 'post',
    payload: campos,
    headers: { Authorization: 'Basic ' + Utilities.base64Encode(d.id + ':' + d.secreto) },
    muteHttpExceptions: true,
  });
  return { codigo: res.getResponseCode(), datos: JSON.parse(res.getContentText() || '{}'), props: d.props };
}

function spotifyVuelta(code) {
  const r = spotifyPide({ grant_type: 'authorization_code', code: code, redirect_uri: ScriptApp.getService().getUrl() });
  if (r.codigo !== 200 || !r.datos.refresh_token) return pagina('Spotify no ha dado permiso (' + r.codigo + ').');
  r.props.setProperty('SPOTIFY_REFRESH', r.datos.refresh_token);
  CacheService.getScriptCache().remove('spotify:token');
  return pagina('Spotify conectado. Ya puedes cerrar esta pestaña.');
}

function spotifyToken() {
  const cache = CacheService.getScriptCache();
  const guardado = cache.get('spotify:token');
  if (guardado) return JSON.parse(guardado);
  const d = spotifyDatos();
  const refresh = d.props.getProperty('SPOTIFY_REFRESH');
  if (!d.id || !d.secreto || !refresh) return { error: 'sin-conectar' };
  const r = spotifyPide({ grant_type: 'refresh_token', refresh_token: refresh });
  if (r.codigo !== 200 || !r.datos.access_token) return { error: 'spotify-' + r.codigo };
  if (r.datos.refresh_token) r.props.setProperty('SPOTIFY_REFRESH', r.datos.refresh_token);
  const resultado = { access_token: r.datos.access_token, expires_in: 3000 };
  cache.put('spotify:token', JSON.stringify(resultado), 3000); // 50 minutos
  return resultado;
}
