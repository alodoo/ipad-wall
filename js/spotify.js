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

/** The bigger picture for the music panel, from GET /me/player and /me/player/queue (and the playlist's name). */
export function parseDetails(player, queue, contextName = null) {
  const item = player?.item ?? queue?.currently_playing ?? null;
  const bySize = (imgs) => [...(imgs ?? [])].sort((a, b) => (a.width ?? 0) - (b.width ?? 0));
  const big = bySize(item?.album?.images).pop();
  const small = (imgs) => { const s = bySize(imgs); return (s.find((i) => (i.width ?? 0) >= 60) ?? s[0])?.url ?? null; };
  const ctx = player?.context;
  const fromName = contextName ?? (ctx?.type === 'album' ? item?.album?.name : ctx?.type === 'artist' ? item?.artists?.[0]?.name : null);
  return {
    artBig: big?.url ?? null,
    album: item?.album?.name ?? null,
    year: item?.album?.release_date ? String(item.album.release_date).slice(0, 4) : null,
    device: player?.device?.name ?? null,
    shuffle: !!player?.shuffle_state,
    from: ctx?.type ? { type: ctx.type, name: fromName ?? null } : null,
    next: (queue?.queue ?? []).filter((x) => x?.name).slice(0, 6)
      .map((x) => ({ title: x.name, artist: (x.artists ?? []).map((a) => a.name).filter(Boolean).join(', '), art: small(x.album?.images) })),
  };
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

  async function callUrl(method, url, retry = true) {
    const res = await fetch(url, { method, headers: { Authorization: `Bearer ${await getToken()}` } });
    if (res.status === 401 && retry) { await getToken(true); return callUrl(method, url, false); }
    return res;
  }
  const call = (method, path) => callUrl(method, `${API}${path}`);

  return {
    async nowPlaying() {
      const res = await call('GET', '/currently-playing');
      if (res.status === 204) return null;
      if (!res.ok) throw new Error(`spotify-${res.status}`);
      return parsePlaying(await res.json());
    },
    /** For the music panel: the big cover, album, device, where it plays from and what comes next. */
    async details() {
      const [p, q] = await Promise.all([call('GET', ''), call('GET', '/queue')]);
      const player = p.status === 200 ? await p.json() : null;
      const queue = q.ok ? await q.json() : null;
      let name = null;
      const ctx = player?.context;
      if (ctx?.type === 'playlist' && ctx.uri) {
        try {
          const r = await callUrl('GET', `https://api.spotify.com/v1/playlists/${ctx.uri.split(':').pop()}?fields=name`);
          if (r.ok) name = (await r.json()).name ?? null;
        } catch { /* a private list without that permission: no name */ }
      }
      return parseDetails(player, queue, name);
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
