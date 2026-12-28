"""A made-up week for Vistazo's browser checks: calendar, lists, trip (car, walking), prices, sea, lights and song, all through
the same addresses the wall asks. `open_wall` opens the iPad's page or the TV's at a given moment."""
import base64
import datetime as dt
import io
import json
from urllib.parse import parse_qs, urlparse

from PIL import Image, ImageDraw

import ui
from ui import CAL_URL, TZ, mock_routes

CORS = {'access-control-allow-origin': '*'}
D0 = dt.datetime(2026, 12, 21, tzinfo=TZ)
GREEN, PURPLE, BLUE, ORANGE, PINK, GREY = '#33b679', '#a77bd6', '#4285f4', '#f09300', '#e67c73', '#616161'


def at(day, h, m=0):
    return D0.replace(day=day, hour=h, minute=m)


def ev(title, start, end, color, place='', **more):
    return {'titulo': title, 'inicio': start.isoformat(), 'fin': end.isoformat(), 'todoElDia': False, 'dia': None, 'color': color, 'colorEvento': '',
            'lugar': place, 'calendario': 'Alex', 'notas': '', 'repite': False, 'editable': True, **more}


def all_day(title, day, color):
    s = at(day, 0)
    return {**ev(title, s, s + dt.timedelta(days=1), color), 'todoElDia': True, 'dia': s.strftime('%Y-%m-%d')}


CLUB = 'Club de Pádel Valencia, Carrer del Riu, 12, 46980 Paterna, Valencia, España'


def week():
    return [
        ev('Dentista', at(21, 10, 30), at(21, 11, 15), GREY, 'Clínica Dental Sorolla, Calle Colón, 3, Valencia'),
        ev('Llamada con cliente', at(21, 15), at(21, 15, 30), BLUE), ev('Pádel', at(21, 18), at(21, 19, 30), GREEN, CLUB),
        ev('Cena con amigos', at(21, 21), at(21, 23), PURPLE, 'Ruzafa, Valencia, España'),
        all_day('Cumple Ana', 22, PINK), ev('Reunión equipo', at(22, 9), at(22, 10), BLUE), ev('Gimnasio', at(22, 19, 30), at(22, 20, 30), ORANGE, 'Gimnasio Aragón, Valencia'),
        ev('Llamada con cliente', at(23, 12), at(23, 12, 30), BLUE), ev('Comida familiar', at(23, 14, 30), at(23, 17), PINK, 'Casa, Valencia'),
        ev('Cena de Nochebuena', at(24, 21), at(24, 23, 59), PINK), ev('Comida de Navidad', at(25, 14), at(25, 17), PINK),
        ev('Reunión equipo', at(28, 9), at(28, 10), BLUE), ev('Gimnasio', at(28, 19, 30), at(28, 20, 30), ORANGE, 'Gimnasio Aragón, Valencia'),
        ev('Pádel', at(29, 18), at(29, 19, 30), GREEN, CLUB), ev('Cena de Nochevieja', at(31, 21), at(31, 23, 59), PURPLE)]


COMPRA = ['Leche', 'Pan', 'Tomates', 'Café', 'Huevos', 'Aceite', 'Yogures', 'Detergente', 'Pilas', 'Arroz', 'Plátanos']
NOTAS = ['Llamar al fontanero', 'Regalo de Reyes', 'Renovar el seguro del barco', 'Cambiar la bombona']
# as his house is (22 Dec 2026), and two more plugs (id, name, room, kind)
HOUSE = [('switch.navidad', 'Luces de navidad', 'Balcón', 'luz'), ('light.dormitorio_1', 'luz 1', 'Dormitorio', 'luz'), ('light.dormitorio_2', 'luz 2', 'Dormitorio', 'luz'), ('switch.pie', 'Lampara de pie', 'Salón', 'luz'),
         ('switch.lampara_tele', 'Lámpara de la tele', 'Salón', 'luz'), ('media_player.salon_tele', 'Tele', 'Salón', 'tele'), ('switch.subwoofer', 'Subwoofer', 'Salón', 'enchufe'), ('switch.radiador', 'Radiador', 'Dormitorio', 'enchufe'), ('light.cocina', 'Luz cocina', 'Cocina', 'luz')]
