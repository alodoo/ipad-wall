"""Browser checks for the test layout "Vistazo" (?layout=v5): a light board in rows, dark after sunset.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v5.py [out-dir]
"""
import datetime as dt
import json
import os, time
import sys
from urllib.parse import parse_qs

from playwright.sync_api import sync_playwright

import ui
from ui import TZ, CAL_URL, OUT, mock_routes, serve
from ui_v2 import new_script, spotify_api
from ui_v3 import PROBLEMS as PROBLEMS_V3

PROBLEMS = PROBLEMS_V3.replace("s.startsWith('#v3')", "s.startsWith('#v5')")
REGIONS = ['.v5-head', '#v5Action', '.v5-hours', '#v5Day', '#v5Power', '#v5Music', '#v5Agenda', '#v5Lists', '#v5Sea', '#v5Week']


SP_LOGS = []  # each page's calls to Spotify


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, r = [], {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_page(when, layout='?layout=v5', warnings=False, viewport=(1080, 810), path='app.html', music=True,
                      empty_agenda=False, empty_lists=False, code=2, rain_in_min=None, speech=None, cards=None, calls=None, prices_tomorrow=False, calm=False, setup=None, station=None):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and 'status of 401' not in m.text and errors.append(f'{when:%H:%M} {layout}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{when:%H:%M} {layout}: {e}'))
            page.clock.set_fixed_time(when)
            settings = {'calendarUrl': CAL_URL, **({'cards': cards} if cards else {})}
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', {json.dumps(json.dumps(settings))});")
            if speech == 'none':  # no speech recognition: the panel asks to type (or dictate with the keyboard)
                page.add_init_script("delete window.webkitSpeechRecognition; delete window.SpeechRecognition;")
            elif speech:  # a pretend recogniser that "hears" the given words
                page.add_init_script('''window.SpeechRecognition = class { start() { setTimeout(() => {
                    const r = [{ 0: { transcript: %s }, isFinal: true, length: 1 }];
                    this.onresult?.({ results: r }); this.onend?.(); }, 300); } stop() {} abort() {} };''' % json.dumps(speech))
            mock_routes(page, when, code=code, rain_in_min=rain_in_min)
            if calm:  # a calm sea: "Buen día para salir", the longest verdict
                def calm_wind(route):
                    if 'wind_gusts_10m' not in route.request.url:
                        return route.fallback()
                    w = ui.wind_mock(when)
                    w['hourly']['wind_speed_10m'] = [5] * 72; w['hourly']['wind_gusts_10m'] = [8] * 72
                    route.fulfill(status=200, content_type='application/json', body=json.dumps(w), headers={'access-control-allow-origin': '*'})
                page.route('https://api.open-meteo.com/**', calm_wind)
                m = ui.marine_mock(when); m['hourly']['wave_height'] = [0.3] * 72
                page.route('https://marine-api.open-meteo.com/**', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(m), headers={'access-control-allow-origin': '*'}))
            if prices_tomorrow:  # tomorrow's prices are out (after about 20:15)
                both = ui.ree_mock(when)
                nxt = ui.ree_mock(when + dt.timedelta(days=1))['included'][0]['attributes']['values']
                both['included'][0]['attributes']['values'] += [{**v, 'value': 60 if v['datetime'][11:13] in ('02', '03', '04') else 140} for v in nxt]
                page.route('https://apidatos.ree.es/**', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(both), headers={'access-control-allow-origin': '*'}))
            log, sp_log = [], []
            SP_LOGS.append(sp_log)
            handler = new_script(log, when)
            if empty_agenda:
                handler.cal['eventos'].clear()
            if empty_lists:
                handler.lists['compra'].clear(); handler.lists['pared'].clear()
            if setup:  # a test's own events or lists
                setup(handler)
            for i, ev in enumerate(handler.cal['eventos']):  # the newer script sends ids: events can be changed from the wall
                ev['id'] = f'ev{i}@google.com'

            def script(route):
                url = route.request.url
                qs = parse_qs(url.split('?', 1)[1]) if '?' in url else {}
                if 'borra' in qs or 'cambia' in qs:  # change or delete an event, like the real script
                    if calls is not None:
                        calls.append(url.split('?', 1)[1])
                    ev = next((e for e in handler.cal['eventos'] if e.get('id') == (qs.get('borra') or qs.get('cambia'))[0]), None)
                    if ev and 'borra' in qs:
                        handler.cal['eventos'].remove(ev)
                    elif ev:
                        ev['titulo'] = qs['titulo'][0]
                        ev['inicio'], ev['fin'] = qs['empieza'][0], qs['acaba'][0]
                    body = {'ok': True} if ev else {'error': 'no-encontrado'}
                    return route.fulfill(status=200, content_type='application/json', body=json.dumps(body), headers={'access-control-allow-origin': '*'})
                for key, body in (('recuerda=', {'ok': True, 'id': 'ev123@google.com'}), ('deshaz=', {'ok': True}),
                                  ('apunta=', {'ok': True, 'apuntado': ['x'], 'ids': ['t1', 't2']})):
                    if key in url:
                        if calls is not None:
                            calls.append(url.split('?', 1)[1])
                        return route.fulfill(status=200, content_type='application/json', body=json.dumps(body), headers={'access-control-allow-origin': '*'})
                if station is not None and 'estacion=' in url:  # the thermometer near home (Meteoclimatic, through the script)
                    return route.fulfill(status=200, content_type='application/json', body=json.dumps(station), headers={'access-control-allow-origin': '*'})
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
                grey: [...document.querySelectorAll('.v5-stop.past .v5-stop-dot')].map((e) => e.style.background),
                day: q('.v5-day-side b')?.textContent, pills: [...document.querySelectorAll('#v5Pills .v5-pill')].map((e) => e.textContent),
                lists: [...document.querySelectorAll('#v5Lists li span')].map((e) => e.textContent),
                next: q('#v5Next').innerText.replace(/\\s+/g, ' ').trim(),
                cards: [...q('#v5Cards').children].filter((e) => vis(e)).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0)).map((e) => e.id),
                cardText: [...q('#v5Cards').children].filter((e) => vis(e)).map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 90)),
                music: vis(q('#v5Music')), bars: document.querySelectorAll('.v5-bars i').length,
                power: { cur: [...document.querySelectorAll('.v5-bars i')].findIndex((e) => e.classList.contains('cur')), none: document.querySelectorAll('.v5-bars i.none').length,
                  axis: [...document.querySelectorAll('.v5-axis span')].map((e) => e.textContent), cheap: q('.v5-cheap')?.textContent },
                end: q('.v5-action-end') ? 1 : 0, boat: !!q('#v5Sea .boat-art'),
                boatHits: (() => { const b = q('#v5Sea .boat-art'); if (!b) return []; const r = b.getBoundingClientRect();
                  return [...document.querySelectorAll('#v5Sea p, #v5Sea p > *')].filter((e) => { const q2 = e.getBoundingClientRect();
                    return e.textContent.trim() && q2.right > r.left + 2 && q2.left < r.right - 2 && q2.bottom > r.top + 2 && q2.top < r.bottom - 2; }).map((e) => e.textContent.trim().slice(0, 20)); })(),
                mic: q('#v5Mic').className + ' in ' + q('#v5Mic').parentElement.className + (q('#v5Mic svg') ? ' with icon' : ''),
                wdays: [...document.querySelectorAll('.v5-wday-name')].map((e) => e.textContent),
                sun: [...document.querySelectorAll('.v5-sunmark')].filter((e) => vis(e)).map((e) => e.textContent.trim()), light: !!q('.v5-rail-light'),
              }; }""")

        if os.environ.get('FLIGHT_PROBE'):  # the sleigh all evening: a pass, 30 s of sky, another pass (takes ~50 s)
            ctx, page = open_page(dt.datetime(2026, 12, 14, 20, 30, tzinfo=TZ))
            seen, t0 = [], time.time()
            while time.time() - t0 < 52:
                on = page.evaluate("() => !!document.querySelector('.v5-flight')")
                if not seen or seen[-1][1] != on: seen.append((round(time.time() - t0, 1), on))
                page.wait_for_timeout(500)
            print('flights', seen)
            ctx.close(); return

        if os.environ.get('SEA_PROBE'):  # quick look at the sea card on different screens
            SEA_JS = """() => { const el = document.getElementById('v5Sea'); const c = document.getElementById('v5Cards');
              return { cardH: el.clientHeight, cardW: el.clientWidth, rowH: c.clientHeight, text: el.innerText.replace(/\\s+/g, ' '),
                boat: !!el.querySelector('.boat-art'), lights: el.querySelectorAll('.v5-lights span').length }; }"""
            if os.environ.get('SEA_PROBE') == 'photo':  # Alex's wall on Sunday 13 Dec at 10:36 (his screen: cards ~160 px)
                when = dt.datetime(2026, 12, 13, 10, 36, tzinfo=TZ)
                def mine(h):
                    d0 = when.replace(hour=0, minute=0)
                    ev = lambda day, hh, mm, title, color: {'titulo': title, 'inicio': (d0 + dt.timedelta(days=day, hours=hh, minutes=mm)).isoformat(),
                        'fin': (d0 + dt.timedelta(days=day, hours=hh + 1, minutes=mm)).isoformat(), 'todoElDia': False, 'color': color}
                    h.cal['eventos'][:] = [ev(1, 18, 30, 'Gym', '#E67C73'), ev(2, 20, 0, 'Correr con Luna', '#F6BF26'), ev(3, 18, 30, 'Gym', '#E67C73'),
                                           ev(4, 20, 0, 'Correr con Luna', '#F6BF26'), ev(5, 18, 30, 'Gym', '#E67C73')]
                    h.lists['compra'][:] = [{'id': 'c1', 'titulo': 'Leche (pack)'}, {'id': 'c2', 'titulo': 'Pan'}, {'id': 'c3', 'titulo': 'Huevos'}]
                    h.lists['pared'].clear()
                for vp in [(1080, 760), (1080, 810)]:
                    ctx, page = open_page(when, viewport=vp, setup=mine, calm=True)
                    page.wait_for_timeout(800)
                    page.screenshot(path=str(OUT / f'v5-photo-{vp[1]}.png'))
                    print('photo', vp, page.evaluate("""() => ({ agenda: document.querySelectorAll('#v5Agenda .v5-row').length, more: document.querySelector('#v5Agenda .v5-more')?.textContent ?? '',
                      compra: document.querySelectorAll('#v5Lists li').length, lists: document.getElementById('v5Lists').innerText.replace(/\\s+/g, ' '),
                      boat: Math.round(document.querySelector('#v5Sea .boat-art')?.getBoundingClientRect().height ?? 0), cards: document.getElementById('v5Cards').clientHeight })"""))
                    ctx.close()
                return
            if os.environ.get('SEA_PROBE') == 'date':
                for when, vp in [(dt.datetime(2027, 1, 1, 0, 1, tzinfo=TZ), (1080, 810)), (dt.datetime(2026, 12, 9, 20, 10, tzinfo=TZ), (1080, 810)),
                                 (dt.datetime(2026, 12, 10, 18, 13, tzinfo=TZ), (1080, 740)), (dt.datetime(2026, 12, 10, 18, 13, tzinfo=TZ), (1080, 810))]:
                    ctx, page = open_page(when, empty_lists=(vp[1] == 740), viewport=vp)
                    page.wait_for_timeout(800)
                    print('sign', page.evaluate("""() => { const s = document.querySelector('.v5-xmas'); return s ? [s.parentElement.id, s.textContent.trim()] : null; }"""), 'fonts', page.evaluate('document.fonts.status'))
                    print(when, page.evaluate("""() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
                      return { date: r('#v5Date'), mic: r('#v5Mic'), row: r('.v5-date-row'), pills: r('#v5Pills'), next: r('#v5Next'), nextLast: r('#v5Next > :last-child'), clock: r('#v5Clock'), now: r('#v5Now'), head: r('.v5-head') }; }"""))
                    ctx.close()
                return
            for vp in [(1080, 810), (1080, 760), (1080, 740), (1080, 700), (1024, 768)]:
                for music in (False, True):
                    ctx, page = open_page(dt.datetime(2026, 12, 10, 18, 13, tzinfo=TZ), viewport=vp, music=music, empty_lists=True,
                                          prices_tomorrow=False)
                    print(vp, 'music' if music else '-', page.evaluate(SEA_JS))
                    if vp == (1080, 740) and not music:
                        page.screenshot(path=str(OUT / 'v5-sea-probe.png'))
                    ctx.close()
            return
        moments = {
            'morning': dt.datetime(2026, 12, 9, 9, 48, tzinfo=TZ),
            'afternoon': dt.datetime(2026, 12, 9, 14, 20, tzinfo=TZ),
            'evening': dt.datetime(2026, 12, 9, 20, 10, tzinfo=TZ),
            'friday': dt.datetime(2027, 5, 14, 18, 30, tzinfo=TZ),  # a Friday in May: the sea card is on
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

        # Christmas: the sign by the date, snow at night, lights on the boat, a flight a second after starting (and on a tap),
        # the star on Nochebuena, awake for the campanadas, fireworks at 00:00, the Kings in January, nothing in February
        XM_JS = """() => ({ pill: document.querySelector('.v5-xmas')?.textContent.trim() ?? null, full: document.querySelector('.v5-xmas')?.title ?? null,
          snow: getComputedStyle(document.querySelector('.v5-snow')).display, flakes: document.querySelectorAll('.v5-snow i').length,
          flight: document.querySelector('.v5-flight')?.className ?? null, lights: document.querySelectorAll('#v5Sea .xm-light').length,
          fest: [...document.querySelectorAll('.v5-sunmark.fest')].map((e) => e.textContent.trim()),
          fireworks: document.querySelectorAll('.v5-fireworks .xm-burst').length, resting: document.getElementById('v5').classList.contains('resting') })"""
        r['xmas'] = {}
        for name, when in [('night', dt.datetime(2026, 12, 12, 19, 40, tzinfo=TZ)), ('flight', dt.datetime(2026, 12, 12, 19, 15, tzinfo=TZ)),
                           ('nochebuena', dt.datetime(2026, 12, 24, 12, 3, tzinfo=TZ)), ('campanadas', dt.datetime(2026, 12, 31, 23, 40, tzinfo=TZ)),
                           ('newyear', dt.datetime(2027, 1, 1, 0, 1, tzinfo=TZ)), ('reyes', dt.datetime(2027, 1, 3, 11, 0, tzinfo=TZ)),
                           ('february', dt.datetime(2027, 2, 3, 19, 15, tzinfo=TZ))]:
            ctx, page = open_page(when, empty_lists=True)
            page.wait_for_timeout(1500)  # the first flight sets off a second after the wall starts
            r['xmas'][name] = page.evaluate(XM_JS)
            if name in ('night', 'flight', 'newyear'):
                page.screenshot(path=str(OUT / f'v5-xmas-{name}.png'))
            if name == 'reyes':  # a tap on the sign sends the Kings across
                page.click('.v5-xmas')
                page.wait_for_timeout(5000)
                r['xmas']['reyes_tap'] = page.evaluate(XM_JS)
                page.screenshot(path=str(OUT / 'v5-xmas-reyes.png'))
            if name == 'flight':
                page.wait_for_timeout(6000)  # halfway across
                page.screenshot(path=str(OUT / 'v5-xmas-flight-mid.png'))
                r['xmas']['flight_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()

        # a shorter screen (Safari's bars: the cards row is 140–170 px, as on Alex's iPad on 10 Dec 18:13):
        # the sea card tightens, and keeps the gusts, the three days and the boat
        SEA_JS = """() => { const el = document.getElementById('v5Sea');
          return { h: el.clientHeight, text: el.innerText.replace(/\\s+/g, ' '), boat: !!el.querySelector('.boat-art'),
            lights: el.querySelectorAll('.v5-lights span').length, cls: el.className, boatH: Math.round(el.querySelector('.boat-art')?.getBoundingClientRect().height ?? 0), agenda: document.querySelectorAll('#v5Agenda .v5-row').length, compra: document.querySelectorAll('#v5Lists li').length }; }"""
        r['short'] = {}
        # the sea opened on a short screen: the weather of each hour too, and nothing spills out
        ctx, page = open_page(dt.datetime(2026, 12, 10, 18, 13, tzinfo=TZ), viewport=(1080, 740), empty_lists=True)
        page.click('#v5Sea h3')
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / 'v5-sea-open-short.png'))
        r['sea_open'] = page.evaluate("""() => ({ hours: document.querySelectorAll('#v5Detail .v5-sh').length,
          skies: document.querySelectorAll('#v5Detail .v5-sh-sky svg').length,
          legend: [...document.querySelectorAll('#v5Detail .v5-sea-legend span')].map((e) => e.textContent) })""")
        r['sea_open_problems'] = page.evaluate(PROBLEMS, ['#v5Detail'])
        ctx.close()
        for vp in [(1080, 760), (1080, 740), (1024, 768)]:
            ctx, page = open_page(dt.datetime(2026, 12, 10, 18, 13, tzinfo=TZ), viewport=vp, empty_lists=True)
            r['short'][f'{vp[0]}x{vp[1]}'] = page.evaluate(SEA_JS)
            if vp == (1080, 740):
                page.screenshot(path=str(OUT / 'v5-short-screen.png'))
                r['short_problems'] = page.evaluate(PROBLEMS, REGIONS)
            ctx.close()

        # at night, a calm sea and nothing in the lists (as on Alex's wall, 10 Dec 01:53): the sea card keeps its details
        ctx, page = open_page(dt.datetime(2026, 12, 10, 1, 53, tzinfo=TZ), calm=True, empty_lists=True)
        page.add_style_tag(content='#night { display: none !important; }')  # the board under the night screen
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / 'v5-night-calm.png'))
        r['nightcalm'] = look(page)
        r['nightcalm_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # late at night with tomorrow's prices: the window carries on past midnight, now in the middle
        ctx, page = open_page(dt.datetime(2026, 12, 9, 23, 13, tzinfo=TZ), prices_tomorrow=True)
        page.screenshot(path=str(OUT / 'v5-late-prices.png'))
        r['late'] = look(page)
        r['late_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # no action line: the "Apuntar" button goes by the date
        ctx, page = open_page(dt.datetime(2026, 12, 9, 21, 10, tzinfo=TZ), empty_agenda=True, empty_lists=True,
                              cards={'prices': False, 'boat': False, 'air': False})
        page.screenshot(path=str(OUT / 'v5-no-action.png'))
        r['noaction'] = look(page)
        r['noaction_problems'] = page.evaluate(PROBLEMS, REGIONS)
        ctx.close()

        # "Apuntar": spoken (a pretend recogniser), understood, kept in the calendar, undone
        calls = []
        ctx, page = open_page(moments['afternoon'], speech='recuérdame sacar la basura esta noche a las nueve', calls=calls)
        page.click('#v5Mic')
        page.wait_for_selector('.v5-sheet.is-done', timeout=8000)
        page.screenshot(path=str(OUT / 'v5-apuntar.png'))
        r['said'] = page.inner_text('#v5Sheet').replace('\n', ' ')
        page.click('#v5Sheet [data-act="undo"]')
        page.wait_for_timeout(800)
        r['undone'] = page.inner_text('#v5Sheet')
        r['calls'] = list(calls)
        ctx.close()

        # an event: ⋯ › Editar (stays open while filling it in) and ⋯ › Eliminar
        calls3 = []
        ctx, page = open_page(moments['afternoon'], calls=calls3)
        ed = r['edit'] = {}
        page.click('.v5-stop[data-i="2"] .v5-stop-dot')  # Pádel, 18:00–19:30
        page.wait_for_timeout(500)
        ed['more'] = page.locator('#v5Detail .v5-ev-more').count()
        page.click('#v5Detail .v5-ev-more')
        page.wait_for_timeout(200)
        page.screenshot(path=str(OUT / 'v5-event-menu.png'))
        ed['menu'] = page.inner_text('#v5Detail .v5-ev-menu').split('\n')
        page.click('#v5Detail [data-act="evedit"]')
        page.wait_for_timeout(200)
        ed['form'] = page.evaluate("[...document.querySelectorAll('#v5Detail .v5-form input')].map((i) => i.name + '=' + i.value)")
        page.fill('#v5Detail input[name="title"]', 'Pádel con Luis')
        page.fill('#v5Detail input[name="from"]', '18:30')
        page.fill('#v5Detail input[name="to"]', '20:00')
        page.screenshot(path=str(OUT / 'v5-event-edit.png'))
        ed['form_problems'] = page.evaluate(PROBLEMS, ['#v5Detail'])
        page.wait_for_timeout(16000)  # longer than the 15 s: a form being filled in does not close, nor lose what was typed
        ed['held'] = page.evaluate("!document.getElementById('v5Detail').hidden && document.querySelector('#v5Detail input[name=\"title\"]').value")
        page.mouse.click(540, 780)  # a tap outside does not lose it either
        ed['held_outside'] = page.evaluate("!document.getElementById('v5Detail').hidden")
        page.click('#v5Detail [data-act="evsave"]')
        page.wait_for_selector('#v5Detail .v5-done', timeout=5000)
        ed['saved'] = page.inner_text('#v5Detail').replace('\n', ' ')
        page.wait_for_timeout(2600)
        ed['closed'] = page.evaluate("document.getElementById('v5Detail').hidden")
        ed['stops_after_edit'] = look(page)['stops']
        page.click('.v5-stop[data-i="1"] .v5-stop-dot')  # Llamada con Marta
        page.wait_for_timeout(500)
        page.click('#v5Detail .v5-ev-more')
        page.click('#v5Detail [data-act="evdel"]')
        page.wait_for_timeout(200)
        page.screenshot(path=str(OUT / 'v5-event-delete.png'))
        ed['confirm'] = page.inner_text('#v5Detail').replace('\n', ' ')
        page.click('#v5Detail [data-act="evconfirm"]')
        page.wait_for_selector('#v5Detail .v5-done', timeout=5000)
        page.wait_for_timeout(2600)
        ed['stops_after_delete'] = look(page)['stops']
        ed['calls'] = list(calls3)
        ctx.close()

        # no recogniser: type it (the iPad keyboard's microphone dictates); shopping goes to Compra
        calls2 = []
        ctx, page = open_page(moments['afternoon'], speech='none', calls=calls2)
        page.click('#v5Mic')
        page.wait_for_selector('#v5Type', timeout=4000)
        page.fill('#v5Type', 'compra leche y pan')
        page.click('#v5Sheet [data-act="save"]')
        page.wait_for_selector('.v5-sheet.is-done', timeout=8000)
        r['typed'] = page.inner_text('#v5Sheet').replace('\n', ' ')
        r['calls2'] = list(calls2)
        page.click('#v5Sheet [data-act="close"]')
        r['closed'] = page.evaluate("document.getElementById('v5Sheet').hidden")
        ctx.close()

        # tap to see more: each card opens over the area under the day line, and closes by itself after 15 s
        ctx, page = open_page(moments['morning'])
        zone = page.evaluate("""(() => { const a = document.querySelector('.v5-strip').getBoundingClientRect(), b = document.getElementById('v5Cards').getBoundingClientRect();
          return [Math.round(Math.min(a.top, b.top)), Math.round(b.bottom), Math.round(b.left), Math.round(b.right)]; })()""")
        r['opened'] = {}
        for name, sel in (('event', '.v5-stop[data-i="0"] .v5-stop-dot'), ('next', '#v5Next .v5-next-title'), ('power', '#v5Power .v5-price'),
                          ('agenda', '#v5Agenda .v5-corner'), ('lists', '#v5Lists .v5-corner'), ('sea', '#v5Sea h3'), ('week', '#v5Week'),
                          ('hours', '#v5Hours .v5-hour:nth-child(3)'), ('music', '#v5Music .v5-song')):
            page.click(sel)
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT / f'v5-open-{name}.png'))
            r['opened'][name] = page.evaluate("""(zone) => { const d = document.getElementById('v5Detail'), q = d.getBoundingClientRect();
              return { shown: !d.hidden, fills: [Math.round(q.top), Math.round(q.bottom), Math.round(q.left), Math.round(q.right)].every((v, i) => Math.abs(v - zone[i]) <= 2),
                text: d.innerText.replace(/\\s+/g, ' ').slice(0, 800) }; }""", zone)
            r['opened'][name]['problems'] = page.evaluate(PROBLEMS, ['#v5Detail'])
            if name == 'hours':  # by hours, then the tab to the days
                r['opened'][name]['cols'] = page.evaluate("document.querySelectorAll('#v5Detail .v5-wd').length")
                page.click('#v5Detail [data-wview="week"]')
                page.wait_for_timeout(300)
                r['opened'][name]['tab_week'] = page.evaluate("document.querySelector('#v5Detail h2').textContent")
            if name == 'music':  # the big cover, where it plays from, what comes next; its play button works
                page.wait_for_timeout(1200)
                page.screenshot(path=str(OUT / 'v5-open-music.png'))
                r['opened'][name]['text'] = page.evaluate("document.getElementById('v5Detail').innerText.replace(/\\s+/g, ' ')")
                r['opened'][name]['next'] = page.evaluate("document.querySelectorAll('#v5Detail .v5-mu-next li').length")
                r['opened'][name]['problems'] = page.evaluate(PROBLEMS, ['#v5Detail'])
                page.click('#v5Detail [data-mact="toggle"]')
                page.wait_for_timeout(1500)
                r['opened'][name]['paused'] = any(m == 'PUT' and pth.endswith('/pause') for m, pth, _ in SP_LOGS[-1])
            if name == 'lists':  # ticking inside the opened card
                page.locator('#v5Detail li').first.click()
                page.wait_for_timeout(1500)
                r['opened'][name]['after_tick'] = page.evaluate("[...document.querySelectorAll('#v5Detail li span')].map((e) => e.textContent)")
            page.click('#v5Detail [data-act="dclose"]')
            page.wait_for_timeout(350)
        page.click('#v5Power .v5-price')
        page.wait_for_timeout(15800)
        r['auto_closed'] = page.evaluate("document.getElementById('v5Detail').hidden")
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
        # the big temperature: the station's while its reading is under 30 minutes old, the model's otherwise
        r['station'] = {}
        for name, mins in (('fresh', 8), ('stale', 50)):
            st = {'estacion': 'ESPVA4600000046021B', 'nombre': 'Valencia - Caravaca', 'temperatura': 31.4,
                  'medido': (moments['morning'] - dt.timedelta(minutes=mins)).astimezone(dt.timezone.utc).isoformat()}
            ctx, page = open_page(moments['morning'], station=st)
            page.wait_for_timeout(1500)
            r['station'][name] = page.evaluate("() => ({ big: document.querySelector('#v5Now b')?.textContent ?? null, dbg: window.wallDebug.station() })")
            ctx.close()

        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    print('errors:', errors)

    checks = [
        r['station']['fresh']['big'] == '31°' and r['station']['fresh']['dbg']['measured'] is True,
        r['station']['stale']['big'] != '31°' and r['station']['stale']['dbg']['measured'] is False and r['station']['stale']['big'] == f"{r['station']['stale']['dbg']['model']['temp']}°",
        r['morning']['shown'] and not r['morning']['v3'] and not r['morning']['dark'],
        r['morning']['clock'] == '09:48' and r['morning']['clockSize'] >= 120 and r['morning']['temp'] >= 80,
        'Sal' in (r['morning']['action'] or '') and 'tone-soon' in r['morning']['actionCls'],
        r['morning']['hours'][0] == 'Ahora' and len(r['morning']['hours']) == 8 and any(h.endswith('*') for h in r['morning']['hours']),
        r['morning']['icons'] >= 2 and r['morning']['day'] == 'Hoy' and r['morning']['bars'] == 24,
        r['morning']['cards'] == ['v5Agenda', 'v5Lists', 'v5Sea', 'v5Week'] and r['morning']['music'],  # the sea card every day
        r['friday']['cards'] == ['v5Agenda', 'v5Lists', 'v5Sea', 'v5Week'] and ' kn ' in r['friday']['cardText'][2],
        all(' kn ' in r[k]['cardText'][-2] for k in ('empty-both', 'empty-agenda', 'empty-lists', 'afternoon')),  # with its wind
        len(r['morning']['wdays']) == 6 and r['morning']['wdays'][0] == 'Jue' and len(r['afternoon']['wdays']) == 6,
        r['morning']['light'] and r['morning']['sun'] == ['08:01', '17:52'] and r['evening']['sun'] == ['08:01', '17:52'],
        r['evening']['dark'] and r['evening']['day'] == 'Mañana' and r['evening']['pills'] == ['Mañana: Cumple Ana'],
        all(r[k]['lists'] == ['Leche', 'Pan', 'Llamar al fontanero'] for k in ('morning', 'afternoon', 'evening')),
        r['empty-both']['cards'] == ['v5Agenda', 'v5Sea', 'v5Week'] and 'ni en Compra o Pared' in r['empty-both']['cardText'][0],
        r['empty-agenda']['cards'] == ['v5Lists', 'v5Sea', 'v5Week'],
        r['empty-lists']['cards'] == ['v5Agenda', 'v5Sea', 'v5Week'],
        'Aviso' in (r['warning']['action'] or ''),
        not any(r[k] for k in r if k.endswith('_problems')),
        r['ticked'] == ['Pan', 'Llamar al fontanero'],
        all(o['shown'] and o['fills'] and not o['problems'] for o in r['opened'].values()),
        'Dentista' in r['opened']['event']['text'] and 'Clínica Dental Sorolla' in r['opened']['event']['text'] and 'Sal a las 10:00' in r['opened']['event']['text'],
        'Dentista' in r['opened']['next']['text'] and 'Más barata' in r['opened']['power']['text'] and 'Reunión equipo' in r['opened']['agenda']['text'],
        r['opened']['lists']['after_tick'] == ['Pan', 'Llamar al fontanero'] and 'Mar ·' in r['opened']['sea']['text'] and 'UV' in r['opened']['week']['text'],
        r['auto_closed'],
        r['morning']['mic'].startswith('v5-mic round in v5-actrow'),
        r['afternoon']['grey'] == ['var(--tile)'],  # the dentist, finished, in grey
        r['afternoon']['power']['cur'] == 11 and r['afternoon']['power']['none'] == 3 and r['afternoon']['power']['axis'] == ['3 h', 'ahora', '2 h'],
        r['xmas']['night']['full'] == '12 días para Nochebuena' and r['xmas']['night']['pill'] in ('12 días para Nochebuena', '12 días') and r['xmas']['night']['snow'] == 'block' and r['xmas']['night']['flakes'] == 28,
        r['xmas']['night']['lights'] == 12,
        r['xmas']['flight']['flight'] == 'v5-flight santa',
        r['xmas']['nochebuena']['full'] == 'Hoy es Nochebuena' and r['xmas']['nochebuena']['fest'] == ['Nochebuena'] and r['xmas']['nochebuena']['snow'] == 'none',
        r['xmas']['campanadas']['full'] == 'Campanadas en 20 min' and not r['xmas']['campanadas']['resting'] and r['xmas']['campanadas']['fest'] == ['Campanadas'],
        r['xmas']['newyear']['fireworks'] == 6 and not r['xmas']['newyear']['resting'],  # the sign only if the header has room
        r['xmas']['reyes']['full'] == '3 días para Reyes' and r['xmas']['reyes_tap']['flight'] == 'v5-flight reyes',
        r['xmas']['february']['pill'] is None and r['xmas']['february']['flight'] is None and r['xmas']['february']['lights'] == 0,
        r['sea_open']['hours'] == 11 and r['sea_open']['skies'] == 11 and r['sea_open']['legend'][:3] == ['hora', 'tiempo', 'viento'],
        all(s['boat'] and s['lights'] == 3 and ' kn ' in s['text'] and s['boatH'] >= 45 for s in r['short'].values()) and r['short_problems'] == [],
        r['nightcalm']['cardText'][1].startswith('Mañana 8 kn') and r['nightcalm']['boat'],
        r['opened']['hours']['cols'] == 12 and r['opened']['hours']['tab_week'] == 'Próximos días' and 'Tiempo por horas' in r['opened']['hours']['text'],
        all(s in r['opened']['music']['text'] for s in ('De la lista Para la tarde', 'Luz de tarde', 'Los Ejemplos', 'Días de sol · 2021', 'En Salón', 'A continuación'))
          and r['opened']['music']['next'] == 4 and r['opened']['music']['paused'],
        not r['afternoon']['action'] or 'avadora' not in r['afternoon']['action'],
        r['late']['power']['cur'] == 11 and r['late']['power']['none'] == 0 and r['late']['power']['axis'] == ['12 h', 'ahora', '11 h']
          and r['late']['power']['cheap'] == 'Más barata mañana 2–4 h',
        r['morning']['end'] and r['morning']['boat'],  # the dentist's tooth; the boat
        not any(r[k].get('boatHits') for k in r if isinstance(r[k], dict) and 'boatHits' in r[k]),  # the boat clear of the text
        r['noaction']['action'] is None and r['noaction']['mic'] == 'v5-mic pill in v5-date-row with icon',
        'Hoy 21:00 · Sacar la basura' in r['said'] and 'Quitado' in r['undone'],
        any(c.startswith('recuerda=Sacar%20la%20basura&inicio=2026-12-09T20%3A00') for c in r['calls']),
        any(c.startswith('deshaz=evento&id=ev123') for c in r['calls']),
        'En Compra Leche, Pan' in r['typed'] and r['calls2'] == ['apunta=compra&texto=Leche%2C%20Pan'] and r['closed'],
        r['edit']['more'] == 1 and r['edit']['menu'] == ['Editar', 'Eliminar'],
        r['edit']['form'] == ['title=Pádel', 'day=2026-12-09', 'from=18:00', 'to=19:30'] and r['edit']['form_problems'] == [],
        r['edit']['held'] == 'Pádel con Luis' and r['edit']['held_outside'],
        'Guardado' in r['edit']['saved'] and r['edit']['closed'] and '18:30 Pádel con Luis' in r['edit']['stops_after_edit'],
        '¿Eliminar este evento?' in r['edit']['confirm'] and 'Llamada con Marta' in r['edit']['confirm'],
        not any('Marta' in s for s in r['edit']['stops_after_delete']),
        any(c.startswith('cambia=ev2%40google.com&inicio=') and 'titulo=P%C3%A1del%20con%20Luis&empieza=2026-12-09T17%3A30' in c for c in r['edit']['calls']),
        any(c.startswith('borra=ev1%40google.com&inicio=2026-12-09T14%3A00') for c in r['edit']['calls']),
        r['try_on'] and r['try_off'],
        not errors,
    ]
    ok = all(checks)
    if not ok:
        print('failed checks (0-based):', [i for i, c in enumerate(checks) if not c])
        import inspect, re as _re
        src = inspect.getsource(main).split('checks = [', 1)[1].split('\n')
        rows = [l.strip() for l in src if l.strip() and not l.strip().startswith('#')]
        for i, c in enumerate(checks):
            if not c and i < len(rows):
                print('  FAILED', i, rows[i][:160])
    print('RESULT', 'OK' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
