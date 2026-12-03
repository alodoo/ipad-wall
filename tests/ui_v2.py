"""Browser checks for the test layout (?layout=v2): next event with the drive, Compra / Pared, Spotify, the 3 days.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v2.py
Two cases: a script that is not updated yet (examples, tagged "ejemplo") and an updated one (real data, taps reach it).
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

    def handle(route):
        q = parse_qs(urlparse(route.request.url).query)
        log.append(route.request.url.split('?', 1)[-1])
        if 'tareas' in q:
            body = {'listas': lists}
        elif 'hecho' in q:
            ok = hecho_ok
            if ok:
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
    return handle


def spotify_api(log):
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
                'item': {'name': 'Luz de tarde', 'duration_ms': 200000, 'artists': [{'name': 'Los Ejemplos'}],
                         'album': {'images': [{'url': 'https://i.scdn.co/image/big', 'width': 640},
                                              {'url': 'https://i.scdn.co/image/mid', 'width': 300},
                                              {'url': 'https://i.scdn.co/image/small', 'width': 64}]}}}))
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

        def open_page(viewport, layout='?layout=v2', script=None, spotify=None, path='app.html'):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=2,
                                      timezone_id='Europe/Madrid', locale='es-ES', has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and errors.append(f'{viewport}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{viewport}: {e}'))
            page.clock.set_fixed_time(WHEN)
            page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'}}))")
            mock_routes(page, WHEN)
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

        visible_tags = "() => [...document.querySelectorAll('.tag-demo')].filter(e => e.getClientRects().length).length"

        # 1. the script is not updated yet: examples everywhere, tagged
        for name, vp in (('horizontal', (1080, 810)), ('vertical', (810, 1080))):
            ctx, page = open_page(vp)
            page.screenshot(path=str(OUT / f'v2-ejemplo-{name}.png'))
            r[f'old_{name}_problems'] = page.evaluate(LAYOUT_PROBLEMS, REGIONS)
            if name == 'horizontal':
                r['old_body_v2'] = page.evaluate("document.body.classList.contains('v2')")
                r['old_days3'] = page.locator('#days3 li').all_inner_texts()
                r['old_next'] = page.inner_text('#next')
                r['old_tags'] = page.evaluate(visible_tags)
                r['old_compra'] = page.locator('#listCompra li').all_inner_texts()
                r['old_music'] = page.inner_text('#musicTitle')
                r['old_v1_days_hidden'] = page.evaluate("getComputedStyle(document.querySelector('.days')).display") == 'none'
                hecho = []
                page.on('request', lambda q: 'hecho=' in q.url and hecho.append(q.url))
                page.click('#listCompra li:has-text("Leche")')
                page.wait_for_timeout(1500)
                r['old_after_tap'] = page.locator('#listCompra li').all_inner_texts()
                r['old_tap_reached_script'] = len(hecho)
                page.click('#musicToggle')
                page.wait_for_timeout(200)
                r['old_toggle_label'] = page.get_attribute('#musicToggle', 'aria-label')
                page.click('#openSettings')  # the tap above showed the button
                page.wait_for_timeout(200)
                r['old_status'] = page.inner_text('#v2Status')
                r['old_diag'] = page.inner_text('#diag')
            ctx.close()

        # 2. the updated script, Spotify connected
        for name, vp in (('horizontal', (1080, 810)), ('vertical', (810, 1080))):
            log, slog = [], []
            ctx, page = open_page(vp, script=new_script(log, WHEN), spotify=spotify_api(slog))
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
            ctx.close()

        # 3. the script says a task could not be ticked: it comes back
        log = []
        ctx, page = open_page((1080, 810), script=new_script(log, WHEN, hecho_ok=False), spotify=spotify_api([]))
        page.click('#listPared li:has-text("Llamar al fontanero")')
        page.wait_for_timeout(1900)
        r['revert_pared'] = page.locator('#listPared li').all_inner_texts()
        ctx.close()

        # 4. the normal wall shows none of this
        ctx, page = open_page((1080, 810), layout='')
        r['v1_body_v2'] = page.evaluate("document.body.classList.contains('v2')")
        r['v1_v2_only_shown'] = page.evaluate(
            "[...document.querySelectorAll('.v2-only')].filter(e => getComputedStyle(e).display !== 'none').map(e => e.id || e.className)")
        r['v1_days_shown'] = page.evaluate("getComputedStyle(document.querySelector('.days')).display") != 'none'
        ctx.close()

        # 5. the shell keeps the test layout when it loads the wall and when it swaps in a new copy
        ctx, page = open_page((1080, 810), path='index.html')
        page.wait_for_function("(() => { const f = document.querySelector('iframe.on'); return f && f.contentWindow.wallReady; })()", timeout=20000)
        r['shell_src'] = page.evaluate("document.querySelector('iframe.on').getAttribute('src')")
        r['shell_inner_v2'] = page.evaluate("document.querySelector('iframe.on').contentDocument.body.classList.contains('v2')")
        ctx.close()

        browser.close()
    srv.shutdown()

    for k, v in r.items():
        print(f'{k}: {v}')
    # the fake Spotify answers 401 once on purpose (an expired token), which Chromium logs
    errors = [e for e in errors if 'status of 401' not in e]
    print('console errors:', errors or 'none')
    ok = (not errors
          and all(r[f'{c}_{n}_problems'] == [] for c in ('old', 'new') for n in ('horizontal', 'vertical'))
          and r['old_body_v2'] and len(r['old_days3']) == 3 and r['old_days3'][0].startswith('Hoy')
          and 'Dentista' in r['old_next'] and 'Sal a las 10:00 · 25 min en coche' in r['old_next']
          and r['old_tags'] >= 3 and r['old_compra'][0] == 'Leche' and 'Canción de ejemplo' in r['old_music']
          and r['old_v1_days_hidden'] and 'Leche' not in r['old_after_tap'] and r['old_tap_reached_script'] == 0
          and r['old_toggle_label'] == 'Reproducir' and 'de ejemplo' in r['old_status'] and '(prueba)' in r['old_diag']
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
          and not r['v1_body_v2'] and r['v1_v2_only_shown'] == [] and r['v1_days_shown']
          and 'layout=v2' in r['shell_src'] and r['shell_inner_v2'])
    print('RESULT:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
