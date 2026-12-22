"""Browser checks for the TV's own app (tizen/app): its page, opened from a file as on the TV, shows the TV's wall and hands it the
calendar address and the remote's keys.

Run: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tests/ui_app.py     (build the TV page first: npm run tv)
"""
import json
import pathlib
import shutil
import tempfile

from playwright.sync_api import sync_playwright

from board_mock import Script, at, open_wall
from ui import CAL_URL, serve

FAILED = []
STATE = """() => { const d = document.getElementById('v5Detail'), g = document.querySelector('.v5-ring'); const on = !!g && g.classList.contains('on');
  let what = null; if (on) { const r = g.getBoundingClientRect(); g.style.visibility = 'hidden'; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); g.style.visibility = '';
    const t = e && (e.closest('[data-act],[data-light],li,[data-open],button') || e); what = t && [t.dataset.open, t.dataset.light, t.dataset.act, t.dataset.id].filter(Boolean)[0]; }
  return { ring: on, on: what, open: d.hidden || d.classList.contains('closing') ? null : d.querySelector('.v5-open-body').className.replace(/.*is-/, ''), moved: document.scrollingElement.scrollLeft + document.body.scrollLeft + document.getElementById('v5').scrollLeft }; }"""

# The 2020 TV hands back a size with decimals not quite as it was written (seen on 22 Dec 2026: the spacing was added again and again, and the
# text of an opened card slid to the right). The same, for every size:
TV_SIZES = """() => { const set = CSSStyleDeclaration.prototype.setProperty; CSSStyleDeclaration.prototype.setProperty = function (p, v, i) {
  const m = /^(-?\\d+(?:\\.\\d+)?)px$/.exec(v); return set.call(this, p, m ? (+m[1] + 0.0004) + 'px' : v, i || ''); }; }"""
# How far anything in the opened card moves, frame by frame, with everything drawn again half way (as each new minute does)
STILL = """(async (ms) => {
  const look = () => { const d = document.getElementById('v5Detail'); return d.hidden ? null : [...d.querySelectorAll('*')].filter((e) => !e.closest('svg') && !/timer/.test(e.id + e.className)).map((e) => { const r = e.getBoundingClientRect(); return [e.tagName + '.' + e.className, r.left, r.top, r.width, r.height]; }); };
  const a = look(); if (!a) return { worst: -1, who: 'closed' };
  let worst = 0, who = '', frames = 0, bad = 0, drawn = false; const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    await new Promise((r) => requestAnimationFrame(r)); frames++;
    if (!drawn && performance.now() - t0 > ms / 2) { drawn = true; dispatchEvent(new Event('resize')); } // what a new minute does: everything drawn again
    const b = look(); if (!b) break; let here = 0;
    if (b.length !== a.length) { worst = Math.max(worst, 999); who = a.length + ' things, now ' + b.length; bad++; continue; }
    a.forEach((x, j) => { for (let q = 1; q < 5; q++) { const m = Math.abs(x[q] - b[j][q]); here = Math.max(here, m); if (m > worst) { worst = m; who = x.join() + ' -> ' + b[j].join(); } } });
    if (here > 1) bad++;
  }
  return { worst: Math.round(worst), who, frames, bad };
})"""


def check(name, ok, got=''):
    print(('ok   ' if ok else 'FAIL ') + name + ('' if ok else f'   {got}'))
    if not ok:
        FAILED.append(name)


