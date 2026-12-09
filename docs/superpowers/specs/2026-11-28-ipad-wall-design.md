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

## v2 (29 Nov 2026, approved in chat)
- Layout chosen by Alex: fixed weather (clock, now, iOS-style hourly strip with sunrise/sunset slots,
  big "Mañana", next 4 days, sun line) plus one card on the right that rotates every 12 s (tap = next).
  Considered and rejected: two alternating screens; one dense panel (too small to read across a room).
- Cards: sunset quality (cloud layers at sunset), boat day at the Real Club Náutico de Valencia
  (wind/gusts in knots + waves, verde ≤18 kn & ≤1 m, ámbar ≤25 kn & ≤1.8 m), air/UV/pollen,
  planets tonight (astronomy-engine, computed on the iPad), PVPC price with cheapest 2-hour window,
  countdowns entered in settings. Each card can be switched off; the marina is selectable.
- Night mode: the time fills ~94 % of the width (two lines in portrait).
- Hourly reload (not daily) so updates reach the wall within ~1 h.

## v3 (29 Nov 2026)
- Removed the "planets tonight" card (and astronomy-engine); the moon phase moved to the sunset card.
- Boat traffic light: verde ≤ 18 kn gusts and ≤ 0.6 m waves; ámbar ≤ 25 kn and ≤ 1.2 m (builder's call); rojo above.
- Air card has the same traffic lights per row: air (≤40 verde, ≤60 ámbar), UV (<3, <6), pollen (bajo/moderado/alto);
  the headline names whatever is worst.
- Cards can be swiped: left = next, right = previous, tap = next.

## v4 (29 Nov 2026, options chosen in chat)
- Agenda from Google Calendar, always visible in a light panel under the rotating card ("Hoy", "Mañana",
  weekday), as many events as fit, "y N más". Data from an Apps Script web app in Alex's own Google account
  (docs/calendario.md); a direct iCal fetch is blocked by CORS (checked). URL pasted in Ajustes, only stored on the iPad.
- Night mode: under the giant clock, one dim line with the coming day's weather and its first event
  ("Hoy" after midnight, "Mañana" before).

## v5 (29 Nov 2026)
- Advice line for the rest of the day (umbrella / jacket / warm coat / heat / wind), 06–21 h, no umbrella if the rain line already says it.
- Boat card: best green stretch of the day and sea temperature; a coastal warning raises the light and replaces that line.
- Night: next calendar event with day, time and title; the night layer fades out over 20 min after it ends;
  the wall dims gradually (up to 40 % darker) in the 90 min before night mode (setting).
- Sunset/sunrise scenes on clear or partly cloudy days (−75…+35 min / −35…+50 min): sky dusk/dawn colours,
  sun setting onto the hours line in the open sky between clock and card, lit high clouds, horizon glow.
- AEMET warnings via MeteoAlarm, fetched by the same Apps Script (`?avisos=<zona>`, 10-min cache) because the
  feed has no CORS; most severe one shown as a coloured pill (+N), zone selectable.
- `npm run stamp` before each push: versioned JS/CSS so a reload never mixes releases.

## v6 (29 Nov 2026, approved in chat after mockups)
- Night has two views. **Globe** (default): a WebGL Earth on the left (NASA day and city-lights textures,
  real day/night terminator, white dot on the chosen place), clock and night line on the right
  (portrait: globe on top). **Clock**: the existing giant clock.
- Swipe right on the globe view → clock view, the clock grows to fill the screen (FLIP animation);
  swipe left on the clock view → globe view, the clock shrinks back. The last view is remembered.
- Swipe up or down → unlocks to the normal wall for 60 s (any touch extends it). A tap no longer unlocks.
- Hold and drag the globe left/right to turn it; it stays 7 s after release, then turns back to the
  place along the shortest way. (v11: a touch that starts on the globe always turns it; swipes elsewhere switch views or unlock.)
- Globe redraws only when needed (each minute, while dragging, while returning). No WebGL → clock view only.

## v7 (29 Nov 2026)
- No visible reloads: index.html is a small shell that runs the wall (app.html) in a frame. Updates
  (version.json, every 5 min) and the hourly fresh start load a new copy in a hidden frame; it fades in
  only when it reports `wallReady` (weather, photo and, at night, the Earth on screen), carrying on with
  the same card and photo. A copy that never starts is dropped and the old one stays. No swap while the
  wall is being used (settings open or touched in the last 90 s). Changes to the shell itself are picked
  up at night. Opening app.html directly still works on its own (old reload behaviour).

## v8 (29 Nov 2026): rain radar card
- Source: AEMET OpenData regional radar "va" (Cullera), through the user's Apps Script (`?radar=va`), key in
  the script's properties. The 480×530 GIF is read pixel by pixel; echoes are the dBZ legend colours, the
  yellow coast/border lines (same yellow as 48 dBZ) are told apart by their neighbours.
- Calibration (fitted to Natural Earth coast): radar 39.178 N, 0.248 W, 0.992 km/px, disk centre (239.5, 239.7).
- The wall fetches every 5 min and keeps up to 75 min of frames (only the latest picture is published).
- Card: our coastline, home dot, rain loop, nearest rain distance/direction and where it comes from.
  Shown first only when the radar sees rain within 100 km or the forecast has rain in the next 3 h.
  A tap opens AEMET's radar page. Credit "AEMET".

## v9 (3 Dec 2026): "pared útil", as a test layout (`?layout=v2`)
Agreed by voice: weather smaller, more room for daily use. Production layout stays untouched until approved.
- Activation: `index.html?layout=v2` (the shell passes it on) or `app.html?layout=v2`. A small "Versión de prueba" mark.
- Landscape: left = date, clock + current icon + temperature, one short weather line (rain/warning/advice);
  "Próximo": next timed event (title, when, place) with drive time and "sal a las HH:MM" / "Sal ya" (5 min margin);
  the rest of the agenda under it. Right = "Compra" and "Pared" lists (Google Tasks; tap an item to tick it off),
  rotating card under them. Full width: Spotify strip only while something plays (art, song, artist, progress,
  previous / play-pause / next). Bottom: hours line, today + next 2 days in one compact row, the sun line.
- Data, all through the user's Apps Script (keys and tokens never in the repo):
  `?tareas=1`, `?hecho=<id>&lista=<compra|pared>`, `?apunta=<compra|pared>&texto=…` (Siri shortcuts; "compra"
  splits on commas and " y "), `?viaje=1&desde=lat,lon` (Maps DirectionFinder, next event with a place in 24 h),
  `?spotify=conectar|token` + OAuth callback (refresh token in script properties; SPOTIFY_ID/SECRET pasted by the
  user). Events gain `lugar`. The wall calls Spotify's Web API directly with the short-lived access token.
- Portrait: everything stacked; the agenda takes the full width and the lists sit beside the card, at the
  card's height. The lists and the agenda refit (ResizeObserver) whenever their room changes; the lists keep up to
  3 Pared items and give the rest to Compra, with "y N más" for what does not fit.
- Until a source is connected, the test layout shows clearly marked example data ("ejemplo").
- Checks: `tests/ui_v2.py` (old script → examples; updated script → real data, taps reach the script, Spotify
  calls carry the token and retry once on 401; no overlap or cut text in landscape and portrait; normal wall shows
  none of it; the shell keeps `layout=v2`). Siri shortcuts: `docs/siri.md`.
- Night mode, cards, radar unchanged.

## v10 (4 Dec 2026): the new wall goes to production
Approved after mockups. `index.html` / `app.html` show it by default; `?layout=v1` keeps the classic weather wall.
- Calendar as two fixed panels like the lists: "Próximo" (title with time beside it, place, drive line) and the
  rest of the agenda with the day's name beside its first event (fits ~5 events).
- Spotify: a small player under the card in the right column (portrait: its own row), only while playing.
- Sunset card removed: under "Atardecer" the sky's verdict as 4 dots (same 0–4 score) and the visibility at
  sunset hour (Open-Meteo `visibility`); under "Amanecer" tonight's moon (phase, % lit).
- Radar card only when the radar itself sees rain within 100 km (a forecast chance alone no longer adds it).
- Card height 232 px (244 px portrait, half width) so every card fits; no dots.
- Parts the script does not offer yet (lists, drive, music) stay hidden; `?demo=1` fills them with tagged examples.

## v11 (4 Dec 2026): the night globe turns like a ball
- A touch that starts on the globe turns it from the first pixel, in any direction (trackball: the spot under the
  finger follows it); swipes that start off the globe still switch views (left/right) or unlock (up/down).
- Let go while moving and it keeps spinning, slowing down (speed × e^(−t/1.1 s), capped at 3.2 px/ms); a touch
  stops it. The flick speed comes from the touch events' own timestamps, so a slow frame does not lose it.
- 7 s after it rests it eases back home (quaternion slerp, north up again).
- If frames get slow while it moves, it draws at 70 % resolution until it rests.

## v12 (4 Dec 2026): lists stay in step with the phone
- Compra / Pared are fetched every 30 s while the wall is on show, every 5 min at night or with the screen off,
  at once when the screen becomes visible, and at once on any touch if the last look is older than 10 s.
- Items ticked on the wall stay off it (even if a fetch still lists them) until Google confirms, plus a minute.

## v13 (4 Dec 2026): two fingers on the globe, the song at night
- Two fingers on the night screen (globe view) twist the globe round the middle of the screen and move it with
  their midpoint; a quick twist keeps turning after the fingers leave. Two fingers never unlock or switch views.
  Safari's own pinch/rotate gestures are blocked on the night layer.
- While a song plays, the night line adds "♪ Title · Artist" under the next event, same type as the rest
  (long titles end in "…"). Spotify keeps being polled at night (10 s while playing, 30 s otherwise).

## v14 (4 Dec 2026): the calendar keeps up
- The calendar is fetched every 3 min while the wall is on show (was 10), every 10 min at night or screen off,
  at once when the screen becomes visible, and at once on a touch if the last look is older than 30 s.
  The script does not cache events, so a new event shows within those times.

## v15 (4 Dec 2026): a clearer Próximo
- Label "Próximo · hoy/mañana/el sábado"; then the event's colour dot, its time and title at the same large size;
  the place under it; the drive line; and, under a hairline, "Después" with the next timed event of the same day
  (today only). Both are left out of the agenda card.
- The agenda's today rows are a little bigger. The agenda is fitted after the Próximo card; if not even one event
  fits it says how many there are, or hides, never a cut line.

## v16 (4 Dec 2026): the boat card looks at tomorrow
- Title "Día de barco · mañana"; the large verdict, the gust/wave line and the best window are tomorrow's
  (it is checked the day before). Today stays as one small line ("Hoy: 23 nudos · olas 1 m") while the day is on
  (until 19 h). Coastal warnings raise each day's level; the warning line shows one for tomorrow or, failing that, today.
- The sailboat shows tomorrow's weather (daily WMO code): sun, sun and cloud, clouds, fog banks, cloud with rain,
  cloud with rain and a flashing bolt, cloud with snow — drawn either side of the mast, never over the text.
  The three-day row of dots is gone (today and tomorrow are spelled out).
- v16b: back to the earlier layout, for tomorrow: verdict, gusts/waves, best window and tomorrow's water (13 h),
  or the coastal warning; the three-day traffic light ("Hoy · Mañana · Lun") is back; under it, small,
  "Hoy: rachas 23 kn · olas 1 m · agua 19°" while the day is on. Animations kept.

## v17 (7 Dec 2026): "Horizonte", test layout at `?layout=v3`
- A separate test layout; the default wall and `?layout=v1` are unchanged. The shell passes `layout=v3` on, or
  turns it on by itself when chosen in Ajustes › Diseño de la pared ("Probar Horizonte" / "Volver al diseño actual"),
  kept in localStorage so the installed home-screen app can try it with its own settings.
- One big sky over a horizon that is also a 15-hour timeline (12 h in portrait), starting 2 h before now.
  The sky's colour follows the light (day, dawn, dusk, night from the sun's real altitude) and the current weather
  (clear, clouds, rain, storm with flashes, fog banks, snow; stars at night). Effects move with CSS transforms only and
  pause while the night screen covers the wall; reduced motion stops them.
