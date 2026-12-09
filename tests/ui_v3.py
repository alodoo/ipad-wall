"""Browser checks for "Horizonte", the wall (the default; also ?layout=v3).

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v3.py [out-dir]
Cases: a clear morning with everything connected (taps on the lists and the music reach the script), rain at dusk,
a clear night, storm, fog, portrait; the design before it (?layout=v2) and the classic wall (?layout=v1) never show it;
the shell, and Ajustes › "Volver al diseño anterior" and back.
"""
import datetime as dt
import sys

from playwright.sync_api import sync_playwright

import ui
from ui import TZ, CAL_URL, OUT, mock_routes, serve
from ui_v2 import new_script, spotify_api

REGIONS = ['.v3-left', '.v3-right', '.v3-week', '#v3Agenda', '#v3Lists', '#v3Sea', '#v3Power']

# boxes on screen, side by side without overlapping; nothing pokes out of its column or is cut at the bottom
PROBLEMS = """regions => {
  const out = [];
  const vis = (e) => e && !e.hidden && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const boxes = regions.map((s) => [s, document.querySelector(s)]).filter(([, e]) => vis(e))
    .map(([s, e]) => [s, e, e.getBoundingClientRect()]).filter(([, , r]) => r.height > 0);
  for (const [s, , r] of boxes) {
    if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push(`${s} leaves the screen`);
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i][2], b = boxes[j][2];
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 1 && h > 1) out.push(`${boxes[i][0]} overlaps ${boxes[j][0]}`);
  }
  for (const [s, e, r] of boxes) {
    for (const c of e.querySelectorAll('*')) {
      if (!vis(c) || c.closest('svg') && c.tagName.toLowerCase() !== 'svg') continue;
      const q = c.getBoundingClientRect();
      if (!q.width || !q.height) continue;
      const name = `${s} ${c.tagName.toLowerCase()}${c.className && typeof c.className === 'string' ? '.' + c.className.split(' ')[0] : ''}`;
      if (q.right > r.right + 1 || q.left < r.left - 1) out.push(`${name} pokes out sideways`);
      if (s.startsWith('#v3') && q.bottom > r.bottom + 1) out.push(`${name} is cut`);
    }
  }
  return [...new Set(out)];
}"""


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, r = [], {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_page(viewport, when, code=2, layout='', script=True, spotify=True, path='app.html', night=None):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            # the Spotify mock answers 401 once on purpose (an expired token)
            page.on('console', lambda m: m.type == 'error' and 'status of 401' not in m.text and errors.append(f'{viewport} {when:%H:%M}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{viewport} {when:%H:%M}: {e}'))
            page.clock.set_fixed_time(when)
            extra = '' if night is None else f", night: {{ on: {str(night).lower()} }}"
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'{extra}}}))")
            mock_routes(page, when, code=code)
            log, sp_log = [], []
            handler = new_script(log, when) if script else None
            if handler:
                page.route('https://script.google.com/**', handler)
            if spotify:
                h, art = spotify_api(sp_log)
                page.route('https://api.spotify.com/**', h)
                page.route('https://i.scdn.co/**', lambda rt: rt.fulfill(status=200, content_type='image/png', body=art))
            page.goto(base + path + layout)
            if path == 'app.html':
                page.wait_for_function("document.getElementById('temp').textContent !== '--'")
            page.wait_for_timeout(2200)
            return ctx, page, log, sp_log

        # 1. a clear-ish morning, everything connected
        day = dt.datetime(2026, 11, 28, 10, 15, tzinfo=TZ)
        ctx, page, log, sp_log = open_page((1080, 810), day)
        page.screenshot(path=str(OUT / 'v3-day.png'))
        r['day_problems'] = page.evaluate(PROBLEMS, REGIONS)
        r['day_layers'] = page.evaluate("""() => ({
          v3: getComputedStyle(document.getElementById('v3')).display,
          wall: getComputedStyle(document.getElementById('wall')).visibility,
          light: document.getElementById('v3').dataset.light, weather: document.getElementById('v3').dataset.weather })""")
        r['day_clock'] = page.inner_text('#v3Clock')
        r['day_now'] = page.inner_text('#v3Now')
        r['day_alert'] = page.inner_text('#v3Alert')
        r['day_sun'] = page.evaluate("document.querySelectorAll('#v3Scene circle[r=\"15\"]').length")
        r['day_scene_text'] = page.evaluate("[...document.querySelectorAll('#v3Scene text')].map(t => t.textContent)")
        r['day_week'] = page.locator('.v3-day').count()
        r['day_next'] = page.inner_text('#v3Next')
        r['day_music'] = page.inner_text('#v3Music')
        r['day_cols'] = page.evaluate("['v3Agenda','v3Lists','v3Sea','v3Power'].filter(id => !document.getElementById(id).hidden)")
        r['day_agenda'] = page.locator('#v3Agenda .v3-row-title').all_inner_texts()
        r['day_bars'] = page.evaluate("({ n: document.querySelectorAll('#v3Power .v3-bars i').length, cur: document.querySelectorAll('#v3Power .v3-bars i.cur').length })")
        r['day_sea'] = page.inner_text('#v3Sea')
        # tick an item off the list: it goes, and the script is told
        page.click('#v3Lists li[data-id="c1"]')
        page.wait_for_timeout(1600)
        r['day_tick_sent'] = any('hecho=c1' in x for x in log)
        r['day_tick_gone'] = page.locator('#v3Lists li[data-id="c1"]').count() == 0
        # pause the song
        page.click('#v3Music button[data-act="toggle"]')
        page.wait_for_timeout(700)
        r['day_pause_sent'] = any(m == 'PUT' and path.endswith('/pause') for m, path, _ in sp_log)
        # a long title wraps to two lines: the dot stays level with the time, on the first line
        page.evaluate("document.querySelector('.v3-next-title').textContent = 'Dr. Sergey Sukhanov (Alex Lozano Doogan)'")
        page.wait_for_timeout(100)
        r['day_dot'] = page.evaluate("""() => { const c = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return { mid: (b.top + b.bottom) / 2, h: b.height }; };
          const time = document.querySelector('.v3-next-time').getBoundingClientRect(), dot = c('.v3-next-main .v3-dot');
          return { off: Math.round(Math.abs(dot.mid - (time.top + Math.min(time.height, 40) / 2))), lines: Math.round(c('.v3-next-title').h / 30) }; }""")
        # a touch shows the settings button
        page.mouse.click(540, 300)
        page.wait_for_timeout(200)
        r['day_settings_button'] = page.is_visible('#openSettings')
        ctx.close()

        # 2. rain at dusk
        dusk = dt.datetime(2026, 11, 28, 17, 40, tzinfo=TZ)
        ctx, page, *_ = open_page((1080, 810), dusk, code=63)
        page.screenshot(path=str(OUT / 'v3-rain-dusk.png'))
        r['dusk_mood'] = page.evaluate("[document.getElementById('v3').dataset.light, document.getElementById('v3').dataset.weather]")
        r['dusk_rain_fx'] = page.evaluate("[...document.querySelectorAll('#v3Fx .v3-rain')].filter(e => getComputedStyle(e).backgroundImage.startsWith('url(')).length")
        r['dusk_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # 3. a clear night (night screen off, to see the sky)
        night = dt.datetime(2026, 11, 28, 22, 30, tzinfo=TZ)
        ctx, page, *_ = open_page((1080, 810), night, code=0, night=False)
        page.screenshot(path=str(OUT / 'v3-night.png'))
        r['night_mood'] = page.evaluate("[document.getElementById('v3').dataset.light, document.getElementById('v3').dataset.weather]")
        r['night_stars'] = page.locator('#v3Fx .v3-stars circle').count()
        r['night_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # 3a. after 23:30 the night screen covers Horizonte, whose animations pause
        late = dt.datetime(2026, 11, 28, 23, 50, tzinfo=TZ)
        ctx, page, *_ = open_page((1080, 810), late, code=0)
        page.screenshot(path=str(OUT / 'v3-night-screen.png'))
        r['late'] = page.evaluate("({ night: !document.getElementById('night').hidden, resting: document.getElementById('v3').classList.contains('resting'), top: document.elementFromPoint(540, 400).closest('#night') !== null })")
        # the line globe in soft white by default; Ajustes › Bola del mundo › Satélite brings back the photo Earth and the brown
        look = """() => { const c = document.getElementById('globe'), g = window.wallDebug.globe();
          const px = (() => { try { const d = c.getContext('2d')?.getImageData(0, 0, c.width, c.height).data; if (!d) return null;
            let lit = 0; for (let i = 0; i < d.length; i += 16) if (d[i] > 120) lit++; return lit; } catch { return null; } })();
          return { style: g.style, ready: g.ready, clock: getComputedStyle(document.getElementById('nightClock')).color, lit: px }; }"""
        r['globe_lines'] = page.evaluate(look)
        page.screenshot(path=str(OUT / 'v3-night-globe-lines.png'))
        def pick(v):  # as on the iPad: open Ajustes, choose, close
            page.evaluate("document.getElementById('openSettings').click()")
            page.wait_for_timeout(400)
            page.evaluate("v => { const s = document.getElementById('nightGlobe'); s.value = v; s.dispatchEvent(new Event('change')); document.getElementById('settings').close(); }", v)
        pick('satellite')
        page.wait_for_timeout(2500)
        r['globe_satellite'] = page.evaluate(look)
        page.screenshot(path=str(OUT / 'v3-night-globe-satellite.png'))
        pick('lines')
        page.wait_for_timeout(800)
        r['globe_back'] = page.evaluate(look)
        r['globe_saved'] = page.evaluate("JSON.parse(localStorage.getItem('ipad-wall:settings')).night.globe")
        ctx.close()

        # 3c. midday, clear: the sun's path stays under the text (the clock, weather and alert line; Próximo)
        midday = dt.datetime(2026, 12, 9, 12, 40, tzinfo=TZ)
        ctx, page, *_ = open_page((1080, 810), midday, code=0)
        page.screenshot(path=str(OUT / 'v3-midday.png'))
        r['midday_sun'] = page.evaluate("""() => {
          const disc = [...document.querySelectorAll('#v3Scene circle')].find((c) => c.getAttribute('r') === '15');
          const text = Math.max(...['.v3-left', '.v3-right'].map((s) => document.querySelector(s).getBoundingClientRect().bottom));
          const arcTop = Math.min(...[...document.querySelectorAll('#v3Scene path[stroke-width="2"], #v3Scene path[stroke-dasharray="3 7"]')]
            .map((p) => p.getBBox()).filter((b) => b.width > 0).map((b) => b.y));
          return { disc: !!disc, gap: disc ? Math.round(+disc.getAttribute('cy') - 15 - text) : null, arcGap: Math.round(arcTop - text) }; }""")
        # the boat sails at the end of the horizon, past the last hour, its waterline on the horizon
        r['midday_boat'] = page.evaluate("""() => {
          const b = document.getElementById('v3Boat'), box = b.getBoundingClientRect();
          const hz = parseFloat(getComputedStyle(document.getElementById('v3')).getPropertyValue('--hz'));
          const lastText = Math.max(...[...document.querySelectorAll('#v3Scene text')].map((e) => e.getBoundingClientRect().right));
          return { shown: !b.hidden && box.width > 80, level: b.querySelector('.boat-art')?.classList[1], clear: box.left - lastText > 4,
            waterline: Math.round(box.top + box.height * 48 / 56 - hz), edge: Math.round(innerWidth - box.right) }; }""")
        ctx.close()

        # 3b. a storm and fog in the daytime: their own effects
        noon = dt.datetime(2026, 11, 28, 13, 0, tzinfo=TZ)
        for name, code in (('storm', 95), ('fog', 45)):
            ctx, page, *_ = open_page((1080, 810), noon, code=code)
            page.screenshot(path=str(OUT / f'v3-{name}.png'))
            r[f'{name}_fx'] = page.evaluate("({ flash: document.querySelectorAll('#v3Fx .v3-flash').length, fog: document.querySelectorAll('#v3Fx .v3-fog').length, rain: document.querySelectorAll('#v3Fx .v3-rain').length })")
            ctx.close()

        # 4. portrait
        ctx, page, *_ = open_page((810, 1080), day)
        page.screenshot(path=str(OUT / 'v3-portrait.png'))
        r['portrait_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # 5. ?layout=v3 still works; the design before it and the classic wall never show Horizonte
        ctx, page, *_ = open_page((1080, 810), day, layout='?layout=v3')
        r['v3_param'] = page.evaluate("getComputedStyle(document.getElementById('v3')).display")
        ctx.close()
        for name, layout in (('v2', '?layout=v2'), ('v1', '?layout=v1')):
            ctx, page, *_ = open_page((1080, 810), day, layout=layout)
            r[f'{name}_hidden'] = page.evaluate("getComputedStyle(document.getElementById('v3')).display") == 'none'
            r[f'{name}_wall'] = page.evaluate("getComputedStyle(document.getElementById('wall')).visibility")
            ctx.close()

        # 6. the shell passes ?layout=v2 on to the wall
        ctx, page, *_ = open_page((1080, 810), day, path='index.html', layout='?layout=v2')
        page.wait_for_timeout(1500)
        r['shell_src'] = page.evaluate("document.querySelector('iframe').getAttribute('src')")
        ctx.close()

        # 7. Ajustes › "Volver al diseño anterior" inside the installed app (no ?layout in the address), and back
        ctx, page, *_ = open_page((1080, 810), day, layout='', path='index.html')
        page.wait_for_timeout(1500)
        frame_src = "[...document.querySelectorAll('iframe')].map(f => f.getAttribute('src')).join(' ')"
        r['switch_before'] = page.evaluate(frame_src)
        page.frames[1].evaluate("document.getElementById('layoutSwitch').click()")
        page.wait_for_timeout(3500)
        r['switch_off'] = page.evaluate(frame_src)
        r['switch_url'] = page.url
        r['switch_label'] = page.frames[1].evaluate("document.getElementById('layoutSwitch').textContent")
        page.frames[1].evaluate("document.getElementById('layoutSwitch').click()")
        page.wait_for_timeout(3500)
        r['switch_back'] = page.evaluate(frame_src)
        r['switch_back_label'] = page.frames[1].evaluate("document.getElementById('layoutSwitch').textContent")
        ctx.close()
        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    print('errors:', errors)

    ok = all([
        not r['day_problems'], r['day_layers']['v3'] == 'block', r['day_layers']['wall'] == 'hidden',
        r['day_layers']['light'] == 'day', r['day_clock'] == '10:15', '16°' in r['day_now'],
        r['day_sun'] == 1, 'ahora' in r['day_scene_text'], r['day_week'] == 7,
        'Dentista' in r['day_next'], 'Luz de tarde' in r['day_music'],
        r['day_cols'] == ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power'], len(r['day_agenda']) >= 2,
        r['day_bars'] == {'n': 24, 'cur': 1}, 'Mar' in r['day_sea'],
        r['day_tick_sent'], r['day_tick_gone'], r['day_pause_sent'], r['day_settings_button'],
        r['day_dot']['lines'] >= 2 and r['day_dot']['off'] <= 4,
        r['midday_sun']['disc'] and r['midday_sun']['gap'] >= 20 and r['midday_sun']['arcGap'] >= 20,
        r['midday_boat']['shown'] and r['midday_boat']['level'] in ('verde', 'ambar', 'rojo') and r['midday_boat']['clear'] and abs(r['midday_boat']['waterline']) <= 1 and r['midday_boat']['edge'] == 0,
        r['dusk_mood'] == ['dusk', 'rain'], r['dusk_rain_fx'] == 1, not r['dusk_problems'],
        r['night_mood'] == ['night', 'clear'], r['night_stars'] > 100, not r['night_problems'],
        not r['portrait_problems'], r['late'] == {'night': True, 'resting': True, 'top': True},
        r['globe_lines']['style'] == 'lines' and r['globe_lines']['ready'] and (r['globe_lines']['lit'] or 0) > 200,
        r['globe_lines']['clock'] == 'rgb(169, 167, 163)',
        r['globe_satellite']['style'] == 'satellite' and r['globe_satellite']['ready'] and r['globe_satellite']['clock'] == 'rgb(94, 74, 58)',
        r['globe_back']['style'] == 'lines' and r['globe_back']['ready'] and r['globe_saved'] == 'lines',
        r['storm_fx'] == {'flash': 1, 'fog': 0, 'rain': 1}, r['fog_fx'] == {'flash': 0, 'fog': 3, 'rain': 0},
        r['v3_param'] == 'block', r['v2_hidden'], r['v2_wall'] == 'visible', r['v1_hidden'], r['v1_wall'] == 'visible',
        'layout=v2' in (r['shell_src'] or ''),
        'layout=' not in r['switch_before'], 'layout=v2' in r['switch_off'], 'layout' not in r['switch_url'],
        r['switch_label'] == 'Usar Horizonte', 'layout=' not in r['switch_back'], r['switch_back_label'] == 'Volver al diseño anterior',
        not errors,
    ])
    print('OK' if ok else 'FAILED')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