LIGHTS = [('light.salon', 'Salón'), ('light.lampara', 'Lámpara'), ('light.cocina', 'Cocina'), ('light.comedor', 'Comedor'), ('light.dormitorio', 'Dormitorio')]


def map_image(w=640, h=374):
    """Stands in for the picture Google's map service sends."""
    im = Image.new('RGB', (w, h), (239, 236, 230)); d = ImageDraw.Draw(im)
    for i in range(0, w, 46):
        d.line([(i, 0), (i + 40, h)], fill=(255, 255, 255), width=8)
    for j in range(0, h, 38):
        d.line([(0, j), (w, j - 24)], fill=(255, 255, 255), width=8)
    d.line([(0, 120), (w, 70)], fill=(248, 214, 120), width=14)
    d.line([(90, 300), (150, 240), (270, 220), (330, 150), (460, 130), (520, 80)], fill=(66, 133, 244), width=11, joint='curve')
    d.ellipse([(78, 288), (102, 312)], fill=(255, 255, 255), outline=(90, 96, 104), width=5); d.ellipse([(506, 62), (534, 90)], fill=(234, 67, 53))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=80)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()


class Script:
    """The Google script, as docs/pared-calendario.gs answers. `log` keeps every question."""

    def __init__(self, when, events=None, compra=4, notas=2, lights=True, lit=(0, 1), map=True, walk=('Gimnasio',), warnings=(), trip=True, old=False, house=0):
        self.when, self.log, self.old, self.trip, self.map, self.walk, self.warnings = when, [], old, trip, map, walk, list(warnings)
        self.events = week() if events is None else events
        for i, e in enumerate(self.events):
            e.setdefault('id', f'ev{i}@google.com')
        self.lists = {'compra': [{'id': f'c{i}', 'titulo': t} for i, t in enumerate(COMPRA[:compra])], 'pared': [{'id': f'p{i}', 'titulo': t} for i, t in enumerate(NOTAS[:notas])]}
        self.lights = [{'id': i, 'nombre': n, 'on': k in lit, 'ok': True} for k, (i, n) in enumerate(LIGHTS)] if lights else None
        if house:  # so many things of his real house
            self.lights = [{'id': i, 'nombre': n, 'sala': r, 'tipo': t, 'on': k in lit, 'ok': True} for k, (i, n, r, t) in enumerate((HOUSE + [(f'light.extra{j}', f'Extra {j}', 'Terraza', 'luz') for j in range(20)])[:house])]
        self.lights_fail = False

    def answer(self, q):
        if 'tareas' in q:
            return {'listas': self.lists}
        if 'hecho' in q:
            lst = self.lists[q['lista']]; lst[:] = [i for i in lst if i['id'] != q['hecho']]
            return {'ok': True}
        if 'viaje' in q:
            nxt = next((e for e in sorted(self.events, key=lambda e: e['inicio']) if not e['todoElDia'] and e['lugar'] and dt.datetime.fromisoformat(e['inicio']) > self.when), None)
            if not nxt or not self.trip or dt.datetime.fromisoformat(nxt['inicio']) - self.when > dt.timedelta(hours=24):
                return {'evento': None}
            base = {'titulo': nxt['titulo'], 'inicio': nxt['inicio'], 'lugar': nxt['lugar']}
            if nxt['titulo'] in self.walk:
                return {**base, 'min': 3, 'km': 0.2} if self.old else {**base, 'min': 3, 'km': 0.2, 'modo': 'pie'}
            return {**base, 'min': 12, 'km': 4.8} if self.old else {**base, 'min': 12, 'km': 4.8, 'modo': 'coche', 'libre': 11, **({'mapa': map_image()} if self.map else {})}
        if q.get('spotify') == 'token':
            return {'access_token': 'tok', 'expires_in': 3600}
        if 'luces' in q and not self.old:
            return {'luces': self.lights} if self.lights is not None and not self.lights_fail else {'error': 'sin-casa'}
        if 'luz' in q and not self.old:
            if self.lights_fail:
                return {'error': 'sin-respuesta'}
            for l in self.lights:
                kind = l.get('tipo', 'luz')
                if q['luz'] == l['id'] or (q['luz'] == 'todas' and kind == 'luz') or (q['luz'] == 'casa' and kind != 'enchufe'):
                    l['on'] = q['pon'] == 'on'
            return {'ok': True}
        if 'avisos' in q:
            return {'avisos': self.warnings}
        if 'radar' in q:
            return {'error': 'sin-clave'}
        if 'estacion' in q:
            return {'error': 'x'}
        if 'recuerda' in q:
            return {'ok': True, 'id': 'ev123@google.com'}
        if 'deshaz' in q:
            return {'ok': True}
        if 'apunta' in q:
            return {'ok': True, 'apuntado': ['x'], 'ids': ['t1', 't2']}
        if 'borra' in q or 'cambia' in q:
            e = next((x for x in self.events if x['id'] == (q.get('borra') or q.get('cambia'))), None)
            if not e:
                return {'error': 'no-encontrado'}
            if 'borra' in q:
                self.events.remove(e)
            else:
                e.update(titulo=q['titulo'], inicio=q['empieza'], fin=q['acaba'])
            return {'ok': True}
        return {'eventos': [e for e in self.events if self.when.date() <= dt.datetime.fromisoformat(e['inicio']).date() < self.when.date() + dt.timedelta(days=8)]}

    def handle(self, route):
        u = urlparse(route.request.url)
        self.log.append(u.query)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        route.fulfill(status=200, content_type='application/json', body=json.dumps(self.answer(q)), headers=CORS)


