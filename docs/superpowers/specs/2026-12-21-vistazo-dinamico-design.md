# Vistazo dinámico — design

## Intent
Vistazo is the wall Alex keeps (TV in the living room, iPad in the kitchen). It showed too much at once and its cards
were fixed. The new one shows only what matters now and shares out the room, so no card is ever empty. Approved in chat
on 21 Dec 2026 on the mock-up "Pared dinámica de la tele" (backgrounds of soft colour, round lights).

## Goals
- The clock and the weather never move. The rest is composed again each time from what there is to say:
  1. top: only what is urgent (leave within the hour, an orange or red warning, a reminder that is due);
  2. the day line (tomorrow's from 19 h when today has nothing left), what is past shrinks to a stub;
  3. agenda + a column with lists, music, price and lights, growing until the screen is full.
- A place up to 10 min away on foot is walked to: no map, no car, but "Sal en…" stays.
- Backgrounds: blurred colours by the real sun times and the weather. Cards always the same dark blue.
- Sea: today's until 12:00, tomorrow's after. Electricity always in green, amber and red.
- Nothing Vistazo did is lost: tap to open a card, edit events, tick lists, Apuntar (iPad), Christmas, night screen.

## Non-goals
- The other designs (v1, v2, Horizonte) stay as they are.

## Approaches
1. **A separate stage (own CSS and modules) scaled to the screen, inside `#v5`** — chosen. One design for both screens,
   its own proportions for 16:9 and 4:3, and it keeps clear of the TV build's px scaling and gap emulation.
2. Restyle the old rows in place — the fixed grid is exactly what had to go.

## Parts
- `js/board.js` — pure rules: state in, what to show out. Tested in node.
- `js/boardlayout.js` — measures and shares out the room. `js/boarddraw.js` — the HTML of each card.
- `css/board.css` — not processed by the TV build, so only what Chrome 69 knows (no flex gap, inset, clamp, :is).
- `js/lights.js` — the lights, through the Google script (`?luces=1`, `?luz=…`), which talks to Home Assistant. The
  address and the key live in the script's properties, never here. No answer yet: no lights card.
- `docs/pared-calendario.gs` — walking time, Google's map of the route, traffic, and the lights.

## Going back
Branch `vistazo-2026-12-21` holds the wall as it was before this.
