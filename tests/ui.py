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
        'hourly': {'time': h_t, 'temperature_2m': [16 - (i % 12) // 2 for i in range(48)],
                   'weather_code': [2 if i < 3 else 61 if i < 5 else 3 for i in range(48)],
                   'precipitation_probability': [10 if i < 3 else 60 if i < 5 else 15 for i in range(48)],
                   'precipitation': [0] * 48,
                   'is_day': [1 if 8 <= (h0 + dt.timedelta(hours=i)).hour < 18 else 0 for i in range(48)],
                   'cloud_cover_low': [5] * 48, 'cloud_cover_mid': [20] * 48, 'cloud_cover_high': [50] * 48,
                   'uv_index': [4 if 11 <= (h0 + dt.timedelta(hours=i)).hour <= 15 else 0.5 for i in range(48)],
                   'visibility': [24140] * 48},
        'daily': {
            'time': [ts(d) for d in days],
            'weather_code': [2, 1, 61, 80, 3, 0, 1],
            'temperature_2m_max': [18.2, 19.4, 15.1, 16.0, 17.2, 20.1, 19.0],
            'temperature_2m_min': [9.1, 10.2, 11.0, 9.8, 8.4, 9.9, 10.5],
            'precipitation_probability_max': [5, 10, 80, 55, 20, 0, 5],
            'uv_index_max': [4.2, 3.1, 1.5, 2.0, 3.3, 3.8, 3.0],
            'sunrise': [ts(d.replace(hour=8, minute=1)) for d in days],
            'sunset': [ts(d.replace(hour=17, minute=52)) for d in days],
        },
    }


