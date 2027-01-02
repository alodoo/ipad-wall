// Abre la app desde su copia y trae lo nuevo por detrás. Los dibujos no cambian: se guardan la primera vez que se ven.
// Solo guarda archivos de esta carpeta; la cuenta y los datos (otra dirección) no pasan por aquí.
const CACHE = 'proyectos-v1', DIBUJOS = 'proyectos-dibujos-v1'; // sube el de los dibujos si cambia la carpeta img/
const PAGINA = ['./', 'preact.js', 'personas.js', 'imagenes.js', 'nube.js', 'app.js', 'rubik.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png'];
const AQUI = new URL('./', self.location).pathname;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGINA.map((f) => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('proyectos-') && k !== CACHE && k !== DIBUJOS).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(AQUI)) return;
  if (u.pathname.startsWith(AQUI + 'img/')) {
    return e.respondWith(caches.open(DIBUJOS).then((c) => c.match(u.pathname).then((ya) => ya || fetch(e.request).then((r) => { if (r.ok) c.put(u.pathname, r.clone()); return r; }))));
  }
  // La página y su código: primero la red, para que todo sea de la misma versión; sin red o si tarda más de 4 segundos, la copia
  const ruta = u.pathname === AQUI + 'index.html' ? AQUI : u.pathname;
  const red = fetch(ruta, {cache: 'no-cache'}).then(async (r) => { if (r.ok) await (await caches.open(CACHE)).put(ruta, r.clone()); return r; });
  e.waitUntil(red.catch(() => {}));
  const copia = () => caches.open(CACHE).then((c) => c.match(ruta));
  e.respondWith(Promise.race([red, new Promise((si) => setTimeout(si, 4000))]).catch(() => null).then(async (r) => r || (await copia()) || red));
});