def warning(level, kind, start, end):
    return {'evento': 'x', 'nivel': f'{level}; x', 'tipo': f'{kind}; x', 'inicio': start.isoformat(), 'fin': end.isoformat()}


def sky(when, code=0, temps=None, wet=(), codes=None, sun=('08:18', '17:41'), days=None):
    """Open-Meteo's answer: `codes` by hour of today (else `code`), rain likely in the hours of `wet`."""
    j = ui.forecast(when, None, code)
    base = when.replace(hour=0, minute=0, second=0, microsecond=0)
    n = len(j['hourly']['time'])
    curve = temps or [10, 10, 9, 9, 9, 8, 8, 8, 9, 11, 13, 15, 16, 17, 18, 18, 18, 17, 15, 14, 13, 13, 12, 12]
    j['hourly']['time'] = [ui.ts(base + dt.timedelta(hours=i)) for i in range(n)]
    j['hourly']['temperature_2m'] = [curve[i % 24] for i in range(n)]
    j['hourly']['weather_code'] = [(codes[i] if codes and i < 24 else code if i < 24 else 0) for i in range(n)]
    j['hourly']['precipitation_probability'] = [80 if i in wet else 0 for i in range(n)]
    j['hourly']['precipitation'] = [1.2 if i in wet else 0 for i in range(n)]
    j['hourly']['is_day'] = [1 if 8 <= i % 24 < 18 else 0 for i in range(n)]
    h = when.hour
    j['current'].update(temperature_2m=curve[h], apparent_temperature=curve[h] - 1, weather_code=codes[h] if codes else code, is_day=1 if 8 <= h < 18 else 0, precipitation=1 if h in wet else 0)
    dd = days or [(0, 18, 8), (61, 15, 10), (0, 17, 9), (2, 17, 10), (0, 18, 10), (3, 16, 11), (0, 19, 8)]
    k = len(j['daily']['time'])
    clock = lambda s, i: ui.ts(base + dt.timedelta(days=i, hours=int(s[:2]), minutes=int(s[3:])))
    j['daily'].update(time=[ui.ts(base + dt.timedelta(days=i)) for i in range(k)], weather_code=[dd[i % 7][0] for i in range(k)], temperature_2m_max=[dd[i % 7][1] for i in range(k)],
                      temperature_2m_min=[dd[i % 7][2] for i in range(k)], precipitation_probability_max=[80 if dd[i % 7][0] >= 51 else 0 for i in range(k)],
                      sunrise=[clock(sun[0], i) for i in range(k)], sunset=[clock(sun[1], i) for i in range(k)])
    return j


def prices(when):
    day = [98, 92, 88, 86, 87, 90, 97, 110, 152, 148, 205, 196, 188, 181, 124, 118, 117, 129, 218, 232, 236, 221, 158, 141]
    base = when.replace(hour=0, minute=0, second=0, microsecond=0)
    last = 2 if when.hour * 60 + when.minute >= 1215 else 1  # tomorrow's come out about 20:15
    vals = [{'datetime': (base + dt.timedelta(days=k, hours=h)).isoformat(), 'value': day[h] + (3 if k else 0)} for k in range(-1, last) for h in range(24)]
    return {'included': [{'type': 'PVPC', 'attributes': {'values': vals}}]}


