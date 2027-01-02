// Proyectos from start to end in a browser, against a made-up database: node tests/proyectos_ui.cjs [folder for the pictures]
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2];
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css', '.json': 'application/json' };
const day = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('sv');
const seed = () => ({
  'meta/panel': { look: 'casa', fases: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco'] },
  'projects/fitness': { name: 'Gimnasio', kind: 'app', scene: 'gimnasio', phase: 5, order: 1, status: 'activo', links: [] },
  'projects/pared': { name: 'Pared', kind: 'app', scene: 'pantalla', phase: 4, order: 2, status: 'activo', links: [{ label: 'x', url: 'https://claude.ai/project/abc' }] },
  'projects/persiana': { name: 'Ventana', kind: 'app', scene: 'persiana', phase: 2, order: 3, status: 'pausa', links: [] },
  'projects/barco': { name: 'Barco', kind: 'app', scene: 'barco', phase: 3, order: 4, status: 'activo', links: [] },
  'projects/academia': { name: 'Academia', kind: 'app', scene: 'academia', phase: 2, order: 5, status: 'activo', links: [], waiting: 'Que digan si la quieren' },
  'projects/grupo': { name: 'Grupo', kind: 'grupo', order: 6, status: 'activo', links: [] },
  'projects/norte': { name: 'Norte', kind: 'proceso', phase: 2, order: 7, status: 'activo', links: [] },
  'projects/sur': { name: 'Sur', kind: 'proceso', phase: 4, order: 8, status: 'activo', links: [] },
  'tasks/f1': { project: 'fitness', title: 'Revisar los pesos', done: false, order: 1, who: 'yo' },
  'tasks/b1': { project: 'barco', title: 'Comprar la antena', done: false, order: 1, who: 'yo', date: day(0) },
  'tasks/b2': { project: 'barco', title: 'Probar el mapa en el móvil', done: false, order: 2, who: 'claude' },
  'tasks/p1': { project: 'pared', title: 'Elegir las fotos', done: false, order: 1, who: 'claude' },
  'tasks/a1': { project: 'academia', title: 'Esperar respuesta', done: false, order: 1, who: 'otros' },
  'tasks/n1': { project: 'norte', title: 'Preparar la charla', done: false, order: 1, who: 'yo', date: day(1) },
  'log/l1': { project: 'barco', at: new Date(Date.now() - 864e5).toISOString(), text: 'Hecho el plano', by: 'claude' },
});
let bad = 0, n = 0;
const ok = (c, t, x = '') => { n++; if (!c) bad++; console.log(`${c ? 'ok  ' : 'FAIL'} ${t}${c ? '' : ' ' + JSON.stringify(x)}`); };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/ipad-wall/, '')); if (f.endsWith('/')) f += 'index.html';
  if (!q.url.startsWith('/ipad-wall/') || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});

