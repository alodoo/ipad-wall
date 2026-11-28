// Which animation to show for the current weather. Pure, so it can be tested.

const blank = () => ({
  sun: false, stars: false, clouds: 0, cloudTone: 'light',
  rain: 0, snow: 0, fog: false, lightning: false, name: 'nada',
});

function nameOf(s) {
  if (s.lightning) return 'tormenta';
  if (s.rain) return 'lluvia';
  if (s.snow) return 'nieve';
  if (s.fog) return 'niebla';
  if (s.sun) return 'sol';
  if (s.stars) return 'estrellas';
  if (s.clouds) return 'nubes';
  return 'nada';
}

export function sceneFor(code, isDay = true, precip = 0) {
  const s = blank();
  if (code == null) return s;
  const wet = (level, clouds = 5, tone = 'grey') => { s.rain = level; s.clouds = clouds; s.cloudTone = tone; };
  const cold = (level) => { s.snow = level; s.clouds = 4; s.cloudTone = 'grey'; };

  if (code === 0 || code === 1) {
    if (isDay) s.sun = true; else s.stars = true;
    if (code === 1) s.clouds = 1;
  } else if (code === 2) {
    if (isDay) s.sun = true; else s.stars = true;
    s.clouds = 3;
  } else if (code === 3) {
    s.clouds = 6; s.cloudTone = 'grey';
  } else if (code === 45 || code === 48) {
    s.fog = true;
  } else if ((code >= 51 && code <= 57) || code === 61 || code === 66 || code === 80) {
    wet(1);
  } else if (code === 63 || code === 81) {
    wet(2);
  } else if (code === 65 || code === 67 || code === 82) {
    wet(3, 6, 'dark');
  } else if (code === 71 || code === 77 || code === 85) {
    cold(1);
  } else if (code === 73) {
    cold(2);
  } else if (code === 75 || code === 86) {
    cold(3);
  } else if (code === 95 || code === 96 || code === 99) {
    wet(3, 6, 'dark'); s.lightning = true;
  } else {
    s.clouds = 3; s.cloudTone = 'grey';
  }

  if (precip >= 0.1 && !s.rain && !s.snow) wet(1, Math.max(s.clouds, 4));
  s.name = nameOf(s);
  return s;
}

const PRESETS = {
  sol: [0, true], nubes: [3, true], lluvia: [63, true], tormenta: [95, true],
  nieve: [73, true], niebla: [45, true], estrellas: [0, false],
};

/** Scene for a fixed choice in settings ('off' = no animation). */
export function presetScene(option) {
  const p = PRESETS[option];
  return p ? sceneFor(p[0], p[1]) : blank();
}

export const sameScene = (a, b) => !!a && !!b && JSON.stringify(a) === JSON.stringify(b);
