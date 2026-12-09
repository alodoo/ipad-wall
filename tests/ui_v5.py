"""Browser checks for the test layout "Vistazo" (?layout=v5): a light board in rows, dark after sunset.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v5.py [out-dir]
"""
import datetime as dt
import json
import sys

from playwright.sync_api import sync_playwright

from ui import TZ, CAL_URL, OUT, mock_routes, serve
from ui_v2 import new_script, spotify_api
from ui_v3 import PROBLEMS as PROBLEMS_V3

PROBLEMS = PROBLEMS_V3.replace("s.startsWith('#v3')", "s.startsWith('#v5')")
REGIONS = ['.v5-head', '#v5Action', '.v5-hours', '#v5Day', '#v5Power', '#v5Music', '#v5Agenda', '#v5Lists', '#v5Sea', '#v5Week']


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, r = [], {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_page(when, layout='?layout=v5', warnings=False, viewport=(1080, 810), path='app.html', music=True,
                      empty_agenda=False, empty_lists=False, code=2, rain_in_min=None):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and 'status of 401' not in m.text and errors.append(f'{when:%H:%M} {layout}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{when:%H:%M} {layout}: {e}'))
            page.clock.set_fixed_time(when)
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'}}));")
            mock_routes(page, when, code=code, rain_in_min=rain_in_min)
            log, sp_log = [], []
            handler = new_script(log, when)
            if empty_agenda:
                handler.cal['eventos'].clear()
            if empty_lists:
                handler.lists['compra'].clear(); handler.lists['pared'].clear()

            def script(route):
                if not warnings and 'avisos=' in route.request.url:
                    return route.fulfill(status=200, content_type='application/json', body=json.dumps({'avisos': []}),
                                         headers={'access-control-allow-origin': '*'})
                return handler(route)
            page.route('https://script.google.com/**', script)
            if music:
                h, art = spotify_api(sp_log)
                page.route('https://api.spotify.com/**', h)
                page.route('https://i.scdn.co/**', lambda rt: rt.fulfill(status=200, content_type='image/png', body=art))
            else:  # nothing playing
                page.route('https://api.spotify.com/**', lambda rt: rt.fulfill(status=204, body='', headers={'access-control-allow-origin': '*'}))
            page.goto(base + path + layout)
            if path == 'app.html':
                page.wait_for_function("document.getElementById('temp').textContent !== '--'")
            page.wait_for_timeout(2400)
            return ctx, page

        def look(page):
            return page.evaluate("""() => {
              const q = (s) => document.querySelector(s);
              const vis = (e) => e && !e.hidden && getComputedStyle(e).display !== 'none' && e.getClientRects().length;
              const size = (s) => { const e = q(s); return e ? parseFloat(getComputedStyle(e).fontSize) : null; };
              return {
                shown: vis(q('#v5')), v3: vis(q('#v3')), dark: q('#v5').classList.contains('dark'),
                clock: q('#v5Clock').textContent, clockSize: size('#v5Clock'), temp: size('.v5-now-main b'),
                action: vis(q('#v5Action')) ? q('#v5Action').innerText : null, actionCls: q('#v5Action').className,
                hours: [...document.querySelectorAll('.v5-hour')].map((e) => e.querySelector('.v5-hour-label').textContent + (e.classList.contains('wet') ? '*' : '')),
                stops: [...document.querySelectorAll('.v5-stop')].map((e) => e.innerText.replace(/\\s+/g, ' ').trim()),
                icons: [...document.querySelectorAll('.v5-stop-dot svg')].length,
                day: q('.v5-day-side b')?.textContent, pills: [...document.querySelectorAll('#v5Pills .v5-pill')].map((e) => e.textContent),
                lists: [...document.querySelectorAll('#v5Lists li span')].map((e) => e.textContent),
                next: q('#v5Next').innerText.replace(/\\s+/g, ' ').trim(),
                cards: [...q('#v5Cards').children].filter((e) => vis(e)).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).map((e) => e.id),
                cardText: [...q('#v5Cards').children].filter((e) => vis(e)).map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 90)),
                music: vis(q('#v5Music')), bars: document.querySelectorAll('.v5-bars i').length,
                wdays: [...document.querySelectorAll('.v5-wday-name')].map((e) => e.textContent),
                sun: [...document.querySelectorAll('.v5-sunmark')].filter((e) => vis(e)).map((e) => e.textContent.trim()), light: !!q('.v5-rail-light'),
              }; }""")

        moments = {
            'morning': dt.datetime(2026, 12, 9, 9, 48, tzinfo=TZ),
            'afternoon': dt.datetime(2026, 12, 9, 14, 20, tzinfo=TZ),
            'evening': dt.datetime(2026, 12, 9, 20, 10, tzinfo=TZ),
        }
        for name, when in moments.items():
            ctx, page = open_page(when)
            page.screenshot(path=str(OUT / f'v5-{name}.png'))
            r[name] = look(page)
            r[f'{name}_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()

        ctx, page = open_page(moments['afternoon'], music=False)
        page.screenshot(path=str(OUT / 'v5-no-music.png'))
        r['nomusic'] = look(page)
        r['nomusic_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        for name, ea, el in (('empty-both', True, True), ('empty-agenda', True, False), ('empty-lists', False, True)):
            ctx, page = open_page(moments['afternoon'], empty_agenda=ea, empty_lists=el)
            page.screenshot(path=str(OUT / f'v5-{name}.png'))
            r[name] = look(page)
            r[f'{name}_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()

        ctx, page = open_page(moments['afternoon'], warnings=True)
        page.screenshot(path=str(OUT / 'v5-warning.png'))
        r['warning'] = look(page)
        r['warning_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        ctx, page = open_page(moments['morning'], viewport=(810, 1080))
        page.screenshot(path=str(OUT / 'v5-portrait.png'))
        r['portrait'] = look(page)
        r['portrait_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # a tap on a shopping item ticks it off
        ctx, page = open_page(moments['afternoon'])
        page.locator('#v5Lists li').first.click()
        page.wait_for_timeout(1500)
        r['ticked'] = page.evaluate("[...document.querySelectorAll('#v5Lists li span')].map((e) => e.textContent)")
        ctx.close()

        # chosen in Ajustes, in the installed app: Vistazo, then back to Horizonte
        ctx, page = open_page(moments['morning'], layout='', path='index.html')
        page.wait_for_timeout(1500)
        page.frames[1].evaluate("document.querySelector('#tryRow [data-try=\"v5\"]').click()")
        page.wait_for_timeout(4000)
        r['try_on'] = page.frames[-1].evaluate("!document.getElementById('v5').hidden && getComputedStyle(document.getElementById('v3')).display === 'none'")
        page.frames[-1].evaluate("document.querySelector('#tryRow [data-try=\"\"]').click()")
        page.wait_for_timeout(4000)
        r['try_off'] = page.frames[-1].evaluate("document.getElementById('v5').hidden && getComputedStyle(document.getElementById('v3')).display !== 'none'")
        ctx.close()
        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    print('errors:', errors)

    ok = all([
        r['morning']['shown'] and not r['morning']['v3'] and not r['morning']['dark'],
        r['morning']['clock'] == '09:48' and r['morning']['clockSize'] >= 120 and r['morning']['temp'] >= 80,
        'Sal' in (r['morning']['action'] or '') and 'tone-soon' in r['morning']['actionCls'],
        r['morning']['hours'][0] == 'Ahora' and len(r['morning']['hours']) == 8 and any(h.endswith('*') for h in r['morning']['hours']),
        r['morning']['icons'] >= 2 and r['morning']['day'] == 'Hoy' and r['morning']['bars'] == 24,
        r['morning']['cards'] == ['v5Agenda', 'v5Lists', 'v5Sea', 'v5Week'] and r['morning']['music'],
        len(r['morning']['wdays']) == 6 and r['morning']['wdays'][0] == 'Jue' and len(r['afternoon']['wdays']) == 6,
        r['morning']['light'] and r['morning']['sun'] == ['08:01', '17:52'] and r['evening']['sun'] == ['08:01', '17:52'],
        r['evening']['dark'] and r['evening']['day'] == 'Mañana' and r['evening']['pills'] == ['Mañana: Cumple Ana'],
        all(r[k]['lists'] == ['Leche', 'Pan', 'Llamar al fontanero'] for k in ('morning', 'afternoon', 'evening')),
        r['empty-both']['cards'] == ['v5Agenda', 'v5Sea', 'v5Week'] and 'Agenda y listas' in r['empty-both']['cardText'][0],
        all('Rachas' in r[k]['cardText'][-2] for k in ('empty-both', 'empty-agenda', 'empty-lists', 'afternoon')),  # the sea card keeps its detail
        r['empty-agenda']['cards'] == ['v5Lists', 'v5Sea', 'v5Week'],
        r['empty-lists']['cards'] == ['v5Agenda', 'v5Sea', 'v5Week'],
        'Aviso' in (r['warning']['action'] or ''),
        not any(r[k] for k in r if k.endswith('_problems')),
        r['ticked'] == ['Pan', 'Llamar al fontanero'],
        r['try_on'] and r['try_off'],
        not errors,
    ])
    print('RESULT', 'OK' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
