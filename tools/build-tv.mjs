// Builds the wall for the Samsung TV (2020, Tizen 5.5 = Chromium 69) into tv/:
//   npm run tv
// The TV's browser is too old for the wall as it is (optional chaining, import maps, flex gap, clamp()…), so:
// - JS: one bundle lowered to Chrome 69 by esbuild, after tools/tv/runtime.js (polyfills, gap, clamp)
// - CSS: clamp()/min()/max() become variables the runtime works out; gap becomes --tvgap-r/-c; inset is spelled out
// - tv/index.html is app.html with <base href="../">, so images, fonts and version.json resolve from the site root
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import * as esbuild from 'esbuild';
import postcss from 'postcss';

const OUT = 'tv';
// The wall is drawn for the iPad (1080×810). The TV is 1920×1080 seen from the sofa, so every size in px is made
// this much bigger: the same as drawing it on a 1280×720 screen and blowing that up to fill the 55".
// Sizes to choose from on the TV with ?t=130, 140 or 150 in the address (remembered); 140 unless chosen.
const SIZES = [130, 140, 150];
const DEFAULT_SIZE = 140;
let SCALE = 1;
const scalePx = (v) => v.replace(/(-?(?:\d+\.?\d*|\.\d+))px\b/g, (m, n) => `${Math.round(parseFloat(n) * SCALE * 100) / 100}px`);
const TMP = join('node_modules', '.tv-build');
mkdirSync(OUT, { recursive: true });
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

/* ---------- CSS math: clamp() / min() / max() → var(--tvN) ---------- */
// A small parser for the expressions the wall uses: numbers in px, vw, vh, vmin, vmax, rem; calc(); + - * /.
// Anything else (%, em, var(), env()) can't be known ahead, so that argument is left out of min/max/clamp.
const math = []; // [name, jsSource, unit]
const autoMargins = new Set(); // selectors of items with an auto margin: the TV's gap stand-in leaves them alone
const aspects = []; // [selector, ratio]: aspect-ratio (Chrome 88+), sized by the runtime instead
const seen = new Map();

function tokenize(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if ('(),*/'.includes(ch)) { out.push({ t: ch }); i++; continue; }
    if ((ch === '+' || ch === '-') && !/[\d.]/.test(s[i + 1] || '')) { out.push({ t: ch }); i++; continue; }
    const num = s.slice(i).match(/^[+-]?(\d+\.?\d*|\.\d+)([a-z%]*)/i);
    if (num) { out.push({ t: 'num', n: parseFloat(num[0]), u: num[2].toLowerCase() }); i += num[0].length; continue; }
    const fn = s.slice(i).match(/^([a-z-]+)\(/i);
    if (fn) {
      // find the matching bracket
      let depth = 0, j = i + fn[1].length;
      for (; j < s.length; j++) { if (s[j] === '(') depth++; else if (s[j] === ')' && --depth === 0) break; }
      const name = fn[1].toLowerCase();
      if (['clamp', 'min', 'max', 'calc'].includes(name)) out.push({ t: 'fn', name, body: s.slice(i + fn[1].length + 1, j) });
      else out.push({ t: 'opaque' });
      i = j + 1; continue;
    }
    out.push({ t: 'opaque' }); i++;
  }
  return out;
}

function splitArgs(body) {
  const args = [];
  let depth = 0, cur = '';
  for (const ch of body) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { args.push(cur); cur = ''; } else cur += ch;
  }
  args.push(cur);
  return args;
}

// returns { js, unitless } or null when it can't be known ahead
function compile(expr) {
  const toks = tokenize(expr);
  let p = 0;
  const peek = () => toks[p];
  function primary() {
    const t = toks[p++];
    if (!t) return null;
    if (t.t === 'num') {
      const u = t.u;
      if (u === '') return { js: String(t.n), unitless: true };
      if (u === 'px') return { js: `(${t.n}*V.k)`, unitless: false }; // sizes: scaled on the TV
      if (u === 'vw') return { js: `(${t.n}*V.w/100)`, unitless: false };
      if (u === 'vh') return { js: `(${t.n}*V.h/100)`, unitless: false };
      if (u === 'vmin') return { js: `(${t.n}*V.min/100)`, unitless: false };
      if (u === 'vmax') return { js: `(${t.n}*V.max/100)`, unitless: false };
      if (u === 'rem') return { js: `(${t.n}*V.rem)`, unitless: false };
      return null;
    }
    if (t.t === 'fn') {
      if (t.name === 'calc') return compile(t.body);
      const args = splitArgs(t.body).map(compile);
      const known = args.filter(Boolean);
      if (!known.length) return null;
      const unitless = known.every((a) => a.unitless);
      if (t.name === 'min') return { js: `Math.min(${known.map((a) => a.js).join(',')})`, unitless };
      if (t.name === 'max') return { js: `Math.max(${known.map((a) => a.js).join(',')})`, unitless };
      // clamp(lo, val, hi)
      const [lo, val, hi] = args;
      if (!val) return lo ?? null; // nothing to clamp: keep the lower bound
      let js = val.js;
      if (lo) js = `Math.max(${lo.js},${js})`;
      if (hi) js = `Math.min(${hi.js},${js})`;
      return { js, unitless };
    }
    if (t.t === '(') { const e = sum(); p++; return e; }
    return null;
  }
  function product() {
    let a = primary();
    while (peek() && (peek().t === '*' || peek().t === '/')) {
      const op = toks[p++].t;
      const b = primary();
      if (!a || !b) { a = null; continue; }
      a = { js: `(${a.js}${op}${b.js})`, unitless: a.unitless && b.unitless };
    }
    return a;
  }
  function sum() {
    let a = product();
    while (peek() && (peek().t === '+' || peek().t === '-')) {
      const op = toks[p++].t;
      const b = product();
      if (!a || !b) { a = null; continue; }
      a = { js: `(${a.js}${op}${b.js})`, unitless: a.unitless && b.unitless };
    }
    return a;
  }
  const e = sum();
  return p >= toks.length ? e : null;
}

