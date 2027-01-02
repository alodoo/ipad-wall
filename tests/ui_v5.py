"""Browser checks for Vistazo (?layout=v5), on the iPad's page and on the TV's: the board rearranges itself with what there is to
say, every card opens, and the lists, the lights, "Apuntar" and the events can be changed from the wall.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_v5.py [out-dir]     (build the TV page first: npm run tv)
"""
import datetime as dt
import http.server
import json

from playwright.sync_api import sync_playwright

import ui
from board_mock import LIFT, PANEL, Script, at, ev, open_wall, plan, sky, warning, week, BLUE
from ui import OUT, TZ, serve

# every card inside the stage, none over another, nothing cut inside
LOOK = """() => {
  const q = (s) => document.querySelector(s), t = (s) => q(s)?.innerText.replace(/\\s+/g, ' ').trim() ?? null;
  const st = q('.stage'), all = [...document.querySelectorAll('.stage > .w-card')].filter((e) => getComputedStyle(e).opacity !== '0');
  const box = (e) => ({ id: e.dataset.card, x: e.offsetLeft, y: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight }), bs = all.map(box), bad = [];
  for (const a of bs) {
    if (a.x < 0 || a.y < 0 || a.r > st.offsetWidth || a.b > st.offsetHeight) bad.push(`${a.id} outside`);
    for (const b of bs) if (a.id < b.id && a.x < b.r && b.x < a.r && a.y < b.b && b.y < a.b) bad.push(`${a.id} over ${b.id}`);
  }
  for (const e of all) {
    const i = e.firstElementChild;
    if (i.scrollHeight > i.clientHeight + 2) bad.push(`${e.dataset.card} cut by ${i.scrollHeight - i.clientHeight}`);
    if (!i.innerText.trim()) bad.push(`${e.dataset.card} empty`);
    const box = e.getBoundingClientRect();
    for (const x of e.querySelectorAll('p, b, h3, h4, span, li, time')) {
      const r = x.getBoundingClientRect();
      if (x.innerText && x.innerText.trim() && r.width && !x.closest('.lab') && (r.right > box.right + 2 || r.left < box.left - 2 || r.bottom > box.bottom + 2)) bad.push(`"${x.innerText.trim().slice(0, 24)}" out of ${e.dataset.card}`);
    }
  }
  return { cards: bs.map((b) => b.id).sort(), top: Object.fromEntries(bs.map((b) => [b.id, b.y])), bad: [...new Set(bad)], clock: t('.w-clock'), date: t('.w-date'), temp: t('.w-temp'), dark: st.classList.contains('dark'),
    hero: t('[data-card="hero"]'), slot: t('[data-card="slot"]'), strip: t('[data-card="strip"]'), map: !!q('[data-card="hero"] .map img'), day: t('[data-card="day"]'), agenda: t('[data-card="agenda"]'), lists: [...document.querySelectorAll('.w-lists li')].map((e) => e.innerText.trim()),
    sea: t('.seabox'), wx: t('[data-card="wx"]'), price: !!q('.pbars'), lights: [...document.querySelectorAll('[data-light]')].map((e) => e.innerText.trim() + (e.classList.contains('on') ? '*' : '')), mic: !q('#v5Mic').hidden };
}"""
WET = sky(at(22, 10, 20), codes=[3] * 6 + [61] * 6 + [3] * 4 + [0] * 8, wet=range(6, 12))
RAIN = [warning(2, 10, at(22, 6), at(22, 12))]
# The iPad's own rule (WebKit): if a touch makes something that can be tapped appear, the tap is taken as "looking" and no click comes.
IPAD_TAP = """(() => {
  const seen = () => [...document.querySelectorAll('button, a, input, select, [data-open], li[data-id]')].filter((e) => e.getClientRects().length);
  let before = null;
  addEventListener('pointerdown', () => { before = new Set(seen()); }, true);
  addEventListener('click', (e) => { const b = before; before = null; if (b && seen().some((x) => !b.has(x))) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
})();"""
R, ERRORS, FAILED = {}, [], []