// The made-up Supabase: one person, one-use refresh tokens, and the same answers the real one gives
function cloud() {
  const c = { D: new Map(Object.entries(seed())), token: 'a1', refresh: 'r1', n: 1, down: false, slow: 0, calls: [], deny: false };
  const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'content-type': 'application/json' };
  const give = () => { c.n++; c.token = 'a' + c.n; c.refresh = 'r' + c.n; return { access_token: c.token, refresh_token: c.refresh, expires_in: 3600, user: { id: 'u1', email: 'persona@example.com' } }; };
  c.route = async (route) => {
    const q = route.request(), u = new URL(q.url()), say = (status, b) => route.fulfill({ status, headers: H, body: b === undefined ? '' : JSON.stringify(b) });
    if (c.down) return route.abort();
    if (q.method() === 'OPTIONS') return say(200);
    c.calls.push(u.pathname); if (c.slow) await new Promise((s) => setTimeout(s, c.slow));
    const b = q.postData() ? JSON.parse(q.postData()) : null;
    if (u.pathname.endsWith('/settings')) return say(200, { external: { google: true } });
    if (u.pathname.endsWith('/authorize')) { c.back = u.searchParams.get('redirect_to'); c.challenge = u.searchParams.get('code_challenge'); return route.fulfill({ status: 302, headers: { location: c.back + (c.deny ? '?error=access_denied&error_description=User+denied' : '?code=xyz') } }); }
    if (u.pathname.endsWith('/token')) {
      if (b.auth_code) { const s = require('crypto').createHash('sha256').update(b.code_verifier).digest('base64url'); return s === c.challenge && b.auth_code === 'xyz' ? say(200, give()) : say(400, { msg: 'bad code' }); }
      return b.refresh_token === c.refresh ? say(200, give()) : say(400, { msg: 'Invalid Refresh Token: Already Used' });
    }
    if (u.pathname.endsWith('/logout')) return say(204);
    if (q.headers().authorization !== 'Bearer ' + c.token) return say(401, { message: 'JWT expired' });
    if (u.pathname.endsWith('/panel')) return say(200, [...c.D].map(([p, data]) => ({ path: p, data })));
    if (u.pathname.endsWith('/workout_today')) return say(200, { day: day(0), label: 'Cuerpo entero', type: 'lift', exercises: 7, km: null, min: null, done: false });
    if (u.pathname.endsWith('/panel_put')) {
      if (c.refuse) return say(500, { message: 'no' });
      const had = c.D.has(b.p); if (b.d === null) c.D.delete(b.p); else if (b.m) { if (had) c.D.set(b.p, { ...c.D.get(b.p), ...b.d }); } else c.D.set(b.p, b.d);
      return say(200, b.m || b.d === null ? had : true);
    }
    return say(404, {});
  };
  return c;
}

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const site = `http://localhost:${srv.address().port}/ipad-wall/proyectos/`, b = await chromium.launch();
  const open = async (c, o = {}, where = '') => {
    const x = await b.newContext({ viewport: { width: 1080, height: 810 }, deviceScaleFactor: OUT ? 2 : 1, timezoneId: 'Europe/Madrid', locale: 'es-ES', serviceWorkers: 'block', ...o });
    await x.route('https://fddploeseaizodobaksy.supabase.co/**', c.route);
    const p = await x.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.stack)); await p.goto(site + where); await p.waitForTimeout(300); return p;
  };
  const pic = async (p, name) => { if (OUT) { await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, name + '.png') }); } };
  const text = (p, s) => p.locator(s).innerText().catch(() => ''), enter = async (p) => { await p.click('#entrar'); await p.waitForSelector('.sitio', { timeout: 5000 }); };

  for (const [name, o] of [['ipad', { viewport: { width: 1080, height: 810 }, hasTouch: true }], ['iphone', { viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true }], ['ordenador', { viewport: { width: 1440, height: 900 } }], ['ipad-v', { viewport: { width: 810, height: 1080 }, hasTouch: true }]]) {
    console.log('\n' + name);
    const c = cloud(), p = await open(c, o, name === 'ipad' ? '?desde=pared#barco' : '');
    ok(await p.isVisible('#entrar') && !(await p.isVisible('#dentro')), 'signed out: only the door'); ok(c.calls.length === 0, 'nothing asked before signing in', c.calls); await pic(p, name + '-puerta');
    await enter(p);
    ok(c.back === site, 'Google comes back to the same page, without extras', c.back);
    ok(!/code=/.test(p.url()), 'the code is gone from the address', p.url());
    if (name === 'ipad') {
      ok(await p.isVisible('#dentro') && (await text(p, '#dentro h2')) === 'Barco', 'back from Google, the room it was going to', await text(p, '#dentro h2'));
      ok(await p.isVisible('#dentro .apared'), 'a way back to the wall inside a room'); await pic(p, name + '-cuarto'); await p.click('#volver'); await p.waitForTimeout(700);
      ok(await p.isVisible('#cabecera .apared'), 'and in the whole view');
    } else ok(!(await p.locator('.apared').count()), 'no way back to the wall when it was not opened from there');
    ok((await p.locator('.sitio').count()) === 7, 'every project in its room', await p.locator('.sitio').count()); await pic(p, name + '-casa');
    const out = await p.evaluate(() => [...document.querySelectorAll('.botones>*,.sitio .rotulo')].filter((x) => { const r = x.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1 || r.top < 0; }).length); ok(out === 0, 'nothing off the screen', out);
    await p.click('[data-id=fitness]'); await p.waitForTimeout(700);
    ok(/Hoy: Cuerpo entero, 7 ejercicios/.test(await text(p, '#dentro .tope')), 'today\'s workout, asked live', await text(p, '#dentro .tope')); await pic(p, name + '-gimnasio');
    await p.click('#volver'); await p.click('[data-id=barco]'); await p.waitForTimeout(600); await p.click('.orbe .hecho'); await p.waitForTimeout(1000);
    ok(c.D.get('tasks/b1').done === true && /^\d{4}-/.test(c.D.get('tasks/b1').doneAt), 'a tick is saved', c.D.get('tasks/b1'));
    ok((await text(p, '.orbe .texto')) === 'Probar el mapa en el móvil', 'and the next one comes up', await text(p, '.orbe .texto'));
    await p.click('.aviso .b'); await p.waitForTimeout(400); ok(c.D.get('tasks/b1').done === false, 'undo');
    c.D.set('tasks/b1', { ...c.D.get('tasks/b1'), title: 'Cambiada por Claude' }); await p.evaluate(() => window.dispatchEvent(new Event('focus'))); await p.waitForTimeout(500);
    ok((await text(p, '.orbe .texto')) === 'Cambiada por Claude', 'what Claude writes arrives', await text(p, '.orbe .texto'));
    c.refuse = true; await p.click('.orbe .hecho'); await p.waitForTimeout(1200); ok((await text(p, '.orbe .texto')) === 'Cambiada por Claude' && /no se ha guardado/.test(await text(p, '.aviso')), 'a tick that is not saved comes back, and says so', await text(p, '.aviso')); c.refuse = false;
    await p.click('#anadir'); await p.fill('.orbe textarea', 'Llamar al puerto'); await p.click('.orbe .hecho'); await p.waitForTimeout(500);
    ok([...c.D].some(([k, d]) => /^tasks\/[\w-]+$/.test(k) && d.title === 'Llamar al puerto' && d.project === 'barco'), 'a new task is saved');
    await p.click('#masde'); await p.waitForTimeout(200); const t = await p.locator('pre.txtc').evaluate((x) => x.textContent); ok(/panel_put/.test(t) && /fddploeseaizodobaksy/.test(t) && !/db_write|artifact/.test(t), 'the text for Claude talks about the new place', t.slice(0, 200)); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    c.token = 'zzz'; await p.evaluate(() => window.dispatchEvent(new Event('focus'))); await p.waitForTimeout(600); ok(c.calls.filter((x) => x.endsWith('/token')).length === 2 && !(await p.isVisible('#entrar')), 'a session that ran out renews itself');
    c.down = true; await p.reload(); await p.waitForTimeout(800); ok((await p.locator('.sitio').count()) === 7, 'without a connection, what it had'); c.down = false;
    c.refresh = 'other'; c.token = 'yyy'; await p.reload(); await p.waitForTimeout(800); ok(await p.isVisible('#entrar') && !(await p.evaluate(() => localStorage.getItem('proyectos:copia'))), 'a session that is no longer good asks to sign in, and keeps nothing');
    await enter(p); await p.waitForTimeout(300); if (await p.isVisible('#dentro')) await p.click('#volver');
    await p.click('#verlista'); await p.waitForTimeout(200); await pic(p, name + '-lista'); await p.click('.cuenta .b'); await p.waitForTimeout(400);
    ok(await p.isVisible('#entrar') && !(await p.evaluate(() => Object.keys(localStorage).some((k) => k.startsWith('proyectos:')))) && !/Barco/.test(await p.evaluate(() => document.body.innerText)), 'signing out leaves nothing behind');
    ok(p.errs.length === 0, 'no errors', p.errs); await p.context().close();
  }

  console.log('\nsaying no, and going back alone');
  { const c = cloud(); c.deny = true; const p = await open(c); await p.click('#entrar'); await p.waitForTimeout(600); ok(/No has terminado/.test(await text(p, '.puerta p')), 'Google refused: says so', await text(p, '.puerta p')); await p.context().close(); }
  { const c = cloud(); c.down = true; const p = await open(c); await p.click('#entrar'); await p.waitForTimeout(400); ok(/No hay conexión/.test(await text(p, '.puerta p')) && await p.isEnabled('#entrar'), 'offline at the door', await text(p, '.puerta p')); await p.context().close(); }
  {
    const c = cloud(), x = await b.newContext({ viewport: { width: 1080, height: 810 }, serviceWorkers: 'block' }); await x.route('https://fddploeseaizodobaksy.supabase.co/**', c.route);
    await x.route('**/ipad-wall/', (r) => r.fulfill({ contentType: 'text/html', body: '<h1>wall</h1>' }));
    const p = await x.newPage(); await p.clock.install(); await p.goto(site + '?desde=pared'); await p.clock.runFor(500); await p.click('#entrar'); await p.waitForSelector('.sitio');
    await p.clock.runFor(170000); ok(/proyectos/.test(p.url()), 'still there before three minutes'); let off = true; await x.route('**/version.json', (r) => (off ? r.abort() : r.fulfill({ body: '{}' })));
    await p.clock.runFor(20000); await p.waitForTimeout(300); ok(/proyectos/.test(p.url()), 'without a network it stays'); off = false; await p.clock.runFor(6000); await p.waitForTimeout(400); ok(p.url() === site.replace('proyectos/', ''), 'then back to the wall', p.url()); await x.close();
  }
  { // the service worker: opens with the network off
    const c = cloud(), x = await b.newContext({ viewport: { width: 393, height: 760 } }); const p = await x.newPage(); await p.goto(site); await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; }); await p.reload(); await p.waitForTimeout(500);
    await x.setOffline(true); await p.reload(); await p.waitForTimeout(500); ok(await p.isVisible('#entrar'), 'opens with the network off'); await x.close();
  }
  await b.close(); srv.close(); console.log(`\n${n} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