LIFT = {'label': 'Fuerza A', 'type': 'lift', 'exercises': 7, 'km': None, 'min': None, 'done': False}
TASKS = [{'title': 'Llamar al taller para pedir la cita', 'project': 'Coche', 'room': 'coche', 'icon': 'llamar', 'color': '#1f77d0', 'date': '2026-12-21'}, {'title': 'Mandar las fotos a Laura', 'project': 'Viaje', 'room': 'viaje', 'icon': 'email', 'color': '#d6568c'},
         {'title': 'Probar la versión nueva en el móvil y apuntar lo que falle', 'project': 'App', 'icon': 'movil'}]


PANEL = 'https://claude.ai/artifact/prueba'


def plan(when, workout=LIFT, tasks=3):
    """The answer of the Fitness app's database: today's workout and the tasks written this morning."""
    return {'day': f'{when:%Y-%m-%d}', 'workout': workout, 'tasks': TASKS[:tasks], 'panel': PANEL, 'tasksAt': when.replace(hour=5, minute=40).isoformat()}


def open_wall(browser, base, when, script=None, page='ipad', viewport=None, weather=None, song=False, cards=None, errors=None, init='', scale=1, wait=1500, settled=True, winds=None, app=None, hoy=None):
    """page: 'ipad' (app.html) or 'tv' (the built TV page). app: the address of the TV's app, which shows that page in a frame. hoy: what the database says of today (`plan`)."""
    script = script or Script(when)
    viewport = viewport or ((1920, 1080) if page == 'tv' else (1080, 810))
    ctx = browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, device_scale_factor=scale, timezone_id='Europe/Madrid', locale='es-ES', has_touch=page != 'tv')
    p = ctx.new_page()
    if errors is not None:
        p.on('console', lambda m: m.type == 'error' and errors.append(f'{when:%d %H:%M} {page}: {m.text}'))
        p.on('pageerror', lambda e: errors.append(f'{when:%d %H:%M} {page}: {e}'))
    p.clock.install(time=when) if app else p.clock.set_fixed_time(when)
    conf = {'calendarUrl': CAL_URL, 'night': {'on': False, 'from': '00:30', 'to': '07:30'}, **({'cards': cards} if cards else {}), **({'hoyCode': 'ABCDEFGHJK'} if hoy and page != 'tv' else {})}  # the TV has no code: it goes with the calendar
    if not app:  # there the calendar comes from the app
        p.add_init_script(f"localStorage.setItem('ipad-wall:settings', {json.dumps(json.dumps(conf))});{init}")
    mock_routes(p, when)
    fc = weather or sky(when)
    p.route('https://api.open-meteo.com/**', lambda r: r.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps((winds or ui.wind_mock(when)) if 'wind_gusts_10m' in r.request.url else fc)))
    p.route('https://apidatos.ree.es/**', lambda r: r.fulfill(status=200, content_type='application/json', headers=CORS, body=json.dumps(prices(when))))
    p.route('https://script.google.com/**', script.handle)
    p.route('https://fddploeseaizodobaksy.supabase.co/**', lambda r: r.fulfill(status=200, content_type='application/json', headers={**CORS, 'access-control-allow-headers': '*'}, body=json.dumps(True if 'wall_link' in r.request.url else hoy)))
    if song:
        from ui_v2 import spotify_api
        h, art = spotify_api([])
        p.route('https://api.spotify.com/**', h)
        p.route('https://i.scdn.co/**', lambda r: r.fulfill(status=200, content_type='image/png', body=art))
    else:
        p.route('https://api.spotify.com/**', lambda r: r.fulfill(status=204, body='', headers=CORS))
    if app:
        p.goto(app)
        return ctx, p, script
    p.goto(base + ('tv/index.html' if page == 'tv' else 'app.html?layout=v5'))
    p.wait_for_function("document.querySelector('.stage .w-temp')")
    p.wait_for_timeout(wait)
    if settled:  # no start-up stillness, no sleigh in the pictures
        p.add_style_tag(content='.v5-flight, .v5-snow, #tvHud { display: none !important; }')
    return ctx, p, script
