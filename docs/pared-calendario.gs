// Pared · calendario y avisos
// Devuelve tus próximos eventos de Google Calendar en JSON para la pantalla de la pared.
// Con ?avisos=<zona> devuelve los avisos de AEMET (vía MeteoAlarm) de esa zona.
// Con ?radar=<código> devuelve la última imagen del radar regional de AEMET (p. ej. "va", Valencia).
//   La clave de AEMET OpenData va en Configuración del proyecto › Propiedades del script › AEMET_KEY.
// Pégalo en https://script.google.com y publícalo como "Aplicación web" (ver docs/calendario.md).

const DIAS = 3;          // hoy y los dos días siguientes
const CALENDARIOS = [];  // vacío = los calendarios que tienes marcados en Google Calendar.
                         // Para elegir: ['Personal', 'Familia']

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.radar) return json(radar(p.radar));
  return json(p.avisos ? avisos(p.avisos) : eventos());
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function eventos() {
  const desde = new Date();
  desde.setHours(0, 0, 0, 0);
  const hasta = new Date(desde.getTime() + DIAS * 24 * 60 * 60 * 1000);

  const calendarios = CalendarApp.getAllCalendars().filter((c) =>
    CALENDARIOS.length ? CALENDARIOS.indexOf(c.getName()) !== -1 : c.isSelected() && !c.isHidden());

  const lista = [];
  calendarios.forEach((cal) => {
    cal.getEvents(desde, hasta).forEach((ev) => {
      if (ev.getMyStatus() === CalendarApp.GuestStatus.NO) return; // invitaciones rechazadas
      const todoElDia = ev.isAllDayEvent();
      lista.push({
        titulo: ev.getTitle(),
        inicio: ev.getStartTime().toISOString(),
        fin: ev.getEndTime().toISOString(),
        todoElDia: todoElDia,
        dia: todoElDia ? Utilities.formatDate(ev.getAllDayStartDate(), cal.getTimeZone(), 'yyyy-MM-dd') : null,
        color: cal.getColor(),
      });
    });
  });

  lista.sort((a, b) => (a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0));
  return { actualizado: new Date().toISOString(), eventos: lista };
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
