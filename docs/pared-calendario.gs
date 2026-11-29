// Pared · calendario y avisos
// Devuelve tus próximos eventos de Google Calendar en JSON para la pantalla de la pared.
// Con ?avisos=<zona> devuelve los avisos de AEMET (vía MeteoAlarm) de esa zona.
// Pégalo en https://script.google.com y publícalo como "Aplicación web" (ver docs/calendario.md).

const DIAS = 3;          // hoy y los dos días siguientes
const CALENDARIOS = [];  // vacío = los calendarios que tienes marcados en Google Calendar.
                         // Para elegir: ['Personal', 'Familia']

function doGet(e) {
  const zona = e && e.parameter && e.parameter.avisos;
  return json(zona ? avisos(zona) : eventos());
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
