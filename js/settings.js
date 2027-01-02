const KEY = 'ipad-wall:settings';

export const DEFAULTS = {
  place: { name: 'Valencia', region: 'Valencia, España', lat: 39.4699, lon: -0.3763 },
  interval: 60,
  ambient: 'auto',
  night: { on: true, from: '23:30', to: '07:30', dim: true, globe: 'lines' }, // globe: 'lines' or 'satellite'
  marina: 'rcnv',
  calendarUrl: '',
  hoyCode: '', // pairs the wall with the workout and the tasks (js/hoy.js)
  warnZone: 'Litoral norte de Valencia',
  events: [],
  cards: { sunset: true, boat: true, air: true, prices: true, countdown: true, radar: true },
};

export function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY)) ?? {};
    return {
      place: s.place ?? DEFAULTS.place,
      interval: Number(s.interval) || DEFAULTS.interval,
      ambient: s.ambient ?? DEFAULTS.ambient,
      night: { ...DEFAULTS.night, ...(s.night ?? {}) },
      marina: s.marina ?? DEFAULTS.marina,
      calendarUrl: typeof s.calendarUrl === 'string' ? s.calendarUrl : '',
      hoyCode: typeof s.hoyCode === 'string' ? s.hoyCode : '',
      warnZone: s.warnZone ?? DEFAULTS.warnZone,
      events: Array.isArray(s.events) ? s.events : [],
      cards: { ...DEFAULTS.cards, ...(s.cards ?? {}) },
    };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

export function saveSettings(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}
