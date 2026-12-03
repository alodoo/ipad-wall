// What's playing on Spotify, with previous / play-pause / next.
// The Google script keeps the Spotify login (refresh token) and hands out short-lived access tokens;
// the wall then talks to Spotify's Web API directly.

const API = 'https://api.spotify.com/v1/me/player';
export const SHOW_PAUSED_MIN = 10; // keep the strip a while after pausing

/** Playback from GET /me/player/currently-playing, or null when nothing is loaded. */
export function parsePlaying(json, now = Date.now()) {
  const item = json?.item;
  if (!item || !item.name) return null;
  const images = item.album?.images ?? [];
  const art = [...images].sort((a, b) => (a.width ?? 0) - (b.width ?? 0)).find((i) => (i.width ?? 0) >= 120) ?? images[0];
  return {
    playing: !!json.is_playing,
    title: item.name,
    artist: (item.artists ?? []).map((a) => a.name).filter(Boolean).join(', '),
    art: art?.url ?? null,
    progress: Math.max(0, json.progress_ms ?? 0),
    duration: Math.max(1, item.duration_ms ?? 1),
    at: now,
  };
}

/** Show the strip while playing, and for a while after a pause. */
export function showStrip(state, now = Date.now(), pausedAt = null) {
  if (!state) return false;
  if (state.playing) return true;
  return pausedAt != null && now - pausedAt < SHOW_PAUSED_MIN * 60000;
}

/** Position now, moving on from the last poll while playing. */
export function progressAt(state, now = Date.now()) {
  if (!state) return 0;
  const p = state.playing ? state.progress + (now - state.at) : state.progress;
  return Math.min(1, Math.max(0, p / state.duration));
}

export const DEMO = { playing: true, title: 'Canción de ejemplo', artist: 'Artista de ejemplo', art: null, progress: 72000, duration: 214000 };

/** Talks to the script for tokens and to Spotify for playback. */
export function createSpotify(getScriptUrl) {
  let token = null, expires = 0;

  async function getToken(force = false) {
    if (!force && token && Date.now() < expires - 60000) return token;
    const url = getScriptUrl();
    if (!url) throw new Error('sin-script');
    const j = await (await fetch(`${url}?spotify=token`, { cache: 'no-store' })).json();
    if (!j?.access_token) throw new Error(j?.error || 'sin-conectar');
    token = j.access_token;
    expires = Date.now() + (j.expires_in ?? 3600) * 1000;
    return token;
  }

  async function call(method, path, retry = true) {
    const res = await fetch(`${API}${path}`, { method, headers: { Authorization: `Bearer ${await getToken()}` } });
    if (res.status === 401 && retry) { await getToken(true); return call(method, path, false); }
    return res;
  }

  return {
    async nowPlaying() {
      const res = await call('GET', '/currently-playing');
      if (res.status === 204) return null;
      if (!res.ok) throw new Error(`spotify-${res.status}`);
      return parsePlaying(await res.json());
    },
    async control(action) {
      const map = { play: ['PUT', '/play'], pause: ['PUT', '/pause'], next: ['POST', '/next'], prev: ['POST', '/previous'] };
      const [method, path] = map[action] ?? [];
      if (!method) return false;
      const res = await call(method, path);
      return res.ok || res.status === 204;
    },
  };
}