/** Replace every clamp()/min()/max() in a value (not minmax()) with a variable the TV works out. */
function lowerMath(value) {
  let out = '', i = 0;
  const re = /(^|[^a-zA-Z0-9_-])(clamp|min|max)\(/g;
  let m;
  while ((m = re.exec(value)) !== null) {
    const start = m.index + m[1].length;
    let depth = 0, j = start + m[2].length;
    for (; j < value.length; j++) { if (value[j] === '(') depth++; else if (value[j] === ')' && --depth === 0) break; }
    const expr = value.slice(start, j + 1);
    const c = compile(expr);
    out += value.slice(i, start);
    if (c) {
      let name = seen.get(expr);
      if (!name) {
        name = `--tv${math.length}`;
        seen.set(expr, name);
        math.push([name, c.js, c.unitless ? '' : 'px']);
      }
      out += `var(${name})`;
    } else out += expr; // left as it is: the TV skips it
    i = j + 1;
    re.lastIndex = i;
  }
  return out + value.slice(i);
}

const gapsToVars = {
  postcssPlugin: 'tv-lower',
  Rule(rule) {
    if (/:(focus-visible|is|where|has)\(?/.test(rule.selector)) rule.remove();
  },
  Declaration(decl) {
    if (decl.__tv) return;
    decl.__tv = true; // postcss visits a changed declaration again: scale it once
    let value = decl.value;
    // clamp()/min()/max() first, unscaled (the runtime scales their px), then every other px
    if (/(^|[^a-zA-Z0-9_-])(clamp|min|max)\(/.test(value)) value = lowerMath(value);
    value = scalePx(value);
    const prop = decl.prop.toLowerCase();
    if (prop.startsWith('margin') && /\bauto\b/.test(value) && decl.parent?.type === 'rule') {
      for (const sel of postcss.list.comma(decl.parent.selector)) autoMargins.add(sel);
    }
    if (prop === 'gap' || prop === 'grid-gap') {
      const parts = postcss.list.space(value);
      const r = parts[0], c = parts[1] ?? parts[0];
      decl.cloneBefore({ prop: '--tvgap-r', value: r }).__tv = true;
      decl.cloneBefore({ prop: '--tvgap-c', value: c }).__tv = true;
      decl.remove();
      return;
    }
    if (prop === 'row-gap' || prop === 'grid-row-gap') { decl.cloneBefore({ prop: '--tvgap-r', value }).__tv = true; decl.remove(); return; }
    if (prop === 'column-gap' || prop === 'grid-column-gap') { decl.cloneBefore({ prop: '--tvgap-c', value }).__tv = true; decl.remove(); return; }
    // What Chrome 69 would skip anyway is taken out here, so a preview in a newer browser looks like the TV
    if (prop === 'backdrop-filter' || prop === '-webkit-backdrop-filter' || /color-mix\(/.test(value)) { decl.remove(); return; }
    if (prop === 'aspect-ratio') {
      const m = value.match(/^([\d.]+)\s*(?:\/\s*([\d.]+))?$/);
      if (m && decl.parent?.type === 'rule') aspects.push([decl.parent.selector, parseFloat(m[1]) / (m[2] ? parseFloat(m[2]) : 1)]);
      decl.remove();
      return;
    }
    // subgrid (Chrome 117+): only the sea table uses it, for its seven rows; equal rows keep legend and hours in line
    if (prop === 'grid-template-rows' && value === 'subgrid') { decl.value = 'repeat(7, minmax(0, 1fr))'; return; }
    if (prop === 'inset') {
      const v = postcss.list.space(value);
      const [t, r = t, b = t, l = r] = v;
      for (const [p2, val] of [['top', t], ['right', r], ['bottom', b], ['left', l]]) decl.cloneBefore({ prop: p2, value: val }).__tv = true;
      decl.remove();
      return;
    }
    if (value !== decl.value) decl.value = value;
  },
};

const cssIn = readFileSync('css/app.css', 'utf8');
for (const size of SIZES) {
  SCALE = size / 100;
  math.length = 0; seen.clear(); autoMargins.clear(); aspects.length = 0; // the same for every size but the px
  const cssOut = await postcss([gapsToVars]).process(cssIn, { from: 'css/app.css', to: `${OUT}/app-${size}.css` });
  // custom properties inherit: reset the gap ones on every element so only the element that declares a gap has one
  const css = `/* built by tools/build-tv.mjs from css/app.css, sizes ×${SCALE} — do not edit */\n*{--tvgap-r:initial;--tvgap-c:initial}\n${cssOut.css}`;
  writeFileSync(join(OUT, `app-${size}.css`), css);
}
rmSync(join(OUT, 'app.css'), { force: true });

/* ---------- JS ---------- */
writeFileSync(join(TMP, 'math.gen.js'), `export const MATH = [\n${math.map(([n, js, u]) => `  [${JSON.stringify(n)}, (V) => ${js}, ${JSON.stringify(u)}],`).join('\n')}\n];\n`
  + `export const AUTO_MARGINS = ${JSON.stringify([...autoMargins])};\n`
  + `export const ASPECTS = ${JSON.stringify(aspects)};\n`);
writeFileSync(join(TMP, 'runtime.js'), readFileSync('tools/tv/runtime.js', 'utf8'));
writeFileSync(join(TMP, 'entry.js'), `import './runtime.js';\nimport '../../js/app.js';\n`);
const result = await esbuild.build({
  entryPoints: [join(TMP, 'entry.js')],
  bundle: true,
  format: 'iife',
  target: ['chrome69'],
  outfile: join(OUT, 'app.js'),
  legalComments: 'none',
  banner: { js: '/* built by tools/build-tv.mjs from js/ — do not edit */' },
  logLevel: 'warning',
  plugins: [{
    name: 'tv-sizes',
    setup(b) {
      // font sizes Vistazo sets from code, scaled like the CSS
      const swaps = [['v5.js', 'for (let size = 30; size >= 24; size -= 2) {', 'for (let size = 30 * window.__tvScale; size >= 24 * window.__tvScale; size -= 2 * window.__tvScale) {']];
      b.onLoad({ filter: /[\\/]js[\\/]v5\.js$/ }, (args) => {
        let code = readFileSync(args.path, 'utf8');
        for (const [file, from, to] of swaps) {
          if (!args.path.endsWith(file)) continue;
          if (!code.includes(from)) console.warn(`tv: ${file} no longer has "${from}": check its size for the TV`);
          code = code.replace(from, to);
        }
        return { contents: code, loader: 'js' };
      });
    },
  }],
});
if (result.errors.length) process.exit(1);

/* ---------- HTML ---------- */
const html = readFileSync('app.html', 'utf8');
const version = (html.match(/<meta name="app-version" content="([^"]*)">/) || [])[1] || 'dev';
let tv = html
  .replace('<head>', '<head>\n  <base href="../">')
  .replace(/<!-- stamp -->[\s\S]*?<!-- \/stamp -->/, `<script>
  // size for the TV: ?t=${SIZES.join('|')} in the address, remembered on this TV (the wall's own reloads drop the address)
  (function () {
    var sizes = ${JSON.stringify(SIZES.map(String))}, t = '${DEFAULT_SIZE}', m = /[?&]t=(\\d+)/.exec(location.search);
    try { if (m && sizes.indexOf(m[1]) >= 0) localStorage.setItem('ipad-wall:tv-size', m[1]); t = localStorage.getItem('ipad-wall:tv-size') || t; } catch (e) {}
    if (sizes.indexOf(t) < 0) t = '${DEFAULT_SIZE}';
    window.__tvScale = t / 100;
    document.write('<link rel="stylesheet" href="tv/app-' + t + '.css?v=${version}">');
  })();
  </script>`)
  .replace(/<script type="module" src="js\/app\.js[^"]*"><\/script>/, `<script src="tv/app.js?v=${version}"></script>`)
  .replace(/<link rel="preload"[^>]*>\n?/, '');
if (tv.includes('type="module"') || tv.includes('importmap')) throw new Error('module script left in tv/index.html');
tv = tv.replace('<!doctype html>', '<!doctype html>\n<!-- built by tools/build-tv.mjs from app.html — do not edit -->');
writeFileSync(join(OUT, 'index.html'), tv);
rmSync(TMP, { recursive: true, force: true });
console.log(`tv/ built for Chrome 69 · version ${version} · sizes ${SIZES.join(', ')} (default ${DEFAULT_SIZE}) · ${math.length} CSS math values`);