def wind_mock(now):
    h0 = now.replace(hour=0, minute=0, second=0, microsecond=0)
    t = [ts(h0 + dt.timedelta(hours=i)) for i in range(72)]
    return {'hourly': {'time': t, 'wind_speed_10m': [9 + (i % 24) // 3 for i in range(72)],
                       'wind_gusts_10m': [14 + (i % 24) // 2 for i in range(72)], 'wind_direction_10m': [110] * 72}}


def marine_mock(now):
    h0 = now.replace(hour=0, minute=0, second=0, microsecond=0)
    t = [ts(h0 + dt.timedelta(hours=i)) for i in range(72)]
    return {'hourly': {'time': t, 'wave_height': [0.5 + (i % 24) / 40 for i in range(72)]}}


def air_mock():
    return {'current': {'european_aqi': 18, 'grass_pollen': 2.0, 'olive_pollen': None, 'birch_pollen': 0.1,
                        'alder_pollen': None, 'mugwort_pollen': 0.0, 'ragweed_pollen': 0.0}}


def ree_mock(now):
    day = now.strftime('%Y-%m-%d')
    vals = []
    for hh in range(24):
        v = 95 if 13 <= hh < 16 else 240 if 19 <= hh < 22 else 160 - hh
        vals.append({'value': v, 'percentage': 0.5, 'datetime': f'{day}T{hh:02d}:00:00.000+01:00'})
    return {'included': [{'type': 'PVPC', 'attributes': {'values': vals}}]}


CAL_URL = 'https://script.google.com/macros/s/TEST123abc/exec'


def calendar_mock(when):
    d0 = when.replace(hour=0, minute=0, second=0, microsecond=0)
    def ev(day, h, m, mins, title, color='#7986CB'):
        s = d0 + dt.timedelta(days=day, hours=h, minutes=m)
        return {'titulo': title, 'inicio': s.isoformat(), 'fin': (s + dt.timedelta(minutes=mins)).isoformat(),
                'todoElDia': False, 'color': color}
    tomorrow = (d0 + dt.timedelta(days=1)).strftime('%Y-%m-%d')
    return {'eventos': [
        ev(0, 10, 30, 30, 'Dentista'),
        ev(0, 15, 0, 90, 'Llamada con Marta', '#33B679'),
        ev(0, 18, 0, 90, 'Pádel', '#F4511E'),
        {'titulo': 'Cumple Ana', 'inicio': (d0 + dt.timedelta(days=1)).isoformat(),
         'fin': (d0 + dt.timedelta(days=2)).isoformat(), 'todoElDia': True, 'dia': tomorrow, 'color': '#E67C73'},
        ev(1, 9, 0, 60, 'Reunión equipo'),
        ev(2, 12, 0, 60, 'Comida con papá', '#33B679'),
    ]}


def warnings_mock(when):
    d0 = when.replace(hour=0, minute=0, second=0, microsecond=0)
    return {'zona': 'Litoral norte de Valencia', 'avisos': [
        {'evento': 'Aviso amarillo de vientos', 'nivel': '2; yellow; Moderate', 'tipo': '1; Wind',
         'inicio': (d0 + dt.timedelta(hours=12)).isoformat(), 'fin': (d0 + dt.timedelta(hours=21)).isoformat()},
        {'evento': 'Aviso naranja de costeros', 'nivel': '3; orange; Severe', 'tipo': '7; coastalevent',
         'inicio': (d0 + dt.timedelta(hours=14)).isoformat(), 'fin': (d0 + dt.timedelta(hours=23)).isoformat()},
    ]}


def radar_gif(rain=False):
    """A picture in AEMET's format: black radar disk, a yellow coast line, and optionally rain 40 km west of Valencia."""
    import base64, io
    from PIL import Image, ImageDraw
    im = Image.new('RGB', (480, 530), (127, 127, 127))
    d = ImageDraw.Draw(im)
    d.ellipse((239.5 - 247, 239.7 - 247, 239.5 + 247, 239.7 + 247), fill=(0, 0, 0))
    d.line([(236, 120), (229, 207), (238, 300)], fill=(255, 255, 0), width=1)
    if rain:
        cx, cy = 228.4 - 40 / 0.992, 207.2
        d.ellipse((cx - 12, cy - 9, cx + 12, cy + 9), fill=(0, 252, 252))
        d.ellipse((cx - 6, cy - 4, cx + 6, cy + 4), fill=(0, 255, 0))
    d.rectangle((0, 480, 480, 530), fill=(255, 255, 255))
    buf = io.BytesIO()
    im.save(buf, 'GIF')
    return 'data:image/gif;base64,' + base64.b64encode(buf.getvalue()).decode()


def mock_routes(page, when, rain_in_min=None, code=2, offline=False, radar_rain=False):
    def fulfill(route, payload):
        route.fulfill(status=200, content_type='application/json', body=json.dumps(payload),
                      headers={'access-control-allow-origin': '*'})

    def weather(route):
        if offline:
            return route.abort()
        url = route.request.url
        if 'wind_gusts_10m' in url:
            return fulfill(route, wind_mock(when))
        return fulfill(route, forecast(when, rain_in_min, code))

    page.route('https://api.open-meteo.com/**', weather)
    page.route('https://marine-api.open-meteo.com/**', lambda r: r.abort() if offline else fulfill(r, marine_mock(when)))
    page.route('https://air-quality-api.open-meteo.com/**', lambda r: r.abort() if offline else fulfill(r, air_mock()))
    page.route('https://apidatos.ree.es/**', lambda r: r.abort() if offline else fulfill(r, ree_mock(when)))
    def script(route):
        if offline:
            return route.abort()
        if 'avisos=' in route.request.url:
            return fulfill(route, warnings_mock(when))
        if 'radar=' in route.request.url:
            return fulfill(route, {'actualizado': when.isoformat(), 'radar': 'va', 'imagen': radar_gif(radar_rain)})
        return fulfill(route, calendar_mock(when))
    page.route('https://script.google.com/**', script)
    page.route('https://geocoding-api.open-meteo.com/**', lambda r: fulfill(r, {'results': [
        {'name': 'Paterna', 'latitude': 39.50, 'longitude': -0.44, 'admin2': 'Valencia', 'country': 'España'}]}))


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

        def open_at(when, viewport=(1080, 810), rain_in_min=None, offline=False, code=2, calendar=False, init=None, radar_rain=False):
            ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]},
                                      device_scale_factor=2, timezone_id='Europe/Madrid', locale='es-ES',
                                      has_touch=True)
            page = ctx.new_page()
            page.on('console', lambda m: m.type == 'error' and errors.append(f'{when}: {m.text}'))
            page.on('pageerror', lambda e: errors.append(f'{when}: {e}'))
            page.clock.set_fixed_time(when)
            if calendar:
                page.add_init_script(f"localStorage.setItem('ipad-wall:settings', JSON.stringify({{calendarUrl: '{CAL_URL}'}}))")
            if init:
                page.add_init_script(init)
            mock_routes(page, when, rain_in_min, code, offline, radar_rain)
            page.goto(url + 'app.html?layout=v1')  # the classic weather wall; the new one is in ui_v2.py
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

        # cards: every one renders, countdown appears once an event exists
        ctx, page = open_at(day)
        page.wait_for_function("window.wallDebug.cards().length >= 3", timeout=15000)
        results['cards'] = page.evaluate('() => window.wallDebug.cards()')
        card_shots = []
        for cid in results['cards']:
            page.evaluate('id => window.wallDebug.showCard(id)', cid)
            page.wait_for_timeout(150)
            pth = OUT / f'tarjeta-{cid}.png'
            page.screenshot(path=str(pth))
            card_shots.append(pth)
        # swipe left = next, swipe right = previous, tap = next
        page.evaluate("() => window.wallDebug.showCard('sunset')")
        page.wait_for_timeout(100)
        box = page.locator('#cardStage').bounding_box()
        cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        swipes = []
        for dx in (-150, 150):
            page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx + dx, cy, steps=6); page.mouse.up()
            page.wait_for_timeout(450)
            swipes.append(page.evaluate('() => window.wallDebug.current()'))
        page.mouse.click(cx, cy)
        page.wait_for_timeout(450)
        swipes.append(page.evaluate('() => window.wallDebug.current()'))
        results['swipe'] = swipes
        page.mouse.click(300, 300)
        page.click('#openSettings')
        page.fill('#calUrl', 'https://example.com/not-a-script')
        page.click('#calSave')
        results['cal_bad_url'] = page.text_content('#calStatus')[:40]
        ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        page.evaluate(f"() => navigator.clipboard.writeText('{CAL_URL}')")
        page.click('#calPaste')
        page.wait_for_function("document.getElementById('calStatus').textContent.startsWith('Conectado')", timeout=5000)
        results['cal_field_selectable'] = page.evaluate("getComputedStyle(document.getElementById('calUrl')).userSelect")
        results['cal_status'] = page.text_content('#calStatus')
        page.fill('#eventName', 'Vacaciones')
        page.fill('#eventDate', '2026-12-20')
        page.click('#eventAdd')
        page.click('#settingsForm button[value=done]')
        page.wait_for_timeout(200)
        results['cards_with_event'] = page.evaluate('() => window.wallDebug.cards()')
        page.evaluate("window.__opened = null; window.wallOpen = (u) => { window.__opened = u; }")
        page.click('#agenda')
        results['agenda_opens'] = page.evaluate("window.__opened")
        results['agenda'] = page.evaluate("[...document.querySelectorAll('#agenda .ag-label, #agenda .ag-item, #agenda .ag-more')].map(e => e.innerText.replace(/\\s+/g, ' ').trim())")
        page.evaluate("() => window.wallDebug.showCard('prices')")
        page.wait_for_timeout(150)
        page.screenshot(path=str(OUT / '8-agenda.png'))
        page.evaluate("() => window.wallDebug.showCard('countdown')")
        page.wait_for_timeout(150)
        page.screenshot(path=str(OUT / 'tarjeta-countdown.png'))
        card_shots.append(OUT / 'tarjeta-countdown.png')
        overflow_c = page.evaluate("[...document.querySelectorAll('.wall > *')].some(e => !e.hidden && e.getBoundingClientRect().bottom > innerHeight + 1)")
        results['overflow_with_cards'] = overflow_c
        ctx.close()
        sheet = Image.new('RGB', (1080 * 2, 810 * ((len(card_shots) + 1) // 2)), (0, 0, 0))
        for i, pth in enumerate(card_shots):
            sheet.paste(Image.open(pth).resize((1080, 810)), ((i % 2) * 1080, (i // 2) * 810))
        sheet.save(OUT / 'tarjetas.png')

        ctx, page = open_at(dt.datetime(2026, 11, 29, 2, 10, tzinfo=TZ), calendar=True)
        page.wait_for_function("document.getElementById('nightLine').textContent.includes('Próximo')", timeout=5000)
        results['night_line'] = page.text_content('#nightLine')
        results['night_visible'] = page.is_visible('#night')
        # globe view is the default at night
        page.wait_for_function("window.wallDebug.globe().ready", timeout=8000)
        results['night_default_view'] = page.evaluate("window.wallDebug.nightView()")
        page.screenshot(path=str(OUT / '5-modo-noche-globo.png'))
        def drag(x0, y0, dx, dy, steps=8):
            page.mouse.move(x0, y0); page.mouse.down(); page.mouse.move(x0 + dx, y0 + dy, steps=steps); page.mouse.up()
        g = page.evaluate("(() => { const r = document.getElementById('globe').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
        gs = lambda: page.evaluate("window.wallDebug.globe()")
        def slow_drag(x0, y0, dx, dy):  # the finger stops before letting go: no spin
            page.mouse.move(x0, y0); page.mouse.down(); page.mouse.move(x0 + dx, y0 + dy, steps=10)
            page.wait_for_timeout(200); page.mouse.up()
        # sideways: turns at once and stays
        slow_drag(g[0] - 60, g[1], 160, 0)
        results['globe_turned'] = round(gs()['offset'])
        results['globe_spin_after_slow'] = gs()['spinning']
        page.screenshot(path=str(OUT / '5c-globo-girado.png'))
        # up and down too: dragging down shows more of the north, and does not unlock the wall
        slow_drag(g[0], g[1] - 60, 0, 140)
        results['globe_tilted'] = round(gs()['tilt'])
        results['globe_drag_kept_night'] = page.is_visible('#night') and page.evaluate("window.wallDebug.nightView()") == 'globe'
        page.wait_for_timeout(4000)
        results['globe_still_turned'] = round(gs()['offset']) == results['globe_turned'] or round(gs()['away']) > 20
        # a flick: it keeps spinning after the finger leaves, slows down and stops; a touch stops it at once
        # (headless Chromium paints the globe in software, so a synthetic flick is sometimes read as a slow drag:
        #  up to three tries; the speed maths itself is covered by tests/globe.test.js)
        for _ in range(3):
            page.mouse.move(g[0] - 150, g[1]); page.mouse.down(); page.mouse.move(g[0] + 150, g[1] + 20, steps=3); page.mouse.up()
            if gs()['spinning']:
                break
            page.wait_for_timeout(300)
        a0 = gs()['away']; page.wait_for_timeout(250)
        results['globe_flick'] = {'spinning': gs()['spinning'], 'moved_after_release': round(abs(gs()['away'] - a0) + abs(gs()['offset']), 1), 'fling': gs()['fling']}
        page.mouse.move(g[0], g[1]); page.mouse.down()
        page.wait_for_timeout(50)
        results['globe_caught'] = not gs()['spinning']
        page.mouse.up()
        page.mouse.move(g[0] - 150, g[1]); page.mouse.down(); page.mouse.move(g[0] + 150, g[1], steps=3); page.mouse.up()
        page.wait_for_timeout(9000)
        results['globe_flick_stopped'] = not gs()['spinning']
        page.wait_for_timeout(10500)
        results['globe_back_home'] = round(gs()['away'], 1)
        # two fingers: twisting turns the globe round its middle; it never unlocks the wall
        import math
        cdp = page.context.new_cdp_session(page)
        def touches(kind, pts):
            cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]})
        def twist(deg, steps=8, pause=200):
            pts = lambda a: [(g[0] - 70 * math.cos(a), g[1] - 70 * math.sin(a)), (g[0] + 70 * math.cos(a), g[1] + 70 * math.sin(a))]
            touches('touchStart', pts(0))
            for i in range(1, steps + 1):
                touches('touchMove', pts(math.radians(deg) * i / steps))
            page.wait_for_timeout(pause)
            touches('touchEnd', [])
        twist(30)
        page.wait_for_timeout(100)
        results['globe_twist'] = {'roll': round(gs()['roll']), 'spinning': gs()['spinning'],
                                  'night': page.is_visible('#night'), 'view': page.evaluate("window.wallDebug.nightView()")}
        twist(-60, steps=3, pause=0)  # a quick twist the other way keeps turning after the fingers leave
        page.wait_for_timeout(120)
        r0 = gs()['roll']; page.wait_for_timeout(200)
        results['globe_twist_fling'] = {'spinning': gs()['spinning'], 'turning_on': round(abs(gs()['roll'] - r0), 1)}
        # swipe right: the time grows to fill the screen; swipe left: back to the globe
        drag(760, 650, 220, 0)
        page.wait_for_timeout(900)
        results['night_after_right'] = page.evaluate("window.wallDebug.nightView()")
        results['night_view_saved'] = page.evaluate("localStorage.getItem('ipad-wall:nightView')")
        results['night_clock_width_ratio'] = round(page.evaluate("document.querySelector('#nightClock span').getBoundingClientRect().width / innerWidth"), 2)
        page.screenshot(path=str(OUT / '5-modo-noche.png'))
        drag(800, 650, -220, 0)
        page.wait_for_timeout(900)
        results['night_after_left'] = page.evaluate("window.wallDebug.nightView()")
        page.mouse.click(900, 300)
        page.wait_for_timeout(200)
        results['night_after_tap'] = page.is_visible('#night')
        # swipe up unlocks the wall for a minute, then night comes back
        drag(860, 600, 0, -260)
        page.wait_for_timeout(800)
        results['night_after_swipe_up'] = page.is_visible('#night')
        page.clock.set_fixed_time(dt.datetime(2026, 11, 29, 2, 12, 30, tzinfo=TZ))
        page.wait_for_timeout(1400)
        results['night_relocked'] = page.is_visible('#night')
        ctx.close()

        ctx, page = open_at(dt.datetime(2026, 11, 29, 2, 10, tzinfo=TZ), viewport=(810, 1080), calendar=True,
                            init="localStorage.setItem('ipad-wall:nightView', 'clock')")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / '5b-modo-noche-vertical.png'))
        results['night_portrait_height_ratio'] = round(page.evaluate("document.getElementById('nightClock').getBoundingClientRect().height / innerHeight"), 2)
        ctx.close()
        ctx, page = open_at(dt.datetime(2026, 11, 29, 2, 10, tzinfo=TZ), viewport=(810, 1080), calendar=True)
        page.wait_for_function("window.wallDebug.globe().ready", timeout=8000)
        page.screenshot(path=str(OUT / '5d-globo-vertical.png'))
        results['globe_portrait_overlap'] = page.evaluate("(() => { const g = document.getElementById('globe').getBoundingClientRect(), c = document.getElementById('nightClock').getBoundingClientRect(); return c.top < g.bottom - g.height * 0.09; })()")
        ctx.close()

        ctx, page = open_at(day, viewport=(810, 1080), calendar=True)
        page.wait_for_timeout(800)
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
        for mode in ['sol', 'sol-nubes', 'nublado', 'lluvia', 'tormenta', 'tormenta-electrica', 'nieve', 'niebla', 'atardecer', 'amanecer', 'estrellas']:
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
        sheet = Image.new('RGB', (1080 * 2, 810 * 6), (0, 0, 0))
        for i, (mode, path) in enumerate(shots):
            im = Image.open(path).resize((1080, 810))
            sheet.paste(im, ((i % 2) * 1080, (i // 2) * 810))
        sheet.save(OUT / 'escenas.png')

        # warnings, advice, twilight auto scene, dawn fade, evening dim
        ctx, page = open_at(day, calendar=True, rain_in_min=35)
        page.wait_for_function("document.querySelectorAll('#warns .warn').length > 0", timeout=5000)
        results['warns'] = page.evaluate("[...document.querySelectorAll('#warns .warn')].map(e => e.className.replace('warn ', '') + ': ' + e.textContent)")
        results['advice'] = page.text_content('#advice')
        page.evaluate("() => window.wallDebug.showCard('boat')")
        page.wait_for_timeout(150)
        results['boat_warn'] = page.evaluate("document.querySelector('#cardStage .card-warn')?.textContent || ''")
        results['boat_art_overlap'] = page.evaluate("""(() => {
            const art = document.querySelector('#cardStage .boat-art');
            if (!art) return 'no art';
            const a = art.getBoundingClientRect(), hits = [];
            for (const el of document.querySelectorAll('#cardStage .card-boat > :not(svg)')) {
                const r = document.createRange(); r.selectNodeContents(el);
                for (const b of r.getClientRects()) if (b.width && b.right > a.left + 2 && b.left < a.right - 2 && b.bottom > a.top + 2 && b.top < a.bottom - 2) hits.push(el.className);
            }
            return hits;
        })()""")
        results['boat_art_level'] = page.evaluate("document.querySelector('#cardStage .boat-art')?.getAttribute('class')")
        page.screenshot(path=str(OUT / '9-avisos.png'))
        ctx.close()
        # the sailboat never covers text: both orientations, with a coastal warning and with the extra line
        boat_hits = {}
        for vp in ((1080, 810), (810, 1080)):
            for cal in (True, False):
                ctx, page = open_at(day, viewport=vp, calendar=cal, rain_in_min=35 if cal else None)
                page.wait_for_timeout(400)
                page.evaluate("() => window.wallDebug.showCard('boat')")
                page.wait_for_timeout(150)
                hits = page.evaluate("""(() => {
            const art = document.querySelector('#cardStage .boat-art');
            if (!art) return 'no art';
            const a = art.getBoundingClientRect(), hits = [];
            for (const el of document.querySelectorAll('#cardStage .card-boat > :not(svg)')) {
                const r = document.createRange(); r.selectNodeContents(el);
                for (const b of r.getClientRects()) if (b.width && b.right > a.left + 2 && b.left < a.right - 2 && b.bottom > a.top + 2 && b.top < a.bottom - 2) hits.push(el.className);
            }
            return hits;
        })()""")
                if hits:
                    boat_hits[f'{vp[0]}x{vp[1]} cal={cal}'] = hits
                    page.screenshot(path=str(OUT / f'barco-solape-{vp[0]}-{cal}.png'))
                ctx.close()
        results['boat_art_hits'] = boat_hits
        # weather icon right of the clock: there, matching the weather, clear of the cards even with the widest time
        icon_checks = {}
        for vp in ((1080, 810), (810, 1080)):
            ctx, page = open_at(day, viewport=vp)
            icon_checks[f'{vp[0]}x{vp[1]}'] = page.evaluate("""(() => {
                const ic = document.querySelector('#nowIcon svg'), c = document.getElementById('clock');
                if (!ic) return 'no icon';
                const text = c.textContent; c.textContent = '20:08';
                const r = document.createRange(); r.selectNodeContents(c);
                const digits = r.getBoundingClientRect(), i = ic.getBoundingClientRect();
                const side = document.querySelector('.side').getBoundingClientRect();
                const portrait = innerHeight > innerWidth;
                c.textContent = text;
                const room = portrait ? innerWidth - 20 : side.left - 12;
                const middle = Math.abs((i.top + i.bottom) / 2 - (digits.top + digits.bottom) / 2);
                return { clear: i.left > digits.right + 8 && i.right < room, centred: middle < digits.height * 0.2, size: Math.round(i.height) };
            })()""")
            if vp == (1080, 810):
                page.screenshot(path=str(OUT / '1b-icono-reloj.png'))
            ctx.close()
        results['now_icon'] = icon_checks
        # rain radar: shows first when rain is near, map and rain painted, a tap opens AEMET's radar page
        ctx, page = open_at(day, calendar=True, radar_rain=True)
        page.wait_for_function("window.wallDebug.radar().frames > 0", timeout=10000)
        page.wait_for_timeout(500)
        results['radar_cards'] = page.evaluate("window.wallDebug.cards()")
        results['radar_current'] = page.evaluate("window.wallDebug.current()")
        results['radar_text'] = page.evaluate("[...document.querySelectorAll('#cardStage .card-radar .card-big, #cardStage .card-radar .card-note')].map((e) => e.textContent)")
        results['radar_paint'] = page.evaluate("""(() => {
            const c = document.querySelector('#cardStage .radar-map');
            if (!c) return 'no canvas';
            const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
            let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
            const path = document.querySelector('#cardStage .radar-coast path')?.getAttribute('d') || '';
            return { rainPixels: n, coast: path.length };
        })()""")
        page.screenshot(path=str(OUT / '10-radar.png'))
        page.evaluate("window.__page = null; window.wallOpenPage = (u) => { window.__page = u; }")
        page.click('#cardStage')
        results['radar_opens'] = page.evaluate("window.__page")
        ctx.close()
        # on a sunny day the animated sun sits in open sky: not on the icon, the time, the temperature or the cards
        sun_checks = {}
        for vp in ((1080, 810), (810, 1080)):
            ctx, page = open_at(dt.datetime(2026, 11, 28, 12, 30, tzinfo=TZ), viewport=vp, code=0)
            page.wait_for_timeout(600)
            sun_checks[f'{vp[0]}x{vp[1]}'] = page.evaluate("""(() => {
                const p = window.wallDebug.sunPath();
                if (!p) return 'no path';
                const r = Math.min(innerWidth, innerHeight) * 0.058;
                const y = p.y ?? Math.min(innerHeight * 0.2, p.horizon * 0.4);
                const sun = { left: p.x - r, right: p.x + r, top: y - r, bottom: y + r };
                const box = (els) => { const rs = els.map((e) => e.getBoundingClientRect()).filter((b) => b.width);
                    return { left: Math.min(...rs.map((b) => b.left)), right: Math.max(...rs.map((b) => b.right)), top: Math.min(...rs.map((b) => b.top)), bottom: Math.max(...rs.map((b) => b.bottom)) }; };
                const text = (el) => { const g = document.createRange(); g.selectNodeContents(el); return g.getBoundingClientRect(); };
                const hit = (b) => b.right > sun.left && b.left < sun.right && b.bottom > sun.top && b.top < sun.bottom;
                const things = { icon: box([...document.querySelectorAll('#nowIcon svg *')]), clock: text(document.getElementById('clock')),
                    temp: text(document.getElementById('temp')), cond: text(document.getElementById('cond')), cards: document.querySelector('.side').getBoundingClientRect() };
                return Object.entries(things).filter(([, b]) => hit(b)).map(([k]) => k);
            })()""")
            if vp == (1080, 810):
                page.screenshot(path=str(OUT / '1c-sol-con-icono.png'))
            ctx.close()
        results['sun_clear'] = sun_checks
        ctx, page = open_at(dt.datetime(2026, 11, 28, 17, 30, tzinfo=TZ), code=0)
        results['scene_at_sunset_clear'] = page.get_attribute('#ambient', 'data-scene')
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / '10-atardecer-auto.png'))
        ctx.close()
        ctx, page = open_at(dt.datetime(2026, 11, 29, 7, 40, tzinfo=TZ))
        results['dawn_opacity'] = page.evaluate("document.getElementById('night').style.opacity")
        results['dawn_visible'] = page.is_visible('#night')
        ctx.close()
        ctx, page = open_at(dt.datetime(2026, 11, 28, 22, 45, tzinfo=TZ))
        results['dim_opacity'] = page.evaluate("document.getElementById('dim').style.opacity")
        ctx.close()

        # second start with yesterday's data cached (what the iPad does every hour)
        ctx, page = open_at(day, calendar=True)
        page.wait_for_function("window.wallDebug.cards().length >= 3", timeout=15000)
        page.reload()
        page.wait_for_timeout(1500)
        results['cards_after_reload'] = page.evaluate('() => window.wallDebug.cards().length')
        results['agenda_after_reload'] = page.evaluate("document.querySelectorAll('#agenda .ag-item').length")
        ctx.close()

        # the shell: the wall stays on screen while a fresh copy loads behind it, then fades in
        import re
        shell_no = int(re.search(r'var SHELL = (\d+)', (ROOT / 'index.html').read_text()).group(1))
        live = {'v': json.loads((ROOT / 'version.json').read_text())['v']}
        ctx = browser.new_context(viewport={'width': 1080, 'height': 810}, timezone_id='Europe/Madrid', locale='es-ES')
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(f'shell: {e}'))
        page.clock.set_fixed_time(day)
        mock_routes(page, day)
        page.route('**/version.json*', lambda r: r.fulfill(status=200, content_type='application/json',
                                                           body=json.dumps({'v': live['v'], 'shell': shell_no})))
        page.goto(url)
        page.wait_for_function("(() => { const f = document.querySelector('iframe.on'); return f && f.contentWindow.wallReady; })()", timeout=20000)
        results['shell_first_temp'] = page.evaluate("document.querySelector('iframe.on').contentWindow.document.getElementById('temp').textContent")
        page.evaluate("""() => { window.__gaps = 0; window.__samples = 0; setInterval(() => {
            const on = [...document.querySelectorAll('iframe.on')], top = on[on.length - 1], w = top && top.contentWindow;
            window.__samples++;
            if (!w || !w.wallReady || w.document.getElementById('temp').textContent === '--') window.__gaps++;
        }, 20); }""")
        live['v'] = 'nueva-version'
        page.evaluate("window.wallShell.check()")
        page.wait_for_function("(() => { const s = window.wallShell.state(); return s.version === 'nueva-version' && s.frames === 1; })()", timeout=25000)
        results['shell_swap'] = page.evaluate("({ gaps: window.__gaps, samples: window.__samples, src: document.querySelector('iframe').getAttribute('src') })")
        page.evaluate("window.wallShell.reload(false)")
        page.wait_for_function("(() => { const s = window.wallShell.state(); return !s.pending && s.frames === 1; })()", timeout=25000)
        page.wait_for_timeout(300)
        results['shell_refresh_gaps'] = page.evaluate("window.__gaps")
        ctx.close()

        # a newer published version makes the wall load it by itself
        ctx, page = open_at(day)
        page.route('**/version.json*', lambda r: r.fulfill(status=200, content_type='application/json', body='{"v":"nueva-version"}'))
        try:
            page.wait_for_url('**v=nueva-version*', timeout=25000)
            results['auto_update'] = True
        except Exception:
            results['auto_update'] = False
        ctx.close()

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
    ok = (not real_errors and results['night_visible'] and results['night_after_tap']
          and results['night_default_view'] == 'globe' and results['globe_turned'] < -20 and not results['globe_spin_after_slow']
          and results['globe_tilted'] > 10 and results['globe_drag_kept_night'] and results['globe_still_turned']
          and results['globe_flick']['spinning'] and results['globe_caught'] and results['globe_flick_stopped']
          and abs(results['globe_back_home']) < 0.5
          and 20 <= results['globe_twist']['roll'] <= 40 and results['globe_twist']['night'] and results['globe_twist']['view'] == 'globe'
          and results['globe_twist_fling']['spinning'] and results['globe_twist_fling']['turning_on'] > 1
          and results['night_after_right'] == 'clock' and results['night_view_saved'] == 'clock'
          and results['night_after_left'] == 'globe' and not results['night_after_swipe_up'] and results['night_relocked']
          and not results['globe_portrait_overlap']
          and not results['portrait_overflow'] and not results['landscape_overflow']
          and results['stored_photo_w_h_bytes'][0] == 2160
          and results['auto_scene_for_rain_code'] == 'lluvia' and results['auto_scene_clear_night'] == 'estrellas'
          and results['scene_off'] == 'nada'
          and set(['sunset', 'boat', 'prices']) <= set(results['cards']) and 'air' not in results['cards'] and 'sky' not in results['cards']
          and results['swipe'] == ['boat', 'sunset', 'boat']
          and results['cal_status'].startswith('Conectado') and 'no parece' in results['cal_bad_url']
          and results['cal_field_selectable'] == 'text'
          and results['agenda'][:3] == ['Hoy', 'Ahora Llamada con Marta', '18:00 Pádel']
          and results['agenda_opens'] == 'googlecalendar://'
          and 'Próximo: Dentista, hoy a las 10:30' in results['night_line'] and 'Hoy' in results['night_line']
          and len(results['warns']) == 1 and results['warns'][0].startswith('naranja') and results['warns'][0].endswith('+1')
          and 'costeros' in results['boat_warn']
          and results['scene_at_sunset_clear'] == 'atardecer'
          and results['dawn_visible'] and abs(float(results['dawn_opacity']) - 0.5) < 0.06
          and results['dim_opacity'] == '0.2'
          and results['cards_after_reload'] >= 3 and results['agenda_after_reload'] > 0
          and results['auto_update']
          and all(isinstance(v, dict) and v['clear'] and v['centred'] and v['size'] > 60 for v in results['now_icon'].values())
          and all(v == [] for v in results['sun_clear'].values())
          and results['radar_cards'][0] == 'radar' and results['radar_current'] == 'radar'
          and results['radar_text'][0] == 'Lluvia cerca' and 'al oeste' in results['radar_text'][1]
          and isinstance(results['radar_paint'], dict) and results['radar_paint']['rainPixels'] > 100 and results['radar_paint']['coast'] > 500
          and results['radar_opens'] == 'https://www.aemet.es/es/eltiempo/observacion/radar'
          and results['boat_art_overlap'] == [] and results['boat_art_hits'] == {} and results['boat_art_level'].startswith('boat-art ')
          and results['shell_first_temp'] != '--' and results['shell_swap']['gaps'] == 0
          and results['shell_swap']['samples'] > 10 and 'nueva-version' in results['shell_swap']['src']
          and results['shell_refresh_gaps'] == 0
          and 'countdown' in results['cards_with_event'] and not results['overflow_with_cards']
          and results['night_clock_width_ratio'] > 0.8 and results['night_portrait_height_ratio'] > 0.8)
    print('RESULT:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
