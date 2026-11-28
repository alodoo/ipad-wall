"""UI check at iPad 10.2" size with mocked Open-Meteo.

Run:  PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui.py OUT_DIR
Serves the repo on localhost, takes screenshots and fails on console errors.
"""
import datetime as dt
import functools
import http.server
import json
import sys
import threading
from pathlib import Path
from zoneinfo import ZoneInfo

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/ipad-wall-shots')
OUT.mkdir(parents=True, exist_ok=True)
TZ = ZoneInfo('Europe/Madrid')


def ts(d):
    return int(d.timestamp())


def forecast(now, rain_in_min=None, code=2):
    day0 = now.replace(hour=0, minute=0, second=0, microsecond=0)
    base = now.replace(minute=(now.minute // 15) * 15, second=0, microsecond=0)
    m_t = [ts(base + dt.timedelta(minutes=15 * i)) for i in range(-2, 16)]
    m_p = []
    for t in m_t:
        ahead = (t - ts(now)) / 60
        m_p.append(0.7 if rain_in_min is not None and rain_in_min - 7 <= ahead < rain_in_min + 30 else 0)
    h0 = now.replace(minute=0, second=0, microsecond=0)
    h_t = [ts(h0 + dt.timedelta(hours=i)) for i in range(48)]
    days = [day0 + dt.timedelta(days=i) for i in range(7)]
    return {
        'current': {'time': ts(now), 'temperature_2m': 16.3, 'apparent_temperature': 14.8, 'weather_code': code,
                    'is_day': 1 if now.replace(hour=8, minute=1) <= now < now.replace(hour=17, minute=52) else 0,
                    'precipitation': 0, 'wind_speed_10m': 11.2},
        'minutely_15': {'time': m_t, 'precipitation': m_p},
        'hourly': {'time': h_t, 'temperature_2m': [15] * 48, 'weather_code': [2] * 48,
                   'precipitation_probability': [10] * 48, 'precipitation': [0] * 48},
        'daily': {
            'time': [ts(d) for d in days],
            'weather_code': [2, 1, 61, 80, 3, 0, 1],
            'temperature_2m_max': [18.2, 19.4, 15.1, 16.0, 17.2, 20.1, 19.0],
            'temperature_2m_min': [9.1, 10.2, 11.0, 9.8, 8.4, 9.9, 10.5],
            'precipitation_probability_max': [5, 10, 80, 55, 20, 0, 5],
            'sunrise': [ts(d.replace(hour=8, minute=1)) for d in days],
            'sunset': [ts(d.replace(hour=17, minute=52)) for d in days],
        },
    }


def make_photo(path):
    w, h = 4000, 3000
    img = Image.new('RGB', (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):
        k = y / h
        d.line([(0, y), (w, y)], fill=(int(40 + 200 * k), int(70 + 90 * k), int(140 - 60 * k)))
    d.rectangle([0, int(h * 0.72), w, h], fill=(30, 40, 52))
    for i in range(14):
        x = 200 + i * 280
        d.rectangle([x, int(h * 0.55) - (i % 4) * 90, x + 200, int(h * 0.72)], fill=(22, 30, 40))
    img.save(path, quality=88)


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    handler.log_message = lambda *a, **k: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    srv = serve()
    url = f'http://127.0.0.1:{srv.server_address[1]}/'
    photo = OUT / 'test-photo.jpg'
    make_photo(photo)
    errors = []
    results = {}

    with sync_playwright() as p:
        browser = p.chromium.launch()

        def open_at(when, viewport=(1080, 810), rain_in_min=None, offline=False, code=2):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]},
                                      device_scale_factor=2, timezone_id='Europe/Madrid', locale='es-ES',
                                      has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and errors.append(f'{when}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{when}: {e}'))
            page.clock.set_fixed_time(when)
            if offline:
                page.route('https://api.open-meteo.com/**', lambda r: r.abort())
            else:
                body = json.dumps(forecast(when, rain_in_min, code))
                page.route('https://api.open-meteo.com/**',
                           lambda r: r.fulfill(status=200, content_type='application/json', body=body,
                                               headers={'access-control-allow-origin': '*'}))
            page.route('https://geocoding-api.open-meteo.com/**', lambda r: r.fulfill(
                status=200, content_type='application/json', headers={'access-control-allow-origin': '*'},
                body=json.dumps({'results': [{'name': 'Paterna', 'latitude': 39.50, 'longitude': -0.44,
                                              'admin2': 'Valencia', 'country': 'España'}]})))
            page.goto(url)
            page.wait_for_function("document.getElementById('temp').textContent !== '--' || document.getElementById('stale').textContent")
            page.wait_for_timeout(400)
            return ctx, page

        day = dt.datetime(2026, 11, 28, 15, 40, tzinfo=TZ)

        ctx, page = open_at(day, rain_in_min=35)
        page.screenshot(path=str(OUT / '1-dia-sin-fotos.png'))
        results['rain_sentence'] = page.text_content('#rain')
        results['sun_note'] = page.inner_text('#sunnote')
        results['week_days'] = page.locator('#week li').count()

        # settings + photos
        page.mouse.click(700, 300)
        page.click('#openSettings')
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / '2-ajustes.png'))
        page.fill('#placeQuery', 'Paterna')
        page.click('#placeSearch')
        page.wait_for_selector('#placeResults button')
        page.click('#placeResults button')
        page.wait_for_timeout(300)
        results['place'] = page.text_content('#placeNow')
        page.set_input_files('#photoInput', [str(photo), str(photo)])
        page.wait_for_function("document.getElementById('photoProgress').textContent.startsWith('Añadidas')", timeout=20000)
        results['photo_progress'] = page.text_content('#photoProgress')
        results['photo_count'] = page.text_content('#photoCount')
        size = page.evaluate("""async () => {
            const db = await new Promise(r => { const q = indexedDB.open('ipad-wall', 1); q.onsuccess = () => r(q.result); });
            const rec = await new Promise(r => { const q = db.transaction('photos').objectStore('photos').getAll(); q.onsuccess = () => r(q.result[0]); });
            return [rec.w, rec.h, rec.blob.size];
        }""")
        results['stored_photo_w_h_bytes'] = size
        page.click('#settingsForm button[value=done]')
        page.wait_for_timeout(3000)
        page.screenshot(path=str(OUT / '3-dia-con-foto.png'))
        ctx.close()

        ctx, page = open_at(dt.datetime(2026, 11, 28, 19, 30, tzinfo=TZ))
        page.screenshot(path=str(OUT / '4-tarde-noche.png'))
        results['evening_note'] = page.inner_text('#sunnote')
        ctx.close()

        ctx, page = open_at(dt.datetime(2026, 11, 29, 2, 10, tzinfo=TZ))
        results['night_visible'] = page.is_visible('#night')
        page.screenshot(path=str(OUT / '5-modo-noche.png'))
        page.mouse.click(500, 400)
        page.wait_for_timeout(200)
        results['night_after_tap'] = page.is_visible('#night')
        ctx.close()

        ctx, page = open_at(day, viewport=(810, 1080))
        page.screenshot(path=str(OUT / '6-vertical.png'))
        overflow = page.evaluate("document.documentElement.scrollHeight > innerHeight || [...document.querySelectorAll('.wall > *')].some(e => e.getBoundingClientRect().bottom > innerHeight + 1)")
        results['portrait_overflow'] = overflow
        ctx.close()

        ctx, page = open_at(day, offline=True)
        results['offline_stale'] = page.text_content('#stale')
        page.screenshot(path=str(OUT / '7-sin-conexion.png'))
        ctx.close()

        # weather animations: automatic mapping, then every preset
        ctx, page = open_at(day, code=63)
        results['auto_scene_for_rain_code'] = page.get_attribute('#ambient', 'data-scene')
        ctx.close()
        ctx, page = open_at(dt.datetime(2026, 11, 28, 21, 0, tzinfo=TZ), code=0)
        results['auto_scene_clear_night'] = page.get_attribute('#ambient', 'data-scene')
        page.wait_for_timeout(600)
        page.screenshot(path=str(OUT / 'escena-auto-noche.png'))
        ctx.close()
        ctx, page = open_at(day)
        shots = []
        for mode in ['sol', 'sol-nubes', 'nublado', 'lluvia', 'tormenta', 'tormenta-electrica', 'nieve', 'niebla', 'estrellas']:
            page.evaluate("m => { const s = document.getElementById('ambientMode'); s.value = m; s.dispatchEvent(new Event('change')); }", mode)
            page.wait_for_timeout(700)
            assert page.get_attribute('#ambient', 'data-scene') == mode, mode
            if mode.startswith('tormenta'):
                page.evaluate('() => window.wallDebug.strike()')
                page.wait_for_timeout(30)
                b = page.evaluate('() => window.wallDebug.lastBolt()')
                assert b and b['top'] < 0 and b['bottom'] > b['height'], f'bolt must cross the screen: {b}'
                results[f'bolt_{mode}'] = 'cruza la pantalla'
            path = OUT / f'escena-{mode}.png'
            page.screenshot(path=str(path))
            shots.append((mode, path))
        page.evaluate("() => { const s = document.getElementById('ambientMode'); s.value = 'off'; s.dispatchEvent(new Event('change')); }")
        results['scene_off'] = page.get_attribute('#ambient', 'data-scene')
        ctx.close()
        sheet = Image.new('RGB', (1080 * 2, 810 * 5), (0, 0, 0))
        for i, (mode, path) in enumerate(shots):
            im = Image.open(path).resize((1080, 810))
            sheet.paste(im, ((i % 2) * 1080, (i // 2) * 810))
        sheet.save(OUT / 'escenas.png')

        ctx, page = open_at(day)
        overflow_l = page.evaluate("[...document.querySelectorAll('.wall > *')].some(e => e.getBoundingClientRect().bottom > innerHeight + 1)")
        results['landscape_overflow'] = overflow_l
        ctx.close()

        browser.close()
    srv.shutdown()

    for k, v in results.items():
        print(f'{k}: {v}')
    # the offline run aborts Open-Meteo on purpose, which Chromium logs as ERR_FAILED
    real_errors = [e for e in errors if 'net::ERR_FAILED' not in e]
    print('console errors:', real_errors or 'none')
    ok = (not real_errors and results['night_visible'] and not results['night_after_tap']
          and not results['portrait_overflow'] and not results['landscape_overflow']
          and results['stored_photo_w_h_bytes'][0] == 2160
          and results['auto_scene_for_rain_code'] == 'lluvia' and results['auto_scene_clear_night'] == 'estrellas'
          and results['scene_off'] == 'nada')
    print('RESULT:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
