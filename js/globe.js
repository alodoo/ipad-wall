// Night globe: WebGL Earth with the real day/night line, a dot on the place, drag to turn, turns back home.
import { sunPosition, shortestDelta, homeView, easeInOut } from './earth.js';

const RAD = Math.PI / 180;
const HALO = 1.22; // canvas half-width / globe radius: room for the atmosphere glow
const BACK_AFTER = 7000;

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

/**
 * createGlobe(canvas, { dayUrl, nightUrl }) → { ok, setPlace, setActive, hit, grab, dragBy, release, offset, ready, redraw }
 * ok is false when WebGL is missing; every method is then a harmless no-op.
 */
export function createGlobe(canvas, { dayUrl, nightUrl, brightness = 0.85 } = {}) {
  const api = {
    ok: false, setPlace() {}, setActive() {}, hit: () => false, grab() {}, dragBy() {}, release() {},
    offset: () => 0, ready: () => false, redraw() {},
  };
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch { /* none */ }
  if (!gl) return api;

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
    return api;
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

  let place = { lat: 39.47, lon: -0.376 };
  let offset = 0; // degrees turned away from home by the finger
  let loaded = 0, active = false, drawn = false, queued = false, tick = 0, backTimer = 0, anim = 0;

  const texture = (unitIndex, url) => {
    const t = gl.createTexture();
    const img = new Image();
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unitIndex);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      loaded += 1;
      request();
    };
    img.onerror = () => console.error('Globe texture failed', url);
    img.src = url;
  };
  texture(0, dayUrl);
  texture(1, nightUrl);

  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function draw() {
    if (loaded < 2 || !active) return;
    const css = canvas.clientWidth;
    if (!css) return;
    const ratio = dpr();
    const px = Math.round(css * ratio);
    if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
    gl.viewport(0, 0, px, px);
    const R = px / 2 / HALO;
    const home = homeView(place);
    const lat0 = home.lat, lon0 = home.lon + offset;
    const C = unit(lat0, lon0);
    const E = [-Math.sin(lon0 * RAD), Math.cos(lon0 * RAD), 0];
    const N = [-Math.sin(lat0 * RAD) * Math.cos(lon0 * RAD), -Math.sin(lat0 * RAD) * Math.sin(lon0 * RAD), Math.cos(lat0 * RAD)];
    const s = sunPosition(new Date());
    const P = unit(place.lat, place.lon);
    gl.uniform3fv(U.uSun, unit(s.lat, s.lon));
    gl.uniform3fv(U.uC, C);
    gl.uniform3fv(U.uE, E);
    gl.uniform3fv(U.uN, N);
    gl.uniform2f(U.uRes, px, px);
    gl.uniform1f(U.uR, R);
    gl.uniform1f(U.uDpr, ratio);
    gl.uniform2f(U.uMark, px / 2 + R * dot(P, E), px / 2 + R * dot(P, N));
    gl.uniform1f(U.uMarkOn, dot(P, C) > 0.05 ? 1 : 0);
    gl.uniform1f(U.uBright, brightness);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!drawn) { drawn = true; canvas.classList.add('ready'); }
  }

  function request() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }

  function stopReturn() {
    clearTimeout(backTimer);
    cancelAnimationFrame(anim);
    anim = 0;
  }

  function goHome() {
    const from = shortestDelta(0, offset);
    if (Math.abs(from) < 0.01) { offset = 0; request(); return; }
    const duration = Math.min(2600, 900 + Math.abs(from) * 9);
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / duration);
      offset = from * (1 - easeInOut(k));
      draw();
      anim = k < 1 ? requestAnimationFrame(step) : 0;
    };
    anim = requestAnimationFrame(step);
  }

  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());

  return Object.assign(api, {
    ok: true,
    setPlace(p) { place = { lat: p.lat, lon: p.lon }; request(); },
    setActive(on) {
      active = on;
      clearInterval(tick);
      if (on) { request(); tick = setInterval(request, 60000); } // the day/night line moves slowly
    },
    hit(x, y) {
      const r = canvas.getBoundingClientRect();
      const R = r.width / 2 / HALO;
      return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) <= R * 1.05;
    },
    grab() { stopReturn(); },
    dragBy(dx) {
      const R = canvas.clientWidth / 2 / HALO || 1;
      offset = shortestDelta(0, offset - (dx / R) / RAD);
      request();
    },
    release() { stopReturn(); backTimer = setTimeout(goHome, BACK_AFTER); },
    offset: () => offset,
    ready: () => drawn,
    redraw: request,
  });
}
