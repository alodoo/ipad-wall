// Night globe with the real day/night line and a dot on the place. Two looks: "lines" (coastlines and a light grid
// in soft white, drawn on a 2D canvas) and "satellite" (WebGL Earth from two photos). It turns like a ball under the
// finger, in any direction, keeps spinning when flicked, and goes back home a while after it stops.
import { COAST, COAST_Q } from './world-lines.js';
import {
  sunPosition, shortestDelta, homeView, easeInOut, basisAt, dragBasis, basisCentre, basisToQuat, quatToBasis, slerp,
  basisAngle, flingVelocity, twistBasis, basisRoll,
} from './earth.js';

const RAD = Math.PI / 180;
const HALO = 1.22; // canvas half-width / globe radius: room for the atmosphere glow
const BACK_AFTER = 7000;
const SPIN_TAU = 1100; // ms for a flick to lose about two thirds of its speed
const SPIN_MIN = 0.15; // px/ms: slower than this when let go, it just stays
const SPIN_STOP = 0.012; // px/ms: a spin this slow has stopped
const TWIST_MIN = 0.0006; // rad/ms (~35°/s): a slower twist when let go just stays
const TWIST_MAX = 0.012; // rad/ms
const TWIST_STOP = 0.00005;

const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform vec3 uSun;
uniform vec3 uC;
uniform vec3 uE;
uniform vec3 uN;
uniform vec2 uRes;
uniform vec2 uMark;
uniform float uR;
uniform float uDpr;
uniform float uMarkOn;
uniform float uBright;
const float PI = 3.14159265;
void main() {
  vec2 p = (gl_FragCoord.xy - uRes * 0.5) / uR;
  float r = length(p);
  vec3 col = vec3(0.0);
  float a = 0.0;
  if (r < 1.0) {
    float z = sqrt(1.0 - r * r);
    vec3 w = p.x * uE + p.y * uN + z * uC;
    float lat = asin(clamp(w.z, -1.0, 1.0));
    float lon = atan(w.y, w.x);
    vec2 uv = vec2((lon + PI) / (2.0 * PI), (PI * 0.5 - lat) / PI);
    vec3 d = texture2D(uDay, uv).rgb;
    float n = dot(texture2D(uNight, uv).rgb, vec3(0.3333));
    float cz = dot(w, uSun);
    float lit = smoothstep(-0.1, 0.06, cz);
    vec3 day = d * (0.5 + 0.85 * pow(max(cz, 0.0), 0.55)) * vec3(1.08, 1.08, 1.1);
    vec3 night = vec3(0.04, 0.063, 0.133) + d * vec3(0.07, 0.08, 0.1) + vec3(1.0, 0.8, 0.51) * pow(n, 1.4) * 1.5;
    col = mix(night, day, lit) * (0.6 + 0.4 * pow(z, 0.4));
    col += vec3(1.0, 0.51, 0.235) * exp(-pow((cz - 0.01) / 0.05, 2.0)) * 0.17;
    col += vec3(0.59, 0.75, 1.0) * pow(1.0 - z, 3.0) * 0.55 * lit;
    float dist = length(gl_FragCoord.xy - uMark);
    float m = uMarkOn * max(1.0 - smoothstep(2.6 * uDpr, 3.4 * uDpr, dist), 0.28 * (1.0 - smoothstep(6.0 * uDpr, 7.5 * uDpr, dist)));
    col = mix(col, vec3(1.0), m);
    a = clamp((1.0 - r) * uR, 0.0, 1.0);
  }
  float g = 1.0 - smoothstep(1.0, ${HALO.toFixed(2)}, r);
  float halo = g * g * 0.4 * smoothstep(0.9, 1.0, r);
  vec3 rgb = (min(col, 1.0) * a + vec3(0.55, 0.75, 1.0) * halo * (1.0 - a)) * uBright;
  gl_FragColor = vec4(rgb, a + halo * (1.0 - a));
}`;

function unit(latDeg, lonDeg) {
  const la = latDeg * RAD, lo = lonDeg * RAD;
  return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
}
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const sub = (a, b, k = 1) => [a[0] - b[0] * k, a[1] - b[1] * k, a[2] - b[2] * k];

/** Lines as packed unit vectors, each with a cap (its centre and a limit) to skip the ones behind the globe. */
function polylines(list) {
  return list.map((pts) => {
    const xyz = new Float32Array(pts.length * 3);
    let m = [0, 0, 0];
    pts.forEach(([lon, lat], i) => { const u = unit(lat, lon); xyz.set(u, i * 3); m = [m[0] + u[0], m[1] + u[1], m[2] + u[2]]; });
    m = norm(m);
    let minDot = 1;
    for (let i = 0; i < xyz.length; i += 3) minDot = Math.min(minDot, m[0] * xyz[i] + m[1] * xyz[i + 1] + m[2] * xyz[i + 2]);
    // all points lie within angle θ of m (cos θ = minDot): the line is wholly behind the globe when the view's centre
    // is more than 90° + θ away from m, i.e. dot(m, C) < -sin θ; a line spread over more than a hemisphere never is
    return { xyz, m, limit: minDot > 0 ? -Math.sqrt(1 - minDot * minDot) : -2 };
  });
}

let WORLD = null; // decoded once, on first use
function world() {
  if (WORLD) return WORLD;
  const coast = [];
  for (let i = 0; i < COAST.length;) {
    const n = COAST[i++];
    let x = 0, y = 0;
    const ring = [];
    for (let k = 0; k < n; k++) { x += COAST[i++]; y += COAST[i++]; ring.push([x / COAST_Q, y / COAST_Q]); }
    coast.push(ring);
  }
  const grid = [];
  for (let lon = -180; lon < 180; lon += 30) { const m = []; for (let lat = -90; lat <= 90; lat += 2) m.push([lon, lat]); grid.push(m); }
  for (let lat = -60; lat <= 60; lat += 30) { const pl = []; for (let lon = -180; lon <= 180; lon += 2) pl.push([lon, lat]); grid.push(pl); }
  WORLD = { coast: polylines(coast), grid: polylines(grid) };
  return WORLD;
}

/** The "lines" look: coastlines and a 30° grid, the lit side brighter, in soft white. Always available (2D canvas). */
function linesRenderer(canvas) {
  const g = canvas.getContext('2d');
  if (!g) return null;
  const LOOK = {
    dayFill: 'rgba(255,255,255,0.05)', rim: 'rgba(255,255,255,0.32)', home: '#e8e6e2',
    grid: ['rgba(255,255,255,0.16)', 'rgba(255,255,255,0.08)', 0.7],
    coast: ['rgba(255,255,255,0.78)', 'rgba(255,255,255,0.28)', 1.15, 0.9],
  };

  // stroke the lines that face us, split into a lit path and a dark path; cut cleanly at the edge of the globe
  function split(lines, { E, N, C }, S, cx, cy, R) {
    const day = new Path2D(), night = new Path2D();
    for (const { xyz, m, limit } of lines) {
      if (dot(m, C) < limit) continue; // all of it behind the globe
      let px = 0, py = 0, pz = 0, ps = 0, cur = null;
      for (let i = 0; i < xyz.length; i += 3) {
        const a = xyz[i], b = xyz[i + 1], c = xyz[i + 2];
        const x = cx + R * (a * E[0] + b * E[1] + c * E[2]);
        const y = cy - R * (a * N[0] + b * N[1] + c * N[2]);
        const z = a * C[0] + b * C[1] + c * C[2];
        const s = a * S[0] + b * S[1] + c * S[2];
        if (i && (z > 0 || pz > 0)) {
          let x0 = px, y0 = py, x1 = x, y1 = y;
          if (pz <= 0) { const k = pz / (pz - z); x0 = px + (x - px) * k; y0 = py + (y - py) * k; cur = null; }
          if (z <= 0) { const k = pz / (pz - z); x1 = px + (x - px) * k; y1 = py + (y - py) * k; }
          const target = s + ps > 0 ? day : night;
          if (target !== cur) { target.moveTo(x0, y0); cur = target; }
          target.lineTo(x1, y1);
          if (z <= 0) cur = null;
        } else cur = null;
        px = x; py = y; pz = z; ps = s;
      }
    }
    return { day, night };
  }

  // the lit part of the disc: the visible half of the day/night circle, closed along the edge on the sun's side
  function dayShape({ E, N, C }, S, cx, cy, R) {
    const sc = dot(S, C);
    const path = new Path2D();
    if (sc > 0.9999) { path.arc(cx, cy, R, 0, 2 * Math.PI); return path; }
    if (sc < -0.9999) return path;
    const K = norm(cross(C, S)); // where the day/night circle meets the edge
    const M = norm(sub(C, S, sc)); // its point nearest to us
    const L = norm(sub(S, C, sc)); // the edge point towards the sun
    const P = (v) => [cx + R * dot(v, E), cy - R * dot(v, N)];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (Math.PI * i) / steps;
      const v = [K[0] * Math.cos(a) + M[0] * Math.sin(a), K[1] * Math.cos(a) + M[1] * Math.sin(a), K[2] * Math.cos(a) + M[2] * Math.sin(a)];
      const [x, y] = P(v);
      if (i) path.lineTo(x, y); else path.moveTo(x, y);
    }
    for (let i = 1; i <= steps; i++) {
      const a = (Math.PI * i) / steps;
      const v = [-K[0] * Math.cos(a) + L[0] * Math.sin(a), -K[1] * Math.cos(a) + L[1] * Math.sin(a), -K[2] * Math.cos(a) + L[2] * Math.sin(a)];
      const [x, y] = P(v);
      path.lineTo(x, y);
    }
    path.closePath();
    return path;
  }

  return {
    ready: () => true,
    draw({ px, R, ratio, basis, sun, home }) {
      const { coast, grid } = world();
      const cx = px / 2, cy = px / 2;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, px, px);
      g.lineJoin = 'round';
      g.lineCap = 'round';
      const disc = new Path2D(); disc.arc(cx, cy, R, 0, 2 * Math.PI);
      g.fillStyle = '#000'; g.fill(disc);
      g.save();
      g.clip(disc);
      g.fillStyle = LOOK.dayFill; g.fill(dayShape(basis, sun, cx, cy, R));
      const gl = split(grid, basis, sun, cx, cy, R);
      g.lineWidth = LOOK.grid[2] * ratio;
      g.strokeStyle = LOOK.grid[1]; g.stroke(gl.night);
      g.strokeStyle = LOOK.grid[0]; g.stroke(gl.day);
      const cl = split(coast, basis, sun, cx, cy, R);
      g.lineWidth = LOOK.coast[3] * ratio; g.strokeStyle = LOOK.coast[1]; g.stroke(cl.night);
      g.lineWidth = LOOK.coast[2] * ratio; g.strokeStyle = LOOK.coast[0]; g.stroke(cl.day);
      g.restore();
      g.lineWidth = ratio; g.strokeStyle = LOOK.rim; g.stroke(disc);
      if (dot(home, basis.C) > 0.05) {
        const hx = cx + R * dot(home, basis.E), hy = cy - R * dot(home, basis.N);
        g.beginPath(); g.arc(hx, hy, 9 * ratio, 0, 2 * Math.PI);
        g.lineWidth = ratio; g.strokeStyle = 'rgba(232,230,226,0.55)'; g.stroke();
        g.beginPath(); g.arc(hx, hy, 3 * ratio, 0, 2 * Math.PI);
        g.fillStyle = LOOK.home; g.fill();
      }
    },
  };
}

/** The "satellite" look: WebGL Earth from the day and night photos; null when WebGL is missing. */
function satelliteRenderer(canvas, { dayUrl, nightUrl, brightness, onLoad }) {
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch { /* none */ }
  if (!gl) return null;
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch (e) {
    console.error('Globe shader', e);
    return null;
  }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  for (const n of ['uDay', 'uNight', 'uSun', 'uC', 'uE', 'uN', 'uRes', 'uMark', 'uR', 'uDpr', 'uMarkOn', 'uBright']) U[n] = gl.getUniformLocation(prog, n);
  gl.uniform1i(U.uDay, 0);
  gl.uniform1i(U.uNight, 1);
  gl.clearColor(0, 0, 0, 0);
  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());

  let loaded = 0;
  const texture = (unitIndex, url) => {
    const tx = gl.createTexture();
    const img = new Image();
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unitIndex);
      gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      loaded += 1;
      onLoad();
    };
    img.onerror = () => console.error('Globe texture failed', url);
    img.src = url;
  };
  texture(0, dayUrl);
  texture(1, nightUrl);

  return {
    ready: () => loaded >= 2,
    draw({ px, R, ratio, basis: { E, N, C }, sun, home }) {
      gl.viewport(0, 0, px, px);
      gl.uniform3fv(U.uSun, sun);
      gl.uniform3fv(U.uC, C);
      gl.uniform3fv(U.uE, E);
      gl.uniform3fv(U.uN, N);
      gl.uniform2f(U.uRes, px, px);
      gl.uniform1f(U.uR, R);
      gl.uniform1f(U.uDpr, ratio);
      gl.uniform2f(U.uMark, px / 2 + R * dot(home, E), px / 2 + R * dot(home, N));
      gl.uniform1f(U.uMarkOn, dot(home, C) > 0.05 ? 1 : 0);
      gl.uniform1f(U.uBright, brightness);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

/**
 * createGlobe(canvas, { style, dayUrl, nightUrl }) → { ok, setStyle, setPlace, setActive, hit, grab, dragBy, release, offset, ready, redraw }
 * style: 'lines' (default) or 'satellite'; satellite falls back to lines without WebGL. ok is false only when the
 * canvas can draw nothing at all; every method is then a harmless no-op.
 */
export function createGlobe(canvas, { dayUrl, nightUrl, brightness = 0.85, style = 'lines' } = {}) {
  const api = {
    ok: false, setStyle() {}, setPlace() {}, setActive() {}, hit: () => false, grab() {}, dragBy() {}, release() {},
    tilt: () => 0, away: () => 0, roll: () => 0, spinning: () => false, twistBy() {},
    offset: () => 0, ready: () => false, redraw() {}, style: () => null,
  };
  let renderer = null, look = null;
  const makeRenderer = (want) => {
    const r = want === 'satellite' ? satelliteRenderer(canvas, { dayUrl, nightUrl, brightness, onLoad: () => request() }) : null;
    if (r) { look = 'satellite'; return r; }
    // a canvas that already has a WebGL context cannot give a 2D one: use a fresh one
    if (want === 'satellite') swapCanvas();
    look = 'lines';
    return linesRenderer(canvas);
  };
  function swapCanvas() {
    const fresh = canvas.cloneNode(false);
    fresh.classList.remove('ready');
    canvas.replaceWith(fresh);
    canvas = fresh;
  }
  renderer = makeRenderer(style);
  if (!renderer) return api;

  let place = { lat: 39.47, lon: -0.376 };
  let view = null; // basis {E, N, C} once the finger has turned it; null = at home
  let samples = []; // recent finger moves, for the flick speed
  let twists = []; // recent two-finger turns, for the twist speed
  let spin = 0, quality = 1, settleTimer = 0, frames = [], lastFling = null;
  let active = false, drawn = false, queued = false, tick = 0, backTimer = 0, anim = 0;
  const homeBasis = () => { const h = homeView(place); return basisAt(h.lat, h.lon); };
  const radius = () => canvas.clientWidth / 2 / HALO || 1;
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function draw() {
    if (!active || !renderer.ready()) return;
    const css = canvas.clientWidth;
    if (!css) return;
    const ratio = dpr() * quality;
    const px = Math.round(css * ratio);
    if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
    const s = sunPosition(new Date());
    renderer.draw({ px, R: px / 2 / HALO, ratio, basis: view ?? homeBasis(), sun: unit(s.lat, s.lon), home: unit(place.lat, place.lon) });
    if (!drawn) { drawn = true; canvas.classList.add('ready'); }
  }

  function request() {
    if (queued) return;
    queued = true;
    requestAnimationFrame((t) => { queued = false; moving(t); draw(); });
  }

  // While it moves, watch the frame rate: if this iPad can't keep up, draw a little less sharp until it rests.
  function moving(t) {
    clearTimeout(settleTimer);
    if (frames.length && t - frames[frames.length - 1] > 100) frames = []; // a pause, not a slow frame
    frames.push(t);
    if (frames.length > 10) frames.shift();
    if (quality === 1 && frames.length === 10 && (frames[9] - frames[0]) / 9 > 24) quality = 0.7;
    settleTimer = setTimeout(() => { frames = []; if (quality !== 1) { quality = 1; draw(); } }, 350);
  }

  function stopReturn() {
    clearTimeout(backTimer);
    cancelAnimationFrame(anim);
    anim = 0;
  }

  function stopSpin() {
    cancelAnimationFrame(spin);
    spin = 0;
  }

  function goHomeLater() {
    stopReturn();
    backTimer = setTimeout(goHome, BACK_AFTER);
  }

  // A flick (or a twist) keeps the globe turning, slowing down like a ball on a smooth axle.
  function startSpin(vx, vy, w = 0) {
    let last = performance.now();
    const step = (t) => {
      const dt = Math.min(40, Math.max(0, t - last));
      last = t;
      view = twistBasis(dragBasis(view ?? homeBasis(), vx * dt, vy * dt, radius()), w * dt);
      const k = Math.exp(-dt / SPIN_TAU);
      vx *= k; vy *= k; w *= k;
      moving(t);
      draw();
      if (Math.hypot(vx, vy) < SPIN_STOP && Math.abs(w) < TWIST_STOP) { spin = 0; goHomeLater(); return; }
      spin = requestAnimationFrame(step);
    };
    spin = requestAnimationFrame(step);
  }

  function goHome() {
    if (!view) return;
    const target = homeBasis();
    const angle = basisAngle(view, target);
    if (angle < 0.05) { view = null; request(); return; }
    const from = basisToQuat(view), to = basisToQuat(target);
    const duration = Math.min(2600, 900 + angle * 9);
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / duration);
      view = k < 1 ? quatToBasis(slerp(from, to, easeInOut(k))) : null;
      draw();
      anim = k < 1 ? requestAnimationFrame(step) : 0;
    };
    anim = requestAnimationFrame(step);
  }

  return Object.assign(api, {
    ok: true,
    /** Switch between 'lines' and 'satellite'; the view and the spin carry on. */
    setStyle(want) {
      if (want === look || (want !== 'satellite' && look === 'lines')) return;
      swapCanvas(); // a canvas keeps the kind of drawing it started with
      drawn = false;
      renderer = makeRenderer(want);
      request();
    },
    style: () => look,
    setPlace(p) { place = { lat: p.lat, lon: p.lon }; view = null; request(); },
    setActive(on) {
      active = on;
      clearInterval(tick);
      if (!on) { stopSpin(); stopReturn(); view = null; }
      if (on) { request(); tick = setInterval(request, 60000); } // the day/night line moves slowly
    },
    hit(x, y) {
      const r = canvas.getBoundingClientRect();
      const R = r.width / 2 / HALO;
      return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) <= R * 1.05;
    },
    /** Finger down on the globe: a spinning globe stops under it. */
    grab() { stopReturn(); stopSpin(); samples = []; twists = []; },
    /** The finger moved dx, dy CSS pixels: the spot under it follows. */
    dragBy(dx, dy = 0, at = performance.now()) {
      view = dragBasis(view ?? homeBasis(), dx, dy, radius());
      samples.push({ t: at, dx, dy }); // when the finger moved, not when we got round to it
      if (samples.length > 16) samples.shift();
      request();
    },
    /** Two fingers turned by `angle` radians, clockwise on screen. */
    twistBy(angle, at = performance.now()) {
      view = twistBasis(view ?? homeBasis(), angle);
      twists.push({ t: at, dx: angle, dy: 0 });
      if (twists.length > 16) twists.shift();
      request();
    },
    /** Fingers up: a flick or a twist keeps it turning; otherwise it stays, and goes home a while later. */
    release(at = performance.now()) {
      let { vx, vy } = flingVelocity(samples, at);
      let w = flingVelocity(twists, at, 90, TWIST_MAX).vx;
      lastFling = { vx, vy, w, n: samples.length, age: samples.length ? at - samples[samples.length - 1].t : null };
      samples = []; twists = [];
      if (Math.hypot(vx, vy) < SPIN_MIN) { vx = 0; vy = 0; }
      if (Math.abs(w) < TWIST_MIN) w = 0;
      if (vx || vy || w) startSpin(vx, vy, w);
      else goHomeLater();
    },
    /** Degrees east (+) or west (-) of home the centre of the view is; tilt: degrees north or south. */
    offset: () => (view ? shortestDelta(homeView(place).lon, basisCentre(view).lon) : 0),
    tilt: () => (view ? basisCentre(view).lat - homeView(place).lat : 0),
    away: () => (view ? basisAngle(view, homeBasis()) : 0),
    roll: () => (view ? basisRoll(view) : 0),
    spinning: () => spin !== 0,
    fling: () => lastFling,
    ready: () => drawn,
    redraw: request,
  });
}
