"""Browser checks for the design before Horizonte (?layout=v2, kept and switchable in Ajustes): next event with the drive, Compra / Pared, Spotify, the 3 days,
sunset and moon on the sun line.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v2.py
Cases: a script that is not updated yet (those parts stay hidden), ?demo=1 (marked examples, the fullest screen),
an updated script (real data, taps reach it), the classic wall (?layout=v1) and the shell.
"""
import datetime as dt
import io
import json
import sys
from urllib.parse import parse_qs, urlparse

from PIL import Image
from playwright.sync_api import sync_playwright

import ui
from ui import TZ, CAL_URL, OUT, calendar_mock, mock_routes, serve

WHEN = dt.datetime(2026, 11, 28, 9, 40, tzinfo=TZ)

# Everything that must stay inside the screen, side by side without overlapping
REGIONS = ['.time', '.now', '#next', '#agenda', '#lists', '.card-slot', '#music', '#hours', '#days3', '.sun']

LAYOUT_PROBLEMS = """regions => {
  const out = [];
  const vis = (e) => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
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
  // nothing pokes out sideways; in the agenda and the lists nothing is cut at the top or bottom either
  for (const [s, e, r] of boxes) {
    if (s === '.card-slot') continue;
    const tall = s === '#agenda' || s === '#lists';
    for (const c of e.querySelectorAll('*')) {
      if (!vis(c) || c.classList.contains('clock')) continue; // the clock sits a few px left on purpose (optical margin)
      const q = c.getBoundingClientRect();
      if (!q.width || !q.height) continue;
      const name = `${s} ${c.tagName.toLowerCase()}${c.className ? '.' + String(c.className).split(' ')[0] : ''}`;
      if (q.right > r.right + 1 || q.left < r.left - 1) out.push(`${name} pokes out sideways`);
      if (tall && (q.top < r.top - 1 || q.bottom > r.bottom + 1)) out.push(`${name} is cut`);
    }
  }
  return [...new Set(out)];
}"""


def new_script(log, when, hecho_ok=True):
    """An updated script: lists, the drive and Spotify tokens, on top of the calendar."""
    lists = {'compra': [{'id': 'c1', 'titulo': 'Leche'}, {'id': 'c2', 'titulo': 'Pan'}],
             'pared': [{'id': 'p1', 'titulo': 'Llamar al fontanero'}]}
    cal = calendar_mock(when)
    for e in cal['eventos']:
        if e['titulo'] == 'Dentista':
            e['lugar'] = 'Clínica Dental Sorolla'
    dentist = next(e for e in cal['eventos'] if e['titulo'] == 'Dentista')

    opts = {'apply_hecho': True}  # False: Google says ok but other copies still list it for a while

    def handle(route):
        q = parse_qs(urlparse(route.request.url).query)
        log.append(route.request.url.split('?', 1)[-1])
        if 'tareas' in q:
            body = {'listas': lists}
        elif 'hecho' in q:
            ok = hecho_ok
            if ok and opts['apply_hecho']:
                lst = lists[q['lista'][0]]
                lst[:] = [i for i in lst if i['id'] != q['hecho'][0]]
            body = {'ok': ok}
        elif 'viaje' in q:
            body = {'titulo': 'Dentista', 'inicio': dentist['inicio'], 'lugar': dentist['lugar'], 'min': 25, 'km': 11.8}
        elif q.get('spotify') == ['token']:
            body = {'access_token': f'tok{sum(1 for x in log if "spotify=token" in x)}', 'expires_in': 3600}
        elif 'avisos' in q:
            body = ui.warnings_mock(when)
        elif 'radar' in q:
            body = {'actualizado': when.isoformat(), 'radar': 'va', 'imagen': ui.radar_gif(False)}
        else:
            body = cal
        route.fulfill(status=200, content_type='application/json', body=json.dumps(body),
                      headers={'access-control-allow-origin': '*'})
    handle.lists, handle.opts, handle.cal = lists, opts, cal
    return handle