def check(name, ok, info=''):
    print(('ok   ' if ok else 'FAIL ') + name + ('' if ok else f'  → {info}'))
    if not ok:
        FAILED.append(name)


def main():
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    with sync_playwright() as p:
        b = p.chromium.launch()

        def wall(when, page='ipad', shot=None, close=True, **o):
            s = o.pop('script', None)
            ctx, pg, s = open_wall(b, base, when, Script(when, **s) if isinstance(s, dict) else s, page=page, errors=ERRORS, **o)
            if shot:
                pg.screenshot(path=str(OUT / f'v5-{page}-{shot}.png'))
            r = pg.evaluate(LOOK)
            if close:
                ctx.close()
                return r
            return ctx, pg, s, r

        # ---------- what it shows, on both screens ----------
        for page in ('ipad', 'tv'):
            r = {
                'leave': wall(at(21, 17, 35), page, 'leave'), 'quiet': wall(at(21, 16, 20), page, 'quiet', script=dict(lit=())), 'walk': wall(at(22, 19, 10), page, 'walk'),
                'night': wall(at(23, 22, 15), page, 'night'), 'allday': wall(at(22, 22, 15), page, 'allday'), 'free': wall(at(27, 11, 40), page, 'free', script=dict(events=[], compra=0, notas=0, lights=False)), 'sunday': wall(at(27, 11, 40), page, 'sunday', script=dict(compra=0, notas=0, lit=()), song=True),
                'rain': wall(at(22, 10, 20), page, 'rain', weather=WET, script=dict(warnings=RAIN)), 'nolights': wall(at(21, 16, 20), page, 'nolights', script=dict(lights=False)),
                'long': wall(at(21, 12, 10), page, 'long', script=dict(compra=11, notas=4)), 'house7': wall(at(21, 17, 35), page, 'house7', script=dict(house=7)), 'house30': wall(at(21, 16, 20), page, 'house30', script=dict(house=29)), 'old': wall(at(21, 17, 35), page, 'old', script=dict(old=True)),
                'redwind': wall(at(21, 16, 20), page, 'redwind', script=dict(warnings=[warning(3, 1, at(21, 14), at(21, 23))])),
                'short': wall(at(21, 17, 35), page, 'short', viewport=(1920, 960) if page == 'tv' else (1080, 740), script=dict(warnings=[warning(2, 10, at(22, 6), at(22, 12))])),
            }
            for k, v in r.items():
                check(f'{page} {k}: nothing cut, nothing over anything', not v['bad'], v['bad'])
            check(f'{page}: big clock, date and temperature', r['leave']['clock'].startswith('17:35') and r['leave']['date'].startswith('Lun 21 dic') and r['leave']['temp'] == '17°', r['leave'])
            check(f'{page}: leaving soon is on top, with the map and the traffic', r['leave']['hero'].startswith('Sal en 8 min Pádel a las 18:00') and 'tráfico fluido' in r['leave']['hero'] and r['leave']['map'], r['leave']['hero'])
            check(f'{page}: what is on top is not told again', 'Pádel' not in r['leave']['agenda'] and 'Cena con amigos' in r['leave']['agenda'], r['leave']['agenda'])
            check(f'{page}: nothing to leave for, the day line goes to the very top', 'hero' not in r['quiet']['cards'] and r['quiet']['top']['day'] < 60 and 'Pádel' in r['quiet']['agenda'], r['quiet'])
            check(f'{page}: near enough to walk: when to leave, no map', r['walk']['hero'].startswith('Sal en 12 min') and '3 min andando' in r['walk']['hero'] and not r['walk']['map'], r['walk']['hero'])
            check(f'{page}: at night, tomorrow', r['night']['dark'] and r['night']['day'].startswith('Mañana') and 'Buenas noches' in r['night']['lights'], r['night'])
            check(f'{page}: a calm Sunday has no line, no lists and no empty card', r['sunday']['cards'] == ['agenda', 'lights', 'luz', 'music', 'slot', 'wx'], r['sunday']['cards'])
            check(f'{page}: and its top says how long to Nochevieja', r['sunday']['slot'] == 'Nochevieja en 4 días Jueves 31 de diciembre' and r['sunday']['top']['slot'] < 60, r['sunday']['slot'])
            check(f'{page}: something that lasts all day keeps the top until midnight', r['allday']['slot'] == 'Cumple Ana Hoy, todo el día' and 'day' not in r['allday']['cards'] and 'Cumple' not in r['allday']['date'], r['allday'])
            check(f'{page}: with nothing at all, the top is still not empty', 'slot' in r['free']['cards'], r['free']['cards'])
            check(f'{page}: rain in stretches and the warning strip', 'Aviso amarillo por lluvia Hoy hasta las 12 h' in r['rain']['wx'] and 'parará hacia' in r['rain']['wx'], r['rain']['wx'])
            check(f'{page}: no lights in the script yet, no lights card', 'lights' not in r['nolights']['cards'] and not r['nolights']['lights'], r['nolights']['cards'])
            more = [int(x.split()[1]) for x in r['long']['lists'] if x.startswith('y ')]
            check(f'{page}: a long list is all there, or says how many more', len(r['long']['lists']) - len(more) + sum(more) == 15, r['long']['lists'])
            check(f'{page}: with the old script, still when to leave (no map)', r['old']['hero'].startswith('Sal en 8 min') and not r['old']['map'], r['old']['hero'])
            check(f'{page}: an orange warning takes the top', r['redwind']['hero'].startswith('Aviso naranja por viento'), r['redwind']['hero'])
            check(f'{page}: the sea is today\'s before noon, tomorrow\'s after', (r['rain']['sea'] or 'Hoy').startswith('Hoy') and r['long']['sea'].startswith('Mañana') and ' kn ' in r['long']['sea'] and ' m' in r['long']['sea'], [r['rain']['sea'], r['long']['sea']])
            check(f'{page}: the microphone only on the iPad', r['leave']['mic'] == (page == 'ipad'))
            R[page] = r

        up = wall(at(21, 17, 35), shot='upright', viewport=(810, 1080))
        check('iPad upright: everything there', not up['bad'] and {'agenda', 'day', 'hero', 'lights', 'lists', 'wx'} <= set(up['cards']), up)

        # what to do today: big on a free day, one line under the hours on a busy one, and gone when it is all done
        few = lambda: [ev('Pádel', at(29, 18), at(29, 19, 30), BLUE)]
        for page, size in (('ipad', None), ('ipad', (810, 1080)), ('tv', None)):
            name = f'{page} upright' if size else page
            free = wall(at(28, 8, 5), page, f'hoy{"-upright" if size else ""}', viewport=size, script=dict(events=few()), hoy=plan(at(28, 8, 5)))
            check(f'{name}: today\'s workout and three tasks on top', not free['bad'] and free['slot'].startswith('Fuerza A 7 ejercicios Llamar al taller') and 'Coche Hoy' in free['slot'] and 'Probar la versión' in free['slot'], free)
            busy = wall(at(21, 12, 10), page, f'hoy-busy{"-upright" if size else ""}', viewport=size, hoy=plan(at(21, 12, 10)))
            check(f'{name}: on a day with hours, in one line under them', not busy['bad'] and busy['slot'] is None and busy['strip'].startswith('Fuerza A') and busy['strip'].endswith('Hoy y 2 más') and busy['top']['strip'] > busy['top']['day'] and 'lists' in busy['cards'], busy)
            done = wall(at(28, 20, 5), page, script=dict(events=few()), viewport=size, hoy=plan(at(28, 20, 5), {**LIFT, 'done': True}, 0))
            check(f'{name}: all done, it goes away', 'strip' not in done['cards'] and 'Fuerza' not in (done['slot'] or ''), done)

        # a tap on a task opens the panel at its project; on the TV nothing does
        for when, script, taps in ((at(28, 8, 5), dict(events=few()), {'.todo li:nth-child(2)': '#viaje', '.todo li:nth-child(3)': '', '.plan .work': '#fitness'}),
                                   (at(21, 12, 10), None, {'.strip1 .t b': '#coche', '.strip1 .n': '', '.strip1 .w': '#fitness'})):
            ctx, pg, *_ = wall(when, close=False, script=script, hoy=plan(when))
            pg.evaluate('window.__page = []; window.wallOpen = (u) => { const a = new URL(u); window.__page.push(a.pathname + a.search + a.hash); }; null')
            taps = {**taps, '#v5Panel': ''}  # and the little house, always there
            for sel in taps: pg.click(sel); pg.wait_for_timeout(100)
            got = pg.evaluate('window.__page')
            check(f'a tap opens the panel at that project ({len(taps)} places, {when:%d})', got == [PANEL + h for h in taps.values()] and pg.evaluate("document.getElementById('v5Detail').hidden"), got)
            ctx.close()
        ctx, pg, *_ = wall(at(28, 8, 5), 'tv', close=False, script=dict(events=few()), hoy=plan(at(28, 8, 5)))
        check('TV: the tasks open nothing', pg.locator('.todo li').count() == 3 and pg.locator('[data-open=panel]').count() == 0)
        ctx.close()

        # pairing it, in Ajustes
        ctx, pg, s, _ = wall(at(28, 8, 5), close=False, script=dict(events=few()), hoy=None)
        sent = []
        pg.on('request', lambda r: 'supabase' in r.url and sent.append((r.url.split('/')[-1], json.loads(r.post_data))))
        pg.click('#v5Gear')
        pg.fill('#hoyCode', 'abcd-efgh jk'); pg.click('#hoySave'); pg.wait_for_timeout(300)
        check('a code that is not good says so and is not kept', 'no vale' in pg.inner_text('#hoyStatus') and 'ABCDEFGHJK' not in pg.evaluate("localStorage.getItem('ipad-wall:settings')"), pg.inner_text('#hoyStatus'))
        pg.unroute('https://fddploeseaizodobaksy.supabase.co/**')
        pg.route('https://fddploeseaizodobaksy.supabase.co/**', lambda r: r.fulfill(status=200, content_type='application/json', headers={'access-control-allow-origin': '*', 'access-control-allow-headers': '*'}, body=json.dumps(True if 'wall_link' in r.request.url else plan(at(28, 8, 5)))))
        pg.click('#hoySave'); pg.wait_for_timeout(500)
        look = pg.evaluate(LOOK)
        check('a good one is kept and the card is there', pg.inner_text('#hoyStatus') == 'Conectado. Hoy: Fuerza A y 3 tareas.' and (look['slot'] or '').startswith('Fuerza A') and '"hoyCode":"ABCDEFGHJK"' in pg.evaluate("localStorage.getItem('ipad-wall:settings')"), [pg.inner_text('#hoyStatus'), look['slot']])
        link = [b for n, b in sent if n == 'wall_link']
        check('and it lets the TV in, without sending the calendar\'s address', len(link) == 1 and len(link[0]['other']) == 64 and not any('script.google' in json.dumps(b) for _, b in sent), sent)
        pg.click('#hoyRemove'); pg.wait_for_timeout(300)
        check('taking it away, from the TV too', sent[-1] == ('wall_link', {'k': 'ABCDEFGHJK', 'other': None}) and pg.inner_text('#hoyStatus') == 'Sin conectar.' and not (pg.evaluate(LOOK)['slot'] or '').startswith('Fuerza'), pg.inner_text('#hoyStatus'))
        ctx.close()

        # no calendar, nothing at all, a reminder that is due
        none = wall(at(21, 16, 20), shot='nocalendar', init="localStorage.setItem('ipad-wall:settings', JSON.stringify({ night: { on: false } }));")
        check('no calendar connected: it says so, nothing breaks', not none['bad'] and 'day' not in none['cards'] and none['temp'] == '18°', none)
        empty = wall(at(21, 16, 20), shot='empty', script=dict(events=[], compra=0, notas=0, lights=False))
        check('an empty week: no line, no lists', not empty['bad'] and not {'day', 'lists', 'hero'} & set(empty['cards']), empty)
        due = wall(at(21, 16, 20), shot='due', script=dict(events=[ev('Sacar la basura', at(21, 16, 25), at(21, 16, 40), BLUE), *week()]))
        check('a reminder that is due takes the top', due['hero'].startswith('Sacar la basura') and not due['bad'], due['hero'])

        # ---------- opening every card, on both ----------
        opened = {'event': '.stop.w-next', 'hours': '[data-open="hours"]', 'week': '[data-open="week"]', 'sea': '[data-open="sea"]', 'power': '[data-open="power"]', 'agenda': '.w-agenda h4', 'lists': '.w-lists h4'}
        words = {'event': 'Pádel', 'hours': 'Por horas', 'week': '7 días', 'sea': 'nudos', 'power': 'Más barata', 'agenda': 'Los próximos 7 días', 'lists': 'Toca una cosa'}
        for page in ('ipad', 'tv'):
            ctx, pg, s, _ = wall(at(21, 16, 20), page, close=False, wait=1800)
            for name, sel in opened.items():
                pg.locator(sel).first.click(position={'x': 6, 'y': 6})
                pg.wait_for_timeout(500)
                pg.screenshot(path=str(OUT / f'v5-{page}-open-{name}.png'))
                d = pg.evaluate("""() => { const d = document.getElementById('v5Detail'), r = d.getBoundingClientRect(), c = document.querySelector('.w-clock').getBoundingClientRect(), i = d.querySelector('.v5-open') ?? d;
                  return { open: !d.hidden, text: d.innerText.replace(/\\s+/g, ' '), clock: r.top >= c.bottom - 2, inside: r.right <= innerWidth && r.bottom <= innerHeight, cut: d.scrollWidth > d.clientWidth + 2 }; }""")
                check(f'{page} opens {name}: under the clock, inside the screen', d['open'] and words[name] in d['text'] and d['clock'] and d['inside'] and not d['cut'], d)
                pg.click('#v5Detail [data-act="dclose"]')
                pg.wait_for_timeout(350)
                check(f'{page} closes {name}', pg.evaluate("document.getElementById('v5Detail').hidden"))
            ctx.close()

        ctx, pg, s, _ = wall(at(21, 16, 20), close=False)
        pg.click('[data-open="power"]')
        pg.wait_for_timeout(16000)
        check('an open card closes by itself after 15 s', pg.evaluate("document.getElementById('v5Detail').hidden"))

        # ---------- the lists and the lights ----------
        pg.locator('.w-lists li').first.click()
        pg.wait_for_timeout(1800)
        left = pg.evaluate(LOOK)['lists']
        check('a tap ticks a thing off', 'Leche' not in left and 'Pan' in left and any(q.startswith('hecho=c0') for q in s.log), left)
        ctx.close()

        ctx, pg, s, r = wall(at(21, 16, 20), 'tv', close=False)
        check('five lights and a key that changes', r['lights'] == ['Salón*', 'Lámpara*', 'Cocina', 'Comedor', 'Dormitorio', 'Apagar luces'], r['lights'])
        pg.click('[data-light="light.cocina"]')
        pg.wait_for_timeout(250)
        check('one touch switches one on', 'Cocina*' in pg.evaluate(LOOK)['lights'] and any('luz=light.cocina&pon=on' in q for q in s.log), s.log[-3:])
        pg.wait_for_timeout(600)
        pg.click('[data-light="todas"]')
        pg.wait_for_timeout(900)
        lit = pg.evaluate(LOOK)['lights']
        check('"Apagar luces" switches them all off', not any(x.endswith('*') for x in lit) and any('luz=todas&pon=off' in q for q in s.log) and lit[-1] == 'Me voy', lit)
        s.lights_fail = True
        pg.click('[data-light="light.salon"]')
        pg.wait_for_timeout(1200)
        check('if the house does not answer, the light goes back', 'Salón' in pg.evaluate(LOOK)['lights'], pg.evaluate(LOOK)['lights'])
        ctx.close()

        # ---------- on the iPad the first touch already counts, and Ajustes has its own button, always there ----------
        def tapped(sel, want):
            ctx, pg, s, _ = wall(at(21, 16, 20), close=False, init=IPAD_TAP)
            pg.locator(sel).first.tap()
            pg.wait_for_timeout(600)
            ok = pg.evaluate(want) if want else s.log
            ctx.close()
            return ok
        check('iPad: the first touch switches a light', any('luz=light.cocina&pon=on' in q for q in tapped('[data-light="light.cocina"]', None)))
        check('iPad: the first touch opens a card', tapped('.w-agenda h4', "!document.getElementById('v5Detail').hidden"))
        check('iPad: the first touch ticks a thing off', tapped('.w-lists li', "document.querySelector('.w-lists li').classList.contains('done') || !document.querySelector('.w-lists').innerText.includes('Leche')"))
        check('iPad: the gear opens Ajustes', tapped('#v5Gear', "document.getElementById('settings').open"))
        GEAR = """() => { const q = (s) => document.querySelector(s), b = (e) => e.getBoundingClientRect(), g = b(q('#v5Gear')), t = document.createRange(); t.selectNodeContents(q('.w-time'));
          const off = (r) => g.right <= r.left || g.left >= r.right || g.bottom <= r.top || g.top >= r.bottom;
          const hit = (x, y) => document.elementFromPoint(x, y)?.closest('#v5Gear'); // 44 px or more for the finger
          const p = b(q('#v5Panel')), m = b(q('#v5Mic')); // the house of the projects, between the gear and the microphone
          return { house: p.top - g.bottom >= 8 && m.top - p.bottom >= 8 && ['#v5Panel', '#v5Panel', '#v5Panel'].every((s, i) => document.elementFromPoint(p.left + 19, p.top + [-2, 19, 39][i])?.closest(s)) && b(t).right <= p.left, shown: !!hit(g.left - 4, g.top - 4) && !!hit(g.right + 4, g.bottom + 4), gap: Math.round(g.left - b(t).right), bad: [['time', b(t)], ['mic', b(q('#v5Mic'))], ['panel', b(q('#v5Panel'))], ...[...document.querySelectorAll('.stage > .w-card')].map((e) => [e.dataset.card, b(e)])].filter(([, r]) => r.width && !off(r)).map(([n]) => n), old: !q('#openSettings').hidden }; }"""
        for name, size in {'on its side': (1080, 810), 'upright': (810, 1080), 'small': (1024, 768), 'Pro': (1366, 1024)}.items():
            for when in (at(21, 20, 0), at(21, 17, 35)):
                ctx, pg, _, _ = wall(when, close=False, viewport=size)
                g = pg.evaluate(GEAR)
                check(f'iPad {name}, {when:%H:%M}: the gear and the house are there and cover nothing', g['shown'] and g['house'] and not g['bad'] and not g['old'], g)
                ctx.close()
        ctx, pg, _, _ = wall(at(21, 16, 20), 'tv', close=False)
        check('the TV has no gear and no house', not pg.is_visible('#v5Gear') and not pg.is_visible('#v5Panel'))
        ctx.close()

        # his house: two lights in the bedroom, four elsewhere, the TV and two plugs
        ctx, pg, s, r = wall(at(21, 16, 20), close=False, script=dict(house=9, lit=(0, 3, 5)))
        keys = pg.inner_text('.rounds').replace('\n', ' ')
        check('the house by itself, with short names, and how many more there are', not r['bad'] and r['lights'][:4] == ['Navidad*', 'Dormitorio 1', 'Dormitorio 2', 'Lampara de pie*'] and f"y {9 - (len(r['lights']) - 1)} más" in keys, [r['lights'], keys, r['bad']])
        pg.click('[data-light="media_player.salon_tele"]')
        pg.wait_for_timeout(500)
        check('one touch switches the TV off', 'Tele' in pg.evaluate(LOOK)['lights'] and any('luz=media_player.salon_tele&pon=off' in q for q in s.log), s.log[-3:])
        pg.click('.lights h4')
        pg.wait_for_timeout(500)
        pg.screenshot(path=str(OUT / 'v5-ipad-open-home.png'))
        rooms = pg.evaluate("[...document.querySelectorAll('#v5Detail .v5-home section')].map((e) => e.innerText.replace(/\\s+/g, ' ').trim())")
        pg.click('#v5Detail [data-light="switch.radiador"]')
        pg.wait_for_timeout(600)
        check('the card opens room by room, and switches from there', [x.split(' ')[0] for x in rooms] == ['Balcón', 'Dormitorio', 'Salón', 'Cocina'] and any('luz=switch.radiador&pon=on' in q for q in s.log), rooms)
        ctx.close()
        tv = wall(at(22, 22, 15), 'tv', shot='house', script=dict(house=9, lit=(0, 3, 5)))
        check('on the TV itself, the TV is not one of them', not tv['bad'] and 'Tele*' not in tv['lights'] and {'Buenas noches', 'A dormir'} & set(tv['lights']), tv['lights'])

        # ---------- "Apuntar": spoken, understood, kept, undone; or typed ----------
        hear = lambda words: '''window.SpeechRecognition = class { start() { setTimeout(() => { const r = [{ 0: { transcript: %s }, isFinal: true, length: 1 }];
            this.onresult?.({ results: r }); this.onend?.(); }, 300); } stop() {} abort() {} };''' % json.dumps(words)
        ctx, pg, s, _ = wall(at(21, 16, 20), close=False, init=hear('recuérdame sacar la basura esta noche a las nueve'))
        pg.click('#v5Mic')
        pg.wait_for_selector('.v5-sheet.is-done', timeout=8000)
        pg.screenshot(path=str(OUT / 'v5-apuntar.png'))
        said = pg.inner_text('#v5Sheet').replace('\n', ' ')
        pg.click('#v5Sheet [data-act="undo"]')
        pg.wait_for_timeout(800)
        check('"Apuntar" keeps a reminder and undoes it', '21:00' in said and any(q.startswith('recuerda=') for q in s.log) and any(q.startswith('deshaz=') for q in s.log), said)
        ctx.close()
        ctx, pg, s, _ = wall(at(21, 16, 20), close=False, init='delete window.webkitSpeechRecognition; delete window.SpeechRecognition;')
        pg.click('#v5Mic')
        pg.fill('#v5Type', 'compra leche y pan')
        pg.click('#v5Sheet [data-act="save"]')
        pg.wait_for_selector('.v5-sheet.is-done', timeout=8000)
        check('typed, it goes to the shopping list', any(q.startswith('apunta=') and 'compra' in q for q in s.log), s.log[-3:])
        ctx.close()

        # ---------- an event: edited (the form stays while it is filled in) and deleted ----------
        ctx, pg, s, _ = wall(at(21, 16, 20), close=False)
        pg.click('.stop.w-next')
        pg.wait_for_timeout(400)
        pg.click('#v5Detail .v5-ev-more')
        pg.click('#v5Detail [data-act="evedit"]')
        pg.fill('#v5Detail input[name="title"]', 'Pádel con Luis')
        pg.fill('#v5Detail input[name="from"]', '18:30')
        pg.fill('#v5Detail input[name="to"]', '20:00')
        pg.screenshot(path=str(OUT / 'v5-event-edit.png'))
        pg.wait_for_timeout(16000)
        check('a form being filled in does not close', pg.evaluate("document.querySelector('#v5Detail input[name=\"title\"]')?.value") == 'Pádel con Luis')
        pg.click('#v5Detail [data-act="evsave"]')
        pg.wait_for_selector('#v5Detail .v5-done', timeout=5000)
        pg.wait_for_timeout(3000)
        r = pg.evaluate(LOOK)
        check('the changed event shows on the board', 'Pádel con Luis' in r['agenda'] and '18:30' in r['day'], r['agenda'])
        pg.locator('.ev', has_text='Cena con amigos').first.click()
        pg.wait_for_timeout(400)
        pg.click('#v5Detail .v5-ev-more')
        pg.click('#v5Detail [data-act="evdel"]')
        pg.click('#v5Detail [data-act="evconfirm"]')
        pg.wait_for_selector('#v5Detail .v5-done', timeout=5000)
        pg.wait_for_timeout(3000)
        check('the deleted one is gone', 'Cena con amigos' not in pg.evaluate(LOOK)['agenda'])
        ctx.close()

        # ---------- Christmas ----------
        XM = """() => ({ date: document.querySelector('.w-date').innerText.replace(/\\s+/g, ' '), snow: getComputedStyle(document.querySelector('.v5-snow') ?? document.body).display !== 'none' && !!document.querySelector('.v5-snow'),
          flight: document.querySelector('.v5-flight')?.className ?? null, lights: document.querySelectorAll('.seabox .xm-light').length, bursts: document.querySelectorAll('.v5-fireworks .xm-burst').length,
          night: !document.getElementById('night').hidden, day: document.querySelector('[data-card="day"]')?.innerText ?? '' })"""
        xm = {}
        for name, when in (('evening', at(21, 19, 15)), ('nochebuena', at(24, 12, 3)), ('campanadas', at(31, 23, 40)), ('newyear', dt.datetime(2027, 1, 1, 0, 1, tzinfo=TZ)),
                           ('reyes', dt.datetime(2027, 1, 3, 11, 0, tzinfo=TZ)), ('february', dt.datetime(2027, 2, 3, 19, 15, tzinfo=TZ))):
            ctx, pg, _, _ = wall(when, close=False, settled=False, wait=3200)
            xm[name] = pg.evaluate(XM)
            pg.screenshot(path=str(OUT / f'v5-xmas-{name}.png'))
            ctx.close()
        check('Christmas: the sign, the lights on the boat, snow and the sleigh', 'días' in xm['evening']['date'] and xm['evening']['lights'] > 0 and xm['evening']['snow'] and xm['evening']['flight'], xm['evening'])
        check('New Year: awake for the bells, fireworks at midnight', not xm['campanadas']['night'] and xm['newyear']['bursts'] > 0, [xm['campanadas'], xm['newyear']])
        check('the Kings in January, nothing in February', 'reyes' in (xm['reyes']['flight'] or '') and not xm['february']['flight'] and not xm['february']['lights'] and not xm['february']['snow'], [xm['reyes'], xm['february']])

        # ---------- chosen in Ajustes, in the installed app, and back ----------
        ctx = b.new_context(viewport={'width': 1080, 'height': 810}, timezone_id='Europe/Madrid', locale='es-ES')
        pg = ctx.new_page()
        ui.mock_routes(pg, dt.datetime.now(TZ))
        pg.goto(base + 'index.html')
        pg.wait_for_timeout(2500)
        pg.frames[1].evaluate("document.querySelector('#tryRow [data-try=\"v5\"]').click()")
        pg.wait_for_timeout(4000)
        on = pg.frames[-1].evaluate("!document.getElementById('v5').hidden && getComputedStyle(document.getElementById('v3')).display === 'none' && !!document.querySelector('.stage .w-clock')")
        pg.frames[-1].evaluate("document.querySelector('#tryRow [data-try=\"\"]').click()")
        pg.wait_for_timeout(4000)
        off = pg.frames[-1].evaluate("document.getElementById('v5').hidden && getComputedStyle(document.getElementById('v3')).display !== 'none'")
        check('chosen in Ajustes, and back to the other design', on and off, [on, off])
        ctx.close()
        b.close()
    srv.shutdown()
    real = [e for e in ERRORS if 'status of 401' not in e]  # Spotify's expired pass, made up on purpose
    check('no errors in the console', not real, real[:6])
    print(f'\n{len(FAILED)} failed' + (': ' + '; '.join(FAILED) if FAILED else ''))
    raise SystemExit(1 if FAILED else 0)


if __name__ == '__main__':
    main()