- The sun is drawn once, on its real path over Valencia (solid where it has been, dotted ahead), veiled by cloud;
  at night the moon on its path, with its phase and % lit. Temperatures run along the horizon with an icon every
  3 hours, rain chances hang under it, sunrise and sunset marks with the sunset's visibility and 4-dot score.
- Top left: date, clock, weather now, one alert line (AEMET warning > rain > radar > serious air > advice).
  Top right: Próximo with drive time and Después, the song with controls. Under the horizon: the week with icons,
  then Agenda | Compra/Pared (tap to tick) | Mar (tomorrow's verdict, details, traffic light) | Luz (24 bars, cheapest).
- Reuses the v2 data (`nextInfo`, `completeItem`, `listData`, `musicAction`, `songNow`) and `boatSummary`; new pure
  helpers in js/horizon.js (sun and moon altitude, window, mood, week row, air line). Font: Archivo (OFL), bundled.

## v18 (7 Dec 2026): Horizonte is the wall
- Saved first: branch `pared-2026-12-07` on GitHub is the app exactly as it was before (commit 92cf25c: the previous
  design by default, Horizonte only at `?layout=v3`). Going back for good = reset `main` to that branch.
- Now: no `?layout` = Horizonte (`?layout=v3` still works). `?layout=v2` = the previous design, kept working;
  Ajustes › Diseño de la pared › "Volver al diseño anterior" stores `ipad-wall:layout = v2` on the iPad and the shell
  loads it ("Usar Horizonte" clears it). `?layout=v1` = the classic weather wall.
- The "Versión de prueba" mark is gone. Under Horizonte the hidden wall stops turning cards and loading photos;
  Ajustes hides what Horizonte does not show (background photos, weather animation, countdowns).

## v19 (7 Dec 2026): the night globe in lines
- New default look for the night globe: coastlines and a 30° grid only, no photos. The lit side is brighter (white
  lines and a faint fill), the dark side dim; the day/night line is real; home is a dot with a ring. The night clock and
  line turn soft white (#a9a7a3 / #848380) with it.
- Ajustes › Modo noche › Bola del mundo: "Líneas, en blanco suave" (default) or "Satélite, como antes" — the WebGL
  photo Earth with the warm brown text, exactly as before. Saved as `night.globe`. Switching swaps the canvas (a canvas
  keeps one kind of drawing); the turn, flick, twist and the way home are shared. Without WebGL, satellite falls back to lines.
- Coastlines: Natural Earth 1:50m land (public domain), simplified to 0.05° and packed in js/world-lines.js
  (21 k points, ~40 KB gzipped) by tools/build-world.mjs. Lines facing away are skipped by a cap test; a frame takes
  about 1 ms on a desktop. The satellite photos are only downloaded when that look is chosen.

## v20 (9 Dec 2026): Horizonte fixes and the boat
- The sun's and moon's paths peak just under the text above them (measured on each draw: the clock block and Próximo),
  every season: the sun no longer covers the alert line. The Próximo dot sits on the first line, level with the time.
- The sailboat from the old boat card sails at the right end of the horizon, past the last hour (the timeline ends
  before it; the horizon turns into its waves). It moves with tomorrow's sea, as before: calm, breeze with gusts, rough
  with a reefed sail. No small sky around it (the big sky shows the weather). Only when the sea card is on.