def spotify_api(log, title='Luz de tarde'):
    state = {'playing': True, 'first': True}
    png = io.BytesIO()
    Image.new('RGB', (300, 300), (200, 120, 60)).save(png, 'PNG')

    def handle(route):
        req = route.request
        path = urlparse(req.url).path
        log.append((req.method, path, req.headers.get('authorization')))
        if req.method == 'OPTIONS':
            return route.fulfill(status=204, headers={'access-control-allow-origin': '*',
                                                      'access-control-allow-headers': 'authorization',
                                                      'access-control-allow-methods': 'GET,PUT,POST'})
        cors = {'access-control-allow-origin': '*'}
        if path.endswith('/currently-playing'):
            if state['first']:  # an expired token: the wall gets a fresh one and asks again
                state['first'] = False
                return route.fulfill(status=401, headers=cors, body='{}')
            return route.fulfill(status=200, content_type='application/json', headers=cors, body=json.dumps({
                'is_playing': state['playing'], 'progress_ms': 60000,
                'item': {'name': title, 'duration_ms': 200000, 'artists': [{'name': 'Los Ejemplos'}],
                         'album': {'images': [{'url': 'https://i.scdn.co/image/big', 'width': 640},
                                              {'url': 'https://i.scdn.co/image/mid', 'width': 300},
                                              {'url': 'https://i.scdn.co/image/small', 'width': 64}]}}}))
        item = {'name': title, 'duration_ms': 200000, 'artists': [{'name': 'Los Ejemplos'}],
                'album': {'name': 'Días de sol', 'release_date': '2021-05-07',
                          'images': [{'url': 'https://i.scdn.co/image/big', 'width': 640}, {'url': 'https://i.scdn.co/image/small', 'width': 64}]}}
        if req.method == 'GET' and path.endswith('/me/player'):  # the music panel: device, where it plays from
            return route.fulfill(status=200, content_type='application/json', headers=cors, body=json.dumps({
                'is_playing': state['playing'], 'progress_ms': 60000, 'device': {'name': 'Salón'}, 'shuffle_state': False,
                'context': {'type': 'playlist', 'uri': 'spotify:playlist:abc123'}, 'item': item}))
        if req.method == 'GET' and path.endswith('/me/player/queue'):
            nxt = [('Camino al mar', 'Otra Banda'), ('Verano', 'Los Ejemplos'), ('Noche clara', 'La Prueba'), ('Volver', 'Otra Banda')]
            return route.fulfill(status=200, content_type='application/json', headers=cors, body=json.dumps({
                'currently_playing': item, 'queue': [{'name': n, 'artists': [{'name': a}], 'album': {'images': [{'url': 'https://i.scdn.co/image/small', 'width': 64}]}} for n, a in nxt]}))
        if req.method == 'GET' and '/playlists/' in path:
            return route.fulfill(status=200, content_type='application/json', headers=cors, body=json.dumps({'name': 'Para la tarde'}))
        if path.endswith('/pause'):
            state['playing'] = False
        if path.endswith('/play'):
            state['playing'] = True
        return route.fulfill(status=204, headers=cors)
    return handle, png.getvalue()


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    errors, r = [], {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_page(viewport, layout='?layout=v2', script=None, spotify=None, path='app.html', radar_rain=False, when=WHEN):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and errors.append(f'{viewport}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{viewport}: {e}'))
            page.clock.set_fixed_time(when)
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'}}))")
            mock_routes(page, when, radar_rain=radar_rain)
            if script:
                page.route('https://script.google.com/**', script)
            if spotify:
                handler, art = spotify
                page.route('https://api.spotify.com/**', handler)
                page.route('https://i.scdn.co/**', lambda rt: rt.fulfill(status=200, content_type='image/png', body=art))
            page.goto(base + path + layout)
            if path == 'app.html':
                page.wait_for_function("document.getElementById('temp').textContent !== '--'")
            page.wait_for_timeout(1800)
            return ctx, page

        def cards_cut(page):
            """Cards whose content does not fit the card's height."""
            over = []
            for cid in page.evaluate('() => window.wallDebug.cards()'):
                page.evaluate('id => window.wallDebug.showCard(id)', cid)
                page.wait_for_timeout(120)
                if page.evaluate("(() => { const c = document.querySelector('#cardStage > .card'); return c.scrollHeight > c.clientHeight + 1; })()"):
                    over.append(cid)
            return over

        visible_tags = "() => [...document.querySelectorAll('.tag-demo')].filter(e => e.getClientRects().length).length"

        # 1. the script is not updated yet: lists, drive and music stay hidden; the rest works
        ctx, page = open_page((1080, 810))
        r['old_problems'] = page.evaluate(LAYOUT_PROBLEMS, REGIONS)
        r['old_body_v2'] = page.evaluate("document.body.classList.contains('v2')")
        r['old_hidden'] = page.evaluate("['lists', 'music'].map(id => document.getElementById(id).hidden)")
        r['old_next'] = page.inner_text('#next')
        r['old_after'] = page.evaluate("(document.querySelector('#next .next-after')?.textContent || '').replace(/\\s+/g, '')")
        r['old_next_dot'] = page.evaluate("getComputedStyle(document.querySelector('#next .next-dot')).backgroundColor") != 'rgba(0, 0, 0, 0)'
        r['old_today_bigger'] = page.evaluate("""() => {
          const today = document.querySelector('#agenda .ag-today .ag-item'), other = document.querySelector('#agenda .ag-day:not(.ag-today) .ag-item');
          return !today || !other || parseFloat(getComputedStyle(today).fontSize) > parseFloat(getComputedStyle(other).fontSize);
        }""")
        r['old_tags'] = page.evaluate(visible_tags)
        r['old_agenda'] = page.locator('#agenda .ag-title').all_inner_texts()
        r['old_days3'] = page.locator('#days3 li').all_inner_texts()
        r['old_v1_days_hidden'] = page.evaluate("getComputedStyle(document.querySelector('.days')).display") == 'none'
        r['old_rise'] = page.inner_text('#rise')
        r['old_set'] = page.inner_text('#set')
        r['old_set_dots'] = page.evaluate("[...document.querySelectorAll('#set .score i')].map(i => i.className === 'on' ? 1 : 0)")
        r['old_cards'] = page.evaluate('() => window.wallDebug.cards()')
        r['old_cards_cut'] = cards_cut(page)
        page.evaluate("id => window.wallDebug.showCard(id)", 'prices')
        page.wait_for_timeout(150)
        r['price_bars'] = page.evaluate("""() => {
          const box = document.querySelector('#cardStage .bars').getBoundingClientRect();
          const bars = [...document.querySelectorAll('#cardStage .bars i')];
          return { lit: bars.filter(b => b.classList.contains('cur')).length,
                   floating: bars.filter(b => Math.abs(b.getBoundingClientRect().bottom - box.bottom) > 1).length };
        }""")
        page.mouse.click(300, 160)
        page.click('#openSettings')
        page.wait_for_timeout(200)
        r['old_status'] = page.inner_text('#v2Status')
        r['old_diag'] = page.inner_text('#diag')
        r['old_sunset_setting_hidden'] = not page.locator('input[data-card="sunset"]').is_visible()
        ctx.close()

        # rain near on the radar: the radar card comes back, first
        ctx, page = open_page((1080, 810), radar_rain=True)
        page.wait_for_function("window.wallDebug.cards().includes('radar')", timeout=10000)
        r['rain_cards'] = page.evaluate('() => window.wallDebug.cards()')
        ctx.close()

        # ?demo=1: marked examples everywhere, the fullest screen, in both orientations
        for name, vp in (('horizontal', (1080, 810)), ('vertical', (810, 1080))):
            ctx, page = open_page(vp, layout='?layout=v2&demo=1')
            page.screenshot(path=str(OUT / f'v2-ejemplo-{name}.png'))
            r[f'demo_{name}_problems'] = page.evaluate(LAYOUT_PROBLEMS, REGIONS)
            r[f'demo_{name}_cards_cut'] = cards_cut(page)
            if name == 'horizontal':
                r['demo_tags'] = page.evaluate(visible_tags)
                r['demo_next'] = page.inner_text('#next')
                r['demo_compra'] = page.locator('#listCompra li').all_inner_texts()
                r['demo_music'] = page.inner_text('#musicTitle')
                r['demo_agenda_count'] = page.locator('#agenda .ag-item').count()
                hecho = []
                page.on('request', lambda q: 'hecho=' in q.url and hecho.append(q.url))
                page.click('#listCompra li:has-text("Leche")')
                page.wait_for_timeout(1500)
                r['demo_after_tap'] = page.locator('#listCompra li').all_inner_texts()
                r['demo_tap_reached_script'] = len(hecho)
                page.click('#musicToggle')
                page.wait_for_timeout(200)
                r['demo_toggle_label'] = page.get_attribute('#musicToggle', 'aria-label')
            ctx.close()

        # 2. the updated script, Spotify connected
        for name, vp in (('horizontal', (1080, 810)), ('vertical', (810, 1080))):
            log, slog = [], []
            script = new_script(log, WHEN)
            ctx, page = open_page(vp, script=script, spotify=spotify_api(slog))
            page.wait_for_function("document.getElementById('musicTitle').textContent.includes('Luz de tarde')", timeout=8000)
            page.screenshot(path=str(OUT / f'v2-real-{name}.png'))
            r[f'new_{name}_problems'] = page.evaluate(LAYOUT_PROBLEMS, REGIONS)
            if name == 'horizontal':
                r['new_tags'] = page.evaluate(visible_tags)
                r['new_next'] = page.inner_text('#next')
                r['new_trip_asked_from'] = next((x for x in log if x.startswith('viaje=')), '')
                r['new_compra'] = page.locator('#listCompra li').all_inner_texts()
                r['new_pared'] = page.locator('#listPared li').all_inner_texts()
                r['new_music'] = [page.inner_text('#musicTitle'), page.inner_text('#musicArtist')]
                r['new_art'] = page.evaluate("getComputedStyle(document.getElementById('musicArt')).backgroundImage")
                r['new_token_retry'] = sum(1 for x in log if x == 'spotify=token')
                page.click('#listCompra li:has-text("Pan")')
                page.wait_for_timeout(1700)
                r['new_hecho'] = [x for x in log if x.startswith('hecho=')]
                r['new_compra_after'] = page.locator('#listCompra li').all_inner_texts()
                page.click('#musicToggle')
                page.wait_for_timeout(150)
                r['new_toggle_label'] = page.get_attribute('#musicToggle', 'aria-label')
                page.click('#music button[data-act=next]')
                page.wait_for_timeout(900)
                r['new_spotify_calls'] = [(m, pth.rsplit('/', 1)[-1], a) for m, pth, a in slog if m != 'GET' and m != 'OPTIONS']
                # ticked off on the phone: gone from the wall within half a minute
                script.lists['pared'].clear()
                page.clock.set_fixed_time(WHEN + dt.timedelta(seconds=35))
                page.wait_for_timeout(6000)
                r['phone_tick_gone'] = page.locator('#listPared li').count() == 0
                # added on the phone, and a touch on the wall: there at once
                script.lists['compra'].append({'id': 'c9', 'titulo': 'Aceite'})
                page.clock.set_fixed_time(WHEN + dt.timedelta(seconds=50))
                page.mouse.click(200, 120)
                page.wait_for_timeout(900)
                r['touch_fetch'] = page.locator('#listCompra li').all_inner_texts()
                # ticked here while Google's other copies still list it: it does not come back
                script.opts['apply_hecho'] = False
                page.click('#listCompra li:has-text("Aceite")')
                page.wait_for_timeout(1700)
                page.evaluate('() => window.wallDebug.tasks()')
                page.wait_for_timeout(600)
                r['pending_kept_off'] = 'Aceite' not in page.locator('#listCompra li').all_inner_texts()
                # a new event in Google Calendar: on the wall within 3 minutes
                extra = dict(next(e for e in script.cal['eventos'] if e['titulo'] != 'Dentista' and not e.get('todoElDia'))); extra['titulo'] = 'Cena de prueba'
                fetched0 = sum(1 for x in log if '?' not in x and not x.startswith('tareas') and '=' not in x)
                script.cal['eventos'].append(extra)
                page.clock.set_fixed_time(WHEN + dt.timedelta(seconds=50 + 185))
                page.wait_for_timeout(11000)
                r['agenda_3min'] = 'Cena de prueba' in page.inner_text('#agenda')
                r['agenda_fetches'] = sum(1 for x in log if '?' not in x and not x.startswith('tareas') and '=' not in x) - fetched0
                # another one, and a touch on the wall: there at once
                extra = dict(extra); extra['titulo'] = 'Otra cena'
                script.cal['eventos'].append(extra)
                page.clock.set_fixed_time(WHEN + dt.timedelta(seconds=50 + 185 + 40))
                page.mouse.click(200, 120)
                page.wait_for_timeout(1000)
                r['agenda_touch'] = 'Otra cena' in page.inner_text('#agenda')
            ctx.close()

        # time to go: "Sal ya" sits in its card like the other lines
        go_time = WHEN.replace(hour=10, minute=2)
        ctx, page = open_page((1080, 810), script=new_script([], go_time), spotify=spotify_api([]), when=go_time)
        page.wait_for_selector('#next .next-go')
        r['go_now'] = {'text': page.inner_text('#next .next-go'), 'problems': page.evaluate(LAYOUT_PROBLEMS, REGIONS),
                       'aligned': page.evaluate("Math.abs(document.querySelector('#next .next-go').getBoundingClientRect().left - document.querySelector('#next .next-main').getBoundingClientRect().left) < 2")}
        ctx.close()

        # 3. the script says a task could not be ticked: it comes back
        log = []
        ctx, page = open_page((1080, 810), script=new_script(log, WHEN, hecho_ok=False), spotify=spotify_api([]))
        page.click('#listPared li:has-text("Llamar al fontanero")')
        page.wait_for_timeout(1900)
        r['revert_pared'] = page.locator('#listPared li').all_inner_texts()
        ctx.close()

        # an exact home address in Ajustes › Ubicación: the drive is then measured from there
        log = []
        ctx, page = open_page((1080, 810), script=new_script(log, WHEN), spotify=spotify_api([]))
        page.route('https://nominatim.openstreetmap.org/**', lambda rt: rt.fulfill(
            status=200, content_type='application/json', headers={'access-control-allow-origin': '*'},
            body=json.dumps([{'lat': '39.4712', 'lon': '-0.3601', 'display_name': 'Calle Mayor, 3, València',
                              'address': {'road': 'Calle Mayor', 'house_number': '3', 'postcode': '46001',
                                          'city': 'València', 'country': 'España'}}])))
        page.mouse.click(300, 160)
        page.click('#openSettings')
        page.fill('#placeQuery', 'Calle Mayor 3, Valencia')
        page.click('#placeSearch')
        page.wait_for_selector('#placeResults button')
        r['address_result'] = page.inner_text('#placeResults button')
        page.click('#placeResults button')
        page.wait_for_timeout(300)
        r['address_now'] = page.text_content('#placeNow')
        page.click('#settingsForm button[value=done]')
        page.wait_for_timeout(600)
        r['address_trip_from'] = [x for x in log if x.startswith('viaje=')][-1]
        ctx.close()

        # at night the song shows under the next event, in the night screen's own type, with a note
        night = dt.datetime(2026, 11, 29, 1, 30, tzinfo=TZ)
        for key, title in (('night_song', 'Luz de tarde'), ('night_long', 'Una canción con un título larguísimo que no cabe en la columna de la noche')):
            ctx, page = open_page((1080, 810), script=new_script([], night), spotify=spotify_api([], title), when=night)
            page.wait_for_function("document.querySelector('#nightLine .nl-music') !== null", timeout=8000)
            r[key] = page.evaluate("""() => {
              const m = document.querySelector('#nightLine .nl-music'), ev = document.querySelector('#nightLine .nl-ev');
              const r = m.getBoundingClientRect(), cs = getComputedStyle(m), ce = getComputedStyle(ev || m);
              return { text: m.textContent, note: !!m.querySelector('svg'), sameType: cs.fontFamily === ce.fontFamily && cs.fontSize === ce.fontSize && cs.color === ce.color,
                       inside: r.right <= innerWidth + 1 && r.left >= -1, below: !ev || ev.getBoundingClientRect().bottom <= r.top + 1 };
            }""")
            if key == 'night_song':
                page.screenshot(path=str(OUT / 'v2-noche-musica.png'))
            ctx.close()

        # 4. the classic wall (?layout=v1) shows none of this
        ctx, page = open_page((1080, 810), layout='?layout=v1')
        r['v1_body_v2'] = page.evaluate("document.body.classList.contains('v2')")
        r['v1_v2_only_shown'] = page.evaluate(
            "[...document.querySelectorAll('.v2-only')].filter(e => getComputedStyle(e).display !== 'none').map(e => e.id || e.className)")
        r['v1_days_shown'] = page.evaluate("getComputedStyle(document.querySelector('.days')).display") != 'none'
        ctx.close()

        # 5. the shell loads this design, or the classic one, when asked (Horizonte by default: ui_v3.py)
        for key, layout in (('shell', '?layout=v2'), ('shell_v1', '?layout=v1')):
            ctx, page = open_page((1080, 810), path='index.html', layout=layout)
            page.wait_for_function("(() => { const f = document.querySelector('iframe.on'); return f && f.contentWindow.wallReady; })()", timeout=20000)
            r[f'{key}_src'] = page.evaluate("document.querySelector('iframe.on').getAttribute('src')")
            r[f'{key}_inner_v2'] = page.evaluate("document.querySelector('iframe.on').contentDocument.body.classList.contains('v2')")
            if key == 'shell':
                # swiping up anywhere (the card, the agenda, the bottom) never moves the page: no black band
                cdp = page.context.new_cdp_session(page)
                for x, y in ((860, 600), (300, 500), (540, 760)):
                    cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
                    for k in range(1, 9):
                        cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y - 40 * k}]})
                    cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
                    page.mouse.wheel(0, 400)
                page.wait_for_timeout(300)
                r['shell_scroll'] = page.evaluate("""() => { const w = document.querySelector('iframe.on').contentWindow;
                  return [scrollY, w.scrollY, document.scrollingElement.scrollTop, w.document.scrollingElement.scrollTop,
                          Math.round(w.document.querySelector('.wall').getBoundingClientRect().bottom) - w.innerHeight]; }""")
            ctx.close()

        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    # the fake Spotify answers 401 once on purpose (an expired token), which Chromium logs
    errors = [e for e in errors if 'status of 401' not in e]
    print('console errors:', errors or 'none')
    ok = (not errors
          and r['old_problems'] == [] and all(r[f'{c}_{n}_problems'] == [] for c in ('demo', 'new') for n in ('horizontal', 'vertical'))
          and r['old_body_v2'] and r['old_hidden'] == [True, True] and r['old_tags'] == 0
          and 'Dentista' in r['old_next'] and '10:30' in r['old_next'] and 'coche' not in r['old_next']
          and r['old_after'] == 'Después15:00LlamadaconMarta' and 'Próximo · hoy' in r['old_next'] and r['old_next_dot']
          and len(r['old_agenda']) >= 3 and 'Dentista' not in r['old_agenda'] and 'Llamada con Marta' not in r['old_agenda'] and r['old_today_bigger']
          and len(r['old_days3']) == 3 and r['old_days3'][0].startswith('Hoy') and r['old_v1_days_hidden']
          and 'Amanecer 08:01' in r['old_rise'] and '%' in r['old_rise']
          and 'Atardecer 17:52' in r['old_set'] and 'Visibilidad 24 km' in r['old_set'] and len(r['old_set_dots']) == 4
          and 'sunset' not in r['old_cards'] and 'radar' not in r['old_cards'] and r['old_cards_cut'] == []
          and 'falta actualizar el script' in r['old_status'] and 'Colores de la agenda: los del calendario' in r['old_status'] and 'prueba' not in r['old_diag']
          and r['old_sunset_setting_hidden']
          and r['price_bars'] == {'lit': 1, 'floating': 0}
          and r['go_now']['text'].startswith('Sal ya') and r['go_now']['problems'] == [] and r['go_now']['aligned']
          and r['rain_cards'][0] == 'radar' and r['demo_horizontal_cards_cut'] == [] and r['demo_vertical_cards_cut'] == []
          and r['demo_tags'] >= 3 and 'Sal a las 10:00 · 25 min en coche' in r['demo_next']
          and r['demo_compra'][0] == 'Leche' and 'Canción de ejemplo' in r['demo_music'] and r['demo_agenda_count'] >= 4
          and 'Leche' not in r['demo_after_tap'] and r['demo_tap_reached_script'] == 0 and r['demo_toggle_label'] == 'Reproducir'
          and r['new_tags'] == 0
          and 'Sal a las 10:00 · 25 min en coche' in r['new_next'] and 'Clínica Dental Sorolla' in r['new_next']
          and r['new_trip_asked_from'] == 'viaje=1&desde=39.4699,-0.3763'
          and r['new_compra'] == ['Leche', 'Pan'] and r['new_pared'] == ['Llamar al fontanero']
          and r['new_music'] == ['Luz de tarde', 'Los Ejemplos'] and 'i.scdn.co/image/mid' in r['new_art']
          and r['new_token_retry'] == 2
          and r['new_hecho'] == ['hecho=c2&lista=compra'] and r['new_compra_after'] == ['Leche']
          and r['new_toggle_label'] == 'Reproducir'
          and ('PUT', 'pause', 'Bearer tok2') in r['new_spotify_calls'] and ('POST', 'next', 'Bearer tok2') in r['new_spotify_calls']
          and r['revert_pared'] == ['Llamar al fontanero']
          and 'Luz de tarde' in r['night_song']['text'] and 'Los Ejemplos' in r['night_song']['text'] and r['night_song']['note']
          and r['night_song']['sameType'] and r['night_song']['below'] and r['night_long']['inside']
          and r['agenda_3min'] and r['agenda_touch']
          and r['phone_tick_gone'] and 'Aceite' in r['touch_fetch'] and r['pending_kept_off']
          and r['address_result'].startswith('Calle Mayor, 3') and 'Calle Mayor, 3' in r['address_now']
          and r['address_trip_from'] == 'viaje=1&desde=39.4712,-0.3601'
          and not r['v1_body_v2'] and r['v1_v2_only_shown'] == [] and r['v1_days_shown']
          and 'layout=v2' in r['shell_src'] and r['shell_inner_v2'] and r['shell_scroll'] == [0, 0, 0, 0, 0]
          and 'layout=v1' in r['shell_v1_src'] and not r['shell_v1_inner_v2'])
    print('RESULT:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
