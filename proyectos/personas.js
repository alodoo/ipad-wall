/* Iconos, muñecos y bocadillos. Todo devuelve SVG en texto.
   Un muñeco tiene los pies en (0,0) y mide unas 50 unidades. Naranja = tú, robot = Claude, otro color = otra persona. */
const PERSONAS = (() => {
  const osc = (c, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const T = '#14213d', AHORA = '#ff7a2b';
  const FASES = {
    app: ['Idea', 'Diseño', 'Creación', 'Prueba', 'En uso'],
    proceso: ['Paso 1', 'Paso 2', 'Paso 3', 'Paso 4', 'Paso 5'], // los de verdad vienen con los datos (meta/panel)
  };

  /* ---------- Iconos de 24 x 24, a trazo ---------- */
  const ICONO = {
    email: 'M3 6h18v12H3zM3 7l9 7 9-7',
    movil: 'M7 2h10v20H7zM11 18.500h2',
    pesa: 'M2 9v6M5 6v12M19 6v12M22 9v6M5 12h14',
    balanza: 'M12 3v18M7 21h10M4 7h16M4 7l-3 7h6zM20 7l-3 7h6z',
    regla: 'M2 15L15 2l7 7L9 22zM6 11l2 2M9 8l3 3M12 5l2 2',
    compra: 'M2 3h3l3 12h11l2-9H6M9 20.500h.01M18 20.500h.01',
    web: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c4 4 4 16 0 20M12 2c-4 4-4 16 0 20',
    video: 'M2 6h13v12H2zM15 10l7-4v12l-7-4',
    presentar: 'M2 3h20M4 3v12h16V3M12 15v3M7 22l5-4 5 4M8 11l3-3 2 2 3-4',
    esperar: 'M6 2h12M6 22h12M7 2c0 6 10 7 10 0M7 22c0-7 10-7 10 0M12 7v8',
    construir: 'M14 3l7 7-3 3-7-7zM13 8L3 18l3 3L16 11',
    hablar: 'M3 4h18v12H11l-5 5v-5H3zM8 9h8M8 12h5',
    firmar: 'M3 21h18M5 16l1-4L16 2l4 4L10 16z',
    mapa: 'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15M16 6v15',
    estudiar: 'M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2zM12 6v15',
    borrar: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15',
    idea: 'M9 18h6M10 21.500h4M8.500 15c-6-4-3-12.500 3.500-12.500S21.500 11 15.500 15v3h-7z',
    gente: 'M8 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-8 12-8 12 0M16 11a3 3 0 1 0 0-6M17 14c3 0 5 2 5 6',
    bandera: 'M5 22V3M5 4c6-4 8 4 15 0v10c-7 4-9-4-15 0',
    casa: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',
    dia: 'M3 5h18v16H3zM3 10h18M8 2v5M16 2v5',
    hacer: 'M4 12.500l5.500 5.500L20 6.500',
  };
  // El icono sale del verbo de la tarea; task.icon lo fija a mano
  const REGLAS = [[/email|correo|escribir|mandar|responder|contestar|confirma/i, 'email'], [/decid|elegir|comparar|compensa/i, 'balanza'], [/firm|contrato|oferta/i, 'firmar'],
    [/entreno|pesas/i, 'pesa'], [/llegada|casa|tele|dormir|roborock|proyector|voz/i, 'casa'], [/medid|medir/i, 'regla'], [/compra/i, 'compra'], [/v[ií]deo|grabar/i, 'video'],
    [/anuncio|publicar|web|lanzar|linkedin|instagram/i, 'web'], [/preguntar|hablar|llamar|captar|reuni/i, 'hablar'], [/carta|mapa|ais|gps/i, 'mapa'], [/present|caso/i, 'presentar'],
    [/n[uú]meros|estudiar|preparar|repasar/i, 'estudiar'], [/borrar|quitar/i, 'borrar'], [/probar|comprobar|m[oó]vil/i, 'movil'], [/esper|retomar/i, 'esperar'],
    [/montar|construir|hacer|cambiar|guardar|a[ñn]adir|arreglar|plan|cuestionario|que /i, 'construir']];
  const iconoDe = (t) => (t ? (ICONO[t.icon] ? t.icon : (REGLAS.find(([r]) => r.test(t.title || '')) || [0, 'hacer'])[1]) : 'hacer');
  const icono = (k, x, y, s = 1, c = T) => `<path d="${ICONO[k] || ICONO.hacer}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ---------- Muñecos ---------- */
  const POSE = {email: 'sobre', movil: 'movil', pesa: 'pesa', balanza: 'pensar', regla: 'regla', compra: 'caja', web: 'portatil', video: 'camara', presentar: 'senalar', esperar: 'sentado',
    construir: 'martillo', hablar: 'hablar', firmar: 'portatil', mapa: 'mapa', estudiar: 'leer', borrar: 'caja', casa: 'mando', dia: 'quieto', hacer: 'martillo'};
  const r = (x, y, w, h, c, q = 2, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}" ${e}/>`;

  function muneco(quien, pose = 'quieto', color = '#3b6fd8') {
    const robot = quien === 'claude', c = robot ? '#f7f9fc' : quien === 'yo' ? AHORA : color, piel = robot ? '#9fb0c6' : quien === 'yo' ? '#f3c6a0' : '#d9a27c', os = osc(c, 0.18);
    const brazo = (pts, clase = '') => `<polyline class="${clase}" points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${os}" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="3" fill="${piel}"/>`;
    const L = [[-8, -27], [-12, -20], [-10, -13]], R = [[8, -27], [12, -20], [10, -13]];
    const sentado = pose === 'sentado' || pose === 'dormido';
    let detras = '', delante = '', bi = brazo(L), bd = brazo(R);
    if (pose === 'pesa') { bi = bd = ''; delante = `<g class="a-pesa">${brazo([[-8, -27], [-15, -33], [-13, -53]])}${brazo([[8, -27], [15, -33], [13, -53]])}${r(-30, -56, 60, 3, '#8fa0b5', 1.5)}${r(-31, -66, 5, 23, '#e5383b')}${r(26, -66, 5, 23, '#e5383b')}${r(-36, -62, 4, 15, '#f5b82e')}${r(32, -62, 4, 15, '#f5b82e')}</g>`; }
    if (pose === 'movil') { bd = brazo([[8, -27], [14, -21], [8, -22]]); delante = `<g class="a-toca">${r(3, -34, 10, 16, T, 2)}${r(4.5, -32, 7, 11, '#7cd0ff', 1)}</g>`; }
    if (pose === 'mando') { bd = brazo([[8, -27], [15, -26], [20, -30]]); delante = `<g class="a-toca">${r(18, -40, 6, 13, T, 2)}<circle cx="21" cy="-36" r="1.500" fill="#e5383b"/></g><path class="a-onda" d="M25 -42q5 -1 6 -6M26 -38q9 -1 11 -10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`; }
    if (pose === 'pensar') { bd = brazo([[8, -27], [14, -23], [5, -33]]); bi = brazo([[-8, -27], [-12, -20], [2, -21]]); }
    if (pose === 'martillo') { bd = `<g class="a-martillo">${brazo([[8, -27], [15, -30], [17, -38]])}${r(15.500, -56, 3, 20, '#a86f45', 1)}${r(10, -60, 14, 7, '#5a6880', 2)}</g>`; }
    if (pose === 'portatil') { bi = bd = ''; delante = brazo([[-8, -27], [-12, -20], [-4, -19]]) + brazo([[8, -27], [12, -20], [4, -19]]) + r(-16, -17, 32, 4, '#d39a5b', 1) + r(-14, -13, 3, 13, '#a86f45', 1) + r(11, -13, 3, 13, '#a86f45', 1) + r(-10, -29, 20, 13, '#5a6880', 2) + `<circle cx="0" cy="-22.500" r="1.800" fill="#fff"/>`; }
    if (pose === 'camara') { bi = brazo([[-8, -27], [-10, -32], [3, -32]]); bd = brazo([[8, -27], [14, -26], [12, -33]]); delante = r(1, -44, 18, 12, T, 3) + `<circle cx="20" cy="-38" r="4.500" fill="#5a6880"/><circle class="a-rec" cx="5" cy="-41" r="1.800" fill="#e5383b"/>`; }
    if (pose === 'senalar') { bd = `<g class="a-senala">${brazo([[8, -27], [16, -31], [23, -37]])}<path d="M23 -37l12 -8" stroke="#8a5a34" stroke-width="2" stroke-linecap="round"/></g>`; }
    if (pose === 'hablar') { bd = `<g class="a-saluda">${brazo([[8, -27], [16, -32], [17, -43]])}</g>`; }
    if (pose === 'sobre') { bi = bd = ''; delante = `<g class="a-toca">${brazo([[-8, -27], [-14, -21], [-8, -20]])}${brazo([[8, -27], [14, -21], [8, -20]])}${r(-11, -29, 22, 15, '#fff', 2, `stroke="${T}" stroke-width="1.400"`)}<path d="M-10 -27.500l10 7 10-7" fill="none" stroke="${T}" stroke-width="1.400"/></g>`; }
    if (pose === 'caja') { bi = bd = ''; delante = r(-11, -28, 22, 16, '#d39a5b') + r(-2, -28, 4, 16, '#f0d3a4', 0) + brazo([[-8, -27], [-15, -20], [-10, -15]]) + brazo([[8, -27], [15, -20], [10, -15]]); }
    if (pose === 'regla') { bi = brazo([[-8, -27], [-14, -28], [-18, -33]]); bd = brazo([[8, -27], [14, -28], [18, -33]]); delante = r(-22, -39, 44, 7, '#ffd54a', 1) + `<path d="M-16 -39v4M-8 -39v3M0 -39v4M8 -39v3M16 -39v4" stroke="${T}" stroke-width="1.200"/>`; }
    if (pose === 'leer' || pose === 'mapa') { bi = bd = ''; delante = `<path d="M0 -26c-4-3-9-3-14-2v14c5-1 10-1 14 2 4-3 9-3 14-2v-14c-5-1-10-1-14 2z" fill="${pose === 'mapa' ? '#9bd0f2' : '#fff'}" stroke="${T}" stroke-width="1.300"/><path class="a-pagina" d="M0 -26v14${pose === 'mapa' ? 'M-10 -18l5-4 6 5 8-5' : 'M-10 -23h6M-10 -19h6M4 -23h6M4 -19h6'}" stroke="${T}" stroke-width="1.200" fill="none"/>` + brazo([[-8, -27], [-15, -21], [-13, -17]]) + brazo([[8, -27], [15, -21], [13, -17]]); }
    if (pose === 'raqueta') { bd = `<g class="a-raqueta">${brazo([[8, -27], [15, -24], [19, -29]])}<path d="M19 -29l3 -7" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><ellipse cx="25" cy="-44" rx="7" ry="9" transform="rotate(18 25 -44)" fill="#ffffff66" stroke="${T}" stroke-width="2.200"/></g>`; }
    if (sentado) { bi = brazo([[-8, -23], [-11, -16], [-5, -13]]); bd = brazo([[8, -23], [11, -16], [5, -13]]); detras = r(-19, -12, 38, 4, '#c98a2b', 1) + r(-16, -9, 3, 9, '#8a5a34', 1) + r(13, -9, 3, 9, '#8a5a34', 1); }
    const baja = sentado ? 4 : 0;
    const piernas = robot ? r(-8, -8, 16, 6, '#5a6880', 3) + `<circle cx="-5" cy="-2.500" r="3" fill="${T}"/><circle cx="5" cy="-2.500" r="3" fill="${T}"/>`
      : sentado ? r(-8, -13, 6, 7, '#26344d') + r(2, -13, 6, 7, '#26344d') + r(-8, -8, 5, 8, '#26344d') + r(3, -8, 5, 8, '#26344d') : r(-7, -14, 6, 13, '#26344d') + r(1, -14, 6, 13, '#26344d') + r(-8, -3, 7, 3.500, T, 1.700) + r(1, -3, 7, 3.500, T, 1.700);
    const ojos = pose === 'dormido' ? `<path d="M-5 -39q2 2 4 0M1 -39q2 2 4 0" stroke="${robot ? '#7cf0ff' : T}" stroke-width="1.500" fill="none" stroke-linecap="round"/>` : `<g class="a-ojos">${[-3.4, 3.4].map((x) => `<circle cx="${x}" cy="-39" r="${robot ? 2 : 1.300}" fill="${robot ? '#7cf0ff' : T}"/>`).join('')}</g>`;
    const cabeza = robot ? `<path d="M0 -50v-7" stroke="#5a6880" stroke-width="2"/><circle class="a-rec" cx="0" cy="-58" r="2.800" fill="${AHORA}"/>${r(-12, -50, 24, 18, c, 7)}${r(-9, -45, 18, 11, T, 5)}${ojos}`
      : `<circle cx="0" cy="-39" r="9" fill="${piel}"/><path d="M-9.300 -39a9.300 9.300 0 0 1 18.600 0c-2-3-5-5-9.300-5s-7 2-9.300 5z" fill="${quien === 'yo' ? '#5b3a24' : '#2b2f3a'}"/>${ojos}<path d="M-2.500 -35.500q2.500 2 5 0" stroke="${T}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`;
    return `<ellipse cx="0" cy="0" rx="14" ry="5" fill="#0b182933"/>${detras}${piernas}<g class="a-respira" transform="translate(0 ${baja})">${bi}${r(-9, -31, 18, robot ? 24 : 20, c, 7)}${robot ? r(-4, -24, 8, 6, '#cfd9e4', 2) : ''}${pose === 'dormido' ? `<g transform="rotate(14 0 -31)">${cabeza}</g>` : cabeza}${bd}</g>${delante}`;
  }
  const zeta = `<g class="a-zeta" fill="#fff" font-weight="700"><text x="12" y="-50" font-size="13">z</text><text x="20" y="-60" font-size="17">z</text><text x="31" y="-72" font-size="22">z</text></g>`;

  // Bocadillo con icono y, si hay plazo, los días
  function bocadillo(k, texto = '', {fondo = '#ffffff', tinta = T, x = 0, y = -58} = {}) {
    const w = 34 + (texto ? [...texto].reduce((n, c) => n + (/[ il,]/.test(c) ? 5 : /[mñM]/.test(c) ? 12.5 : 9.7), 9) : 0);
    return `<g transform="translate(${x} ${y})"><g class="a-globo"><path d="M-6 -3L0 7L6 -3z" fill="${fondo}"/><rect x="${-w / 2}" y="-34" width="${w}" height="33" rx="13" fill="${fondo}"/>${icono(k, -w / 2 + 6, -28.5, 0.9, tinta)}${texto ? `<text x="${-w / 2 + 33}" y="-11.500" font-size="16" font-weight="600" fill="${tinta}">${esc(texto)}</text>` : ''}</g></g>`;
  }
  const puntos = (y = -58) => `<g transform="translate(0 ${y})"><g class="a-globo"><path d="M-6 -3L0 7L6 -3z" fill="#fff"/><rect x="-23" y="-28" width="46" height="27" rx="13" fill="#fff"/>${[-11, 0, 11].map((x, i) => `<circle class="a-punto p${i}" cx="${x}" cy="-14.500" r="3.600" fill="${T}"/>`).join('')}</g></g>`;

  return {muneco, bocadillo, puntos, zeta, POSE, osc, icono, iconoDe, ICONO, FASES, esc,
    cara: (q, c) => `<svg viewBox="-16 -61 32 32" aria-hidden="true">${muneco(q, 'quieto', c)}</svg>`};
})();
