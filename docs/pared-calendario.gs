// Pared · calendario
// Devuelve tus próximos eventos de Google Calendar en JSON para la pantalla de la pared.
// Pégalo en https://script.google.com y publícalo como "Aplicación web" (ver docs/calendario.md).

const DIAS = 3;          // hoy y los dos días siguientes
const CALENDARIOS = [];  // vacío = los calendarios que tienes marcados en Google Calendar.
                         // Para elegir: ['Personal', 'Familia']

function doGet() {
  const desde = new Date();
  desde.setHours(0, 0, 0, 0);
  const hasta = new Date(desde.getTime() + DIAS * 24 * 60 * 60 * 1000);

  const calendarios = CalendarApp.getAllCalendars().filter((c) =>
    CALENDARIOS.length ? CALENDARIOS.indexOf(c.getName()) !== -1 : c.isSelected() && !c.isHidden());

  const eventos = [];
  calendarios.forEach((cal) => {
    cal.getEvents(desde, hasta).forEach((e) => {
      if (e.getMyStatus() === CalendarApp.GuestStatus.NO) return; // invitaciones rechazadas
      const todoElDia = e.isAllDayEvent();
      eventos.push({
        titulo: e.getTitle(),
        inicio: e.getStartTime().toISOString(),
        fin: e.getEndTime().toISOString(),
        todoElDia: todoElDia,
        dia: todoElDia ? Utilities.formatDate(e.getAllDayStartDate(), cal.getTimeZone(), 'yyyy-MM-dd') : null,
        color: cal.getColor(),
      });
    });
  });

  eventos.sort((a, b) => (a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0));
  return ContentService
    .createTextOutput(JSON.stringify({ actualizado: new Date().toISOString(), eventos: eventos }))
    .setMimeType(ContentService.MimeType.JSON);
}
