# iPad Wall — design (short)

## Intent
Alex's iPad 7th gen (10.2", 1080×810 CSS px landscape, latest iPadOS it supports) is always plugged in.
He wants a glanceable wall screen, not a smart-home controller: is it raining, what's the weather
tomorrow, photos rotating in the background. "Don't overcomplicate it."

## Goals (v1, approved in chat)
- Big clock and date
- Weather: now, rain in the next hour, the next few hours, tomorrow, the week
- Sunrise/sunset (he watches sunsets from a west-facing flat) and moon phase
- Background photos that rotate
- Night mode so the screen doesn't light up the room

## Non-goals
- House controls (maybe later; Samsung TV via SmartThings is possible without extra hardware)
- Raspberry Pi or any server
- Google Photos auto-sync: since 31 Mar 2025 the Library API can't read a user's library, and Picker
  API image bytes need an auth header that a static page can't send to `<img>` (and CORS blocks fetch).

## Approaches considered
1. **Static web app on GitHub Pages, photos stored on the iPad (IndexedDB)** — chosen. No server, free,
   public repo carries no personal data.
2. Google Photos Picker + server proxy — needs Google Cloud OAuth setup and a backend. Too much.
3. Home Assistant on a Pi — ruled out by Alex.

## Decisions
- Plain HTML/CSS/ES modules, no build step. Weather from Open-Meteo (free, no key).
- Photos: native iPad picker (`<input type=file multiple>`), downscaled to ≤2160 px JPEG, kept in
  IndexedDB, `navigator.storage.persist()`. Google Photos users save a batch to the iPad, add them, then
  can delete them from the camera roll.
- Location chosen in settings (city search via Open-Meteo geocoding). Default Valencia, so the public
  repo doesn't contain his home town.
- Without photos the background is the sky colour for the real sun position at his location.
- Night mode on a schedule (default 23:30–07:30): black screen, dim clock; tap wakes it for a minute.
- Keep awake with Screen Wake Lock where supported; hourly reload to pick up updates (skipped while settings are open).
- Add to Home Screen → full-screen app (manifest + apple meta tags).

## Left to the builder
Visual design, copy, exact layout for 1080×810 landscape (portrait must still work).
