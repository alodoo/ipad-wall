/* La cuenta y los datos. Los datos viven en la misma base de datos que la app de entrenos y solo los ve quien entra con su
   cuenta: aquí, que es público, no hay ninguno. La clave de abajo es la publicable, que por sí sola no abre nada.
   NUBE.db imita la base de datos con la que nació el panel: collection(c).onSnapshot, doc(ruta).set / update / delete. */
const NUBE = (() => {
  const URL_ = 'https://fddploeseaizodobaksy.supabase.co', CLAVE = 'sb_publishable_2V0yzhV0zNu7QygnxXu8Uw_NR-uL921';
  const SESION = 'proyectos:sesion', COPIA = 'proyectos:copia', IDA = 'proyectos:ida', CADA = 20000;
  const lee = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const pon = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* lleno o sin permiso */ } };
  const falla = (texto, code) => Object.assign(new Error(texto), {code});

  /* ---------- Entrar: ida y vuelta a Google en la misma página (OAuth con PKCE) ---------- */
  const b64 = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function auth(ruta, datos) {
    const r = await fetch(`${URL_}/auth/v1/${ruta}`, {method: 'POST', headers: {apikey: CLAVE, 'Content-Type': 'application/json'}, body: JSON.stringify(datos)});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw falla(j.msg || j.error_description || j.message || `Error ${r.status}`, r.status);
    return j;
  }
  const guarda = (j) => pon(SESION, {email: j.user?.email || lee(SESION)?.email || '', id: j.user?.id || lee(SESION)?.id || '', access: j.access_token, refresh: j.refresh_token, hasta: Date.now() + (j.expires_in || 3600) * 1000 - 60000});
  async function entrar() {
    const secreto = b64(crypto.getRandomValues(new Uint8Array(48)));
    const reto = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secreto))));
    await fetch(`${URL_}/auth/v1/settings`, {headers: {apikey: CLAVE}}); // sin conexión se queda aquí, y no en una página en blanco
    pon(IDA, {secreto, cuarto: location.hash});
    location.assign(`${URL_}/auth/v1/authorize?${new URLSearchParams({provider: 'google', redirect_to: location.origin + location.pathname, code_challenge: reto, code_challenge_method: 's256'})}`);
  }
  // De vuelta de Google: cambia el código por una sesión. Devuelve el motivo si no ha podido.
  async function volver() {
    const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1)), code = q.get('code');
    const mal = q.get('error_description') || q.get('error') || h.get('error_description');
    if (!code && !mal) return '';
    const ida = lee(IDA); pon(IDA, null);
    history.replaceState(null, '', location.pathname + (ida?.cuarto || ''));
    if (mal) return /denied/i.test(mal) ? 'No has terminado de entrar.' : 'Google no te ha dejado entrar. Prueba otra vez.';
    if (!ida) return 'Abre la app desde su icono y entra desde ahí.';
    try { guarda(await auth('token?grant_type=pkce', {auth_code: code, code_verifier: ida.secreto})); return ''; }
    catch (e) { console.error(e); return 'No he podido entrar. Prueba otra vez.'; }
  }
  let fuera = () => {};
  function salir() { const s = lee(SESION); olvida(); if (s?.access) fetch(`${URL_}/auth/v1/logout?scope=local`, {method: 'POST', headers: {apikey: CLAVE, Authorization: 'Bearer ' + s.access}}).catch(() => {}); }
  function olvida() { pon(SESION, null); pon(COPIA, null); clearInterval(reloj); D = new Map(); oyentes.clear(); fuera(); }

  // La llave para renovar la sesión solo vale una vez: con dos pestañas abiertas, renueva una y la otra aprovecha
  const solo = (f) => (navigator.locks ? navigator.locks.request('proyectos-sesion', f) : f());
  let renovando = null;
  async function llave(rechazada) {
    const vale = () => { const s = lee(SESION); if (!s) throw falla('Sin sesión', 'sin_sesion'); return s.access !== rechazada && Date.now() < s.hasta ? s.access : null; };
    const ya = vale(); if (ya) return ya;
    renovando ||= solo(async () => {
      const otra = vale(); if (otra) return otra;
      try { guarda(await auth('token?grant_type=refresh_token', {refresh_token: lee(SESION).refresh})); } catch (e) {
        if (e.code >= 400 && e.code < 500 && e.code !== 429) olvida(); // ya no vale: hay que volver a entrar
        throw e;
      }
      return lee(SESION).access;
    }).finally(() => { renovando = null; });
    return renovando;
  }
  async function rest(ruta, datos) {
    const va = async (k) => fetch(`${URL_}/rest/v1/${ruta}`, {method: datos ? 'POST' : 'GET', cache: 'no-store', headers: {apikey: CLAVE, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json'}, body: datos && JSON.stringify(datos)});
    let k = await llave(), r = await va(k);
    if (r.status === 401) { k = await llave(k); r = await va(k); }
    if (!r.ok) throw falla((await r.json().catch(() => ({}))).message || `Error ${r.status}`, r.status);
    return r.status === 204 ? null : r.json();
  }

  /* ---------- Los datos: una copia aquí, que se pone al día sola ---------- */
  let D = new Map(), deCopia = true, cambios = 0, escribiendo = 0, leyendo = null, reloj;
  const oyentes = new Set();
  const avisa = () => oyentes.forEach((o) => o());
  const copia = () => pon(COPIA, [...D]);
  async function trae() {
    const antes = cambios, filas = await rest('panel?select=path,data&order=path&limit=5000');
    if (antes !== cambios || escribiendo) return; // mientras venía se ha escrito algo aquí: esto ya es viejo, y al acabar se vuelve a pedir
    D = new Map(filas.map((f) => [f.path, f.data])); deCopia = false; copia(); avisa();
  }
  const alDia = () => (leyendo ||= trae().finally(() => { leyendo = null; }));
  const callado = () => { if (lee(SESION) && !document.hidden) alDia().catch((e) => console.warn('Sin poner al día', e)); };
  async function escribe(ruta, datos, mezcla) { // se ve al momento; si no llega a guardarse, vuelve a como estaba
    const antes = D.get(ruta);
    if (datos && mezcla && !antes) throw falla('No existe ' + ruta);
    cambios++; escribiendo++;
    datos ? D.set(ruta, mezcla ? {...antes, ...datos} : structuredClone(datos)) : D.delete(ruta); avisa();
    const mio = D.get(ruta);
    try { if (await rest('rpc/panel_put', {p: ruta, d: datos, m: !!mezcla}) === false && datos) throw falla('Ya no existe ' + ruta); copia(); }
    catch (e) { if (D.get(ruta) === mio) { antes ? D.set(ruta, antes) : D.delete(ruta); avisa(); } throw e; }
    finally { cambios++; if (!--escribiendo) setTimeout(callado, 400); }
  }
  const coleccion = (c, campo, max = Infinity) => ({
    orderBy: (f) => coleccion(c, f, max), limit: (n) => coleccion(c, campo, n), doc: (id = crypto.randomUUID().slice(0, 13)) => documento(`${c}/${id}`),
    onSnapshot(f) {
      let previo = null;
      const va = () => {
        let l = [...D].filter(([k]) => k.startsWith(c + '/')).map(([k, d]) => ({id: k.slice(c.length + 1), data: () => d}));
        if (campo) l.sort((a, b) => String(b.data()[campo] ?? '').localeCompare(String(a.data()[campo] ?? '')));
        l = l.slice(0, max);
        const ahora = new Map(l.map((d) => [d.id, JSON.stringify(d.data())])), ch = l.filter((d) => previo?.get(d.id) !== ahora.get(d.id)).map((d) => ({type: previo?.has(d.id) ? 'modified' : 'added', doc: d}));
        if (previo && !ch.length && previo.size === ahora.size && previo.copia === deCopia) return;
        previo = Object.assign(ahora, {copia: deCopia});
        f({docs: l, docChanges: () => ch, metadata: {fromCache: deCopia}});
      };
      oyentes.add(va); if (!deCopia || D.size) va(); return () => oyentes.delete(va);
    },
  });
  const documento = (ruta) => ({id: ruta.split('/')[1], set: (d) => escribe(ruta, d, false), update: (d) => escribe(ruta, d, true), delete: () => escribe(ruta, null),
    onSnapshot(f) { let previo; const va = () => { const t = JSON.stringify(D.get(ruta)) ?? ''; if (t !== previo) { previo = t; f({data: () => D.get(ruta)}); } }; oyentes.add(va); if (!deCopia || D.size) va(); return () => oyentes.delete(va); }});

  async function abre(alSalir) { // lo guardado aquí se ve enseguida; lo de verdad llega después
    fuera = alSalir; D = new Map(lee(COPIA) || []); deCopia = true;
    clearInterval(reloj); reloj = setInterval(callado, CADA);
    return {collection: (c) => coleccion(c), doc: documento, alDia};
  }
  for (const [o, e] of [[document, 'visibilitychange'], [window, 'focus'], [window, 'online']]) o.addEventListener(e, callado);
  return {entrar, volver, salir, abre, quien: () => lee(SESION), entreno: () => rest('rpc/workout_today', {}), ref: URL_.slice(8).split('.')[0]};
})();
