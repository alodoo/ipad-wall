"""Browser checks for the test layout "Horizonte de lejos" (?layout=v4): Horizonte with one action line,
three text sizes for three distances, and a morning and an afternoon mode.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v4.py [out-dir] [--compare]
--compare also photographs Horizonte (the wall now) at the same moments, for a before/after.
"""
import datetime as dt
import json
import sys

from playwright.sync_api import sync_playwright

from ui import TZ, CAL_URL, OUT, mock_routes, serve
from ui_v2 import new_script, spotify_api
from ui_v3 import PROBLEMS

REGIONS = ['.v3-left', '.v3-right', '.v4-action', '.v3-week', '#v3Agenda', '#v3Lists', '#v3Sea', '#v3Power']

# the sun (or moon) never hides the weather of the hour next to it: its temperature and icon are drawn clear of the disc
SUN_CLEAR = """() => {
  const disc = [...document.querySelectorAll('#v3Scene circle')].find((c) => c.getAttribute('r') === '15');
  if (!disc) return { disc: false };
  const cx = +disc.getAttribute('cx'), cy = +disc.getAttribute('cy');
  const temps = [...document.querySelectorAll('#v3Scene text.v3-s-temp')].map((e) => e.getBBox());
  const icons = [...document.querySelectorAll('#v3Scene svg')].map((e) => ({ x: +e.getAttribute('x'), y: +e.getAttribute('y'), width: +e.getAttribute('width'), height: +e.getAttribute('height') }));
  const hit = (b) => b.x < cx + 15 && b.x + b.width > cx - 15 && b.y < cy + 15 && b.y + b.height > cy - 15;
  const nextTo = (b) => Math.abs(b.x + b.width / 2 - cx) < 40;
  return { disc: true, beside: temps.filter(nextTo).length, iconBeside: icons.filter(nextTo).length, covered: [...temps, ...icons].filter(hit).length };
}"""
COMPARE = '--compare' in sys.argv


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, r = [], {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_page(when, layout='?layout=v4', code=2, warnings=False, viewport=(1080, 810), rain_in_min=None, path='app.html', stored=None,
                      empty_agenda=False, empty_lists=False):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and 'status of 401' not in m.text and errors.append(f'{when:%H:%M} {layout}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{when:%H:%M} {layout}: {e}'))
            page.clock.set_fixed_time(when)
            keep = f"localStorage.setItem('ipad-wall:layout', '{stored}');" if stored else ''
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'}}));{keep}")
            mock_routes(page, when, code=code, rain_in_min=rain_in_min)
            log, sp_log = [], []
            handler = new_script(log, when)
            if empty_agenda:
                handler.cal['eventos'].clear()
            if empty_lists:
                handler.lists['compra'].clear(); handler.lists['pared'].clear()

            def script(route):
                if not warnings and 'avisos=' in route.request.url:  # a quiet day: no AEMET warnings
                    return route.fulfill(status=200, content_type='application/json', body=json.dumps({'avisos': []}),
                                         headers={'access-control-allow-origin': '*'})
                return handler(route)
            page.route('https://script.google.com/**', script)
            h, art = spotify_api(sp_log)
            page.route('https://api.spotify.com/**', h)
            page.route('https://i.scdn.co/**', lambda rt: rt.fulfill(status=200, content_type='image/png', body=art))
            page.goto(base + path + layout)
            if path == 'app.html':
                page.wait_for_function("document.getElementById('temp').textContent !== '--'")
            page.wait_for_timeout(2400)
            return ctx, page, log

        def look(page):
            return page.evaluate("""() => {
              const q = (s) => document.querySelector(s);
              const vis = (e) => e && !e.hidden && getComputedStyle(e).display !== 'none' && e.getClientRects().length;
              const size = (s) => { const e = q(s); return e ? parseFloat(getComputedStyle(e).fontSize) : null; };
              return {
                v4: document.getElementById('v3').classList.contains('v4'), mode: q('#v3').dataset.mode,
                action: q('.v4-action')?.innerText ?? null, actionCls: q('.v4-action')?.className ?? '',
                actionSize: size('.v4-action-text'), clock: size('#v3Clock'), now: size('.v3-now b'),
                next: size('.v3-next-main'), row: size('.v3-row'), hour: size('.v3-s-hour'), temp: size('.v3-s-temp'),
                cols: [...q('#v3Cols').children].filter((e) => vis(e)).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).map((e) => e.id),
                music: vis(q('#v3Music')) && q('.v3-right').contains(q('#v3Music')),
                week: vis(q('#v3Week')),
              }; }""")

        moments = {
            # leave for the dentist (10:30, 25 min by car) soon, with rain later in the morning
            'morning': dt.datetime(2026, 12, 9, 9, 48, tzinfo=TZ),
            # a quiet morning: the dentist is long gone, rain at midday
            'late-morning': dt.datetime(2026, 12, 9, 11, 5, tzinfo=TZ),
            # afternoon at home: the cheap electricity is now
            'afternoon': dt.datetime(2026, 12, 9, 14, 20, tzinfo=TZ),
            # evening: tomorrow matters
            'evening': dt.datetime(2026, 12, 9, 20, 10, tzinfo=TZ),
        }
        for name, when in moments.items():
            ctx, page, _ = open_page(when)
            page.screenshot(path=str(OUT / f'v4-{name}.png'))
            r[f'{name}'] = look(page)
            r[f'{name}_sun'] = page.evaluate(SUN_CLEAR)
            r[f'{name}_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()
            if COMPARE:
                ctx, page, _ = open_page(when, layout='')
                page.screenshot(path=str(OUT / f'v3-{name}.png'))
                ctx.close()

        # empty cards share one: agenda and lists both empty, only the agenda, only the lists
        for name, ea, el in (('empty-both', True, True), ('empty-agenda', True, False), ('empty-lists', False, True)):
            ctx, page, _ = open_page(moments['afternoon'], empty_agenda=ea, empty_lists=el)
            page.screenshot(path=str(OUT / f'v4-{name}.png'))
            r[name] = look(page)
            r[name]['text'] = page.evaluate("[...document.querySelectorAll('#v3Cols > *')].filter((e) => !e.hidden).map((e) => e.id + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 80))")
            r[f'{name}_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()

        # a warning beats everything else
        ctx, page, _ = open_page(moments['afternoon'], warnings=True)
        page.screenshot(path=str(OUT / 'v4-warning.png'))
        r['warning'] = look(page)
        r['warning_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # rain starting in 20 minutes
        ctx, page, _ = open_page(moments['late-morning'], rain_in_min=20, code=3)
        page.screenshot(path=str(OUT / 'v4-rain-soon.png'))
        r['rain'] = look(page)
        ctx.close()

        # portrait still fits
        ctx, page, _ = open_page(moments['morning'], viewport=(810, 1080))
        page.screenshot(path=str(OUT / 'v4-portrait.png'))
        r['portrait'] = look(page)
        r['portrait_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # Horizonte (no ?layout) stays as it is
        ctx, page, _ = open_page(moments['morning'], layout='')
        r['v3'] = look(page)
        ctx.close()

        # chosen in Ajustes inside the installed app: kept on the iPad, no ?layout in the address
        ctx, page, _ = open_page(moments['morning'], layout='', path='index.html')
        page.wait_for_timeout(1500)
        page.frames[1].evaluate("document.getElementById('trySwitch').click()")
        page.wait_for_timeout(4000)
        r['try_on'] = page.frames[-1].evaluate("document.getElementById('v3').classList.contains('v4')")
        r['try_label'] = page.frames[-1].evaluate("document.getElementById('trySwitch').textContent")
        page.frames[-1].evaluate("document.getElementById('trySwitch').click()")
        page.wait_for_timeout(4000)
        r['try_off'] = page.frames[-1].evaluate("document.getElementById('v3').classList.contains('v4')")
        ctx.close()
        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    print('errors:', errors)

    ok = all([
        r['morning']['v4'] and r['morning']['mode'] == 'manana' and 'Sal' in (r['morning']['action'] or ''),
        r['afternoon']['mode'] == 'tarde', r['evening']['mode'] == 'tarde',
        'Aviso' in (r['warning']['action'] or ''),
        'llover' in (r['rain']['action'] or '').lower() or 'paraguas' in (r['rain']['action'] or '').lower(),
        (r['morning']['actionSize'] or 0) >= 38, (r['morning']['now'] or 0) >= 40, (r['morning']['hour'] or 0) >= 22,
        not r['v3']['v4'] and not r['v3']['action'] and r['v3']['cols'] == ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power'],
        r['morning']['cols'] == ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power'] and r['morning']['week'],
        r['empty-both']['cols'] == ['v3Agenda', 'v3Sea', 'v3Power'] and 'Nada apuntado' in r['empty-both']['text'][0],
        r['empty-agenda']['cols'] == ['v3Lists', 'v3Sea', 'v3Power'] and 'Leche' in r['empty-agenda']['text'][0],
        r['empty-lists']['cols'] == ['v3Agenda', 'v3Sea', 'v3Power'] and 'Reunión equipo' in r['empty-lists']['text'][0],
        (r['morning']['temp'] or 0) >= 28,
        r['afternoon']['cols'] == ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power'] and r['afternoon']['week'],
        r['morning']['music'] and r['afternoon']['music'],
        r['morning_sun']['disc'] and r['morning_sun']['beside'] >= 1 and r['morning_sun']['iconBeside'] >= 1,
        not any(r[k].get('covered') for k in r if k.endswith('_sun')),
        'tone-soon' in r['morning']['actionCls'],
        not any(r[k] for k in r if k.endswith('_problems')),
        r['try_on'] and not r['try_off'],
        not errors,
    ])
    print('RESULT', 'OK' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
