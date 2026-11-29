// Which animation to show for the current weather. Pure data, so it can be tested.

const T = (top, bottom, a) => ({ top, bottom, a });

const BLANK = {
  name: 'nada', night: false, sun: false, stars: false, shooting: false,
  clouds: { count: 0, tone: 'white', cover: 0.5, deck: false, speed: 1 },
  rain: 0, snow: 0, fog: false, bolts: null, tint: null, event: null,
};

// tint = colour laid over the sky so every kind of weather looks different at a glance
const PRESET = {
  sol: { sun: true, tint: T('#2a74c6', '#8ec6ee', 0.32) },
  'sol-nubes': { sun: true, clouds: { count: 5, tone: 'white', cover: 0.52 }, tint: T('#3479c0', '#9ccbea', 0.22) },
  nublado: { clouds: { count: 11, tone: 'grey', cover: 0.74, deck: true }, tint: T('#6d7886', '#a6afba', 0.74) },
  lluvia: { clouds: { count: 11, tone: 'rain', cover: 0.64, deck: true, speed: 1.3 }, rain: 2, tint: T('#3b4554', '#6c7786', 0.76) },
  tormenta: { clouds: { count: 13, tone: 'storm', cover: 0.7, deck: true, speed: 1.8 }, rain: 3, bolts: 'some', tint: T('#1a202c', '#384150', 0.86) },
  'tormenta-electrica': { clouds: { count: 12, tone: 'storm', cover: 0.64, deck: true, speed: 1.5 }, bolts: 'many', tint: T('#1c1930', '#3a344f', 0.86) },
  nieve: { clouds: { count: 8, tone: 'snow', cover: 0.52, deck: true }, snow: 2, tint: T('#8b95a4', '#cad1da', 0.62) },
  niebla: { fog: true, tint: T('#98a1ab', '#c5cbd1', 0.74) },
  estrellas: { stars: true, shooting: true, tint: T('#0b1630', '#1b2b4c', 0.8) },
  // the sky, sun and glow move with the minutes to sunset/sunrise (drawn in ambient.js)
  atardecer: { clouds: { count: 3, tone: 'glow' } },
  amanecer: { clouds: { count: 3, tone: 'glow' } },
};

/** {kind, at} when `now` is in the sunset (−75…+35 min) or sunrise (−35…+50 min) window, else null. */
export function twilightFor(day, now) {
  if (!day) return null;
  const m = 60000, t = now.getTime();
  if (day.sunset && t >= day.sunset - 75 * m && t <= day.sunset.getTime() + 35 * m) return { kind: 'sunset', at: day.sunset.getTime() };
  if (day.sunrise && t >= day.sunrise - 35 * m && t <= day.sunrise.getTime() + 50 * m) return { kind: 'sunrise', at: day.sunrise.getTime() };
  return null;
}

function make(name, night = false, over = {}) {
  const p = PRESET[name] ?? {};
  return {
    ...BLANK, ...p, ...over,
    clouds: { ...BLANK.clouds, ...(p.clouds ?? {}), ...(over.clouds ?? {}) },
    name: PRESET[name] ? name : 'nada',
    night,
  };
}

const DRIZZLE_OR_LIGHT = [51, 53, 55, 56, 57, 61, 66, 80];

/**
 * @param code WMO weather code
 * @param isDay from Open-Meteo
 * @param precip rain now in mm (null = unknown)
 * @param nextHour most rain expected in the next hour in mm (null = unknown)
 */
export function sceneFor(code, isDay = true, precip = null, nextHour = null, twilight = null) {
  if (code == null) return make('nada');
  const night = !isDay;
  if (twilight && (code === 0 || code === 1 || code === 2) && (precip ?? 0) < 0.1) {
    const count = code === 2 ? 5 : code === 1 ? 2 : 0;
    return make(twilight.kind === 'sunset' ? 'atardecer' : 'amanecer', false, { event: twilight, clouds: { count, tone: 'glow' } });
  }
  let s;
  if (code === 0) s = night ? make('estrellas', true) : make('sol');
  else if (code === 1) s = night ? make('estrellas', true) : make('sol', false, { clouds: { count: 2, cover: 0.45 } });
  else if (code === 2) s = night ? make('estrellas', true, { clouds: { count: 4, cover: 0.5 } }) : make('sol-nubes');
  else if (code === 3) s = make('nublado', night);
  else if (code === 45 || code === 48) s = make('niebla', night);
  else if (DRIZZLE_OR_LIGHT.includes(code)) s = make('lluvia', night, { rain: 1 });
  else if (code === 63 || code === 81) s = make('lluvia', night, { rain: 2 });
  else if (code === 65 || code === 67 || code === 82) s = make('lluvia', night, { rain: 3 });
  else if (code === 71 || code === 77 || code === 85) s = make('nieve', night, { snow: 1 });
  else if (code === 73) s = make('nieve', night, { snow: 2 });
  else if (code === 75 || code === 86) s = make('nieve', night, { snow: 3 });
  else if (code === 95 || code === 96 || code === 99) {
    const dry = precip === 0 && (nextHour ?? 0) < 0.1;
    s = make(dry ? 'tormenta-electrica' : 'tormenta', night);
  } else s = make('nublado', night);

  if ((precip ?? 0) >= 0.1 && !s.rain && !s.snow) s = make('lluvia', night, { rain: 1 });
  return s;
}

const ALIAS = { nubes: 'nublado' };

/** Scene for a fixed choice in settings ('off' = no animation). */
export function presetScene(option, now = new Date()) {
  const name = ALIAS[option] ?? option;
  if (!PRESET[name]) return make('nada');
  // previews: sunset 0–30 min ahead, sunrise 0–30 min ago (stable within each half hour)
  const half = 30 * 60000;
  if (name === 'atardecer') return make(name, false, { event: { kind: 'sunset', at: Math.ceil(now / half) * half } });
  if (name === 'amanecer') return make(name, false, { event: { kind: 'sunrise', at: Math.floor(now / half) * half } });
  return make(name, name === 'estrellas');
}

export const sameScene = (a, b) => !!a && !!b && JSON.stringify(a) === JSON.stringify(b);
