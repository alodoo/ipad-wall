import { moonLitPath } from './moon.js';

const wrap = (inner) =>
  `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const sun = '<circle cx="16" cy="16" r="5.5"/><path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M7.2 24.8l2.1-2.1M22.7 9.3l2.1-2.1"/>';
const cloud = '<path d="M9.5 24h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 15.2 4.4 4.4 0 0 0 9.5 24z"/>';
const moon = '<path d="M21.5 20.5A9 9 0 0 1 13 6a9.5 9.5 0 1 0 12.4 12.4 9 9 0 0 1-3.9 2.1z"/>';

const ICONS = {
  sun: wrap(sun),
  moon: wrap(moon),
  partly: wrap('<circle cx="11.5" cy="11" r="4"/><path d="M11.5 3.5v1.6M4 11h1.6M6.2 5.7l1.1 1.1M16.8 5.7l-1.1 1.1"/><path d="M12 26h11a4.3 4.3 0 0 0 .5-8.56A6 6 0 0 0 12.3 18.4 3.8 3.8 0 0 0 12 26z"/>'),
  'partly-night': wrap('<path d="M15 11.5A5.5 5.5 0 0 1 9.8 4.6a6 6 0 1 0 7.5 7.5 5.5 5.5 0 0 1-2.3-.6z"/><path d="M12 26h11a4.3 4.3 0 0 0 .5-8.56A6 6 0 0 0 12.3 18.4 3.8 3.8 0 0 0 12 26z"/>'),
  cloud: wrap(cloud),
  fog: wrap('<path d="M6 12h20M4 17h24M7 22h18"/>'),
  rain: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M11 23l-1.5 3.5M16.5 23L15 26.5M22 23l-1.5 3.5"/>'),
  snow: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M11 23.5h.01M16 26h.01M21 23.5h.01" stroke-width="2.6"/>'),
  sunset: wrap('<path d="M4 22h24M8.5 22a7.5 7.5 0 0 1 15 0M16 6v6M12.5 9.5 16 13l3.5-3.5M5 16.5l1.8.8M27 16.5l-1.8.8M9.2 11.5l1.3 1.3M22.8 11.5l-1.3 1.3"/>'),
  sunrise: wrap('<path d="M4 22h24M8.5 22a7.5 7.5 0 0 1 15 0M16 13V7M12.5 9.5 16 6l3.5 3.5M5 16.5l1.8.8M27 16.5l-1.8.8M9.2 11.5l1.3 1.3M22.8 11.5l-1.3 1.3"/>'),
  storm: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M16.5 20l-3 5h4l-2.5 4.5"/>'),
};

export function icon(kind) {
  return ICONS[kind] ?? ICONS.cloud;
}

/** Moon drawn with its real phase. */
export function moonIcon(fraction) {
  const r = 11;
  return `<svg viewBox="-1 -1 24 24" aria-hidden="true">
    <circle cx="${r}" cy="${r}" r="${r}" fill="rgba(251,250,247,0.16)" stroke="rgba(251,250,247,0.5)" stroke-width="1"/>
    <path d="${moonLitPath(fraction, r)}" fill="#f4ecd8"/>
  </svg>`;
}