def main():
    srv = serve()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    home = pathlib.Path(tempfile.mkdtemp())
    shutil.copytree(pathlib.Path(__file__).resolve().parent.parent / 'tizen' / 'app', home / 'app')
    (home / 'app' / 'ajustes.js').write_text(f"window.AJUSTES = {json.dumps({'page': base + 'tv/index.html', 'calendarUrl': CAL_URL})};")
    page = (home / 'app' / 'index.html').as_uri()
    errors = []
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx, p, script = open_wall(b, base, at(22, 10, 20), page='tv', app=page, errors=errors)
        p.wait_for_function("document.getElementById('cover').className === 'off'", timeout=20000)
        wall = p.frames[-1]
        wall.wait_for_selector('[data-card="agenda"] .ev', timeout=15000)
        p.wait_for_timeout(4500)
        check('the wall fills the screen, with the calendar the app brings', wall.evaluate("innerWidth === 1920 && innerHeight === 1080 && !!JSON.parse(localStorage.getItem('ipad-wall:settings')).calendarUrl"))
        check('no test line and no ring until a key is pressed', wall.evaluate("getComputedStyle(document.getElementById('tvHud')).display === 'none' && !document.querySelector('.v5-ring.on')"))

        def keys(*names):
            for n in names:
                p.keyboard.press(n)
                p.wait_for_timeout(700 if n in ('Enter', 'Escape') else 250)
            return wall.evaluate(STATE)
        s = keys('ArrowDown')
        check('the first arrow only shows where you are: the next event', s['ring'] and s['on'] == 'event' and not s['open'], s)
        s = keys('Enter')
        check('OK opens it', s['open'] == 'event', s)
        s = keys('Enter')
        check('OK on the dots: the menu, on its first line', s['on'] == 'evedit', s)
        s = keys('Enter')
        check('and Editar: the form, without moving the wall sideways', s['open'] == 'event' and s['moved'] == 0 and wall.evaluate("!!document.querySelector('.v5-form')"), s)
        s = keys('Escape')
        check('Atrás leaves the form but not the event', s['open'] == 'event', s)
        s = keys('Escape')
        check('and then the event; the ring is back where it was', s['open'] is None and s['on'] == 'event', s)
        s = keys('ArrowRight', 'Enter')
        check('the lists open whole', s['open'] == 'lists', s)
        before = wall.evaluate("document.querySelectorAll('.v5-lists-big li').length")
        keys('Enter')
        p.wait_for_timeout(1800)
        after = wall.evaluate("document.querySelectorAll('.v5-lists-big li').length")
        check('OK ticks one thing off', after == before - 1, [before, after])
        keys('Escape')
        s = keys('ArrowDown', 'ArrowDown')
        lit = wall.evaluate("document.querySelectorAll('#v5Stage [data-light].on').length")
        s2 = keys('Enter')
        check('OK on a light switches it', s2['open'] is None and wall.evaluate("document.querySelectorAll('#v5Stage [data-light].on').length") != lit, [s, s2, lit])
        s = keys('Escape')
        check('Atrás with nothing open: asks first', s['ring'] is False and p.evaluate("document.getElementById('bye').className") == 'on', s)
        p.wait_for_timeout(13500)
        check('the ring goes by itself', not wall.evaluate(STATE)['ring'])
        # the wall stops answering (the network went while it was starting again): the app opens it anew
        src = p.evaluate("document.getElementById('wall').src")
        wall.evaluate("location.href = 'about:blank'")
        p.wait_for_timeout(500)
        p.clock.fast_forward(100000)
        p.wait_for_timeout(800)
        check('if the wall goes quiet, the app opens it again', p.evaluate("document.getElementById('wall').src") != src)
        p.wait_for_function("document.getElementById('cover').className === 'off'", timeout=20000)
        check('and it is back', p.frames[-1].evaluate("!!document.querySelector('.stage')"))
        ctx.close()

        # an opened card stays still
        ctx, p, script = open_wall(b, base, at(22, 10, 20), page='tv', app=page, errors=errors)
        p.wait_for_function("document.getElementById('cover').className === 'off'", timeout=20000)
        wall = p.frames[-1]
        wall.wait_for_selector('[data-card="agenda"] .ev', timeout=15000)
        wall.evaluate(TV_SIZES)
        p.wait_for_timeout(4500)
        for kind in ('event', 'agenda', 'power', 'week', 'hours', 'lists', 'home', 'sea'):
            p.keyboard.press('ArrowDown')
            if not wall.evaluate(f"(() => {{ const e = document.querySelector('#v5Stage [data-open=\"{kind}\"]'); if (e) e.click(); return !!e; }})()"):
                check(f'{kind}: on the board', False)
                continue
            p.wait_for_timeout(900)
            m = wall.evaluate(f'({STILL})(3000)')
            check(f'{kind}: nothing moves while it is open', m['frames'] > 30 and m['worst'] <= 1, m)
            keys_closed = 0
            while not wall.evaluate("document.getElementById('v5Detail').hidden") and keys_closed < 4:
                p.keyboard.press('Escape')
                p.wait_for_timeout(500)
                keys_closed += 1
        ctx.close()

        # no network at start
        ctx, p, script = open_wall(b, base, at(22, 10, 20), page='tv', app='about:blank')
        ctx.route(base + '**', lambda r: r.abort())
        p.goto(page)
        for _ in range(3):
            p.clock.fast_forward(6000)
            p.wait_for_timeout(500)
        check('without a network it says so', 'Sin conexión' in p.inner_text('#note'), p.inner_text('#note'))
        ctx.unroute(base + '**')
        for _ in range(2):
            p.clock.fast_forward(6000)
            p.wait_for_timeout(500)
        p.wait_for_function("document.getElementById('cover').className === 'off'", timeout=20000)
        check('and opens the wall when it comes', True)
        ctx.close()
        b.close()
    srv.shutdown()
    shutil.rmtree(home)
    real = [e for e in errors if 'WEBAPIS' not in e and 'ERR_FILE_NOT_FOUND' not in e and 'status of 401' not in e]
    check('no errors in the console', not real, real[:5])
    print(f'\n{len(FAILED)} failed' + (': ' + '; '.join(FAILED) if FAILED else ''))
    raise SystemExit(1 if FAILED else 0)


if __name__ == '__main__':
    main()
