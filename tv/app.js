/* built by tools/build-tv.mjs from js/ — do not edit */
(() => {
  // node_modules/.tv-build/math.gen.js
  var MATH = [
    ["--tv0", (V) => Math.min(56 * V.k, Math.max(28 * V.k, 5.2 * V.min / 100)), "px"],
    ["--tv1", (V) => Math.min(40 * V.k, Math.max(24 * V.k, 4.4 * V.h / 100)), "px"],
    ["--tv2", (V) => Math.min(30 * V.k, Math.max(18 * V.k, 3.4 * V.h / 100)), "px"],
    ["--tv3", (V) => Math.min(420 * V.k, Math.max(330 * V.k, 37 * V.w / 100)), "px"],
    ["--tv4", (V) => Math.min(20 * V.k, Math.max(10 * V.k, 1.9 * V.h / 100)), "px"],
    ["--tv5", (V) => Math.min(14 * V.k, Math.max(8 * V.k, 1.5 * V.h / 100)), "px"],
    ["--tv6", (V) => Math.min(26 * V.k, Math.max(20 * V.k, 3 * V.h / 100)), "px"],
    ["--tv7", (V) => Math.min(27 * V.h / 100, 20.5 * V.w / 100), "px"],
    ["--tv8", (V) => Math.min(3.2 * V.h / 100, 2.6 * V.w / 100), "px"],
    ["--tv9", (V) => Math.min(10.5 * V.h / 100, 9 * V.w / 100), "px"],
    ["--tv10", (V) => Math.min(34 * V.k, Math.max(24 * V.k, 4 * V.h / 100)), "px"],
    ["--tv11", (V) => Math.min(28 * V.k, Math.max(21 * V.k, 3.3 * V.h / 100)), "px"],
    ["--tv12", (V) => Math.min(21 * V.k, Math.max(17 * V.k, 2.5 * V.h / 100)), "px"],
    ["--tv13", (V) => Math.min(22 * V.k, Math.max(18 * V.k, 2.7 * V.h / 100)), "px"],
    ["--tv14", (V) => Math.min(19 * V.k, Math.max(16 * V.k, 2.3 * V.h / 100)), "px"],
    ["--tv15", (V) => Math.min(20 * V.k, Math.max(17 * V.k, 2.5 * V.h / 100)), "px"],
    ["--tv16", (V) => Math.min(32 * V.k, Math.max(26 * V.k, 4 * V.h / 100)), "px"],
    ["--tv17", (V) => Math.min(18 * V.k, Math.max(15 * V.k, 2.2 * V.h / 100)), "px"],
    ["--tv18", (V) => Math.min(24 * V.k, Math.max(19 * V.k, 2.9 * V.h / 100)), "px"],
    ["--tv19", (V) => Math.min(44 * V.k, Math.max(20 * V.k, 4 * V.w / 100)), "px"],
    ["--tv20", (V) => Math.min(19 * V.k, Math.max(16 * V.k, 2.4 * V.h / 100)), "px"],
    ["--tv21", (V) => Math.min(58 * V.k, Math.max(44 * V.k, 7.2 * V.h / 100)), "px"],
    ["--tv22", (V) => Math.min(50 * V.k, Math.max(36 * V.k, 6 * V.h / 100)), "px"],
    ["--tv23", (V) => Math.min(33 * V.k, Math.max(24 * V.k, 4 * V.h / 100)), "px"],
    ["--tv24", (V) => Math.min(74 * V.h / 100, 50 * V.w / 100), "px"],
    ["--tv25", (V) => Math.min(28 * V.k, Math.max(16 * V.k, 3 * V.h / 100)), "px"],
    ["--tv26", (V) => Math.min(38 * V.k, Math.max(18 * V.k, 3.6 * V.h / 100)), "px"],
    ["--tv27", (V) => Math.min(84 * V.w / 100, 52 * V.h / 100), "px"],
    ["--tv28", (V) => Math.min(480 * V.k), "px"],
    ["--tv29", (V) => Math.min(16.5 * V.h / 100, 13.5 * V.w / 100), "px"],
    ["--tv30", (V) => Math.min(440 * V.k, Math.max(330 * V.k, 38 * V.w / 100)), "px"],
    ["--tv31", (V) => Math.min(20 * V.k, Math.max(17 * V.k, 2.4 * V.h / 100)), "px"],
    ["--tv32", (V) => Math.min(18 * V.k, Math.max(15 * V.k, 2.1 * V.h / 100)), "px"],
    ["--tv33", (V) => Math.min(34 * V.k, Math.max(26 * V.k, 4.2 * V.h / 100)), "px"],
    ["--tv34", (V) => Math.min(21 * V.k, Math.max(18 * V.k, 2.6 * V.h / 100)), "px"],
    ["--tv35", (V) => Math.min(22 * V.k, Math.max(18 * V.k, 2.6 * V.h / 100)), "px"],
    ["--tv36", (V) => Math.min(18 * V.k, Math.max(17 * V.k, 2.4 * V.h / 100)), "px"],
    ["--tv37", (V) => Math.min(21 * V.k, Math.max(19 * V.k, 2.8 * V.h / 100)), "px"],
    ["--tv38", (V) => Math.min(12 * V.k, Math.max(8 * V.k, 1.4 * V.h / 100)), "px"],
    ["--tv39", (V) => Math.min(16 * V.k, Math.max(14 * V.k, 1.9 * V.h / 100)), "px"]
  ];
  var AUTO_MARGINS = [".settings", ".v5-form-foot"];
  var ASPECTS = [[".v5-mu-art", 1]];

  // node_modules/.tv-build/runtime.js
  if (typeof window.structuredClone !== "function") {
    window.structuredClone = (v) => v === void 0 ? void 0 : JSON.parse(JSON.stringify(v));
  }
  if (typeof Promise.allSettled !== "function") {
    Promise.allSettled = (list) => Promise.all(Array.from(list, (p) => Promise.resolve(p).then(
      (value) => ({ status: "fulfilled", value }),
      (reason) => ({ status: "rejected", reason })
    )));
  }
  if (typeof String.prototype.matchAll !== "function") {
    String.prototype.matchAll = function* matchAll(re) {
      const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
      const r2 = new RegExp(re.source, flags);
      let m;
      while ((m = r2.exec(this)) !== null) {
        yield m;
        if (m[0] === "") r2.lastIndex++;
      }
    };
  }
  if (typeof window.globalThis === "undefined") window.globalThis = window;
  if (typeof window.queueMicrotask !== "function") window.queueMicrotask = (f) => Promise.resolve().then(f);
  try {
    localStorage.setItem("ipad-wall:prueba", "v5");
  } catch (e) {
  }
  function viewport() {
    const w = window.innerWidth, h = window.innerHeight;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const k = window.__tvScale || 1;
    return { w, h, min: Math.min(w, h), max: Math.max(w, h), rem, k };
  }
  function setMath() {
    const V = viewport();
    const st = document.documentElement.style;
    for (const [name, f, unit2] of MATH) {
      let v = f(V);
      if (!isFinite(v)) continue;
      v = Math.round(v * 100) / 100;
      st.setProperty(name, unit2 ? v + unit2 : String(v));
    }
  }
  setMath();
  addEventListener("resize", setMath);
  var owned = /* @__PURE__ */ new Map();
  var KEBAB = { marginLeft: "margin-left", marginRight: "margin-right", marginTop: "margin-top", marginBottom: "margin-bottom" };
  var AUTO = AUTO_MARGINS.filter((sel) => {
    try {
      document.querySelector(sel);
      return true;
    } catch (e) {
      return false;
    }
  }).join(",");
  function toPx(text2, el) {
    const s = String(text2 || "").trim();
    if (!s || s === "normal") return 0;
    const m = s.match(/^(-?[\d.]+)(px|vh|vw|vmin|vmax|rem|em)?$/);
    if (!m) return 0;
    const n = parseFloat(m[1]);
    const u = m[2] || "px";
    if (u === "px") return n;
    const V = viewport();
    if (u === "vh") return n * V.h / 100;
    if (u === "vw") return n * V.w / 100;
    if (u === "vmin") return n * V.min / 100;
    if (u === "vmax") return n * V.max / 100;
    if (u === "rem") return n * V.rem;
    return n * (parseFloat(getComputedStyle(el).fontSize) || 16);
  }
  var px = (n) => `${Math.round(n * 100) / 100}px`;
  var gapValue = (cs, name) => {
    const v = cs.getPropertyValue(name).trim();
    return v === "initial" || v === "0" || v === "0px" ? "" : v;
  };
  function apply(el, want) {
    const mine = owned.get(el) || { set: {}, base: {}, val: {} };
    for (const p of Object.keys(mine.set)) {
      if (!want[p]) {
        if (el.style[p] === mine.set[p] || pulled.has(el)) el.style.removeProperty(KEBAB[p]);
        delete mine.set[p];
        delete mine.base[p];
        delete mine.val[p];
      }
    }
    if (AUTO && el.matches(AUTO)) want = {};
    for (const p of Object.keys(want)) {
      const g = want[p];
      if (!g) continue;
      if (mine.set[p] !== void 0 && el.style[p] !== mine.set[p] && !pulled.has(el)) {
        delete mine.set[p];
        delete mine.base[p];
        delete mine.val[p];
      }
      if (mine.base[p] === void 0) mine.base[p] = parseFloat(getComputedStyle(el)[p]) || 0;
      const val = px(mine.base[p] + g);
      if (mine.val[p] !== val || el.style[p] !== mine.set[p]) el.style.setProperty(KEBAB[p], val, "important");
      mine.val[p] = val;
      mine.set[p] = el.style[p];
    }
    if (Object.keys(mine.set).length) owned.set(el, mine);
    else owned.delete(el);
  }
  var added = (el, p) => {
    const m = owned.get(el);
    return m && m.set[p] !== void 0 ? parseFloat(m.set[p]) - (m.base[p] || 0) : 0;
  };
  var LEAD = { row: "marginLeft", "row-reverse": "marginRight", column: "marginTop", "column-reverse": "marginBottom" };
  var TRAIL = { row: "marginRight", "row-reverse": "marginLeft", column: "marginBottom", "column-reverse": "marginTop" };
  var gapCost = 0;
  function layoutGaps() {
    const t0 = performance.now();
    const all = document.body.getElementsByTagName("*");
    const stage = document.getElementById("v5Stage");
    const touched = /* @__PURE__ */ new Set();
    wrapped = /* @__PURE__ */ new Set();
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (stage && stage.contains(el)) continue;
      const cs = getComputedStyle(el);
      const r2 = gapValue(cs, "--tvgap-r");
      const c = gapValue(cs, "--tvgap-c");
      if (!r2 && !c) continue;
      const d2 = cs.display;
      if (d2 === "grid" || d2 === "inline-grid") {
        const rv = px(toPx(r2, el)), cv = px(toPx(c, el));
        if (el.style.rowGap !== rv) el.style.rowGap = rv;
        if (el.style.columnGap !== cv) el.style.columnGap = cv;
        continue;
      }
      if (d2 !== "flex" && d2 !== "inline-flex") continue;
      const rg = toPx(r2, el), cg = toPx(c, el);
      const dir = cs.flexDirection;
      const row = dir === "row" || dir === "row-reverse";
      const items = [];
      for (let n = el.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3) {
          if (/\S/.test(n.data)) items.push(n);
          continue;
        }
        if (n.nodeType !== 1) continue;
        const ks = getComputedStyle(n);
        if (ks.display === "none" || ks.position === "absolute" || ks.position === "fixed") continue;
        items.push(n);
      }
      const want = /* @__PURE__ */ new Map();
      items.forEach((it) => {
        if (it.nodeType === 1) {
          touched.add(it);
          want.set(it, {});
        }
      });
      if (cs.flexWrap !== "nowrap") {
        want.forEach((w) => {
          w.marginLeft = cg;
          w.marginTop = rg;
        });
        want.forEach((w, k) => apply(k, w));
        pullBack(el, cg, rg);
        wrapped.add(el);
        continue;
      }
      const g = row ? cg : rg;
      for (let k = 1; k < items.length; k++) {
        if (items[k].nodeType === 1) want.get(items[k])[LEAD[dir]] = g;
        else if (items[k - 1].nodeType === 1) want.get(items[k - 1])[TRAIL[dir]] = g;
      }
      want.forEach((w, k) => apply(k, w));
    }
    for (const [sel, ratio] of ASPECTS) {
      let list = [];
      try {
        list = document.querySelectorAll(sel);
      } catch (e) {
        continue;
      }
      for (let k = 0; k < list.length; k++) {
        const el = list[k];
        if (el.dataset.tvAspect) {
          el.style.removeProperty(el.dataset.tvAspect);
          delete el.dataset.tvAspect;
        }
        const w = el.offsetWidth, h = el.offsetHeight;
        if (w < 2 && h >= 2) {
          el.style.width = px(h * ratio);
          el.dataset.tvAspect = "width";
        } else if (h < 2 && w >= 2) {
          el.style.height = px(w / ratio);
          el.dataset.tvAspect = "height";
        }
      }
    }
    for (const el of Array.from(owned.keys())) {
      if (!el.isConnected) {
        for (const p of Object.keys(owned.get(el).set)) el.style.removeProperty(KEBAB[p]);
        owned.delete(el);
        continue;
      }
      if (!touched.has(el)) apply(el, {});
    }
    for (const el of Array.from(pulled.keys())) {
      if (!el.isConnected) {
        el.style.removeProperty("margin-left");
        el.style.removeProperty("margin-top");
        pulled.delete(el);
        continue;
      }
      if (!wrapped.has(el)) pullBack(el, 0, 0);
    }
    gapCost = performance.now() - t0;
  }
  var pulled = /* @__PURE__ */ new Map();
  var wrapped = /* @__PURE__ */ new Set();
  function pullBack(el, cg, rg) {
    const asItemL = added(el, "marginLeft"), asItemT = added(el, "marginTop");
    el.style.removeProperty("margin-left");
    el.style.removeProperty("margin-top");
    const cs = getComputedStyle(el);
    const left = (parseFloat(cs.marginLeft) || 0) + asItemL - cg, top = (parseFloat(cs.marginTop) || 0) + asItemT - rg;
    if (!cg && !rg) {
      pulled.delete(el);
      if (asItemL) el.style.setProperty("margin-left", px(left), "important");
      if (asItemT) el.style.setProperty("margin-top", px(top), "important");
      return;
    }
    el.style.setProperty("margin-left", px(left), "important");
    el.style.setProperty("margin-top", px(top), "important");
    pulled.set(el, true);
    const m = owned.get(el);
    if (m) {
      for (const p of ["marginLeft", "marginTop"]) if (m.set[p] !== void 0) {
        m.set[p] = el.style[p];
        m.val[p] = px(p === "marginLeft" ? left : top);
      }
    }
  }
  var gapTimer = 0;
  var dirty = false;
  var inLayout = false;
  var started = false;
  var gapRuns = 0;
  function outside(records) {
    const stage = document.getElementById("v5Stage");
    return records.some((r2) => (!stage || !stage.contains(r2.target)) && !(r2.target.classList && r2.target.classList.contains("v5-ring")));
  }
  var mo = new MutationObserver((records) => {
    if (outside(records)) scheduleGaps();
  });
  function runGaps() {
    if (inLayout) return;
    inLayout = true;
    try {
      layoutGaps();
      gapRuns++;
    } finally {
      mo.takeRecords();
      dirty = false;
      inLayout = false;
    }
  }
  function scheduleGaps() {
    dirty = true;
    if (gapTimer) return;
    gapTimer = setTimeout(() => {
      gapTimer = 0;
      if (dirty) runGaps();
    }, 30);
  }
  function flush() {
    if (!started || inLayout) return;
    if (outside(mo.takeRecords())) dirty = true;
    if (dirty) runGaps();
  }
  function hookGetters(proto, names) {
    for (const n of names) {
      const d2 = Object.getOwnPropertyDescriptor(proto, n);
      if (!d2) continue;
      if (d2.get) Object.defineProperty(proto, n, { ...d2, get() {
        flush();
        return d2.get.call(this);
      } });
      else if (typeof d2.value === "function") {
        const f = d2.value;
        Object.defineProperty(proto, n, { ...d2, value: function hooked(...a) {
          flush();
          return f.apply(this, a);
        } });
      }
    }
  }
  hookGetters(Element.prototype, ["scrollWidth", "scrollHeight", "clientWidth", "clientHeight", "getBoundingClientRect", "getClientRects"]);
  hookGetters(HTMLElement.prototype, ["offsetWidth", "offsetHeight", "offsetLeft", "offsetTop"]);
  function startGaps() {
    started = true;
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "hidden", "style"] });
    runGaps();
    addEventListener("resize", scheduleGaps);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startGaps);
  else startGaps();
  var hud = { el: null, start: null, errors: 0, last: "", fps: null, worst: null, sampling: false };
  addEventListener("error", (e) => {
    hud.errors++;
    hud.last = `${e.message || "Error"} (${String(e.filename || "").split("/").pop()}:${e.lineno || ""})`;
    drawHud();
  });
  addEventListener("unhandledrejection", (e) => {
    hud.errors++;
    hud.last = `Promesa: ${e.reason && e.reason.message || e.reason}`;
    drawHud();
  });
  function drawHud() {
    if (!hud.el) return;
    const parts = ["Prueba tele"];
    parts.push(hud.start == null ? "arrancando\u2026" : `arranque ${(hud.start / 1e3).toFixed(1).replace(".", ",")} s`);
    if (hud.fps != null) parts.push(`${hud.fps} fps (peor ${hud.worst} ms)`);
    parts.push(`huecos ${gapCost.toFixed(0)} ms \xD7${gapRuns}`);
    parts.push(hud.errors ? `${hud.errors} error${hud.errors > 1 ? "es" : ""}: ${hud.last}` : "sin errores");
    hud.el.textContent = parts.join(" \xB7 ");
  }
  function sample(ms) {
    if (hud.sampling) return;
    hud.sampling = true;
    let frames = 0, worst = 0, prev = performance.now();
    const until = prev + ms;
    const step = (t) => {
      frames++;
      worst = Math.max(worst, t - prev);
      prev = t;
      if (t < until) {
        requestAnimationFrame(step);
        return;
      }
      hud.fps = Math.round(frames / (ms / 1e3));
      hud.worst = Math.round(worst);
      hud.sampling = false;
      drawHud();
    };
    requestAnimationFrame(step);
  }
  function startHud() {
    const el = document.createElement("div");
    el.id = "tvHud";
    el.style.cssText = "position:fixed;right:10px;bottom:6px;z-index:9999;pointer-events:none;font:13px/1.3 sans-serif;color:rgba(120,120,120,0.9);background:rgba(255,255,255,0.6);padding:2px 8px;border-radius:6px;max-width:70vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
    document.body.appendChild(el);
    hud.el = el;
    const wait = () => {
      if (window.wallStarted) {
        hud.start = performance.now();
        drawHud();
        sample(1e4);
        return;
      }
      setTimeout(wait, 100);
    };
    wait();
    drawHud();
    addEventListener("click", () => sample(3e3), true);
    addEventListener("keydown", () => sample(3e3), true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startHud);
  else startHud();

  // js/time.js
  var pad = (n) => String(n).padStart(2, "0");
  function fmtTime(date) {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  var dateFmt = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });
  var dayFmt = new Intl.DateTimeFormat("es-ES", { weekday: "short" });
  function fmtDate(date) {
    const s = dateFmt.format(date);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function fmtWeekday(date) {
    const s = dayFmt.format(date).replace(".", "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  var toMinutes = (hhmm) => {
    const [h, m] = String(hhmm).split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  function isNight(now2, from, to) {
    const m = now2.getHours() * 60 + now2.getMinutes();
    const a = toMinutes(from), b = toMinutes(to);
    if (a === b) return false;
    return a < b ? m >= a && m < b : m >= a || m < b;
  }
  function fmtIn(ms) {
    const mins = Math.max(1, Math.round(ms / 6e4));
    if (mins < 60) return `en ${mins} min`;
    const h = Math.floor(mins / 60), r2 = mins % 60;
    return r2 ? `en ${h} h ${r2} min` : `en ${h} h`;
  }
  function shouldReload(now2, loadedAt2, settingsOpen) {
    if (settingsOpen) return false;
    if (now2 - loadedAt2 < 10 * 6e4) return false;
    const hourStart = (d2) => Math.floor(d2.getTime() / 36e5);
    return hourStart(now2) !== hourStart(loadedAt2);
  }
  function dawnFade(now2, to, minutes = 20) {
    const diff = (now2.getHours() * 60 + now2.getMinutes() - toMinutes(to) + 1440) % 1440;
    return diff < minutes ? Math.round((1 - diff / minutes) * 100) / 100 : 0;
  }
  function eveningDim(now2, from, minutes = 90, max = 0.4) {
    const before = (toMinutes(from) - (now2.getHours() * 60 + now2.getMinutes()) + 1440) % 1440;
    return before > 0 && before < minutes ? Math.round(max * (1 - before / minutes) * 1e3) / 1e3 : 0;
  }

  // js/sky.js
  var C = {
    night: ["#0c1830", "#1a2c4e"],
    predawn: ["#1f2f5c", "#5a5f8e"],
    dawn: ["#3d5a8c", "#e8a27c"],
    day: ["#3f7fb8", "#a8cfe8"],
    golden: ["#4a6fa0", "#f0b36a"],
    sunset: ["#3b4a80", "#ee8a5b"],
    dusk: ["#26295a", "#b5607a"]
  };
  var hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  var toHex = (rgb2) => "#" + rgb2.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  var mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
  function fallbackSun(now2) {
    const sr = new Date(now2);
    sr.setHours(7, 30, 0, 0);
    const ss = new Date(now2);
    ss.setHours(18, 30, 0, 0);
    return [sr, ss];
  }
  function skyColors(now2, sunrise, sunset) {
    if (!sunrise || !sunset) [sunrise, sunset] = fallbackSun(now2);
    const m = 6e4;
    const t = now2.getTime(), r2 = sunrise.getTime(), s = sunset.getTime();
    const stops = [
      [r2 - 90 * m, C.night],
      [r2 - 30 * m, C.predawn],
      [r2, C.dawn],
      [r2 + 60 * m, C.day],
      [s - 90 * m, C.day],
      [s - 25 * m, C.golden],
      [s, C.sunset],
      [s + 30 * m, C.dusk],
      [s + 80 * m, C.night]
    ];
    if (t <= stops[0][0] || t >= stops[stops.length - 1][0]) return { top: C.night[0], bottom: C.night[1] };
    for (let i = 0; i < stops.length - 1; i++) {
      const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
      if (t >= t0 && t <= t1) {
        const k = t1 === t0 ? 0 : (t - t0) / (t1 - t0);
        return { top: mix(c0[0], c1[0], k), bottom: mix(c0[1], c1[1], k) };
      }
    }
    return { top: C.night[0], bottom: C.night[1] };
  }
  function sunProgress(now2, sunrise, sunset) {
    if (!sunrise || !sunset) return null;
    return (now2 - sunrise) / (sunset - sunrise);
  }

  // js/moon.js
  var SYNODIC = 29.530588853;
  var REF_NEW_MOON = Date.UTC(2e3, 0, 6, 18, 14);
  var NAMES = [
    [1, "Luna nueva"],
    [6.4, "Luna creciente"],
    [8.4, "Cuarto creciente"],
    [13.8, "Gibosa creciente"],
    [15.8, "Luna llena"],
    [21.1, "Gibosa menguante"],
    [23.1, "Cuarto menguante"],
    [28.5, "Luna menguante"],
    [Infinity, "Luna nueva"]
  ];
  function moonPhase(date) {
    const days2 = (date.getTime() - REF_NEW_MOON) / 864e5;
    const age = (days2 % SYNODIC + SYNODIC) % SYNODIC;
    const fraction = age / SYNODIC;
    const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
    const name = NAMES.find(([limit]) => age < limit)[1];
    return { age, fraction, illumination, name };
  }
  function moonLitPath(fraction, r2 = 20) {
    const waxing = fraction < 0.5;
    const k = Math.cos(2 * Math.PI * fraction);
    const rx = Math.abs(k) * r2;
    const outerSweep = waxing ? 1 : 0;
    const innerSweep = k > 0 === waxing ? 0 : 1;
    return `M ${r2} 0 A ${r2} ${r2} 0 0 ${outerSweep} ${r2} ${2 * r2} A ${rx} ${r2} 0 0 ${innerSweep} ${r2} 0 Z`;
  }

  // js/weather.js
  var TEXT = {
    0: "Despejado",
    1: "Casi despejado",
    2: "Algunas nubes",
    3: "Nublado",
    45: "Niebla",
    48: "Niebla",
    51: "Llovizna d\xE9bil",
    53: "Llovizna",
    55: "Llovizna intensa",
    56: "Llovizna helada",
    57: "Llovizna helada",
    61: "Lluvia d\xE9bil",
    63: "Lluvia",
    65: "Lluvia fuerte",
    66: "Lluvia helada",
    67: "Lluvia helada",
    71: "Nieve d\xE9bil",
    73: "Nieve",
    75: "Nieve intensa",
    77: "Nieve granulada",
    80: "Chubascos d\xE9biles",
    81: "Chubascos",
    82: "Chubascos fuertes",
    85: "Chubascos de nieve",
    86: "Chubascos de nieve",
    95: "Tormenta",
    96: "Tormenta con granizo",
    99: "Tormenta con granizo"
  };
  function weatherText(code) {
    var _a2;
    return (_a2 = TEXT[code]) != null ? _a2 : "Tiempo variable";
  }
  function weatherKind(code, isDay = true) {
    if (code === 0 || code === 1) return isDay ? "sun" : "moon";
    if (code === 2) return isDay ? "partly" : "partly-night";
    if (code === 3) return "cloud";
    if (code === 45 || code === 48) return "fog";
    if (code >= 71 && code <= 77 || code === 85 || code === 86) return "snow";
    if (code >= 95) return "storm";
    if (code >= 51) return "rain";
    return "cloud";
  }
  var RAIN_MM = 0.1;
  function buildUrl(lat, lon) {
    const p = new URLSearchParams({
      latitude: lat.toFixed(4),
      longitude: lon.toFixed(4),
      current: "temperature_2m,apparent_temperature,weather_code,is_day,precipitation,wind_speed_10m",
      minutely_15: "precipitation",
      hourly: "temperature_2m,weather_code,precipitation_probability,precipitation,is_day,cloud_cover_low,cloud_cover_mid,cloud_cover_high,uv_index,visibility",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,wind_speed_10m_max,precipitation_probability_max,uv_index_max,sunrise,sunset",
      timezone: "auto",
      timeformat: "unixtime",
      forecast_days: "7",
      forecast_minutely_15: "16",
      past_minutely_15: "2"
    });
    return `https://api.open-meteo.com/v1/forecast?${p}`;
  }
  var d = (s) => s == null ? null : new Date(s * 1e3);
  var r = (n) => n == null ? null : Math.round(n);
  function normalizeForecast(j) {
    var _a2, _b2, _c, _d, _e;
    const c = (_a2 = j.current) != null ? _a2 : {};
    const m = (_b2 = j.minutely_15) != null ? _b2 : { time: [], precipitation: [] };
    const h = (_c = j.hourly) != null ? _c : { time: [] };
    const dl = (_d = j.daily) != null ? _d : { time: [] };
    return {
      current: {
        time: d(c.time),
        temp: r(c.temperature_2m),
        feels: r(c.apparent_temperature),
        code: c.weather_code,
        isDay: c.is_day !== 0,
        precip: (_e = c.precipitation) != null ? _e : 0,
        wind: r(c.wind_speed_10m)
      },
      minutely: m.time.map((t, i) => {
        var _a3, _b3;
        return { time: d(t), precip: (_b3 = (_a3 = m.precipitation) == null ? void 0 : _a3[i]) != null ? _b3 : 0 };
      }),
      hourly: h.time.map((t, i) => {
        var _a3, _b3, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
        return {
          time: d(t),
          temp: r((_a3 = h.temperature_2m) == null ? void 0 : _a3[i]),
          code: (_b3 = h.weather_code) == null ? void 0 : _b3[i],
          prob: (_d2 = (_c2 = h.precipitation_probability) == null ? void 0 : _c2[i]) != null ? _d2 : 0,
          precip: (_f = (_e2 = h.precipitation) == null ? void 0 : _e2[i]) != null ? _f : 0,
          isDay: h.is_day ? h.is_day[i] !== 0 : null,
          low: (_h = (_g = h.cloud_cover_low) == null ? void 0 : _g[i]) != null ? _h : null,
          mid: (_j = (_i = h.cloud_cover_mid) == null ? void 0 : _i[i]) != null ? _j : null,
          high: (_l = (_k = h.cloud_cover_high) == null ? void 0 : _k[i]) != null ? _l : null,
          uv: (_n = (_m = h.uv_index) == null ? void 0 : _m[i]) != null ? _n : null,
          vis: (_p = (_o = h.visibility) == null ? void 0 : _o[i]) != null ? _p : null
        };
      }),
      daily: dl.time.map((t, i) => {
        var _a3, _b3, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l;
        return {
          date: d(t),
          code: (_a3 = dl.weather_code) == null ? void 0 : _a3[i],
          max: r((_b3 = dl.temperature_2m_max) == null ? void 0 : _b3[i]),
          min: r((_c2 = dl.temperature_2m_min) == null ? void 0 : _c2[i]),
          prob: (_e2 = (_d2 = dl.precipitation_probability_max) == null ? void 0 : _d2[i]) != null ? _e2 : 0,
          uvMax: (_g = (_f = dl.uv_index_max) == null ? void 0 : _f[i]) != null ? _g : null,
          feelsMax: r((_h = dl.apparent_temperature_max) == null ? void 0 : _h[i]),
          feelsMin: r((_i = dl.apparent_temperature_min) == null ? void 0 : _i[i]),
          windMax: r((_j = dl.wind_speed_10m_max) == null ? void 0 : _j[i]),
          sunrise: d((_k = dl.sunrise) == null ? void 0 : _k[i]),
          sunset: d((_l = dl.sunset) == null ? void 0 : _l[i])
        };
      })
    };
  }
  var isRainCode = (code) => code >= 51 && code <= 99 && !(code >= 71 && code <= 77) && code !== 85 && code !== 86;
  function rainOutlook(f, now2) {
    var _a2;
    const slot2 = 15 * 6e4;
    const nowSlot = f.minutely.find((s) => s.time <= now2 && now2 < s.time.getTime() + slot2);
    const measuredNow = ((_a2 = f.current.precip) != null ? _a2 : 0) >= RAIN_MM || nowSlot && nowSlot.precip >= RAIN_MM;
    if (measuredNow || isRainCode(f.current.code)) {
      const dry = measuredNow && f.minutely.find((s) => s.time > now2 && s.precip < RAIN_MM);
      if (dry && dry.time - now2 <= 60 * 6e4) return `Est\xE1 lloviendo. Parar\xE1 hacia las ${fmtTime(dry.time)}.`;
      return "Est\xE1 lloviendo ahora.";
    }
    const soon = f.minutely.find((s) => s.time > now2 && s.time - now2 <= 60 * 6e4 && s.precip >= RAIN_MM);
    if (soon) {
      const mins = Math.max(5, Math.round((soon.time - now2) / 3e5) * 5);
      return `Empezar\xE1 a llover en unos ${mins} min.`;
    }
    const later = f.hourly.find((hh) => hh.time > now2 && hh.time - now2 <= 6 * 36e5 && (hh.prob >= 50 || hh.precip >= 0.2));
    if (later) return `Puede llover hacia las ${fmtTime(later.time)} (${later.prob} %).`;
    return "No se espera lluvia en las pr\xF3ximas horas.";
  }
  var sameDayW = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  function adviceLine(f, now2, { ignoreRain = false } = {}) {
    var _a2, _b2, _c;
    const h = now2.getHours();
    if (h < 6 || h >= 21 || !f) return "";
    const today = (_a2 = f.daily) == null ? void 0 : _a2.find((d2) => sameDayW(d2.date, now2));
    if (!today) return "";
    const rain = !ignoreRain && f.hourly.find((x) => x.time > now2 && sameDayW(x.time, now2) && x.time.getHours() <= 22 && (x.prob >= 50 || x.precip >= 0.3));
    const feels = (_b2 = today.feelsMax) != null ? _b2 : today.max;
    const cold = feels != null && feels <= 9 ? "abrigo" : feels != null && feels <= 15 ? "chaqueta" : null;
    const top = `no pasar\xE1 de ${today.max}\xB0`;
    if (rain && cold) return `Paraguas y ${cold}: lluvia hacia las ${fmtTime(rain.time)} y ${top}.`;
    if (rain) return `Coge paraguas: puede llover hacia las ${fmtTime(rain.time)}.`;
    if (cold === "abrigo") return `Abr\xEDgate bien: ${top}.`;
    if (cold === "chaqueta") return `Ponte chaqueta: ${top}.`;
    if (today.max >= 31) return `Hace calor: hasta ${today.max}\xB0. Bebe agua.`;
    if (((_c = today.windMax) != null ? _c : 0) >= 40) return "Lleva algo de abrigo: rachas de viento fuertes.";
    return "";
  }
  function staleNote(fetchedAt, now2, maxAgeMin = 45) {
    if (!fetchedAt) return "Sin conexi\xF3n.";
    return now2 - fetchedAt > maxAgeMin * 6e4 ? `Sin conexi\xF3n. Datos de las ${fmtTime(fetchedAt)}.` : "";
  }
  var CACHE_KEY = "ipad-wall:forecast";
  function loadCachedForecast() {
    try {
      const raw = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (!raw) return null;
      return { forecast: normalizeForecast(raw.json), fetchedAt: new Date(raw.fetchedAt), key: raw.key };
    } catch {
      return null;
    }
  }
  async function fetchForecast(lat, lon) {
    const res = await fetch(buildUrl(lat, lon), { cache: "no-store" });
    if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
    const json = await res.json();
    const fetchedAt = /* @__PURE__ */ new Date();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ json, fetchedAt: fetchedAt.getTime(), key: `${lat},${lon}` }));
    } catch {
    }
    return { forecast: normalizeForecast(json), fetchedAt };
  }
  function looksLikeAddress(q2) {
    return /\d/.test(q2) || /^(c\/|calle|carrer|avda\.?|avenida|av\.|plaza|pza\.?|pla[çc]a|paseo|passeig|camino|cam[ií]|ronda|traves[ií]a)\s/i.test(q2.trim());
  }
  var streetName = (road, number) => road ? `${road}${number ? `, ${number}` : ""}` : "";
  function placeFromNominatim(x) {
    var _a2, _b2, _c, _d, _e, _f, _g;
    const a = (_a2 = x.address) != null ? _a2 : {};
    const town = (_e = (_d = (_c = (_b2 = a.city) != null ? _b2 : a.town) != null ? _c : a.village) != null ? _d : a.municipality) != null ? _e : "";
    return {
      name: streetName((_f = a.road) != null ? _f : a.pedestrian, a.house_number) || x.name || String((_g = x.display_name) != null ? _g : "").split(",")[0],
      region: [[a.postcode, town].filter(Boolean).join(" "), a.country].filter(Boolean).join(", "),
      lat: Number(x.lat),
      lon: Number(x.lon)
    };
  }
  function placeFromPhoton(f) {
    var _a2, _b2, _c, _d, _e;
    const p = (_a2 = f.properties) != null ? _a2 : {};
    const [lon, lat] = (_c = (_b2 = f.geometry) == null ? void 0 : _b2.coordinates) != null ? _c : [];
    return {
      name: streetName(p.street, p.housenumber) || p.name || "",
      region: [[p.postcode, (_e = (_d = p.city) != null ? _d : p.town) != null ? _e : p.village].filter(Boolean).join(" "), p.country].filter(Boolean).join(", "),
      lat: Number(lat),
      lon: Number(lon)
    };
  }
  var okPlace = (p) => p.name && Number.isFinite(p.lat) && Number.isFinite(p.lon);
  async function searchAddresses(q2) {
    var _a2;
    try {
      const p2 = new URLSearchParams({ q: q2, format: "jsonv2", addressdetails: "1", limit: "5", countrycodes: "es", "accept-language": "es" });
      const res2 = await fetch(`https://nominatim.openstreetmap.org/search?${p2}`);
      if (res2.ok) {
        const found = (await res2.json()).map(placeFromNominatim).filter(okPlace);
        if (found.length) return found;
      }
    } catch {
    }
    const p = new URLSearchParams({ q: q2, limit: "5", lang: "es" });
    const res = await fetch(`https://photon.komoot.io/api/?${p}`);
    if (!res.ok) throw new Error(`Photon ${res.status}`);
    return ((_a2 = (await res.json()).features) != null ? _a2 : []).map(placeFromPhoton).filter(okPlace);
  }
  async function searchTowns(name) {
    var _a2;
    const p = new URLSearchParams({ name, count: "6", language: "es", format: "json" });
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${p}`);
    if (!res.ok) throw new Error(`Geocoding ${res.status}`);
    const j = await res.json();
    return ((_a2 = j.results) != null ? _a2 : []).map((x) => {
      var _a3;
      return {
        name: x.name,
        lat: x.latitude,
        lon: x.longitude,
        region: [(_a3 = x.admin2) != null ? _a3 : x.admin1, x.country].filter(Boolean).join(", ")
      };
    });
  }
  async function searchPlaces(name) {
    if (looksLikeAddress(name)) {
      const found = await searchAddresses(name).catch(() => []);
      if (found.length) return found;
    }
    const towns = await searchTowns(name);
    if (towns.length || looksLikeAddress(name)) return towns;
    return searchAddresses(name).catch(() => []);
  }

  // js/photos.js
  var DB = "ipad-wall";
  var STORE = "photos";
  var MAX_SIDE = 2160;
  var QUALITY = 0.85;
  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function tx(mode, fn) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const t = db.transaction(STORE, mode);
      const out = fn(t.objectStore(STORE));
      t.oncomplete = () => {
        var _a2;
        db.close();
        resolve((_a2 = out == null ? void 0 : out.result) != null ? _a2 : out);
      };
      t.onerror = () => {
        db.close();
        reject(t.error);
      };
    });
  }
  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`No se pudo abrir ${file.name}`));
      };
      img.src = url;
    });
  }
  async function downscale(file) {
    const img = await loadImage(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", QUALITY));
    canvas.width = canvas.height = 0;
    if (!blob) throw new Error(`No se pudo procesar ${file.name}`);
    return { blob, w, h };
  }
  async function addPhotos(fileList, onProgress = () => {
  }) {
    var _a2, _b2;
    const files = [...fileList].filter((f) => f.type.startsWith("image/") || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
    let saved = 0;
    for (const file of files) {
      try {
        const { blob, w, h } = await downscale(file);
        await tx("readwrite", (s) => s.add({ blob, w, h, added: Date.now() }));
        saved++;
      } catch (e) {
        console.warn(e);
      }
      onProgress(saved, files.length);
    }
    try {
      await ((_b2 = (_a2 = navigator.storage) == null ? void 0 : _a2.persist) == null ? void 0 : _b2.call(_a2));
    } catch {
    }
    return saved;
  }
  async function listPhotoIds() {
    return tx("readonly", (s) => s.getAllKeys());
  }
  async function getPhoto(id) {
    return tx("readonly", (s) => s.get(id));
  }
  async function countPhotos() {
    return tx("readonly", (s) => s.count());
  }
  async function clearPhotos() {
    return tx("readwrite", (s) => s.clear());
  }
  function shuffled(ids) {
    const a = [...ids];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // js/settings.js
  var KEY = "ipad-wall:settings";
  var DEFAULTS = {
    place: { name: "Valencia", region: "Valencia, Espa\xF1a", lat: 39.4699, lon: -0.3763 },
    interval: 60,
    ambient: "auto",
    night: { on: true, from: "23:30", to: "07:30", dim: true, globe: "lines" },
    // globe: 'lines' or 'satellite'
    marina: "rcnv",
    calendarUrl: "",
    hoyCode: "",
    // pairs the wall with the workout and the tasks (js/hoy.js)
    warnZone: "Litoral norte de Valencia",
    events: [],
    cards: { sunset: true, boat: true, air: true, prices: true, countdown: true, radar: true }
  };
  function loadSettings() {
    var _a2, _b2, _c, _d, _e, _f, _g;
    try {
      const s = (_a2 = JSON.parse(localStorage.getItem(KEY))) != null ? _a2 : {};
      return {
        place: (_b2 = s.place) != null ? _b2 : DEFAULTS.place,
        interval: Number(s.interval) || DEFAULTS.interval,
        ambient: (_c = s.ambient) != null ? _c : DEFAULTS.ambient,
        night: { ...DEFAULTS.night, ...(_d = s.night) != null ? _d : {} },
        marina: (_e = s.marina) != null ? _e : DEFAULTS.marina,
        calendarUrl: typeof s.calendarUrl === "string" ? s.calendarUrl : "",
        hoyCode: typeof s.hoyCode === "string" ? s.hoyCode : "",
        warnZone: (_f = s.warnZone) != null ? _f : DEFAULTS.warnZone,
        events: Array.isArray(s.events) ? s.events : [],
        cards: { ...DEFAULTS.cards, ...(_g = s.cards) != null ? _g : {} }
      };
    } catch {
      return structuredClone(DEFAULTS);
    }
  }
  function saveSettings(s) {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
    }
  }

  // js/icons.js
  var wrap = (inner) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  var sun = '<circle cx="16" cy="16" r="5.5"/><path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M7.2 24.8l2.1-2.1M22.7 9.3l2.1-2.1"/>';
  var cloud = '<path d="M9.5 24h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 15.2 4.4 4.4 0 0 0 9.5 24z"/>';
  var moon = '<path d="M21.5 20.5A9 9 0 0 1 13 6a9.5 9.5 0 1 0 12.4 12.4 9 9 0 0 1-3.9 2.1z"/>';
  var ICONS = {
    sun: wrap(sun),
    moon: wrap(moon),
    partly: wrap('<circle cx="11.5" cy="11" r="4"/><path d="M11.5 3.5v1.6M4 11h1.6M6.2 5.7l1.1 1.1M16.8 5.7l-1.1 1.1"/><path d="M12 26h11a4.3 4.3 0 0 0 .5-8.56A6 6 0 0 0 12.3 18.4 3.8 3.8 0 0 0 12 26z"/>'),
    "partly-night": wrap('<path d="M15 11.5A5.5 5.5 0 0 1 9.8 4.6a6 6 0 1 0 7.5 7.5 5.5 5.5 0 0 1-2.3-.6z"/><path d="M12 26h11a4.3 4.3 0 0 0 .5-8.56A6 6 0 0 0 12.3 18.4 3.8 3.8 0 0 0 12 26z"/>'),
    cloud: wrap(cloud),
    fog: wrap('<path d="M6 12h20M4 17h24M7 22h18"/>'),
    rain: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M11 23l-1.5 3.5M16.5 23L15 26.5M22 23l-1.5 3.5"/>'),
    snow: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M11 23.5h.01M16 26h.01M21 23.5h.01" stroke-width="2.6"/>'),
    sunset: wrap('<path d="M4 22h24M8.5 22a7.5 7.5 0 0 1 15 0M16 6v6M12.5 9.5 16 13l3.5-3.5M5 16.5l1.8.8M27 16.5l-1.8.8M9.2 11.5l1.3 1.3M22.8 11.5l-1.3 1.3"/>'),
    sunrise: wrap('<path d="M4 22h24M8.5 22a7.5 7.5 0 0 1 15 0M16 13V7M12.5 9.5 16 6l3.5 3.5M5 16.5l1.8.8M27 16.5l-1.8.8M9.2 11.5l1.3 1.3M22.8 11.5l-1.3 1.3"/>'),
    storm: wrap('<path d="M9.5 19h13a5 5 0 0 0 .6-9.96A7 7 0 0 0 9.8 10.2 4.4 4.4 0 0 0 9.5 19z"/><path d="M16.5 20l-3 5h4l-2.5 4.5"/>')
  };
  function icon(kind) {
    var _a2;
    return (_a2 = ICONS[kind]) != null ? _a2 : ICONS.cloud;
  }
  function moonIcon(fraction) {
    const r2 = 11;
    return `<svg viewBox="-1 -1 24 24" aria-hidden="true">
    <circle cx="${r2}" cy="${r2}" r="${r2}" fill="rgba(251,250,247,0.16)" stroke="rgba(251,250,247,0.5)" stroke-width="1"/>
    <path d="${moonLitPath(fraction, r2)}" fill="#f4ecd8"/>
  </svg>`;
  }

  // js/scene.js
  var T = (top, bottom, a) => ({ top, bottom, a });
  var BLANK = {
    name: "nada",
    night: false,
    sun: false,
    stars: false,
    shooting: false,
    clouds: { count: 0, tone: "white", cover: 0.5, deck: false, speed: 1 },
    rain: 0,
    snow: 0,
    fog: false,
    bolts: null,
    tint: null,
    event: null
  };
  var PRESET = {
    sol: { sun: true, tint: T("#2a74c6", "#8ec6ee", 0.32) },
    "sol-nubes": { sun: true, clouds: { count: 5, tone: "white", cover: 0.52 }, tint: T("#3479c0", "#9ccbea", 0.22) },
    nublado: { clouds: { count: 11, tone: "grey", cover: 0.74, deck: true }, tint: T("#6d7886", "#a6afba", 0.74) },
    lluvia: { clouds: { count: 11, tone: "rain", cover: 0.64, deck: true, speed: 1.3 }, rain: 2, tint: T("#3b4554", "#6c7786", 0.76) },
    tormenta: { clouds: { count: 13, tone: "storm", cover: 0.7, deck: true, speed: 1.8 }, rain: 3, bolts: "some", tint: T("#1a202c", "#384150", 0.86) },
    "tormenta-electrica": { clouds: { count: 12, tone: "storm", cover: 0.64, deck: true, speed: 1.5 }, bolts: "many", tint: T("#1c1930", "#3a344f", 0.86) },
    nieve: { clouds: { count: 8, tone: "snow", cover: 0.52, deck: true }, snow: 2, tint: T("#8b95a4", "#cad1da", 0.62) },
    niebla: { fog: true, tint: T("#98a1ab", "#c5cbd1", 0.74) },
    estrellas: { stars: true, shooting: true, tint: T("#0b1630", "#1b2b4c", 0.8) },
    // the sky, sun and glow move with the minutes to sunset/sunrise (drawn in ambient.js)
    atardecer: { clouds: { count: 3, tone: "glow" } },
    amanecer: { clouds: { count: 3, tone: "glow" } }
  };
  function twilightFor(day2, now2) {
    if (!day2) return null;
    const m = 6e4, t = now2.getTime();
    if (day2.sunset && t >= day2.sunset - 75 * m && t <= day2.sunset.getTime() + 35 * m) return { kind: "sunset", at: day2.sunset.getTime() };
    if (day2.sunrise && t >= day2.sunrise - 35 * m && t <= day2.sunrise.getTime() + 50 * m) return { kind: "sunrise", at: day2.sunrise.getTime() };
    return null;
  }
  function make(name, night = false, over = {}) {
    var _a2, _b2, _c;
    const p = (_a2 = PRESET[name]) != null ? _a2 : {};
    return {
      ...BLANK,
      ...p,
      ...over,
      clouds: { ...BLANK.clouds, ...(_b2 = p.clouds) != null ? _b2 : {}, ...(_c = over.clouds) != null ? _c : {} },
      name: PRESET[name] ? name : "nada",
      night
    };
  }
  var DRIZZLE_OR_LIGHT = [51, 53, 55, 56, 57, 61, 66, 80];
  function sceneFor(code, isDay = true, precip = null, nextHour = null, twilight = null) {
    if (code == null) return make("nada");
    const night = !isDay;
    if (twilight && (code === 0 || code === 1 || code === 2) && (precip != null ? precip : 0) < 0.1) {
      const count = code === 2 ? 5 : code === 1 ? 2 : 0;
      return make(twilight.kind === "sunset" ? "atardecer" : "amanecer", false, { event: twilight, clouds: { count, tone: "glow" } });
    }
    let s;
    if (code === 0) s = night ? make("estrellas", true) : make("sol");
    else if (code === 1) s = night ? make("estrellas", true) : make("sol", false, { clouds: { count: 2, cover: 0.45 } });
    else if (code === 2) s = night ? make("estrellas", true, { clouds: { count: 4, cover: 0.5 } }) : make("sol-nubes");
    else if (code === 3) s = make("nublado", night);
    else if (code === 45 || code === 48) s = make("niebla", night);
    else if (DRIZZLE_OR_LIGHT.includes(code)) s = make("lluvia", night, { rain: 1 });
    else if (code === 63 || code === 81) s = make("lluvia", night, { rain: 2 });
    else if (code === 65 || code === 67 || code === 82) s = make("lluvia", night, { rain: 3 });
    else if (code === 71 || code === 77 || code === 85) s = make("nieve", night, { snow: 1 });
    else if (code === 73) s = make("nieve", night, { snow: 2 });
    else if (code === 75 || code === 86) s = make("nieve", night, { snow: 3 });
    else if (code === 95 || code === 96 || code === 99) {
      const dry = precip === 0 && (nextHour != null ? nextHour : 0) < 0.1;
      s = make(dry ? "tormenta-electrica" : "tormenta", night);
    } else s = make("nublado", night);
    if ((precip != null ? precip : 0) >= 0.1 && !s.rain && !s.snow) s = make("lluvia", night, { rain: 1 });
    return s;
  }
  var ALIAS = { nubes: "nublado" };
  function presetScene(option, now2 = /* @__PURE__ */ new Date()) {
    var _a2;
    const name = (_a2 = ALIAS[option]) != null ? _a2 : option;
    if (!PRESET[name]) return make("nada");
    const half = 30 * 6e4;
    if (name === "atardecer") return make(name, false, { event: { kind: "sunset", at: Math.ceil(now2 / half) * half } });
    if (name === "amanecer") return make(name, false, { event: { kind: "sunrise", at: Math.floor(now2 / half) * half } });
    return make(name, name === "estrellas");
  }
  var sameScene = (a, b) => !!a && !!b && JSON.stringify(a) === JSON.stringify(b);

  // js/ambient.js
  var TAU = Math.PI * 2;
  var rand = (a, b) => a + Math.random() * (b - a);
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  var hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  var mixRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  var darken = (c, k) => c.map((v) => Math.round(v * k));
  var NIGHT_SKY = [10, 16, 32];
  var TONES = {
    white: { body: [236, 241, 248], light: [255, 255, 255], shade: [158, 172, 192] },
    grey: { body: [172, 180, 193], light: [210, 216, 225], shade: [108, 116, 131] },
    rain: { body: [112, 121, 136], light: [152, 160, 174], shade: [62, 69, 83] },
    storm: { body: [64, 70, 86], light: [100, 107, 124], shade: [28, 32, 44] },
    snow: { body: [204, 211, 221], light: [240, 243, 247], shade: [140, 148, 161] }
  };
  var toneFor = (name, night) => {
    var _a2;
    const t = (_a2 = TONES[name]) != null ? _a2 : TONES.white;
    const k = night ? 0.42 : 1;
    return { body: darken(t.body, k), light: darken(t.light, k), shade: darken(t.shade, k) };
  };
  function canvasOf(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }
  var CW = 720;
  var CH = 300;
  function cloudSprite(tone2) {
    const c = canvasOf(CW, CH), x = c.getContext("2d");
    const puffs = [];
    const n = 6 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) puffs.push([0.12 + 0.76 * i / (n - 1) + rand(-0.03, 0.03), 0.66 + rand(-0.04, 0.03), rand(0.085, 0.12)]);
    const m = 4 + Math.floor(Math.random() * 3);
    for (let i = 0; i < m; i++) puffs.push([0.26 + 0.48 * i / (m - 1) + rand(-0.04, 0.04), rand(0.44, 0.54), rand(0.11, 0.16)]);
    puffs.push([rand(0.4, 0.6), rand(0.3, 0.38), rand(0.12, 0.15)]);
    for (const [px2, py, pr] of puffs) {
      const cx = px2 * CW, cy = py * CH, r2 = pr * CW;
      const g2 = x.createRadialGradient(cx, cy, 0, cx, cy, r2);
      g2.addColorStop(0, rgba(tone2.body, 1));
      g2.addColorStop(0.62, rgba(tone2.body, 0.94));
      g2.addColorStop(1, rgba(tone2.body, 0));
      x.fillStyle = g2;
      x.beginPath();
      x.arc(cx, cy, r2, 0, TAU);
      x.fill();
    }
    x.globalCompositeOperation = "source-atop";
    for (const [px2, py, pr] of puffs) {
      const r2 = pr * CW * 0.75, cx = px2 * CW - r2 * 0.15, cy = py * CH - r2 * 0.42;
      const g2 = x.createRadialGradient(cx, cy, 0, cx, cy, r2);
      g2.addColorStop(0, rgba(tone2.light, 0.9));
      g2.addColorStop(1, rgba(tone2.light, 0));
      x.fillStyle = g2;
      x.beginPath();
      x.arc(cx, cy, r2, 0, TAU);
      x.fill();
    }
    const g = x.createLinearGradient(0, CH * 0.42, 0, CH);
    g.addColorStop(0, rgba(tone2.shade, 0));
    g.addColorStop(1, rgba(tone2.shade, 0.9));
    x.fillStyle = g;
    x.fillRect(0, 0, CW, CH);
    x.globalCompositeOperation = "source-over";
    return c;
  }
  function glowSprite() {
    const c = canvasOf(640, 640), x = c.getContext("2d");
    const g = x.createRadialGradient(320, 320, 0, 320, 320, 320);
    g.addColorStop(0, "rgba(255,246,220,0.95)");
    g.addColorStop(0.12, "rgba(255,234,184,0.6)");
    g.addColorStop(0.4, "rgba(255,214,150,0.18)");
    g.addColorStop(1, "rgba(255,214,150,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 640, 640);
    return c;
  }
  function fogSprite() {
    const c = canvasOf(1400, 260), x = c.getContext("2d");
    x.save();
    x.scale(1, 260 / 1400);
    const g = x.createRadialGradient(700, 700, 0, 700, 700, 700);
    g.addColorStop(0, "rgba(232,237,243,0.75)");
    g.addColorStop(0.65, "rgba(232,237,243,0.3)");
    g.addColorStop(1, "rgba(232,237,243,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 1400, 1400);
    x.restore();
    return c;
  }
  function streakSprite(top, bottom) {
    const W = 640, H5 = 96;
    const c = canvasOf(W, H5), x = c.getContext("2d");
    for (let i = 0; i < 6; i++) {
      const cx = W * rand(0.2, 0.8), cy = H5 * rand(0.4, 0.6), rx = W * rand(0.16, 0.3), ry = H5 * rand(0.16, 0.28);
      x.save();
      x.translate(cx, cy);
      x.scale(1, ry / rx);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(bottom, 0.9));
      g.addColorStop(0.55, rgba(top, 0.5));
      g.addColorStop(1, rgba(top, 0));
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, rx, 0, TAU);
      x.fill();
      x.restore();
    }
    x.globalCompositeOperation = "source-atop";
    const lg = x.createLinearGradient(0, 0, 0, H5);
    lg.addColorStop(0, rgba(top, 0.75));
    lg.addColorStop(1, rgba(bottom, 1));
    x.fillStyle = lg;
    x.fillRect(0, 0, W, H5);
    return c;
  }
  function warmGlowSprite() {
    const c = canvasOf(640, 640), x = c.getContext("2d");
    const g = x.createRadialGradient(320, 320, 0, 320, 320, 320);
    g.addColorStop(0, "rgba(255,214,150,0.95)");
    g.addColorStop(0.1, "rgba(255,170,90,0.6)");
    g.addColorStop(0.38, "rgba(255,120,70,0.2)");
    g.addColorStop(1, "rgba(255,110,70,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 640, 640);
    return c;
  }
  var clamp01 = (v) => Math.min(1, Math.max(0, v));
  var lerp = (a, b, t) => a + (b - a) * t;
  var mixHex = (a, b, t) => mixRgb(hexRgb(a), hexRgb(b), t);
  var DUSK = { gold: ["#3c5b92", "#f3b463"], set: ["#2d3168", "#f2894a"], after: ["#151a3c", "#a24c70"] };
  var DAWN = { blue: ["#1b2450", "#c9718a"], rise: ["#3a4f8a", "#f5a35c"], morning: ["#4a82ba", "#f3cf9a"] };
  function jag(x0, y0, x1, y1, disp, depth) {
    let pts = [[x0, y0], [x1, y1]];
    for (let d2 = 0; d2 < depth; d2++) {
      const next = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
        next.push([(ax + bx) / 2 + rand(-disp, disp), (ay + by) / 2 + rand(-disp, disp) * 0.25], [bx, by]);
      }
      pts = next;
      disp *= 0.55;
    }
    return pts;
  }
  function boltVis(t) {
    if (t < 0.06) return 1;
    if (t < 0.1) return 0.15;
    if (t < 0.16) return 0.95;
    return Math.max(0, 0.95 * (1 - (t - 0.16) / 0.34));
  }
  function createAmbient(canvas) {
    var _a2, _b2;
    const ctx2 = canvas.getContext("2d");
    const reduced = (_b2 = (_a2 = window.matchMedia) == null ? void 0 : _a2.call(window, "(prefers-reduced-motion: reduce)").matches) != null ? _b2 : false;
    const cache = { clouds: {}, glow: null, fog: null, warm: null, streaks: null };
    let pink = 0;
    let sunPath = null;
    let w = 0, h = 0, dpr = 1, back = null;
    let scene = null, photoMode = false, paused = false, raf = 0, last = 0, time = 0;
    let drops = [], splashes = [], flakes = [], stars = [], clouds = [], bands = [];
    let bolt = null, flash = 0, flashX = 0, nextStrike = 2, shooting = null, nextShooting = rand(4, 10);
    const fps = () => scene && !scene.event && (scene.rain || scene.snow || scene.bolts || scene.shooting) ? 30 : 20;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuild();
    }
    function buildBack() {
      back = null;
      if (!scene || !w) return;
      const hasTint = !!scene.tint, hasDeck = scene.clouds.deck;
      if (!hasTint && !hasDeck) return;
      back = canvasOf(w * dpr, h * dpr);
      const b = back.getContext("2d");
      b.scale(dpr, dpr);
      if (hasTint) {
        let top = hexRgb(scene.tint.top), bottom = hexRgb(scene.tint.bottom);
        if (scene.night) {
          top = mixRgb(top, NIGHT_SKY, 0.72);
          bottom = mixRgb(bottom, NIGHT_SKY, 0.72);
        }
        const a = scene.tint.a * (photoMode ? 0.42 : 1);
        const g = b.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, rgba(top, a));
        g.addColorStop(1, rgba(bottom, a));
        b.fillStyle = g;
        b.fillRect(0, 0, w, h);
      }
      if (hasDeck) {
        const tone2 = toneFor(scene.clouds.tone, scene.night);
        const depth = scene.clouds.cover * h * 0.8;
        const g = b.createLinearGradient(0, 0, 0, depth);
        g.addColorStop(0, rgba(tone2.shade, photoMode ? 0.55 : 0.92));
        g.addColorStop(0.55, rgba(tone2.body, photoMode ? 0.35 : 0.6));
        g.addColorStop(1, rgba(tone2.body, 0));
        b.fillStyle = g;
        b.fillRect(0, 0, w, depth);
      }
    }
    const SLANT = 0.14;
    function newDrop(anywhere) {
      const layer = Math.random() < 0.42 ? 0 : Math.random() < 0.6 ? 1 : 2;
      return {
        layer,
        speed: [780, 1100, 1480][layer] * rand(0.85, 1.15),
        len: [18, 28, 42][layer] * rand(0.8, 1.2),
        x: rand(-h * SLANT, w),
        y: anywhere ? rand(-h, h) : rand(-h * 0.25, -20),
        floor: rand(0.86, 1) * h
      };
    }
    const newFlake = (anywhere) => {
      const near = Math.random() < 0.35;
      return {
        x: rand(0, w),
        y: anywhere ? rand(-h, h) : rand(-40, -5),
        near,
        r: near ? rand(3, 5) : rand(1.4, 2.8),
        speed: near ? rand(60, 95) : rand(28, 55),
        phase: rand(0, TAU),
        sway: rand(12, 30)
      };
    };
    function cloudVariants(toneName, night) {
      const key = `${toneName}-${night ? "n" : "d"}`;
      if (!cache.clouds[key]) {
        const tone2 = toneFor(toneName, night);
        cache.clouds[key] = [cloudSprite(tone2), cloudSprite(tone2), cloudSprite(tone2)];
      }
      return cache.clouds[key];
    }
    function rebuild() {
      var _a3, _b3, _c;
      if (!scene || !w) return;
      const sc = scene.clouds;
      drops = Array.from({ length: (_a3 = [0, 120, 220, 340][scene.rain]) != null ? _a3 : 0 }, () => newDrop(true));
      splashes = [];
      flakes = Array.from({ length: (_b3 = [0, 60, 110, 170][scene.snow]) != null ? _b3 : 0 }, () => newFlake(true));
      stars = scene.stars ? Array.from({ length: 140 }, () => ({
        x: rand(0, w),
        y: Math.pow(Math.random(), 1.4) * h * 0.75,
        r: Math.random() < 0.12 ? rand(1.5, 2.2) : rand(0.6, 1.4),
        phase: rand(0, TAU),
        speed: rand(0.6, 1.8)
      })) : [];
      clouds = [];
      if (sc.count && sc.tone === "glow") {
        (_c = cache.streaks) != null ? _c : cache.streaks = {
          gold: [0, 1, 2].map(() => streakSprite([150, 108, 150], [255, 196, 128])),
          pink: [0, 1, 2].map(() => streakSprite([104, 76, 140], [255, 138, 150]))
        };
        const sizeK = Math.max(0.8, w / 1080);
        for (let i = 0; i < sc.count; i++) {
          const k = i % 3, scale = rand(0.9, 1.7) * sizeK;
          clouds.push({
            gold: cache.streaks.gold[k],
            pinkImg: cache.streaks.pink[k],
            w: 640 * scale,
            h: 96 * scale * rand(0.8, 1.2),
            x: i / sc.count * (w + 640 * scale) - 640 * scale + rand(-60, 60),
            y: rand(0.1, 0.48) * h,
            speed: rand(3, 8),
            alpha: rand(0.75, 1)
          });
        }
      } else if (sc.count) {
        const variants = cloudVariants(sc.tone, scene.night);
        const sizeK = Math.max(0.8, w / 1080);
        const zs = Array.from({ length: sc.count }, () => Math.random()).sort((a, b) => a - b);
        const slots = zs.map((_, i) => i).sort(() => Math.random() - 0.5);
        zs.forEach((z, i) => {
          const scale = (0.6 + 0.85 * z) * sizeK * rand(0.9, 1.15);
          const cw = CW * scale, ch = CH * scale;
          const span = w + cw;
          const maxY = Math.max(-ch * 0.2, sc.cover * h - ch * 0.6);
          clouds.push({
            img: pick(variants),
            w: cw,
            h: ch,
            x: slots[i] / sc.count * span - cw + rand(-40, 40),
            y: rand(-ch * 0.35, maxY),
            speed: (5 + 16 * z) * sc.speed * rand(0.85, 1.15),
            alpha: (photoMode ? 0.72 : 0.86) + 0.14 * z
          });
        });
      }
      if (scene.sun && !cache.glow) cache.glow = glowSprite();
      if (scene.event && !cache.warm) cache.warm = warmGlowSprite();
      if (scene.fog && !cache.fog) cache.fog = fogSprite();
      bands = scene.fog ? [0.18, 0.34, 0.5, 0.64, 0.78, 0.92].map((p, i) => ({
        x: rand(-900, w),
        y: p * h,
        speed: rand(6, 15) * (i % 2 ? -1 : 1),
        alpha: rand(0.75, 1),
        scale: rand(1.1, 1.7)
      })) : [];
      bolt = null;
      flash = 0;
      nextStrike = scene.bolts === "many" ? rand(0.8, 2) : rand(1.5, 4);
      buildBack();
    }
    function newBolt() {
      const x0 = rand(0.38, 0.92) * w, y0 = -0.08 * h;
      const x1 = x0 + rand(-0.18, 0.18) * w, y1 = 1.08 * h;
      const main = jag(x0, y0, x1, y1, w * 0.07, 6);
      const branches = [];
      const nb = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < nb; i++) {
        const [sx, sy] = main[Math.floor(rand(0.2, 0.6) * main.length)];
        const len = rand(0.12, 0.3) * h, dir = Math.random() < 0.5 ? -1 : 1;
        branches.push(jag(sx, sy, sx + dir * len * rand(0.4, 0.9), sy + len, w * 0.03, 4));
      }
      return { main, branches, t: 0, x0: Math.min(Math.max(x0, 0), w) };
    }
    function strike(cloudOnly = false) {
      if (!scene) return;
      if (cloudOnly) {
        bolt = null;
        flash = 0.8;
        flashX = rand(0.3, 0.95) * w;
        return;
      }
      bolt = newBolt();
      flashX = bolt.x0;
    }
    function update(dt) {
      if (!scene) return;
      time += dt;
      for (const d2 of drops) {
        d2.y += d2.speed * dt;
        d2.x += d2.speed * SLANT * dt;
        if (d2.y > d2.floor) {
          if (d2.layer === 2 && splashes.length < 70 && Math.random() < 0.6) splashes.push({ x: d2.x, y: d2.floor, t: 0 });
          Object.assign(d2, newDrop(false));
        }
      }
      for (let i = splashes.length - 1; i >= 0; i--) {
        splashes[i].t += dt;
        if (splashes[i].t > 0.28) splashes.splice(i, 1);
      }
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.x += Math.sin(time * 0.8 + f.phase) * f.sway * dt;
        if (f.y - f.r > h) Object.assign(f, newFlake(false));
      }
      for (const c of clouds) {
        c.x += c.speed * dt;
        if (c.x > w + 20) c.x = -c.w - rand(0, 120);
      }
      for (const b of bands) {
        b.x += b.speed * dt;
        const bw = 1400 * b.scale;
        if (b.speed > 0 && b.x > w) b.x = -bw;
        if (b.speed < 0 && b.x < -bw) b.x = w;
      }
      if (scene.bolts && !reduced) {
        nextStrike -= dt;
        if (nextStrike <= 0) {
          const many = scene.bolts === "many";
          strike(many && Math.random() < 0.3);
          nextStrike = many ? rand(1.4, 4) : rand(3.5, 8);
        }
      }
      if (bolt) {
        bolt.t += dt;
        if (bolt.t > 0.5) bolt = null;
      }
      flash = Math.max(0, flash - dt * 3);
      if (scene.shooting && !reduced) {
        nextShooting -= dt;
        if (!shooting && nextShooting <= 0) {
          shooting = { x: rand(0.45, 1) * w, y: rand(0.04, 0.3) * h, t: 0 };
          nextShooting = rand(9, 20);
        }
        if (shooting) {
          shooting.t += dt;
          if (shooting.t > 0.9) shooting = null;
        }
      }
    }
    function drawSun() {
      var _a3, _b3;
      const big = Math.min(w, h);
      const cx = (_a3 = sunPath == null ? void 0 : sunPath.x) != null ? _a3 : w * (w > h ? 0.8 : 0.74);
      const cy = (_b3 = sunPath == null ? void 0 : sunPath.y) != null ? _b3 : sunPath ? Math.min(h * 0.2, sunPath.horizon * 0.4) : h * (w > h ? 0.2 : 0.15);
      const pulse = 1 + Math.sin(time * 0.6) * 0.04;
      const gs = big * 1.05 * pulse;
      ctx2.drawImage(cache.glow, cx - gs / 2, cy - gs / 2, gs, gs);
      ctx2.save();
      ctx2.translate(cx, cy);
      ctx2.rotate(time * 0.04);
      ctx2.fillStyle = "rgba(255,236,190,0.08)";
      const len = big * 0.65, n = 12;
      for (let i = 0; i < n; i++) {
        ctx2.rotate(TAU / n);
        ctx2.beginPath();
        ctx2.moveTo(0, 0);
        ctx2.lineTo(len, -len * 0.06);
        ctx2.lineTo(len, len * 0.06);
        ctx2.closePath();
        ctx2.fill();
      }
      ctx2.restore();
      ctx2.fillStyle = "rgba(255,247,226,0.97)";
      ctx2.beginPath();
      ctx2.arc(cx, cy, big * 0.058, 0, TAU);
      ctx2.fill();
    }
    function drawTwilight() {
      var _a3, _b3;
      const e = scene.event;
      const p = (Date.now() - e.at) / 6e4;
      let top, bottom, sunT, sunCol, horizon;
      if (e.kind === "sunset") {
        const k1 = clamp01((p + 60) / 60), k2 = clamp01(p / 30);
        top = mixRgb(mixHex(DUSK.gold[0], DUSK.set[0], k1), hexRgb(DUSK.after[0]), k2);
        bottom = mixRgb(mixHex(DUSK.gold[1], DUSK.set[1], k1), hexRgb(DUSK.after[1]), k2);
        sunT = (p + 75) / 75;
        sunCol = mixHex("#ffe9b0", "#ff8a3c", k1);
        horizon = p < 0 ? 0.4 + 0.45 * k1 : 0.85 * (1 - k2);
        pink = clamp01(0.25 * k1 + 0.75 * k2 + (p > -15 ? 0.2 : 0));
      } else {
        const k1 = clamp01((p + 35) / 35), k2 = clamp01(p / 50);
        top = mixRgb(mixHex(DAWN.blue[0], DAWN.rise[0], k1), hexRgb(DAWN.morning[0]), k2);
        bottom = mixRgb(mixHex(DAWN.blue[1], DAWN.rise[1], k1), hexRgb(DAWN.morning[1]), k2);
        sunT = 1 - p / 50;
        sunCol = mixHex("#ff8a40", "#ffe9bd", k2);
        horizon = p < 0 ? 0.3 + 0.5 * k1 : 0.8 * (1 - k2);
        pink = clamp01(1 - 0.5 * k1 - 0.5 * k2);
      }
      const a = photoMode ? 0.45 : 0.92;
      const mid2 = mixRgb(top, bottom, 0.5).map((v, i) => Math.min(255, v + [18, -6, 6][i]));
      const g = ctx2.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, rgba(top, a));
      g.addColorStop(0.6, rgba(mid2, a));
      g.addColorStop(1, rgba(bottom, a));
      ctx2.fillStyle = g;
      ctx2.fillRect(0, 0, w, h);
      const big = Math.min(w, h);
      const hy = (_a3 = sunPath == null ? void 0 : sunPath.horizon) != null ? _a3 : h * 0.86, sx = (_b3 = sunPath == null ? void 0 : sunPath.x) != null ? _b3 : w * (w > h ? 0.78 : 0.72);
      if (horizon > 0) {
        ctx2.save();
        ctx2.translate(sx, hy);
        ctx2.scale(1, 0.42);
        const hg = ctx2.createRadialGradient(0, 0, 0, 0, 0, w * 0.75);
        hg.addColorStop(0, `rgba(255,160,90,${0.6 * horizon})`);
        hg.addColorStop(0.5, `rgba(255,120,110,${0.22 * horizon})`);
        hg.addColorStop(1, "rgba(255,120,110,0)");
        ctx2.fillStyle = hg;
        ctx2.fillRect(-w, -w, 2 * w, 2 * w);
        ctx2.restore();
      }
      const sy = lerp(Math.min(h * 0.1, hy * 0.2), hy, sunT);
      const r2 = big * 0.07;
      if (sy - r2 < hy) {
        ctx2.save();
        ctx2.beginPath();
        ctx2.rect(0, 0, w, hy);
        ctx2.clip();
        const gs = big * 1.25;
        ctx2.globalCompositeOperation = "lighter";
        ctx2.globalAlpha = 0.75;
        ctx2.drawImage(cache.warm, sx - gs / 2, sy - gs / 2, gs, gs);
        ctx2.globalAlpha = 1;
        ctx2.globalCompositeOperation = "source-over";
        const sg = ctx2.createRadialGradient(sx, sy - r2 * 0.2, 0, sx, sy, r2);
        sg.addColorStop(0, "rgba(255,248,226,1)");
        sg.addColorStop(0.55, rgba(mixRgb(sunCol, [255, 236, 190], 0.35), 1));
        sg.addColorStop(1, rgba(sunCol, 1));
        ctx2.fillStyle = sg;
        ctx2.beginPath();
        ctx2.ellipse(sx, sy, r2, r2 * (1 - 0.18 * clamp01(sunT)), 0, 0, TAU);
        ctx2.fill();
        ctx2.restore();
      }
    }
    function strokePath(pts) {
      ctx2.beginPath();
      ctx2.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx2.lineTo(pts[i][0], pts[i][1]);
      ctx2.stroke();
    }
    function strokeFading(pts, lw, rgb2, alpha) {
      ctx2.lineWidth = lw;
      const n = pts.length - 1;
      for (let i = 1; i <= n; i++) {
        ctx2.strokeStyle = rgba(rgb2, alpha * (1 - (i - 1) / n));
        ctx2.beginPath();
        ctx2.moveTo(pts[i - 1][0], pts[i - 1][1]);
        ctx2.lineTo(pts[i][0], pts[i][1]);
        ctx2.stroke();
      }
    }
    function drawLightning() {
      const glow = bolt ? boltVis(bolt.t) : flash;
      if (glow <= 0) return;
      const g = ctx2.createRadialGradient(flashX, h * 0.18, 0, flashX, h * 0.18, w * 0.75);
      g.addColorStop(0, `rgba(214,220,255,${0.55 * glow})`);
      g.addColorStop(0.5, `rgba(190,200,255,${0.18 * glow})`);
      g.addColorStop(1, "rgba(190,200,255,0)");
      ctx2.fillStyle = g;
      ctx2.fillRect(0, 0, w, h);
      ctx2.fillStyle = `rgba(220,226,255,${0.1 * glow})`;
      ctx2.fillRect(0, 0, w, h);
      if (!bolt) return;
      ctx2.lineJoin = "round";
      ctx2.lineCap = "round";
      const layers = [[12, [160, 170, 255], 0.2], [5, [205, 212, 255], 0.6], [2, [255, 255, 255], 0.97]];
      for (const [lw, rgb2, a] of layers) {
        ctx2.strokeStyle = rgba(rgb2, a * glow);
        ctx2.lineWidth = lw;
        strokePath(bolt.main);
        for (const br of bolt.branches) strokeFading(br, lw * 0.55, rgb2, a * glow);
      }
    }
    function draw() {
      ctx2.clearRect(0, 0, w, h);
      if (!scene) return;
      if (scene.event) drawTwilight();
      else if (back) ctx2.drawImage(back, 0, 0, w, h);
      if (stars.length) {
        ctx2.fillStyle = "#fff";
        for (const s of stars) {
          ctx2.globalAlpha = (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase))) * (1 - s.y / (h * 0.85));
          ctx2.beginPath();
          ctx2.arc(s.x, s.y, s.r, 0, TAU);
          ctx2.fill();
        }
        ctx2.globalAlpha = 1;
      }
      if (shooting) {
        const k = shooting.t / 0.9, dx = -0.86, dy = 0.5, dist = 520 * k;
        const hx = shooting.x + dx * dist, hy = shooting.y + dy * dist;
        const tail = 150;
        const g = ctx2.createLinearGradient(hx, hy, hx - dx * tail, hy - dy * tail);
        const a = Math.sin(Math.PI * k);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx2.strokeStyle = g;
        ctx2.lineWidth = 1.8;
        ctx2.lineCap = "round";
        ctx2.beginPath();
        ctx2.moveTo(hx, hy);
        ctx2.lineTo(hx - dx * tail, hy - dy * tail);
        ctx2.stroke();
      }
      if (scene.sun && cache.glow) drawSun();
      for (const c of clouds) {
        if (c.gold) {
          ctx2.globalAlpha = c.alpha * (1 - pink);
          ctx2.drawImage(c.gold, c.x, c.y, c.w, c.h);
          ctx2.globalAlpha = c.alpha * pink;
          ctx2.drawImage(c.pinkImg, c.x, c.y, c.w, c.h);
        } else {
          ctx2.globalAlpha = c.alpha;
          ctx2.drawImage(c.img, c.x, c.y, c.w, c.h);
        }
      }
      ctx2.globalAlpha = 1;
      if (bands.length) {
        for (const b of bands) {
          ctx2.globalAlpha = b.alpha;
          ctx2.drawImage(cache.fog, b.x, b.y - 130 * b.scale, 1400 * b.scale, 260 * b.scale);
        }
        ctx2.globalAlpha = 1;
      }
      drawLightning();
      if (drops.length) {
        ctx2.lineCap = "round";
        const styles = [["rgba(205,225,255,0.34)", 1.1], ["rgba(215,232,255,0.5)", 1.5], ["rgba(232,242,255,0.72)", 2]];
        for (let layer = 0; layer < 3; layer++) {
          ctx2.strokeStyle = styles[layer][0];
          ctx2.lineWidth = styles[layer][1];
          ctx2.beginPath();
          for (const d2 of drops) {
            if (d2.layer !== layer) continue;
            ctx2.moveTo(d2.x, d2.y);
            ctx2.lineTo(d2.x - d2.len * SLANT, d2.y - d2.len);
          }
          ctx2.stroke();
        }
        if (splashes.length) {
          ctx2.lineWidth = 1.3;
          for (const s of splashes) {
            const k = s.t / 0.28;
            ctx2.strokeStyle = `rgba(225,238,255,${0.7 * (1 - k)})`;
            ctx2.beginPath();
            ctx2.ellipse(s.x, s.y, 3 + 9 * k, 1 + 2.5 * k, 0, Math.PI, TAU);
            ctx2.stroke();
          }
        }
      }
      if (flakes.length) {
        ctx2.fillStyle = "rgba(255,255,255,0.9)";
        ctx2.beginPath();
        for (const f of flakes) {
          ctx2.moveTo(f.x + f.r, f.y);
          ctx2.arc(f.x, f.y, f.r, 0, TAU);
        }
        ctx2.fill();
      }
    }
    function loop(t) {
      raf = requestAnimationFrame(loop);
      const elapsed = t - last;
      if (elapsed < 1e3 / fps() - 2) return;
      last = t;
      update(Math.min(elapsed, 100) / 1e3);
      draw();
    }
    const isEmpty = (s) => !s || s.name === "nada";
    function start2() {
      if (raf || paused || reduced || isEmpty(scene)) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    function still() {
      update(0);
      draw();
    }
    window.addEventListener("resize", () => {
      resize();
      if (reduced || paused) still();
    });
    resize();
    return {
      setScene(next) {
        var _a3;
        if (sameScene(scene, next)) return;
        scene = next;
        canvas.dataset.scene = (_a3 = next == null ? void 0 : next.name) != null ? _a3 : "nada";
        rebuild();
        if (isEmpty(scene)) {
          stop();
          draw();
          return;
        }
        if (reduced) {
          still();
          return;
        }
        start2();
      },
      setPhotoMode(on) {
        if (photoMode === !!on) return;
        photoMode = !!on;
        rebuild();
        if (reduced || paused) still();
      },
      setSunPath(path) {
        sunPath = path;
        if (scene && (reduced || paused || !raf)) still();
      },
      pause() {
        paused = true;
        stop();
      },
      resume() {
        if (!paused) return;
        paused = false;
        start2();
      },
      /** Fire one bolt now (used to preview and in tests). */
      strike() {
        strike(false);
        if (reduced || paused || !raf) still();
      },
      /** Top and bottom of the current bolt in CSS px (tests). */
      lastBolt() {
        return bolt ? { top: bolt.main[0][1], bottom: bolt.main[bolt.main.length - 1][1], height: h } : null;
      }
    };
  }

  // js/world-lines.js
  var COAST_Q = 20;
  var COAST = [17, 3600, -323, -9, -10, 0, -2, 8, 5, 0, -5, -11, -1, -4, 2, -4, -4, -6, -2, -2, 4, -2, 0, 2, 4, 4, -1, 3, 3, 8, 2, 4, 3, 9, 2, 5, 3545, -343, -1, 0, 0, 1, 2, 1, -1, -2, 4, 2547, 16, -1, -1, 0, 2, 1, -1, 434, 2864, -239, -2, -7, 6, -7, 4, -16, -1, -6, 4, -12, 4, -2, 10, 4, 4, -5, 13, -9, -1, -11, 4, -11, 0, -7, 6, -10, 3, 0, 0, -3, 5, -12, -2, -12, 6, -6, -1, -6, 2, -3, 6, -4, 6, -1, 3, -3, 5, 0, 7, -7, 17, -8, 3, -3, 3, -4, -3, 1, -1, -3, 10, -10, 3, -8, 2, -2, 3, -13, 2, -4, 2, 1, 4, -3, -1, 5, 1, 2, 2, 1, 3, -4, 6, -4, 0, 3, 2, 0, 2, -4, 2, -17, 6, -7, 14, -6, 6, -10, 6, -4, 4, -8, 5, -5, 0, -5, 5, -5, -1, -7, 1, -14, -1, -4, 10, -21, 0, -8, 0, -4, -5, -9, -2, -12, -4, -13, -2, -18, -3, -7, -5, -5, -2, -8, -6, -5, 0, -1, -7, -3, -7, -12, -3, -2, 0, -7, -4, -1, 3, -1, -6, -5, -2, -4, -1, -10, -2, -1, 0, -3, -3, 0, -7, -13, -5, -20, 0, -14, -9, -4, -25, -2, -7, -2, -21, -14, -13, -2, 3, -3, 2, 1, 1, -4, -2, -2, -5, 6, -4, -1, -3, 5, -8, 2, 3, 3, -1, 3, -4, 0, -2, -3, -5, -2, -5, 3, 4, 0, 4, 5, -4, 4, -10, -5, 5, -1, -22, -12, -22, 8, -5, 0, -10, 3, -2, -3, -3, 1, -9, 5, -7, 1, -5, 3, -12, 13, -1, 4, 2, 8, -2, 6, -4, 5, -12, 10, 5, 2, 2, -2, 0, 4, -2, 1, -14, -6, -6, 1, 4, 5, 2, 7, 0, 5, -8, 12, -8, -20, -16, -2, 2, 7, 8, 0, 2, 6, 0, 9, 3, 6, 6, 5, -2, 8, 3, 2, -4, 10, 0, -4, -7, -8, -4, -9, -16, -8, -11, -12, 1, -7, -3, 3, -3, -2, -7, 6, -4, 1, 2, 2, 5, -2, -5, 13, -6, 6, -4, 8, -8, 2, -4, 8, 3, 0, 0, 4, -12, 7, -9, 0, -9, 5, -11, -1, -10, 6, -11, 4, -7, -2, -13, 0, -24, -2, -18, -7, -15, -4, -28, -1, -23, -12, -10, -2, -8, -12, -7, -6, -6, -2, -3, 2, -5, 0, -13, -2, -2, 3, -13, 0, -31, -2, -4, -3, -4, -5, -11, -3, -15, -10, -6, -1, -5, -1, -22, 2, -10, 4, -9, 7, -11, 4, 0, 15, 4, -3, 3, 0, 3, 2, 4, 7, -2, 11, 2, 5, 0, 14, -12, 23, -3, 10, 0, 12, -2, 6, -4, 6, -2, 6, -8, 9, -2, 15, -17, 23, 2, -1, 1, 3, 5, -9, 3, -1, 2, 2, 0, 3, -5, 5, -4, 8, 1, 2, 5, -5, 0, -6, 1, 0, 2, 3, 3, -6, 2, -2, 2, 2, 0, 9, -16, 28, 2, 12, 5, 9, 1, 10, -2, 5, 6, 15, 2, 1, 1, -1, 0, -12, 5, 3, 6, 11, 15, 6, 11, 9, 14, 8, 9, 0, 5, -1, 16, 7, 11, 2, 7, 5, 10, -1, 17, 4, 11, 5, 7, 6, 10, 16, 10, 8, 0, 1, -2, 2, -2, 10, 4, 8, 7, 5, 5, 7, 4, -8, 8, -13, 1, 9, 5, -1, 1, 4, -8, 8, 3, 2, -1, 4, 3, 0, 2, -4, 4, 3, 5, -3, 9, 0, -7, 2, 0, 3, 4, 1, 1, 5, -1, 1, -2, -3, -2, 4, 1, 5, 2, 0, 3, 5, 7, -4, 0, 3, -3, 0, -1, 3, 4, 3, 6, -2, 1, 2, -3, 1, -1, 5, 2, 2, 6, 2, 1, 5, 1, -1, -1, -5, 2, 2, 1, 0, 2, -3, 2, 2, 2, 8, -1, 2, 3, 0, 1, -3, 3, 3, 3, -3, 5, 4, 0, 3, 2, 1, 11, -6, 15, -13, -3, -13, 2, 2, 2, -1, -2, 4, 1, 2, 8, 5, 9, -3, 3, -5, 1, 6, 4, -2, 4, -4, 0, 6, 4, 0, -5, 4, 2, 2, -6, 3, 1, 4, 5, 4, 3, 9, 6, 2, 2, 3, -2, 3, 0, 4, 3, 1, 2, 4, 4, 1, 0, 4, 3, 0, 2, -2, 0, 4, 4, 0, -1, 3, 4, 0, 2, 3, 3, -5, 12, 0, 4, 2, 3, -2, 2, 3, 4, 1, -1, 1, 0, 8, -3, 3, -9, 1, -5, 3, 3, 2, 4, -2, 2, 2, 2, 0, 7, -6, 5, 2, 5, -6, 14, -3, 10, -4, 7, 1, 6, -4, 3, 0, 14, 7, -1, -1, 1, -2, -4, -4, 5, 1, 3, -5, 3, -1, 2, 3, -2, 3, 4, 4, 2, 0, 1, -4, 6, -2, 1, -2, -8, -9, 1, -4, -3, -5, -3, 2, -7, -3, 0, -13, -1, -4, -10, -12, 1, -3, 15, -10, 2, -3, 6, -3, 2, 0, 0, -3, 2, -1, 4, 0, 14, -7, 11, -9, 15, -4, 5, -9, 16, -7, 9, 1, 7, 5, 2, 8, 5, 7, 4, 12, 1, 9, 4, 11, -3, 12, 2, 6, -3, 7, 4, 11, -1, 6, 4, 3, 2, 0, 0, 4, -4, 2, 0, 3, 3, 7, 2, -1, 4, 22, 4, 1, 2, 4, 3, -1, -1, -2, 3, -3, 3, -6, 0, -10, 7, -3, 12, 3566, -347, 6, -6, 1, -9, -14, -3, -13, 3, -1, 5, 3, 2, 0, 2, 2, 2, 6, 3, 8, 2, 2, -1, 15, 3284, -405, 5, -1, 15, -9, 9, -10, 26, -17, 0, -4, -4, -2, -6, 3, -5, 3, -2, 3, -15, 7, -8, 6, -16, 16, -2, 7, 3, -2, 31, 2555, 17, 3, 0, 1, 4, 4, 2, 1, 5, 7, 3, 3, 0, 0, -9, -8, -4, -1, -3, 7, -4, 2, -4, 4, -3, -18, 5, -2, -3, 2, -11, 5, -10, 4, -3, -8, 4, -7, 9, 0, 11, -3, 6, 1, 5, -3, 6, 4, 14, 8, 7, -3, -7, 2, -3, 0, -7, -7, -7, 2, -3, 28, 1384, -982, 8, 3, 1, -3, -5, -2, 3, -1, 15, 4, 4, -1, 1, -2, -3, -5, -5, 2, -8, -2, 5, -3, 5, 1, 1, -1, -4, -2, -19, 3, -1, -2, -5, -1, -1, 1, 1, 4, -1, 4, 2, 2, -3, 2, 2, 4, 4, 4, 2, -4, -2, -3, 3, -2, 10, 1267, 1614, -17, 2, 12, 3, 20, 1, 4, 3, 17, 0, 5, -2, 1, -2, -18, -4, -24, -1, 9, 1159, 1602, -12, 1, -3, 5, -4, 1, 2, 1, 28, -1, 15, -2, -17, -1, -9, -4, 14, -509, 1418, 1, -1, -1, -1, 2, -2, -1, -1, -16, -4, -8, 2, -29, -1, 7, 4, 0, 4, 2, 0, 20, 0, 16, 3, 7, -3, 11, 3195, -185, 4, -4, 8, 1, 5, -4, 4, -5, -3, -2, -7, 3, -9, 0, -5, 5, 0, 5, 3, 1, 23, 2346, 169, -2, -2, 1, 2, 2, 5, 11, 11, 4, 2, 18, 20, 4, 3, 2, 4, -1, 3, 1, 2, 4, 8, 1, -1, 0, -7, 3, -9, -7, -3, -3, -6, -8, -3, -1, -3, -6, -10, -6, -3, -3, -4, -14, -9, 16, 2450, 232, 7, 0, 2, -1, -1, -2, 5, 2, -1, -5, -2, -4, -4, -2, -1, -4, -11, -4, -5, -3, 3, 24, -4, 3, 0, 1, 3, 1, 9, -6, 17, 2463, 181, -3, 0, -3, 5, -6, 4, -3, 6, 1, 3, 8, 3, -1, 8, 3, 4, 1, 4, 5, 2, 5, -2, 1, -2, -8, -19, 0, -5, 3, -7, -3, -4, 17, 2491, 227, 8, 0, 2, -3, -1, -8, 3, -3, 2, -7, -2, -1, 0, -1, -3, 3, 1, -6, -5, 2, -1, 15, -2, 1, -4, -1, -3, 12, 2, 0, 3, -3, 19, 2505, 251, 1, -5, 5, -2, -2, -5, 1, -7, 2, -6, -1, -1, 3, -2, 1, -2, -2, 2, -8, 0, -6, 7, 1, 5, -2, 1, -4, 4, -5, 3, -2, 5, -1, 3, 19, 0, 15, 2414, 270, 4, 0, 4, -2, 2, 1, 6, -6, -1, -4, 2, -6, -3, -7, -3, -2, -6, 5, -6, 14, -4, 5, -2, 0, 1, 2, 6, 0, 13, 3119, -134, -1, -2, -4, -1, -7, 3, -3, 3, 0, 5, -4, 2, -5, 5, 0, 10, 7, -3, 7, -11, 7, -5, 3, -6, 15, 3059, -95, -1, -2, -3, 4, -2, 10, -7, 11, -8, 4, -17, 11, -6, 2, 2, 1, 0, 3, 7, -6, 17, -8, 19, -17, 3, -5, -4, -8, 9, 2771, -165, -5, -3, -13, 0, 9, 17, 4, 2, 9, 1, 5, -6, -4, -7, -5, -4, 21, 2595, -57, 5, -3, 8, 0, 3, -3, 2, -5, 4, -3, -1, -6, -19, 10, -7, 0, -1, -2, -12, 4, -4, -4, -3, 0, -7, 6, -5, -7, 0, 6, 6, 7, 16, 0, 3, -2, 7, 3, 5, -1, 12, 2537, -62, 4, -1, 4, -6, 0, -4, -6, -2, -5, -1, -3, 1, -7, 3, -3, 4, 0, 5, 1, 1, 15, 0, 24, 2456, -172, -23, -6, -1, 2, -4, 0, -1, -2, -6, -1, -10, 3, -9, 0, -4, -1, -2, 3, 2, 6, 14, 3, 17, -7, 10, 3, 7, -4, 11, 7, 1, 2, -3, 0, 2, 2, 3, -1, 0, -4, -4, -3, 1, -1, -1, -1, 16, 2400, -188, 4, -2, 2, -3, 5, -1, 5, -5, 0, -3, -7, -4, -6, 2, -4, 5, -7, 4, -11, 2, -2, 3, 5, 2, 12, 0, 3, 2, 1, -2, 26, 2365, -166, 7, 0, 2, -2, 1, 1, 4, 1, 4, -7, -1, -2, -6, 1, -1, -1, 2, -2, -8, 0, -1, 4, -4, -4, -14, -3, -9, -2, -5, 2, 1, 9, 6, 4, 8, -2, 5, -5, 3, -1, 6, 3, -9, 5, -1, 4, 7, 1, 3, -4, 10, 2333, -172, -3, -4, 2, -2, -7, 0, -8, 2, 5, 1, -1, 6, 7, 5, 6, -3, -1, -5, 11, 2309, -163, 5, -5, -7, -4, -4, -5, -2, 6, -9, 3, -3, 5, 1, 1, 9, -2, 4, 3, 6, -2, 19, 2121, -33, 6, -16, 9, -2, -4, -7, 1, -3, -13, 4, -4, 13, -5, 2, -4, 0, -4, 1, 1, 3, 3, 2, 0, 3, 2, 2, 3, 0, 2, -4, 0, 4, 4, 1, 3, -3, 15, 452, 1172, 7, 0, 7, -3, -3, 0, -8, -4, -8, -1, -4, -5, -3, 0, 4, 4, -6, 2, 2, 3, -3, 2, 8, 0, 2, 2, 5, 0, 28, 432, 1572, 9, 0, 5, -7, 14, 0, 9, -2, -6, -1, -1, -2, 12, -2, 11, 0, 13, -3, -15, -2, -8, -4, -19, -3, -7, 0, 1, 1, -1, 2, 5, 2, -35, -2, -2, 2, 7, 1, 3, 3, 6, 3, -12, 3, -5, 4, -5, 2, 0, 1, -6, 2, 27, 2, 12, 1243, 1617, 2, -1, -3, -4, -21, -4, -15, 2, -13, -1, -7, 2, 2, 3, 6, 3, 16, -1, 22, 2, 11, -1, 11, 949, 1617, 20, -1, 5, -2, 0, -1, -13, 0, -7, 2, -8, -3, -23, -3, -4, 2, -21, 1, 51, 5, 24, 1006, 1619, 10, -1, 18, -4, -15, -3, -22, -1, -5, -2, -16, -1, -2, -1, 5, -1, 1, -2, -8, 1, -4, -2, -13, 0, -2, 0, 7, 2, -2, 1, -18, -1, -7, 2, 25, 5, 24, -1, 2, 1, -1, 3, 2, 2, 21, 3, 12, 1005, 1384, -1, -3, -2, 1, -10, -5, -14, -2, -9, 1, -3, 5, 0, 4, 2, 2, 11, 3, 6, 0, 20, -6, 9, 1209, 1399, 0, -4, -16, -1, -3, 3, -11, 1, -10, 7, 7, 4, 5, 0, 28, -10, 9, 1413, 1462, -15, 0, 2, 2, 0, 3, 7, 3, 13, 0, 13, -5, -1, -2, -19, -1, 7, 1854, 1594, -11, 0, -15, 3, -7, 3, 22, 1, 33, -3, -22, -4, 8, 2268, 1488, -3, -3, -9, -3, -14, 1, -12, 4, 8, 0, 4, 4, 26, -3, 8, 2820, 1480, -12, -2, -4, 2, -2, 4, 4, 1, 13, 0, 3, -2, -2, -3, 21, 477, 711, 6, 1, 1, -1, -2, -1, 3, -1, 1, -2, 8, 2, 16, -3, 5, 1, 1, -5, 10, 4, -1, -5, -2, -1, -27, -1, -2, 3, -5, 1, -17, 2, -1, 6, 2, -1, 2, 3, 2, -2, 14, 468, 779, 2, -3, 13, -3, 3, -9, 5, -1, 1, -3, -5, 0, -6, 8, -8, 1, -1, 2, -7, 5, -7, 1, 7, 4, 3, -2, 15, 689, 712, -10, -6, -1, -2, 3, -4, -7, -1, -6, -4, -7, -1, -1, -3, -11, 4, -3, 4, 0, 3, 12, 2, 1, 4, 13, -1, 17, 5, 14, 381, 1157, -5, -3, 0, -4, 2, -2, -8, -5, -3, -3, -4, -2, 3, 4, -4, 3, 1, 6, 8, 6, 5, 0, 2, 1, 3, -1, 25, 251, 1116, 0, -3, -5, -1, -2, -3, 4, -1, 0, -2, -6, -2, -1, -8, -4, -1, -4, 9, -7, 0, -3, 3, -1, 5, -2, 2, 6, 1, 4, 4, 3, 0, 1, -1, 0, -3, 2, -1, 3, 4, -2, 1, 7, 3, 8, -1, -1, -5, 8, 213, 1112, 3, -6, 0, -3, -3, -2, -13, 2, -3, 4, 0, 3, 16, 2, 12, 63, 796, 6, -1, 0, -1, -4, -6, -4, -2, -5, 2, -2, 3, -4, -1, -3, 1, 11, 7, 6, 1, -1, -3, 16, -2411, -1475, 6, -5, -15, -3, -1, -2, 1, -2, -26, -1, -13, 2, 0, 1, 4, 1, -3, 2, 5, 3, -7, 2, -7, 0, 2, 2, 5, 2, 49, -2, 20, -2527, -1466, 12, -2, 10, -5, -12, -1, 1, -2, 16, -1, 9, 2, 10, -3, -2, -1, 7, -3, -1, -3, -25, 1, -23, 6, -4, 2, -3, 3, -12, -1, -1, 2, -4, 3, 4, 3, 18, 0, 9, -1323, -1602, -15, 4, -2, 2, -16, 5, 36, -1, 3, -3, 5, 0, 2, -4, -13, -3, 22, -1157, -1281, 7, 2, 0, -1, 5, -2, 1, -2, -4, -2, 2, -1, -8, 0, 0, 1, -2, 0, -2, -2, -1, 2, -5, -1, -2, 1, 6, 1, -3, 1, 0, 2, -6, 0, 3, 4, 9, 2, 1, -1, -1, -4, 13, -1264, -1289, -2, -2, 7, 1, 2, -1, -18, -6, -10, 3, 2, 2, 9, 4, 0, 1, 4, 2, 5, -1, 0, -2, 1, -1, 15, -1474, -1413, 3, -1, -3, -2, -16, -3, -33, -4, -4, 1, -3, 2, 5, 3, 22, 2, 4, 3, 7, -4, 4, 4, 6, -1, 1, 2, 7, -2, 7, -1500, -1395, 11, -3, -4, -5, -12, 0, -11, 2, 2, 3, 14, 3, 32, -1962, -1438, -1, -4, 5, 0, 2, 4, 4, 0, 3, -2, -3, -2, 5, -2, 5, 5, 5, 2, 14, -1, -3, -3, -14, -3, 6, -1, 22, 4, 1, -4, -1, -3, -10, -1, 1, -3, -47, 1, -36, 6, -36, 1, -6, 2, 3, 2, 39, 3, 2, 0, 6, -4, 5, 2, 9, 0, 10, 4, 8, -1, 2, -2, 15, -1487, -1462, -6, -4, 6, -3, -4, -3, -27, 5, -4, 4, 4, 2, 8, -1, 5, 1, 0, 1, -10, 2, 7, 2, 21, -2, 3, -2, -3, -2, 15, -1360, -1349, -4, -2, -3, 0, -5, -4, -4, 0, -7, 5, 15, 13, 11, 5, 3, -1, 0, -1, -5, -3, 0, -4, 5, -2, -11, -4, 5, -2, 14, -3600, 1431, 18, 1, 13, -1, 18, -6, 1, -2, -6, -2, -32, -3, -12, 2, 7198, 0, -22, -4, -3, 5, 1, 1, 24, 8, -7198, 1, 24, -1177, -1025, 8, -1, 1, -1, -2, -1, 0, -2, 5, -1, 0, 3, 7, 0, 2, -2, -3, -2, 3, -1, -1, -1, -17, -5, 1, -3, -11, 2, 3, -3, -6, -1, -1, -2, -3, 1, -2, 2, 2, 5, 10, 4, -1, 4, 5, 5, 20, -742, -1081, 8, -1, 2, -2, -1, -1, 4, -1, 2, 1, 6, -6, 3, 0, 0, -3, 2, -1, -6, -2, -8, 7, -5, 1, -3, 2, -15, 4, -1, 1, 2, 1, -8, 1, 12, 0, 6, -1, 15, -1475, -867, -7, 0, -6, 2, 4, 7, 1, 13, 2, 9, 10, -2, 3, -6, -3, -2, 2, -3, -7, -3, 7, -7, -2, -2, -4, -2, 0, -4, 14, -1206, -1029, 18, 2, 3, -2, -13, -10, -7, -1, -2, -3, -3, -1, -9, 3, 14, 6, -7, 1, 7, 1, -5, 3, -1, 3, 5, -2, 23, -1490, -983, 0, -9, 1, -2, -3, -6, -3, 0, -3, 5, 4, 7, -5, -3, -2, -6, -10, 1, 1, 4, 3, -1, 1, 3, -3, 3, 2, 2, 5, 0, 0, 1, -2, 1, 5, 4, -1, 3, 2, 1, 7, 0, 1, -8, 8, -1460, -896, -5, -1, -3, 2, -1, 2, 3, 3, 1, 3, 9, -3, -4, -6, 11, -1236, 982, -8, 0, -17, 3, -10, 3, -5, 4, -14, 6, 7, 1, 26, -5, 21, -8, 2, -3, -2, -1, 26, -1222, 919, 5, 1, -4, -2, 2, -1, -3, -2, 1, -1, 6, 1, 6, 4, -6, 0, 9, 7, 1, -2, 8, -1, -2, -3, 2, -1, -11, -6, -5, -1, -13, -1, -3, 3, -1, 5, 2, 4, 11, 13, 7, 4, 2, 0, 1, -5, -3, -10, -12, -6, 14, -3429, 1273, 12, -1, 8, 2, 18, -7, 17, -1, -3, -3, -10, 0, -7, -4, -3, 4, -20, 6, -16, -2, -3, 3, 1, 4, 6, -1, 12, -3323, 1208, 8, -2, 1, -5, 2, -3, -10, -1, -1, -2, -20, 5, -6, 4, 12, 0, 1, 2, 7, 2, 6, 0, 12, -3270, 1100, 2, -4, 6, -3, -5, 2, -5, -2, -9, -1, -11, -4, -4, 0, -2, 3, 8, 7, 14, 3, 6, -1, 16, -1545, 369, 18, -6, 3, -5, -6, -1, -7, 2, -2, -2, -3, 1, -2, -4, -3, 3, -8, 1, -6, 5, -5, 1, 0, 3, 2, 2, 7, 1, 12, -1, 9, -1323, 369, 10, -1, 1, -3, -7, -5, -25, 0, 1, 4, -2, 3, 2, 3, 20, -1, 38, -3058, 1156, 0, -1, 9, 2, -1, -3, 6, -2, -4, -3, -11, 1, -1, -1, 4, 0, 2, -2, -21, -6, 2, -2, -6, -4, -2, 1, 5, 4, -6, 0, 1, 2, -4, 1, -3, -1, 3, 0, 1, -2, -3, -2, -7, 9, 3, 4, 9, 2, 8, -7, -3, 7, 3, 0, -4, 3, 1, 1, 3, 0, 4, -2, 6, 1, 1, 2, -2, 1, 2, 0, 6, -1, -1, -2, 15, -3048, 1167, 2, 1, 7, -2, -3, -3, -3, 2, -1, -2, -5, -1, 0, 1, -8, -3, -9, 2, 9, 4, 4, 0, -2, 2, 5, 1, 4, -2, 11, -2620, 1110, -4, -6, -4, 2, -1, 2, -6, -5, -2, 4, 4, 5, 0, 5, 8, 2, 5, -4, 0, -5, 33, -2671, 1127, 7, -1, 2, -2, 0, -2, 10, -4, 9, -8, -7, 2, -3, -3, 5, 1, 5, -4, -1, -2, 4, 0, 0, -9, -4, 0, -3, 3, -4, 1, -1, 4, -2, 0, 0, -2, -2, 0, -6, 6, 3, 1, -3, 2, 1, 2, -5, 0, -8, 4, 6, 0, 3, 2, -2, 3, -8, -2, 4, 4, -1, 1, 1, 3, 12, -2667, 1140, 7, -1, 1, -5, -2, -2, -6, 5, 4, -6, -7, -2, -3, 1, -1, 6, -6, 4, 3, 1, 10, -1, 18, -2699, 1147, 6, -12, -1, -11, -6, 6, 3, 3, -3, 0, -3, 1, 0, 2, -4, 0, 3, 5, -3, 1, -2, 3, -4, -4, -3, -1, 1, 2, -1, 4, 7, 5, 10, -4, 16, -2694, 1163, 9, 0, 9, -10, -8, 8, -2, 0, 1, -3, 6, -6, 0, -3, 1, -2, -11, -6, -3, 2, 2, 7, -3, 3, -3, 9, -3, 5, 5, -4, 20, -2715, 1165, 3, -2, -2, -2, 2, -1, 5, 2, 8, -2, 0, -4, -8, -1, 7, -1, 3, -2, -2, -2, -12, 3, -3, -5, -4, 1, -4, 4, -9, 6, 5, 5, 3, -2, 1, 2, 7, 1, 9, -2571, 1059, 1, -9, -4, -4, -1, 9, -3, -2, -6, 7, 3, 6, 8, -4, 2, -3, 20, -2653, 1083, 2, -2, 5, 1, 3, -3, 0, -2, -8, -4, 7, 1, 1, 7, 10, 2, -5, -9, -2, -9, -10, -1, -5, 2, 2, 1, 4, 0, -8, 3, -4, 6, -1, 4, 1, 3, 8, 0, 17, -2635, 1064, 2, -2, 0, -4, -6, 0, 10, -4, -3, -2, 3, -4, 4, 0, -1, -2, 3, 0, 1, -2, -2, -1, -19, 13, -2, 2, 2, 2, -8, 3, 16, 1, 28, -1276, 929, 2, 2, 11, -3, 20, 2, 3, -2, -11, -4, 0, -3, 1, -1, -1, 0, -5, -1, -4, 2, 2, 1, -3, 2, 1, 2, -5, -2, 2, 0, -1, -1, -9, 2, -3, 2, 1, 1, -7, 0, -1, 4, -5, 1, 1, 2, 7, 6, 0, -3, -2, -2, 6, -7, 14, -1450, 820, -2, -2, 2, 0, 4, 2, 8, 1, -26, -8, -14, -2, 2, 2, -4, -1, -1, 1, 10, 5, 18, 2, 8, 3, -5, -3, 34, 3038, -86, 4, 2, 6, -3, -1, -9, -2, -3, -5, -1, 0, -1, 3, -6, -1, -2, -5, -2, -7, 0, -5, -7, -16, -7, -16, -1, -5, 4, -6, 0, -15, 9, 2, 4, 11, -1, 7, -2, 10, 2, 2, 1, 3, 9, 1, -1, -2, -5, 3, -4, 6, 1, 5, -1, 4, 2, 8, 9, 6, 1, -2, 12, 1, 2, 6, -2, 18, 2546, -168, -8, -6, -8, -4, -22, -8, -8, -5, -11, -12, -12, -4, -5, 2, 2, 3, -2, 3, 2, 7, 6, 5, 18, 8, 6, 6, 12, 3, 16, 1, 7, 3, 7, -2, 51, 2901, -816, 5, 1, 20, -8, 8, 1, 3, -1, 0, 2, 3, 1, 9, 0, 3, 3, 5, 0, 2, 1, 5, -1, 2, -2, 1, -25, -1, -1, -2, 4, 0, 2, -4, -6, -2, -8, 2, -10, -4, -1, -3, 4, 2, 0, 1, 1, -5, 2, 0, -3, -2, -1, -3, 5, 1, -3, -2, -5, -2, -1, -3, 2, 2, -3, -5, -6, -6, 2, -10, -1, -1, 3, 4, 2, -7, 0, -7, 7, -5, 8, -1, 6, 5, -5, 1, 3, -3, 4, -2, -1, 0, 4, -10, 12, -2, 8, 1, 7, 7, -3, 20, 1931, 1622, 4, -3, 22, -4, 0, -1, -15, -2, -1, -1, 7, -5, -5, -1, -52, -2, -18, -3, -40, 5, -2, 2, 26, 5, 8, 4, -13, 0, 15, 5, 30, 2, 6, 2, 13, 1, 15, -4, 29, 1953, 1603, 7, -3, -7, -3, -1, -1, 1, -1, 8, 3, 6, 0, 5, 3, 14, -1, 15, -4, -5, -3, -2, -7, -13, 0, 15, -4, 2, -2, 1, -1, -10, -2, -31, -1, -22, 4, -22, 0, -3, 2, -11, -1, -7, 2, -9, 5, -23, 2, 39, 12, 6, -1, 4, 1, 43, 1, 32, 2058, 1585, -10, -8, 11, 4, 17, 2, 6, -3, 7, -1, 0, -1, 14, -2, 3, -3, 0, -3, -11, -3, -35, -2, -4, -1, -32, 0, -22, -5, -16, 2, 14, 6, 8, 8, 11, 1, -2, 3, 4, 1, 0, 2, 10, 3, 1, 2, 5, 0, 3, -2, 5, 0, -1, 2, 4, 2, 13, -2, 1, -1, -4, -1, 43, 2801, 1517, 7, -1, 3, -3, 5, 0, 3, 1, 1, 5, 10, 4, 23, -6, 11, -1, 10, 1, 33, -6, -11, -3, -1, -1, 3, -2, -18, -4, -17, 1, -7, 3, -2, 4, 1, 2, 5, 2, -1, 1, -13, 0, -4, -1, 2, -5, 8, -5, 11, -4, -14, -3, -9, 4, -35, -3, -11, 2, -7, -5, -5, -1, -20, 3, -22, 9, 0, 2, 6, 0, -2, 4, 1, 4, 9, 0, -4, 3, 2, 2, 24, 4, 25, -7, 11, 2844, 1478, 23, -7, 2, -2, 0, -4, -37, 1, -19, 3, -15, -2, -4, 1, 14, 2, 14, 7, 22, 1, 16, 2936, 1507, 14, 2, 19, -1, 1, 0, -1, -3, 3, 0, 30, -1, 9, -2, 5, 1, -4, -5, -15, -2, -31, 0, -43, 8, 6, 7, 6, -1, 1, -3, 90, 3465, -699, 4, 2, 0, -2, 13, -4, 1, -3, 3, 1, 5, -7, 1, -4, -4, 0, 8, -10, -1, -4, 1, -2, -2, -5, 12, -3, 2, -4, 3, 0, -1, 10, -2, 3, 1, 1, 5, -5, 1, 0, 5, -14, 2, -2, -1, -1, 1, -1, 23, -7, 6, 2, 4, 4, 5, 3, 5, 0, 6, -3, -3, -5, -3, -12, -5, -3, -2, -11, -2, 3, -6, 1, -8, -3, -3, -3, 0, -4, 3, -2, -5, -10, -17, -21, -14, -8, -3, 4, -5, 0, -1, 4, -2, -2, -2, 0, 10, 14, 2, 6, -1, 2, -4, 5, -21, 9, -4, 4, 2, 3, 14, 6, 3, 12, 3, 5, -1, 2, 3, 2, -4, 7, 0, 2, -3, 5, 1, 0, 2, -2, 4, 2, -3, 3, -7, 0, -5, 9, 4, -2, 1, 2, -2, 2, 1, 3, -3, 2, 0, -2, -4, 3, -3, 4, 0, -2, 5, -7, -1, -1, -14, 17, 5, 5, -5, -4, -6, 6, 2, 4, -10, 11, 7, 0, -2, -2, 6, -8, 111, 3462, -826, 3, 0, 14, 8, -3, -7, 4, 4, 0, 1, 6, 0, -5, -5, 6, 3, -1, -3, -5, -4, 2, -2, -1, -2, 4, -2, -15, -15, -7, -10, -12, -5, 3, -2, -4, -2, 3, 0, 2, -3, 5, -2, 0, -4, -11, 1, 2, 2, -2, 0, -4, -2, -5, 3, 3, -4, -19, -7, 1, -1, -3, -12, -3, 0, 3, -2, -1, -1, -3, -3, -5, -10, 2, -3, -9, -3, -13, -11, -12, -2, -7, 2, -7, -1, -3, 4, -8, 1, -6, 4, -4, -2, -10, 0, -3, 2, 4, 4, -3, -2, -2, 0, 1, 3, -4, -1, 0, 3, 10, 2, -4, 1, 4, 2, -5, 0, 1, 3, 2, 0, -1, 2, 6, -2, -1, 2, 3, 0, -4, 2, 0, 2, 2, 1, 2, -1, -2, 2, 5, 3, 1, -2, 0, 3, 5, 3, 2, 1, 2, -1, -1, 3, 10, 8, 14, 5, 3, -1, -1, 2, 14, 5, 0, 2, 1, 0, -1, 0, 8, 6, 3, -1, -2, 2, 3, 1, 3, -1, -2, 2, 3, 1, 2, -2, 0, 2, 4, 5, 2, -3, 0, 3, 5, 5, -1, 1, 5, 12, 5, 2, 4, 3, 4, 12, 2, 4, 8, 5, 6, 0, -4, -1, -1, -2, 1, -2, 5, -2, 2, -9, 67, 2520, 186, 4, 0, 0, -3, 2, -4, 0, -2, -3, -5, 4, -2, 2, -6, 0, -7, 2, -3, 1, -9, -3, -5, -5, -3, 0, -11, -8, 21, -2, -2, -6, -11, 4, -5, 1, -9, -6, -8, -2, 3, 0, 6, -4, -4, -2, 1, -15, 7, -2, 3, -2, 12, 4, 8, -5, 5, -6, 3, -3, 0, -2, -8, -4, 3, -2, 3, -2, -3, -3, 0, -1, 3, -4, 1, -2, -2, -7, -14, -2, 0, -3, 2, 3, 6, 2, 9, 2, 3, 3, 2, 10, 2, 4, 7, 5, 1, 2, 3, 5, -2, 3, -3, 1, -5, -2, -3, 8, 4, 4, 7, 4, -2, 3, 1, 2, 8, 6, -2, 1, 4, 6, -1, 1, 3, -3, 10, 1, 2, 9, -5, 2, -4, 76, 2422, 372, 15, -6, 4, 1, 2, 3, 2, -1, 1, -3, -2, -5, -1, -8, 5, -9, 2, -2, -7, -18, -11, -5, 0, -6, -4, -7, 6, -11, -1, -3, 2, -9, 3, -3, 6, -1, 2, 1, -2, 3, 6, 3, 3, 0, 6, -2, 3, -9, 3, 0, 1, 2, -1, 3, 1, 1, 10, -4, 0, -3, -5, -1, 5, -8, 0, -3, 7, -1, -2, -10, -3, 3, 1, 4, -6, 0, -7, 3, -3, 8, -6, 3, -5, 6, -3, 0, 1, -5, 3, -5, 1, -3, -2, -1, -4, 6, -12, 9, -6, -2, -3, -4, -5, 1, -5, 4, -2, 0, -2, -2, -1, 8, 6, 6, 1, 3, -7, 5, 0, -8, -3, -1, -4, 7, -3, 1, -4, 20, -3, 3, 0, 5, 2, 2, 6, -6, 4, 1, -1, 11, 2, 6, 1, 9, -2, 5, 5, 17, 10, 2, 169, 2669, -15, 10, 0, 3, -2, -1, -3, 4, -7, -3, -7, 2, -12, 5, -11, 1, 5, 3, 1, 1, -8, 3, 1, 1, -6, 4, -3, 8, 0, 7, 7, 3, 5, 5, 3, 3, 7, 13, 3, 2, 1, -1, 4, 16, 7, 38, -17, 16, -2, 3, -3, 9, -1, 27, -11, 19, -5, 11, -7, 9, -1, 12, -10, 5, -1, 8, -8, 0, -12, 26, -10, 7, -1, 8, -7, 0, -8, -14, 0, -3, -4, 6, -11, 10, -9, 8, -4, 2, -9, 4, -3, 3, -7, 12, 0, 1, -9, 15, -4, -5, -2, 2, -4, 10, -4, 10, -1, -4, -2, -4, 1, 1, -3, 3, -1, -7, -3, -6, 1, -5, 5, -40, 6, -4, 3, -3, 5, -8, 5, -1, 3, 0, 4, -2, -1, -4, 3, -12, 17, -21, 6, -3, 3, -7, 2, -1, -3, -6, -1, -5, 2, -5, 4, 6, -10, -2, 0, 1, -1, -1, -1, -7, 1, 2, -4, -10, -2, -12, 0, -3, 3, -3, -1, 3, 0, 2, -3, 7, 0, 6, -2, 6, -6, -1, -4, -14, -8, -8, 4, -13, -1, -4, 1, -5, -1, -7, 5, -16, 15, 2, 6, -3, -4, -11, -2, -3, 4, -6, -5, -2, 2, 5, 11, -7, 7, 9, 1, -7, 1, -5, 4, 5, 2, -8, 10, -3, 8, 2, 2, -4, 1, 3, 2, -5, 0, -1, 5, -15, 10, -2, -1, -12, 4, -12, 5, -16, 2, -9, 5, -1, 2, 0, 3, 4, 0, -13, 0, -2, 3, -4, 0, -5, 6, 0, 5, 3, 4, -3, -1, -1, -5, -3, -1, -2, -10, -3, -3, -6, -1, -4, 8, 2, 3, -2, 5, -8, 7, -7, 2, -1, 1, 6, 2, 9, -2, 7, 6, 3, 1, 10, -3, 1, 3, 3, 1, 0, 2, -2, 0, 2, 4, -19, -3, -13, 0, -6, 5, -1, 9, -13, 3, -6, 0, 4, 5, 1, 6, 11, 3, 7, 5, 7, 2, 7, -1, 12, -7, 101, 2498, 20, -9, -11, -14, -3, -10, 1, -5, 3, -40, -1, -8, 2, -5, -2, -3, -4, -4, -9, 1, -7, 4, -6, 5, -4, 3, -6, 8, -1, 2, 1, 9, 10, 3, -2, 4, 0, 7, 4, 12, 0, -1, 2, 6, 2, 5, -2, 1, -3, -1, -4, -3, 0, -4, 3, -3, -1, -13, -13, -8, -3, -4, -4, -6, 0, 5, -5, 3, -2, 7, -10, 4, -3, 2, -6, -2, -2, -1, -6, 7, -6, 2, -4, 3, 1, 0, -7, -3, 1, 0, -1, -12, -3, -1, -6, -9, 2, -2, 3, 2, 10, -6, 4, -8, 8, 3, 7, 0, 8, -3, 2, -5, 0, -8, -6, 4, -15, -2, -8, 1, -10, -2, -11, 3, -9, -10, 0, -5, -2, -3, 2, -4, 6, 5, 16, 0, 9, -2, 6, -1, 5, -11, 0, -1, 4, 0, 7, -1, 5, 6, 4, 1, 7, 3, 4, 0, 11, 4, 10, 4, 4, 3, -3, -3, 15, 3, 2, -1, 5, 9, 14, 3, -2, 4, 0, 5, 8, 5, 2, 6, -2, 4, -4, 17, -1, 8, -3, 4, 2, 16, -2, 9, 3, 14, 14, 3, -1, 2, -3, -7, -10, 49, 2147, -120, 6, -4, 14, -2, 7, -10, 12, -1, 4, 1, 19, -3, 8, 11, 2, -1, 5, -5, 7, 1, 11, -5, 9, -1, 2, -5, 3, -2, 0, -5, 4, -2, 10, -1, 11, 1, 7, -3, 0, -12, 4, -6, 0, -1, -27, 9, -11, -2, -24, 2, -18, 3, -15, 6, -11, 3, -11, 1, -6, -3, -5, 0, -18, 7, -17, 2, -1, 2, 2, 4, -11, 4, -14, 0, 0, 2, 2, 2, 3, -3, 3, 7, 3, 0, 1, 7, 4, 4, 16, -4, 3, 2, 1, 2, 6, -2, 79, 1930, 105, 7, 0, 14, -1, 7, -6, 2, -5, 5, -5, 1, -6, 29, -18, 16, -20, 7, -5, -1, 6, 4, 0, 5, -5, 4, -6, 6, -2, 6, -5, 3, -7, 3, -3, 11, -4, 2, -3, -1, -2, -9, -4, 7, 2, 9, 4, 6, -4, 3, -5, -7, -5, -1, -3, 2, -2, -1, -3, 2, -3, 3, -3, 14, -3, 2, -15, 7, -6, 0, -3, -4, -4, 0, -3, 6, 5, 9, -1, 4, -2, 9, -12, 0, -2, -4, -8, 2, -5, -2, -6, 1, -17, -3, -16, -3, 0, -5, 5, -5, -4, -9, 5, 1, -8, -2, 0, -15, 16, -26, 19, -8, 11, -11, 9, -14, 18, -1, 6, -7, 13, -4, 9, -9, 11, -4, 7, -10, 6, -7, 23, -4, 7, -18, 10, -2, 10, -4, 3, -9, 12, -3, 2, -7, 2, -20, 21, -5, 9, 2, 6, 9, 0, 8, -6, 7, -1, 154, 2336, 134, 0, -2, 2, 1, 5, 6, 2, 0, 1, -5, 6, -4, 2, -3, -2, -3, 0, -5, -2, -1, 10, 3, 2, -4, -3, -1, 0, -2, 8, 2, 3, -1, 2, -3, 13, -5, 0, -3, -2, -2, -10, -3, -8, 1, -1, -3, 7, -7, 0, -2, -11, -3, -6, 2, -4, -4, -1, -1, 7, -8, -3, -1, -3, 2, -1, -2, -8, -1, 6, -3, 0, -5, 5, -3, 1, -2, -2, 0, 3, -1, -1, -1, 3, -2, 5, -9, 0, -2, -5, -3, 6, -7, 18, -14, -2, -2, -7, -2, -7, 1, -6, 5, 1, -4, -4, -3, -5, -10, -1, -11, 2, -9, -6, -4, -7, -5, -2, 0, -1, 3, 0, -6, -9, -9, 2, 0, 0, -5, -2, -2, 5, -1, 0, -4, 0, -2, -5, -1, 0, -1, 2, 0, -1, -6, -4, -2, 2, -3, -6, -9, -25, -11, -1, 1, -2, 14, -2, -2, -2, 1, 0, 4, -2, -2, -3, 1, -3, -2, -5, -1, -1, 1, -1, 4, -5, -1, -6, 6, -2, -5, -4, -2, -3, -2, -6, 2, -9, -5, -1, 10, -2, 3, -2, -1, -5, 0, -8, -2, -2, 1, 1, 2, -4, -2, -3, 2, -6, -1, -3, 19, -3, 3, 2, 6, -1, 5, -6, 7, -8, 2, -1, 2, 2, 2, -4, 4, -1, 4, 3, 6, -6, 6, -1, 9, 1, 7, 4, 2, -3, 0, 2, 5, 6, 8, 5, 3, 4, -6, 10, -1, 17, -6, -3, 2, 0, 3, 2, 2, 2, 8, -1, 5, 1, 1, 4, -1, 1, 7, 30, 8, 18, 22, 2, 6, 9, 2, 11, 7, 1, 0, 0, -2, 8, 1, 3, 5, -3, 1, -1, 3, 4, 4, 3, -1, 3, 1, 5, 11, 7, 7, 5, 10, 2, -1, -1, -5, 61, 1355, 1525, -128, -19, -13, -5, -8, -1, 4, -2, -8, -3, -7, 0, 0, -2, -2, -1, -8, 2, -4, -4, -10, 0, 2, -4, -1, -1, -3, -2, -14, -3, 2, -3, -2, -2, -9, 2, 5, -4, -12, -6, -6, -1, -33, 3, -14, -2, -3, 3, 1, 1, -9, 4, 18, 4, 14, 9, 16, 2, -10, 1, -1, 2, 18, 6, -10, 1, -4, 2, 2, 1, 13, -1, 7, 3, -1, 2, 15, 0, 4, 3, 6, 2, -1, 1, 17, 4, 23, 3, 5, 2, 13, -1, 2, 1, 0, 3, 3, 1, 35, -1, 30, 3, 26, 4, 6, 3, 16, 3, 16, 2, 17, -1, 9, -5, -1, -3, -15, -5, -8, -1, 49, 1106, 1466, 23, -2, -5, -3, -2, -5, -8, -1, -2, -3, -4, -1, -1, -3, 3, -4, -4, -5, 23, -17, 23, -7, -9, -3, -15, 3, -3, -1, 6, -2, -2, -1, -6, 2, -7, -1, -2, 2, -13, -1, -8, 2, -1, -1, -18, 2, -6, 1, 4, 1, 0, 3, 11, 1, -11, 5, -4, 0, -2, 1, 2, 3, -32, -1, -4, 1, -3, 5, 0, 3, 3, 2, 6, 2, 7, 0, 7, 3, 6, 7, -7, 2, 7, 3, 9, 0, -2, 1, -1, 3, 1, 2, 31, 4, 10, -2, 60, 2855, 1088, 5, -5, -2, -7, 7, -12, 2, -5, -1, -7, -3, -5, 1, -8, 2, -7, 3, -3, 7, -23, 11, -22, 7, -7, 0, -4, -2, 3, -11, 9, -6, 1, -13, -2, -11, -23, 0, -6, 4, -6, 4, -3, 5, -10, 6, -1, 2, -8, -3, -6, -3, 10, -14, 3, -4, -3, -6, -13, -3, 2, -2, 9, 4, 14, -2, 9, 5, 8, -1, 6, -6, 9, 6, 16, 0, 13, -2, 9, 3, 7, 0, 4, -2, 5, -8, 6, 2, 1, -3, 3, 0, 6, 4, 11, 0, 11, 6, 3, 3, -2, 5, 1, 1, 2, -2, 1, 4, 1, 0, 5, -7, 8, 4, 0, 3, 2, 1, 0, 47, 2876, 882, 18, -3, 13, 8, -4, -10, 0, -4, 4, -7, 10, 2, -7, -4, -12, -4, -14, -1, -5, -1, -10, -10, -4, -8, -28, 12, -9, -1, -8, -4, -6, 4, -4, 0, -3, -2, 0, -3, 4, -3, 4, -1, 8, -6, -3, -1, -7, 1, -5, -6, -5, -2, -2, 1, -1, 3, 2, 6, -1, 3, -4, 5, 0, 6, 12, 7, 1, 2, -2, 5, 15, -2, 5, 2, 0, 7, 5, 7, 2, 10, 1, 4, -4, 9, 1, 5, 6, 2, 19, -17, 18, -11, 126, 2825, 827, 4, 1, 0, -14, 7, -8, 4, -10, 0, -7, -2, -7, -5, -2, -2, -5, -2, -7, -7, -1, -3, -4, 1, -21, -5, -7, -4, -10, 6, -11, -4, -1, -4, -3, -2, -6, -9, -6, -2, 1, 1, 7, 5, 6, -2, 1, -3, 0, -4, -5, 2, -3, -1, -2, -5, 3, -4, 0, -2, -3, -1, -6, -4, -4, -3, 1, 1, 5, 2, 1, -4, 2, -2, 0, -8, -10, -13, 1, -10, -1, 5, 2, -1, 1, -4, 0, -2, 2, -1, -3, 0, 7, -2, 0, -2, -1, -3, -6, 7, -5, -1, -3, -10, -2, -9, -13, -4, -1, -5, 1, -6, 9, -1, 6, 4, 2, 2, 4, -7, 1, -6, 2, -10, -1, -6, -3, -16, -5, -10, -1, -5, 2, -2, -1, -3, -9, -8, 4, -10, -2, -4, 1, -3, 0, 0, 5, 2, 3, 7, 0, 18, 12, 9, 8, 4, 2, 7, 1, 3, -2, 12, 1, 24, 5, 1, -1, 0, -2, 2, -1, 7, -1, 4, 2, 4, 3, -2, 5, 1, 2, 13, 13, 0, 9, 3, 4, 9, 2, 1, -1, -9, -7, 2, -1, 0, -4, 5, -2, 5, 4, 16, 5, 7, 5, 5, 8, 10, 6, 2, 7, 6, 8, 5, 14, -1, 5, -5, 1, 3, 2, 2, 5, -2, 6, 1, 2, 7, 4, 2, 8, 5, -1, 2, -7, 4, 2, 3, -1, 2, 2, 1, 4, -9, -1, 0, 2, 3, 5, 6, -3, 27, 2687, 685, 6, 0, 1, -8, 1, -1, -7, -4, -4, -7, -5, 4, -6, 1, -7, -3, -6, -10, -4, -2, -3, 0, 1, 3, -4, 0, -1, 3, 1, 5, -2, 1, 0, 2, -7, -2, 12, 7, 3, 6, 3, 2, 5, -3, 8, 1, 0, 5, 7, 2, 8, -2, 56, 2624, 672, 3, -1, 5, 2, 2, -1, 0, -2, -3, -5, 7, 0, -1, -3, 3, -4, -7, -9, -6, -21, -6, 1, 1, -4, -8, -5, 2, 5, -2, 7, 2, 0, 0, 2, -3, 0, -2, -3, 0, -3, 2, -3, -1, -1, -8, 2, -1, 2, 3, 1, 0, 3, -2, 3, 0, 7, 4, 2, 5, 8, -3, 1, 1, 4, -3, 5, -3, 2, -2, -2, 1, -5, 3, 0, 0, -3, -6, 1, -6, -4, 2, 4, -3, 3, 0, 3, 3, -3, 3, -1, -2, 3, -6, 5, 0, 2, 5, -1, 0, 3, 10, 4, 3, 4, 4, 2, 5, -2, 5, -5, 16, 2420, 452, -2, -4, -1, -10, -2, 1, -3, 8, -6, 4, -4, 11, 1, 11, 18, 28, 11, 5, 7, -7, -3, -3, 1, -5, -5, -10, -4, -18, -8, -11, 19, 2218, 400, 2, -7, -4, -2, -3, -5, -4, -11, -8, -5, -1, -2, -4, 0, -2, -3, -4, -1, -16, 7, -1, 15, 13, 9, -2, 0, 1, 3, 19, 3, 8, -1, 1, 3, 5, -3, 27, 1600, 196, 5, 0, 9, -9, 10, -14, 1, -3, 2, -1, 2, -7, 8, -16, 0, -8, -4, -9, -7, -5, -11, -4, -10, 0, -3, 3, -5, 14, -3, 27, 1, 2, 0, -5, 1, 0, 3, 17, 3, 6, 0, 8, 7, -2, -4, 2, -4, 1, -2, 2, 1, 1, 80, 991, -249, 8, -12, 5, -20, 1, -14, 4, -8, 1, -5, -2, -5, -4, -6, -4, 3, -2, 7, -5, -1, 1, -12, 3, -3, 0, -5, -2, -4, 0, -2, -3, -3, -3, -6, 1, -13, -3, -9, -29, -82, -7, -28, -7, -19, -3, -4, -6, -3, -12, -2, -13, -6, -8, 0, -6, 4, -9, 2, -6, 5, -3, 7, -5, 7, 1, 18, -3, 6, -3, 4, -3, 10, 1, 9, 4, 12, 6, 3, 12, 26, 1, 9, -4, 8, 0, 6, -4, 9, -1, 18, 8, 14, 2, 10, 8, 1, 6, 4, 3, -2, 5, 1, 2, 4, 9, 1, 5, -4, 1, 1, -2, 4, 2, 4, 10, 6, 2, -5, 1, 0, 0, 6, 5, 8, 2, 1, 1, -6, 5, 7, 4, 0, -3, 2, -1, 4, 5, 8, -2, 3, 1, 3, 2, 1, 4, -2, 11, 9, 2, 8, -2, 8, 3, 0, 5, 7, 7, -7, 7, 1004, 897, -2, 0, -2, 2, 0, 2, 2, 1, -1, -3, 3, -2, 4, 1006, 899, -1, 1, 2, 2, -1, -3, 13, -3181, -1596, -25, -1, -31, 3, -37, 5, -10, 3, -2, 1, 4, 5, 17, 6, 17, -1, 54, -13, 13, -6, 1, -1, -1, -1, 15, -1407, -1594, -21, 1, -6, 2, -2, 2, 3, 4, 4, 2, 18, 5, 61, 11, 9, 1, 6, -2, -50, -16, -9, -5, 1, -1, -2, -2, -12, -2, 40, -904, -1576, 30, 0, 3, -2, 12, -12, 0, -2, -2, -6, -4, -2, -10, 0, 6, -2, -2, -2, -113, -9, -11, -3, -88, -1, -4, 2, 0, 4, 6, 1, 13, 8, 7, -1, 12, 2, 3, -2, 22, 7, 17, 6, 1, 1, -2, 2, -7, 1, 5, 4, 0, 3, 5, 2, -3, 1, 5, 5, 21, 10, 45, 5, 17, -1, 28, -4, 16, -5, -1, -5, -2, -1, -25, -2, -3, -2, 3, 0, 26, -1195, -1607, -2, -8, -15, -4, -41, 2, -6, 2, -4, 3, -18, -1, -4, -2, -50, 9, 7, 2, 8, -4, 87, 1, 9, 2, -8, 1, -2, 1, 0, 3, 8, 0, 1, 0, -2, 2, 15, 3, 15, -1, 3, -1, -2, -5, 10, -2, -5, 0, -4, -3, 72, -1401, -1384, -1, -2, 8, 0, 6, -6, 6, -10, 11, -10, 2, -4, 3, -2, 1, -18, -6, -7, -12, -6, -1, -2, -27, -2, -7, 1, -29, -1, -9, 1, -6, 4, 7, 2, 38, -1, 13, 2, -7, 2, -17, -3, -5, 1, -5, 3, 17, 1, 5, 3, -20, 2, -9, 3, -14, -5, -17, 1, 5, -3, -9, -3, -9, 2, -7, 0, -12, 4, 1, 4, 5, 2, 14, -2, -1, 4, 3, 1, 16, -4, 2, 1, -4, 3, 3, 2, 17, -2, 8, 1, -16, 3, -1, 1, 7, 2, 20, -2, 10, 3, 16, 1, 11, -4, 1, 4, -1, 1, -21, 2, -6, 3, 3, 2, 14, 4, 15, -1, -15, 5, -15, -1, -13, 3, -3, 3, 4, 8, -1, 2, -8, 4, 2, 4, 4, 1, 29, 3, 6, -3, 1, -5, 65, -1383, -1053, 7, 1, 3, -1, 8, -9, -4, 1, -1, -3, 0, -1, 7, -1, 3, -5, 14, -10, 21, -10, 10, -2, 11, -1, -3, -4, -2, 0, -21, -3, -9, 3, -25, 2, -18, -2, -8, 1, -4, 3, -7, -2, -5, 1, -4, -1, -19, 4, -9, 0, -1, 1, 3, 2, 5, -1, 3, 2, 6, -1, 6, 2, 2, 0, 0, -3, 8, -1, -11, 9, 0, 4, 4, 2, -1, 1, 3, 2, 3, -7, -5, 0, 2, -3, 6, -3, 0, -1, 5, -1, 5, 2, 8, -3, 1, -2, 5, 2, -19, 7, -3, 4, 1, 4, 15, 4, -1, 3, -7, 0, -9, -1, -5, 4, 1, 3, 5, 2, -5, 4, 4, 1, 5, -2, 9, 6, 7, -3, 71, -1637, 463, 12, 0, 2, -2, 10, 1, 6, -3, 11, -1, -1, -1, 12, -9, 11, -1, 21, -11, 3, 0, -2, 2, 2, -1, 7, -4, -4, -1, 2, -2, 3, 2, 5, -4, 0, -1, 2, 0, 14, -4, 7, -1, 2, -2, -1, -2, 1, -1, -3, -1, 1, -2, 16, -1, 8, -5, 7, -2, 0, -3, -2, -1, -8, -1, -9, -3, -1, 2, -3, -2, -17, 2, -31, -3, 3, 5, 9, 6, -3, 5, -17, 2, -8, 6, -2, 7, -3, 4, -12, 0, -18, 5, -5, 5, 0, -1, -11, 0, -3, 4, -2, -3, -11, 2, -5, 4, 8, 2, 0, 2, -3, 1, -18, 1, -13, -10, -10, -1, -3, -4, -9, -3, 0, 3, -7, -2, -1, 1, 11, 3, 0, 7, 6, 5, 16, 6, 23, 5, 5, -1, 42, 418, 1605, 13, 0, 15, -4, 3, 3, 0, 4, 11, 1, 6, -1, -4, -4, 12, 0, 14, 3, 29, -4, 20, 0, 6, -2, 1, -3, -24, -6, -7, -4, -18, -1, -16, -3, -21, 1, -4, 2, 3, 1, -40, 0, -19, 3, -4, 1, 1, 0, 15, 1, 6, 2, -37, 0, -12, 2, -2, 2, 12, 2, -19, 2, 18, 1, 11, -2, 4, 1, -4, 1, -3, 3, 11, -2, 1, 2, -4, 2, 15, -1, 11, -3, 112, 336, 1598, 8, 1, 13, -3, 2, -2, -5, -3, 1, -1, -2, -2, 15, 4, 8, -3, 0, -3, -2, -1, 8, -2, 13, 0, 3, -2, 5, 2, 9, -1, 3, -1, -5, -1, 18, -5, -34, -3, -11, -4, -4, -4, 1, -2, -11, -1, -2, -7, -2, -4, -8, 0, -14, -9, 2, -2, -5, -3, 1, -3, -7, -1, -23, 6, -8, 4, -16, 3, -6, 3, -1, 2, 8, 2, 6, -1, 4, 3, 43, 2, -3, 2, -56, -3, -6, 2, -2, 4, 5, 1, 7, -2, -1, 1, 29, 4, -1, 1, 3, 1, 24, 0, 3, 1, -7, 0, -7, 2, 7, 3, -17, -3, -11, -1, -3, 3, 3, 3, -8, -2, -6, 1, -5, -1, 1, -1, -1, -2, 4, -2, -11, -3, -19, 0, -18, 7, -8, 1, -2, 2, 2, 2, -10, 2, 21, 0, -8, 2, -2, 2, 4, 2, -2, 1, -8, 0, 0, -2, -2, -1, -6, 0, -9, 7, 1, 3, -2, 2, 3, 1, 6, -2, 11, 2, 12, -2, -2, 2, 2, 0, 9, 0, 19, 1, 4, -1, -2, -2, -15, 0, -10, -3, 16, 1, 1, -2, 11, -3, 2, 1, 0, 4, 11, 4, 9, -3, 14, -10, 12, -3, -10, 10, 0, 4, 5, 4, 0, 2, 3, 1, 11, -3, 20, 193, 818, 3, -8, -3, -5, 1, -5, -3, -17, -10, 2, -2, -6, -6, 0, -5, 5, 0, 6, 3, 7, -3, 1, 1, 8, -5, 7, 0, 4, 10, 1, 11, 7, 7, -5, -1, -1, 2, -1, 19, 190, 856, 1, -13, -7, -15, -8, 4, 2, 2, -4, 1, 1, 4, -3, 0, 2, 3, -2, 1, -1, 1, 2, 2, -2, 1, 5, 5, 7, 3, 3, -1, 1, 6, 2, 0, 1, -4, 24, 312, 764, -7, -8, -3, -7, 4, -8, -4, -4, 0, -3, -12, 2, -7, 6, -5, 0, -15, 8, -10, 2, -4, 4, 2, 5, 4, 3, 3, -3, 5, 3, 4, 0, 9, -4, 14, 1, 6, 2, 6, 0, 8, 3, 3, -1, -1, -1, 18, -1055, 1399, 14, -3, 3, -4, -4, -2, -30, -5, -12, 3, 11, 1, -4, 2, -18, 1, -3, 2, 2, 5, 10, 0, -9, 2, -2, 2, 3, 2, 7, 1, 21, -2, 11, -5, 46, -2544, 1013, 34, -7, 13, -15, 20, -9, 7, -10, 1, 2, 1, -1, 2, -5, -3, 1, -2, -3, -26, 7, -6, 3, 6, 5, 1, 3, -3, -4, -11, -1, -7, 3, 4, 2, -4, 2, -2, -1, 0, 3, -12, 0, 0, 4, 8, 1, -8, 1, -3, 4, -4, 1, -4, -1, -3, 5, -2, -2, -2, 2, -8, 0, 0, 3, -2, 1, 1, 2, 5, 1, 3, -2, -1, 3, 2, 1, -6, 0, 0, -1, -6, -1, -6, 4, 1, 2, 8, 1, 14, -4, 45, -1439, 394, 4, 1, 4, 3, 5, -1, 7, 1, 15, -5, 5, 0, 4, -7, 9, 1, 1, -2, -1, -1, -6, 0, 0, -2, 18, -4, 6, -5, 1, -2, -7, -7, -5, 4, -6, 1, -10, 0, -9, -4, -6, -1, -3, 3, -8, -2, -8, -12, -4, 2, -1, 5, -7, 5, -17, -2, -12, 2, -5, -1, -3, -3, -11, 7, 1, 4, 3, 1, 29, -4, 9, 3, -9, 9, 1, 2, 1, 6, -7, 3, -7, 1, 0, 3, 10, 3, 19, -5, 24, -993, -5, 11, 2, 14, -3, -2, -7, -1, -1, 0, -4, -6, -7, 0, -3, -4, -2, -2, 2, -2, -4, -5, 2, -2, -4, -4, -2, -5, 2, -9, -2, -5, 11, 0, 2, 3, 1, -4, 2, 0, 2, 3, 13, 8, 3, 12, -3, 159, -62, 1170, -2, -4, -16, -7, -1, -2, 4, -1, -6, -4, 15, 2, 26, 0, 5, -2, 1, -3, -16, -18, -14, -4, 8, 1, 5, -2, 0, -1, -14, -4, -9, 1, 15, -3, 9, 2, 9, -3, 10, -7, 8, -17, 12, -4, 11, -8, -2, -2, 6, -8, -7, 3, -8, -1, 7, 0, 11, -7, 2, -4, -6, -5, 5, -2, 5, 3, 10, 0, 12, -4, 2, -6, -3, -7, -7, -3, 1, -2, -2, -1, -9, -1, 3, -1, 0, -3, -10, -2, 10, -2, 10, 0, 0, -3, -7, -3, -2, -2, -15, -4, -8, 1, -12, -1, -12, 3, 1, -2, -3, -1, -11, -1, 2, -1, -2, -1, -19, 2, -8, -1, -6, -8, -10, 3, -11, -2, -7, -5, -7, 1, -3, -1, -1, 2, 15, 8, 6, 5, 2, 4, 4, 1, 2, 3, 21, 0, 14, 11, -17, -7, -5, 0, -7, 4, -7, -1, 3, 2, -6, 2, -10, -2, -5, 2, -2, 3, 1, 1, 20, 7, 4, 5, -2, 1, 0, 6, -12, -2, 9, 7, 16, 4, 7, -2, -1, 3, 2, 1, 3, -3, 3, 0, -3, 1, -3, 3, 2, 5, -2, 0, 0, 3, 3, 1, 1, 4, -6, 0, -8, 6, -1, 2, 3, 4, 8, 4, -10, 0, -8, -3, -6, 1, -5, -2, -6, 2, -2, -3, -3, 1, -2, 5, 2, 0, 7, 10, -4, 4, 1, 3, 1, 2, 4, 0, -5, 2, 1, 2, -9, -5, 1, 3, 2, 3, -6, -4, 1, -3, -4, -9, -4, -1, 1, 5, 4, 4, -2, 0, 0, 5, 8, 14, -9, -4, -10, 3, 8, 3, -2, 1, 5, 4, 1, 3, -5, 4, 4, 2, -3, 2, 3, 5, 9, 0, -5, 3, 1, 4, 7, 0, -2, 3, 2, 3, 6, -1, 4, 1, 1, -1, 24, 3, 4, 0, -1, -3, 97, -144, 1101, 3, 1, 2, 2, 16, 0, 9, -8, -4, -3, 6, 0, 3, -3, -1, -1, -3, 2, 0, -3, 2, -1, -1, -2, -5, 0, -3, -4, -4, 1, 1, -2, -4, 0, 4, -8, 2, -13, -3, -8, -5, -4, 3, -2, -12, -2, -1, 2, -1, -2, -11, -1, -10, -5, -7, 1, 1, -2, -1, -2, -18, -4, -11, 0, 7, 4, -12, -2, 10, 5, -10, -2, -5, 1, -1, 1, 10, 5, -10, 1, 1, 1, 4, 2, 8, -1, -3, 3, 5, 3, 17, 3, -4, 1, -3, -2, -8, 0, -7, -2, 8, 5, 4, 6, 7, 2, -11, 1, -2, 2, -6, 0, 2, 1, -6, 0, 1, 2, -1, 1, 8, 1, -4, 1, 0, 2, 6, 1, 0, 2, -6, -1, 1, 5, -2, 0, -1, 2, -2, -1, 1, 2, 10, 1, 8, -2, 3, 2, 9, -1, -1, 2, 7, 3, 2, 3, -6, -1, -6, 2, 7, 4, 0, 2, 3, 3, 10, 1, 0, 1, 2, 0, 2, -3, -2, -3, 3, 2, 0, 4, 4, 1, -1, 1, 1, 0, 7, -2, -4, -2, -1, -2, 3902, -3600, 1380, 23, -5, 6, -3, -4, 1, 1, -2, 12, -2, 1, -4, 5, 2, -9, 4, 14, -5, -1, -2, 6, 0, 39, -10, 2, -5, -2, -2, 7, 2, 3, -2, -2, -5, 3, -4, 1, -2, -3, -4, 8, -1, 2, -4, 6, 2, 2, -1, -1, -3, 5, 4, -9, 4, 5, 3, -2, 3, -9, 3, 17, 1, 11, -2, -4, -3, 2, -1, 2, 0, -1, 3, 14, -1, -10, 2, 24, -2, 9, -5, 17, -7, -2, -2, 6, 1, 2, -2, -1, -1, 9, 0, 1, -2, -2, -1, -6, 0, -8, -3, 0, -4, -2, -1, -15, 4, 5, -3, 2, -2, -1, -1, -16, 0, -11, 3, -7, 1, 9, -4, -1, -1, 3, 0, -1, -3, -7, -1, 7, -1, 2, -3, -8, -3, -9, -1, 5, -1, -2, -2, 0, -1, 8, -2, 2, -2, -7, -1, -3, 3, 0, -4, -5, -1, -5, 1, 1, 4, -5, -4, -3, 0, -16, 7, -18, 2, -8, 4, 0, 5, -5, 4, -19, 3, -9, -2, -18, 0, -3, 2, 1, 3, -6, 2, -3, 4, 4, -1, 3, 4, 1, 4, -6, -4, -5, 1, -1, 2, -4, -1, 0, -3, -5, 0, -2, 1, -2, -6, 1, -2, 8, -3, 0, -3, -7, -6, -6, -3, 7197, 0, -8, -5, -19, -4, -15, 2, -11, 6, -6, 2, -11, -1, 14, -1, 3, -3, -3, -1, -20, 3, -5, -2, -25, -3, 23, 2, 7, 2, 4, -1, 2, -3, -4, -2, 7, 2, 7, -1, 11, 2, 1, 0, 0, -6, 5, -3, 7, -2, 4, 3, 5, -4, -1, -3, 4, -1, 1, -2, 1, -4, -6, -2, 4, 0, 1, -3, 1, 0, 1, 3, 2, -4, 9, -3, 1, -2, -3, -2, 6, -5, -1, -3, -6, -3, -2, -3, -22, 5, -14, 1, 1, 4, -7, 0, -1, -3, 4, -2, -9, -1, -7, -3, -33, -8, -4, -3, -14, -2, -4, 0, -9, -6, -6, 1, -1, 0, 2, -3, -3, 0, -3, -2, -4, -1, 0, -2, -36, -12, -5, -10, -7, 2, -8, 8, -7, 3, -16, 0, -24, -4, -20, -11, -1, 0, -1, 3, 4, 10, -25, -8, -1, -3, -2, -2, -10, 4, -7, -3, 1, 2, -7, 1, -6, -3, -4, -4, -1, -8, -3, -3, -3, -1, 0, -2, -16, -11, -4, -7, 2, -4, 7, -2, 0, -2, 2, 4, 3, 1, 12, -3, -1, -3, -8, -6, -1, -2, 1, -9, 2, -2, 7, 0, 2, -9, -6, -4, -4, 0, -4, 4, 8, 5, -8, 0, -3, -2, 1, -3, -9, -3, -8, -12, 2, -6, 6, -6, 0, -3, -9, -5, -7, 0, -3, 2, -8, -1, -14, -7, -4, -8, 2, -5, -1, -3, 2, -5, -8, 2, -13, -4, -4, -3, -4, 3, -2, 0, 0, -2, 3, -2, -2, -4, 0, -5, -8, -12, -27, -17, -2, 6, -3, 3, -3, 22, -5, 7, -11, 47, 3, 17, 6, 13, 17, 12, 3, 3, -1, 3, -3, 3, 1, 1, 12, 0, 4, 4, 12, 0, 4, 3, 15, 7, 8, 6, 5, 7, 38, 20, 6, 6, 18, 7, 8, 0, 7, 2, -3, 3, 9, 6, -4, 2, 2, 4, 2, 1, 1, 7, 3, 5, 8, 3, 12, -2, 0, 2, 4, 0, -20, 5, -21, -3, -7, -13, 0, -2, 5, -2, -3, -3, -2, 0, -3, 3, -9, -1, -33, -18, -12, -2, 5, 7, -12, -1, 3, 4, -1, 3, 7, 7, 1, 5, -15, -4, -7, 5, -23, -4, -12, 1, -7, -2, -8, -4, -1, -5, -12, -5, -7, -6, -15, -6, -7, -6, -3, -4, -3, -1, -1, -4, -2, -2, 2, -2, 7, 2, 7, -2, 4, -2, 0, -3, -9, -1, -5, 1, -9, -2, -6, 2, -7, 0, -2, -2, -3, 0, -6, -3, -10, 2, -4, -3, -15, 0, -5, 4, 18, 1, 5, 1, -2, 2, -7, 0, -9, 5, -6, 1, -5, -3, -6, 1, 3, 1, -20, 4, -12, -2, 3, -3, -8, 1, -2, -2, 1, -2, 4, 0, -1, -1, -3, -1, -5, 0, -5, 3, -15, -3, -19, 4, -6, -5, -4, -1, -6, 4, -4, 1, -34, 0, -25, -3, -11, -5, -9, -7, -16, -7, -7, -10, -9, -2, -4, -4, -23, -11, -19, -16, -49, -24, 0, -4, 12, -3, 19, 0, -2, -16, 9, 0, 2, 5, -3, 2, 1, 1, 5, 2, 5, 0, -6, -4, 10, -3, -12, -8, 14, 1, 6, 3, 3, 3, 3, 1, 0, -3, -6, -6, 4, 1, 5, 6, 0, 9, 12, -2, 10, 1, 8, -4, 3, -5, 7, -4, 14, -6, 0, -2, -4, -4, -7, 2, 8, -5, 0, -6, -2, -2, 7, -5, -3, -6, -8, -6, -9, -16, 0, -5, 1, -8, 1, -1, -3, -4, 1, -6, -4, -10, 2, -3, -4, -4, -2, -7, -15, -10, -7, -10, -8, -7, -5, -10, -13, -15, -18, -13, -13, -13, -6, -3, -7, -10, -7, -6, -23, -12, -17, -5, -9, 4, -8, 0, 0, 8, -7, -4, -2, 0, 3, 4, -4, -1, -13, -12, -9, 0, 3, -3, -2, -3, -6, -1, -4, -2, -10, -10, -1, -2, 1, -6, -1, -9, -7, -2, -5, -5, -8, -4, -4, -3, -11, -3, -8, -4, -1, -8, -2, -1, 0, -3, 8, -2, 11, -8, 5, -10, 15, -19, 1, -4, 1, -6, -1, -14, 3, 0, 0, -2, -3, -9, -4, -6, -4, -2, -10, 0, -2, -2, 1, -3, -7, 2, -1, 1, -7, -1, -1, -1, 1, -4, -1, 0, -3, 3, -2, -1, 2, -3, -4, -4, -3, 2, 2, 4, -7, -6, -3, 1, -4, -4, -1, 4, -5, 3, 6, 1, -2, 1, 3, 1, -4, 0, -2, 7, 4, 7, 2, 1, -2, 2, 4, 2, 1, 2, -2, 1, 1, 2, -3, 3, -1, 11, -6, 0, -1, 1, 7, 5, 6, -1, 1, -3, 3, 3, -3, 1, -2, 4, 1, 2, -3, 3, -2, 5, 2, 2, -6, 2, -5, -3, -1, 2, -6, 3, -8, -6, -1, 3, -6, 2, 4, 3, -10, 1, 4, 2, 0, 2, 3, 4, 10, 3, -8, 2, 5, 10, -1, 5, -11, 4, -3, -3, -2, 4, -4, 2, 0, 2, -5, -3, -9, 1, -1, -2, -15, -4, -10, -5, -7, -6, -6, -1, -1, -3, -10, -2, -1, 3, 12, 4, -1, 2, 3, 4, -10, 0, -1, 3, 5, 2, 0, 4, 6, 2, 9, 11, -2, 4, -6, 3, 0, 2, -2, -2, -11, 1, -9, -6, -5, -7, -18, -7, -4, -3, -4, -7, -4, -4, -7, 0, -7, -3, -5, 4, -5, -2, -5, -9, 2, -6, 7, -4, 16, -1, 3, -2, 3, -7, -2, -1, -1, -6, 3, -3, 7, -1, 6, 0, 3, 2, 0, 2, 8, 5, -1, 2, 10, 3, 18, -8, 6, 0, 2, 2, 6, -3, 6, 0, -2, -2, 1, -2, -3, -3, 1, -2, -3, -2, -4, 2, -4, 0, -18, -7, -5, 1, 2, -4, -4, -1, -1, -5, -5, -2, -1, 4, -3, -1, -2, -2, 4, -2, -17, -14, -6, -9, 1, -2, 3, 0, 18, -10, 5, -12, 7, -13, 0, -7, 10, -4, 1, -5, 7, -4, 2, -4, 0, -2, -3, 0, -7, 3, -8, 0, -3, 4, -6, 1, -9, -3, 3, -1, 6, 2, 4, 0, 2, -4, 17, -10, 5, -8, -10, -2, -8, -5, -4, -4, -7, 1, -5, -3, 6, 1, 3, -3, 12, 3, 9, -6, 8, -3, -12, -7, 8, 3, 1, -3, -1, -7, -4, 2, -3, 0, -2, -2, 5, -4, -3, 0, 2, -2, -4, -4, 3, -7, -2, 0, -5, -2, -1, 3, -1, 0, -4, -6, -4, -1, 2, -2, -5, -6, 0, -4, -6, -6, -4, -9, -4, -1, -1, 5, -3, -2, -2, 1, 6, -9, -9, -6, -6, 1, 4, -3, 5, 1, -1, -8, 1, -4, -8, 1, -1, -2, 3, -2, -6, -1, -2, -5, -5, -2, 1, -2, -1, -3, -7, -1, -4, 2, -2, -3, -3, -1, 1, -1, 3, 0, 0, -3, -4, -5, -2, 0, -2, -3, -4, 0, -2, -5, -1, 2, -4, -2, -4, 1, -1, -4, -4, -2, 1, -1, -3, -2, -2, -5, -4, 1, -8, -4, -4, 1, -3, -3, -6, 2, -7, -4, -2, 1, -2, 2, -2, -4, -4, 1, -2, -1, 2, -3, -2, -2, -7, 2, 2, 2, -3, 2, -5, 5, 0, 6, -2, -1, -1, -3, -2, -1, 4, -6, 0, -8, -8, -2, -1, 2, -3, -6, -3, 1, -4, -3, -5, 4, 1, -4, -2, -1, -7, 2, -2, -3, -1, 0, -4, -3, -6, -1, -6, 0, 0, -1, -5, -1, -4, -4, -2, 1, -1, 2, 0, -4, -5, -4, 1, -2, 3, 0, -1, -4, 4, -3, -3, -4, -8, 0, -1, 2, 1, 1, -2, 1, -4, 8, 1, 5, 2, 4, 2, 1, 1, 2, -5, 1, -4, 3, 1, -3, -9, -2, 0, 3, -7, 1, -3, 2, 0, 3, -2, 0, 0, -5, -4, 1, -1, -3, -9, -1, -8, -4, -1, -5, -4, -2, -9, 1, 1, -5, -4, -4, -1, -5, -7, -6, -3, -1, -8, -20, 6, -9, 12, -11, 0, -5, -3, 1, 30, -29, 4, 1, 11, -15, 4, -4, 6, -14, 4, -17, 0, -2, -1, 2, 0, -11, 3, -7, 1, -7, -2, 3, -3, -2, 2, -5, -2, 0, 1, -9, -1, 1, 0, -5, -1, -3, -2, 0, -1, -5, -4, -1, -11, -7, -3, -1, -2, -4, -15, -6, -3, 2, -2, 3, -1, -5, -4, 3, -3, -2, 3, 0, 0, -3, -6, 0, 7, -4, -4, -5, -9, 7, 7, -8, 1, -3, -3, -2, -11, 9, 6, -8, 0, -4, -13, -6, -8, -9, -7, -1, 3, 3, -2, 1, 1, 16, 1, 4, 4, 2, -1, 3, -5, 3, -3, -1, -8, 8, -8, 2, -4, -3, -1, 1, -1, 2, 3, 2, 0, 3, -3, 5, -4, -5, -4, 0, -1, 11, -10, 15, -1, -2, -6, 6, 0, -1, -4, 4, -7, 3, -5, -2, -11, 1, 1, 16, -7, 2, -12, -4, 0, -2, 2, -4, -3, -7, 1, -11, -7, -14, -3, -11, -7, -12, 0, -11, 3, -7, -1, -3, 3, -1, 9, 2, 3, -14, 3, -3, 0, 1, 3, -5, 5, -20, -2, 1, -1, 5, -2, 0, 0, 3, -1, 1, -2, 0, 0, -3, 5, -8, 4, 0, 8, -7, 10, 0, 6, -8, 6, -4, 5, -2, 4, -6, 13, -12, 5, -12, -2, -18, 2, -5, 0, -11, 7, -7, 3, -7, 7, -15, -2, -3, -4, 5, 0, -3, -6, 0, -4, -2, -3, 4, -12, 6, -29, 21, 1, 2, -1, 5, -12, 14, 2, 1, -4, 7, 0, 6, -5, 19, 0, 8, -5, 9, -8, 9, 0, 4, -3, 2, 1, 3, -5, 0, -2, 5, -1, 2, -2, 0, -1, 4, -5, 3, -2, 4, -2, 2, -4, -3, -2, 1, -1, 10, 9, 29, -3, -3, -1, 1, -1, 12, 5, 6, 1, 12, 3, 2, -2, 2, -3, -1, 1, 10, -2, 0, 2, 2, -3, 16, -6, 12, 0, 4, -1, 1, -1, -7, -1, 1, 0, 9, -4, 10, 2, 0, -4, 4, -2, 21, -2, 2, 1, 9, 1, 2, -6, -1, -4, 12, -7, 6, 1, -7, -3, -7, -6, -4, -5, 5, 2, -6, -11, -6, -1, -3, -6, -6, -2, 1, 1, 7, -3, -5, -5, -1, -1, 8, -1, -3, -4, -3, 1, 12, -1, -3, -4, -5, -4, -2, 0, 10, 6, 16, 1, 5, -3, 13, -6, 11, 2, 0, -4, 3, 0, 8, -2, -3, 0, -5, -5, 3, -4, 6, 2, 1, 5, -3, 3, 4, -8, 7, 2, 2, -9, 3, -2, 0, 1, -3, -1, -1, -3, 4, 2, 3, -2, 0, 1, 4, -3, -5, -1, 1, 1, 3, -3, 4, -1, -5, -8, 10, -5, 7, -1, 11, -4, 11, 1, 2, -1, -1, -6, 12, -6, -5, -5, -1, -6, 10, -1, 10, -1, -4, -6, 1, 7, -4, 0, -2, -3, -2, 2, -3, -2, 0, 0, -3, 3, -8, -7, -10, -4, 1, 3, 5, -5, -3, -1, 2, 0, 4, 2, 3, -2, -1, -2, -8, -5, -5, -1, 11, 0, -8, -3, -4, -4, 2, -2, 6, 0, -3, -2, 0, 2, -6, -3, 0, -1, 2, -2, -3, -1, 3, 1, 5, -2, 2, -1, -9, -3, -1, -3, 3, -1, -3, -3, 1, -1, 1, 3, 9, -5, 4, 0, -2, 4, -3, -4, -5, -5, -4, -12, -3, -5, -5, 3, -11, -5, -8, -7, -6, -3, 1, 1, -1, -2, -2, -13, -4, -1, 0, 1, 1, -1, 3, -5, -3, -1, -3, 3, 2, 2, -1, -14, -10, -13, -17, -9, -5, -9, -9, -17, -10, -1, -3, 1, -3, -2, -5, -10, -4, -9, 0, -6, -12, -3, 0, -1, 2, -3, 1, -7, -4, -5, -13, 3, -11, -2, -6, 4, -14, -3, 4, -2, -2, 6, -5, -2, -13, -8, -14, -2, -9, 1, -2, -2, -3, 2, 1, 1, -2, 0, -19, -11, -1, -1, -4, -6, -10, -1, -2, 2, -2, 8, -3, -8, 1, -12, -3, -4, -4, -3, -10, -11, -6, -9, 4, -10, 12, -4, 11, -2, 10, 2, -2, 1, -6, 1, 0, -2, 7, -3, 2, -10, 27, -10, 14, -5, 10, -11, 39, -9, 11, -3, 7, 3, 0, -4, 3, 2, 2, -3, 1, -7, 15, -4, 23, -6, 21, 3, 7, -1, 3, -2, -3, -1, 2, 0, 4, 4, 0, -4, 1, -3, 10, 5, 16, -2, 9, -2, 2, -1, 3, 2, 2, -3, 0, 10, 6, -11, -1, 3, 5, -4, 1, 1, 3, 5, 2, -12, 0, 2, -1, 0, -2, -5, -6, 3, -1, 1, -4, -5, -8, -20, -8, -6, 0, -4, 2, -9, 7, -22, 22, 2, 3, 5, -3, 18, 5, 6, 9, 0, 2, -3, -3, -5, 0, -9, -4, -8, 2, -9, 4, -3, 3, -5, 7, 8, 6, -11, -5, -2, 5, -1, -2, -5, 3, -1, -1, -3, -1, 0, 2, -2, 0, -5, 5, -3, 12, -9, 2, 0, 8, -5, 7, -5, 0, -1, -2, 6, -1, -33, -3, -3, -2, -12, 4, -10, -1, -1, -3, -17, 1, -7, -2, -2, 1, -6, -1, -7, 1, -3, -2, -15, 4, -3, 3, -2, -3, -19, 4, -8, -2, -5, 3, -12, 1, -5, 2, -3, -1, -9, 3, -5, 11, -1, 9, -6, 7, -8, 1, -5, -1, -9, -3, -5, -5, -2, 1, -8, -5, -5, -1, -8, 4, -11, 1, -5, 4, -15, 7, -4, 6, -9, 4, -9, 1, -6, 6, -5, 12, -4, 4, 1, 2, -4, 2, -1, 5, -10, 10, -2, 6, -10, -3, -10, 6, 0, 1, 4, 0, 0, 1, -5, 1, 1, -1, -3, -1, 0, -6, -1, -1, -8, -2, -6, 2, -3, -1, 3, -9, -4, 1, -5, -4, 7, -1, 3, -7, 12, -22, 0, -4, 9, -4, -2, -1, 5, -5, 3, -1, 12, -10, -3, 1, 1, -3, 3, -5, -1, -4, -2, 0, 4, -10, 4, -4, 2, -6, 4, -5, 1, -1, 1, 2, -2, 10, 5, 12, 5, 3, 6, -5, -1, -7, 2, -10, -3, -8, -4, -1, 3, -1, -2, -4, 5, -1, 1, 1, 3, -2, 2, -5, 5, -1, 11, 4, 23, -2, 7, 2, 5, 3, 7, 10, 24, 20, 4, 8, 5, 3, -2, -14, 1, -2, 0, -11, 6, -11, 11, -11, 23, -6, 5, 1, 3, -3, 14, -17, 7, -3, 0, -4, -9, -16, -9, -8, -9, -14, -5, 0, 1, 4, -2, 0, -6, -7, -3, -11, 2, -14, -12, -2, -8, -3, -3, -3, -2, -9, -3, -3, -18, -3, -5, -5, 1, -6, -5, -5, -6, -2, -4, 2, -10, -1, -9, -5, -20, -6, -7, -6, -2, -4, 1, -6, -18, -8, -39, -12, -6, -4, -8, -8, -7, -1, -6, 1, -12, -8, -12, -4, -23, -2, -5, -6, -5, -1, -2, -4, -6, -1, -3, 1, -5, -3, -8, -1, -6, 3, -3, -1, -5, 11, 1, 9, -4, 6, -3, 19, -2, 4, -4, 2, 1, 2, 2, -2, 0, 2, -2, 6, 3, 8, -1, 8, -2, 6, -6, 7, -2, 7, -13, 11, -8, 14, -3, 8, -7, 13, -13, 10, -7, 3, -10, 11, -3, 7, 1, 4, -3, 8, 2, 10, -1, 4, -12, 22, -11, 10, -7, 2, -7, 10, 1, 3, -2, 7, -5, 7, -3, 2, -1, 6, -4, 1, -5, 10, -21, 29, -10, 2, -2, -2, 7, 30, -4, -6, -7, -25, -4, -5, -9, 6, -10, 10, -2, 9, -9, 10, -3, 9, -2, 0, -2, -6, 5, -7, 1, -7, 11, -15, 7, -6, 0, -6, 6, -8, 2, -11, 12, -19, 13, -25, 12, -10, -5, -1, -1, -2, 0, -7, 4, -10, 4, -4, 7, -2, 3, -5, 9, -6, 2, -10, 6, -10, 0, -1, -2, 1, 0, -2, 2, -9, -1, -9, 1, -10, 4, -16, 9, -5, 6, -6, 2, 1, 5, -5, 7, -12, 8, -31, 4, -7, 3, -2, 3, -7, 1, 7, 4, -2, 3, -7, 7, -1, 5, -4, 8, -3, 9, -12, 12, -8, 3, -8, 2, 0, 6, -7, 3, -1, 1, 2, 2, -2, 5, -9, 1, -3, -1, -3, -11, -6, -3, -4, -3, 0, 1, -1, 12, 1, 6, -4, 8, -11, 9, -7, 13, 0, 17, 8, 15, -2, 17, 8, 12, 0, 11, 3, 10, -1, 21, 6, 7, 4, 4, 4, 3, 1, 9, -3, -3, -10, 1, -14, -2, -4, 3, 1, 0, 1, 3, -1, 1, -2, -4, 1, -5, -2, -3, -18, -14, -25, -5, -5, -4, -10, -8, -13, -4, -13, -21, -33, -39, -41, -23, -13, -24, -19, -34, -36, -12, -18, -10, -3, 0, -4, -2, -4, -3, -3, -5, 0, -4, -3, -2, -11, -5, -7, -7, -18, -2, -3, -3, 0, -9, -28, 1, -6, 14, -13, -5, -10, 0, -6, 3, 0, 0, -4, -3, -9, 4, -8, -1, -2, 4, -5, -1, -4, 3, -9, -1, -3, 14, -7, 4, -6, -2, -2, 2, -2, -4, -10, 3, -13, -1, -10, 2, -3, -1, -3, -2, -3, 2, -1, 1, -22, 2, -2, -1, -7, 2, 3, 1, -1, 1, -7, -5, -6, 1, -3, -2, -4, -11, -16, -4, -1, 1, -3, -12, -7, -3, -3, -19, -6, -13, -6, -11, -9, -11, -15, -3, 1, 0, -3, -3, 0, -5, -3, -18, -16, -6, 2, 2, -2, -1, -13, 6, -7, 3, -12, 2, -5, 1, -15, 2, -1, 1, 7, 2, -4, -1, -7, 1, -6, -3, -15, 0, -3, 3, 1, -2, -7, -9, -10, -33, -12, -11, -8, -4, -7, 5, -5, 2, 3, -1, -15, -7, -27, -3, -6, -7, -7, -5, -2, -9, -9, -18, -26, -10, -12, -42, -35, -15, -9, -10, -4, -16, -1, -3, -2, 0, -3, -2, -1, -11, 2, -3, -4, -5, 0, -18, 3, -9, -2, -14, 2, -6, -1, -9, -6, -16, 0, -9, -2, -11, -7, -7, 1, -7, 3, 1, 2, -5, 3, -5, 0, -2, 5, -5, 0, -1, -5, -2, 3, 0, 5, 2, 1, 0, 4, -9, 11, -3, 6, 2, 3, 3, -1, 5, 5, -3, 15, -17, 26, -12, 29, -5, 7, -16, 14, -7, 11, -4, 12, 0, 6, -4, 4, -2, 11, 0, 14, -7, 17, -2, 25, 2, 3, -1, 7, -20, 31, -6, 14, -14, 25, -8, 10, -5, 9, -2, 11, 2, 19, -1, 13, 5, 7, 11, 41, 7, 8, 2, 5, 8, 6, 6, 8, 2, 6, 1, 15, -3, 8, -7, 13, -7, 19, 1, 3, 0, -2, 6, 6, 1, 7, -11, 22, 0, 6, -7, 7, -4, 10, 15, 5, -4, 0, -8, -3, -4, 4, -2, 3, 1, 6, -8, 12, 0, 4, -29, 31, -12, 10, 6, -1, -9, 4, -6, 9, 4, -1, 0, 1, -5, 1, -4, 11, 5, -7, 4, 2, -4, 1, 1, 3, -3, -1, -3, 2, -7, 14, 2, -2, 3, 0, 7, 7, 1, 14, 2, -4, 7, -2, 0, 2, 4, 1, -4, 0, -5, 2, -4, 5, 3, 2, 2, -1, 0, 9, -4, 2, 8, 16, 0, 12, 3, 11, -1, 4, -5, 5, 2, 1, -2, 0, -2, 4, 4, 1, -2, 2, 1, 2, -4, 0, -1, -3, -9, 4, -2, 9, -5, 2, 1, -2, -3, 0, 0, 4, -2, 0, -4, 3, 1, -7, -13, -1, -2, 3, -2, -2, -3, 0, -4, 3, 1, -4, -5, -2, -3, 6, 2, -7, -4, 0, -1, 3, -1, -3, -6, -1, 0, 3, -1, -3, -2, 0, -10, 7, -2, 4, -2, 6, 2, 0, -3, 1, 0, 3, 4, 2, -3, -1, -4, 3, 5, 1, -2, 0, 0, 2, -4, -2, -1, 1, 0, 2, -5, 6, -8, 6, -20, 2, 5, 3, -5, -2, -2, -2, -21, -1, -20, -4, -4, -2, -3, -5, -14, -1, -21, -10, -14, -4, -10, -6, -8, 4, -17, 3, 5, 1, -3, 1, 0, 3, -2, 0, -2, -4, -13, 3, -7, 0, -5, -1, 11, 0, -17, -2, -8, 1, -1, -1, 6, 0, -17, -3, -33, -13, -14, 5, -18, 9, -23, 21, -10, 4, -1, 3, -9, 5, -9, 8, -15, 6, 1, 3, -1, 2, 0, 2, -4, -1, -3, 2, -2, 7, -4, 1, -2, 5, 0, 1, 3, -1, 4, 4, -6, -1, 0, 5, 3, 1, -4, 2, 0, 3, -4, 5, -2, 3, -3, 0, 0, 8, -2, -1, -5, 5, -8, 2, -3, 6, 0, 4, -2, -1, -2, 5, -2, 0, -2, -3, -2, 4, 1, 3, -3, -2, 0, 2, -4, 1, 1, 4, -3, 0, 1, 2, 8, 2, -4, 2, -3, -2, -2, 4, 2, 1, 4, 0, 2, 2, -17, -3, 1, 3, -5, -1, -4, 3, 2, 4, -4, -1, -7, 5, 7, 3, -3, 2, -2, -2, -1, 1, -1, 14, 1, 2, 2, 1, 2, -4, 3, -1, 4, 1, 1, 2, 14, 1, -14, 0, -6, -2, -6, 11, 3, 3, -4, -1, -7, 13, -4, 2, -2, -2, -2, 2, 8, 3, 12, 17, 2, 17, 7, 19, 1, 7, -3, 22, -6, 7, 4, 3, -3, -1, 3, 7, 2, 9, -5, 8, -2, 1, 0, -2, -1, 1, -6, 9, -2, -1, -1, -5, -1, 1, 3, 21, 3, 5, 6, 4, 3, 5, 4, 9, -1, 1, 8, 14, 0, 1, -4, -4, 2, 4, 20, 17, 2, 14, 8, 17, 16, 10, 9, 18, 4, 5, 19, 5, 9, 3, 9, 8, 12, 7, 6, 7, 11, 14, 0, 7, -5, 5, 2, 14, 2, 6, 7, 8, 2, 9, 15, 14, 32, 14, 11, 17, 9, 20, 12, 2, -1, -3, 2, -3, 8, -6, 4, -2, 6, -1, 13, 3, 6, -2, 4, 1, 5, 3, 2, -5, 19, -1, 11, 5, 9, 6, 9, 4, 8, 0, 7, 6, 19, 7, 27, 2, 7, 4, 11, 0, 6, 2, 19, 0, 11, -5, 15, 4, 9, 5, 9, -4, 6, 1, -1, 3, 5, -1, 9, -4, 18, 3, 7, 4, 11, 3, 3, -1, 0, -3, 1, 2, 6, -1, 0, -3, 3, -4, -1, -1, 2, -1, 11, 6, 2, 0, 2, -4, -13, -12, 2, -7, 8, -5, 2, -8, -8, -11, -13, -10, 0, -3, 5, -6, 3, -2, 5, 1, 0, -4, 4, 1, 1, 2, 6, -7, -1, -1, 12, -3, 10, -5, 9, -1, 11, 2, 17, -4, 7, -4, 14, -2, 3, -5, 3, -10, 4, -4, 8, -4, 14, -1, 21, -5, 22, -13, 7, 0, 6, 2, 8, 8, 3, 6, -4, 14, 3, 8, 10, 8, 22, 7, 10, -1, 18, -6, 0, -5, 4, -3, 10, -1, 7, -3, 15, 0, 3, -2, 4, -7, 13, 1, 17, -3, 10, -1, 14, -6, 11, -1, 11, -4, 8, 2, 10, 6, 5, 0, 4, 4, 10, 2, -7, -3, 9, 1, 2, 3, 8, -3, 8, 2, 5, -4, -5, 3, -3, -4, 5, -2, 2, -2, 4, 2, -1, 2, 7, -5, 11, 2, 1, -1, 9, 1, 11, 3, 6, 6, 4, 6, 8, 24, 10, 19, 1, 4, 7, 6, -2, 8, 1, 5, -1, 4, -3, 3, 4, 9, -3, 6, 8, 7, 0, 3, -3, 2, -13, -7, -14, 5, -20, -12, -18, -3, -8, 3, -8, 7, -15, 5, -12, 1, -4, -12, -4, 1, -11, -3, -10, 3, -5, 8, -3, 0, -10, 2, -4, -3, -2, 0, 2, 2, -11, -1, -2, 1, 11, 2, 5, 4, -20, -1, 1, 3, 5, 0, -1, 2, -6, 3, -3, 5, 4, 2, 0, 5, -19, 6, 2, 1, -1, 4, 2, 2, 3, -2, 1, -4, 2, 1, 2, -1, 6, 2, -5, 1, -3, 4, 5, 4, -4, 1, 1, 3, -3, 4, 4, 5, -16, -2, 2, 11, 2, 0, 9, 8, 11, 1, 4, -3, 5, 1, 2, 1, -2, 2, 2, 0, 3, 0, -1, -3, 21, 1, 1, 0, -5, 3, 3, 2, 18, 2, -10, 1, -5, 3, -1, 1, 2, 4, 42, -2, 4, 4, 17, 9, 20, 5, 29, -1, 5, 2, 3, 0, -1, -3, 4, -3, 5, -2, 10, 1, 3, -5, 4, -4, 8, 2, 5, -3, 27, -5, 21, 3, 7, -2, 9, -1, 23, 9, 6, 6, 1, 5, -7, 16, -31, 14, -23, 17, -10, 2, -7, 6, -7, 0, -6, 5, -11, 4, 6, 3, -5, 1, 3, 2, 7, -4, 9, 3, -1, 3, 7, 9, 1, 1, 2, -2, 2, 3, 6, 0, -8, 6, -4, 0, -3, 5, 15, 0, -1, 3, 16, 5, -1, 4, -11, -2, -2, 0, 4, 2, -3, 0, -8, -3, -13, -1, -4, -3, -6, 0, -5, -4, -5, 1, -5, -2, -9, -1, -16, -10, 5, 4, -1, 3, -4, -4, -4, -1, 0, -4, 3, -6, 9, -8, 11, 1, 3, 2, 8, -1, -3, -7, -11, -1, -3, 2, -5, 0, -7, -6, -8, 0, -5, -2, -3, -3, -8, -3, -9, 3, 3, 7, -1, 4, -13, 5, -6, 0, -2, 1, 23, 11, -1, 3, -3, -1, -5, 3, -14, -2, -13, 4, -1, 0, 4, 1, 0, 2, -9, 2, 16, -1, 5, 2, -5, -1, -6, 2, -2, 3, 0, 4, -4, 4, 3, -5, -1, -6, -6, 0, 0, 3, -3, -3, -12, -2, -3, -6, -9, -8, -11, -3, -1, -2, 3, -5, -4, -10, -10, -2, 1, 5, -3, -1, -3, -8, 2, 0, -5, -5, -2, -16, -2, -2, -6, 0, -4, -4, -1, -9, -8, -6, 4, -2, 6, -6, 0, -4, 4, -6, 17, -6, -2, -5, -3, -1, -13, 3, -13, -3, -5, -5, -10, -4, -11, -9, 1, 5, 11, 7, -14, -1, -2, 3, -3, 2, -15, 3, -6, -3, -6, 2, -8, -5, -7, 1, 2, -7, 7, -1, 3, -4, -9, 4, -3, 0, 4, -5, 0, -3, -6, 5, -4, 1, 0, -4, 5, -2, -6, 1, -2, 4, -8, 4, -1, 2, 1, 2, -5, -2, -1, -9, 15, -17, -4, -2, 0, 3, -5, 1, -1, -1, 1, -2, 1, -2, 2, 0, -10, -4, 14, -4, 9, -6, 5, -2, 2, -10, -2, -1, -8, 7, -10, -3, 3, -6, 4, 0, 2, -3, -7, -2, -4, 3, -4, 1, 6, -14, 0, -4, 2, -4, -9, 7, -2, 0, -2, -7, -2, 1, 0, 4, -6, 7, -3, -1, -1, -5, -3, 2, -3, 5, 2, 6, -12, 10, 6, 6, 5, 0, 4, 3, 20, -8, 1, 0, 0, 2, 6, 2, -16, 6, -2, -2, -7, 1, -10, -2, -2, 4, -1, -3, -4, 1, -2, 5, -5, 4, 3, 2, 4, -1, 0, 3, -6, -1, -10, 7, -6, 7, -3, 7, -7, 3, -4, 4, 3, 0, -2, 5, 2, 6, 0, 10, 3, 7, -8, 3, -6, 6, -5, 3, 0, 1, -3, 0, -13, 7, -16, 4, 3, 1, 10, -4, -16, 11, -10, 3, -8, -1, -1, 3, -15, 10, -2, 2, 7, 0, -9, 7, -2, 2, -1, 8, -6, 4, -5, 1, -7, -10, -2, 0, -4, 5, -3, 8, 6, 3, -3, 2, -4, -1, -5, 1, -3, -2, -16, -4, -1, -4, 6, -6, -2, -3, -2, 1, -1, -3, 3, -10, 6, -4, 17, -9, 9, -17, 11, -9, 12, -6, 20, -1, 0, -3, -5, -3, 0, -2, 41, -17, 10, -9, 1, -2, -3, -6, -5, 3, -5, 7, -7, 0, -6, 4, -5, -1, -6, -6, -3, -8, 2, -2, 10, -5, 1, -8, -11, -4, -1, -8, -5, -3, -5, -6, -7, 0, -1, 2, 0, 3, 3, 2, 2, 4, 0, 2, 1, 2, 5, 1, 0, 4, -2, 1, -2, 7, -6, 13, -8, 1, -7, 4, 0, 4, -4, 4, -8, -1, 2, 3, -3, 1, -5, 0, -6, 9, -14, 0, -8, 4, -17, 13, -3, 4, -7, 2, -3, 0, 0, 3, -9, 8, -4, 0, 0, 5, -4, 6, -2, 9, -18, 7, -11, 2, -4, -1, -11, -9, -15, -4, -11, -7, -3, -3, -9, -3, -14, 4, -2, 2, -5, 0, 0, 2, -7, -2, -10, 3, -3, 2, -16, -8, -4, -7, 1, -5, 4, -6, -3, -1, 2, -6, -23, -13, -21, -5, -7, -5, 4, -2, -6, -2, -19, -22, 3, -9, 8, -6, -14, -9, -6, -11, 2, -2, -13, -2, -6, -3, -9, -12, -7, 1, -7, -3, -31, 0, -6, -4, -10, -2, -4, -5, -6, -2, -8, 3, -4, 8, -3, 1, 0, 2, 4, 3, -4, -1, -10, 7, 1, 2, -3, -2, -10, -1, -7, -3, -15, 2, -8, -1, 4, 8, 0, 6, -2, 4, 2, 7, -2, 3, 5, -1, -3, 2, -8, -1, -1, 4, 5, 2, 1, 5, 3, 2, -3, -2, -4, -5, -4, -1, -3, 2, 2, 11, 5, 4, 6, 11, 0, 3, 3, 10, 1, 7, -3, 11, 1, 1, -3, 1, 2, 4, -2, 0, 0, 3, 4, 3, -2, 1, 1, 2, -1, 1, 0, 4, -5, -1, 2, 4, -6, 4, 1, 3, 7, 4, 6, 0, 6, 2, 0, 3, 11, 3, 13, -4, 24, 2, 27, -5, 18, 2, 11, -3, 4, 2, 10, -2, 7, 0, 7, 2, 3, 2, 5, 20, 3, 3, -1, 1, -2, -2, 3, 18, 5, -3, 3, -6, 3, -2, -5, 9, -8, 5, 0, 1, 3, 0, -2, 11, -13, 4, -6, 7, 2, 4, -4, 2, 2, 2, 7, -1, -4, 2, -11, 0, -1, 2, 2, 1, -6, 1, -1, 3, -5, -1, -17, 5, -8, -1, -3, 3, -5, 2, 7, 2, -5, 3, 7, 0, -9, 1, 0, 4, 29, 6, 5, -1, 6, -5, 5, 2, 7, 0, 2, -1, 2, 2, 2, -1, 8, 0, -3, 3, -1, 8, -4, 6, -1, 4, 12, 0, 2, -6, 20, -2, 11, 3, -5, 1, 1, 4, 24, 8, 4, 3, 0, 10, 3, 4, 14, 2, 20, 7, 15, 0, -12, 1, -3, 2, 6, 1, 11, -3, -6, 3, 4, 0, -5, 4, 2, 3, 9, 7, 5, 13, 6, 0, 10, 6, 10, 3, 15, 1, 8, -3, -3, 2, 3, 5, 9, 1, 7, 0, 3, -3, -1, -2, 2, 0, 3, 3, 3, -2, 0, -2, 1, 8, 1, 2, 12, -1, 8, -5, 4, -1, -10, 6, -6, 2, -2, 1, 0, 5, -5, 1, 0, 2, 6, 1, 0, 2, -5, 5, -3, 7, 2, 0, 0, 4, -1, 1, -9, 4, 1, 8, -2, 3, 1, 9, 10, -2, 5, 5, 3, 1, 3, -2, 1, 6, -3, 1, -2, -1, -5, -6, -6, -1, -4, 2, 1, 2, 6, 5, 17, 1, 10, 9, 13, 3, -3, -3, 1, -7, -4, -5, 0, -8, 4, -2, 7, 0, 2, -1, -4, -4, -8, 0, -3, -8, -6, 0, 2, -2, -8, -5, 1, -5, -4, -4, 5, -1, 1, -4, 5, -3, 1, -1, -4, -3, 6, 1, 1, -2, 3, 1, 8, -3, 5, 2, 1, -2, -5, -4, 1, -2, 11, -1, 8, 4, 6, 0, 10, 6, 9, -1, 8, -5, 6, 0, 4, -7, 13, -3, -1, 3, -12, 2, -2, 5, 11, -5, 36, 8, 7, 5, 14, 4, 17, 2, 4, 0, 9, -3, -6, 1, 4, -6, 4, -2, 11, 1, 9, 5, 2, 5, 9, 1, 6, 3, 6, 6, 2, 4, -1, -5, -9, -7, 12, -1, 1, 10, -4, 7, 0, 17, 0, 3, 6, 4, 2, 6, 6, 5, 16, 3, 2, -2, 10, -6, 3, -4, 7, -3, 6, 1, 9, 5, -2, 11, 5, 11, -4, 1, -5, -3, -7, 2, -5, 6, 4, 3, -4, 0, -1, 2, 1, 2, 0, 4, 12, 2, -1, 1, 7, 2, 21, 1, 1, 1, 0, 2, 22, -2, 7, -2, 19, -1, 3, 3, 0, 5, 6, -2, 3, 3, 9, 0, 4, 3, 20, -2, 0, 1, -9, 5, -13, 0, -8, 4, -3, 3, 2, -1, 1, 2, -3, 2, -21, -5, -5, 2, -13, -3, 0, 5, -3, -5, -9, 1, 2, -2, -6, -2, -2, 2, -21, -5, -3, -2, -20, 0, -9, -4, -1, 1, 5, 3, -6, 4, -3, -3, -6, 0, 0, 2, 3, 2, -2, 1, 2, 2, -15, 2, -1, 2, -4, -1, -3, 1, -2, 7, 3, 7, 0, 4, 1, 0, -1, 1, 2, 1, -7, 8, 2, 6, -4, 2, -1, 4, 7, 9, 4, 0, -2, 3, 15, 2, -1, 3, 2, 0, -1, 1, 2, 0, 3, 3, 21, 8, 19, 15, 8, 2, 7, -1, -1, 2, 2, 1, -2, 3, 2, 7, -13, 3, -2, 2, 1, 2, -5, -1, -14, 1, -12, -2, -7, 2, -4, -1, -3, 1, -3, -5, -7, -1, 1, -2, -1, -1, -7, 0, -1, -1, 2, -2, -4, 1, 3, -3, -8, -7, 7, -7, -10, -5, -5, -7, -17, -5, -4, -3, -7, 1, -6, -5, -9, -1, -1, -3, -5, -1, 4, 0, -1, -2, -6, -2, -5, 1, 1, -3, -1, -1, 3, -1, -8, -3, -5, 1, 1, -3, 4, -2, -3, -2, -2, -6, 1, -3, -5, 0, -1, -3, 2, -17, 6, -1, 2, -2, 6, 1, 4, -4, 8, -3, 0, -2, 5, -1, 3, -3, 0, -4, -20, -8, 4, -1, 8, 2, 1, -1, -4, -1, -2, -4, -26, -9, -16, 0, 12, -1, 3, -2, -6, -1, 2, -5, -1, -1, 0, -5, -2, 0, -1, -2, 2, -6, -3, -5, 1, -4, -11, -17, -3, -1, -4, 1, -17, -1, -2, 0, 1, -2, -4, 0, -7, -4, 3, -6, -3, -3, -8, 1, -10, -2, -8, 1, 1, 7, -10, 11, 7, -1, -3, 4, 4, 0, 1, 1, 0, 2, -10, 6, -7, 11, -2, 0, -1, 5, -3, 0, -1, 5, -3, 1, -2, 2, 0, 5, -4, 0, -2, 13, 1, 2, 4, -1, -11, 3, -4, 4, -1, 7, -1, -3, -3, -2, 1, -4, -5, -6, -7, -1, -6, 3, 3, -2, -1, -1, -7, -2, 2, -1, -2, -1, -23, -12, -14, -3, -9, 0, -2, 3, -3, -2, -4, 1, 3, 2, -1, 1, -12, 3, -9, 4, -2, 3, 2, 5, 10, -3, 5, 3, -5, -1, -4, 3, 1, 4, 9, 5, -21, -8, -4, 0, 0, 2, 2, 6, 4, 3, 6, -1, 9, 3, -7, 0, -2, 1, 6, 5, 2, 3, 7, 3, 1, -1, 0, -4, 3, 5, 6, 2, -17, -3, -5, -6, -15, -8, -1, 4, 2, 5, 10, 0, -8, 2, -3, 5, 10, 5, -8, -3, -3, 2, -2, 8, 36, 2, 5, -4, 0, 3, 11, 2, -4, 0, -1, 2, 2, 3, -2, -2, -1, -3, -3, -1, -10, 1, -1, 2, -4, -3, -21, -1, -5, 2, -2, 1, 0, 4, 7, 1, -8, 4, 0, 4, 10, 0, 11, -2, 15, 1, -30, 2, -3, 2, 1, 2, 4, 0, 4, 3, 7, 2, 4, -1, 10, 1, 2, 1, -11, -1, 4, 4, 12, 1, 11, -2, 4, 1, -3, 0, 0, 1, 11, 2, -27, -1, 4, 5, 12, 3, 11, 0, 10, -5, -9, 6, 2, 3, 8, 1, -1, 2, -5, 1, 6, 2, 10, 0, -1, -2, 1, -1, 3, 2, 8, 2, 6, -5, 15, 1, -2, 2, 2, 2, 12, 3, -3, 2, 5, 2, -7, 0, -4, -2, 3, -1, -2, -2, -18, -5, -3, 0, -3, 4, -3, 0, 0, 2, 19, 12, 20, 7, 2, 1, -2, 0, -5, -1, 1, 3, 3, 2, 13, 4, 3, -2, 9, 2, 3, 3, -10, -3, -5, 2, -1, 1, 12, 11, 7, 1, -5, 3, 17, 2, 8, 2, -19, -1, -1, 4, 3, 4, 8, 3, 7, 0, -6, 2, 9, 4, 26, 2, -19, 1, 10, 6, 9, -2, 4, -2, 0, 2, 2, 1, -9, 2, 1, 3, -9, -2, -1, 1, 0, 2, 7, 3, 9, 0, -6, 2, 14, 4, 6, -7, -1, 2, 3, 2, -3, 1, -1, 3, 4, 2, 11, -1, 12, 2, -2, 1, -17, -1, -2, 2, 18, 5, 6, 6, 8, 1, 0, 3, 3, 3, 12, -3, 1, 1, -6, 3, 8, 1, 4, 4, 10, 1, -1, -8, 6, 8, 7, 3, 2, -2, -1, -5, -6, -5, 1, 0, 8, 4, 5, -1, -4, 4, 1, 4, 11, 0, 2, 2, 4, 0, 11, -3, -4, 4, -9, 4, 19, 0, 8, 2, 5, -1, 2, -4, 6, -2, 1, 0, -2, 2, 2, 3, 13, 5, 7, 4, -3, 3, 10, 3, 10, -3, 4, 1, 7, -2, -11, -5, -2, -5, -3, -2, 1, -2, 7, 3, 1, 2, 21, 11, 3, 1, 2, -2, -4, -4, 2, 0, -1, -5, 8, 2, 6, 6, 5, 0, -6, 2, 2, 2, 5, 2, 11, -1, 5, -1, 0, -3, -10, -3, 7, -1, -1, -1, 0, -7, 8, 10, 5, 2, 5, 0, 13, -4, 6, 1, 4, -2, -1, -1, 8, -1, 7, -2, 0, -3, -14, -3, -29, 1, 16, -3, 2, -5, 8, -1, 3, 3, 4, -3, 1, 2, 4, 0, 15, -2, 7, 2, 4, 0, 0, 3, 20, -5, 0, -1, -2, -1, -14, 1, -2, 0, 6, -3, 12, -1, 0, -2, 9, 2, -2, -6, -4, -2, 6, 2, 5, 3, 26, -2, 6, 2, 11, -2, 38, -10, 14, -7, 8, -1, 14, -5, 5, 0, -1, 2, 1, 0, 12, -6, 11, -3, 4, -9, 4, -1, -3, -7, -14, -8, -8, -3, -29, -5, -15, 1, -18, 3, -30, 3, -14, 4, -6, -1, -2, 1, 1, 1, -26, 4, -6, 3, 2, 2, -21, 1, 12, -3, -1, -2, 8, -4, 7, 0, 0, -3, 9, -2, -6, -2, 15, -2, 12, -6, 2, -4, -4, -5, -4, -2, 8, -8, 1, -4, 2, -1, -2, -1, 0, -3, 4, -2, 8, -2, 4, 1, 10, -4, 4, -4, 22, -4, 10, 3, 2, 3, -2, 4, -4, 2, -11, 0, -12, 8, -1, 3, 5, 1, 2, 3, 5, 1, 8, -2, 9, -4, 35, -6, 6, 3, 8, 1, -3, 4, -10, 7, -1, 2, 1, 3, 11, 3, 7, 4, 15, 3, 15, 8, 8, -2, 13, 0, 8, -3, -2, -3, 6, 1, 5, -3, 0, 5, 8, 8, -1, 6, -3, 3, -10, 3, 8, 15, 0, 5, -1, 2, -16, 6, 14, -2, 21, 1, 16, -2, 16, -11, 0, -2, -23, -2, -13, -7, 13, -4, 7, -6, 12, -2, 23, 4, 5, 9, 0, 3, 19, 2, 1, 1, -4, 2, 1, 1, 8, -1, 34, 10, 23, 4, 6, -2, -2, -2, 4, 0, 6, 3, -7, 2, 29, 8, 14, 0, -14, -2, 3, -1, -4, -4, 3, -2, 1, -2, -12, -2, -2, -2, 14, 0, 11, 1, 4, -2, 3, 0, 1, 3, 10, 4, 13, 2, 22, -2, 20, 7, 2, -1, 2, 1, 14, 2, 6, -5, -5, -3, 0, -3, 13, -2, 3, 2, 0, 5, 12, 1, 9, 5, -2, 3, -4, -1, -10, 10, 15, 5, 49, -3, 17, -3, 15, -4, -1, -2, 42, -8, 15, -7, 12, -4, 3, 1, 7, 4, 6, 8, -12, 0, -9, 6, -2, 5, -8, 2, -11, 2, -3, -3, -2, 4, 3, 5, 6, 2, -2, 2, 3, 11, -3, 2, -9, -1, -1, 2, 4, 3, -4, 1, 5, 4, 13, 2, 14, 6, 7, 6, 9, 13, 7, 6, 6, 1, -1, -2, 2, 0, 35, 0, 26, -4, -1, -7, -4, -7, -5, -6, -8, -3, -1, -2, 5, -3, 10, -3, 2, -4, 0, -10, -5, -3, 3, -10, -1, -13, 1, -4, 4, -3, 15, -5, 1, -1, -9, -6, 0, -5, -2, -4, -9, -3, -15, -12, -4, -1, -6, 0, 4, -4, 0, -1, -17, -4, -6, 2, 6, 3, -8, -1, -8, 3, -18, -1, 4, -4, 16, -4, 27, -1, 14, -2, 5, 2, 2, 4, 28, 9, 6, 8, 13, 7, 0, 6, -7, 7, 4, 7, 10, 2, 27, 3, 16, -11, 0, -10, -1, -3, 11, -5, 23, 1, -26, 3, -1, 5, 2, 4, 7, 1, -7, 13, -33, 7, -12, 0, -12, -3, -16, 0, -4, 2, 2, 4, -7, 6, 1, 2, 5, 8, 10, 8, -15, 12, -10, 5, 11, 8, 27, 6, 2, 2, 0, 3, -2, 4, -4, 4, 11, 0, 5, -4, 0, -3, 3, -3, -10, -7, 0, -3, 5, -3, -1, -2, -3, -2, 1, -2, 8, -2, 20, -1, 4, -1, 13, 0, 14, -4, 14, 0, 2, 1, -12, 1, -6, 4, -14, 1, -21, 5, -8, 7, 16, 3, 14, -4, 13, 1, 1, 1, -5, 3, -10, -1, -2, 1, 1, 1, 10, 4, 11, 1, 18, 0, 27, -6, 2, -3, 16, -5, 29, 0, 3, -1, -5, -4, -14, -4, -1, -5, 2, -4, -4, -4, 1, -4, 1, 3, 7, 7, 5, 1, 3, -1, 1, -6, -7, -8, 3, -2, 5, 0, 1, 1, -2, 3, 9, 1, 5, 4, -3, 4, -9, 7, 8, 9, 0, 3, -7, 3, -11, 1, -11, 7, -25, 5, -4, 4, 4, 5, -7, 3, -2, 3, 0, 2, 4, 2, 0, 2, 83, 4, 14, 0, 3, 1, 26, 2, 3, -2, -25, -7, 0, -2, 18, -5, -15, 5, 0, 2, 9, 2, 14, 1, 9, 4, -7, 2, -13, 7, -11, 1, 8, 3, 10, -2, 7, 0, -17, 5, -12, 1, 2, 2, 3, 0, 3, 1, 9, -2, 8, 2, 8, 4, -10, 1, 1, 2, 13, 0, 51, 9, 77, 6, -23, 0, -1, 2, 2, 2, 3, -1, 3, 1, 47, 1, 10, -1, -9, -4, 17, 2, 2, 0, -2, -2, 17, 3, 3, -1, 3, 2, 20, 3, 22, -4, -3, -4, -3, -1, 2, 0, 6, 3, -1, 4, -20, 7, 1, 0, 40, 1, 15, -2, 2, 1, -15, 1, 3, 3, -4, 2, 2, 4, 32, 10, 28, 5, 34, -4, 7, -3, -37, -6, 29, 0, 1, -2, 2, 0, 23, 1, 10, -2, -16, -8, -5, 1, 0, -2, 26, 0, 10, 5, 58, -1, 17, -3, 3, -1, -3, -2, 7, 1, 6, -1, 4, -5, -3, -2, 9, 2, 1, 0, -3, 2, 5, 0, 6, -7, 6, 0, -2, -4, -4, -3, -3, 3, -19, 3, 10, -6, 6, 1, 10, -3, -3, -3, -14, -6, -61, -14, 1, -1, -2, -2, -14, -2, -18, -7, -19, -2, -11, -5, -10, -1, -10, -7, -11, -3, 11, 1, 16, 6, 25, 0, 27, 5, 5, 2, 10, -1, 18, 5, 2, 1, -3, 1, -12, -2, -8, 1, -1, 1, 4, 3, 8, 1, 16, -1, 2, 2, 8, 0, -6, -2, 3, -2, 15, -3, 13, 1, 3, 2, -2, 2, 4, -1, 7, -5, -5, -4, 7, -2, -1, -6, -6, -4, 0, -2, 3, -2, 7, 0, -9, 3, 7, 5, 0, 4, 7, 2, -7, 2, -1, 1, 11, 2, 26, 2, 62, -2, 10, -2, -10, -1, -1, -2, 1, -2, 26, -5, 40, -1, 16, -1, 4, 0, -5, 1, 1, 1, 12, -1, 9, 5, -6, 5, 0, 2, 2, 2, 23, 2, 21, -5, 0, -1, 13, 2, 2, -1, -1, -2, 5, -1, 10, 4, 14, -1, 11, -3, -1, -2, 7, 0, 6, -1, 0, -2, 4, 0, -10, -4, 8, -1, 5, -3, -17, -3, 18, -2, 2, -3, 0, -3, -2, -1, -7, 0, -24, 6, 23, -13, 4, 1, 0, 3, 2, -1, 5, -3, -12, -2, 6, -1, 12, -10, 16, -4, 4, 1, 5, -4, 9, 2, 12, 8, -1, 2, 5, 6, 8, 6, 10, -7, 11, -3, 20, -1, 17, 4, 11, 0, 20, -4, 17, -5, -2, 2, 9, 2, -8, 1, 7, 4, 5, -1, 6, 2, 8, -4, 16, 1, -6, 4, 0, 4, -7, 1, 6, 1, 4, 3, 7, 1, -12, 1, -8, -2, -1, 4, 9, 3, 17, 0, 13, 2, -3, 2, -6, 3, 3, 1, 25, -4, 29, 0, 55, -5, 0, -2, -29, 1, -13, -3, 3, -1, 51, 2, -5, -4, -10, -3, -2, 0, 5, 4, -10, 2, -2, -4, 2, -2, -14, 0, -1, -4, 4, -1, 17, 2, 24, 11, 23, -1, 22, -3, 9, -3, 1, -2, -19, -2, -2, -2, 11, -1, 11, -3, 11, 0, 1, -1, -11, -4, 17, 3, 13, -2, 10, -6, -7, 0, 15, -3, 26, 1, 42, 4, 31, -1, 25, -2, 13, -3, 11, -6, 2, -4, -5, -9, 2, -1, 21, -4, 3, -10, 6, -4, -4, -5, -6, -2, 5, 0, 5, 5, 4, 2, -1, 6, 1, 4, 12, 4, 21, 2, 15, 1, 11, -3, 48, -2, 15, 5, 4, 0, 6, -3, 3, -7, 20, -3, 6, -6, 19, 1, 9, 4, 0, 2, -8, 9, -9, 1, 7, 4, 0, 5, 41, -3, 15, -3, 3, 3, 27, -2, 22, 1, 21, -5, 38, -5, 2, -2, 6, -1, 12, -5, -7197, 0, 117, 1014, 939, -16, -7, -11, -2, 0, -2, -3, 0, 1, -2, -11, -4, 1, -4, -5, 1, -7, -4, -9, -1, -1, -2, -4, 2, 1, -4, -8, -14, -2, 2, -5, -5, -1, -4, 6, -2, 6, -5, 3, -11, 2, 6, 2, 1, -3, -8, -1, -9, 5, -5, 1, -2, 13, -15, 9, -6, 12, -17, 7, -4, 8, -2, 3, -4, -9, 0, -7, -2, -4, -12, 0, -5, -4, -6, -3, 2, -1, -1, -2, -6, 0, -8, 2, -10, 3, -5, 5, -3, 16, -2, 4, -5, 12, -7, 16, -4, 9, 0, 31, 7, 3, 0, -4, -2, 5, -1, 1, 2, -4, 21, 1, 20, -3, 5, -7, 3, -4, -2, -1, 4, 3, 3, 7, -1, -3, 2, 1, 5, -10, 2, -1, -2, 2, -3, -5, 6, -1, 7, 4, 13, 4, -5, 9, 0, 5, -3, 11, 1, -2, 3, 8, 0, 0, 4, -12, 9, -5, 12, -2, 1, -12, -1, -4, -2, -3, -6, 2, -1, -1, -9, -5, 7, -3, 7, 0, 4, 3, 7, 0, 6, -14, 2, -6, 6, -6, 0, 0, 7, -5, 5, -4, 9, -12, 4, 1, 4, 2, 0, 9, 1, 7, -3, 7, 1, -5, 1, -6, 6, 8, 9, 21, 1, 15, -1, -9, 4, 8, 13, -2, 6, 2, 3, -5, 6, -8, 1, -7, -3, -19, 5, -10, -3, 120, -311, 1325, 19, 3, -6, -2, -4, -4, 8, -2, 0, -2, -3, -3, 9, 1, 2, -2, -3, -3, 6, 2, 11, -3, -1, -2, -3, -1, 3, -2, -2, -1, 4, -1, -1, -2, -5, -1, 0, -3, -4, -2, -7, 0, -1, -5, -10, -4, -18, -2, -16, -7, -23, -3, -3, -3, -14, -3, -31, 3, -6, 3, 3, 1, -1, 1, -5, -1, -10, 4, -6, -2, -24, 0, -2, 3, 1, 2, 4, -2, 9, 1, 8, 6, 4, 1, -12, -2, 3, 2, -2, 0, 1, 2, 7, 3, -11, -2, -4, 2, 2, 2, -4, 1, -18, 0, -9, -1, -4, 2, 24, 4, 18, 0, 2, 3, -5, -1, -9, 1, 13, 5, -21, 3, -20, -4, -11, 2, 4, 2, 8, -1, -3, 1, -2, 4, 10, -2, 6, 1, -11, 2, 7, 1, -6, 2, 1, 1, 6, -1, -3, 2, 3, 2, 8, -2, 1, -2, 7, 1, 1, -4, 3, 1, 0, 3, -10, 3, 9, 1, -12, 2, 4, 2, 9, 0, 21, -8, -2, -2, 4, -1, -2, -3, -5, -1, 6, -2, -2, -3, 4, -1, 2, -3, 4, 6, 3, 2, 7, -2, 2, 3, 0, 7, 3, 1, 14, -7, 2, 7, 11, 2, 11, -6, 3, -3, 1, 2, -4, 6, 8, 0, 7, -4, 8, 5, 6, -2, 7, 2, 1, 2, -2, 3, 6, 1, 5, 0, 9, -5, 4, 3571, 1038, -2, 1, 2, 1, 0, -2, 4, 241, 735, -2, 1, 0, 1, 2, -2, 4, -3565, -359, -2, 1, 1, 0, 1, -1, 5, -2996, -351, -2, 0, 0, 2, 2, -1, 0, -1, 4, -1351, -1118, -6, 1, 6, 0, 0, -1, 4, -1398, 249, -3, 2, 0, 1, 3, -3, 4, -1304, 218, -4, 1, 2, 0, 2, -1, 6, -1456, 376, 0, -2, -6, 2, -4, 3, 5, 0, 5, -3, 4, -501, 739, -3, 1, 2, 0, 1, -1, 4, 333, 860, 11, -2, -7, 0, -4, 2, 4, 344, 863, -10, -1, -7, 2, 17, -1, 7, 336, 865, -8, 1, 1, 2, 3, 0, 5, -1, 1, -1, -2, -1, 4, -50, 990, -1, -1, -2, 0, 3, 1, 5, -40, 985, -1, -2, -4, 1, 1, 1, 4, 0, 4, -1196, 879, -6, 0, 7, 1, -1, -1, 4, -1260, 361, -2, 0, 2, 1, 0, -1, 5, -1309, 362, -2, 1, 4, 0, 1, 0, -3, -1, 4, -1251, 342, -1, 1, 0, 1, 1, -2, 4, -1288, 369, 0, 1, 2, 0, -2, -1, 5, -1295, 356, 3, -1, -6, -1, 0, 1, 3, 1, 5, -1547, 500, -4, 1, 4, 1, 2, -1, -2, -1, 6, -3503, -423, 1, 0, -1, -2, -4, 3, 1, 1, 3, -2, 4, 1054, 908, -3, 1, 2, 1, 1, -2, 4, -1169, -1040, 0, -2, -2, 1, 2, 1, 4, 802, 322, 0, -2, -2, 1, 2, 1, 6, 738, 508, -8, 5, 1, 1, 4, -3, 4, -3, -1, 0, 4, 732, 514, -1, 1, 1, 2, 0, -3, 4, 2026, 60, -1, -1, 1, 2, 0, -1, 4, 2472, -34, -2, 0, 1, 4, 1, -4, 4, 2535, 687, -1, -1, -1, 2, 2, -1, 4, 3058, 1522, -7, 1, 5, 1, 2, -2, 5, 1347, 1391, -2, -2, -4, 1, 3, 2, 3, -1, 4, 1331, 1411, -3, 1, 1, 3, 2, -4, 4, 1110, 1605, -10, 0, 5, 2, 5, -2, 5, 368, 1181, -1, -1, 1, 1, 2, 1, -2, -1, 4, 372, 1189, -1, 2, 3, 0, -2, -2, 5, 2114, -210, 0, -1, -2, 1, 2, 1, 0, -1, 5, 3280, -1497, -5, 1, 0, 2, 9, 2, -4, -5, 5, 3297, -1351, -4, 1, 1, 5, 4, -3, -1, -3, 9, 3353, -1563, -5, -2, -9, 1, -13, -2, -4, 1, -2, 3, 17, -2, 13, 4, 3, -3, 5, 3266, -1336, -1, -1, -3, 3, 3, 0, 1, -2, 12, 3342, -1546, 44, -3, 1, -1, -17, -4, -22, 1, -13, -4, -11, 7, 9, 2, -5, 3, 2, 1, 10, 0, 2, -2, 5, 3397, -1472, -7, 1, 6, 5, 3, -4, -2, -2, 4, 3259, -1511, -3, -3, -4, 1, 7, 2, 7, 2020, -1314, -9, 0, -6, 2, 6, 4, 7, 0, 7, -3, -5, -3, 7, 1716, -1339, -3, -1, -7, 4, 1, 2, 9, -1, 3, -3, -3, -1, 7, 1852, -1316, -5, 0, -2, 1, 5, 1, 3, -1, 0, 0, -1, -1, 5, 1731, -1335, -6, 0, 5, 1, 3, 0, -2, -1, 4, 1707, -1332, -6, 0, 2, 2, 4, -2, 5, 1398, -1438, -2, -3, -2, 2, 2, 1, 2, 0, 5, 1369, -1446, 4, 4, 4, -1, -1, -2, -7, -1, 7, 1932, -1321, 7, 0, 1, -2, -12, -1, -2, 0, 2, 2, 4, 1, 7, 1440, -1413, -7, 3, 0, 3, 3, 2, 5, -5, 1, -2, -2, -1, 5, 3252, -1330, -2, 0, -4, 2, 0, 3, 6, -5, 4, 2005, -1324, -3, 0, 4, 2, -1, -2, 4, 1977, -1329, -5, 1, 7, 0, -2, -1, 8, 2068, -1309, -4, 0, -2, 3, -6, 1, -1, 2, 8, -1, 1, -3, 4, -2, 5, -2905, -1514, -18, 3, 8, 1, 7, -2, 3, -2, 6, -2932, -1539, -10, -1, 0, 3, 17, -1, 2, -1, -9, 0, 4, -2648, -1489, -9, 0, 6, 1, 3, -1, 6, -2972, -1540, -13, 0, -1, 2, 16, -1, 1, -1, -3, 0, 5, -2987, -1534, 21, -1, -14, -2, -9, 2, 2, 1, 7, -2621, -1492, -16, 1, -6, 2, 8, 3, 15, -2, 1, -2, -2, -2, 8, -2391, -1482, -7, 0, 5, 2, -3, 4, 12, 0, 6, -2, -3, -2, -10, -2, 6, -2335, -1483, -10, -1, -3, 2, 20, 5, 5, -1, -12, -5, 7, -2547, -1492, -11, 1, -4, 2, -1, 2, 18, -2, 2, -1, -4, -2, 5, -2984, -1547, 5, -1, -10, 1, -4, 1, 9, -1, 7, -3240, -1662, -21, 0, -10, 2, -5, 3, 28, -1, 15, -3, -7, -1, 5, -3005, -1536, -12, 1, 13, 1, 2, -1, -3, -1, 5, -2934, -1525, -4, 0, -10, 4, 9, -1, 5, -3, 5, -2936, -1533, -2, -1, -9, 2, 4, 1, 7, -2, 8, -3209, -1632, -56, 2, -14, 2, 2, 2, 13, 0, 15, 0, 30, -3, 10, -3, 4, -3008, -1547, -22, 2, 10, 1, 12, -3, 4, -3079, -1601, -36, 4, 2, 2, 34, -6, 5, -2985, -1542, -24, 0, -7, 2, 19, 3, 12, -5, 4, -3160, -1642, -20, 6, 23, -5, -3, -1, 5, -118, -1411, -5, -1, -6, 3, 10, 1, 1, -3, 7, 61, -1412, -7, 0, -2, 1, 12, 3, 1, -1, -1, -1, -3, -2, 5, -59, -1424, -7, 0, -2, 3, 3, 0, 6, -3, 6, 26, -1405, -3, -3, -4, 6, 9, 1, 1, -2, -3, -2, 10, -51, -1415, 9, -1, -5, -5, -9, -2, 0, 3, -3, 1, -1, 2, -11, 3, 10, 1, 10, -2, 6, 91, -1410, -7, 1, -3, 3, 9, 1, 2, -2, -1, -3, 5, 971, -1336, -5, 1, 7, 1, 3, -2, -5, 0, 8, 324, -1400, -1, -1, -11, 2, -1, 2, 7, 2, 13, 1, -5, -3, -2, -3, 7, 537, -1408, -10, -1, -7, 2, -1, 2, 7, 4, 6, -1, 5, -6, 10, -622, -1596, 5, 1, 1, 2, 3, -2, 21, -3, -16, -2, -28, 3, -4, 2, 6, 2, 12, -3, 5, -679, -1586, -53, 0, 1, 2, 20, 2, 32, -4, 7, -66, -1411, -4, 1, 7, 4, 7, 0, 2, -2, -1, -2, -11, -1, 15, -412, -1478, -1, -5, 5, -3, 0, -3, -2, -1, -6, 1, -4, 4, -3, 2, -18, 1, 18, 3, 6, 5, 3, 1, 2, 1, 2, -2, -2, -4, 5, -322, -1454, -7, 1, -1, 2, 4, 1, 4, -4, 5, -250, -1443, -4, -1, -5, 3, 3, 1, 6, -3, 5, -647, -1593, -5, 0, 4, 2, 9, 0, -8, -2, 7, -914, -1210, 9, -3, 1, -2, -12, 3, -3, 0, 0, 1, 5, 1, 4, -1081, -1226, -3, 1, 4, 2, -1, -3, 9, -1345, -1589, -4, -1, -22, 1, 5, 3, 12, 2, 13, -1, -4, -2, -1, -1, 1, -1, 6, -1103, -1224, -3, -1, -3, 3, 1, 1, 15, -1, -10, -2, 10, -1111, -1263, 8, -1, 1, -2, -1, -1, -14, 1, -11, -3, -2, 2, 2, 2, 7, 2, 10, 0, 6, -1117, -1271, -2, -1, -6, 3, 10, 1, 1, -2, -3, -1, 6, -1145, -1291, -4, 0, 0, 2, 11, 2, -2, -2, -5, -2, 5, -1177, -1246, -4, -1, -3, 1, 3, 1, 4, -1, 11, -1160, -1238, 5, 0, 2, -2, -10, -1, -1, -2, -5, 0, -2, -2, -5, 2, -4, -1, 6, 4, 14, 2, 5, -1239, -1282, -2, 0, 1, 1, 4, 2, -3, -3, 9, -1240, -1394, -2, -1, -2, 5, -7, 6, 6, 0, 9, -4, 0, -2, -2, -1, -2, -3, 5, -1266, -1297, -5, -1, 2, 2, 5, 1, -2, -2, 9, -1247, -1288, -5, -2, -4, 0, 6, 5, -2, 3, 3, 2, 8, -3, -3, -4, -3, -1, 4, -1252, -1261, 1, 3, 5, 1, -6, -4, 4, -1188, -1249, -5, 2, 5, 0, 0, -2, 6, -1121, -1262, -6, -1, -5, 2, 2, 1, 9, 0, 0, -2, 9, -1213, -1251, 16, -1, -7, -3, -4, 3, -13, -2, -2, 2, 3, 0, 4, 3, 3, -2, 5, -1148, -1276, 6, -1, -5, -1, -7, 2, 6, 0, 5, -1223, -1400, -5, 1, 1, 2, 4, -1, 0, -2, 4, -1213, -1375, -7, 1, 4, 0, 3, -1, 6, -1215, -1414, -3, 0, -1, 3, 10, 0, -1, -2, -5, -1, 5, -1211, -1421, -8, 2, 7, 1, 2, -2, -1, -1, 5, -1210, -1259, -2, -1, -3, 1, 2, 1, 3, -1, 7, -1213, -1277, -6, 0, 3, 0, 2, 4, 3, -1, -3, -2, 1, -1, 4, -1876, -1458, -6, 1, 2, 1, 4, -2, 12, -1823, -1464, -7, 0, 1, 5, 2, 1, -6, 6, 7, 1, 10, -1, 0, -3, -2, -1, 2, -1, 0, -3, -7, -4, 6, -2091, -1463, -7, -1, -3, 1, -2, 3, 4, 1, 8, -4, 7, -1901, -1453, -3, 0, -1, 0, 1, 1, 13, 3, 2, -3, -12, -1, 5, -1434, -1405, 7, -1, -7, -3, -2, 3, 2, 1, 7, -1440, -1394, -4, -1, -12, 2, -3, 2, 2, 2, 8, 0, 9, -5, 6, -1478, -1467, -3, 0, -2, 1, 6, 4, 6, 0, -7, -5, 9, -1317, -1317, -6, 0, 0, 2, 2, 0, 2, 4, 6, 0, 0, -2, -3, -1, -1, -3, 5, -1332, -1324, -5, -2, 1, 4, 5, 0, -1, -2, 6, -1347, -1355, -7, 0, -1, 2, 10, 1, 2, -1, -4, -2, 5, -1347, -1338, -5, 0, 3, 3, 4, -2, -2, -1, 5, -3600, -336, 3, 2, 1, -1, -4, -4, 0, 3, 4, 3600, -339, -2, 0, 2, 3, 0, -3, 5, -1578, 165, -1, 4, 1, 0, 1, -2, -1, -2, 6, 3096, 986, -4, 0, 0, 2, 4, 5, 2, 0, -2, -7, 4, 1186, 1626, -14, 1, 9, 1, 5, -2, 7, 1088, 1609, -2, -1, -10, 2, 2, 0, 0, 2, 10, -1, 0, -2, 6, 1223, 1619, -22, 1, 11, 2, 17, 0, 2, -1, -8, -2, 6, 1070, 1604, -17, 0, -9, 1, 20, 3, 13, -3, -7, -1, 7, 1142, 1607, 0, -3, -2, -3, -26, 1, 6, 2, 1, 3, 21, 0, 6, 1194, 1599, -16, 1, 1, 1, 12, 1, 7, -2, -4, -1, 5, -1329, -1105, -4, 0, 3, 2, 1, -1, 0, -1, 4, -1501, -898, -2, 2, 1, 0, 1, -2, 9, -1510, -975, -2, 0, -1, 3, 3, 5, -1, 6, 3, 1, 5, -9, 0, -3, -7, -3, 7, -1506, -1014, -1, -1, -2, 0, 0, 5, 7, 0, -4, -2, 0, -2, 9, -1488, -1058, 15, -3, 10, -6, -8, 1, -6, 4, -8, 0, -9, 7, 3, 0, 3, -3, 23, -1394, -1098, 16, -2, 9, 1, 1, -2, -4, -2, 6, -2, -1, -2, 5, -3, 1, -3, -6, 3, -10, 1, -2, 2, 1, 2, -6, 2, -2, 0, -1, -3, 3, -4, -5, 2, -4, 2, 0, 1, -7, 2, 2, 5, 4, 0, 9, -1502, -977, -6, -6, -2, -2, -3, 1, 3, 2, -3, 3, 1, 2, 10, 2, 0, -2, 5, -1202, -1028, -3, 0, 0, 2, 4, 0, -1, -2, 4, -525, -1169, 0, -1, -4, 2, 4, -1, 8, 1075, 253, 9, 0, 6, -2, -7, -4, -9, -1, -8, 5, 5, 3, 4, -1, 4, 1067, 485, -3, 1, 4, 2, -1, -3, 6, 1174, 404, -1, 0, 0, 3, 5, 7, 1, -4, -5, -6, 11, 1124, 538, -5, -4, -2, 1, -9, -3, -2, 1, 9, 3, 0, 3, 3, -1, 6, 2, 2, -1, -2, -1, 4, 1079, 484, -6, -1, 4, 2, 2, -1, 12, 840, 334, 1, 0, 0, 2, 2, -2, 0, -3, -2, 2, -3, 1, -2, 3, 1, 1, 0, 2, 2, -1, 1, -5, 12, 803, 314, 1, -1, 1, 1, 3, -2, -8, 0, -1, 2, 2, 0, -2, 1, 1, 2, -1, 1, 3, -1, 1, -3, 6, 1012, 518, 0, -2, -3, 3, 0, 6, 3, 0, 0, -7, 4, 856, 279, -2, 1, 1, 1, 1, -2, 6, 965, 592, -1, 0, -2, 4, 2, 4, 3, -4, -2, -4, 4, 3587, -362, -2, 1, 1, 2, 1, -3, 4, 3577, -355, -2, 1, 1, 1, 1, -2, 6, 3369, -336, 0, -1, -5, 1, -1, 3, 1, 1, 5, -4, 5, 3366, -327, -6, 1, -1, 1, 4, 3, 3, -5, 6, 3369, -351, 3, -3, -2, -2, -7, 2, 2, 3, 4, 0, 5, 3358, -309, -5, 0, 3, 3, 4, 0, -2, -3, 12, 3335, -297, 1, -6, 2, 0, 2, 4, 2, 0, 2, -10, -2, -3, -7, -1, -2, 5, -2, 13, 1, 2, 3, -4, 5, 3364, -319, -2, 5, 1, 5, 2, -9, -1, -1, 5, 3364, -307, -1, -1, 0, 2, -1, 6, 2, -7, 7, 3348, -322, 9, -7, -8, -2, -2, 8, -4, 1, 2, 4, 3, -4, 5, 3344, -314, -2, 0, 0, 2, 3, -1, -1, -1, 10, 3198, -171, -19, 10, -7, 6, -3, 4, 6, -1, 7, -6, 7, -3, 8, -6, -1, -1, 2, -3, 9, 3150, -147, -1, -2, -7, 3, -12, 11, -1, 2, 3, 0, 9, -5, 3, -5, 6, -4, 4, 3073, -82, -1, 0, 1, 1, 0, -1, 10, 2423, 121, 1, -1, 4, 0, 0, -1, -2, -2, -2, 2, -5, -1, -1, 1, 3, 3, 2, -1, 4, 2687, 690, -2, -2, -1, 2, 3, 0, 5, -1502, -957, -3, 2, 1, 0, 5, 1, -3, -3, 4, -1493, -872, -4, 1, 2, 0, 2, -1, 5, -1473, -896, -3, 3, 0, 2, 3, -1, 0, -4, 8, -1491, -972, -7, -1, -6, 10, 0, 4, 7, 2, 0, -3, 5, -7, 1, -5, 7, -1291, -1094, 15, -1, -3, -1, -7, 0, -7, -2, -2, 1, 4, 3, 4, -1238, -783, 0, -2, -4, 3, 4, -1, 4, -1194, -1045, -1, 0, -1, 2, 2, -2, 5, -1220, -1036, 3, 0, -2, -3, -4, 2, 3, 1, 22, -1458, -1070, 0, -2, 8, 0, 6, -4, -4, -4, -9, -2, -2, 1, 3, 2, 1, 2, -6, 0, -1, -3, -2, 0, -2, 1, 0, 4, -3, 0, -4, 4, -4, 0, 3, 2, 5, 1, 7, -2, 1, 2, 3, -2, 8, -1342, -1103, -5, -3, -3, 2, -5, -1, -6, 1, -5, 4, 21, 0, 3, -3, 11, -1420, -1097, 4, -2, 8, 1, 2, -4, -4, -2, -2, 2, -7, 1, -5, 3, -4, -1, 0, 2, 8, 0, 4, -1346, -1116, -5, 2, 4, 2, 1, -4, 8, -1491, -1026, -1, -2, -9, 0, -5, -4, 3, 6, 2, 0, 9, 2, 1, -2, 7, -1501, -1006, -4, -2, -4, 1, 2, 7, 9, -2, 1, -2, -4, -2, 7, -1496, -1033, 0, -3, 5, -3, -3, -7, -3, 1, -5, 9, 6, 3, 5, -1476, -877, 0, -1, -3, 0, -4, 1, 7, 0, 9, -1428, -1081, 8, -1, 0, -3, -3, -2, -6, 2, -10, -1, -5, 5, 4, 3, 12, -3, 5, -1483, -1039, -6, 2, -1, 2, 7, -2, 0, -2, 17, -1475, -888, -5, -2, 0, -2, 3, -5, 2, -5, 0, -3, -2, -2, -5, 1, 0, 2, -10, 11, 2, 1, 0, 3, 8, 1, 0, 4, 2, 1, 6, -2, -1, -3, 10, -1486, -914, -3, -1, -5, 0, 0, 2, 4, 4, 0, 3, 4, 3, 0, -6, 1, -3, -1, -2, 4, -1471, 909, -8, 0, 10, 5, -2, -5, 4, -1474, 912, -3, -1, 6, 3, -3, -2, 4, -1219, 910, -3, 1, 4, 0, -1, -1, 7, -1238, 946, 3, -1, -5, 0, 1, 3, 8, 5, 3, 0, -10, -7, 4, -1290, 958, -4, -3, 1, 2, 3, 1, 4, -1289, 959, -3, -1, 2, 2, 1, -1, 4, -1421, 937, -1, 1, 5, 2, -4, -3, 4, -1335, 894, -3, -1, 2, 3, 1, -2, 6, -1364, 887, -2, -1, 0, -1, -2, 1, 2, 3, 2, -2, 7, 2277, -142, -14, -2, -8, 3, 2, 3, 23, 1, 2, -3, -5, -2, 5, -3479, -373, -1, -1, -1, 1, 2, 2, 0, -2, 4, -3028, -338, -2, 1, 1, 2, 1, -3, 9, -3147, 37, 3, -2, -1, 0, -7, 3, 3, -1, 2, 2, -2, 1, 3, -1, -1, -2, 5, -2780, -194, 3, -1, -4, -2, -2, 2, 3, 1, 4, -2781, -199, -2, -1, 0, 1, 2, 0, 8, -2986, -354, 2, -1, 0, -2, -3, 2, -5, 0, -1, 4, 5, 1, 2, -4, 5, -2801, -178, -3, -1, -1, 3, 4, 0, 0, -2, 4, -2802, -189, -1, 2, 2, 0, -1, -2, 6, -3447, -269, 3, -5, 0, -2, -7, 0, -5, 6, 9, 1, 5, -3579, -345, -1, -1, 0, 3, 2, -1, -1, -1, 4, -3187, 78, 2, -2, -3, 1, 1, 1, 6, -3429, -281, -9, 1, -3, 3, 4, 1, 5, -2, 3, -3, 4, -3415, -287, -1, 1, 5, 1, -4, -2, 5, -3396, -382, -2, -1, -1, 2, 2, 2, 1, -3, 4, -3498, -426, 0, -3, -1, 2, 1, 1, 5, 2692, 148, -1, -1, -1, 4, 3, 3, -1, -6, 5, 2915, 303, -1, -1, 0, 2, 2, 1, -1, -2, 6, 2895, 265, -2, 1, 0, 3, 4, 3, 1, 0, -3, -7, 4, 2913, 299, -1, -1, 0, 3, 1, -2, 5, 2763, 190, -2, -2, 2, 4, 1, -1, -1, -1, 7, 3570, -379, -3, -2, -1, 1, -3, -2, -4, 0, 8, 3, 3, 0, 6, 3352, -285, -3, -1, -1, 2, 2, 1, 2, -1, 0, -1, 5, 3350, -278, -2, 2, 2, 2, 1, -2, -1, -2, 4, 3398, -404, -1, -1, -2, 1, 3, 0, 8, 3390, -391, -1, -2, -2, 1, -3, 2, 1, 3, 2, 0, 0, -2, 3, -2, 6, 3387, -379, -2, -1, -5, 3, 0, 4, 3, 0, 4, -6, 7, 3360, -429, 3, 0, -1, -3, -3, -1, -3, 5, 4, 1, 0, -2, 4, 3331, -414, 2, 6, 0, -1, -2, -5, 10, 3348, -423, -7, 3, 0, 2, 3, 2, -3, 2, 3, 1, 2, -2, 0, -3, 3, -3, -1, -2, 4, 3351, -452, -2, -1, 0, 2, 2, -1, 5, 3339, -233, -3, -1, -1, 2, 2, 0, 2, -1, 6, 3323, -215, -5, -2, -2, 1, 4, 3, 3, -1, 0, -1, 6, 3212, -236, -3, 0, -4, 3, -5, 1, 0, 3, 12, -7, 11, 3215, -166, 5, -6, -1, -4, 4, -3, 4, -13, -10, 9, -2, 4, -2, 7, 1, 1, -2, 4, 3, 1, 9, 3234, -208, 8, -1, 5, -7, -9, 1, -7, 4, -1, 4, -4, 0, 0, 3, 8, -4, 5, 3231, -193, 0, -2, -3, 1, -1, 7, 4, -6, 5, 3184, -182, -3, 0, 2, 2, 2, -1, -1, -1, 5, 3203, -180, 5, -3, -2, 0, -4, 1, 1, 2, 4, 3194, -170, -3, 0, 0, 2, 3, -2, 11, 3155, -165, 3, -5, -2, -2, -4, 3, -1, 4, -5, -2, -2, 2, 6, 6, 2, -1, 1, -4, 2, -1, 5, 3162, -174, -3, -1, -1, 4, 4, 0, 0, -3, 5, 3148, -174, -4, 3, 4, 3, -1, -5, 1, -1, 5, 3134, -158, -4, 4, 1, 3, 5, -3, -2, -4, 6, 3143, -162, -2, 0, -2, 2, 1, 3, 4, -2, -1, -3, 5, 3117, -142, -3, 0, 1, 3, 2, -2, 0, -1, 5, 3166, 136, -2, 0, -1, 3, 3, 0, 0, -3, 6, 3511, -726, 0, -1, -2, 1, -2, 2, 1, 2, 3, -4, 5, 3478, -817, -2, -1, 0, 2, 3, 2, -1, -3, 5, 3335, -913, 0, -2, -4, 1, 3, 2, 1, -1, 11, -3524, -875, -4, -2, 0, 2, -2, 0, 3, -6, -3, -1, -3, 1, 2, 4, -6, 1, 6, 2, 7, -1, 4, -3524, -886, -1, 1, 3, 0, -2, -1, 5, 3384, -1050, 1, -1, -2, 0, -3, 1, 4, 0, 8, 3324, -1015, 1, -2, -7, 1, 4, 2, 0, 3, 3, 0, -1, -3, 0, -1, 9, 3363, -937, -2, -2, 4, -1, 0, -1, -15, -4, 6, 7, 0, 4, 3, 0, 4, -3, 5, 2742, -316, -1, 0, -2, 2, 1, 2, 2, -4, 5, 2732, -313, -2, 0, 0, 2, 2, 0, 0, -2, 4, 2652, -226, -2, 5, 2, 2, 0, -7, 4, 2981, -406, -2, 0, 1, 3, 1, -3, 5, 2926, -365, 1, -3, -1, -2, -4, 5, 4, 0, 5, 2846, -214, -2, -1, -1, 2, 1, 1, 2, -2, 5, 2847, -204, -1, -1, -2, 1, 2, 1, 1, -1, 4, 2843, -203, -1, 1, 1, 1, 0, -2, 7, 2790, -331, -3, -3, -4, 0, 3, 5, 6, 1, 2, -2, -4, -1, 5, 2789, -342, -1, 0, 2, 2, 1, -2, -2, 0, 11, 2734, -276, 4, 0, -3, -5, 1, -2, 3, -1, -1, -2, -11, 2, 2, 1, 0, 6, 4, 3, 1, -2, 4, 2725, -276, -3, 0, 2, 3, 1, -3, 4, 2732, -228, -2, 0, 6, 8, -4, -8, 5, 2727, -232, -3, -2, 1, 2, 5, 3, -3, -3, 8, 2609, -234, 3, -2, -11, 0, 0, 2, 3, 1, -1, 3, 3, 3, 3, -7, 10, 2612, -228, 8, 1, 5, 3, 6, -5, -2, -3, -10, -7, -9, 7, -3, 8, 2, 0, 3, -4, 5, 2504, -292, -1, -1, -1, 1, 1, 3, 1, -3, 4, 2492, -308, -2, 0, 0, 3, 2, -3, 4, 2309, -416, -3, -1, 3, 4, 0, -3, 4, 2264, -521, -5, 5, 0, 5, 5, -10, 6, 2947, -868, -1, -2, -3, 0, -1, 1, 4, 3, 1, -2, 5, 2962, -854, -1, 0, 0, 2, 2, -1, -1, -1, 4, 2949, -865, -3, 2, 1, 1, 2, -3, 5, 2896, -810, -1, -2, -1, 2, 2, 1, 0, -1, 7, 2879, -802, -2, 4, 1, 4, 2, 2, 2, -1, 1, -6, -4, -3, 5, 2967, -806, 2, -3, -1, -1, -8, 2, 7, 2, 9, 2960, -795, 6, -5, -1, -2, 1, -1, -4, -2, -4, 7, -3, 1, 4, 2, 1, 0, 4, 2965, -810, -1, -2, -2, 2, 3, 0, 13, 2752, -715, 7, 0, 3, -2, -9, -1, -1, -3, -3, -1, -5, 2, -9, -1, -4, 3, 2, 3, 14, 3, 5, 0, 0, -3, 4, 2910, -767, -4, -1, 0, 2, 4, -1, 5, 2906, -770, 1, -1, -4, 0, 1, 2, 2, -1, 4, 3071, -549, -2, -5, 0, 6, 2, -1, 4, 3069, -546, -2, 3, 2, 2, 0, -5, 9, 3062, -515, -2, 0, 0, 4, 1, 7, 4, 4, -2, 4, 2, 1, 2, -6, -5, -14, 7, 3023, -470, 2, -1, 1, -3, -1, -2, -4, 5, 0, 2, 2, -1, 4, 2999, -444, -2, 1, 1, 2, 1, -3, 4, 2347, 164, -1, 0, 0, 2, 1, -2, 6, 2342, 158, -1, -2, -2, 2, 1, 3, 2, 0, 0, -3, 6, 2398, 210, -2, -1, -1, 2, 2, 2, 3, -2, -2, -1, 4, 2397, 231, 0, -3, -2, 1, 2, 2, 7, 2402, 243, 3, 1, 1, -4, -6, 0, -3, 4, 1, 2, 4, -3, 5, 2401, 234, -2, 0, -2, 5, 4, -1, 0, -4, 6, 2453, 209, -2, 0, 0, 3, 3, 3, 1, -2, -2, -4, 8, 2467, 189, -1, 1, 2, 9, 6, 10, 7, 16, -1, -17, -6, -5, -7, -14, 4, 2475, 226, 1, -3, -1, 0, 0, 3, 9, 2492, 196, -5, -3, -5, -1, -3, 0, -3, 4, 7, 7, 4, 0, 5, -2, 0, -5, 6, 2496, 183, 0, -1, -3, 1, 0, 2, 2, 0, 1, -2, 5, 2474, 185, 0, -2, -2, -1, -2, 2, 4, 1, 7, 2405, 105, -1, -2, -2, 1, -3, -2, -3, -1, 7, 6, 2, -2, 7, 2442, 129, -3, -1, -2, 5, 4, 2, 5, -2, 0, -1, -4, -3, 5, 2521, 195, -1, 2, 2, 4, 1, -5, -2, -1, 5, 2514, 198, -4, 4, 0, 4, 3, 3, 1, -11, 4, 2405, 275, 0, -1, -3, 3, 3, -2, 6, 2438, 271, 4, -2, -2, -5, -3, 3, 0, 4, 1, 0, 6, 2442, 247, -2, -5, -2, 5, 2, 5, 3, 1, -1, -6, 4, 2446, 251, -1, -1, 1, 2, 0, -1, 4, 2453, 246, -5, 3, 4, 1, 1, -4, 5, 2466, 257, 1, -3, -8, 8, 2, 0, 5, -5, 5, 2475, 249, 1, -2, -4, 4, 0, 3, 3, -5, 9, 2474, 246, 7, -7, 0, -4, -12, 9, -6, -5, 2, 9, 0, 4, 6, -3, 3, -3, 7, 2487, 273, -4, -2, -2, 2, 1, 7, 2, 2, 4, -5, -1, -4, 4, 2444, 281, -5, 2, 0, 2, 5, -4, 7, 2441, 300, -2, -2, 1, -3, -1, -2, -3, 6, 1, 2, 4, -1, 5, 2438, 378, -2, -1, 3, 3, 1, -1, -2, -1, 5, 2425, 382, 0, -2, -1, 1, 0, 3, 1, -2, 4, 2430, 387, 1, -2, -4, 2, 3, 0, 4, 2439, 407, 0, 2, 2, 0, -2, -2, 4, 2438, 416, -2, -2, 1, 3, 1, -1, 5, 2960, -117, -4, 4, 0, 3, 5, -2, -1, -5, 5, 2943, -109, -3, 3, 3, 2, 1, -1, -1, -4, 5, 2920, -95, -1, 0, -1, 2, 2, 2, 0, -4, 7, 2941, -39, 8, -1, -5, -4, -9, 1, -4, -1, 2, 5, 8, 0, 5, 3093, -109, -2, 7, 2, 2, 2, -4, -2, -5, 5, 3053, -63, 0, -1, -2, 2, 2, 1, 0, -2, 4, 3042, -59, -1, -1, -2, 3, 3, -2, 4, 3039, -57, 0, 3, 1, -2, -1, -1, 6, 2995, -31, -2, -1, -2, 3, 1, 2, 2, -2, 1, -2, 6, 3009, -53, -6, 0, -4, 4, 6, 1, 4, -1, 0, -4, 6, 3022, -200, 4, 1, -1, -5, -6, 2, -4, 8, 7, -6, 5, 3007, -190, -5, 3, 2, 3, 2, -1, 1, -5, 7, 3011, -187, 5, -1, 2, -5, -9, 1, 1, 1, -1, 4, 2, 0, 7, 3022, -175, 0, -1, -1, 1, 1, 4, -2, 1, 2, 2, 0, -7, 6, 3053, -179, 6, -2, 0, -3, -5, 1, -4, 3, 3, 1, 4, 3018, -211, 0, -2, -2, 1, 2, 1, 4, 3086, -227, -4, -2, -2, 2, 6, 0, 6, 3071, -230, 4, -2, -4, -1, -3, 2, -4, 5, 7, -4, 4, 2872, -170, -6, 3, 6, -1, 0, -2, 9, 2708, -13, 10, -2, 9, -7, -4, -2, -5, 0, -3, 8, -2, -2, -4, 3, -1, 2, 5, 2709, -32, 29, -4, -13, -2, -15, 5, -1, 1, 5, 2699, -22, -2, 0, 0, 2, 2, 0, 0, -2, 5, 2778, -168, -6, 1, -1, 1, 5, 3, 2, -5, 6, 2607, -34, 1, -5, -3, -2, -7, 1, -3, 3, 12, 3, 5, 2620, -26, -4, 1, -3, 6, 8, 1, -1, -8, 5, 2618, -16, -1, -1, -9, -1, 2, 1, 8, 1, 5, 2613, -11, -4, 1, 3, 2, 2, -1, -1, -2, 16, 2616, 0, 10, -3, 1, -3, -2, -1, -6, 0, -5, 5, -1, -1, 5, -4, 0, -1, -3, -1, -1, 3, -3, -1, -1, 2, -5, 1, 2, 3, 9, 1, 8, 2569, 41, -3, 0, -2, 5, 3, 3, 5, 3, 2, -3, -2, -5, -3, -3, 4, 2549, 0, -1, 0, 1, 3, 0, -3, 4, 2548, 13, 0, 2, 1, 0, -1, -2, 5, 2545, -10, -3, 0, 1, 4, 3, 0, -1, -4, 4, 2546, -16, -3, 1, 1, 3, 2, -4, 13, 2551, -6, 3, -3, -2, -3, 5, -2, 0, -3, -2, -1, -3, 3, -3, -1, 0, 3, -3, 3, 0, 3, 3, -1, 2, 2, 7, 2563, -33, -12, -2, -3, 2, 1, 4, 4, 2, 5, -2, 5, -4, 11, 2695, -114, -1, -12, -1, -1, -4, 0, -6, 6, 3, 1, 1, 3, -3, 3, 3, 0, 4, 5, 4, -5, 9, 2691, -129, -5, -8, -2, -1, -2, 1, 0, 8, 2, 0, -2, 0, 0, 5, 9, -5, 7, 2659, -118, -2, -2, 2, 6, 3, 8, 1, -1, -1, -5, -3, -6, 6, 2656, -117, -1, -2, -1, 1, -1, 6, 2, -1, 1, -4, 4, 2574, -71, -2, -1, 0, 2, 2, -1, 4, 2571, -72, -3, -1, 1, 3, 2, -2, 6, 2565, -73, -5, -2, -1, 1, 6, 4, 2, 0, -2, -3, 16, 2464, -91, 0, -5, -2, 2, -1, -1, -2, -8, 4, -1, 1, -3, -5, -1, -3, -5, -3, 0, -1, 3, 3, 6, 2, 12, 2, 3, 3, 1, 2, -3, 10, 2453, -105, -2, -3, -5, 0, 0, 2, 2, 5, -1, 6, 7, 3, 1, -7, -3, -4, 1, -2, 6, 2441, -109, -1, 0, -4, 4, 2, 4, 3, -2, 0, -6, 5, 2465, -82, -3, -3, -3, 4, 5, 1, 1, -2, 6, 2521, -49, -1, 1, -3, 6, 1, 3, 2, -1, 1, -9, 6, 2520, -36, 7, 0, -8, -2, -10, -1, -1, 2, 12, 1, 9, 2499, -34, 5, 0, 2, -4, -6, -1, -3, 1, -9, -2, -1, 3, 1, 4, 11, -1, 4, 2477, -39, -1, -1, 0, 2, 1, -1, 13, 2464, -23, 1, -5, 4, 3, 2, -2, -1, -2, -3, -1, -2, 1, -2, -3, 0, 6, -5, -6, -2, 3, 2, 5, 6, 1, 4, 2463, -36, -1, -2, 0, 2, 1, 0, 5, 2437, -8, 1, -2, -5, -1, 2, 3, 2, 0, 8, 2536, 81, -2, 0, 2, 4, -2, 2, 1, 4, 2, -1, 1, -4, -2, -5, 4, 2513, 69, -3, 0, -1, 6, 4, -6, 6, 2411, -126, -1, -3, -1, 5, 1, 8, 1, -3, 0, -7, 5, 2640, -144, -1, -1, -4, 3, 3, 0, 2, -2, 5, 2617, -166, -1, -1, 4, 5, 4, -1, -7, -3, 9, 2626, -160, -4, 0, 1, 6, 8, 11, 2, 1, 2, -2, -2, -1, 1, -4, -8, -11, 6, 2597, -159, -3, -2, -2, 3, 0, 2, 4, 0, 1, -3, 4, 2573, -144, -2, 1, 2, 2, 0, -3, 5, 2556, -162, 6, -1, -2, -2, -4, 1, 0, 2, 5, 2548, -152, -1, -1, 0, 3, 3, -1, -2, -1, 10, 2536, -153, 0, -2, -4, -1, -3, -3, -8, 1, -5, -2, 3, 7, 5, -1, 8, 3, 4, -2, 4, 2513, -163, -1, -3, -2, 1, 3, 2, 7, 2468, -206, -2, -1, 0, 2, 3, 2, 1, -1, -2, -1, 0, -1, 6, 2459, -218, -2, 0, 0, 3, 10, 6, 1, -4, -9, -5, 5, 2438, -212, -4, 1, 3, 2, 3, 0, -2, -3, 9, 2491, -163, 1, -1, 9, 0, 1, 0, 1, -3, -14, -2, -2, 1, 1, 3, 3, 2, 8, 2486, -167, -3, -4, -4, 2, 1, 3, 2, -1, 3, 3, 1, -1, 0, -2, 9, 2479, -165, -3, -1, -5, -5, -6, 0, 5, 5, -2, 0, 4, 0, 3, 2, 4, -1, 5, 2466, -167, -5, -1, 3, 3, 3, 0, -1, -2, 5, 2389, -175, -1, 0, 1, 6, 2, -1, -2, -5, 4, 2381, -165, -1, 1, 2, 1, -1, -2, 4, 2312, -175, -2, 1, 1, 1, 1, -2, 5, 2308, -139, -4, 0, 1, 2, 5, -1, -2, -1, 4, 2254, -116, -2, 0, 2, 1, 0, -1, 6, 2358, 81, -3, -1, -2, 2, 0, 3, 5, -1, 0, -3, 4, 2353, 66, -2, 3, 3, -1, -1, -2, 5, 2328, -69, 0, -4, -1, 2, 1, 3, 0, -1, 6, 2326, -77, -4, -4, -2, 7, 2, 7, 3, 2, 1, -12, 5, 2179, -32, -2, -1, -1, 2, 3, 0, 0, -1, 5, 2194, -24, -5, -2, 1, 6, 5, -1, -1, -3, 4, 2178, 58, -2, 0, 2, 2, 0, -2, 8, 2166, 74, -4, 0, 3, 2, -3, 1, -2, 3, 5, 4, 3, -4, -2, -6, 4, 2126, 63, 0, -1, -2, 2, 2, -1, 4, 2115, 57, -1, 4, 3, -1, -2, -3, 7, 2034, 42, 1, -3, -1, -3, -4, -1, -2, 5, 5, 3, 1, -1, 6, 2049, 20, -1, -1, -2, 3, -1, 6, 4, -3, 0, -5, 5, 2050, 29, 0, -2, -8, 3, -2, 2, 10, -3, 6, 2061, 15, -11, 2, 0, 5, 1, 1, 9, -6, 1, -2, 6, 2063, 17, -1, 0, -8, 4, 1, 2, 5, -2, 3, -4, 4, 2066, 11, -3, 0, 1, 3, 2, -3, 5, 2068, 21, -1, -1, -1, 1, 2, 2, 0, -2, 5, 2069, 13, -2, 3, 1, 1, 2, -3, -1, -1, 5, 2080, 24, 3, -1, -2, -3, -2, 1, 1, 3, 8, 2092, 24, 1, -3, -1, -4, -3, 2, 0, 2, -4, -1, 2, 4, 5, 0, 4, 2085, 17, -1, -1, -2, 3, 3, -2, 8, 2096, -4, 1, 1, 3, -3, -2, 0, -4, 2, -5, 0, 2, 4, 5, -4, 5, 2089, -7, 3, -2, -5, -4, -2, 4, 4, 2, 5, 2075, -7, -6, 0, 2, 2, 3, -1, 1, -1, 11, 2164, -60, -3, -5, -4, 3, -1, -1, -4, -1, -1, 6, 2, 7, 4, 0, 7, -3, 2, -3, -2, -3, 4, 2149, -58, -1, 1, 2, 0, -1, -1, 4, 2138, -60, -3, 1, 3, 0, 0, -1, 4, 2105, -133, -3, 1, 3, 2, 0, -3, 10, 1950, 29, 9, -10, -3, -8, -2, 1, -2, 5, -4, 2, -6, 10, 3, -1, 2, 3, 3, -2, 4, 2047, -110, -5, 4, 5, -1, 0, -3, 7, 2008, -64, 1, -3, -2, 2, -3, 5, 0, 4, 5, -4, -1, -4, 4, 2004, -55, -4, -1, 0, 5, 4, -4, 6, 1997, -47, -5, 2, -1, 2, 0, 2, 3, 0, 3, -6, 8, 1983, -36, -6, 4, -5, 8, 2, 5, 5, 0, 6, -14, 0, -2, -2, -1, 7, 1969, -11, -3, 0, 3, 6, -3, 5, 2, 0, 3, -5, -2, -6, 4, 1947, 42, -5, 2, 4, 0, 1, -2, 7, 1929, 47, -13, 6, -2, 4, 2, 1, 2, 0, 10, -8, 1, -3, 4, 1907, 116, -3, 2, 3, 0, 0, -2, 4, 2228, 48, -2, 1, 1, 6, 1, -7, 6, 2343, 143, -1, -1, -1, 3, 4, 2, 0, -3, -2, -1, 5, 640, 924, -9, 1, -1, 2, 3, -2, 7, -1, 9, 458, 1177, -7, -3, -3, 3, -7, 2, 8, 0, 4, 3, 5, -2, 2, -3, -2, 0, 5, 467, 1171, -6, 1, 2, 2, 4, -1, 0, -2, 5, 716, 1304, 1, -2, -1, -2, -5, 3, 5, 1, 4, 854, 1334, -5, 1, 4, 1, 1, -2, 5, 538, 1573, -10, 3, 4, 0, 8, -2, -2, -1, 6, 581, 1578, 12, 0, -7, -1, -28, 0, 12, 2, 11, -1, 5, 1001, 1601, -10, 2, 14, 1, 1, -1, -5, -2, 6, 1028, 1599, -26, 1, 17, 2, 6, -1, 0, -1, 3, -1, 4, 650, 1602, -20, 0, 43, 2, -23, -2, 12, 1156, 1631, 15, -3, -14, -1, 3, -2, -11, -2, -13, 2, -6, -2, -16, 1, -5, 2, 14, 0, 19, 5, 14, 0, 9, 1094, 1622, 35, -2, 25, -4, -28, -3, -33, 2, -12, 1, 0, 1, 6, 1, 7, 4, 5, 1015, 1621, -8, 1, 11, 1, 1, -1, -4, -1, 7, 1172, 1621, 7, -4, -6, -2, -14, 1, -15, 4, 17, 2, 11, -1, 5, 1273, 1632, -31, 2, 32, 0, 2, -1, -3, -1, 6, 1166, 1634, -8, 0, 5, 3, 25, 0, -1, -2, -21, -1, 5, 375, 1606, -5, -1, -7, 1, 3, 1, 9, -1, 9, 225, 1572, 0, -1, 11, -2, 6, -4, -20, 4, -9, 6, -2, 3, 8, -1, 6, -5, 6, 384, 1488, -2, -1, -6, 3, 8, 0, 2, -1, -2, -1, 9, 1063, 1425, 1, -2, -3, -2, 1, -1, -2, -1, -5, 5, -10, 2, 10, 2, 8, -3, 7, 1493, 1457, -11, 3, 6, 3, 11, -2, -4, 0, -2, -2, 0, -2, 6, 1510, 1469, -2, 1, 3, 1, 10, 0, -4, -2, -7, 0, 4, 1535, 1469, -13, 1, 3, 1, 10, -2, 6, 1553, 1446, -16, 0, 11, 5, 7, 2, 12, -3, -14, -4, 6, 1590, 1454, -12, 1, -5, 2, 10, 5, 8, -4, -1, -4, 4, 1671, 1481, -15, 1, 7, 1, 8, -2, 5, 1695, 1489, -1, -1, -6, 1, 9, 1, -2, -1, 7, 1733, 1500, 9, -1, -3, -2, -11, 0, -3, 1, 2, 1, 6, 1, 11, 1643, 1508, 1, -1, -3, 0, -1, -2, -10, 2, 4, 2, 5, -1, -1, 2, 2, 0, 3, 0, 0, -2, 7, 1931, 1526, 1, -2, -5, 0, -1, -2, -20, 2, 2, 2, 23, 0, 4, 1952, 1532, -3, 0, -3, 2, 6, -2, 5, 1926, 1541, -21, -1, 26, 4, 0, -1, -5, -2, 5, 1790, 1544, -7, 1, 9, 1, 1, -1, -3, -1, 6, 1525, 1593, 27, -3, -19, 0, -10, 2, -2, 1, 4, 0, 6, 1601, 1617, -21, 0, 4, 2, 12, 0, 13, 0, -8, -2, 5, 1831, 1623, -7, -2, -24, 1, -2, 1, 33, 0, 5, 2154, 1563, -4, -2, -22, 2, 22, 1, 4, -1, 6, 2125, 1564, -5, 0, 1, 1, 8, 2, 5, -1, -9, -2, 5, 2148, 1545, -3, 1, 2, 1, 7, -2, -6, 0, 5, 2250, 1532, 3, -2, -2, -1, -12, 4, 11, -1, 5, 2405, 1462, -9, -1, -3, 1, 6, 1, 6, -1, 4, 2491, 1477, -4, 2, 6, -1, -2, -1, 7, 2719, 1508, -10, 0, 5, 9, 9, -5, -3, -2, 0, -1, -1, -1, 5, 2983, 1533, -15, 0, 6, 2, 14, 1, -5, -3, 6, 2724, 1478, -2, 0, -14, 7, 13, -3, 4, -2, -1, -2, 5, 2759, 1430, -5, -2, -13, 3, 15, 1, 3, -2, 4, 3214, 1416, -4, 0, -1, 2, 5, -2, 9, 3384, 1392, -17, 1, -11, 4, 5, 3, 6, 0, 21, -2, 0, -2, -1, -1, -3, -3, 9, 3273, 1172, -4, -2, 0, 2, 6, 4, 0, 4, 16, 4, 2, -5, -1, -1, -19, -6, 7, 3333, 1097, 0, -3, -18, 12, 4, 1, 7, -1, -1, -3, 8, -6, 5, 3128, 1013, -5, 2, 6, 2, 1, -2, -2, -2, 9, 3118, 1006, -10, -5, -3, 1, -1, 3, 10, 3, 4, 6, 4, 1, 0, -4, -4, -5, 5, 3082, 976, -2, -1, 3, 3, 2, 0, -3, -2, 5, 3113, 1016, -2, 0, -2, 2, 4, 0, 0, -2, 6, 3040, 938, -4, -2, -2, 1, 3, 0, 9, 6, -6, -5, 6, 2994, 913, -5, -1, 4, 5, 13, 7, 5, 0, -17, -11, 14, 2972, 906, -7, -2, -7, -4, -5, 0, -9, -9, -6, -3, 7, 9, 13, 8, 0, 3, 3, -3, 5, 1, 9, 5, 2, -4, -5, -1, 5, 3012, 1180, -3, 1, 4, 2, 2, -1, -3, -2, 7, 2759, 1102, 5, -1, -10, -8, -5, 4, -4, -1, 7, 8, 7, -2, 4, 2744, 1102, -3, -3, -7, 0, 10, 3, 6, 2934, 875, -2, 0, 0, 1, 5, 1, 1, -1, -4, -1, 11, 2924, 890, 7, -1, -1, -2, -12, -5, -6, -5, -1, -4, -2, 2, 0, 2, 6, 4, 7, 9, 2, 0, 7, 2486, 490, -1, -3, -2, 0, -1, 2, 2, 0, 2, 3, 0, -2, 5, 2478, 486, -4, 0, 1, 2, 4, -1, -1, -1, 4, 2509, 495, -4, 0, 1, 2, 3, -2, 13, 2565, 533, -8, -4, 1, -2, -2, -2, 0, -2, -3, -1, 2, 7, 4, 3, -1, 2, 4, -1, 3, 5, 2, -2, -2, -3, 4, 2580, 554, -2, 1, 0, 3, 2, -4, 6, 2589, 564, -2, -1, -4, 2, 11, 5, 0, -1, -5, -5, 4, 2586, 562, -1, 0, -1, 2, 2, -2, 6, 2612, 605, -3, 0, -1, 3, 2, 1, 3, -1, -1, -3, 5, 2619, 608, -2, 0, 0, 1, 4, 8, -2, -9, 5, 2573, 656, 4, -1, 1, -2, -4, -1, -1, 4, 6, 2602, 645, -3, 0, 1, 5, 3, 1, 1, -4, -2, -2, 4, 2608, 648, -3, 1, 4, 1, -1, -2, 5, 2667, 724, -2, 0, -1, 2, 2, 1, 1, -3, 9, 2767, 756, -2, 1, 1, 2, -1, 3, 5, 4, -1, -4, 2, -1, -1, -3, -3, -2, 4, 2790, 842, -1, 2, 2, 1, -1, -3, 5, 2821, 907, 0, -2, -2, 4, 2, 0, 0, -2, 4, 2826, 902, -3, 2, 2, 1, 1, -3, 4, 2789, 695, -1, -1, -1, 2, 2, -1, 6, 2699, 686, -3, -2, -3, 2, 7, 5, -2, -3, 1, -2, 5, 2582, 657, -2, 2, 2, 4, 2, -3, -2, -3, 5, 2590, 664, -3, 0, 2, 3, 2, 0, -1, -3, 4, 2596, 675, -2, 0, 0, 2, 2, -2, 6, 2586, 682, -2, 0, 0, 1, 0, 3, 3, 0, -1, -4, 7, 2588, 687, -1, -1, -2, 1, 2, 5, 2, 2, 1, -3, -2, -4, 4, 2652, 682, -3, 0, 2, 1, 1, -1, 5, 2645, 679, 4, -1, -2, -1, -3, 0, 1, 2, 4, 2368, 490, 1, -2, -3, 1, 2, 1, 5, 2364, 490, -1, -1, -1, 1, 0, 1, 2, -1, 5, 2575, 696, -2, -1, -3, 2, 4, 3, 1, -4, 6, 2561, 696, 0, -2, -3, 1, -1, 3, 1, 0, 3, -2, 4, 2556, 692, -1, 1, 1, 1, 0, -2, 7, 2527, 664, -4, 2, 4, 3, 8, 2, 4, -2, -5, -4, -7, -1, 6, 2525, 687, -3, 2, 3, 2, 2, 0, 1, -1, -3, -3, 6, 2530, 755, 0, -3, -1, 0, -2, 3, 1, 1, 2, -1, 5, 2437, 630, -7, 1, -6, 5, 5, -1, 8, -5, 5, 2446, 599, -5, 1, -2, 3, 7, -2, 0, -2, 4, 2448, 598, -1, -1, 0, 2, 1, -1, 5, 2396, 509, -2, 0, 0, 4, 3, -1, -1, -3, 5, 2208, 422, 2, 0, 0, -3, -4, 1, 2, 2, 4, 2152, 424, -4, -2, 2, 3, 2, -1, 4, 2150, 419, -2, -1, 3, 3, -1, -2, 5, 2141, 415, -3, 1, 1, 1, 2, -1, 0, -1, 4, 2137, 416, -2, 1, 1, 2, 1, -3, 4, 2132, 174, -1, 0, 2, 1, -1, -1, 4, 2081, 208, -1, -7, -3, 6, 4, 1, 4, 2052, 234, 0, -3, -1, 1, 1, 2, 4, 2049, 240, -3, 0, 0, 3, 3, -3, 5, 2079, 27, -3, -2, -3, 2, 3, 2, 3, -2, 4, 2084, 55, -1, 0, 1, 2, 0, -2, 5, 2006, 106, -2, 0, 1, 3, 2, -1, -1, -2, 5, 1997, 129, 1, -2, -3, -2, -2, 3, 4, 1, 4, 1993, 130, -1, 2, 1, 2, 0, -4, 5, 2001, 192, 0, -3, -2, -1, 0, 3, 2, 1, 4, 1972, 159, -1, 3, 1, -1, 0, -2, 5, 1968, 158, -2, -2, 0, 7, 3, -1, -1, -4, 4, 1966, 181, -1, 0, 1, 2, 0, -2, 7, 1878, 137, -1, -2, -4, 5, 1, 4, 2, 1, 3, -6, -1, -2, 5, 1875, 147, -2, -2, -1, 1, 2, 2, 1, -1, 4, 1863, 165, -2, 0, 1, 2, 1, -2, 4, 1869, 158, -2, 0, 0, 2, 2, -2, 4, 1871, 161, -1, -1, 0, 4, 1, -3, 4, 1856, 183, -2, 0, 1, 2, 1, -2, 6, 1850, 211, -3, 0, 0, 4, 3, 3, 1, -4, -1, -3, 4, 1854, 228, -2, 0, 1, 2, 1, -2, 4, 1860, 241, 1, -3, -2, 2, 1, 1, 16, 1854, 231, -3, 6, 3, 7, 2, 1, -2, 6, 3, 16, 4, 4, 0, -7, -3, -5, 1, -2, 1, -6, -3, -2, 0, -5, -2, -4, 1, -3, -2, -6, 4, 1971, 219, -1, 1, 1, 2, 0, -3, 5, 1964, 219, 1, -4, -2, 3, -1, 0, 2, 1, 5, 1964, 199, -2, -1, 1, 1, 3, 2, -2, -2, 4, 1970, 238, -1, 4, 3, -3, -2, -1, 6, 1971, 235, 0, -4, -2, 0, -1, 5, 2, 0, 1, -1, 4, 1963, 243, -2, 2, 0, 1, 2, -3, 4, 1961, 248, -1, -2, -1, 1, 2, 1, 5, 1968, 252, 1, -3, -3, -2, 0, 7, 2, -2, 4, 1966, 262, 0, -3, -1, 5, 1, -2, 5, 1951, 325, -1, 1, -1, 3, 2, 1, 0, -5, 4, 1896, 316, -1, 0, 2, 3, -1, -3, 6, 1890, 319, -2, -2, 0, 3, 4, 4, -1, -4, -1, -1, 4, 1874, 374, -4, 3, 5, 0, -1, -3, 5, 1870, 398, 0, -3, -2, 3, 0, 1, 2, -1, 5, 1860, 398, 0, -1, 0, 0, -2, 5, 2, -4, 6, 1874, 391, 5, -2, -1, -2, -3, 0, -2, 3, 1, 1, 5, 1837, 437, 0, -2, -1, 1, 1, 3, 0, -2, 5, 1839, 430, -2, 1, 0, 3, 2, 0, 0, -4, 5, 1823, 443, -2, -1, 1, 8, 2, -4, -1, -3, 5, 1831, 448, -2, 0, -1, 1, 1, 3, 2, -4, 7, 1816, 442, -6, -1, 4, 6, -4, 10, 3, -1, 4, -6, -1, -8, 4, 1598, 181, 0, -1, -3, 2, 3, -1, 7, -179, 1417, -3, 0, 15, 6, 7, 1, 0, -2, 0, -1, -19, -4, 14, -3112, 380, -2, -1, -4, 2, 0, 7, -3, 7, 5, 5, -2, 3, 1, 3, 13, -6, 3, -5, 5, -5, -5, -4, -5, -1, -6, -5, 5, -3144, 424, 10, -1, -3, -2, -9, 1, 2, 2, 9, -3130, 419, 4, 0, 6, -4, -2, -2, -6, -1, -2, 4, -4, 2, 1, 3, 3, -2, 5, -3204, 437, -1, -1, 1, 2, 3, 2, -3, -3, 10, -3156, 429, 2, 0, 1, -3, -1, 0, -6, 2, 0, -2, -2, 0, -3, 6, 6, 2, 3, -5, 7, -3187, 439, -5, -1, -4, 3, 4, 3, 5, 0, 1, -2, -1, -3, 6, -3137, 415, -2, 0, -2, 3, 3, 0, 2, -1, -1, -2, 5, 3589, 1027, -3, 0, -13, 6, 5, -1, 11, -5, 6, 3595, 1038, -4, 0, -1, 2, 3, 1, 3, -2, -1, -1, 8, 3548, 1038, -1, -1, -2, 1, 5, 2, 1, 2, 2, 0, -1, -3, -4, -1, 4, 3474, 1047, -6, 1, 8, 2, -2, -3, 6, 3456, 1060, 6, 0, 7, -3, -10, -2, -9, 4, 6, 1, 6, -3455, 1209, 10, -3, -8, 1, -8, 3, 3, 2, 3, -3, 5, -3403, 1144, -2, -1, -3, 1, 6, 1, -1, -1, 4, -3207, 1107, 0, -2, -3, 2, 3, 0, 8, -3214, 1106, 3, 2, -1, -2, 2, -2, -6, -1, -1, 4, 2, 1, 1, -2, 4, -3246, 1097, -3, 2, 4, 1, -1, -3, 4, -3251, 1088, -4, 0, -1, 2, 5, -2, 5, -3197, 1103, -8, -5, 2, 4, 5, 3, 1, -2, 5, -3190, 1103, -1, -2, -2, 1, 2, 2, 1, -1, 4, -3394, 1057, 0, -1, -6, 1, 6, 0, 5, -3415, 1052, -2, 0, 3, 2, 2, -1, -3, -1, 6, -3317, 1081, -4, 0, -1, 2, 4, 1, 4, -2, -3, -1, 5, -3311, 1083, -2, 2, 2, 1, 3, -2, -3, -1, 12, -3359, 1067, -6, -2, -5, -4, -12, -4, 6, 4, 2, 4, 6, 1, 0, 2, 2, 2, 6, 1, 3, -1, -2, -3, 17, -3332, 1078, 2, 0, 3, 2, 2, -1, -6, -4, 5, -1, -9, -4, -15, -4, -6, 0, 13, 5, 3, 3, 4, -1, 0, 2, -6, 1, 1, 3, 8, 1, 1, -2, 4, -3324, 1074, -1, 1, 3, 2, -2, -3, 5, -3449, 1045, -3, 0, 3, 3, 3, -1, -3, -2, 5, -3471, 1043, 11, -1, -17, -1, -3, 1, 9, 1, 10, -3494, 1041, -12, -1, 20, 4, 1, 1, -4, 1, 6, 2, 3, -1, -4, -3, 2, -1, -12, -2, 4, -3520, 1036, -4, 1, 0, 1, 4, -2, 4, -3526, 1036, -1, -1, -1, 2, 2, -1, 9, -3532, 1037, 3, -1, 0, -1, -10, -3, 1, 4, 3, 1, 1, 3, 3, -1, -1, -2, 5, -3520, 1040, -4, 1, 2, 1, 2, -1, 0, -1, 6, -3543, 1034, -10, 0, 8, 2, 2, 3, 2, -1, -2, -4, 7, -3558, 1033, -3, 0, 1, 2, -4, 3, 5, 0, 6, -1, -5, -4, 5, 1474, -1063, -5, -1, -4, 4, 12, -2, -3, -1, 6, 1386, -981, -2, 0, -1, 3, 4, 0, 1, -1, -2, -2, 4, 1037, -929, -4, 2, 2, 0, 2, -2, 5, 757, -939, -5, 1, 4, 1, 2, -1, -1, -1, 7, 557, 719, -3, 0, 0, 4, 4, 4, 7, 2, -3, -8, -5, -2, 8, 543, 709, 0, -1, -1, 1, -1, 3, 3, 4, -1, -3, 2, -3, -2, -1, 4, 557, 731, -1, 1, 1, 1, 0, -2, 4, 540, 739, -2, 0, 0, 3, 2, -3, 4, 539, 735, 5, 3, 3, -1, -8, -2, 6, 511, 739, -2, 0, -2, 2, 4, 3, 1, -1, -1, -4, 5, 506, 741, -2, -1, -2, 1, 3, 2, 1, -2, 4, 510, 728, -3, -1, 1, 2, 2, -1, 4, 508, 733, -3, 2, 3, -1, 0, -1, 5, 537, 756, 4, -2, -4, -1, -5, 1, 5, 2, 4, 521, 751, 1, 2, 5, 0, -6, -2, 5, 517, 736, -2, 0, 5, 3, 1, -1, -4, -2, 4, 529, 732, -4, -1, 2, 2, 2, -1, 5, 487, 752, -1, -1, 0, 1, 2, 2, -1, -2, 5, 489, 747, -1, -1, -1, 2, 2, 2, 0, -3, 5, 491, 735, 0, -1, -4, -1, 0, 2, 4, 0, 5, 500, 755, -1, -1, -5, 5, 5, -1, 1, -3, 4, 505, 752, -2, -1, -3, 3, 5, -2, 4, 494, 738, 0, 2, 1, -1, -1, -1, 7, 522, 764, -2, -1, -2, 2, 2, 2, -3, 4, 6, 0, -1, -7, 11, 528, 787, 4, -6, -2, 0, 1, -1, -2, -1, -7, 3, 3, 2, -4, -2, -4, 2, 6, 3, 5, 0, 4, 476, 782, -3, 0, -1, 2, 4, -2, 4, 494, 776, -3, 0, -1, 4, 4, -4, 5, 514, 809, -3, -1, -2, 2, 2, 0, 3, -1, 8, 509, 800, -2, -4, -2, 2, -4, -1, 0, 3, 5, -1, 3, 2, 0, -1, 5, 495, 812, -2, 0, -3, 2, 4, 2, 1, -4, 4, 519, 803, -6, 0, 5, 2, 1, -2, 4, -322, 221, -3, 1, 4, 2, -1, -3, 5, -327, 394, -2, -2, -1, 2, 3, 3, 0, -3, 6, -344, 657, 10, -2, -3, -2, -3, 0, -4, 2, 0, 2, 4, -318, 222, -1, -1, 0, 3, 1, -2, 6, -327, 568, -1, -5, -5, -3, -5, 7, 16, 5, -5, -4, 6, -274, 578, -3, -1, 1, 4, 7, 4, -1, -5, -4, -2, 9, -284, 563, -3, -2, -3, 1, 5, 2, 5, 10, 3, 1, 0, -3, -2, -7, -5, -2, 5, -251, 149, -8, 2, 7, 2, 2, -1, -1, -3, 6, -308, 563, -1, -7, -4, -1, -3, 3, 2, 5, 6, 0, 5, -315, 224, -1, 0, 1, 1, 2, 1, -2, -2, 6, -503, 339, -3, 0, -1, 3, 6, 2, 1, -2, -3, -3, 4, -498, 336, -4, 1, 3, 1, 1, -2, 5, -344, 560, -3, 2, 2, 2, 3, -2, -2, -2, 4, -318, 229, -2, 1, 1, 2, 1, -3, 4, -320, 238, -1, -3, -2, 2, 3, 1, 4, -358, 556, -2, -3, -3, 2, 5, 1, 6, -458, 325, 4, -2, 0, -2, -2, -1, -3, 1, 1, 4, 5, -486, 297, -3, 0, -1, 3, 3, 0, 1, -3, 6, -357, 570, -3, 5, 1, 2, 3, 0, 2, -3, -3, -4, 7, -482, 332, 1, -1, -4, 1, -1, -2, -2, 2, 0, 2, 6, -2, 5, -458, 333, 0, -1, -2, 2, 1, 3, 1, -4, 5, -464, 303, -1, 1, 1, 2, 2, -1, -2, -2, 6, -469, 300, -1, -2, -4, 1, -2, 3, 1, 5, 6, -7, 4, 890, -242, 0, -5, -6, 4, 6, 1, 5, 876, -246, 1, -1, -4, 0, 0, 2, 3, -1, 5, 904, -260, -3, 2, 1, 5, 2, -2, 0, -5, 5, 869, -238, -4, 3, 1, 8, 2, -1, 1, -10, 5, 794, -160, -2, 1, 6, 6, -1, -5, -3, -2, 7, 790, -123, 1, -5, -1, -1, -6, 6, 0, 4, 2, 5, 4, -9, 7, 1153, -410, -5, 0, -2, 1, 2, 5, 5, 4, 3, -4, -3, -6, 8, 1116, -427, -5, 0, -4, 2, -2, 4, 1, 3, 7, 0, 4, -5, -1, -4, 5, 967, -267, -3, -1, 0, 3, 2, 1, 1, -3, 5, 999, -338, -3, -4, 1, 3, 3, 5, -1, -4, 4, -114, -320, -2, 0, 2, 2, 0, -2, 6, 797, -98, 0, -7, -2, -4, -2, 2, 0, 8, 4, 1, 5, 1111, -94, 0, -2, -3, 4, 1, 1, 2, -3, 8, 175, 75, 3, 0, 1, -2, -5, -9, -4, 1, -1, 4, 3, 1, 3, 5, 7, 133, 2, -3, -1, -1, 4, 2, 2, 3, 1, 1, -3, -2, -3, 4, 149, 31, -2, 1, 1, 2, 1, -3, 5, 146, 88, -3, 0, 2, 3, 2, -1, -1, -2, 4, -883, -463, -4, 0, 2, 2, 2, -2, 5, -972, -528, -1, 2, 2, 3, 1, -1, -2, -4, 5, -970, -555, -1, -1, 0, 5, 3, 3, -2, -7, 5, -905, -478, 0, -1, -4, 1, 3, 3, 1, -3, 4, 226, 695, -4, -1, 3, 2, 1, -1, 5, 219, 674, -5, 1, 1, 3, 5, -2, -1, -2, 7, -88, 1084, -4, -3, -4, 0, 2, 3, 5, 4, 2, -3, -1, -1, 5, -102, 1109, -5, 1, 0, 3, 3, 1, 2, -5, 8, -116, 1127, -10, -1, 2, 1, 1, 3, -3, 1, 4, 2, 7, -3, -1, -3, 7, -123, 1119, 1, -6, -4, -1, 0, 4, -4, -2, 2, 3, 5, 2, 7, -119, 1116, -2, 0, 0, 2, 3, 1, -1, 2, 4, 1, -4, -6, 5, -21, 1210, -2, 2, 1, 2, 2, 0, -1, -4, 12, -26, 1211, 3, -3, 2, 1, -5, -11, -1, 0, 1, 5, -7, 3, 6, 1, -2, 2, -2, 1, 4, 2, 1, -1, 5, -16, 1216, -1, -2, -1, 0, 0, 2, 2, 0, 5, -63, 1176, -3, 0, -2, 2, 3, 0, 2, -2, 8, -84, 1066, 3, 0, -1, -1, -5, -2, -4, 2, 0, 3, 5, 0, 2, -2, 5, -51, 1185, -2, 0, 1, 1, 4, 0, -3, -1, 4, -59, 1175, -2, 1, 3, 1, -1, -2, 9, -61, 1181, 6, -2, -2, -1, -7, 1, -1, 1, -2, 0, 1, 3, 5, -1, 0, -1, 4, -132, 1236, -1, -1, -5, 3, 6, -2, 4, -134, 1229, -5, 4, 4, -2, 1, -2, 5, -144, 1243, 3, -2, -3, 0, -4, 2, 4, 0, 8, -133, 1245, 0, -3, -4, 0, 2, -3, -5, 3, -3, 4, 4, 0, 6, -1, 5, -55, 1184, -1, -1, -5, 3, 1, 1, 5, -3, 5, -128, 1245, -1, -1, -2, 0, 0, 3, 3, -2, 16, -124, 1167, -3, -3, -4, -2, 3, 0, 0, -2, -11, -5, -3, 1, 5, 2, -4, 2, 1, 1, -2, 1, 1, 2, 6, 0, -1, 2, 11, 4, 1, -3, 4, -126, 1139, -3, 1, 3, 1, 0, -2, 12, -123, 1150, 0, -4, 10, -1, -6, -4, -1, 0, -1, 3, -5, 0, -3, 3, -6, 2, 8, 4, 2, 0, 2, -3, 5, -144, 1154, 2, -1, -2, -2, -6, 1, 6, 2, 5, -145, 1142, -3, 1, 0, 5, 3, -1, 0, -5, 4, -199, 1078, -6, 2, 5, 0, 1, -2, 4, -148, 1139, -3, 0, 2, 1, 1, -1, 4, 440, 1207, -4, 1, 1, 1, 3, -2, 5, 393, 1204, -1, -1, -2, 1, 3, 1, 0, -1, 10, 400, 1207, 5, -1, -1, -2, -3, 0, 0, -2, -6, 0, -1, 3, 3, -1, -1, 4, 4, -1, 5, 424, 1265, 4, 0, -3, -2, -3, 3, 2, -1, 6, 383, 1158, 0, -1, -2, 1, 2, 2, 4, -1, -4, -1, 7, 331, 1126, -2, -1, -1, 1, 0, 5, 12, 15, 2, 0, -11, -20, 6, 302, 1100, -8, 2, 0, 3, 1, 1, 8, -3, -1, -3, 10, 274, 1088, 0, -2, -4, 1, -3, -2, -4, 2, 1, 4, 4, 3, 5, -3, -1, -2, 2, -1, 4, 251, 1099, -9, -1, 3, 3, 6, -2, 5, 253, 1112, -2, -1, -1, 1, 2, 2, 1, -2, 7, 227, 1098, 8, -2, 0, -2, -6, -1, -8, 2, 0, 4, 6, -1, 5, 201, 1098, -5, 0, -1, 3, 5, -1, 1, -2, 4, 215, 1095, -3, 2, 7, 6, -4, -8, 5, 212, 1116, -1, 0, 0, 4, 2, -2, -1, -2, 4, 226, 1088, -6, 1, 2, 2, 4, -3, 5, 221, 1145, -4, 0, 5, 2, 1, -1, -2, -1, 6, 166, 1096, 0, 2, 2, 3, 0, -3, 5, 0, -7, -2, 4, -24, 918, 0, -2, -4, 5, 4, -3, 5, -21, 1014, -4, -2, -6, 1, 5, 2, 5, -1, 5, 98, 1061, -2, -1, -2, 1, 4, 3, 0, -3, 4, 208, 857, 0, -3, -6, 2, 6, 1, 4, 170, 781, -2, -2, -1, 3, 3, -1, 5, 166, 821, -2, -1, 1, 2, 2, 0, -1, -1, 5, 86, 797, -9, 2, 0, 2, 7, 0, 2, -4, 4, 32, 773, -4, 1, 1, 1, 3, -2, 6, 29, 778, -1, -1, -4, 1, 3, 4, 5, 0, -3, -4, 5, -623, 788, -3, 0, 1, 2, 2, 0, 0, -2, 6, -541, 773, -5, 0, -2, 2, 5, 1, 2, -1, 0, -2, 4, -573, 770, -4, 2, 3, 1, 1, -3, 7, -563, 769, 2, -1, -4, 0, -4, 0, -2, 2, 3, 1, 5, -2, 7, -513, 757, 9, 0, -1, -2, -4, -1, -6, 1, -2, 3, 4, -1, 5, 291, 717, -2, -1, -2, 1, 0, 3, 4, -3, 5, 296, 900, -2, -1, -5, 3, 2, 3, 5, -5, 4, 297, 895, -4, 1, 2, 1, 2, -2, 4, 304, 887, -6, 3, -3, 4, 9, -7, 5, 307, 879, 2, -1, -2, 0, -2, 2, 2, -1, 5, 290, 893, -4, 5, 1, 5, 2, -4, 1, -6, 4, 352, 855, 3, -1, -8, 2, 5, -1, 9, 412, 768, 1, -3, 3, -2, -1, -2, -5, 1, -1, 3, -2, -1, 4, 6, 1, -2, 6, 418, 756, 2, -2, -4, -1, -4, 4, 2, 2, 4, -3, 4, 414, 772, -3, 0, 3, 5, 0, -5, 8, 402, 789, 0, -1, -4, 1, -5, 6, 5, 0, -1, -2, 2, -4, 3, 0, 4, 471, 759, -3, 0, 2, 1, 1, -1, 5, 461, 724, -3, 0, 1, 4, 3, -3, -1, -1, 5, 79, 1035, 2, -2, -2, 0, -5, 1, 5, 1, 7, -1020, 1391, -5, 0, -2, 6, 5, 1, 8, -1, -4, -2, -2, -4, 5, -741, 1311, -3, 0, 0, 3, 5, -1, -2, -2, 5, -1071, 1421, -8, 2, 7, 3, 3, -3, -2, -2, 5, -1100, 1456, -11, -5, -13, 3, 20, 3, 4, -1, 5, -1034, 1417, -9, 1, 4, 2, 6, -2, -1, -1, 5, -925, 1216, -3, -3, -8, 3, 12, 3, -1, -3, 5, -2522, 987, 1, -2, -4, 1, 1, 2, 2, -1, 4, -2448, 948, -2, -1, 0, 3, 2, -2, 4, -2450, 952, -2, 0, 1, 2, 1, -2, 5, -2456, 973, -2, 0, 0, -1, -2, 1, 4, 0, 4, -2456, 969, -2, 0, 0, 2, 2, -2, 4, -2460, 970, -3, 0, 0, 2, 3, -2, 11, -2451, 963, 0, -2, 1, 1, 3, -2, -1, -2, -3, 2, -4, 5, 2, 3, 2, -2, -3, -1, 3, -2, 4, -2483, 991, -10, 4, 5, 0, 5, -4, 4, -2469, 975, -1, 0, -2, 4, 3, -4, 4, -2500, 1001, 0, 3, 2, -2, -2, -1, 5, -2533, 992, -6, 2, 1, 3, 3, 0, 2, -5, 5, -2504, 1002, -3, 4, 1, 2, 5, -4, -3, -2, 4, -2367, 657, -2, 0, -3, 3, 5, -3, 5, -2365, 579, -1, -1, -2, 4, 1, 2, 2, -5, 6, -2401, 678, -2, 0, -2, 2, 4, 1, 1, -2, -1, -1, 4, -2398, 682, 7, -1, -5, -2, -2, 3, 5, -2367, 668, 1, -2, -3, 0, -2, 3, 4, -1, 4, -1484, 810, 0, 2, 3, 1, -3, -3, 4, -1295, 646, -2, -1, 3, 3, -1, -2, 4, -1410, 828, -7, -1, 5, 2, 2, -1, 4, -1425, 830, -2, -1, 2, 4, 0, -3, 4, -1400, 825, -5, 1, 4, 2, 1, -3, 6, -1511, 705, -3, -1, 3, 2, 1, 9, 1, -4, -2, -6, 4, -1947, 546, 1, 4, 5, 6, -6, -10, 4, -1943, 523, -5, 13, 0, 8, 5, -21, 4, -1698, 593, -4, 0, 7, 2, -3, -2, 4, -1628, 619, -1, -4, -1, 3, 2, 1, 4, -1785, 602, -2, -1, 3, 2, -1, -1, 5, -1836, 590, -4, 2, 3, 1, 2, -2, -1, -1, 11, -1553, 485, -2, -2, 1, -1, 2, 2, 1, -1, 1, -6, -2, -2, -3, 0, -2, 6, -3, 3, 7, 1, 4, -1553, 439, -5, 3, 5, -1, 0, -2, 4, -1561, 446, -4, 2, 2, 1, 2, -3, 6, -1573, 451, 6, 0, 1, -2, -5, 0, -2, 1, 0, 1, 11, -1545, 518, -3, 3, 3, 2, 0, 8, -5, 6, -9, 1, 8, 0, 10, -7, 0, -4, -2, -2, -2, -7, 5, -1481, 454, -1, -1, -3, 1, -1, 3, 5, -3, 4, -1489, 481, -2, -2, 0, 3, 2, -1, 8, -1461, 424, -2, -4, -11, 0, 0, 2, 4, 2, 5, -1, 4, 3, 0, -2, 8, -1484, 444, -2, 0, 1, 1, 7, 6, -1, 3, 2, 1, 0, -4, -7, -7, 10, -1533, 510, 10, -7, 0, -10, -3, 3, 2, 0, 1, 6, -4, 4, -9, 3, 2, 2, 1, -1, 4, -1513, 469, -8, 3, 1, 1, 7, -4, 8, -1497, 458, -2, 3, -5, 2, 1, 2, -3, 8, 5, -10, 4, -3, 0, -2, 6, -1506, 484, 0, -1, -4, 0, 2, 2, -6, 9, 8, -10, 4, -1558, 443, -3, 1, 1, 2, 2, -3, 4, -1641, 529, -2, 0, -1, 2, 3, -2, 13, -1555, 494, 0, -5, -6, -3, -2, 4, -2, 0, -4, 3, 3, -1, 1, 1, -1, 2, 2, 3, 1, 6, 4, -2, 4, -8, 4, -1631, 492, -2, 0, 2, 2, 0, -2, 8, -1651, 431, -8, -2, -5, 3, 5, 0, -3, 4, 2, 3, 6, -1, 3, -7, 9, -1570, 535, 11, 0, 1, -1, -17, -4, -5, 4, 4, -2, 3, 1, 1, 3, 2, -1, 5, -1608, 503, -4, -4, 5, 7, 2, 1, -3, -4, 4, -1834, 374, -2, 0, 5, 1, -3, -1, 5, -1627, 387, 5, -1, -6, 0, 0, 1, 1, 0, 6, -1739, 406, -1, -1, 0, 3, 0, 2, 5, 2, -4, -6, 4, -1253, 345, -4, 2, 1, 1, 3, -3, 5, -1218, 276, -1, -2, -2, 3, 3, 5, 0, -6, 9, -1217, 290, 0, -1, -4, 0, 1, 3, -3, 1, -1, 4, 1, 0, 4, -2, 2, -5, 10, -1220, 203, -18, -2, 8, 4, 0, 7, -3, 2, 11, 3, 4, 0, -3, -4, 2, -7, -1, -3, 5, -1364, 243, -1, -2, -2, 5, 3, -1, 0, -2, 5, -1215, 224, -1, 0, 2, 2, 3, 0, -4, -2, 4, -1243, 335, -1, -1, 0, 2, 1, -1, 5, -1190, 262, -2, 0, -1, 4, 4, -3, -1, -1, 8, -1277, 223, 1, -3, -2, -2, -10, 2, 4, 2, 3, -2, 3, 3, 1, 0, 4, -1260, 364, -3, -1, 2, 2, 1, -1, 6, -1234, 240, -2, 0, 2, 4, 2, 0, -1, -3, -1, -1, 5, -1235, 351, -2, 1, 0, 2, 2, -1, 0, -2, 4, -1225, 318, -1, 0, 1, 2, 0, -2, 6, -1234, 341, -3, -1, -1, 2, 2, 1, 2, -1, 0, -1, 5, -1226, 305, -2, 0, -1, 8, 3, -2, 0, -6, 5, -1227, 325, -3, 0, 1, 5, 6, -5, -4, 0, 6, -1232, 320, -1, -1, -2, 2, 0, 6, 4, -2, -1, -5, 5, -1223, 263, -3, 1, 1, 2, 2, 1, 0, -4, 5, -1461, 449, 6, -2, -8, 1, 0, 1, 2, 0, 4, -1375, 241, -5, 2, -3, 5, 8, -7, 4, -1433, 435, -4, 2, 4, 0, 0, -2, 5, -1458, 430, -3, -1, 0, 1, 1, 1, 2, -1, 4, -1438, 437, -2, 2, 1, 0, 1, -2, 4, -1447, 437, 4, -1, -4, -1, 0, 2, 5, -3218, 1172, -3, -1, -2, 2, 9, 3, -4, -4, 6, -3060, 1143, -6, -3, -1, 1, 1, 3, 7, -1, -1, 0, 4, -3040, 1207, 1, 3, 1, 0, -2, -3, 4, -3050, 1170, -3, 1, 6, 1, -3, -2, 4, -3111, 1116, -4, 1, 3, 1, 1, -2, 5, -3094, 1129, -1, -1, 0, 2, 6, 1, -5, -2, 4, -3084, 1130, -2, 1, 4, 1, -2, -2, 6, -2928, 1209, 6, -1, -10, -3, -2, 3, 3, 2, 3, -1, 4, -2902, 1207, -4, 0, 3, 1, 1, -1, 4, -2891, 1196, 2, 3, 4, 1, -6, -4, 7, -2955, 1196, -2, 0, 1, 2, 12, 9, 5, -1, -12, -9, -4, -1, 5, -2960, 1201, -5, 0, 3, 2, 4, -1, -2, -1, 6, -2953, 1209, -2, -5, -1, 0, -2, 2, 2, 3, 3, 0, 4, -2959, 1217, -4, 0, 2, 1, 2, -1, 10, -2657, 1098, 5, 0, -2, -4, -2, 0, -9, 9, -3, 1, -1, 2, 3, 1, 4, -3, 5, -6, 12, -2680, 1137, 5, -4, -2, -1, -2, -9, -5, -1, -1, 2, 1, 4, 2, 1, -4, 3, -1, 5, 4, 2, 3, -2, 6, -2666, 1111, 0, -1, -7, -5, 0, 3, -2, 2, 9, 1, 8, -2627, 1102, 2, -4, -4, 0, 0, 2, -3, 0, 0, 5, 4, -1, 1, -2, 5, -2655, 1130, -4, 1, 2, 5, 6, -4, -4, -2, 9, -2642, 1122, -1, -3, -4, 0, -2, 2, -4, 1, -1, 2, 6, 6, 7, -5, -1, -3, 6, -2656, 1125, -5, 2, 3, 2, 5, 0, 0, -3, -3, -1, 4, -2686, 1165, -7, 1, 3, 1, 4, -2, 6, -2579, 1050, 0, -1, -4, 3, -2, 4, 5, -3, 1, -3, 4, -2619, 1090, 1, 3, 3, -1, -4, -2, 5, -2621, 1039, -1, 1, 0, 3, 2, -1, -1, -3, 7, -2605, 1079, -3, -2, -5, 2, 0, -2, -1, 1, 5, 4, 4, -3, 6, -2597, 1063, -13, 8, 2, 1, 9, -3, 4, -4, -2, -2, 5, -2559, 1029, -3, 1, 0, 3, 2, 1, 1, -5, 5, -2567, 1048, -2, 0, 0, 6, 4, 2, -2, -8, 4, -2583, 1062, -3, 1, 1, 4, 2, -5, 5, -2781, 1392, -5, 0, 5, 1, 3, -1, -3, 0, 6, -1220, 177, -1, 0, 0, 2, 3, 2, 1, -2, -3, -2, 7, -1603, -59, -2, -1, 0, 5, 3, 2, 4, -1, -4, -3, -1, -2, 9, -1037, -29, -2, 0, 5, 7, 0, 5, 3, 4, 6, 2, 2, -2, -3, -7, -11, -9, 4, -1578, 25, -2, 1, 2, 1, 0, -2, 4, -1562, 51, -2, 0, 0, 2, 2, -2, 5, -1216, 183, -3, -1, 3, 2, 1, 0, -1, -1, 5, -890, -59, -2, -2, 1, 5, 1, 2, 0, -5, 5, -775, -262, -1, 1, 3, 3, 1, -2, -3, -2, 5, -778, -269, -2, -1, 0, 1, 2, 1, 0, -1, 4, -898, -26, -2, -1, 0, 2, 2, -1, 6, -995, 5, 1, -1, -4, -4, -9, 1, 2, 4, 10, 0, 5, -1006, 39, -3, -1, -1, 5, 3, 0, 1, -4, 7, -1013, -3, -6, -4, -2, 2, 1, 3, 3, 1, 4, 0, 0, -2, 5, -989, -2, -8, 0, 7, 4, 3, -2, -2, -2, 8, -1009, 3, 0, -3, -4, 1, 1, 3, 3, 3, 2, 5, 0, -7, -2, -2, 6, -1003, 8, -2, -1, -1, 3, 5, 3, 0, -3, -2, -2, 7, -1807, -15, -4, 1, 0, 2, 6, 2, 1, -1, 0, -2, -3, -2, 5, -1788, -18, -3, -1, -1, 1, 6, 4, -2, -4, 5, -1632, 147, -5, 2, 1, 3, 1, 0, 3, -5, 5, -1828, -9, -4, 0, -1, 3, 4, 1, 1, -4, 5, -1808, -27, -2, 1, 0, 2, 2, -2, 0, -1, 15, -1825, 0, 1, -4, 5, -4, 0, -4, 3, -3, -2, -4, -5, -1, -4, 0, -3, 3, 8, 6, -5, 5, -2, 6, -3, 0, 5, 3, 2, -3, 5, -1812, -7, -5, 2, 1, 2, 5, -3, -1, -1, 5, -2186, -543, -3, 0, 1, 2, 4, -1, -2, -1, 5, -2130, 432, -1, -1, -1, 0, -1, 3, 3, -2, 5, -2218, 375, -2, -1, -1, 3, 1, 0, 2, -2, 5, -2211, 500, 0, -2, -1, 0, -2, 4, 3, -2, 7, -2263, 581, -7, 5, -2, 5, 4, -1, 1, -3, 3, -1, 1, -5, 4, -2303, 561, -4, 1, 2, 5, 2, -6, 4, -2234, 488, -6, 3, 3, 0, 3, -3, 5, -2222, 520, -2, -3, 0, 4, 2, 1, 0, -2, 6, -2244, 580, -2, -5, -4, 2, 2, 7, 2, 1, 2, -5, 5, -2241, 491, -5, 5, 3, 10, -1, -9, 3, -6, 4, 3340, -904, 0, -2, -2, 1, 2, 1, 4, 2486, 212, 1, 2, 1, -1, -2, -1, 4, 2506, 200, -3, 3, 2, -1, 1, -2, 4, 2459, 148, -3, -2, 0, 3, 3, -1, 4, 2516, 139, -2, 2, 0, 3, 2, -5, 5, 2492, 230, -2, 0, -3, 3, 3, 1, 2, -4, 4, 2497, 232, -1, 0, -1, 2, 2, -2, 4, 2694, -135, -1, 1, 2, 2, -1, -3, 4, 2560, -59, -1, -1, -2, 0, 3, 1, 4, 2473, -105, -1, -2, -1, 2, 2, 0, 4, 2416, -142, -3, 0, 0, 2, 3, -2, 6, 2460, -171, -1, -1, -1, 1, 2, 2, 3, -1, -3, -1, 5, 2351, -167, -1, 0, 0, 3, 3, 1, -2, -4, 6, 1400, 1330, -3, 0, -8, 4, 13, 0, 0, -3, -2, -1, 5, 1937, 1524, -2, 0, 2, 3, 4, -1, -4, -2, 6, 2003, 1592, -5, 0, 1, 2, 2, 0, 5, -1, -3, -1, 12, 3229, 1378, 0, 2, -6, 2, 0, 5, -1, 1, 8, 5, 2, -1, 0, -2, -5, -3, 1, -5, 2, -3, -1, -1, 5, 2528, 730, 0, -1, -1, 0, -1, 3, 2, -2, 4, 2498, 791, -1, 0, 2, 1, -1, -1, 5, 2425, 562, -2, -1, 0, 2, 1, 1, 1, -2, 5, 2256, 432, -2, 2, 2, 1, 1, 0, -1, -3, 4, 2253, 433, -3, -1, 3, 2, 0, -1, 4, 2280, 444, -3, 1, 4, 2, -1, -3, 4, 2066, 214, 0, 0, -2, 2, 2, -2, 437, -1732, 1420, 19, 3, 11, 0, 2, 0, -1, -1, 1, -1, 4, 0, 3, 9, -1, 3, -13, 1, -11, 6, 12, 5, 20, -4, -11, 5, 5, 2, -15, 0, -5, 4, -1, 2, 2, 3, 6, 2, 20, -3, -24, 6, 9, 5, 12, 2, 12, -1, -2, 3, 10, 2, 15, 2, 21, -1, 5, -2, 4, -6, 11, -4, 0, -3, 6, -4, -19, -9, 13, 3, -7, -5, 5, -2, -4, -1, -1, -3, 15, 6, 6, 0, -4, 3, 5, 2, 5, -3, 6, 2, 6, -3, 0, -4, 8, -3, -5, 4, 1, 3, 2, 2, 24, -3, -16, 3, -4, 2, 2, 2, 13, 4, 10, 0, 31, -4, 10, -2, 3, -4, -10, -5, -7, -6, 6, 4, 9, 3, 18, 0, 1, -2, -2, -2, -18, -3, 10, 0, -6, -10, 5, 3, 5, 6, 13, 2, 3, -1, -10, -6, 10, 4, 10, -6, -2, 5, 8, 3, 25, -4, 8, -3, 1, -2, -6, -3, -9, 0, -14, -5, 7, 0, 6, 3, 5, 1, 8, -1, 10, 2, 4, -1, 0, -3, -2, -2, -23, -7, 3, -1, 6, 3, 3, -1, -3, -7, 9, 9, 9, 3, 12, 2, 16, -2, 14, -3, 2, -2, -10, -4, -17, -2, -7, -3, 25, 3, 2, -1, -6, -3, 5, -1, 10, 3, -2, 2, 6, 2, 14, -5, 4, -5, -2, -2, -15, 1, -7, -2, -18, -3, 15, 2, 12, -3, 13, 0, 11, -3, 0, -2, -2, -1, -23, 2, -13, -1, -9, -2, 13, 1, 11, -2, 2, 0, 0, -2, -3, -3, -28, 1, 19, -2, 8, -5, 24, -1, -6, -2, 4, -3, -1, -3, 3, 2, 2, -2, 0, 3, 9, 2, -1, -5, -6, -4, 2, 0, 10, 4, -1, -2, 3, -1, 7, 1, -1, -4, 3, -1, 0, 4, 10, 3, 1, -1, -4, -2, 1, -2, 7, 1, 16, -6, -5, -1, 2, -3, -14, 0, 7, -2, 10, 0, 5, 3, 11, -3, -4, -5, -9, -4, 15, 3, 11, -1, 6, 3, 16, -8, -5, -2, -7, 3, -4, -1, 9, -3, 1, -2, -5, -2, -14, 2, 3, -2, -3, -1, 11, -4, -12, 0, 4, -4, -5, -4, -10, 0, -6, 4, 1, -3, -5, -1, 6, -1, 0, -7, -5, -6, -6, 3, -5, -1, -4, 2, 2, 5, -6, -6, -11, 7, -6, 6, 4, 4, 7, 1, 8, 6, -4, 0, -7, -4, -16, -2, -2, 0, 1, 2, 4, 2, -8, -1, -9, 3, -6, 5, -4, 2, 1, -2, -3, 0, -4, 0, 2, -2, -1, -3, -13, 3, 4, -4, 10, -4, -3, -2, -10, 0, -12, 6, -6, -1, 11, -2, -1, -3, 1, -2, 7, -2, -2, -4, 8, 2, 9, -4, -5, -2, 6, -2, 2, -3, 2, -1, 3, -5, 1, 4, 9, -3, -2, -1, 2, -2, 5, 4, 10, -3, 4, -2, -6, -3, 7, 0, 2, -1, -2, -3, -8, 0, 5, -1, 4, -3, 0, -1, 9, 0, -2, -3, 4, 0, 4, -4, -3, 0, 1, -9, -3, 0, -6, 7, -5, 3, 4, -8, -1, -2, 8, -7, -10, 1, 2, -5, -1, -1, -22, 9, -1, -2, -3, 1, -5, 4, 0, -3, -1, 0, -6, 4, -5, 1, -13, 8, 3, -7, -15, 7, -7, 0, -1, -1, 2, -2, 13, -9, 9, -1, -1, -2, 22, -8, 7, -6, 6, -2, -3, -2, 2, -4, -6, -1, -22, 6, -24, 3, -10, 2, -9, 7, -13, 0, -17, 5, 3, 2, -8, -1, -13, 7, 8, 1, 4, 3, -7, 2, -11, 1, 2, 3, -6, -2, -4, 4, -15, 8, 4, 4, -13, 0, -1, -3, -2, 0, -2, 3, -6, 1, -5, 4, -4, -2, 5, -4, -1, -1, -7, -1, -13, 1, -1, -2, -22, -3, -19, 2, -5, 3, -3, 3, 2, 6, 4, 2, 11, 3, -2, 3, 2, 2, 30, -4, 7, -4, -2, -3, 3, -1, 2, 3, -9, 6, 13, 0, 3, 2, 10, -1, 10, 3, 9, 0, -4, 5, -11, 5, -2, 3, 27, 12, 5, 6, 9, 2, 3, 2, -11, 11, -12, 9, 1, 2, -7, -1, -3, 1, -2, 2, 2, 3, 0, 2, -6, 0, 2, -3, -5, 0, -8, 3, -1, 2, -4, 0, 3, 2, -4, 1, 5, 2, -3, 0, -7, -3, -6, 1, -15, -4, -7, -1, 1, 6, 12, 1, 6, 2, -3, 3, -14, 4, 1, 2, 4, 1, -5, 1, -5, -3, -7, 2, 5, 3, -15, 1, -3, 8, -11, 0, -15, 7, -7, -4, 9, -2, 4, -4, -1, -2, -14, -2, -41, 4, 13, -5, 1, -2, -1, 0, -13, 4, -15, -2, -17, 3, -14, -1, -32, 3, -7, -1, -10, 2, -4, 4, 2, 2, -6, -1, -8, 0, 1, -2, -11, 0, -5, -1, -20, 5, -7, 5, -5, 6, 32, -2, 14, 1, -14, 4, -25, 2, -15, 4, -3, 9, 7, 4, -4, 2, 0, 3, 10, 8, 2, 6, 10, 4, 1, 2, 20, 6, 26, 3, 28, -1, 1, -2, -23, -9, -11, -8, 0, -2, 7, -6, -1, -7, 3, -4, 24, -11, -32, -7, 245, -1390, 1660, 62, -1, -9, -3, -32, -3, 21, 0, 33, 4, 9, -1, 6, 2, 10, -2, 17, 0, 4, -1, -4, -1, 11, -3, -3, -2, 15, 1, 16, 0, 8, -2, 2, -1, -1, -1, -19, -5, -28, -4, -60, -5, -6, -2, -36, -4, 8, -1, 51, 5, 19, 0, -1, -1, -76, -15, -18, -6, -12, 0, -11, 3, 10, -5, -1, -1, -36, -3, 30, 0, -4, -2, -12, -2, 5, -1, -6, -2, -21, -1, -39, 3, -5, 0, 2, -1, 22, -1, 5, -3, -3, -2, -43, -2, -28, 2, 26, -5, 22, 0, -1, -4, -27, 1, -54, 0, 14, -3, 33, 1, 36, -6, -2, -2, -7, -1, -30, -1, 24, -3, -15, -7, -41, -1, -2, -2, 0, -7, -8, -3, -41, -1, -22, 5, 7, -4, -15, -1, 4, -2, 15, 1, 18, -2, 14, 1, 3, -1, 1, -3, 2, -1, 8, -1, 10, 2, 6, -3, 0, -2, -6, -4, -24, -5, -24, -2, -6, 0, 3, 3, -2, 2, -15, 1, -17, 4, 6, -3, 0, -2, -33, 0, -6, 4, -2, -6, -17, -1, -19, 3, -7, 3, -5, -4, -13, 1, -3, 3, 0, -4, -18, 0, -2, 7, -2, -2, 1, -5, -20, 2, 1, 7, 22, 5, 32, 2, -20, 6, -6, 4, 7, 3, 15, 1, 12, -2, 16, -7, 17, -2, 23, 2, 19, 9, 1, 2, -2, -1, -22, -8, -14, 0, -7, -1, -9, 1, 0, 4, -5, 4, 19, 5, 8, 0, -14, 1, 2, 6, -4, -5, -12, -4, -12, 0, 6, 5, -20, -4, -13, 1, 1, 4, 14, 7, 36, 3, 35, -3, 5, 2, 17, 0, 8, 3, -14, -2, -39, 2, -3, 1, 3, 1, 16, -1, -33, 12, -16, 1, -7, 3, -4, 5, 2, 3, 4, 1, 52, -1, 40, -11, 24, -2, 8, 1, -18, 1, -40, 12, 40, 3, 52, 7, 31, 1, -37, 2, 8, 4, 28, 6, -46, -7, -11, -5, -25, -4, -38, -1, 14, 3, -6, 0, -18, -1, -16, -3, -19, -1, -28, 2, -1, 1, 3, 2, 24, 5, 39, 3, -50, -2, -31, -8, -7, 0, -27, 4, -4, 1, 2, 1, 53, 2, 31, 5, -46, -4, -47, -1, -8, 1, 1, 1, 15, 2, -10, 2, 22, 3, 20, 1, -18, 0, -36, -3, -5, 1, 15, 4, -17, 0, -13, -2, -8, 2, 15, 4, 31, 1, 27, 4, 21, -3, 7, 2, 20, -2, 12, 1, -31, 4, 34, 5, 26, -2, 19, -5, 6, 0, -8, 2, 4, 1, 62, -8, -60, 11, 15, 2, -8, 3, 26, -1, -8, 3, 4, 1, 45, -2, -22, 2, -6, 2, 5, 1, 48, -1, 30, -7, 9, 1, -2, 1, -30, 7, 55, 0, 23, -5, 12, -1, -16, 4, 2, 2, 11, 2, 16, 0, 21, -4, -9, 2, 6, 2, 23, 0, 9, -2, 3065, -1886, 1435, 10, 0, 1, 0, 0, -2, 14, -6, 3, -6, -2, -4, 13, -4, 6, -5, 0, -2, 6, 1, 4, -3, -6, -1, -9, 2, -4, -3, 10, -1, -18, -8, 12, 0, 8, -2, 14, 2, -5, -2, 21, -2, -6, 0, -4, -4, -7, 1, 10, -4, 5, -4, -2, -8, 7, -5, 7, 5, 5, 10, 7, 5, 5, 0, 20, -9, 5, -9, -2, -2, -4, 0, -3, 2, -2, -1, 1, -7, 2, -4, 14, -8, 3, -3, 16, 6, 3, 6, 9, 5, 4, 8, 1, 4, 4, 2, 13, 0, -5, 2, 5, 4, -11, 4, -2, 12, 24, 0, 13, -3, 26, -1, -3, -2, -5, -1, 9, -2, 1, -3, 17, -1, 1, -2, -12, -4, 11, -1, 3, -2, -1, -2, -12, -4, -6, 1, -7, -1, 7, -6, 4, 1, -2, -4, 1, -1, 15, -9, -3, -9, -9, -2, -6, -4, -24, -8, -4, 1, -8, 7, -7, 1, 0, 0, 2, 1, -6, 2, -6, 2, -5, -3, 7, 1, 11, -5, 7, -8, 1, -1, -1, -1, -9, 2, -4, -2, -3, 0, -9, 2, -10, 5, -22, -1, -1, -2, 1, -1, 14, -3, 1, -2, -23, -13, -7, -2, -10, 0, -16, 7, -20, 5, -4, 0, 1, -2, -30, 2, 7, -2, 0, 1, 1, 0, 22, -2, 19, -9, 38, -3, 0, -3, -5, -4, -16, -13, -14, -4, -8, 2, 1, -3, -9, 2, -4, 3, -5, -1, 4, -4, -6, 1, 3, -4, -3, -2, -13, -2, -23, 3, -1, 1, -11, 1, -23, 6, 2, -2, -1, -2, 2, -2, 6, 0, -3, 2, 24, -5, -5, -3, 12, 3, 23, -8, 0, -5, -2, -2, -13, -3, -18, 0, 1, -2, 7, -2, -12, -1, -4, -4, 4, -4, -13, 4, 6, -3, -3, -1, 1, -1, -1, -1, -6, 0, 1, -2, -1, 0, -5, 0, 6, -4, -12, -5, 0, -3, -4, -1, 1, -3, -9, -11, -5, -2, 2, -2, -3, -9, 0, -14, -1, -3, -2, -1, 13, -7, -1, -8, 5, 9, 18, 0, 15, -29, -3, -5, -4, -3, 34, 7, 10, -1, 16, -4, 19, -4, 15, -7, 12, -9, 36, -8, 10, -5, -3, -5, 6, 4, 23, 0, 18, -1, 12, -4, 4, -5, -4, -11, 5, -9, 0, -11, -3, -4, 14, -12, 0, -3, -5, -2, 8, 0, 16, -9, 4, -7, -8, -6, 7, 4, 8, 0, 5, -3, 10, -8, -7, 7, 0, 5, 4, 4, 4, 1, 5, -3, 3, -5, 1, 4, 2, 2, -5, 6, 11, 9, -2, 1, 0, 4, -4, 3, 1, 4, -4, 4, -4, 12, 1, 3, 2, 1, -3, 2, 2, 1, -5, 2, 2, 1, -4, 2, -7, 8, 24, 7, 14, 6, 21, 14, 4, 7, 0, 17, -7, 11, -5, 5, -27, 14, 1, 4, 14, 10, -2, 2, 2, 4, 8, -2, -3, 2, 3, 2, 0, 3, 1, 1, -6, 2, 3, 1, -5, 6, 4, 2, -6, 2, 4, 3, -12, 0, 9, 8, 0, 5, 5, 2, -10, 6, -3, 9, 5, 3, 11, 2, 31, -5, 3, -1, -3, -1, 9, 2, 14, -4, 0, 2, 19, 5, 16, -6, 4, 0, 1, -2, -2, -4, 5, 1, 5, -1, 4, -3, -3, -2, 7, 2, 4, -2, -4, -3, 4, -1, -2, -1, 7, -4, 22, -2, 6, -4, 6, 1, 2, 3, 3, -1, 1, -3, -5, -3, -2, -4, 0, -3, 2, -3, 0, -2, -20, -1, 18, -3, 3, -4, -2, -4, 0, -3, 7, -1, -4, -9, -2, -1, -3, 3, -7, -4, 7, -1, 11, 4, 11, 0, 6, -3, 3, -5, -2, -7, -14, -5, 13, 3, 4, 7, 4, 2, 2, -4, -3, -3, 6, 5, 1, -8, 3, 4, 17, 6, 7, 6, 5, -3, 2, -4, 2, 2, -3, 5, 4, 1, -1, 1, 4, 1, 0, 1, 6, 1, -5, 2, -1, 1, 2, 0, 2, 3, 2, -1, -2, 3, 9, -1, -7, 3, -2, 2, 1, 3, 8, -1, -2, 3, 7, 9, 6, -2, 2, -2, -7, -3, 9, 1, 2, -2, -1, -4, 4, 1, 6, -6, -4, -2, 3, -1, 0, -1, 5, 1, 3, -3, -5, -2, -6, -1, 14, 0, -1, 0, 2, -2, -2, -2, 5, 1, 4, -5, -14, -6, 7, 2, 1, -1, 11, 2, -4, -6, -9, -4, 15, 3, 4, -4, 7, -1, 1, -1, -2, -2, 1, -3, -11, -2, 12, -2, 1, -1, -3, -2, 7, -1, 6, -4, 0, -6, -14, 0, -6, 1, 1, 2, -4, -1, 15, -5, -5, -2, 1, -1, 10, -1, -5, -2, 7, -1, 1, -3, -3, -1, 5, -1, 2, -2, 7, 2, 4, -4, 1, 1, 3, 0, -1, -3, 4, -3, -8, -9, 8, 4, 9, 1, 1, -2, 5, 0, -8, -8, 12, 8, 5, -1, 4, -6, 8, -2, 9, 3, 2, -4, 9, -2, -6, -4, -9, -1, -6, -2, -4, -4, -5, 0, -12, -4, -6, 0, -5, -2, -2, -3, -5, 1, 6, -3, -4, -2, 1, -1, -2, -2, 34, 15, 14, 2, -7, 0, 0, 2, 18, -1, 5, -7, -7, -4, 3, -3, 10, 6, 6, 0, 12, -6, 3, -5, -2, -4, 2, -7, -10, -2, 11, -2, 1, 0, -2, -2, -4, 1, 7, -4, -7, -5, -20, -10, -9, 0, -11, -3, -10, 0, -13, -10, -19, -11, -14, 0, -18, -3, -4, 3, -16, 1, -11, -1, -40, 1, -25, -2, -9, -4, -8, -13, -19, -3, 2, -1, -15, -6, -14, -13, -27, 5, 23, -6, 2, -1, -5, -7, -14, -12, -11, -7, -19, -5, -10, -5, -6, -2, -9, -9, -5, -1, -7, -4, -5, 1, 6, -2, 0, -2, -14, -7, 23, 8, 8, 12, 21, 11, 32, 10, 21, 18, 24, 14, 33, 10, 22, 2, 13, -1, 12, -6, 1, -2, -6, 1, 5, -3, -2, -6, -6, -1, -3, -3, -9, -4, -14, 4, -15, -4, 7, 1, 10, -3, 5, -5, 12, 4, -1, -1, 7, -1, -3, -4, -1, -4, -8, -5, 9, -1, -1, -3, 2, -4, 1, -1, 2, -6, 2, -2, 13, -2, 1, -1, -4, -2, 7, -3, 4, 0, 4, -2, 12, 0, -1, -2, 5, -1, 11, 5, 4, -4, 5, 1, 3, -3, 1, -2, -3, -2, 8, -1, -45, -13, -6, 1, 1, -3, -1, -1, -4, 0, -4, 3, -2, -3, -1, 2, -3, -1, -1, -2, 1, -2, -11, -10, -5, -2, -3, 0, -2, -4, -3, -1, -5, 1, -3, 5, -2, 0, -1, -1, -2, 1, -1, 7, 2, 4, 5, 4, -6, -2, 1, 1, 10, 4, 2, 1, -5, -1, 2, 1, 15, 7, 9, 3, 0, 2, 2, -1, 0, -3, 4, -3, -1, 3, 2, 1, 15, 3, -25, 1, -3, -2, -2, 1, 0, 3, 11, 7, -4, -1, -3, 3, 1, -3, -4, -3, -22, -9, -4, 2, 1, 2, -3, -1, 2, -2, -7, -3, -1, 1, -7, -2, -1, 2, -4, 0, 0, -5, 2, -1, -4, -4, -13, -1, -4, -4, -2, 2, -4, -1, -2, 1, -2, -5, -5, 2, 2, 2, -2, 0, 1, 2, -4, -2, -2, -7, -4, -2, -5, -2, -1, 2, -1, -2, -1, 2, -2, -3, -1, 1, 0, -3, -4, 1, 1, 1, -5, -2, -1, -2, 1, 0, -11, -12, -2, -4, 5, -5, -5, -1, -4, -4, 6, -2, 3, -4, -1, -1, 4, -5, 9, 2, -2, 4, -3, 0, 3, 1, 2, -3, 1, -5, -14, -3, -1, 3, -9, -4, 0, 5, -2, -1, -3, 2, -1, -7, -1, -1, -28, -2, -14, -6, -8, -5, 3, 6, -2, 4, 0, -7, -6, -7, 0, -2, 6, -1, -3, -12, 0, 4, -3, -8, -3, -1, -1, -3, -9, -9, 0, 4, -5, 1, -7, 6, 2, 6, 5, 1, 2, 3, -8, -4, -3, -3, 1, -3, 3, -4, 2, -7, 4, -3, -2, -4, 3, 0, 0, -3, -6, -8, -5, -10, -4, -2, -3, -6, 0, 5, 6, 11, -4, 0, 1, 3, -3, 1, 2, 4, -4, -1, -4, 3, 0, 3, 5, 0, -4, 3, -3, -1, 1, 2, 3, 1, -2, 2, -2, -1, 1, 2, 2, 0, 1, 2, -1, -1, -1, 3, 4, 3, 3, 1, -2, 0, 3, 2, -2, 0, 0, 2, -2, -1, -1, -2, -2, -1, -1, 1, -1, -3, -1, 2, -1, -3, -3, 0, 2, -2, 0, -2, -2, 0, 1, -2, 0, -8, 2, -4, -3, 2, -3, 3, 1, -1, 5, -6, 1, -3, -8, 3, -2, 3, -1, -2, -2, 3, -5, -1, 1, 3, 4, 5, -1, 2, 0, -2, -4, -4, -1, -4, 5, -1, 3, -3, 7, -2, 6, -4, -2, -4, -3, 0, -12, 9, 11, -10, 5, -2, -1, 0, 2, -1, 0, -3, -3, 1, -1, -3, -6, 5, 9, -9, -2, -1, -5, 4, -12, 3, 12, -4, 3, -5, 10, 0, 9, -22, -8, 17, -1, -4, 4, -7, -7, 4, 0, -3, -2, 1, 0, -2, -3, 1, -3, -3, -3, 1, -1, 4, 0, -6, 14, 0, -1, -5, 2, 0, 0, 4, 3, 1, 2, -2, -1, -4, -7, -6, -7, 1, -2, 3, -3, -2, -6, 2, 11, -6, -3, -4, -3, -1, -5, 3, 2, -3, 4, -1, 6, 1, 2, -1, -2, -2, -6, -3, -8, 0, -3, -2, -2, 3, 0, -4, -7, -5, -4, -7, 0, 4, -1, -5, -8, 0, -9, -4, -6, -6, -1, -3, -1, 3, 0, -5, -7, -3, -4, -4, -3, 0, 0, -3, -8, -3, -6, 0, 4, -2, -3, -2, -4, 3, 2, -5, -3, -2, -1, -3, -4, -1, 1, -2, -3, -2, 1, -2, -2, -1, 1, 0, -4, -4, 2, -2, -1, -2, -2, 1, -1, -8, 5, -20, 7, -15, 8, -11, -2, -5, 3, -7, -3, 6, 0, 6, -2, -3, 0, 5, -3, 3, 2, -7, 14, -32, -2, -19, 0, 1, -3, -6, -1, -5, -3, -2, -12, -2, -1, 3, 4, -1, -3, 2, -5, 10, -7, 3, -2, 3, -1, 6, -2, 1, 2, 4, -4, -3, 1, 8, -4, 0, 0, -2, -2, 0, -8, 13, 6, 7, -5, 3, 0, -6, -2, 0, -2, 3, 4, 13, 0, 8, -13, 11, -8, 10, -7, 3, -5, -1, -2, -3, -18, -4, -2, 1, 0, 2, 2, -2, -1, 3, -7, 4, 2, 4, -4, -3, -13, 5, 6, 0, -2, 2, -19, -3, 4, 2, 0, 2, -1, -1, -2, 1, -3, -4, -4, -1, 1, 2, -3, -3, -8, 0, 4, 1, -4, 8, -3, -7, -15, 1, -8, -1, -6, -4, -11, 4, -2, 1, -2, -2, -1, -3, 4, -2, 9, 2, 2, -1, -3, -2, 3, -2, 3, 3, 2, 0, 1, -5, -7, -4, 4, -4, 6, -1, 4, -3, -3, -4, -2, 2, -3, -2, 1, 1, -3, 4, -13, 6, 2, -2, -2, -6, -1, -1, -2, 3, -4, 1, -5, -3, -11, 3, 3, 0, -2, 5, -5, 0, -3, 4, -3, 0, -2, 2, -5, -3, 1, -2, -3, -1, -8, 1, -10, 4, -14, -2, -1, 2, 3, 3, -2, 1, -2, -4, 1, -2, -4, -1, -13, -5, 4, 3, -5, 0, 1, 4, -5, -1, 2, -7, -7, -8, -12, -6, -8, -3, 5, 3, -7, 0, -2, -1, -4, 2, 2, -4, 3, -1, -6, -2, -1, 1, -2, -4, -6, -1, 0, -2, 2, 1, 0, -2, -2, -2, -6, -1, 3, -4, -3, -6, -6, 2, 1, -3, 4, -1, -1, -6, 2, -9, 6, -9, 0, -6, -7, -15, -3, -12, -2, -29, -2, -7, 2, -10, 3, -6, 6, -5, -2, -6, 0, 6, -7, 10, 2, -9, 3, -2, 8, -18, 13, -15, 3, -10, 10, -11, -2, 0, 5, -2, -1, 2, 10, -2, 8, -4, 5, -7, 2, 0, 18, 6, 13, 0, 4, 3, 5, 1, 9, 1, 2, -1, 0, -2, 7, -2, 6, 3, -2, 6, -2, -1, 0, 1, 14, 9, 1, 8, 4, 4, 0, 12, 3, 9, 11, 6, 18, 2, 9, 3, 9, 1, 15, -3, 1, 2, -3, 0, 6, 1, 5, -4, 0, -8, -12, -15, -1, -8, -5, -4, 1, -2, 4, 1, -1, -3, -3, -2, 0, -2, 3, 1, -7, -21, -4, 5, 0, 7, -3, -3, -3, -7, 4, 0, 1, -2, -3, -13, 1, -2, -2, -4, 0, -13, -12, -13, 0, -2, 6, -3, 1, 2, -1, 2, 9, -5, 9, 4, 4, -2, 4, 1, 8, -2, 11, 1, 8, 3, -1, 1, 10, -2, 11, 2, 8, -4, 2, 1, -1, 0, 5, -1, 10, -7, -7, 1, 0, -2, 3, 0, 4, -4, 5, 0, -3, 3, 6, -2, 4, -5, -3, -4, -1, 2, -1, -1, 2, -2, 2, -8, -6, -12, -1, -9, 1, -18, -3, 1, 1, 5, -3, -4, 2, -4, -1, -6, -1, 1, -2, -4, 3, -1, 1, -3, -4, -7, 10, -20, 11, -13, 9, -4, 0, -5, 3, 0, -1, -3, 3, -2, 6, 0, -2, 4, 7, -6, 10, -1, 18, 8, 11, 8, 10, -1, 3, -2, 9, -1, 13, -7, 20, -19, -1, -3, 2, 0, 1, 7, -3, 5, 12, 9, 5, 7, 8, 2, -1, 6, 3, 9, -3, -1, 5, 9, 12, 10, 10, -2, -3, -3, 2, -2, 5, 11, 17, 0, 12, 8, 8, 4, 3, 6, 11, 5, 7, -2, 2, -6, -5, -6, -11, -4, 2, -7, 4, -4, -2, 0, 3, -7, -1, -4, -9, -13, 7, -9, 0, -4, 3, -2, 7, 2, 3, 4, 1, 7, -9, 17, -1, 5, 2, 1, 0, 2, 24, 8, 3, 3, 6, -1, 0, 4, -8, -1, -2, 6, 2, 4, 4, 2, 3, -3, 2, -7, 2, -4, 8, 0, 8, -1, 9, -6, 3, -5, -1, -4, 3, -4, 38, 3, 3, -2, 0, -2, 5, -4, 14, -4, 6, 1, 13, 7, 9, 1, -10, 1, -1, 2, 48, 2, -10, -4, -10, 0, 4, -5, -1, -5, 4, 3, 5, -8, 2, 2, 1, -2, 0, 4, 1, 0, 7, -7, 0, 3, 3, 0, 0, 2, 6, -5, 6, -2, 4, -4, -4, -4, -5, -11, -7, 0, 6, -4, 10, 4, 6, -1, 7, 1, 6, -5, 4, 0, 9, -6, 8, -6, 6, -8, 0, -6, -3, -13, 5, 9, 8, -1, 9, -9, 6, -3, 1, -13, 2, 6, 3, 3, 14, -2, 6, -2, 1, -2, 0, 4, 1, 1, 20, 1, 10, -2, 6, -2, 0, -4, -2, -5, 5, 8, 1, 1, 8, -5, 11, -2, 12, -10, 0, -4, 2, 2, 3, -3, 2, -4, -1, -3, 3, 6, 4, -12, 2, 5, 2, 0, 5, -4, 2, -9, 1, -7, 7, -22, 0, -1, 2, -1, 3, -5, 10, -4, 1, -10, -8, -6, -9, -13, -11, -6, -2, -6, -6, -7, 0, -5, -4, -4, -2, -3, -5, 0, -8, -4, 7, 0, 2, -2, 5, 1, 21, 13, 1, -2, -1, -1, 4, -13, 6, -5, 8, 3, 6, -2, 8, 4, -7, -18, 4, 3, 5, 12, 4, 1, 6, 7, 5, -2, 2, 2, -2, 2, 0, 5, 7, 8, 3, 0, 3, 2, 2, -2, 3, 2, 3, -2, -1, 1, 1, 1, 12, -3, 4, -3, 8, -2, 0, -1, 3, 0, 8, -5, 4, 0, 2, -7, 5, 5, 8, -6, -2, -1, 3, 1, 2, -6, -4, -4, 2, -2, 4, 4, 1, -4, -2, -1, -2, -3, -2, -13, 5, 5, 4, 10, 3, -1, -2, -6, 5, 4, 10, 2, 1, 2, 9, -1, 14, -7, 7, 1, 8, -3, 21, 2, 10, -1, 19, -11, 6, -5, 4, -1, 9, -10, 8, -8, 7, -2, 2, -4, 12, -4, 12, 1, 10, -2, 5, -8, 8, -29, 0, -19, -6, -20, -4, -6, -8, -9, -3, 0, 0, -3, -10, -13, -11, -6, -3, -5, -2, 0, -2, -7, -1, 3, -7, -17, -11, -15, -5, -2, -1, 4, -3, 3, -3, -4, 2, -2, -7, -14, 2, 0, -1, -9, 1, -1, 1, 1, -2, -12, 3, -24, -6, -27, 1, -10, -7, -6, -3, -5, -2, -8, 1, -13, -2, -5, -4, -4, -8, -16, -8, -7, -3, -7, -2, -5, 1, -10, -14, -6, -6, -6, 1, -4, -2, -3, -18, 0, -3, 1, 0, 4, -1, -1, -2, -1, 1, -4, -14, -2, -1, 1, 5, 1, -3, 2, -16, -3, 0, -3, 2, -1, -8, -3, -8, -4, -2, -4, -10, 0, -18, -9, -6, -5, -17, -11, 2, 0, -1, -2, -5, -5, 0, 2, -4, 1, -2, -4, -5, 2, 1, -3, 6, -2, -3, -4, -2, -1, 1, -2, 0, -5, -3, -1, 2, -3, -1, -6, 3, -10, -2, -7, 1, -11, -4, -10, -9, -5, -10, -10, -6, -9, -5, -13, -12, -16, -23, -17, 0, 5, 3, 0, 4, 1, 9, 6, 2, 3, 0, 5, 3, 0, 1, 4, 5, 4, 0, 5, 2, 0, 1, 4, -10, -2, 0, 2, -3, 1, -2, 3, 0, -4, 3, -2, -2, -2, -1, -6, -1, 2, -3, -9, -9, -6, -5, -10, 1, -5, -4, -6, -6, -14, -15, -13, -8, -12, -7, -5, -15, -6, -15, 4, -11, -3, -13, 4, -6, 5, -14, -1, -11, 12, -1, 4, 2, 10, 5, 5, -2, 10, 1, -10, -2, -3, -3, 0, -3, -11, 3, -11, -2, -2, 4, -8, 15, -6, 8, -7, 0, -3, -4, -4, -1, -4, 3, -5, 3, -3, 8, -2, 1, -7, -2, -4, -13, -16, -3, -7, -13, -7, -33, -8, -25, -3, -15, 1, -10, 3, 1, -9, 5, -2, -3, -1, 2, -1, -1, -8, -3, -1, -2, -6, 0, -5, 3, -4, -3, -5, -11, -4, -13, -1, -25, 7, 1, 1, -1, 0, -6, -3, 0, -4, 3, -9, -1, -8, 1, -3, 9, -3, 0, -3, 3, -1, 6, 1, 1, 3, -4, 1, 9, 2, 3, -4, 1, -8, -2, -2, -7, -2, -2, 1, -3, 6, -4, 1, -9, -3, -2, -2, 15, -4, -11, -5, -8, -7, -1, -16, -7, -6, -1, -3, 2, -2, -1, -2, -11, 1, -8, -5, -7, -1, -13, -16, 2, -8, 14, -11, 19, -3, 2, -4, 0, -4, -3, -3, -6, -3, 5, 0, 3, -2, -12, -8, -15, -7, -6, -5, -5, -6, -2, -12, -2, -3, -7, -2, -5, 2, -3, 5, 0, -4, -7, -1, 8, 0, 4, -3, -11, -5, -3, -4, -1, -5, -4, -4, 3, 1, 3, -6, 0, -5, -8, -1, 10, -2, 11, -12, -1, -1, -16, 3, -4, -1, -3, -4, -24, -6, -4, -12, 0, -9, -6, -2, -18, 5, -4, 4, 0, 2, 2, 2, 7, 0, 2, -3, -1, -2, 2, 0, 1, 5, 9, 4, 3, 3, -2, 2, -3, 1, -18, -8, -4, -3, -1, -3, -10, 4, 3, 3, 0, 5, 3, 2, 6, -1, 7, 3, 6, -1, 6, 2, -15, 2, -4, -3, -5, 2, -8, -10, -5, 0, -6, 4, 8, 3, 4, 3, -1, 1, -3, -2, -3, 0, -4, -2, -8, 1, -1, 5, -2, 0, -2, 6, 8, -3, 3, 1, 0, 2, 9, -1, 9, 4, 2, -1, 3, -4, -3, -3, 1, 0, 3, 2, -3, 5, 3, 3, -1, 3, -12, 5, 10, -5, 1, -2, -7, -1, -9, -4, -2, 0, -5, 5, -9, 2, 3, 2, 2, 0, 0, 7, -17, 4, -6, 7, 8, 1, 1, 1, -2, 3, 2, 2, 6, -3, 4, -6, 7, -3, 1, 5, 3, 1, -2, 2, 1, 1, -7, -7, -4, 5, 0, 2, 5, 0, -10, 3, -4, 3, 6, 4, 8, 0, -7, 4, 0, 4, 4, 1, 5, -1, -5, 3, 3, 9, -2, -1, -3, -9, -3, 2, 0, 16, 7, 2, -10, 1, -2, 4, 0, 5, 15, -1, 6, -3, 3, 1, -4, 3, -2, 7, -5, -6, -6, 0, -8, 5, 2, 3, 6, -3, 2, 2, -7, 3, 7, 5, -1, 2, 1, 3, -3, 3, -3, 1, -1, -3, -10, 3, -1, 2, 1, 3, -11, -4, 3, -3, -1, -2, -4, 2, -1, 3, 15, 11, -2, 3, 0, 2, 18, 3, 1, 1, 0, 4, 3, 2, 3, -1, -5, -10, 1, -2, -8, -3, 9, 1, 1, 6, 3, 1, 1, -5, -2, -7, -3, -3, 2, 0, 4, 5, 1, 8, 0, 2, -4, 3, 1, 3, 4, 0, 6, 3, 6, -2, -6, 4, -4, 0, 1, 3, 1, 2, 5, 2, 7, 3, 1, 3, 1, 3, -12, 6, 1, 5, 3, 1, 1, 4, -2, 4, 0, 3, 4, 5, 3, 0, -2, 8, 2, 3, 2, 0, -2, 5, 2, 1, 5, -4, -2, 8, -5, 0, -1, 2, 3, 3, 6, 2, 1, 3, -5, -4, -8, 4, -6, -6, -5, 0, -5, 1, 3, 3, -4, 2, -3, 8, -1, 3, 7, 20, 5, 3, 3, 12, -5, 14, 1, 9, -4, 7, 1, 4, -1, 3, 1, 3, 8, 1, 2, 9, 2, 1, 4, 13, 4, 5, -1, 3, 9, 10, 3, 10, 1, 9, 7, 10, -2, 11, 3, 3, 3, 6, 1, 5, -2, 4, -4, 29, 1, 8, 5, 4, 2, 10, -4, 14, 6, 11, 11, 41, 0, 7, -1, 4, 5, 11, -2, 12, 1, 15, 2, 7, -4, 4, 0, 2, 1, 4, 2, 0, 2, 4, 5, 27, -2, 15, 1, 21, -4, 26, -20, 14, -1, 6, -3, 2, -11, 6, -7, 6, -26, 10, -27, 16, -9, 10, -8, 5, -7, 10, -2, 6, 3, 1, 1, 6, -1, 3, -12, 20, -6, 6, -1, 8, -9, 7, -2, 9, -9, 15, -11, 30, -5, 8, -8, 7, -4, 11, -8, 11, -23, 14, 0, 3, 1, 2, 3, -1, 1, 4, -5, 10, 1, 2, -5, 8, 2, 8, 9, 10, 17, 12, 4, 11, -2, 11, -2, -10, -2, 0, 1, 4, -6, -7, -11, 7, -2, 3, 4, 2, -1, 14, -2, 6, 1, 2, 6, 3, 2, 5, 3, 0, -2, 0, -2, 5, 9, 10, -1, 13, 7, 4, 17, 4, 1, 2, 0, 3, -4, 3, 5, 5, 4, -2, 0, 12, 4, 3, 7, 0, 5, 4, 3, 4, -1, 3, 3, 1, 4, 5, 5, 11, -3, 0, -1, 3, -1, -2, -1, 6, -2, -1, 3, 4, 1, 6, -1, 12, -4, 5, 6, 5, -4, 8, 2, 7, -16, 20, -5, 10, 2, 1, 0, 3, 3, 3, 8, -5, -5, 3, -2, 4, -2, -2, -4, 2, 0, -3, -2, 6, -9, 6, -10, 1, -5, -3, -2, -4, 1, -1, -14, -8, 0, -2, 8, -9, 1, -3, -6, -1, -3, -4, -8, -1, -4, 14, -4, -5, -5, 1, -5, 9, -8, 1, -2, 2, -9, 0, -3, -1, -1, -4, -4, 6, -1, 5, -3, 1, -3, 1, 3, -6, -6, 2, -3, 2, 3, 4, -1, 5, -2, 2, -9, 6, -8, 2, -2, 7, -11, 7, 2, -5, 5, -4, -4, -4, -4, 4, -7, 2, -4, 8, 4, 9, -5, 3, 3, 2, 0, 2, -14, 13, -8, 10, -16, 13, 1, 3, 3, -3, 2, 1, 0, 3, -3, 5, -6, 1, 0, -2, -4, -3, -14, 3, 4, -2, -16, 6, -10, 1, -14, 7, -18, 2, -17, 11, -13, 14, -20, 16, -9, 5, -2, -1, 9, -5, -13, 4, 1, 3, -4, -1, -2, 2, -2, -2, 4, -2, -7, 0, -6, -4, -21, -7, -14, 5, -11, 1, -8, 5, -7, 2, -5, 5, -19, 3, -7, 4, -16, 6, -15, 9, -6, 6, -16, 2, -15, 6, -9, 10, -21, 9, -11, 14, -3, 8, 8, 4, -2, 3, -3, 1, 5, 6, 1, 8, -5, 2, -4, 8, 0, 7, -3, 6, -12, 11, -11, 14, -16, 11, 4, -2, 1, 3, -9, 2, -7, 10, 3, -2, 2, 1, -13, 7, -2, 3, -5, -1, 0, 1, 3, 4, -4, -3, -4, 1, -2, 8, 4, 5, 2, -1, -4, 6, -4, 3, -5, 0, -4, 8, -7, 1, -4, 3, -2, 7, 1, 4, -11, 2, -7, 9, -5, 1, -9, 11, -1, 5, -4, 2, 0, 4, -7, 9, -1, 6, -6, 10, 1, 8, -11, 3, -1, 2, -2, 2, -4, 2, -1, -3, -3, 0, -16, 8, 3, -5, -2, -10, 5, -13, 0, -7, 6, -6, 12, -10, 5, -8, 2, 0, 2, -3, 2, 0, 2, -6, 5, -2, 2, -11, 8, -7, 3, -6, 4, -2, 3, -8, 3, -2, -2, 3, 0, 3, 5, -4, 4, -11, 1, -7, 3, -5, 2, 0, 3, -8, 4, -6, -1, -5, 2, -5, 6, -5, 2, 5, 9, -8, 2, -6, 6, -3, -2, -7, -6, -5, -4, 0, -7, 14, -6, 3, -21, 16, -2, 0, -1, 2, -4, 4, -2, 4, 2, 10, -3, 7, -4, 6, -5, 2, -7, 6, -3, 7, -2, -3, -7, -2, -5, 5, -12, 5, -2, 5, -9, 6, -1, 2, 10, -1, 5, 1, 0, -2, 5, -1, -2, 4, -2, 1, 4, 10, -2, 3, -16, 15, -14, 8, -3, 4, 0, 7, -4, 2, -1, 8, -5, 3, -1, 5, -6, 7, -1, 4, 2, 0, 0, 2, -5, 3, -1, 4, -3, 3, -2, 6, -2, 0, -1, 9, -3, 4, -13, 8, -6, 1, 0, 2, -2, 3, -13, 2, -2, 3, -7, 3, -18, 1, -3, 3, 0, 10, -4, 2, -1, 5, -8, 5, -12, 13, 0, 4, 2, 4, 0, 2, -2, 2, -5, 1, -5, 4, -2, 7, 0, 4, 1, 1, 3, -4, 5, -2, -7, 9, 2, 1, 16, 1, -11, 1, -2, -1, -5, 2, -2, -1, 1, -5, -1, 0, -9, 4, -1, -1, 0, 5, 2, -3, 0, 2, -16, 14, -3, 18, -10, 9, 0, 2, 0, 3, 4, 9, 2, 10, -4, 7, 1, 4, -3, 2, -1, 10, -3, 4, 4, 11, 3, 1, -2, 0, 3, 6, 4, 38, -1, 12, 16, -1, -5, 2, -12, 1, 0, 6, 2, -3, 1, 4, -3, 2, -1, 2, 5, 2, -5, 2, -1, -2, -5, 14, -5, 6, -1, 9, 14, -5, 18, 0, 2, -2, 4, 2, 3, -5, -8, -7, -2, -4, 5, 1, -3, 0, 0, 2, 10, 8, 0, -3, -3, -3, 3, -3, -1, -3, -2, 0, -1, -2, -2, 3, -4, -4, 8, 0, 6, 4, -1, 9, 3, 4, -3, 4, 0, -2, -2, 1, 0, 2, 2, 1, -5, 3, 3, 1, -1, 5, -3, 1, -3, 5, -2, 0, -3, -1, 0, 3, -2, 0, -1, 2, 6, 1, 1, 2, -2, -2, -6, 1, 2, 7, -2, -2, -1, -3, -4, -1, -8, 3, -2, 2, 1, 2, 4, -3, 4, 2, -3, -1, -3, 2, 0, 5, 2, 2, -2, 1, -1, 1, 2, -3, -2, -3, -4, -2, -5, 0, -6, 3, -7, 9, 4, 5, 0, 4, -4, -7, -9, 0, -1, 3, -2, -4, -9, 1, -7, 2, 11, 2, -12, 0, 3, 3, -3, 0, 0, 4, -3, -3, -8, -1, -13, 6, 0, 4, 6, 5, 14, 2, -13, 0, -6, -4, -4, 3, 0, 3, 2, 4, -2, 0, 1, 4, 7, 3, 4, 1, 11, -7, -10, 8, 5, 5, -1, 3, -1, -4, -9, -6, -7, -2, -5, -9, -5, 7, 6, 3, 0, 3, 2, 2, -6, -4, 4, 11, -6, -1, -2, 1, -1, 5, -12, 4, -1, 4, 3, 3, 3, 0, -1, -3, 7, -3, 8, 0, 4, -2, -5, 4, -6, 0, -3, 1, -2, 4, 4, 2, -3, 1, -5, -1, -5, -4, -1, -5, -6, -3, -7, 6, -9, 3, 5, 6, 1, 3, 9, 2, -10, -1, -7, 4, 2, 5, 16, 16, -3, 0, -2, 2, -1, -5, -4, -5, -1, 1, 2, 5, -2, 7, 2, 4, -3, -5, 2, -7, -3, -5, 0, -2, -7, -4, -6, 1, -4, 7, 6, 3, -2, 1, -1, 8, -5, 5, 2, 2, -15, -4, -3, -7, -3, 0, -2, 4, 7, 8, 6, 1, -7, 1, -6, 3, -3, 5, -3, 0, 0, 2, -6, 3, -1, 3, -12, 2, 0, 4, -4, 6, 2, 1, 9, -3, -9, 6, 7, 1, -7, 0, -3, -1, -7, 4, 0, 5, 3, 4, -6, -5, -9, 3, -10, 9, -4, 11, -3, -2, 2, -2, -2, 0, 2, -2, 7, -15, -1, -2, -4, 0, -5, 3, -7, 0, 1, 4, -4, 4, 4, 2, -3, -1, -3, 4, 1, -5, -3, -1, -6, 4, -9, 1, 1, -1, -2, -2, 9, -1, 4, -2, -2, -2, 6, 0, 3, -3, -1, -2, -10, -2, -19, 7, -10, 7, -10, 3, 1, 1, -25, 8, 5, 3, -2, 3, 2, 2, 3, -1, 1, -6, 2, 4, 4, 1, -9, 3, -9, -4, -10, -2, -20, 4, 2, 2, -2, 2, -1, -2, -4, -1, -26, 3, -24, -2, 1, 2, -2, 1, -14, 4, 4, 6, -11, -5, -13, 2, 5, 3, -18, 2, 3, 1, -5, 2, 1, 3, 6, 1, -6, 1, -15, -5, -4, 2, -2, -2, -5, 0, -2, 1, 5, 5, -6, -2, -6, -1, -1, -1, 4, 1, -3, -4, -4, 0, 6, -3, -1, -2, -7, -2, 11, 1, 3, -1, -5, -2, 0, -5, -5, -3, -16, 0, -3, 2, -4, -7, -2, 3, -2, -1, 0, -2, -4, 1, 1, -2, -5, -3, -8, 0, -7, -6, -5, 1, 1, -1, -12, -1, -4, 1, 1, 3, 10, 2, 7, 5, -8, -2, -8, 3, 2, 4, 7, 5, 2, 4, -1, 5, 18, 6, 7, -1, 20, -1, -19, 5, 14, 7, -6, 0, -7, -4, -12, 0, -20, -6, -4, -3, 1, -2, -10, -4, -1, -3, -5, -3, -9, 1, 7, -3, 0, -3, -11, -3, 3, -1, -1, -2, -5, -1, -1, 2, -5, -2, 1, -1, -3, -2, -7, -3, -2, -4, 16, -4, 1, -1, -2, -3, -8, -3, -5, -5, -4, -1, 2, 0, -1, -3, -15, -3, -16, -9, -13, -4, 1, -3, -5, -4, -16, -4, -3, -3, -9, -1, -1, -1, 3, -1, -9, -1, -3, -3, 3, 0, 2, -2, -4, -2, -2, 2, -4, -4, -14, -4, -3, -3, -1, 4, -1, 0, -15, -6, -8, -1, -6, -2, -5, 0, 1, 3, 4, 0, -6, 1, -12, -9, -6, -2, -2, 3, -3, 1, 0, -5, -4, -1, -5, 2, -1, -3, -4, -1, 1, 5, 8, 2, 15, 10, 9, 4, 10, 2, 0, -1, 6, 1, -2, -2, 4, -3, 2, 2, 8, -1, -5, 4, 5, 6, 28, 12, 0, -2, 5, 0, 0, 5, 7, 5, 9, 5, 8, -1, -5, 4, 2, 7, 1, 2, 7, 1, -6, 1, 0, 3, 11, 7, -2, 0, 5, 8, -7, -5, -21, -6, -6, 5, 2, 3, 6, 0, -6, 2, -6, -3, -2, 0, -1, -5, 1, -5, -3, -1, -14, 10, -5, -2, -9, 5, -18, -5, -2, -3, -16, 0, 9, 3, -2, 4, 3, 2, -5, 0, -2, 1, -1, 3, 4, 6, -8, 12, -3, 2, 5, 6, 4, 2, -4, 0, -11, -9, 3, -1, 0, -4, -13, -3, -14, -1, -5, 2, 0, 2, -10, 6, -8, 2, 0, 2, -6, 1, 11, 7, 10, -3, 1, -1, -2, -2, 7, 3, 5, -3, 7, 3, -10, 2, 6, 1, -3, 1, -5, -2, -22, 2, -2, 0, 7, 3, -9, 1, -1, 1, 2, 1, -3, -1, 0, -2, -3, 0, -3, 4, -3, 1, -1, 1, 2, 2, -1, 1, -5, -1, -1, 3, 7, 1, -6, 2, 10, 1, -3, 2, 1, 3, 10, 7, 9, 1, -2, 2, 5, 2, -4, -2, 0, 6, 2, 2, 6, 1, -2, 2, 2, 1, 9, 1, 7, -2, -3, -3, 5, 2, 4, -1, 14, 4, 6, 6, 7, -2, 9, 0, 11, 4, 3, 3, -4, 9, -4, 3, -6, 1, 2, 2, 9, 1, 2, 2, -1, 2, -5, 3, -6, -3, -6, 0, -12, -4, -7, -4, -10, 5, -2, -1, 5, -2, -2, -2, -11, 4, -12, 0, -14, -3, -23, 3, -7, 3, 2, 4, -11, 4, 8, 0, 2, 2, 6, 1, -25, 2, -12, 3, -2, 2, 3, 2, 1, -1, 10, 3, 6, 1, 14, 5, 15, 0, 2, 0, -6, 2, 1, 1, 27, 6, 16, -1, -5, 1, 3, -1, -3, -5, -3, -2, 7, -2, 35, -1, 10, 5, 8, -2, -1, 3, -16, 1, 0, 2, -6, 4, -7, 2, -1, 2, 5, 1, 7, -3, -1, -3, 3, -2, 6, -2, 9, 1, 10, -3, 8, 1, 0, 3, -2, 1, -10, 1, -11, -2, -9, 3, -1, 2, 6, 4, -2, 0, -14, 0, 0, 2, -4, -2, -19, 2, -3, 2, -8, 8, -26, 9, -28, 6, 8, 2, 4, 7, 0, 2, 23, 0, 24, 3, 14, 7, 4, 7, 21, 12, 3, -2, -7, -2, 22, 3, 18, 6, 3, -1, -3, -2, 2, 0, -2, -2, 5, -1, 1, 4, 8, 0, -14, 3, 8, 3, 8, 2, 2, -1, -3, -1, 2, -1, 27, 2, 29, 11, 1, 0, -3, -1, 2, -1, 17, -4, -11, -3, 4, -2, 7, 1, 9, 4, 10, -2, -3, -2, 12, -2, 19, 3, 19, -2, 1, -1, -4, -3, 4, -2, 10, 0, -4, -2, 54, 1, 15, -4, 7, 1, 9, -3, 38, -1, 12, -3, 12, 0, 28, 2, 36, -9, 28, -1, 16, -2, 21, -7, 18, -4, 23, -1, 17, -4, -4, 3, -9, 2, 0, 1, 6, 1, -6, 1, 4, 4, 8, 0, 3, 3, 14, 1, -1, 1, 2, 3, 10, -4, -6, -5, 21, 4, 5, 4, 10, 0, -3, 2, 8, -1, 14, 4, 6, 0, 10, 5, 14, -1, 5, 2, 3, -2, -2, -2, -24, -7, -22, -2, -8, -5, -7, -1, -14, -8, 5, -2, -4, 2, 15, 0, 1, 1, -4, 0, 1, 4, 16, 4, 2, 3, 9, 0, 1, -2, 5, 2, 2, -5, 9, 7, 8, 3, 24, 5, -1, -2, -4, -1, 2, -2, 4, 1, 9, 4, 2, 3, 12, 3, -5, 1, -4, 2, 0, 2, 3, 1, 15, -5, 11, -10, 9, -5, 15, -4, 7, 2, -4, 4, 3, 4, 2, -1, 7, 4, -5, 1, 9, 2, 2, -1, 1, -7, 6, -1, -8, -5, 3, -2, 16, 1, 7, 3, 3, 5, 20, 0, 22, -3, 16, -5, 26, -3, 15, -4, 17, -3, 24, -1, -4, 2, 9, 1, 16, -3, 12, -4, 9, -5, -3, -3, -13, 0, -8, -2, 0, -3, -6, -2, 6, -2, 25, -2, 29, 0, 29, 2, 19, 4, 8, -5, 12, -1, 4, -6, 5, 4, 12, -7, 2, -2, -2, -1, -10, 0, 25, -14, -9, 7, -1, 4, 3, 1, 9, -2, -4, 3, 1, 1, -5, 3, -2, 5, -6, 4, 0, 2, 4, 2, -1, 3, 27, 3, 1, 2, 9, 3, 4, 3, -4, 1, -10, -3, -3, -3, -20, 0, -3, -1, 1, -2, -1, -1, -10, 0, -9, 3, 8, 6, 43, 6, 9, -1, 3, -3, 3, -6, 15, -3, 0, -2, 3, -2, 12, 0, 9, 1, 12, -5, 11, -2, 15, -1, 22, 3, 31, -2, 10, 1, -6, 3, 0, 2, 1, 0, 14, -7, 10, -2, 6, 3, -1, 2, -11, 3, -9, -2, -6, 4, 2, 1, -5, 4, 9, -1, 8, 2, -3, 2, 2, 1, 10, -1, 7, -5, 11, 1, -5, -5, 15, 4, -5, -11, -3, -4, 4, -5, 9, 1, -2, -2, 5, 0, 3, -1, 0, -3, -7, -1, -13, 2, 10, -6, 2, -3, 1, 2, -6, 5, 13, 0, 3, 6, -4, 7, -4, 3, 4, 5, 14, 1, 16, 8, 10, 3, -4, 1, -1, 5, -3, 2, -4, -4, -9, -1, -2, 1, 1, 2, 9, 4, -3, 1, 0, 3, 13, 2, -4, -2, 1, -1, 6, 2, -2, 1, 0, 2, -2, 0, -12, -1, -8, 4, -3, -1, -25, 5, -9, 5, -1, 5, 6, 4, 7, 0, -2, 1, 2, 2, -9, 0, -4, 2, 2, 5, -2, 2, 3, 2, 7, 3, 10, -1, 3, 3, -9, 1, 13, 7, 12, 2, 6, -5, 6, -1615, 1055, -26, 6, 4, 3, 14, 0, 8, -6, 0, -3, 7, -1472, 1356, -18, 0, -5, 4, 7, 2, 18, -2, 2, -4, -4, 0, 6, -1558, 1269, 4, 0, 3, -4, -8, -3, -12, 6, 13, 1, 9, -1640, 1259, 1, -2, -3, -4, -18, -9, -8, 1, -6, -2, -4, 6, 10, 9, 28, 1, 10, -1591, 1248, 6, -4, -1, -3, -7, -8, -3, -1, -9, 4, -1, 5, 2, 3, 5, 4, 8, 0, 9, -2091, 1543, -13, 1, -17, 10, 9, 1, 6, -2, 7, -5, 9, -2, 1, -2, -2, -1, 9, -1910, 1556, 41, -1, 6, -2, -4, 0, -4, -4, -49, 1, -5, 2, 1, 2, 14, 2, 10, -1976, 1600, 0, -4, -3, -2, -11, 4, -10, 0, -3, 2, 2, 2, 6, 1, 15, -1, 4, -2, 10, -1797, 1545, -8, -1, -15, 3, -3, 1, -1, 3, 7, 2, 14, -1, 9, -3, 0, -3, -3, -1, 16, -1871, 1501, 2, -4, -2, -4, -20, 0, -26, 4, -14, 3, -1, 1, 4, 3, 4, 1, 1, 2, 4, 2, 21, 4, 9, -1, 11, -4, 8, -5, -1, -2, 14, -2196, 1573, 9, -3, 0, -3, -3, -1, -18, 0, -15, 2, -7, -2, -13, 1, -20, -1, -3, 1, 9, 2, 39, 6, 10, 0, 12, -2, 8, -2367, 1512, -9, -2, -12, 2, 15, 6, 20, 4, 3, 0, -3, -3, -14, -7, 10, -2106, 1458, -15, 6, -3, 2, -15, 4, 7, 4, 22, 1, 17, -3, 2, -1, -1, -5, -14, -8, 65, -2e3, 1479, 17, -4, 30, 3, 11, -2, 2, -3, -13, -3, 6, 0, 2, -2, 0, 0, -11, -2, -12, -5, -1, -2, 16, 2, 6, -2, -1, -2, 6, -2, -1, -2, 12, 1, 2, -3, 0, -2, -7, -3, 4, -2, -3, -3, 3, -2, 0, -2, -20, -4, -12, 0, -2, 4, -3, -2, 5, -6, -9, -3, -10, 1, -12, 8, -17, 8, -12, 3, -10, 0, -5, 4, -14, 4, -1, 2, 3, 4, 7, 2, 6, -1, 13, -7, 15, 1, 2, 5, 5, -2, 1, 1, -3, 3, -6, 1, 0, 1, 4, 1, 11, -1, -11, 3, -11, -1, -12, 4, 10, 2, 10, -3, -2, 3, -7, 2, 0, 2, 9, 1, 10, -1, 1, 1, -6, 1, 5, 1, 39, -1698, 1305, 8, 4, 8, -5, 12, -1, 17, -7, 12, -3, 5, -4, 2, -5, -4, -4, 21, 2, 6, -3, -2, -1, 8, -2, -16, -7, -27, 5, -1, 5, -12, 1, 0, 3, -5, 0, -6, -2, -3, -5, -11, -4, -7, -6, -15, -4, -2, 1, -5, 11, -28, -2, -1, 1, 5, 5, 14, 5, -2, 8, 5, 20, 6, 6, 5, 1, 6, -2, 3, -4, -3, -2, 4, -1, 3, -4, 12, -1513, 1366, 10, -1, 2, -2, -2, -12, -5, -4, -13, -2, -18, 0, -4, 3, -3, 6, 3, 5, 9, 6, 21, 1, 19, -1591, 1473, 25, 0, 22, -3, 18, -8, 0, -2, 4, -2, -6, -2, -38, 2, -20, -3, -10, 2, -4, 1, -4, 7, -12, 2, 0, 2, 1, 1, -2, 2, 0, 2, 9, 1, 17, -2, 51, -1954, 1529, -1, -2, 4, -5, -2, -2, 1, -3, -6, -2, 10, -2, 1, -5, -6, 2, -5, -2, 1, -3, 4, -2, -4, -1, -4, 2, 1, -3, -46, 0, -4, 3, 7, 1, -12, 2, 1, 1, 30, 6, -67, -4, -5, 2, 13, 5, 18, -2, 6, 1, -7, 0, -4, 2, 1, 2, -7, 1, -1, 1, 6, 3, -12, 1, 7, 3, 9, -1, 6, -3, 24, -7, 3, 1, -8, 3, 11, 1, -17, 2, 8, 1, -16, 3, -2, 1, 1, 0, 21, 3, 13, -4, 5, 0, -2, 3, 6, 2, 20, -5, 41, -2069, 1586, 11, -1, 5, -3, -2, -3, 3, -1, 4, 2, 14, 2, 13, -3, -2, -3, 14, 0, 9, -1, 8, -4, -5, -2, 2, -3, 12, -4, 3, -2, -3, -3, -16, -1, -13, 2, -9, 6, -31, 1, -3, 1, 0, 1, -24, -2, -16, 2, -5, 2, 2, 2, 27, 0, 1, 1, -2, 0, -8, 1, 13, 2, -17, 1, 6, 2, -5, 2, -15, -4, -1, 1, 4, 4, -16, 0, 2, 5, 40, 0, 96, -1838, 1623, 13, -6, 11, -3, 1, -2, 28, -2, 2, -1, -1, -1, 1, -1, -1, -2, 7, -2, 13, -1, -8, 3, -1, 2, 3, 1, 17, -1, 0, -3, -5, -2, 14, -1, 4, -3, -6, -6, 19, 1, 7, -3, 7, 2, 12, -6, -38, -7, -13, -5, -6, 1, -1, 3, 2, 3, -4, -1, -2, -1, 0, -4, -2, -2, 5, -1, 0, -1, -3, -1, -12, 2, 3, -4, -4, -4, -6, 0, -19, 8, 0, -1, 11, -8, -16, 4, -7, -1, 6, -2, -5, -1, -26, 2, -16, 3, -3, 1, 3, 1, 17, 1, -28, 1, -7, 3, 9, 1, -15, 1, -5, 3, 29, 4, 3, 2, 25, 1, -30, 2, -23, -3, -3, 0, 3, 2, -3, 0, -20, -2, -13, 2, 2, 3, 25, 4, -29, -2, -12, 4, -6, 6, 42, -2, 1, 2, 7, 1, -23, -1, -5, 2, -8, -1, -7, 2, 17, 1, -12, 4, 0, 3, 4, 0, 14, 0, 7, -3, 19, 0, -31, 6, 5, 3, 5, 1, 34, 1, 1, 1, -3, 1, -16, 1, 0, 2, 23, 0, 23, -4, 102, -1886, 1538, 10, 0, 11, -3, 1, -2, -7, -4, 11, 3, 34, 2, 15, -4, -17, 0, 0, -1, 42, -3, 1, -1, -3, -1, -40, 0, 23, -3, 11, -4, 8, -1, 2, -1, -1, -1, -8, -3, 7, 0, 8, -2, 2, 1, -1, 2, 4, 1, 9, -3, 9, 2, 4, -2, 6, 2, 9, -2, 17, -2, 1, 1, -3, 1, 2, 1, 27, 2, 13, 3, 14, -1, 22, 2, 18, -2, 5, -2, 14, 0, 4, -2, -3, -1, 12, -1, 3, -4, -18, -4, 15, -1, 5, -2, -11, -1, -8, 1, 4, -2, -3, -4, -33, -3, -20, 2, -3, 3, 0, 2, -8, 2, 3, -3, -4, -3, -18, -2, -12, 2, -2, -2, -6, 2, -7, -2, -19, 1, 2, -1, -2, 0, -33, 0, -3, 1, 4, 5, -4, 1, -6, -3, -2, 2, -5, -1, 0, -2, -7, -2, -20, 1, -8, 2, 1, 2, -5, -1, 0, -2, -8, 0, -8, 3, -4, 5, 1, 1, -6, 3, 0, 3, 7, 5, -3, 4, -18, 10, -11, -2, -32, 0, -16, 5, 8, 2, -6, -1, -19, 4, 0, 1, 10, 0, -7, 2, 0, 1, 18, 2, 31, -3, 20, -1924, 1571, 13, -1, 13, -2, 0, -1, -9, -3, 8, -2, -5, -3, -36, -3, -1, 1, 1, 1, -13, 4, 14, 1, -17, 2, -5, 2, -5, 3, 5, 1, -6, 4, 19, 1, 18, -3, 6, -2, 15, -2209, 1562, 17, -1, -3, -2, -22, -2, 15, -3, -2, -3, -10, -2, -33, -2, -16, 4, -1, 1, 2, 1, -4, 3, 2, 2, 18, 2, 37, 2, 47, -2311, 1547, 1, -1, -17, -3, 11, -4, -9, -1, 6, -4, -5, -2, -16, -1, -1, -4, -4, -1, -5, -1, -10, 3, 1, 3, 3, 5, -2, 0, -8, -1, -3, -4, -7, -1, 4, -3, -8, -4, -3, 0, -9, 4, -1, -1, 0, -3, -2, -1, 4, -1, 0, -1, -7, -3, -10, 0, -9, 7, -3, -4, -4, 0, -14, 1, -10, -2, -5, 1, 2, 2, -1, 1, -6, 0, 10, 5, 17, 1, 49, 17, 22, 2, 23, -1, 3, 1, -7, 1, 11, 2, 19, -4, 92, -2166, 1521, 12, -1, -6, -4, 16, 2, 3, -1, 3, -3, 0, 2, 4, 0, -3, 3, 3, 1, 6, 1, 15, -2, 3, -5, -9, -11, -22, -4, -15, 1, -13, -1, -8, 2, -13, -3, -18, -2, -11, -3, -31, -5, -23, 1, -12, 3, -3, 1, 2, 1, 29, 6, 24, 0, 11, 4, 0, 1, -22, -2, -8, 1, -7, -2, -15, -1, -3, 1, 0, 3, 8, 3, -9, 0, -2, 1, -3, -4, -7, 1, 3, -3, -2, -1, -11, -2, -8, 2, -7, -3, -15, 4, -10, 0, -12, 2, 7, 4, 23, 1, 19, 4, -26, -2, -14, 1, 7, 2, 36, 3, -27, 0, -6, 1, 2, 1, -1, 2, 8, 2, 28, -1, -20, 2, 0, 2, 4, 2, 12, 1, 16, -1, 8, -5, 13, 1, 9, -1, 17, -5, -4, -2, 10, -1, 5, -4, 5, -1, 39, -1, 3, 1, 0, 3, -18, 5, 8, 1, 0, 2, -15, 4, -2, 2, 19, 7, 10, 1, 8, -1, -4, -3, 3, -3, 6, -2, 2, -2, -6, -3, 2, -1, 23, -1863, 1483, 19, -4, 22, 1, 13, -2, 1, -2, -17, -10, -6, -1, 3, -1, -1, -1, -13, -8, -42, 0, 9, -2, 4, -3, -10, -9, -23, 0, -1, 9, -7, 8, -1, 16, 5, 1, 14, -2, -9, 5, 4, 3, 36, 2, 28, -1949, 1393, 4, 0, 19, -6, 11, -9, 3, -1, 5, 1, 2, -1, -27, -8, -17, 2, -16, 4, -1, 2, -8, -1, -4, 3, -4, -2, -7, 1, -2, 3, 2, 2, 11, 0, 9, 4, -2, 2, 2, 1, -2, 1, 10, -2, -5, 4, 2, 3, 10, 1, 6, -2, -1, -2, 118, -2290, 1452, 18, 1, 2, 1, 0, 2, 4, 3, 11, 1, 30, -6, -2, -3, -11, -4, 5, -1, 7, 3, 1, -2, 2, 0, 7, 4, 12, 2, 0, 2, -7, 2, -3, 2, 1, 1, 13, 0, 25, -9, 11, -17, 8, -1, 10, 5, -8, 5, -11, 20, 6, 1, -3, 2, 1, 1, 19, -3, 3, 2, 9, -2, 14, -4, 8, -4, 3, -8, 7, -8, 10, -8, 1, -4, -4, -5, 1, -2, 18, -8, 10, -3, 2, 1, -1, 2, 21, -7, 7, -1, 2, -2, 9, 0, 3, -2, 1, -5, -3, -3, -6, 1, -3, 3, -3, -3, -12, 3, -7, -3, 1, -2, -1, -1, -17, 2, 8, -4, -1, -5, 13, 6, 6, 0, 3, -1, -1, -4, 5, -1, -1, -4, -21, -4, -44, 2, -1, 1, 3, 3, -23, 1, -4, 1, -1, 4, -5, 1, -16, -9, -18, -1, -22, -5, -74, -4, -9, 7, -2, 7, -38, 2, -18, 3, -12, 7, -2, 5, 13, 3, 39, 2, 39, -1, 20, 1, -9, 3, -33, 5, -45, -2, -32, 1, -13, 5, -3, 1, 3, 2, 9, 2, 38, 5, -3, 0, 1, 1, 14, 1, -6, 1, -47, -3, -6, 1, 10, 4, -17, 0, -8, 2, 1, 5, 15, 5, -6, 4, 3, 2, 16, 6, 20, 4, 38, 6, 7, 0, 3, -2, 2, -6, -9, -7, 36, -2395, 1482, 11, 2, 2, -4, 11, 5, 21, 0, 37, -12, 5, -3, -2, -2, -72, -15, -8, -7, -14, -2, -5, -11, -3, -3, -17, -2, -6, 1, -8, -4, -19, -3, -6, 2, -12, 10, -26, 5, -11, 1, 2, 3, 3, 1, -1, 1, 13, 7, 1, 5, 7, 2, 0, 1, -4, 1, 0, 2, 20, 12, -8, 3, -10, 9, 64, 4, 39, -6, -4, -3, 6, -1891, 1515, -4, 0, -3, 4, 8, 1, 4, -4, -5, -1, 4, -1588, 1039, -5, 1, 8, 2, -3, -3, 6, -1577, 1123, -1, 0, 2, 5, 3, 1, 0, -4, -4, -2, 18, -1579, 1125, -4, -7, -2, 0, 2, 5, -1, 1, -6, -7, -5, -1, 5, 6, -1, 1, -7, -6, -2, 1, 10, 9, 1, 4, -2, -7, 3, 2, 3, 6, 6, -4, 0, -3, 5, -1597, 1135, -2, 1, 1, 1, 1, 0, 0, -2, 4, -1594, 1150, -3, 0, 2, 2, 1, -2, 6, -1600, 1124, -2, 0, 1, 2, 9, 3, -2, -2, -6, -3, 5, -1601, 1195, -2, 0, 1, 2, 4, 0, -3, -2, 5, -1590, 1133, -2, 0, 1, 3, 1, -1, 0, -2, 6, -1936, 1459, -6, 1, 1, 3, 4, 1, 5, -3, -4, -2, 5, -1947, 1491, -8, -1, 7, 3, 2, -1, -1, -1, 7, -1965, 1477, -14, -1, -9, 2, 32, 4, 3, 0, -2, -2, -10, -3, 5, -1804, 1388, 0, -1, -3, -2, -3, 2, 6, 1, 4, -1810, 1384, -5, 3, 3, 0, 2, -3, 7, -1498, 1367, -8, 2, -2, 3, 2, 2, 6, -1, 4, -4, -2, -2, 5, -1571, 1215, -2, -1, 1, 1, 7, 1, -6, -1, 6, -1580, 1364, -3, 1, 0, 2, 6, -1, 0, -1, -3, -1, 6, -1534, 1268, -4, 0, -9, 4, 4, 2, 10, -4, -1, -2, 6, -1296, 1251, 8, -1, -3, -2, -6, 0, -2, 1, 3, 2, 5, -1254, 1341, -3, 0, 5, 3, 4, 0, -6, -3, 8, -1365, 1205, -2, 0, 0, 1, 4, 5, 3, 0, 4, -2, -2, -2, -7, -2, 6, -1407, 1251, -8, 1, -9, 5, 15, -2, 4, -3, -2, -1, 6, -1297, 1227, -11, 4, -1, 2, 13, 0, 3, -1, -4, -5, 5, -1358, 1391, -6, 1, 7, 2, 2, -1, -3, -2, 9, -1589, 1396, 2, -2, -4, -1, -10, 0, 1, -3, -16, 4, 8, 2, 6, -1, 13, 1, 6, -1561, 1394, 2, -1, -2, -1, -16, -2, 5, 3, 11, 1, 6, -1662, 1326, 3, -1, -2, -1, -3, 2, 0, 1, 2, -1, 9, -1584, 1377, -3, 0, -1, 2, 15, 6, 0, 2, 6, 1, 2, -2, -11, -7, -8, -2, 6, -1540, 1383, -6, 1, -2, 1, 1, 3, 13, 0, -6, -5, 5, -1301, 1238, 4, -3, -6, 1, -1, 3, 3, -1, 7, -1738, 1402, 7, 0, 1, -2, -5, 0, -11, 2, 4, 1, 4, -1, 13, -1674, 1316, 9, -2, -2, -1, -9, 0, 2, 2, -2, 1, -6, -1, -1, 3, -6, 4, 1, 1, 12, -4, 2, -1, 0, -2, 8, -1732, 1355, -6, 2, 1, 3, -2, 2, 5, 4, 6, -2, 0, -6, -4, -3, 7, -1693, 1311, -9, 4, -1, 5, 4, 0, 4, -3, 3, -4, -1, -2, 5, -1861, 1237, -3, 1, 2, 1, 2, -1, -1, -1, 15, -2045, 1520, 5, -1, -12, -3, -14, -1, 5, 3, -14, 0, -5, 1, 4, 2, -12, 1, 1, 2, 7, 0, 25, 2, 3, 0, 2, -4, 5, -2, 5, -2025, 1532, -7, 0, 13, 3, 14, 0, -20, -3, 9, -2080, 1532, 6, 0, 13, -3, -8, -2, -18, 0, -5, 5, 10, 1, 3, 0, -1, -1, 5, -2060, 1563, -5, 0, 7, 2, 2, -1, -4, -1, 6, -2034, 1554, -14, 1, -1, 2, 25, 0, 4, -2, -14, -1, 7, -1795, 1530, -8, 0, -8, 5, 12, 2, 5, -2, -2, -2, 1, -3, 7, -1922, 1510, -7, 0, -8, -3, -3, 2, 13, 4, 8, -2, -3, -1, 4, -1906, 1490, -11, 2, 7, 1, 4, -3, 7, -2277, 1555, -15, 0, -9, 4, 14, 3, 1, -2, 14, -3, -5, -2, 5, -2421, 1515, -3, 1, 6, 3, 0, -3, -3, -1, 5, -2271, 1535, -26, 1, 19, 2, 8, -1, -1, -2, 7, -2082, 1501, -16, 2, 9, 5, 7, 0, 6, -1, 3, -4, -9, -2, 111, -1109, 1031, -3, -3, -9, -1, 1, -3, 4, -1, 0, -2, -18, -20, -3, -6, 1, -3, 12, 10, 2, -1, -1, -2, 4, 1, 9, 0, -13, -8, 6, 1, -5, -4, 14, 1, 1, -3, 2, 3, 1, -2, -3, -6, 3, 3, 4, 0, 10, 6, 1, -4, 3, 1, 7, 1, 7, -3, 1, -3, -12, -7, 6, 0, -2, -2, 5, -1, -2, -2, -6, -3, 21, 5, -2, -5, -9, -4, 1, -2, -6, -2, 4, 0, -4, -4, 1, -2, 3, -1, 7, 7, 9, 2, -6, -7, 0, -5, 1, -1, 3, 2, 3, 4, 3, -4, -8, -17, -5, 0, -6, -1, 0, 10, -8, -6, -4, 1, 7, 11, -3, 6, -4, 2, -6, -9, -1, -1, 2, 4, -4, -3, -4, 0, -9, -10, -10, -1, -3, 2, 1, 1, 8, 3, 6, 6, 8, 4, -11, 0, -2, -3, -3, -1, -11, 1, 6, 2, 0, 4, -18, -5, -32, 3, 0, 1, -12, -3, -6, 1, -2, 6, 20, 11, -16, 1, 6, 4, -1, -2, 4, -1, 6, 10, 8, -2, -2, 2, 2, 3, -4, 0, 0, 3, 4, 3, 4, -1, -3, 4, 10, 16, 5, 2, -2, 2, 5, 3, 0, 3, 5, 3, 2, 4, 13, 4, 7, -2, 1, 3, 4, -1, 5, -1111, 1014, -2, 0, 1, 2, 3, 0, -2, -2, 4, -1091, 992, -5, -2, -1, 2, 6, 0, 4, -1107, 1038, -1, 1, 3, 1, -2, -2, 5, -1082, 995, 2, -2, -6, -1, 0, 2, 4, 1, 5, -1125, 937, -3, -1, 1, 6, 1, -1, 1, -4, 4, -1085, 949, -1, 0, 3, 4, -2, -4, 7, -2004, 1376, -4, -2, -4, 1, 0, 5, 5, 0, 3, -2, 0, -2, 6, -2e3, 1380, 0, -1, -3, 0, -2, 2, 2, 2, 3, -3, 5, -2006, 1410, -6, 1, -2, 2, 8, -1, 0, -2, 10, -1910, 1391, 2, -1, -2, -3, -5, 0, 2, 2, -2, 2, -3, -4, -2, 1, 3, 4, 7, -1, 6, -2023, 1388, -2, 0, 1, 2, -3, 1, 6, -1, -2, -2, 6, -2037, 1372, -9, 2, 6, 3, 3, -1, 3, -2, -3, -2, 5, -2091, 1368, -10, 3, 9, 0, 3, -2, -2, -1, 6, -2158, 1348, -1, -2, -4, 3, 0, 4, 3, -1, 2, -4, 4, -2183, 1360, 4, 0, 1, -2, -5, 2, 4, -2162, 1340, 6, 0, -3, -3, -3, 3, 4, -2186, 1360, -4, 1, 1, 1, 3, -2, 5, -1220, 1121, -4, 0, 2, 2, 3, -1, -1, -1, 4, -1235, 1151, 2, -3, -7, 3, 5, 0, 5, -1383, 1181, -4, -2, 1, 4, 2, 0, 1, -2, 6, 443, 1207, 5, -1, -2, -1, 1, -2, -5, 3, 1, 1, 4, 429, 1211, -3, -1, -2, 2, 5, -1, 5, 437, 1203, -3, -1, 1, 2, 2, 0, 0, -1, 6, -1288, 1207, -1, -1, -6, 2, -2, 2, 4, 0, 5, -3, 5, 2523, 695, -1, -1, -2, 3, 2, 1, 1, -3, 6, 1450, -148, -1, -1, -2, 4, 2, -3, 0, 4, 1, -4, 5, -2791, -179, -1, 0, 0, 2, 2, -1, -1, -1, 4, 433, 1202, -3, 1, 3, 0, 0, -1, 5, 497, 1300, -5, 0, 0, 1, 7, 0, -2, -1, 5, 599, 1396, -4, 0, 2, 2, 4, -1, -2, -1, 5, 99, 1222, -3, 0, 1, 2, 1, 0, 1, -2, 5, 162, 1267, -6, 1, 5, 1, 2, 0, -1, -2, 5, 169, 1273, -3, 1, 10, 1, 0, -1, -7, -1, 5, 250, 1318, -1, 1, 2, 1, 5, 0, -6, -2, 6, 248, 1321, -1, 0, 2, 3, 3, 0, 0, -3, -4, 0, 5, 395, 1404, 7, -2, -6, 0, -4, 3, 3, -1, 7, 469, 1416, -12, -5, -10, -1, -7, 3, 19, 1, 5, 2, 5, 0, 5, 416, 1402, -7, 0, -1, 1, 8, 1, 0, -2, 5, 512, 1423, 11, -2, -11, -2, -6, 2, 6, 2, 7, 472, 1411, 1, -2, -8, -3, -7, 2, 2, 2, 11, 2, 1, -1, 8, 480, 1411, -3, 0, -4, 1, 0, 2, 3, 1, 3, -1, 3, -1, -2, -2, 7, 277, 1365, 5, 0, -1, -1, -16, -4, -1, 2, 2, 1, 11, 2, 5, 259, 1357, -2, -1, 2, 4, 3, 1, -3, -4, 14, 350, 1392, 10, -2, 2, -2, -3, -1, 0, -3, -9, 0, -8, -4, -6, 1, 3, 2, 1, 4, 7, 1, 0, 1, -2, 1, 5, 2, 16, 385, 1401, 7, -1, 0, -1, -5, -3, -7, -1, -4, -3, -10, -1, -5, 1, 4, 1, 2, 2, 7, 1, 0, 2, 7, 3, 2, 4, 1, 0, 1, -4, 24, 315, 1371, 6, 3, 2, 3, 4, 1, 3, -2, 0, -3, -10, -5, -11, -2, -3, 1, -13, -3, -8, 0, 0, 1, 7, 3, 10, 1, 6, 3, 3, 5, -2, 1, 1, 3, 9, 5, 4, -1, -1, -1, -6, -4, 3, -5, -4, -4, 11, 304, 1379, 4, -3, -4, -4, -14, 1, -3, 1, 4, 2, 5, 0, 1, 2, 4, 0, 0, 2, 3, -1, 5, 225, 1297, -10, 0, 5, 3, 3, 0, 2, -3, 5, 102, 1206, 0, -2, -3, 1, 0, 4, 3, -3, 5, 239, 1313, -4, 0, 2, 1, 3, 0, -1, -1, 7, -1581, 1519, 0, -2, -6, 0, -7, 1, 14, 5, 3, -1, -4, -3, 6, -1433, 1547, -17, 1, 1, 1, 9, 0, 11, -1, -4, -1, 7, -897, 1642, -38, 5, -12, 5, 19, 2, 30, -4, 3, -2, -2, -6, 6, -373, 1637, -8, 0, -11, 3, 0, 2, 6, 0, 13, -5, 9, -352, 1597, -9, -3, -12, 0, -10, 3, 3, 2, 20, 2, 11, 0, 1, -2, -4, -2, 8, -380, 1559, -3, 0, -3, 5, 0, 3, 7, 1, 0, -4, 1, -2, -2, -3, 6, -372, 1521, -2, -1, -8, 9, 1, 5, 6, -1, 3, -12, 8, -360, 1508, 2, -4, 8, -1, 2, -2, -25, -1, -5, 1, 1, 5, 17, 2, 9, -359, 1553, -4, 0, -1, 0, 1, 1, 5, 3, 4, 0, 1, -1, -2, -2, -4, -1, 613, -599, 1671, 83, -6, -124, -3, -1, -2, 42, 2, 59, -1, 38, 2, 13, -5, 55, -4, 4, -2, -2, -1, -30, -4, -130, -4, -6, -2, 2, -2, 5, 0, 34, 2, 54, -1, 11, -2, 6, -4, 16, 1, 8, 5, 35, 1, 4, -2, 0, -5, -2, -2, -9, -5, -27, -8, -3, -2, 2, -1, 5, 2, 39, 8, 25, 7, 8, 0, 2, -3, 34, -2, 27, 8, 37, 0, 36, -2, 20, -5, -40, -8, -20, -1, 4, -3, -5, -2, -45, -4, 16, -2, -11, -4, -31, -2, -28, 2, -14, -5, -1, -3, 3, -2, 14, 0, 1, -1, -2, -7, 5, 0, 3, -3, -14, -3, -7, -4, -11, -1, -11, -3, 4, -2, -16, -15, 0, -2, 3, -1, 4, 1, 11, 4, 27, -4, 4, -2, -3, -1, -14, 3, -11, -2, 5, -3, 23, -5, 17, 1, 3, -2, -1, -5, -5, -3, -38, 3, -9, 0, -13, -4, -15, 2, -5, -2, 14, -3, 3, -3, 5, -3, 12, 1, 16, -2, 5, -2, -2, -2, 9, -5, 2, -5, 1, -4, -3, -2, -6, -1, -8, 3, -6, 0, -23, -6, -12, 2, 11, -3, 14, 2, 4, -3, 0, -2, -5, -3, 4, 0, 5, 2, 4, 5, 8, 0, 9, -8, 5, -1, 1, -1, 0, -3, -8, -2, -12, 1, 0, -2, -18, -2, -16, 3, 4, 5, -5, 1, 2, -2, -8, -3, 2, -2, -3, -3, 7, -2, 33, -2, -3, -7, -3, -1, -18, 0, -16, -4, -18, 3, -10, 3, -8, 4, -11, -3, -16, 5, 14, -7, -25, -5, -24, 4, 14, -4, -4, -2, -16, 0, 4, -2, 39, 5, 7, 2, 18, 0, 42, -10, 1, -5, -1, -5, -5, -1, 0, -5, -35, 8, -6, 4, -6, 7, -40, -7, 5, -1, 32, 5, 3, -6, -1, -2, -10, -2, 2, -1, 11, 1, 41, -10, 3, -3, 8, 0, -10, -4, -1, -3, 2, -3, 2, 4, 11, 1, 2, -13, 3, -6, -9, -2, -9, 0, -1, 8, -5, -8, -13, 0, -12, 4, -6, 8, -6, 3, -27, 7, -24, 2, -1, -1, 1, -1, 25, -1, 3, -3, 1, -2, -2, -1, -19, -5, -34, 1, 8, -2, -1, -4, -20, -5, 49, 0, 2, -1, -2, -1, -19, -5, -2, -1, 5, -1, 7, 4, 30, 3, 38, -4, 27, 0, 2, -1, -2, -1, -15, -3, -1, 0, 1, -2, -16, -1, 2, -3, -11, 0, 2, -2, -2, -1, -18, -4, 2, -2, -9, -2, -3, -3, -16, -4, -55, -8, -12, 0, -7, -2, -10, 1, 2, -3, -8, -1, -8, 2, -19, 6, 3, -4, -3, -1, 4, -3, 0, -1, -20, -7, -7, -5, -1, -3, -11, -10, -6, -2, -5, -4, -11, -4, -13, 4, 4, -6, -15, -6, 0, 2, -3, 1, -2, -4, -6, 0, -2, 1, -5, -1, -2, -3, -7, -1, -5, 2, 4, 3, 0, 3, 10, 6, -17, 2, 8, -3, -4, -2, -4, -5, -7, 2, 6, -3, 0, -3, -9, -1, -30, -2, 11, -4, -1, -1, -12, -5, -8, 1, -9, 0, 0, -1, 3, -4, 6, 1, 9, -8, -10, -3, -2, -3, -16, 2, 11, -4, 9, 1, -1, -4, 2, -4, -4, -2, -1, -2, -5, -1, -2, -3, 1, -2, -6, -4, -9, 0, -7, 3, 2, -2, 9, -3, -5, -4, -21, -1, 16, -3, -3, -8, 3, -3, 1, -3, -10, -3, 6, 0, -1, -2, -6, -11, -1, -6, -7, -5, -17, 2, 14, -4, 2, -7, -4, -2, -13, 1, 6, -3, -5, -1, -4, 1, 1, 1, -7, 0, -1, 2, 4, 4, 1, 1, -8, -5, -16, 4, 1, 3, 8, 2, 4, 4, -13, -4, -13, 3, -2, 4, 5, 6, 1, 2, -3, -2, -17, -6, -19, 1, 1, -2, -2, -1, -7, 1, 0, 2, 9, 3, -13, 0, -1, 4, -9, 2, -3, 4, -5, 2, 2, 2, -4, 4, 11, 4, -5, 0, -10, -2, -1, 3, 2, 2, -15, 4, 1, 3, -1, 2, 10, 7, -12, -5, -21, 17, -2, 2, 2, 3, -2, 2, 26, 4, -5, 0, 1, 2, -22, -4, -3, 2, 9, 7, 8, 0, 0, 2, 3, 1, 7, 0, 7, -5, -2, 5, -8, 1, -9, 9, 5, -8, -10, -3, 1, 3, -2, -1, -10, -9, -3, -2, -4, 4, 0, 6, -3, 9, -4, 1, -2, 3, 19, 7, 10, 2, -12, -2, -13, -5, -4, 0, -4, 3, -9, 0, -1, 3, 3, 5, -6, 1, 27, 9, 16, 8, -36, -14, -11, -1, -1, 5, 5, 5, 7, 4, 13, 1, -26, 2, -4, 3, 2, 5, 26, 7, 38, -4, -11, 3, 5, 2, -1, 0, -16, -1, -12, 2, -13, -2, -8, -4, -7, 0, 3, 6, 9, 7, 31, -3, 9, 7, -6, 0, -4, -3, -11, -1, -12, 2, -12, 0, 7, 6, 9, 2, 20, -3, 9, 1, 7, 4, -9, -1, 3, 8, 16, 0, -5, 2, -11, -1, 4, 4, 2, 5, 9, 3, -3, 3, 4, 2, -16, 0, -8, -1, -15, 1, -15, 5, -20, 2, -11, 6, 8, 2, 27, -1, 25, -6, 17, -1, -12, 4, 1, 5, -10, 3, 15, 0, -8, 2, -32, 2, -2, 2, 4, 3, 22, 5, -17, -1, -10, -2, -6, 1, -1, 1, 7, 3, -4, 0, -1, 4, -6, 3, -2, 3, 3, 1, -6, -1, 3, -3, 6, -3, 0, -3, -6, -3, -4, -1, 2, -2, -1, -2, -17, -2, -11, 2, -5, 2, -1, 3, 7, 8, 9, 6, -15, -4, -1, 0, 0, 2, 7, 1, -6, 2, 14, 2, 3, 3, 0, 3, -6, 3, -5, -1, -7, 1, -1, 2, 7, 2, 1, 3, -3, 2, -6, -1, -2, 2, -5, 1, 3, 4, 2, 0, -8, 8, -5, 1, -15, -2, 11, 2, 1, 2, -1, 3, 9, 2, -46, 16, 6, 3, -5, 4, -54, 9, -42, 4, -11, -3, -9, 2, -21, -3, -11, 2, -11, -2, -11, 1, -1, -1, 8, -3, -4, -1, -29, 3, -24, 6, 28, 5, -31, 2, -5, 2, 4, 3, -18, -4, -11, 5, 11, 3, 32, 0, 8, 3, 9, 1, 24, -1, 11, -1, -1, 2, 4, 2, -1, 1, -10, 3, -18, -4, -18, 2, -15, -3, -24, 5, 9, 3, -23, -1, -18, 3, -13, 5, 4, 2, -2, 1, 5, 3, 16, 2, 53, 5, 2, 1, -3, 1, 13, 2, 52, 2, 10, 6, 10, 11, 12, 2, -5, 1, -27, -3, -21, 2, -7, 2, 4, 4, 50, 12, 16, 1, 13, -3, -4, 4, 5, 2, 31, -1, 6, 3, 1, 2, -2, 7, 15, 3, 23, 0, 54, -11, -53, 13, 94, 7, 18, -4, 1, -2, 1, -8, 10, 4, 2, 4, -3, 1, 0, 3, 2, 1, 42, -8, 27, 0, -17, 4, -11, 6, -1, 1, 19, 0, 24, -1, 82, -12, 4, 1, -2, 5, 2, 3, 6, 2, -2, 2, -24, 6, 73, -1, 11, 1, -68, 3, -28, -1, -7, 2, 7, 2, 15, -1, 48, 5, 34, -3, 19, 5, 28, -3, 16, -4, 4, 3, -12, 2, -4, 2, 21, 3, 18, -1, 4, 2, 55, 0, 17, 1, 61, -1, 4, -1717, 329, -2, 0, 1, 1, 1, -1, 5, 508, 748, -2, 0, 0, 2, 3, -1, -1, -1, 4, 3461, 20, 1, -1, -2, -2, 1, 3, 4, 3490, -16, -2, 4, 1, -1, 1, -3, 4, 3422, 143, 6, -1, -3, -1, -3, 2, 4, -2816, -357, 0, 2, 3, 1, -3, -3, 4, -3395, 1133, 6, -1, -4, -1, -2, 2, 5, 491, 743, -3, 0, 1, 1, 2, 0, 0, -1, 4, 2618, 750, -2, 0, 2, 1, 0, -1, 1074, -3600, -1687, 74, -1, 9, -2, 24, 1, 59, -2, 61, -3, 23, -3, 91, -1, 130, -6, -11, 4, -9, 2, 19, 0, -2, 1, -171, 9, 28, 2, -19, 3, 14, 3, -2, 1, -29, 4, -45, -1, -27, 7, -98, 11, -4, 2, 24, -2, 25, 1, 68, -8, 56, 1, 14, -2, 9, -3, 27, 2, 18, -3, 55, -1, 40, 4, 8, 2, -13, 2, 45, 3, 6, 3, 35, 5, 8, 3, -34, 10, 15, 5, -19, 4, -43, 4, 10, 3, 13, 0, 156, 5, 2, 1, -23, 3, -1, 2, -19, 2, -9, 3, 3, 3, 5, 1, 38, 2, -3, 2, 7, 2, -6, 2, -53, 6, -21, 4, 1, 1, -2, 2, -47, 1, -32, 6, -7, 2, 5, 2, 30, 3, 8, 3, -59, 1, -12, 3, -9, 2, -4, 3, 5, 6, 1, 7, 7, 1, 8, -3, 6, 0, 19, 3, 28, -1, 18, -2, 9, -3, 35, -1, 40, -7, 31, 7, -14, 3, 1, 4, 5, 0, 16, -4, 16, 1, 11, -4, 14, -1, 2, 1, -4, 4, 6, 1, -9, 3, 6, 2, -2, 4, -32, 6, -25, -1, -21, 3, 15, 2, 12, 3, 48, -6, 9, 0, -19, 6, 8, 4, 18, 0, 31, 7, 24, 1, 17, -4, 13, -1, -7, 4, 15, 2, 15, 5, 42, 2, 19, -1, 8, 6, 18, 3, 10, 0, 21, -3, 35, 2, 37, -3, 64, 4, 109, -1, 37, 2, 21, 5, 69, -2, 2, 1, 6, 9, 4, 2, 22, -4, 0, -1, -4, -2, -1, -2, 8, -2, -11, -4, -4, -7, 48, 4, 2, 1, -4, 4, 2, 1, -2, 5, 3, 1, 9, 0, 18, -3, 1, -4, -1, -3, -5, -3, -18, -6, 2, -1, 42, 0, 53, -3, 34, 5, 36, 0, 28, -1, 8, -4, 5, -1, 46, 2, 4, 2, -22, 5, -16, 2, 9, 4, -2, 3, -23, 0, -9, 10, -21, 2, -2, 2, 1, 3, 15, 0, 27, -2, 36, 3, -31, 5, -49, 1, -9, 10, 5, 2, 15, -1, 2, -2, -5, -2, 2, -1, 84, 0, 36, -6, 23, 2, 20, -2, 28, 3, 39, -3, 9, 1, 4, 3, -1, 2, 10, 3, 9, -1, 4, 4, 7, 0, 12, -2, 0, -1, -7, -5, 3, -3, 20, 1, 7, -3, 5, 0, 20, 3, 16, -6, 56, -7, 18, 2, 3, 2, -2, 7, 1, 1, 17, -3, -5, 6, 0, 2, 3, 1, 19, -3, 11, -4, 3, -4, 8, -1, 31, 2, 2, -2, -8, -5, 2, -1, 15, 1, 20, 3, 26, -1, 21, 5, 83, 7, 23, 5, 7, 5, 9, 10, -2, 4, -10, 7, -1, 10, -4, 7, -4, 6, -10, 8, -1, 7, -5, 4, 11, 2, 16, -1, 8, 5, -1, 2, -8, 4, 2, 2, 3, 0, 2, 6, 5, 4, -7, 5, 5, 6, 4, 3, -8, 1, -9, -1, -1, 2, 2, 7, 9, 3, 2, -1, 1, -5, 6, 1, 2, -2, 0, 12, 4, 2, 11, -1, 1, 5, -1, 2, 3, 3, 9, 1, -2, 2, 5, 1, 8, -1, 2, 1, -3, 2, 0, 2, 4, -1, 1, 2, -1, 1, 13, 2, 0, 1, -5, 2, 0, 2, 0, 2, 6, 3, 14, -2, -1, 4, 11, 2, -1, 2, 2, 2, 5, -2, 12, 3, 11, 6, 5, 5, 27, 5, 13, 5, 29, 6, 6, 0, 3, -5, 3, -1, -1, -2, -5, 0, 0, 3, -4, 0, -19, -5, -12, -9, -4, -1, 5, -1, -2, -1, 2, -3, -13, 3, -3, -2, 1, -2, -2, -1, -2, 3, -4, 0, -8, -2, -14, -9, -13, 0, -1, -1, 3, -3, -1, -1, -6, 1, -3, -1, -1, -2, 2, -2, 6, -2, -5, -1, -6, -5, 0, -1, 6, -4, 3, 0, 19, 4, 6, -1, 1, -1, -4, -2, -5, 0, 2, -2, -3, -3, -2, 3, -6, 1, -4, -2, -2, -4, -3, 3, -4, 2, -12, -1, -1, -1, 3, -3, -1, -2, 2, -1, 0, -2, -2, 0, -12, 9, -10, -1, 2, -2, -9, -5, 6, -2, 1, -2, -6, -2, -13, 3, -4, -4, 2, -2, -5, -2, 5, -2, -14, -2, 2, -5, -4, -5, 3, -2, -4, -3, 9, 0, 6, 2, 1, -2, -12, -4, 9, -1, -5, -4, 2, 0, 21, -3, -1, 3, 5, 2, 19, 1, -15, -3, -1, -2, 8, -2, -3, -3, 1, -2, 17, -9, 3, -2, 1, -5, 4, -4, 5, -1, 0, -2, -1, -2, -4, 1, -4, -2, 8, -3, 10, 0, 0, -1, -4, -3, -6, -1, -1, -1, 2, -2, 13, 1, 7, -8, -1, -1, -19, -7, 8, -1, 7, 3, 4, -2, 1, -2, -2, -1, -18, -2, -6, -2, 19, -2, 12, 1, 1, -6, -2, -2, -11, 0, 0, -3, 7, -2, 8, 1, 0, -4, 3, -3, 8, 1, 1, -2, -3, -5, -9, 2, -7, -2, -22, 3, 4, -2, 3, -5, 11, -1, 6, -3, -2, -3, -4, -2, -9, 1, -6, -3, 11, 0, 5, -1, -16, -4, 10, -1, 11, 2, 2, -1, -6, -4, -13, 0, -12, 1, 8, -7, -2, -1, -8, -2, -4, 1, -3, 3, -10, 1, 2, -3, -2, -1, -3, 0, -11, -2, 11, -1, 4, -1, -2, -1, -21, -3, 20, -1, 1, -1, -2, -1, -60, -11, -59, -7, -18, -6, -32, -2, -69, 3, -39, -1, -2, -1, 3, -3, 18, -8, 10, -3, 7, -1, 51, -3, 0, -2, -13, -5, -11, -3, -15, -2, -116, 9, -20, -2, 83, -12, -2, -4, -6, -2, -49, -1, -46, 8, -24, 8, 2, -3, 9, -5, -9, 0, -1, -1, 3, -3, 7, -3, 32, -7, 15, -8, 7, 0, 1, 4, 7, 1, 73, -2, 6, -1, 3, -5, -10, -5, -23, -2, -39, 0, 29, -3, 36, 1, 14, -6, 4, -4, 8, -5, 23, 1, 18, -2, 47, 5, 9, -4, 10, -2, 23, 0, 5, -1, 4, -3, 52, -6, 64, -3, 4, -1, -8, -1, -43, 1, -18, -2, 28, -1, 1, -1, -40, -2, 6, -1, 1, -1, -2, -3, 4, -2, 16, -1, 87, 3, -44, -7, 17, -9, 12, 1, 2, -1, 0, -2, -8, -5, 3, -1, 39, -1, 74, 19, 10, 1, 26, 5, 67, 4, 46, 2, 20, -2, 22, 1, 4, -4, -8, -4, -1, -2, 6, -1, 23, 1, 28, 4, 50, 21, 48, 6, 31, -3, 25, 3, 12, 5, 81, 4, 6, 3, 29, 2, 106, 3, 14, 2, 3, 2, -18, 2, -113, 3, -5, 2, 0, 4, -2, 3, -7, 1, -47, -3, -24, 3, -41, 7, 0, 3, 1, 3, 14, 8, 8, 4, 11, 2, 9, 6, 30, 6, 11, 0, 62, 16, 94, 12, 36, 2, 20, -1, 19, 4, 20, -1, 24, 2, -9, 4, 5, 4, 6, 2, 15, 11, 20, 2, 16, -2, 22, 9, -1, 2, -32, -1, -2, 1, 7, 2, -11, 2, 1, 4, 17, 7, 12, 1, 17, -1, 3, 2, -6, 5, 22, -1, 9, 3, 25, 5, 11, 10, -1, 3, -7, -1, -16, 4, -4, 4, 8, 2, 22, -5, 7, 5, 9, 3, -6, 3, 2, 1, 20, -4, 12, -10, 15, 0, 4, 2, 2, 7, 0, 2, -6, 3, 3, 2, 7, 1, 11, -1, 18, 3, 5, -1, 2, -2, -10, -6, 0, -4, 48, -1, 22, 2, 12, -3, 13, 1, 6, 3, 3, -2, 3, -6, 4, -1, 22, 9, 27, 5, 64, 7, 46, 3, 6, 3, 16, -2, 13, 5, 36, -10, 15, -1, 25, 11, -7, 2, 1, 1, 8, 0, 5, -4, 10, -2, 40, 1, 5, 2, 7, 1, 4, -1, 2, -4, 28, -3, 3, 1, 4, 4, 11, 2, 4, -2, -3, -7, 4, -5, 3, 0, 33, 1, 6, 7, 7, 5, 13, -5, 1, -1, -3, -2, 1, -1, 14, -2, 8, 2, 8, 6, 4, 0, 8, -3, 0, -3, 7, -4, 24, -3, 11, 1, 48, 8, 22, 6, 28, 1, 24, 5, 4, 2, 4, 6, -2, 4, -7, 7, 2, 4, 9, 3, 7, 1, 15, -1, 0, -2, -9, -4, 1, -2, 16, 0, 15, -12, 25, 1, 10, -3, 14, 1, 22, -8, -1, 3, 17, 11, 3, 10, 7, 3, 12, 2, 11, 4, 21, 3, 11, 5, 28, 3, 17, 4, 24, 3, 1, 1, -3, 3, 5, 3, 16, -2, 1, -1, -6, -3, 8, -4, 14, 1, 2, -2, 2, -4, 3, 1, 2, 3, 0, 6, 11, 5, -10, 1, -5, 3, 8, 2, 8, 0, 15, -5, 11, 0, 1, 1, -2, 7, -4, 1, -1, 3, 2, 3, 31, 9, 35, 3, 33, -2, 21, -8, 13, -2, 4, -3, -4, -2, -17, 1, 6, -3, 1, -1, -2, -2, -12, -5, 7, -1, 12, 4, 18, 1, 22, -5, 10, -5, 25, 2, 16, -3, 28, -2, 20, 3, 93, -8, 24, 3, 2, -2, -1, -4, 8, -8, -9, -6, 2, -4, -2, -1, 2, -5, -15, -2, 0, -2, 6, -4, -2, -4, -7, -1, -11, 1, -19, -8, 14, -3, 21, 2, 3, -1, 2, -2, -1, -5, -7, -7, -16, -7, -12, -12, -11, -19, -8, -4, 1, -1, 15, -2, 13, 4, 0, 7, 9, 5, 23, 2, 8, 5, 12, 4, 1, 2, 14, 5, 3, 9, 6, 7, 13, 4, 7, 4, 1, 6, 10, 5, 13, 2, 12, -3, 22, 1, 3, 2, 2, 4, 4, 1, 5, 0, 29, 9, 14, 8, 1, 5, 10, 4, 59, 10, 26, 2, 4, 3, 20, 7, 24, -1, 46, 7, 34, 0, 47, 6, 11, -2, 15, 0, 15, -2, 15, 4, 14, -3, 31, 3, 12, -2, 11, 3, 9, -2, 3, -2, 10, 0, 31, 6, 9, 5, 1, 3, 25, 2, 90, -12, 13, -4, 7, 0, 5, -2, 21, -3, 23, 8, 0, 4, 6, 4, 44, 6, 12, -3, 13, -8, 19, -4, 7, -4, -8, -6, -25, -3, -2, -3, 3, -2, 53, 8, 9, -1, 20, 0, 11, -1, 30, 4, 4, -1, -30, -6, 5, -1, 47, 5, 14, 5, 35, 5, 17, -2, 6, 1, 6, 5, 9, 1, 16, -3, 4, -5, 14, -6, 29, -1, 5, 1, 10, 12, 7, 3, 17, 2, 18, -1, 21, 1, 11, 2, 15, -4, 2, -4, 13, 3, 8, 4, 17, -3, 7, -3, 7, 2, 9, 0, 18, -4, 20, 0, 13, -3, 28, -3, 13, 1, 15, -4, 21, 2, 2, -1, 1, -3, 9, 2, 4, -1, 1, -2, -13, -13, 1, -1, 4, -1, 19, 5, 17, 1, 17, -7, 1, -3, -2, -3, 6, -2, 27, -2, 38, 0, 12, 2, 2, -1, 2, -7, 3, -1, 5, 2, 20, -1, 11, -2, 5, 1, 7, 1, 2, 8, 2, 1, 32, -14, 20, -4, 11, 0, 9, -2, 9, 2, 37, -6, 6, -5, 2, -4, 9, -3, 8, -4, 7, -11, 5, -1, 5, 0, 6, -3, 2, 2, -5, 6, -1, 4, 4, 2, 9, 1, 14, -6, 13, -1, 8, 3, 45, -3, 18, -3, 12, -8, 40, -9, 3, 4, 3, 1, 8, -9, -3, -2, -10, 0, -3, -3, -2, -6, 6, 1, 1, -3, -2, -1, -3, -1, -32, 4, 7, -3, 21, -4, 0, -1, -6, -5, -10, -3, -13, 3, -4, -2, -21, 0, -5, 3, -9, 1, 8, -5, 17, -4, -14, -3, -23, -1, 5, -3, -7, -2, -8, -1, -4, 10, -7, 0, -1, -3, 5, -8, -4, -2, 12, -9, 0, -1, -33, 0, -7, 3, -3, -1, -2, -3, -11, -4, -1, -7, -3, -2, -14, 1, -16, -3, 26, -2, 1, -3, 11, -5, -3, -4, -4, -2, 6, -2, 1, -4, -3, -2, 2, -4, -5, -2, -1, -2, 13, -2, 10, -7, 0, -4, 3, -2, 6, -1, 0, -2, 7, -1, 2, -1, -1, -2, -9, -3, 13, -2, 8, 1, 7, 4, 2, 0, 3, -5, 17, -4, 11, 0, 2, -2, -2, -2, -10, 0, -9, 3, -29, -1, -40, -6, -20, 7, -3, 0, 0, -3, 9, -7, -15, 1, -7, -1, -7, -3, 3, -3, 0, -2, -13, -3, 7, -2, -10, -2, 1, -1, 10, -1, 3, -1, 0, -1, -36, -6, -4, -1, 0, -1, 42, -1, -3, -3, 7, -3, -12, -1, 1, -1, 8, -1, 0, -6, -4, -1, -1, -2, 31, -6, 32, -9, 2, -2, -51, -4, 3, -2, 34, -1, 35, 4, 47, -9, 3, -2, 0, -1, 1, -1, 6, -1, 10, 1, 10, -1, -7, -4, -12, 0, 9, -2, 35, -1, 10, -2, 14, 1, 17, -4, 62, -4, 12, -2, 80, -6, -7192, -2, 4, -3195, -425, -2, 0, 2, 1, 0, -1, 4, -1576, -673, -4, 0, 2, 1, 2, -1, 4, -287, -159, -1, 1, 2, -1, -1, 0];

  // js/earth.js
  var RAD = Math.PI / 180;
  function sunPosition(date) {
    const year = date.getUTCFullYear();
    const doy = Math.floor((date - Date.UTC(year, 0, 1)) / 864e5) + 1;
    const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const g = 2 * Math.PI / 365 * (doy - 1 + (hours - 12) / 24);
    const eqt = 229.18 * (75e-6 + 1868e-6 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 6918e-6 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 6758e-6 * Math.cos(2 * g) + 907e-6 * Math.sin(2 * g) - 2697e-6 * Math.cos(3 * g) + 148e-5 * Math.sin(3 * g);
    let lon = -15 * (hours - 12 + eqt / 60);
    lon = (lon + 540) % 360 - 180;
    return { lat: dec / RAD, lon };
  }
  function shortestDelta(from, to) {
    let d2 = ((to - from) % 360 + 360) % 360;
    if (d2 > 180) d2 -= 360;
    return d2;
  }
  function swipeKind(dx, dy, min = 60) {
    const ax = Math.abs(dx), ay = Math.abs(dy);
    if (ax >= min && ax > ay * 1.4) return dx > 0 ? "right" : "left";
    if (ay >= min && ay > ax * 1.4) return dy > 0 ? "down" : "up";
    return null;
  }
  function nextNightView(view, kind, { globe: globe2 = true } = {}) {
    let next = globe2 ? view : "clock";
    if (kind === "right" && next === "globe") next = "clock";
    else if (kind === "left" && next === "clock" && globe2) next = "globe";
    return { view: next, unlock: kind === "up" || kind === "down" };
  }
  function homeView(place) {
    return { lat: Math.max(-60, Math.min(60, place.lat - 10)), lon: place.lon };
  }
  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var norm3 = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  var unit3 = (latDeg, lonDeg) => {
    const la = latDeg * RAD, lo = lonDeg * RAD;
    return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  };
  function turn(v, k, angle) {
    const c = Math.cos(angle), s = Math.sin(angle), kv = cross3(k, v), d2 = dot3(k, v) * (1 - c);
    return [v[0] * c + kv[0] * s + k[0] * d2, v[1] * c + kv[1] * s + k[1] * d2, v[2] * c + kv[2] * s + k[2] * d2];
  }
  function tidyBasis({ E, C: C2 }) {
    const c = norm3(C2);
    const e = norm3([E[0] - c[0] * dot3(c, E), E[1] - c[1] * dot3(c, E), E[2] - c[2] * dot3(c, E)]);
    return { E: e, N: cross3(c, e), C: c };
  }
  function basisAt(latDeg, lonDeg) {
    const C2 = unit3(latDeg, lonDeg);
    const E = [-Math.sin(lonDeg * RAD), Math.cos(lonDeg * RAD), 0];
    return { E, N: cross3(C2, E), C: C2 };
  }
  function dragBasis(b, dx, dy, R) {
    const len = Math.hypot(dx, dy);
    if (!len || !R) return b;
    const angle = len / R;
    const K = norm3([dy / len * b.E[0] + dx / len * b.N[0], dy / len * b.E[1] + dx / len * b.N[1], dy / len * b.E[2] + dx / len * b.N[2]]);
    return tidyBasis({ E: turn(b.E, K, -angle), N: turn(b.N, K, -angle), C: turn(b.C, K, -angle) });
  }
  function basisCentre(b) {
    return { lat: Math.asin(Math.max(-1, Math.min(1, b.C[2]))) / RAD, lon: Math.atan2(b.C[1], b.C[0]) / RAD };
  }
  function basisToQuat({ E, N, C: C2 }) {
    const m00 = E[0], m10 = E[1], m20 = E[2], m01 = N[0], m11 = N[1], m21 = N[2], m02 = C2[0], m12 = C2[1], m22 = C2[2];
    const tr = m00 + m11 + m22;
    let q2;
    if (tr > 0) {
      const s = Math.sqrt(tr + 1) * 2;
      q2 = [0.25 * s, (m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s];
    } else if (m00 > m11 && m00 > m22) {
      const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
      q2 = [(m21 - m12) / s, 0.25 * s, (m01 + m10) / s, (m02 + m20) / s];
    } else if (m11 > m22) {
      const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
      q2 = [(m02 - m20) / s, (m01 + m10) / s, 0.25 * s, (m12 + m21) / s];
    } else {
      const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
      q2 = [(m10 - m01) / s, (m02 + m20) / s, (m12 + m21) / s, 0.25 * s];
    }
    const l = Math.hypot(...q2);
    return q2.map((x) => x / l);
  }
  function quatToBasis([w, x, y, z]) {
    return {
      E: [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)],
      N: [2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x)],
      C: [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)]
    };
  }
  function slerp(a, b, t) {
    let d2 = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
    const bb = d2 < 0 ? b.map((v) => -v) : b;
    d2 = Math.abs(d2);
    if (d2 > 0.9995) {
      const q2 = a.map((v, i) => v + (bb[i] - v) * t);
      const l = Math.hypot(...q2);
      return q2.map((v) => v / l);
    }
    const th = Math.acos(d2), s = Math.sin(th);
    return a.map((v, i) => (Math.sin((1 - t) * th) * v + Math.sin(t * th) * bb[i]) / s);
  }
  function basisAngle(a, b) {
    const qa = basisToQuat(a), qb = basisToQuat(b);
    const d2 = Math.min(1, Math.abs(qa[0] * qb[0] + qa[1] * qb[1] + qa[2] * qb[2] + qa[3] * qb[3]));
    return 2 * Math.acos(d2) / RAD;
  }
  function flingVelocity(samples, now2, window2 = 90, max = 3.2) {
    const last = samples[samples.length - 1];
    if (!last || samples.length < 2 || now2 - last.t > 120) return { vx: 0, vy: 0 };
    let recent = samples.filter((s) => now2 - s.t <= window2);
    if (recent.length < 2) recent = samples.slice(-2);
    if (recent[recent.length - 1].t - recent[0].t > 250) return { vx: 0, vy: 0 };
    const span = Math.max(8, recent[recent.length - 1].t - recent[0].t);
    let vx = recent.slice(1).reduce((a, s) => a + s.dx, 0) / span;
    let vy = recent.slice(1).reduce((a, s) => a + s.dy, 0) / span;
    const sp = Math.hypot(vx, vy);
    if (sp > max) {
      vx *= max / sp;
      vy *= max / sp;
    }
    return { vx, vy };
  }
  function twistBasis(b, angle) {
    if (!angle) return b;
    return tidyBasis({ E: turn(b.E, b.C, angle), N: turn(b.N, b.C, angle), C: b.C });
  }
  function basisRoll(b) {
    const z = [0, 0, 1], k = dot3(b.C, z);
    const n = [z[0] - b.C[0] * k, z[1] - b.C[1] * k, z[2] - b.C[2] * k];
    if (Math.hypot(...n) < 1e-9) return 0;
    return Math.atan2(dot3(n, b.E), dot3(n, b.N)) / RAD;
  }
  function angleStep(from, to) {
    let d2 = to - from;
    while (d2 > Math.PI) d2 -= 2 * Math.PI;
    while (d2 < -Math.PI) d2 += 2 * Math.PI;
    return d2;
  }

  // js/globe.js
  var RAD2 = Math.PI / 180;
  var HALO = 1.22;
  var BACK_AFTER = 7e3;
  var SPIN_TAU = 1100;
  var SPIN_MIN = 0.15;
  var SPIN_STOP = 0.012;
  var TWIST_MIN = 6e-4;
  var TWIST_MAX = 0.012;
  var TWIST_STOP = 5e-5;
  var VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  var FRAG = `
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
    const la = latDeg * RAD2, lo = lonDeg * RAD2;
    return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
  }
  var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var norm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  var sub = (a, b, k = 1) => [a[0] - b[0] * k, a[1] - b[1] * k, a[2] - b[2] * k];
  function polylines(list) {
    return list.map((pts) => {
      const xyz = new Float32Array(pts.length * 3);
      let m = [0, 0, 0];
      pts.forEach(([lon, lat], i) => {
        const u = unit(lat, lon);
        xyz.set(u, i * 3);
        m = [m[0] + u[0], m[1] + u[1], m[2] + u[2]];
      });
      m = norm(m);
      let minDot = 1;
      for (let i = 0; i < xyz.length; i += 3) minDot = Math.min(minDot, m[0] * xyz[i] + m[1] * xyz[i + 1] + m[2] * xyz[i + 2]);
      return { xyz, m, limit: minDot > 0 ? -Math.sqrt(1 - minDot * minDot) : -2 };
    });
  }
  var WORLD = null;
  function world() {
    if (WORLD) return WORLD;
    const coast = [];
    for (let i = 0; i < COAST.length; ) {
      const n = COAST[i++];
      let x = 0, y = 0;
      const ring = [];
      for (let k = 0; k < n; k++) {
        x += COAST[i++];
        y += COAST[i++];
        ring.push([x / COAST_Q, y / COAST_Q]);
      }
      coast.push(ring);
    }
    const grid = [];
    for (let lon = -180; lon < 180; lon += 30) {
      const m = [];
      for (let lat = -90; lat <= 90; lat += 2) m.push([lon, lat]);
      grid.push(m);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const pl = [];
      for (let lon = -180; lon <= 180; lon += 2) pl.push([lon, lat]);
      grid.push(pl);
    }
    WORLD = { coast: polylines(coast), grid: polylines(grid) };
    return WORLD;
  }
  function linesRenderer(canvas) {
    const g = canvas.getContext("2d");
    if (!g) return null;
    const LOOK = {
      dayFill: "rgba(255,255,255,0.05)",
      rim: "rgba(255,255,255,0.32)",
      home: "#e8e6e2",
      grid: ["rgba(255,255,255,0.16)", "rgba(255,255,255,0.08)", 0.7],
      coast: ["rgba(255,255,255,0.78)", "rgba(255,255,255,0.28)", 1.15, 0.9]
    };
    function split(lines, { E, N, C: C2 }, S2, cx, cy, R) {
      const day2 = new Path2D(), night = new Path2D();
      for (const { xyz, m, limit } of lines) {
        if (dot(m, C2) < limit) continue;
        let px2 = 0, py = 0, pz = 0, ps = 0, cur = null;
        for (let i = 0; i < xyz.length; i += 3) {
          const a = xyz[i], b = xyz[i + 1], c = xyz[i + 2];
          const x = cx + R * (a * E[0] + b * E[1] + c * E[2]);
          const y = cy - R * (a * N[0] + b * N[1] + c * N[2]);
          const z = a * C2[0] + b * C2[1] + c * C2[2];
          const s = a * S2[0] + b * S2[1] + c * S2[2];
          if (i && (z > 0 || pz > 0)) {
            let x0 = px2, y0 = py, x1 = x, y1 = y;
            if (pz <= 0) {
              const k = pz / (pz - z);
              x0 = px2 + (x - px2) * k;
              y0 = py + (y - py) * k;
              cur = null;
            }
            if (z <= 0) {
              const k = pz / (pz - z);
              x1 = px2 + (x - px2) * k;
              y1 = py + (y - py) * k;
            }
            const target = s + ps > 0 ? day2 : night;
            if (target !== cur) {
              target.moveTo(x0, y0);
              cur = target;
            }
            target.lineTo(x1, y1);
            if (z <= 0) cur = null;
          } else cur = null;
          px2 = x;
          py = y;
          pz = z;
          ps = s;
        }
      }
      return { day: day2, night };
    }
    function dayShape({ E, N, C: C2 }, S2, cx, cy, R) {
      const sc = dot(S2, C2);
      const path = new Path2D();
      if (sc > 0.9999) {
        path.arc(cx, cy, R, 0, 2 * Math.PI);
        return path;
      }
      if (sc < -0.9999) return path;
      const K = norm(cross(C2, S2));
      const M = norm(sub(C2, S2, sc));
      const L = norm(sub(S2, C2, sc));
      const P2 = (v) => [cx + R * dot(v, E), cy - R * dot(v, N)];
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const a = Math.PI * i / steps;
        const v = [K[0] * Math.cos(a) + M[0] * Math.sin(a), K[1] * Math.cos(a) + M[1] * Math.sin(a), K[2] * Math.cos(a) + M[2] * Math.sin(a)];
        const [x, y] = P2(v);
        if (i) path.lineTo(x, y);
        else path.moveTo(x, y);
      }
      for (let i = 1; i <= steps; i++) {
        const a = Math.PI * i / steps;
        const v = [-K[0] * Math.cos(a) + L[0] * Math.sin(a), -K[1] * Math.cos(a) + L[1] * Math.sin(a), -K[2] * Math.cos(a) + L[2] * Math.sin(a)];
        const [x, y] = P2(v);
        path.lineTo(x, y);
      }
      path.closePath();
      return path;
    }
    return {
      ready: () => true,
      draw({ px: px2, R, ratio, basis, sun: sun2, home }) {
        const { coast, grid } = world();
        const cx = px2 / 2, cy = px2 / 2;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, px2, px2);
        g.lineJoin = "round";
        g.lineCap = "round";
        const disc2 = new Path2D();
        disc2.arc(cx, cy, R, 0, 2 * Math.PI);
        g.fillStyle = "#000";
        g.fill(disc2);
        g.save();
        g.clip(disc2);
        g.fillStyle = LOOK.dayFill;
        g.fill(dayShape(basis, sun2, cx, cy, R));
        const gl = split(grid, basis, sun2, cx, cy, R);
        g.lineWidth = LOOK.grid[2] * ratio;
        g.strokeStyle = LOOK.grid[1];
        g.stroke(gl.night);
        g.strokeStyle = LOOK.grid[0];
        g.stroke(gl.day);
        const cl = split(coast, basis, sun2, cx, cy, R);
        g.lineWidth = LOOK.coast[3] * ratio;
        g.strokeStyle = LOOK.coast[1];
        g.stroke(cl.night);
        g.lineWidth = LOOK.coast[2] * ratio;
        g.strokeStyle = LOOK.coast[0];
        g.stroke(cl.day);
        g.restore();
        g.lineWidth = ratio;
        g.strokeStyle = LOOK.rim;
        g.stroke(disc2);
        if (dot(home, basis.C) > 0.05) {
          const hx = cx + R * dot(home, basis.E), hy = cy - R * dot(home, basis.N);
          g.beginPath();
          g.arc(hx, hy, 9 * ratio, 0, 2 * Math.PI);
          g.lineWidth = ratio;
          g.strokeStyle = "rgba(232,230,226,0.55)";
          g.stroke();
          g.beginPath();
          g.arc(hx, hy, 3 * ratio, 0, 2 * Math.PI);
          g.fillStyle = LOOK.home;
          g.fill();
        }
      }
    };
  }
  function satelliteRenderer(canvas, { dayUrl, nightUrl, brightness, onLoad }) {
    let gl = null;
    try {
      gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    } catch {
    }
    if (!gl) return null;
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch (e) {
      console.error("Globe shader", e);
      return null;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    for (const n of ["uDay", "uNight", "uSun", "uC", "uE", "uN", "uRes", "uMark", "uR", "uDpr", "uMarkOn", "uBright"]) U[n] = gl.getUniformLocation(prog, n);
    gl.uniform1i(U.uDay, 0);
    gl.uniform1i(U.uNight, 1);
    gl.clearColor(0, 0, 0, 0);
    canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
    let loaded = 0;
    const texture = (unitIndex, url) => {
      const tx2 = gl.createTexture();
      const img = new Image();
      img.onload = () => {
        gl.activeTexture(gl.TEXTURE0 + unitIndex);
        gl.bindTexture(gl.TEXTURE_2D, tx2);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        loaded += 1;
        onLoad();
      };
      img.onerror = () => console.error("Globe texture failed", url);
      img.src = url;
    };
    texture(0, dayUrl);
    texture(1, nightUrl);
    return {
      ready: () => loaded >= 2,
      draw({ px: px2, R, ratio, basis: { E, N, C: C2 }, sun: sun2, home }) {
        gl.viewport(0, 0, px2, px2);
        gl.uniform3fv(U.uSun, sun2);
        gl.uniform3fv(U.uC, C2);
        gl.uniform3fv(U.uE, E);
        gl.uniform3fv(U.uN, N);
        gl.uniform2f(U.uRes, px2, px2);
        gl.uniform1f(U.uR, R);
        gl.uniform1f(U.uDpr, ratio);
        gl.uniform2f(U.uMark, px2 / 2 + R * dot(home, E), px2 / 2 + R * dot(home, N));
        gl.uniform1f(U.uMarkOn, dot(home, C2) > 0.05 ? 1 : 0);
        gl.uniform1f(U.uBright, brightness);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }
  function createGlobe(canvas, { dayUrl, nightUrl, brightness = 0.85, style = "lines" } = {}) {
    const api = {
      ok: false,
      setStyle() {
      },
      setPlace() {
      },
      setActive() {
      },
      hit: () => false,
      grab() {
      },
      dragBy() {
      },
      release() {
      },
      tilt: () => 0,
      away: () => 0,
      roll: () => 0,
      spinning: () => false,
      twistBy() {
      },
      offset: () => 0,
      ready: () => false,
      redraw() {
      },
      style: () => null
    };
    let renderer = null, look = null;
    const makeRenderer = (want) => {
      const r2 = want === "satellite" ? satelliteRenderer(canvas, { dayUrl, nightUrl, brightness, onLoad: () => request() }) : null;
      if (r2) {
        look = "satellite";
        return r2;
      }
      if (want === "satellite") swapCanvas();
      look = "lines";
      return linesRenderer(canvas);
    };
    function swapCanvas() {
      const fresh = canvas.cloneNode(false);
      fresh.classList.remove("ready");
      canvas.replaceWith(fresh);
      canvas = fresh;
    }
    renderer = makeRenderer(style);
    if (!renderer) return api;
    let place = { lat: 39.47, lon: -0.376 };
    let view = null;
    let samples = [];
    let twists = [];
    let spin = 0, quality = 1, settleTimer = 0, frames = [], lastFling = null;
    let active = false, drawn = false, queued = false, tick = 0, backTimer = 0, anim = 0;
    const homeBasis = () => {
      const h = homeView(place);
      return basisAt(h.lat, h.lon);
    };
    const radius = () => canvas.clientWidth / 2 / HALO || 1;
    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);
    function draw() {
      if (!active || !renderer.ready()) return;
      const css = canvas.clientWidth;
      if (!css) return;
      const ratio = dpr() * quality;
      const px2 = Math.round(css * ratio);
      if (canvas.width !== px2) {
        canvas.width = px2;
        canvas.height = px2;
      }
      const s = sunPosition(/* @__PURE__ */ new Date());
      renderer.draw({ px: px2, R: px2 / 2 / HALO, ratio, basis: view != null ? view : homeBasis(), sun: unit(s.lat, s.lon), home: unit(place.lat, place.lon) });
      if (!drawn) {
        drawn = true;
        canvas.classList.add("ready");
      }
    }
    function request() {
      if (queued) return;
      queued = true;
      requestAnimationFrame((t) => {
        queued = false;
        moving(t);
        draw();
      });
    }
    function moving(t) {
      clearTimeout(settleTimer);
      if (frames.length && t - frames[frames.length - 1] > 100) frames = [];
      frames.push(t);
      if (frames.length > 10) frames.shift();
      if (quality === 1 && frames.length === 10 && (frames[9] - frames[0]) / 9 > 24) quality = 0.7;
      settleTimer = setTimeout(() => {
        frames = [];
        if (quality !== 1) {
          quality = 1;
          draw();
        }
      }, 350);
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
    function startSpin(vx, vy, w = 0) {
      let last = performance.now();
      const step = (t) => {
        const dt = Math.min(40, Math.max(0, t - last));
        last = t;
        view = twistBasis(dragBasis(view != null ? view : homeBasis(), vx * dt, vy * dt, radius()), w * dt);
        const k = Math.exp(-dt / SPIN_TAU);
        vx *= k;
        vy *= k;
        w *= k;
        moving(t);
        draw();
        if (Math.hypot(vx, vy) < SPIN_STOP && Math.abs(w) < TWIST_STOP) {
          spin = 0;
          goHomeLater();
          return;
        }
        spin = requestAnimationFrame(step);
      };
      spin = requestAnimationFrame(step);
    }
    function goHome() {
      if (!view) return;
      const target = homeBasis();
      const angle = basisAngle(view, target);
      if (angle < 0.05) {
        view = null;
        request();
        return;
      }
      const from = basisToQuat(view), to = basisToQuat(target);
      const duration2 = Math.min(2600, 900 + angle * 9);
      const start2 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - start2) / duration2);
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
        if (want === look || want !== "satellite" && look === "lines") return;
        swapCanvas();
        drawn = false;
        renderer = makeRenderer(want);
        request();
      },
      style: () => look,
      setPlace(p) {
        place = { lat: p.lat, lon: p.lon };
        view = null;
        request();
      },
      setActive(on) {
        active = on;
        clearInterval(tick);
        if (!on) {
          stopSpin();
          stopReturn();
          view = null;
        }
        if (on) {
          request();
          tick = setInterval(request, 6e4);
        }
      },
      hit(x, y) {
        const r2 = canvas.getBoundingClientRect();
        const R = r2.width / 2 / HALO;
        return Math.hypot(x - (r2.left + r2.width / 2), y - (r2.top + r2.height / 2)) <= R * 1.05;
      },
      /** Finger down on the globe: a spinning globe stops under it. */
      grab() {
        stopReturn();
        stopSpin();
        samples = [];
        twists = [];
      },
      /** The finger moved dx, dy CSS pixels: the spot under it follows. */
      dragBy(dx, dy = 0, at = performance.now()) {
        view = dragBasis(view != null ? view : homeBasis(), dx, dy, radius());
        samples.push({ t: at, dx, dy });
        if (samples.length > 16) samples.shift();
        request();
      },
      /** Two fingers turned by `angle` radians, clockwise on screen. */
      twistBy(angle, at = performance.now()) {
        view = twistBasis(view != null ? view : homeBasis(), angle);
        twists.push({ t: at, dx: angle, dy: 0 });
        if (twists.length > 16) twists.shift();
        request();
      },
      /** Fingers up: a flick or a twist keeps it turning; otherwise it stays, and goes home a while later. */
      release(at = performance.now()) {
        let { vx, vy } = flingVelocity(samples, at);
        let w = flingVelocity(twists, at, 90, TWIST_MAX).vx;
        lastFling = { vx, vy, w, n: samples.length, age: samples.length ? at - samples[samples.length - 1].t : null };
        samples = [];
        twists = [];
        if (Math.hypot(vx, vy) < SPIN_MIN) {
          vx = 0;
          vy = 0;
        }
        if (Math.abs(w) < TWIST_MIN) w = 0;
        if (vx || vy || w) startSpin(vx, vy, w);
        else goHomeLater();
      },
      /** Degrees east (+) or west (-) of home the centre of the view is; tilt: degrees north or south. */
      offset: () => view ? shortestDelta(homeView(place).lon, basisCentre(view).lon) : 0,
      tilt: () => view ? basisCentre(view).lat - homeView(place).lat : 0,
      away: () => view ? basisAngle(view, homeBasis()) : 0,
      roll: () => view ? basisRoll(view) : 0,
      spinning: () => spin !== 0,
      fling: () => lastFling,
      ready: () => drawn,
      redraw: request
    });
  }

  // js/extras.js
  var clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  var sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var pad2 = (n) => String(n).padStart(2, "0");
  var SUNSET_VERDICTS = ["Gris, poco que ver", "Limpio, sin mucho color", "Algo de color", "Pinta bonito", "Pinta espectacular"];
  function sunsetScore({ low = 0, mid: mid2 = 0, high = 0, prob = 0 }) {
    low != null ? low : low = 0;
    mid2 != null ? mid2 : mid2 = 0;
    high != null ? high : high = 0;
    prob != null ? prob : prob = 0;
    const canvas = Math.max(high, mid2 * 0.8);
    let score = 1;
    if (canvas >= 25 && canvas <= 75) score += 2;
    else if (canvas >= 10 && canvas <= 90) score += 1;
    if (low < 15 && canvas >= 20 && canvas <= 85) score += 1;
    if (low > 60) score -= 2;
    else if (low >= 30) score -= 1;
    if (prob > 50) score -= 1;
    score = clamp(score, 0, 4);
    let reason;
    if (low > 60) reason = "Nubes bajas tapando el horizonte.";
    else if (prob > 50) reason = "Probable lluvia a esa hora.";
    else if (canvas < 10) reason = "Cielo despejado: sol limpio, pocos colores.";
    else if (canvas > 90) reason = "Muy cubierto por arriba.";
    else if (low >= 30) reason = "Algunas nubes bajas en el horizonte.";
    else if (score >= 3) reason = "Nubes altas y horizonte despejado.";
    else reason = "Algunas nubes para dar color.";
    let verdict = SUNSET_VERDICTS[score];
    if (score === 1 && canvas > 90) verdict = "Tapado, poco color";
    return { score, verdict, reason };
  }
  function sunsetFor(f, now2) {
    var _a2, _b2, _c;
    const days2 = (_a2 = f == null ? void 0 : f.daily) != null ? _a2 : [];
    let i = days2.findIndex((d2) => sameDay(d2.date, now2));
    if (i === -1) return null;
    if (days2[i].sunset && now2 > days2[i].sunset) i += 1;
    const day2 = days2[i];
    if (!(day2 == null ? void 0 : day2.sunset)) return null;
    const hourStart = new Date(day2.sunset);
    hourStart.setMinutes(0, 0, 0);
    const h = (_b2 = f.hourly.find((x) => x.time.getTime() === hourStart.getTime())) != null ? _b2 : {};
    return { time: day2.sunset, tomorrow: !sameDay(day2.date, now2), visibility: (_c = h.vis) != null ? _c : null, ...sunsetScore(h) };
  }
  function hourlyStrip(f, now2, count = 12) {
    var _a2;
    if (!f) return [];
    const thisHour = new Date(now2);
    thisHour.setMinutes(0, 0, 0);
    const cur = f.hourly.find((x) => x.time.getTime() === thisHour.getTime());
    const items = [{
      kind: "hour",
      label: "Ahora",
      time: now2,
      code: f.current.code,
      isDay: f.current.isDay,
      temp: f.current.temp,
      prob: (_a2 = cur == null ? void 0 : cur.prob) != null ? _a2 : 0
    }];
    const later = f.hourly.filter((x) => x.time > now2).slice(0, count + 2).map((x) => {
      var _a3;
      return {
        kind: "hour",
        label: pad2(x.time.getHours()),
        time: x.time,
        code: x.code,
        isDay: (_a3 = x.isDay) != null ? _a3 : true,
        temp: x.temp,
        prob: x.prob
      };
    });
    const end = later.length ? later[later.length - 1].time : now2;
    const sun2 = [];
    for (const d2 of f.daily) {
      if (d2.sunrise > now2 && d2.sunrise < end) sun2.push({ kind: "sun", event: "Amanecer", label: fmtTime(d2.sunrise), time: d2.sunrise });
      if (d2.sunset > now2 && d2.sunset < end) sun2.push({ kind: "sun", event: "Puesta del sol", label: fmtTime(d2.sunset), time: d2.sunset });
    }
    return [items[0], ...[...later, ...sun2].sort((a, b) => a.time - b.time)].slice(0, count);
  }
  var MARINAS = [
    { id: "rcnv", name: "Real Club N\xE1utico de Valencia", short: "RCNV", lat: 39.4436, lon: -0.327, seaLat: 39.43, seaLon: -0.29 },
    { id: "marina-valencia", name: "Marina de Valencia", short: "Marina de Valencia", lat: 39.46, lon: -0.324, seaLat: 39.46, seaLon: -0.29 },
    { id: "saplaya", name: "Port Saplaya", short: "Port Saplaya", lat: 39.511, lon: -0.324, seaLat: 39.51, seaLon: -0.29 },
    { id: "farnals", name: "Pobla de Farnals", short: "Pobla de Farnals", lat: 39.559, lon: -0.283, seaLat: 39.56, seaLon: -0.25 },
    { id: "sagunt", name: "Port de Sagunt", short: "Sagunt", lat: 39.64, lon: -0.215, seaLat: 39.63, seaLon: -0.18 },
    { id: "cullera", name: "Port de Cullera", short: "Cullera", lat: 39.164, lon: -0.239, seaLat: 39.16, seaLon: -0.2 }
  ];
  var CARDINAL = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  var cardinal = (deg) => CARDINAL[Math.round((deg % 360 + 360) % 360 / 45) % 8];
  function boatLevel({ gust = 0, wave = 0 }) {
    if (gust <= 18 && wave <= 0.6) return "verde";
    if (gust <= 25 && wave <= 1.2) return "ambar";
    return "rojo";
  }
  function boatDays(wind, waves, now2) {
    var _a2;
    const out = [];
    const start2 = new Date(now2);
    start2.setHours(0, 0, 0, 0);
    if (now2.getHours() > 19) start2.setDate(start2.getDate() + 1);
    for (let k = 0; k < 3; k++) {
      const day2 = new Date(start2);
      day2.setDate(start2.getDate() + k);
      const hours = wind.filter((x) => sameDay(x.time, day2) && x.time.getHours() >= 9 && x.time.getHours() <= 19);
      if (!hours.length) continue;
      const top = hours.reduce((a, b) => b.gust > a.gust ? b : a);
      const waveVals = waves.filter((x) => sameDay(x.time, day2) && x.time.getHours() >= 9 && x.time.getHours() <= 19 && x.wave != null).map((x) => x.wave);
      const wave = waveVals.length ? Math.max(...waveVals) : 0;
      const gust = Math.round(top.gust), windMax = Math.round(Math.max(...hours.map((x) => x.wind)));
      out.push({ date: day2, gust, wind: windMax, wave: Math.round(wave * 10) / 10, dir: cardinal((_a2 = top.dir) != null ? _a2 : 0), level: boatLevel({ gust, wave }) });
    }
    return out;
  }
  function bestBoatWindow(wind, waves, day2) {
    const hours = wind.filter((x) => sameDay(x.time, day2) && x.time.getHours() >= 9 && x.time.getHours() <= 19);
    if (!hours.length) return null;
    const waveAt = (t) => {
      var _a2, _b2;
      return (_b2 = (_a2 = waves.find((w) => w.time.getTime() === t.getTime())) == null ? void 0 : _a2.wave) != null ? _b2 : 0;
    };
    const green = hours.map((x) => boatLevel({ gust: x.gust, wave: waveAt(x.time) }) === "verde");
    if (green.every(Boolean)) return "Bien todo el d\xEDa";
    let best = null, start2 = null;
    green.forEach((g, i) => {
      if (g && start2 === null) start2 = i;
      if ((!g || i === green.length - 1) && start2 !== null) {
        const end = g ? i : i - 1;
        if (!best || end - start2 > best[1] - best[0]) best = [start2, end];
        start2 = null;
      }
    });
    if (!best) return null;
    return `Mejor de ${hours[best[0]].time.getHours()} a ${hours[best[1]].time.getHours() + 1} h`;
  }
  function aqiLabel(aqi) {
    if (aqi == null) return null;
    if (aqi <= 20) return "Buena";
    if (aqi <= 40) return "Razonable";
    if (aqi <= 60) return "Moderada";
    if (aqi <= 80) return "Mala";
    if (aqi <= 100) return "Muy mala";
    return "Extremadamente mala";
  }
  function uvLabel(uv) {
    if (uv == null) return null;
    if (uv < 3) return "Bajo";
    if (uv < 6) return "Moderado";
    if (uv < 8) return "Alto";
    if (uv < 11) return "Muy alto";
    return "Extremo";
  }
  var aqiLevel = (aqi) => aqi == null ? null : aqi <= 40 ? "verde" : aqi <= 60 ? "ambar" : "rojo";
  var uvLevel = (uv) => uv == null ? null : uv < 3 ? "verde" : uv < 6 ? "ambar" : "rojo";
  var pollenLevel = (p) => !p ? null : p.level === "bajo" ? "verde" : p.level === "moderado" ? "ambar" : "rojo";
  function airIsSerious(air, forecast, now2) {
    var _a2, _b2, _c, _d;
    const sameDay10 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    const uv = (_b2 = (_a2 = forecast == null ? void 0 : forecast.daily) == null ? void 0 : _a2.find((x) => sameDay10(x.date, now2))) == null ? void 0 : _b2.uvMax;
    const pollen = pollenSummary(air);
    return ((_c = air == null ? void 0 : air.european_aqi) != null ? _c : 0) > 80 || (uv != null ? uv : 0) >= 6 || ((_d = pollen == null ? void 0 : pollen.value) != null ? _d : 0) >= 100;
  }
  function uvWindow(hourly, now2) {
    const hrs = (hourly != null ? hourly : []).filter((x) => {
      var _a2;
      return sameDay(x.time, now2) && Math.round((_a2 = x.uv) != null ? _a2 : 0) >= 3;
    });
    if (!hrs.length) return null;
    const end = new Date(hrs[hrs.length - 1].time.getTime() + 36e5);
    return `${fmtTime(hrs[0].time)}\u2013${fmtTime(end)}`;
  }
  var POLLEN = { grass_pollen: "gram\xEDneas", olive_pollen: "olivo", birch_pollen: "abedul", alder_pollen: "aliso", mugwort_pollen: "artemisa", ragweed_pollen: "ambros\xEDa" };
  function pollenSummary(current) {
    let best = null;
    for (const [key, name] of Object.entries(POLLEN)) {
      const v = current == null ? void 0 : current[key];
      if (v == null) continue;
      if (!best || v > best.value) best = { name, value: v };
    }
    if (!best) return null;
    best.level = best.value < 10 ? "bajo" : best.value < 50 ? "moderado" : "alto";
    return best;
  }
  function priceSeries(ree) {
    var _a2, _b2, _c;
    const pvpc = (_a2 = ree == null ? void 0 : ree.included) == null ? void 0 : _a2.find((x) => x.type === "PVPC");
    return ((_c = (_b2 = pvpc == null ? void 0 : pvpc.attributes) == null ? void 0 : _b2.values) != null ? _c : []).map((v) => ({ time: new Date(v.datetime), value: Math.round(v.value) / 1e3 }));
  }
  function cheapestWindow(series, now2, hours = 2) {
    const from = new Date(now2);
    from.setMinutes(0, 0, 0);
    const ahead = series.filter((x) => x.time >= from && sameDay(x.time, now2));
    let best = null;
    for (let i = 0; i + hours <= ahead.length; i++) {
      const run = ahead.slice(i, i + hours);
      if (run[hours - 1].time - run[0].time !== (hours - 1) * 36e5) continue;
      const avg = run.reduce((a, b) => a + b.value, 0) / hours;
      if (!best || avg < best.avg) best = { start: run[0].time, end: new Date(run[0].time.getTime() + hours * 36e5), avg };
    }
    return best;
  }
  function priceLevel(value, series) {
    const v = series.map((x) => x.value).sort((a, b) => a - b);
    if (!v.length) return null;
    const q2 = (p) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
    if (value < q2(1 / 3)) return "barata";
    if (value > q2(2 / 3)) return "cara";
    return "media";
  }
  function countdowns(events, now2) {
    const today = new Date(now2);
    today.setHours(0, 0, 0, 0);
    return (events != null ? events : []).map((e) => {
      const [y, m, d2] = String(e.date).split("-").map(Number);
      const days2 = Math.round((new Date(y, (m || 1) - 1, d2 || 1) - today) / 864e5);
      return { name: e.name, date: e.date, days: days2 };
    }).filter((e) => e.name && e.days >= 0).sort((a, b) => a.days - b.days).map((e) => ({ ...e, text: e.days === 0 ? "Es hoy" : e.days === 1 ? "Ma\xF1ana" : `Faltan ${e.days} d\xEDas` }));
  }
  var KEY2 = "ipad-wall:extras";
  function cacheGet(name) {
    var _a2, _b2;
    try {
      return (_b2 = (_a2 = JSON.parse(localStorage.getItem(KEY2))) == null ? void 0 : _a2[name]) != null ? _b2 : null;
    } catch {
      return null;
    }
  }
  function cachePut(name, value) {
    var _a2;
    try {
      const all = (_a2 = JSON.parse(localStorage.getItem(KEY2))) != null ? _a2 : {};
      all[name] = { at: Date.now(), value };
      localStorage.setItem(KEY2, JSON.stringify(all));
    } catch {
    }
  }
  async function getJson(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
  async function cached(name, key, load) {
    var _a2;
    try {
      const value = await load();
      cachePut(name, { key, data: value });
      return value;
    } catch (e) {
      console.warn(name, e);
      const c = cacheGet(name);
      return ((_a2 = c == null ? void 0 : c.value) == null ? void 0 : _a2.key) === key ? c.value.data : null;
    }
  }
  var unixToDate = (s) => new Date(s * 1e3);
  function fetchAir(lat, lon) {
    return cached("air", `${lat},${lon}`, async () => {
      var _a2;
      const p = new URLSearchParams({
        latitude: lat.toFixed(3),
        longitude: lon.toFixed(3),
        timezone: "auto",
        current: `european_aqi,${Object.keys(POLLEN).join(",")}`
      });
      const j = await getJson(`https://air-quality-api.open-meteo.com/v1/air-quality?${p}`);
      return (_a2 = j.current) != null ? _a2 : null;
    });
  }
  function fetchBoat(marina2) {
    return cached("boat", marina2.id, async () => {
      const pw = new URLSearchParams({
        latitude: marina2.lat,
        longitude: marina2.lon,
        hourly: "wind_speed_10m,wind_gusts_10m,wind_direction_10m",
        wind_speed_unit: "kn",
        timezone: "auto",
        timeformat: "unixtime",
        forecast_days: "3"
      });
      const pm = new URLSearchParams({
        latitude: marina2.seaLat,
        longitude: marina2.seaLon,
        hourly: "wave_height,sea_surface_temperature",
        timezone: "auto",
        timeformat: "unixtime",
        forecast_days: "3"
      });
      const [w, m] = await Promise.all([
        getJson(`https://api.open-meteo.com/v1/forecast?${pw}`),
        getJson(`https://marine-api.open-meteo.com/v1/marine?${pm}`).catch(() => null)
      ]);
      return {
        wind: w.hourly.time.map((t, i) => ({ t, wind: w.hourly.wind_speed_10m[i], gust: w.hourly.wind_gusts_10m[i], dir: w.hourly.wind_direction_10m[i] })),
        waves: m ? m.hourly.time.map((t, i) => {
          var _a2, _b2;
          return { t, wave: m.hourly.wave_height[i], sst: (_b2 = (_a2 = m.hourly.sea_surface_temperature) == null ? void 0 : _a2[i]) != null ? _b2 : null };
        }) : []
      };
    });
  }
  function boatFromData(d2) {
    if (!d2) return null;
    return {
      wind: d2.wind.map((x) => ({ ...x, time: unixToDate(x.t) })),
      waves: d2.waves.map((x) => ({ ...x, time: unixToDate(x.t) }))
    };
  }
  var ymd = (d2) => `${d2.getFullYear()}-${pad2(d2.getMonth() + 1)}-${pad2(d2.getDate())}`;
  function fetchPrices(now2) {
    const today = ymd(now2);
    return cached("prices", today, async () => {
      const yesterday = new Date(now2);
      yesterday.setDate(now2.getDate() - 1);
      const tomorrow = new Date(now2);
      tomorrow.setDate(now2.getDate() + 1);
      const p = new URLSearchParams({ start_date: `${ymd(yesterday)}T00:00`, end_date: `${ymd(tomorrow)}T23:59`, time_trunc: "hour" });
      return getJson(`https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real?${p}`);
    });
  }

  // js/warnings.js
  var LEVELS = { 2: "amarillo", 3: "naranja", 4: "rojo" };
  var TYPES = {
    1: "viento",
    2: "nieve o hielo",
    3: "tormentas",
    4: "niebla",
    5: "calor",
    6: "fr\xEDo",
    7: "fen\xF3menos costeros",
    8: "riesgo de incendio",
    9: "aludes",
    10: "lluvia",
    12: "inundaciones",
    13: "lluvia e inundaciones"
  };
  var ZONES = ["Litoral norte de Valencia", "Litoral sur de Valencia", "Interior norte de Valencia", "Interior sur de Valencia"];
  var num = (s) => parseInt(String(s != null ? s : "").split(";")[0], 10);
  var pad3 = (n) => String(n).padStart(2, "0");
  var hm = (d2) => `${pad3(d2.getHours())}:${pad3(d2.getMinutes())}`;
  var ymd2 = (d2) => `${d2.getFullYear()}-${d2.getMonth()}-${d2.getDate()}`;
  var dayFmt2 = new Intl.DateTimeFormat("es-ES", { weekday: "long" });
  function parseWarnings(json, now2) {
    const list = Array.isArray(json == null ? void 0 : json.avisos) ? json.avisos : [];
    const horizon = now2.getTime() + 48 * 36e5;
    return list.map((a) => {
      var _a2;
      const lvl = num(a.nivel), typ = num(a.tipo);
      const from = new Date(a.inicio), to = new Date(a.fin);
      if (!LEVELS[lvl] || Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return null;
      return { rank: lvl, level: LEVELS[lvl], type: (_a2 = TYPES[typ]) != null ? _a2 : "otros fen\xF3menos", coastal: typ === 7, from, to };
    }).filter((w) => w && w.to > now2 && w.from.getTime() < horizon).sort((a, b) => b.rank - a.rank || a.from - b.from);
  }
  function dayWord(d2, now2) {
    const t = new Date(now2);
    t.setDate(t.getDate() + 1);
    if (ymd2(d2) === ymd2(now2)) return "hoy";
    if (ymd2(d2) === ymd2(t)) return "ma\xF1ana";
    return `el ${dayFmt2.format(d2)}`;
  }
  function warningText(w, now2) {
    const head2 = `Aviso ${w.level} por ${w.type}`;
    if (w.from <= now2) {
      return ymd2(w.to) === ymd2(now2) ? `${head2} hasta las ${hm(w.to)}` : `${head2} hasta ${dayWord(w.to, now2)} a las ${hm(w.to)}`;
    }
    return ymd2(w.from) === ymd2(w.to) ? `${head2} ${dayWord(w.from, now2)} de ${hm(w.from)} a ${hm(w.to)}` : `${head2} desde ${dayWord(w.from, now2)} a las ${hm(w.from)}`;
  }
  var KEY3 = "ipad-wall:avisos";
  function loadCachedWarnings(zone) {
    try {
      const c = JSON.parse(localStorage.getItem(KEY3));
      return c && c.zone === zone ? c.json : null;
    } catch {
      return null;
    }
  }
  async function fetchWarnings(scriptUrl, zone) {
    const res = await fetch(`${scriptUrl}${scriptUrl.includes("?") ? "&" : "?"}avisos=${encodeURIComponent(zone)}`, { cache: "no-store", redirect: "follow" });
    if (!res.ok) throw new Error(`Avisos ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json == null ? void 0 : json.avisos)) throw new Error("El script todav\xEDa no sabe dar avisos");
    try {
      localStorage.setItem(KEY3, JSON.stringify({ zone, at: Date.now(), json }));
    } catch {
    }
    return json;
  }

  // js/radar.js
  var RADAR = { code: "va", lat: 39.178, lon: -0.248, kmPerPx: 0.992, cx: 239.5, cy: 239.7, r: 247, size: 480 };
  var AEMET_RADAR_PAGE = "https://www.aemet.es/es/eltiempo/observacion/radar";
  var PALETTE = [
    [0, 0, 252],
    [0, 148, 252],
    [0, 252, 252],
    [67, 131, 35],
    [0, 192, 0],
    [0, 255, 0],
    [255, 255, 0],
    [255, 187, 0],
    [255, 127, 0],
    [255, 0, 0],
    [200, 0, 90]
  ];
  var YELLOW = 7;
  function levelOf(r2, g, b) {
    for (let i = 0; i < PALETTE.length; i++) {
      const p = PALETTE[i];
      if (p[0] === r2 && p[1] === g && p[2] === b) return i + 1;
    }
    return 0;
  }
  function extractEchoes(rgba2, width) {
    const N = RADAR.size;
    const raw = new Uint8Array(N * N);
    const r2 = RADAR.r * RADAR.r;
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const dx = x - RADAR.cx, dy = y - RADAR.cy;
        if (dx * dx + dy * dy > r2) continue;
        const i = (y * width + x) * 4;
        raw[y * N + x] = levelOf(rgba2[i], rgba2[i + 1], rgba2[i + 2]);
      }
    }
    const colour = new Uint32Array((N + 1) * (N + 1));
    for (let y = 0; y < N; y++) {
      let row = 0;
      for (let x = 0; x < N; x++) {
        const v = raw[y * N + x];
        row += v >= 5 && v !== YELLOW ? 1 : 0;
        colour[(y + 1) * (N + 1) + x + 1] = colour[y * (N + 1) + x + 1] + row;
      }
    }
    const around = (x, y, r3) => {
      const x0 = Math.max(0, x - r3), y0 = Math.max(0, y - r3), x1 = Math.min(N, x + r3 + 1), y1 = Math.min(N, y + r3 + 1);
      return colour[y1 * (N + 1) + x1] - colour[y0 * (N + 1) + x1] - colour[y1 * (N + 1) + x0] + colour[y0 * (N + 1) + x0];
    };
    const out = raw.slice();
    const thick = new Uint8Array(N * N);
    const queue = [];
    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < N - 1; x++) {
        const at = y * N + x;
        if (raw[at] !== YELLOW) continue;
        let yellow = 0;
        const others = [];
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const v = raw[(y + dy) * N + x + dx];
            if (v === YELLOW) yellow++;
            else if (v) others.push(v);
          }
        }
        out[at] = 0;
        if (others.length >= 3 && yellow <= 3) {
          others.sort((a, b) => a - b);
          out[at] = others[others.length >> 1];
        } else if (around(x, y, 3) >= 3) {
          out[at] = YELLOW;
          queue.push(at);
        } else if (yellow >= 4) thick[at] = 1;
      }
    }
    while (queue.length) {
      const at = queue.pop();
      for (const n of [at - 1, at + 1, at - N, at + N]) {
        if (thick[n]) {
          thick[n] = 0;
          out[n] = YELLOW;
          queue.push(n);
        }
      }
    }
    const clean = out.slice();
    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < N - 1; x++) {
        const at = y * N + x;
        if (!out[at]) continue;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && out[(y + dy) * N + x + dx]) n++;
        if (n < 2) clean[at] = 0;
      }
    }
    return clean;
  }
  function solidRain(levels, min = 15, clutterKm = 15, clutterMin = 60) {
    const N = RADAR.size, keep2 = new Uint8Array(levels.length), seen = new Uint8Array(levels.length);
    const near = clutterKm / RADAR.kmPerPx;
    for (let s = 0; s < levels.length; s++) {
      if (seen[s] || !levels[s]) continue;
      const blob = [s];
      seen[s] = 1;
      let sx = 0, sy = 0;
      for (let k = 0; k < blob.length; k++) {
        const at = blob[k], x = at % N;
        sx += x;
        sy += at / N | 0;
        for (const n of [x > 0 ? at - 1 : -1, x < N - 1 ? at + 1 : -1, at - N, at + N]) {
          if (n >= 0 && n < levels.length && !seen[n] && levels[n]) {
            seen[n] = 1;
            blob.push(n);
          }
        }
      }
      if (blob.length < min) continue;
      const byRadar = Math.hypot(sx / blob.length - RADAR.cx, sy / blob.length - RADAR.cy) < near;
      if (byRadar && blob.length < clutterMin) continue;
      for (const at of blob) keep2[at] = levels[at];
    }
    return keep2;
  }
  function project(lat, lon) {
    const k = Math.cos(RADAR.lat * Math.PI / 180) * 111.32 / RADAR.kmPerPx;
    return { x: RADAR.cx + (lon - RADAR.lon) * k, y: RADAR.cy - (lat - RADAR.lat) * (110.574 / RADAR.kmPerPx) };
  }
  function encodeLevels(levels) {
    const runs = [];
    let v = levels[0], n = 0;
    for (let i = 0; i < levels.length; i++) {
      if (levels[i] === v) n++;
      else {
        runs.push(v, n);
        v = levels[i];
        n = 1;
      }
    }
    runs.push(v, n);
    return runs;
  }
  function decodeLevels(runs, size = RADAR.size * RADAR.size) {
    const out = new Uint8Array(size);
    let at = 0;
    for (let i = 0; i < runs.length; i += 2) {
      out.fill(runs[i], at, at + runs[i + 1]);
      at += runs[i + 1];
    }
    return out;
  }
  var KEY4 = "ipad-wall:radar";
  var KEEP_MIN = 75;
  function addFrame(frames, frame, keepMin = KEEP_MIN) {
    const last = frames[frames.length - 1];
    const same = last && last.runs.length === frame.runs.length && last.runs.every((v, i) => v === frame.runs[i]);
    const list = same ? frames.slice() : [...frames, frame];
    return list.filter((f) => frame.t - f.t <= keepMin * 6e4).slice(-8);
  }
  function loadFrames() {
    try {
      return JSON.parse(localStorage.getItem(KEY4) || "[]").filter((f) => Array.isArray(f.runs));
    } catch {
      return [];
    }
  }
  function saveFrames(frames) {
    try {
      localStorage.setItem(KEY4, JSON.stringify(frames));
    } catch {
    }
  }
  var SECTORS = ["norte", "noreste", "este", "sureste", "sur", "suroeste", "oeste", "noroeste"];
  function compass(dxKm, dyKmNorth) {
    const deg = (Math.atan2(dxKm, dyKmNorth) * 180 / Math.PI + 360) % 360;
    return SECTORS[Math.round(deg / 45) % 8];
  }
  function massCentre(levels, home, radiusPx) {
    let sx = 0, sy = 0, m = 0;
    const N = RADAR.size, r2 = radiusPx * radiusPx;
    for (let i = 0; i < levels.length; i++) {
      if (levels[i] < 2) continue;
      const x = i % N, y = i / N | 0, dx = x - home.x, dy = y - home.y;
      if (dx * dx + dy * dy > r2) continue;
      sx += x * levels[i];
      sy += y * levels[i];
      m += levels[i];
    }
    return m ? { x: sx / m, y: sy / m, m } : null;
  }
  function radarSummary(frames, place) {
    if (!frames.length) return null;
    const home = project(place.lat, place.lon);
    const newest = solidRain(decodeLevels(frames[frames.length - 1].runs));
    const N = RADAR.size;
    let best = Infinity, bx = 0, by = 0;
    for (let i = 0; i < newest.length; i++) {
      if (newest[i] < 2) continue;
      const x = i % N, y = i / N | 0, d2 = Math.hypot(x - home.x, y - home.y);
      if (d2 < best) {
        best = d2;
        bx = x;
        by = y;
      }
    }
    const nearestKm = Number.isFinite(best) ? best * RADAR.kmPerPx : null;
    const summary = {
      nearestKm: nearestKm == null ? null : Math.round(nearestKm),
      towards: nearestKm == null || nearestKm < 3 ? null : compass(bx - home.x, home.y - by),
      raining: nearestKm != null && nearestKm < 3,
      from: null,
      approaching: false,
      frames: frames.length
    };
    const oldest = frames[0];
    if (frames.length >= 3 && frames[frames.length - 1].t - oldest.t >= 25 * 6e4) {
      const radius = 150 / RADAR.kmPerPx;
      const a = massCentre(solidRain(decodeLevels(oldest.runs)), home, radius), b = massCentre(newest, home, radius);
      if (a && b) {
        const mx = (b.x - a.x) * RADAR.kmPerPx, myNorth = (a.y - b.y) * RADAR.kmPerPx;
        if (Math.hypot(mx, myNorth) >= 4) {
          summary.from = compass(-mx, -myNorth);
          const toHomeX = home.x - b.x, toHomeY = b.y - home.y;
          summary.approaching = !summary.raining && mx * toHomeX + myNorth * toHomeY > 0;
        }
      }
    }
    return summary;
  }
  function radarWords(s) {
    if (!s || s.nearestKm == null || s.nearestKm > 100) {
      return { big: "Sin lluvia cerca", note: "El radar no ve lluvia a menos de 100 km." };
    }
    if (s.raining) {
      return { big: "Est\xE1 lloviendo", note: s.from ? `La lluvia viene del ${s.from}.` : "Llueve sobre la zona." };
    }
    const from = s.from ? `; viene del ${s.from}` : "";
    return {
      big: s.approaching ? "Lluvia acerc\xE1ndose" : "Lluvia cerca",
      note: `La m\xE1s cercana, a ${s.nearestKm} km al ${s.towards}${from}.`
    };
  }
  function radarRelevant(s) {
    return !!(s && s.nearestKm != null && s.nearestKm <= 100);
  }
  async function fetchRadarFrame(scriptUrl, now2 = Date.now()) {
    const res = await fetch(`${scriptUrl}?radar=${RADAR.code}`, { cache: "no-store" });
    const j = await res.json();
    if (j.error) throw new Error(j.error);
    const blob = await (await fetch(j.imagen)).blob();
    const bmp = await createImageBitmap(blob);
    const c = document.createElement("canvas");
    c.width = bmp.width;
    c.height = bmp.height;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(bmp, 0, 0);
    const levels = solidRain(extractEchoes(g.getImageData(0, 0, bmp.width, Math.min(bmp.height, RADAR.size)).data, bmp.width));
    return { t: now2, runs: encodeLevels(levels) };
  }
  var COLORS = [
    null,
    [150, 205, 255, 0.28],
    [150, 205, 255, 0.45],
    [110, 175, 250, 0.55],
    [80, 150, 245, 0.62],
    [55, 115, 235, 0.7],
    [40, 90, 220, 0.78],
    [250, 205, 80, 0.85],
    [250, 170, 60, 0.88],
    [255, 110, 60, 0.9],
    [240, 60, 70, 0.92],
    [220, 60, 160, 0.92]
  ];
  var VIEW = { homeX: 0.64, homeY: 0.6, kmPerCss: 0.8 };
  function paintRadar(card, frames, place, coast, fmt = (t) => new Date(t).toTimeString().slice(0, 5)) {
    const canvas = card.querySelector(".radar-map"), svg = card.querySelector(".radar-coast");
    const W = Math.max(1, Math.round(card.clientWidth)), H5 = Math.max(1, Math.round(card.clientHeight));
    const home = project(place.lat, place.lon);
    const hx = W * VIEW.homeX, hy = H5 * VIEW.homeY, s = VIEW.kmPerCss / RADAR.kmPerPx;
    const toCard = (p) => [hx + (p.x - home.x) / s, hy + (p.y - home.y) / s];
    const path = coast.map((ring) => "M" + ring.map(([lon, lat]) => toCard(project(lat, lon)).map((v) => v.toFixed(1)).join(" ")).join("L")).join("");
    svg.setAttribute("viewBox", `0 0 ${W} ${H5}`);
    svg.innerHTML = `<path d="${path}"/><circle class="home-ring" cx="${hx}" cy="${hy}" r="9"/><circle class="home" cx="${hx}" cy="${hy}" r="3.6"/>`;
    canvas.width = W;
    canvas.height = H5;
    const g = canvas.getContext("2d");
    const images = frames.map((f) => {
      const levels = solidRain(decodeLevels(f.runs)), img = g.createImageData(W, H5), d2 = img.data, N = RADAR.size;
      for (let y = 0; y < H5; y++) {
        const iy = Math.round(home.y + (y - hy) * s);
        if (iy < 0 || iy >= N) continue;
        for (let x = 0; x < W; x++) {
          const ix = Math.round(home.x + (x - hx) * s);
          if (ix < 0 || ix >= N) continue;
          const c = COLORS[levels[iy * N + ix]];
          if (!c) continue;
          const o = (y * W + x) * 4;
          d2[o] = c[0];
          d2[o + 1] = c[1];
          d2[o + 2] = c[2];
          d2[o + 3] = Math.round(c[3] * 255);
        }
      }
      return img;
    });
    const ticks = [...card.querySelectorAll(".radar-ticks i")], label = card.querySelector(".radar-time");
    let k = 0, hold = 0;
    const show = (i) => {
      g.putImageData(images[i], 0, 0);
      ticks.forEach((t, j) => t.classList.toggle("on", j === i));
      if (label) label.textContent = fmt(frames[i].t);
    };
    show(images.length - 1);
    if (images.length < 2) return () => {
    };
    const id = setInterval(() => {
      if (k === images.length - 1 && hold++ < 3) return;
      hold = 0;
      k = (k + 1) % images.length;
      show(k);
    }, 500);
    return () => clearInterval(id);
  }

  // js/cards.js
  var esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var euro = (v) => v.toFixed(2).replace(".", ",");
  var sameDay2 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var head = (title, meta = "") => `<header class="card-head"><span class="card-title">${title}</span><span>${meta}</span></header>`;
  function sunsetCard(forecast, now2) {
    const s = sunsetFor(forecast, now2);
    if (!s) return null;
    const dots2 = [0, 1, 2, 3].map((i) => `<i class="${i < s.score ? "on" : ""}"></i>`).join("");
    return `<article class="card card-sunset">
    ${head("Puesta de sol", `${s.tomorrow ? "Ma\xF1ana" : "Hoy"}, ${fmtTime(s.time)}`)}
    <p class="card-big">${s.verdict}</p>
    <div class="score" aria-label="${s.score} de 4">${dots2}</div>
    <p class="card-note">${s.reason}</p>
    ${moonLine(s.tomorrow ? new Date(s.time) : now2)}
  </article>`;
  }
  function moonLine(when) {
    const m = moonPhase(when);
    return `<p class="card-note moon">${moonIcon(m.fraction)}<span>${m.name}, ${Math.round(m.illumination * 100)} % iluminada</span></p>`;
  }
  var BOAT_WORDS = { verde: "Buen d\xEDa para salir", ambar: "Con precauci\xF3n", rojo: "Mejor no salir" };
  var SEA = {
    verde: { amp: 0.7, period: 26, back: null, gusts: 0, every: 0 },
    ambar: { amp: 2.4, period: 20, back: { amp: 1.6, period: 26 }, gusts: 2, every: 3.4 },
    rojo: { amp: 4.2, period: 17, back: { amp: 3, period: 22 }, gusts: 4, every: 1.3 }
  };
  var GUSTS = [[14, 18], [26, 12], [7, 14], [34, 20]];
  var LIGHT_COLOURS = ["#ff5a4f", "#ffd23f", "#58d68d", "#5dade2"];
  function boatLights(at) {
    const dots2 = [];
    for (const [x2, y2] of [[81, 48], [41, 48]]) {
      for (let k = 1; k <= 6; k++) {
        const f = k / 7, i = dots2.length;
        dots2.push(`<circle class="xm-light" cx="${(60 + (x2 - 60) * f).toFixed(1)}" cy="${(13 + (y2 - 13) * f).toFixed(1)}" r="1.5" fill="${LIGHT_COLOURS[i % 4]}" stroke="none"${at(-(i % 4) * 0.35)}/>`);
      }
    }
    return `<path class="xm-stay" stroke-width="0.6" d="M60 13L81 48M60 13L41 48"/>${dots2.join("")}`;
  }
  function waveLine(y, amp, period, width, more = 0) {
    const x0 = -period * (1 + more);
    let d2 = `M${x0} ${y}Q${x0 + period / 4} ${y - amp} ${x0 + period / 2} ${y}`;
    for (let x = x0 + period; x <= width + (2 + more) * period; x += period / 2) d2 += `T${x} ${y}`;
    return d2;
  }
  function clockDelay(now2) {
    const T2 = now2.getHours() * 3600 + now2.getMinutes() * 60 + now2.getSeconds() + now2.getMilliseconds() / 1e3;
    return (own = 0) => ` style="animation-delay:${(own - T2).toFixed(2)}s"`;
  }
  var CLOUD = (x, y, k = 1) => `<path class="cloud" d="M${x - 10 * k} ${y}h${20 * k}a${4.5 * k} ${4.5 * k} 0 0 0-${2 * k}-${8.6 * k}a${6.2 * k} ${6.2 * k} 0 0 0-${11.6 * k}-${1.8 * k}a${5 * k} ${5 * k} 0 0 0-${6.4 * k} ${10.4 * k}z"/>`;
  var DROPS = (at, x, y, n = 4) => Array.from({ length: n }, (_, i) => `<path class="drop" d="M${x - 7 + i * 5} ${y}l-1.5 4"${at(-i * 0.27)}/>`).join("");
  var FLAKES = (at, x, y, n = 4) => Array.from({ length: n }, (_, i) => `<circle class="flake" cx="${x - 7 + i * 5}" cy="${y}" r="0.9"${at(-i * 0.6)}/>`).join("");
  var SUN = (at, x, y, r2 = 5.5) => `<g class="sun-g"${at()}><circle cx="${x}" cy="${y}" r="${r2}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
    return `<path d="M${(x + c * (r2 + 2.5)).toFixed(1)} ${(y + s * (r2 + 2.5)).toFixed(1)}L${(x + c * (r2 + 5)).toFixed(1)} ${(y + s * (r2 + 5)).toFixed(1)}"/>`;
  }).join("")}</g>`;
  var BOAT_SKIES = ["sun", "partly", "cloud", "fog", "rain", "storm", "snow"];
  function boatSky(kind, at) {
    switch (kind) {
      case "sun":
        return SUN(at, 23, 17);
      case "partly":
        return `${SUN(at, 20, 14, 4.5)}<g class="drift"${at()}>${CLOUD(27, 22, 0.8)}</g>`;
      case "cloud":
        return `<g class="drift"${at()}>${CLOUD(24, 18, 0.85)}</g><g class="drift slow"${at()}>${CLOUD(98, 13, 0.7)}</g>`;
      case "fog":
        return `<g class="fog">${[30, 36, 42].map((y, i) => `<path d="M${-6 + i * 7} ${y}h${44 - i * 6}M${84 - i * 4} ${y}h${42 - i * 5}"${at(-i * 3)}/>`).join("")}</g>`;
      case "rain":
        return `${CLOUD(24, 17, 0.85)}<g class="rain">${DROPS(at, 23, 21)}</g>`;
      case "storm":
        return `${CLOUD(24, 17, 0.85)}<g class="rain">${DROPS(at, 22, 21, 3)}</g><path class="bolt" d="M30 19l-3.5 6h4l-3.5 7"${at()}/>`;
      case "snow":
        return `${CLOUD(24, 17, 0.85)}<g class="snow">${FLAKES(at, 23, 22)}</g>`;
      default:
        return "";
    }
  }
  function boatArt(level, sky = null, now2 = /* @__PURE__ */ new Date(), { lights: lights2 = false, tight = false } = {}) {
    var _a2;
    const s = (_a2 = SEA[level]) != null ? _a2 : SEA.verde;
    const W = 120;
    const at = clockDelay(now2);
    const gusts = GUSTS.slice(0, s.gusts).map(([y, len], i) => `<path class="gust" d="M0 ${y}h${len}"${at(-(i * s.every) / s.gusts)}/>`).join("");
    const main = level === "rojo" ? "M59 27V46H48Z" : "M59 15V46H44Z";
    return `<svg class="boat-art ${level}${sky ? ` sky-${sky}` : ""}" viewBox="${tight ? "14 4 98 62" : `0 0 ${W} 72`}" aria-hidden="true">
    ${sky ? `<g class="sky">${boatSky(sky, at)}</g>` : ""}
    ${gusts ? `<g class="wind">${gusts}</g>` : ""}
    ${s.back ? `<path class="sea back" d="${waveLine(62, s.back.amp, s.back.period, W)}"${at()}/>` : ""}
    <g class="boat"${at()}>${lights2 ? boatLights(at) : ""}<path class="sail" d="${main}"/><path class="sail" d="M61 19V46H75Z"/><path d="M60 47V13"/><path d="M41 48H81Q76 56 60 56Q47 56 41 48Z"/></g>
    <path class="sea front" d="${waveLine(54, s.amp, s.period, W)}"${at()}/>
  </svg>`;
  }
  function boatLayers(level, sky = null, { lights: lights2 = false } = {}) {
    var _a2;
    const s = (_a2 = SEA[level]) != null ? _a2 : SEA.verde, W = 120, still = () => "";
    const svg = (cls, inner, style = "") => `<svg class="bo ${cls}" viewBox="14 4 98 62" aria-hidden="true"${style ? ` style="${style}"` : ""}>${inner}</svg>`;
    const slide = (p) => `--slide:${(-(p / 98) * 100).toFixed(3)}%`;
    const wet = sky === "rain" || sky === "storm", main = level === "rojo" ? "M59 27V46H48Z" : "M59 15V46H44Z";
    const cloud2 = wet || sky === "snow" ? CLOUD(24, 17, 0.85) + (sky === "storm" ? '<path class="bolt" d="M30 19l-3.5 6h4l-3.5 7"/>' : "") : boatSky(sky, still);
    return svg("bo-sky", `<g transform="translate(3 0)">${cloud2}</g>`) + (wet ? [0, 1].map((i) => svg(`bo-rain r${i}`, `<g>${[0, 1].map((k) => `<path class="drop" d="M${19 + i * 5 + k * 10} 21l-1.5 4"/>`).join("")}</g>`)).join("") : "") + (sky === "snow" ? [0, 1].map((i) => svg(`bo-rain snow r${i}`, `<g>${[0, 1].map((k) => `<circle class="flake" cx="${19 + i * 5 + k * 10}" cy="22" r="1"/>`).join("")}</g>`)).join("") : "") + (s.gusts ? svg("bo-gust", GUSTS.slice(0, s.gusts).map(([y, len], i) => `<path class="gust" d="M${-40 - i * 26} ${y}h${len}"/>`).join("")) : "") + (s.back ? svg("bo-wave back", `<path class="sea back" d="${waveLine(62, s.back.amp, s.back.period, W, 2)}"/>`, slide(s.back.period)) : "") + svg("bo-boat", `<g class="boat">${lights2 ? boatLights(still) : ""}<path class="sail" d="${main}"/><path class="sail" d="M61 19V46H75Z"/><path d="M60 47V13"/><path class="hull" d="M41 48H81Q76 56 60 56Q47 56 41 48Z"/></g>`) + svg("bo-wave front", `<path class="sea front" d="${waveLine(54, s.amp, s.period, W, 2)}"/>`, slide(s.period));
  }
  function boatSummary(boat, now2, warnings = [], forecast = null, { today: wantToday = false } = {}) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    if (!((_a2 = boat == null ? void 0 : boat.wind) == null ? void 0 : _a2.length)) return null;
    const days2 = boatDays(boat.wind, boat.waves, now2);
    if (!days2.length) return null;
    const tomorrow = new Date(now2);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const d2 = wantToday && days2.find((x) => sameDay2(x.date, now2)) || ((_b2 = days2.find((x) => sameDay2(x.date, tomorrow))) != null ? _b2 : days2[0]);
    const today = (_c = days2.find((x) => x !== d2 && sameDay2(x.date, now2))) != null ? _c : null;
    const rank = { verde: 0, ambar: 1, rojo: 2 };
    const coastalFor = (day2) => {
      const from = new Date(day2.date);
      from.setHours(0, 0, 0, 0);
      const to = new Date(day2.date);
      to.setHours(23, 59, 0, 0);
      return warnings.find((w) => w.coastal && w.from <= to && w.to > (from > now2 ? from : now2));
    };
    const levelOf2 = (day2) => {
      const c = coastalFor(day2);
      const wl = c ? c.level === "amarillo" ? "ambar" : "rojo" : "verde";
      return rank[wl] > rank[day2.level] ? wl : day2.level;
    };
    const level = levelOf2(d2);
    const hourStart = new Date(now2);
    hourStart.setMinutes(0, 0, 0);
    const sst = (_e = (_d = boat.waves.find((x) => x.time.getTime() === hourStart.getTime())) == null ? void 0 : _d.sst) != null ? _e : null;
    const noon = new Date(d2.date);
    noon.setHours(13, 0, 0, 0);
    const sstDay = (_i = (_h = (_f = boat.waves.find((x) => x.time.getTime() === noon.getTime())) == null ? void 0 : _f.sst) != null ? _h : (_g = boat.waves.find((x) => sameDay2(x.time, d2.date) && x.sst != null)) == null ? void 0 : _g.sst) != null ? _i : null;
    const code = (_k = (_j = forecast == null ? void 0 : forecast.daily) == null ? void 0 : _j.find((x) => sameDay2(x.date, d2.date))) == null ? void 0 : _k.code;
    const sky = code == null ? null : weatherKind(code, true);
    return {
      which: sameDay2(d2.date, now2) ? "Hoy" : "Ma\xF1ana",
      level,
      words: BOAT_WORDS[level],
      gust: d2.gust,
      dir: d2.dir,
      wave: boat.waves.length ? d2.wave : null,
      sstDay,
      best: level === "rojo" ? null : bestBoatWindow(boat.wind, boat.waves, d2.date),
      coastal: (_l = coastalFor(d2)) != null ? _l : today ? coastalFor(today) : null,
      today: today ? { gust: today.gust, wave: boat.waves.length ? today.wave : null, sst, level: levelOf2(today) } : null,
      days: days2.map((x) => ({
        label: sameDay2(x.date, now2) ? "Hoy" : sameDay2(x.date, tomorrow) ? "Ma\xF1ana" : fmtWeekday(x.date),
        short: sameDay2(x.date, now2) ? "Hoy" : fmtWeekday(x.date),
        // for a small card: "Vie" instead of "Mañana"
        level: levelOf2(x)
      })),
      sky: BOAT_SKIES.includes(sky) ? sky : null
    };
  }
  var comma = (n) => String(n).replace(".", ",");
  function boatCard(boat, marina2, now2, warnings = [], forecast = null) {
    const s = boatSummary(boat, now2, warnings, forecast);
    if (!s) return null;
    const extra = [s.best, s.sstDay != null ? `Agua a ${Math.round(s.sstDay)}\xB0` : null].filter(Boolean);
    const row = s.days.map((x) => `<span><i class="level ${x.level}"></i>${x.label}</span>`).join("");
    const todayLine = s.today ? [
      `rachas ${s.today.gust}&nbsp;kn`,
      s.today.wave != null ? `olas ${comma(s.today.wave)}&nbsp;m` : null,
      s.today.sst != null ? `agua ${Math.round(s.today.sst)}\xB0` : null
    ].filter(Boolean).join(" \xB7 ") : "";
    return `<article class="card card-boat">
    ${head(`D\xEDa de barco \xB7 ${s.which.toLowerCase()}`, esc(marina2.short))}
    <p class="card-big"><i class="level ${s.level}"></i>${s.words}</p>
    <p class="card-note">Rachas de ${s.gust} nudos del ${s.dir}${s.wave != null ? `, olas de ${comma(s.wave)} m` : ""}.</p>
    ${s.coastal ? `<p class="card-warn"><i class="level ${s.coastal.level === "amarillo" ? "ambar" : "rojo"}"></i>${warningText(s.coastal, now2)}</p>` : extra.length ? `<p class="card-extra">${extra.map((x) => `<span>${x}</span>`).join("")}</p>` : ""}
    <div class="card-days">${row}</div>
    ${todayLine ? `<p class="card-today">Hoy: ${todayLine}</p>` : ""}
    ${boatArt(s.level, s.sky)}
  </article>`;
  }
  function airCard(air, forecast, now2) {
    var _a2, _b2;
    const today = (_a2 = forecast == null ? void 0 : forecast.daily) == null ? void 0 : _a2.find((x) => sameDay2(x.date, now2));
    const uv = (today == null ? void 0 : today.uvMax) == null ? null : Math.round(today.uvMax);
    const aqi = (_b2 = air == null ? void 0 : air.european_aqi) != null ? _b2 : null;
    if (aqi == null && uv == null) return null;
    const pollen = pollenSummary(air);
    const items = [
      aqi != null && { key: "aire", label: "Aire", value: aqiLabel(aqi), level: aqiLevel(aqi), name: "el aire" },
      uv != null && { key: "uv", label: "UV m\xE1ximo", value: `${uv}, ${uvLabel(uv).toLowerCase()}`, level: uvLevel(uv), name: "el sol" },
      { key: "polen", label: "Polen", value: pollen ? `${pollen.name}, ${pollen.level}` : "sin datos ahora", level: pollenLevel(pollen), name: `el polen${pollen ? ` de ${pollen.name}` : ""}` }
    ].filter(Boolean);
    const rank = { verde: 0, ambar: 1, rojo: 2 };
    const worst = items.reduce((w, x) => x.level && rank[x.level] > rank[w] ? x.level : w, "verde");
    const names = items.filter((x) => x.level === worst).map((x) => x.name);
    const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}` : names[0];
    const big = worst === "verde" ? "Sin avisos hoy" : worst === "ambar" ? `Ojo con ${list}` : `Cuidado con ${list}`;
    const rows = items.map((x) => {
      var _a3;
      return `<div class="card-row"><span><i class="level ${(_a3 = x.level) != null ? _a3 : "none"}"></i>${x.label}</span><b>${x.value}</b></div>`;
    }).join("");
    const win = uvWindow(forecast == null ? void 0 : forecast.hourly, now2);
    let note2 = "Hoy no hace falta crema.";
    if (win) {
      const [a, b] = win.split("\u2013");
      const hm3 = (s) => {
        const [h, m] = s.split(":").map(Number);
        const d2 = new Date(now2);
        d2.setHours(h, m, 0, 0);
        return d2;
      };
      if (now2 < hm3(a)) note2 = `Protecci\xF3n solar de ${a} a ${b}.`;
      else if (now2 < hm3(b)) note2 = `Protecci\xF3n solar hasta las ${b}.`;
      else note2 = "El sol fuerte ya ha pasado hoy.";
    }
    return `<article class="card card-air">
    ${head("Aire y sol", "Hoy")}
    <p class="card-big"><i class="level ${worst}"></i>${big}</p>
    <div class="card-rows">${rows}</div>
    <p class="card-note">${note2}</p>
  </article>`;
  }
  function pricesCard(ree, now2) {
    const all = priceSeries(ree);
    const today = all.filter((x) => sameDay2(x.time, now2));
    if (!today.length) return null;
    const hourStart = new Date(now2);
    hourStart.setMinutes(0, 0, 0);
    const cur = today.find((x) => x.time.getTime() === hourStart.getTime());
    const win = cheapestWindow(today, now2, 2);
    const max = Math.max(...today.map((x) => x.value));
    const bars = today.map((x) => {
      const cls = [x.time < hourStart ? "past" : "", cur && x === cur ? "cur" : "", win && x.time >= win.start && x.time < win.end ? "cheap" : ""].join(" ").trim();
      return `<i class="${cls}" style="height:${Math.max(8, Math.round(x.value / max * 100))}%"></i>`;
    }).join("");
    const level = cur ? priceLevel(cur.value, today) : null;
    const tomorrow = all.filter((x) => !sameDay2(x.time, now2) && x.time > now2);
    let note2 = win ? `M\xE1s barata: ${fmtTime(win.start)}\u2013${fmtTime(win.end)}, ${euro(win.avg)} \u20AC/kWh.` : "Lo m\xE1s barato de hoy ya ha pasado.";
    if (tomorrow.length >= 24) {
      const t0 = new Date(tomorrow[0].time);
      t0.setHours(0, 0, 0, 0);
      const wt = cheapestWindow(tomorrow, t0, 2);
      if (wt) note2 += ` Ma\xF1ana: ${fmtTime(wt.start)}\u2013${fmtTime(wt.end)}.`;
    }
    return `<article class="card card-prices">
    ${head("Precio de la luz", "PVPC")}
    <p class="card-big">${cur ? `${euro(cur.value)} \u20AC/kWh` : "\u2014"}<small>${level ? ` ahora, ${level}` : ""}</small></p>
    <div class="bars" aria-hidden="true">${bars}</div>
    <div class="bars-axis"><span>0 h</span><span>12 h</span><span>23 h</span></div>
    <p class="card-note">${note2}</p>
  </article>`;
  }
  function countdownCard(events, now2) {
    const list = countdowns(events, now2).slice(0, 3);
    if (!list.length) return null;
    const rows = list.map((e) => `<div class="cd"><span class="cd-n">${e.days === 0 ? "Hoy" : e.days}</span><span class="cd-t"><b>${esc(e.name)}</b>${e.days > 1 ? "d\xEDas" : e.days === 1 ? "ma\xF1ana" : ""}</span></div>`).join("");
    return `<article class="card card-countdown">
    ${head("Cuenta atr\xE1s")}
    <div class="cd-list">${rows}</div>
  </article>`;
  }
  function cardOrder(now2, sunset, { radar = false } = {}) {
    const base = ["sunset", "boat", "air", "prices", "countdown"];
    const h = now2.getHours();
    const first = [];
    if (sunset && sunset - now2 > 0 && sunset - now2 < 3 * 36e5) first.push("sunset");
    if (h >= 19 || h < 6 || sunset && now2 > sunset) first.push("sunset");
    if ((now2.getDay() === 6 || now2.getDay() === 0 || now2.getDay() === 5) && h >= 7 && h < 14) first.push("boat");
    return [.../* @__PURE__ */ new Set([...radar ? ["radar"] : [], ...first, ...base])];
  }
  function radarCard(summary, frames) {
    const w = radarWords(summary);
    const ticks = frames.map((_, i) => `<i${i === frames.length - 1 ? ' class="on"' : ""}></i>`).join("");
    return `<article class="card card-radar">
    <canvas class="radar-map" aria-hidden="true"></canvas>
    <svg class="radar-coast" aria-hidden="true"></svg>
    <div class="radar-text">
      ${head("Radar de lluvia", '<span class="radar-time"></span>')}
      <p class="card-big">${w.big}</p>
      <p class="card-note">${w.note}</p>
    </div>
    <div class="radar-ticks">${ticks}</div>
    <span class="radar-credit">AEMET</span>
  </article>`;
  }

  // js/coast-valencia.js
  var COAST2 = [[[2.4498, 41.5345], [2.4282, 41.5193], [2.3706, 41.4889], [2.295, 41.4653], [2.2662, 41.4484], [2.241, 41.4214], [2.1906, 41.3572], [2.1618, 41.3268], [2.1294, 41.3032], [2.061, 41.2745], [2.0214, 41.266], [1.953, 41.2609], [1.8846, 41.2474], [1.863, 41.2373], [1.8198, 41.2373], [1.6254, 41.1917], [1.539, 41.1866], [1.287, 41.1157], [1.2186, 41.1039], [1.1934, 41.0752], [1.1826, 41.0634], [1.1502, 41.0701], [1.0962, 41.0701], [1.0566, 41.0651], [1.017, 41.0516], [0.9918, 41.0397], [0.8766, 40.9553], [0.8226, 40.8996], [0.7146, 40.8152], [0.6966, 40.7865], [0.7218, 40.7746], [0.7506, 40.7662], [0.7686, 40.7713], [0.7506, 40.7865], [0.7686, 40.7848], [0.7902, 40.7713], [0.8154, 40.7476], [0.8406, 40.7324], [0.855, 40.7324], [0.873, 40.7274], [0.873, 40.7071], [0.8586, 40.6868], [0.8478, 40.675], [0.783, 40.6615], [0.7578, 40.6429], [0.7074, 40.5838], [0.6786, 40.5652], [0.6462, 40.5568], [0.6174, 40.5534], [0.5922, 40.5821], [0.639, 40.5872], [0.6642, 40.5754], [0.6966, 40.5906], [0.7326, 40.6345], [0.711, 40.6362], [0.6822, 40.6345], [0.5994, 40.6142], [0.5814, 40.6041], [0.5634, 40.5906], [0.549, 40.572], [0.5166, 40.5146], [0.5022, 40.4842], [0.4842, 40.4656], [0.4662, 40.4504], [0.4518, 40.4335], [0.4446, 40.4082], [0.4194, 40.3879], [0.351, 40.2849], [0.3402, 40.2748], [0.3114, 40.2579], [0.3006, 40.2461], [0.2646, 40.209], [0.207, 40.1718], [0.1458, 40.0789], [0.117, 40.057], [0.0666, 40.0317], [0.0414, 40.003], [-18e-4, 39.9354], [-0.027, 39.9016], [-0.0918, 39.8476], [-0.1962, 39.7159], [-0.2034, 39.6804], [-0.2106, 39.6635], [-0.2214, 39.6517], [-0.243, 39.6315], [-0.2574, 39.6163], [-0.2682, 39.5994], [-0.2754, 39.5825], [-0.2826, 39.569], [-0.3114, 39.5335], [-0.3222, 39.5166], [-0.3294, 39.4812], [-0.3258, 39.4305], [-0.3222, 39.3883], [-0.3006, 39.3225], [-0.2394, 39.2161], [-0.2286, 39.1992], [-0.2142, 39.1823], [-0.2286, 39.1755], [-0.243, 39.1671], [-0.2358, 39.1485], [-0.225, 39.1114], [-0.2106, 39.0793], [-0.1854, 39.0422], [-0.1566, 39.0016], [-0.1206, 38.951], [-0.1062, 38.9358], [-0.0702, 38.9138], [-0.0306, 38.8834], [-9e-3, 38.8699], [0.0162, 38.8649], [0.063, 38.8615], [0.1098, 38.8497], [0.153, 38.8311], [0.1854, 38.8041], [0.171, 38.7956], [0.189, 38.7855], [0.2178, 38.7686], [0.2358, 38.7585], [0.2358, 38.7416], [0.2106, 38.7331], [0.1926, 38.7298], [0.1782, 38.7247], [0.1638, 38.7129], [0.1494, 38.6926], [0.1242, 38.6859], [0.1062, 38.6724], [0.0846, 38.6605], [0.0738, 38.6453], [0.081, 38.6318], [0.0594, 38.6352], [0.045, 38.6318], [0.0162, 38.6251], [-0.0162, 38.6251], [-0.0414, 38.6116], [-0.0558, 38.5947], [-0.0558, 38.5812], [-0.0522, 38.5677], [-0.0594, 38.5525], [-0.0738, 38.5406], [-0.0918, 38.5356], [-0.1314, 38.5356], [-0.1782, 38.5271], [-0.2034, 38.5204], [-0.2322, 38.5018], [-0.3294, 38.4697], [-0.3438, 38.4613], [-0.351, 38.4495], [-0.3942, 38.414], [-0.405, 38.3988], [-0.4086, 38.3785], [-0.4122, 38.365], [-0.4446, 38.3633], [-0.459, 38.36], [-0.4698, 38.3515], [-0.4734, 38.3363], [-0.5094, 38.338], [-0.5202, 38.2992], [-0.5058, 38.208], [-0.5166, 38.1962], [-0.5346, 38.1928], [-0.5706, 38.1945], [-0.5922, 38.1894], [-0.6102, 38.1776], [-0.6246, 38.1624], [-0.6354, 38.1455], [-0.639, 38.132], [-0.6462, 38.1168], [-0.6498, 38.0746], [-0.6534, 38.0071], [-0.6534, 37.9902], [-0.6642, 37.98], [-0.6894, 37.9716], [-0.7074, 37.9564], [-0.7182, 37.9429], [-0.7578, 37.8635], [-0.7614, 37.8466], [-0.7578, 37.8061], [-0.7866, 37.823], [-0.8118, 37.7707], [-0.8262, 37.7622], [-0.8478, 37.7555], [-0.855, 37.7419], [-0.8514, 37.7234], [-0.819, 37.6761], [-0.8082, 37.6677], [-0.7794, 37.6508], [-0.7542, 37.6406], [-0.7362, 37.6389], [-0.7254, 37.6508], [-0.7074, 37.6423], [-0.7002, 37.6305], [-0.7182, 37.6102], [-0.7362, 37.6001], [-0.7542, 37.6035], [-0.7902, 37.5917], [-0.8082, 37.5883], [-0.837, 37.5765], [-0.873, 37.5765], [-0.8874, 37.5748], [-0.9018, 37.5697], [-0.9234, 37.5562], [-0.9738, 37.5765], [-1.0062, 37.5815], [-1.071, 37.5832], [-1.089, 37.5815], [-1.1034, 37.5765], [-1.1142, 37.568], [-1.1178, 37.5494], [-1.107, 37.5326], [-1.1358, 37.5376], [-1.1682, 37.5444], [-1.179, 37.5646], [-1.2006, 37.5663], [-1.2294, 37.5765], [-1.2438, 37.5798], [-1.2582, 37.5663], [-1.2906, 37.5579], [-1.323, 37.5613], [-1.3518, 37.5494], [-1.3698, 37.541], [-1.413, 37.5072], [-1.431, 37.4988], [-1.449, 37.4954], [-1.4634, 37.4887], [-1.4742, 37.4768], [-1.4886, 37.4397], [-1.4958, 37.4279], [-1.5138, 37.4329], [-1.5426, 37.4144], [-1.5678, 37.4093], [-1.6182, 37.3924], [-1.6434, 37.3806], [-1.647, 37.3688], [-1.6722, 37.3637], [-1.6866, 37.3367], [-1.6974, 37.3164]], [[1.5246, 38.6774], [1.5642, 38.6909], [1.5822, 38.6757], [1.5822, 38.6538], [1.557, 38.6487], [1.5246, 38.6487], [1.4742, 38.674], [1.4598, 38.6808], [1.4382, 38.6707], [1.413, 38.647], [1.3986, 38.6386], [1.3842, 38.642], [1.3878, 38.6622], [1.3842, 38.6808], [1.395, 38.696], [1.3878, 38.7078], [1.3878, 38.7196], [1.4022, 38.7298], [1.4166, 38.7281], [1.4274, 38.7399], [1.431, 38.7551], [1.485, 38.6943], [1.5246, 38.6774]], [[1.6074, 39.0911], [1.6074, 39.0624], [1.6218, 39.0286], [1.6074, 39.0286], [1.593, 39.0202], [1.5858, 39.0067], [1.5822, 38.9915], [1.5426, 38.9679], [1.5102, 38.9307], [1.4958, 38.9223], [1.4706, 38.9104], [1.4598, 38.9003], [1.449, 38.9088], [1.4274, 38.8969], [1.413, 38.8902], [1.4058, 38.8564], [1.4022, 38.8328], [1.3698, 38.8311], [1.3626, 38.8513], [1.3446, 38.8632], [1.3302, 38.8581], [1.3086, 38.8581], [1.3014, 38.8699], [1.2834, 38.875], [1.2654, 38.8699], [1.2582, 38.8581], [1.2294, 38.875], [1.215, 38.8851], [1.2114, 38.9037], [1.2258, 38.9273], [1.2258, 38.9425], [1.2186, 38.9543], [1.2366, 38.9645], [1.2582, 38.9611], [1.2762, 38.9679], [1.3014, 38.9679], [1.2906, 39.0101], [1.2942, 39.0337], [1.305, 39.0438], [1.3338, 39.0573], [1.3554, 39.0776], [1.3734, 39.0709], [1.3914, 39.0827], [1.4238, 39.0911], [1.449, 39.1013], [1.4778, 39.108], [1.4994, 39.1046], [1.5102, 39.1148], [1.5354, 39.1181], [1.5534, 39.108], [1.5786, 39.1046], [1.5966, 39.0979]], [[-0.7326, 37.747], [-0.7434, 37.7251], [-0.7398, 37.7031], [-0.7254, 37.666], [-0.747, 37.6845], [-0.7506, 37.7132], [-0.7506, 37.7453], [-0.7542, 37.774], [-0.7434, 37.7639], [-0.7362, 37.7538]], [[2.5686, 39.5318], [2.5542, 39.52], [2.5434, 39.493], [2.5218, 39.4727], [2.493, 39.4711], [2.475, 39.4964], [2.4678, 39.5065], [2.4822, 39.5166], [2.4534, 39.5369], [2.439, 39.5251], [2.4246, 39.5369], [2.3994, 39.5251], [2.3814, 39.5285], [2.3742, 39.547], [2.3562, 39.5589], [2.349, 39.5757], [2.3526, 39.596], [2.3562, 39.6112], [2.4282, 39.6467], [2.4498, 39.65], [2.4678, 39.6602], [2.5182, 39.7007], [2.5326, 39.7058], [2.5506, 39.7091], [2.5686, 39.7125], [2.5866, 39.7243]]];

  // js/travel.js
  var MARGIN_MIN = 5;
  function nextOuting(events, now2, hours = 24) {
    var _a2;
    const end = now2.getTime() + hours * 36e5;
    return (_a2 = events.find((e) => !e.allDay && e.start > now2 && e.start.getTime() <= end)) != null ? _a2 : null;
  }
  function leaveAt(start2, minutes, margin = MARGIN_MIN) {
    return new Date(start2.getTime() - (minutes + margin) * 6e4);
  }
  var WALK_KM = 0.8;
  var WALK_M_PER_MIN = 80;
  function tripFor(ev, json) {
    var _a2;
    if (!ev || !json || typeof json.min !== "number" || !json.inicio) return null;
    if (new Date(json.inicio).getTime() !== ev.start.getTime()) return null;
    const min = Math.max(1, Math.round(json.min)), km = typeof json.km === "number" ? json.km : null;
    if (json.modo === "pie") return { min, km, mode: "walk", free: null, map: null };
    if (!json.modo && km != null && km <= WALK_KM) return { min: Math.max(1, Math.round(km * 1e3 / WALK_M_PER_MIN)), km, mode: "walk", free: null, map: null };
    return { min, km, mode: "car", free: typeof json.libre === "number" && json.libre > 0 ? json.libre : null, map: /^data:image\//.test((_a2 = json.mapa) != null ? _a2 : "") ? json.mapa : null };
  }
  function travelLine(ev, trip, now2) {
    if (!ev || now2 >= ev.start) return null;
    if (!trip) return ev.place ? { text: ev.place, state: "place" } : null;
    const leave = leaveAt(ev.start, trip.min);
    const drive = `${trip.min} min ${trip.mode === "walk" ? "andando" : "en coche"}`;
    if (now2 >= leave) return { text: `Sal ya \xB7 ${drive}`, state: "now" };
    if (leave - now2 <= 60 * 6e4) return { text: `Sal a las ${fmtTime(leave)} \xB7 ${drive}`, state: "soon" };
    return { text: `${drive} \xB7 sal a las ${fmtTime(leave)}`, state: "later" };
  }
  var pad22 = (n) => String(n).padStart(2, "0");
  var ymdOf = (d2) => `${d2.getFullYear()}-${pad22(d2.getMonth() + 1)}-${pad22(d2.getDate())}`;
  function dayWord2(ev, now2) {
    const tomorrow = new Date(now2);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return ymdOf(ev.start) === ymdOf(now2) ? "Hoy" : ymdOf(ev.start) === ymdOf(tomorrow) ? "Ma\xF1ana" : `El ${new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(ev.start)}`;
  }
  function afterOuting(events, ev, now2) {
    var _a2;
    if (!ev || ymdOf(ev.start) !== ymdOf(now2)) return null;
    return (_a2 = events.find((e) => e !== ev && !e.allDay && e.start > ev.start && ymdOf(e.start) === ymdOf(ev.start))) != null ? _a2 : null;
  }
  async function fetchTrip(scriptUrl, place) {
    const res = await fetch(`${scriptUrl}?viaje=1&desde=${place.lat.toFixed(4)},${place.lon.toFixed(4)}`, { cache: "no-store" });
    return res.json();
  }
  var DEMO_TRIP_MIN = 25;

  // js/tasks.js
  var LISTS = { compra: "Compra", pared: "Pared" };
  var DEMO = {
    compra: [
      { id: "d1", title: "Leche" },
      { id: "d2", title: "Pan" },
      { id: "d3", title: "Huevos" },
      { id: "d4", title: "Tomates" },
      { id: "d5", title: "Caf\xE9" },
      { id: "d6", title: "Papel de cocina" }
    ],
    pared: [{ id: "d7", title: "Llamar al fontanero" }, { id: "d8", title: "Devolver el paquete de Correos" }]
  };
  function parseTasks(json) {
    if (!json || typeof json.listas !== "object" || json.listas === null) return null;
    const out = {};
    for (const key of Object.keys(LISTS)) {
      const items = Array.isArray(json.listas[key]) ? json.listas[key] : [];
      out[key] = items.map((t) => {
        var _a2, _b2;
        return { id: String((_a2 = t.id) != null ? _a2 : ""), title: String((_b2 = t.titulo) != null ? _b2 : "").trim() };
      }).filter((t) => t.id && t.title);
    }
    return out;
  }
  function visibleItems(items, max) {
    const n = Math.max(0, max);
    return { shown: items.slice(0, n), more: Math.max(0, items.length - n) };
  }
  async function fetchTasks(scriptUrl) {
    const res = await fetch(`${scriptUrl}?tareas=1`, { cache: "no-store" });
    return res.json();
  }
  async function completeTask(scriptUrl, list, id) {
    const res = await fetch(`${scriptUrl}?hecho=${encodeURIComponent(id)}&lista=${encodeURIComponent(list)}`, { cache: "no-store" });
    const j = await res.json();
    return (j == null ? void 0 : j.ok) === true;
  }

  // js/spotify.js
  var API = "https://api.spotify.com/v1/me/player";
  var SHOW_PAUSED_MIN = 10;
  function parsePlaying(json, now2 = Date.now()) {
    var _a2, _b2, _c, _d, _e, _f, _g;
    const item = json == null ? void 0 : json.item;
    if (!item || !item.name) return null;
    const images = (_b2 = (_a2 = item.album) == null ? void 0 : _a2.images) != null ? _b2 : [];
    const art = (_c = [...images].sort((a, b) => {
      var _a3, _b3;
      return ((_a3 = a.width) != null ? _a3 : 0) - ((_b3 = b.width) != null ? _b3 : 0);
    }).find((i) => {
      var _a3;
      return ((_a3 = i.width) != null ? _a3 : 0) >= 120;
    })) != null ? _c : images[0];
    return {
      playing: !!json.is_playing,
      title: item.name,
      artist: ((_d = item.artists) != null ? _d : []).map((a) => a.name).filter(Boolean).join(", "),
      art: (_e = art == null ? void 0 : art.url) != null ? _e : null,
      progress: Math.max(0, (_f = json.progress_ms) != null ? _f : 0),
      duration: Math.max(1, (_g = item.duration_ms) != null ? _g : 1),
      at: now2
    };
  }
  function showStrip(state2, now2 = Date.now(), pausedAt = null) {
    if (!state2) return false;
    if (state2.playing) return true;
    return pausedAt != null && now2 - pausedAt < SHOW_PAUSED_MIN * 6e4;
  }
  function progressAt(state2, now2 = Date.now()) {
    if (!state2) return 0;
    const p = state2.playing ? state2.progress + (now2 - state2.at) : state2.progress;
    return Math.min(1, Math.max(0, p / state2.duration));
  }
  function parseDetails(player, queue, contextName = null) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
    const item = (_b2 = (_a2 = player == null ? void 0 : player.item) != null ? _a2 : queue == null ? void 0 : queue.currently_playing) != null ? _b2 : null;
    const bySize = (imgs) => [...imgs != null ? imgs : []].sort((a, b) => {
      var _a3, _b3;
      return ((_a3 = a.width) != null ? _a3 : 0) - ((_b3 = b.width) != null ? _b3 : 0);
    });
    const big = bySize((_c = item == null ? void 0 : item.album) == null ? void 0 : _c.images).pop();
    const small = (imgs) => {
      var _a3, _b3, _c2;
      const s = bySize(imgs);
      return (_c2 = (_b3 = (_a3 = s.find((i) => {
        var _a4;
        return ((_a4 = i.width) != null ? _a4 : 0) >= 60;
      })) != null ? _a3 : s[0]) == null ? void 0 : _b3.url) != null ? _c2 : null;
    };
    const ctx2 = player == null ? void 0 : player.context;
    const fromName = contextName != null ? contextName : (ctx2 == null ? void 0 : ctx2.type) === "album" ? (_d = item == null ? void 0 : item.album) == null ? void 0 : _d.name : (ctx2 == null ? void 0 : ctx2.type) === "artist" ? (_f = (_e = item == null ? void 0 : item.artists) == null ? void 0 : _e[0]) == null ? void 0 : _f.name : null;
    return {
      artBig: (_g = big == null ? void 0 : big.url) != null ? _g : null,
      album: (_i = (_h = item == null ? void 0 : item.album) == null ? void 0 : _h.name) != null ? _i : null,
      year: ((_j = item == null ? void 0 : item.album) == null ? void 0 : _j.release_date) ? String(item.album.release_date).slice(0, 4) : null,
      device: (_l = (_k = player == null ? void 0 : player.device) == null ? void 0 : _k.name) != null ? _l : null,
      shuffle: !!(player == null ? void 0 : player.shuffle_state),
      from: (ctx2 == null ? void 0 : ctx2.type) ? { type: ctx2.type, name: fromName != null ? fromName : null } : null,
      next: ((_m = queue == null ? void 0 : queue.queue) != null ? _m : []).filter((x) => x == null ? void 0 : x.name).slice(0, 6).map((x) => {
        var _a3, _b3;
        return { title: x.name, artist: ((_a3 = x.artists) != null ? _a3 : []).map((a) => a.name).filter(Boolean).join(", "), art: small((_b3 = x.album) == null ? void 0 : _b3.images) };
      })
    };
  }
  var DEMO2 = { playing: true, title: "Canci\xF3n de ejemplo", artist: "Artista de ejemplo", art: null, progress: 72e3, duration: 214e3 };
  function createSpotify(getScriptUrl) {
    let token = null, expires = 0;
    async function getToken(force = false) {
      var _a2;
      if (!force && token && Date.now() < expires - 6e4) return token;
      const url = getScriptUrl();
      if (!url) throw new Error("sin-script");
      const j = await (await fetch(`${url}?spotify=token`, { cache: "no-store" })).json();
      if (!(j == null ? void 0 : j.access_token)) throw new Error((j == null ? void 0 : j.error) || "sin-conectar");
      token = j.access_token;
      expires = Date.now() + ((_a2 = j.expires_in) != null ? _a2 : 3600) * 1e3;
      return token;
    }
    async function callUrl(method, url, retry = true) {
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${await getToken()}` } });
      if (res.status === 401 && retry) {
        await getToken(true);
        return callUrl(method, url, false);
      }
      return res;
    }
    const call3 = (method, path) => callUrl(method, `${API}${path}`);
    return {
      async nowPlaying() {
        const res = await call3("GET", "/currently-playing");
        if (res.status === 204) return null;
        if (!res.ok) throw new Error(`spotify-${res.status}`);
        return parsePlaying(await res.json());
      },
      /** For the music panel: the big cover, album, device, where it plays from and what comes next. */
      async details() {
        var _a2;
        const [p, q2] = await Promise.all([call3("GET", ""), call3("GET", "/queue")]);
        const player = p.status === 200 ? await p.json() : null;
        const queue = q2.ok ? await q2.json() : null;
        let name = null;
        const ctx2 = player == null ? void 0 : player.context;
        if ((ctx2 == null ? void 0 : ctx2.type) === "playlist" && ctx2.uri) {
          try {
            const r2 = await callUrl("GET", `https://api.spotify.com/v1/playlists/${ctx2.uri.split(":").pop()}?fields=name`);
            if (r2.ok) name = (_a2 = (await r2.json()).name) != null ? _a2 : null;
          } catch {
          }
        }
        return parseDetails(player, queue, name);
      },
      async control(action) {
        var _a2;
        const map = { play: ["PUT", "/play"], pause: ["PUT", "/pause"], next: ["POST", "/next"], prev: ["POST", "/previous"] };
        const [method, path] = (_a2 = map[action]) != null ? _a2 : [];
        if (!method) return false;
        const res = await call3(method, path);
        return res.ok || res.status === 204;
      }
    };
  }

  // js/v2.js
  var TASKS_EVERY = 3e4;
  var TASKS_EVERY_DARK = 5 * 6e4;
  var TASKS_ON_TOUCH = 1e4;
  function tasksDue(lastAt, now2, { dark = false, hidden = false } = {}) {
    if (!lastAt) return true;
    return now2 - lastAt >= (dark || hidden ? TASKS_EVERY_DARK : TASKS_EVERY) - 500;
  }
  var TRIP_EVERY = 10 * 6e4;
  var TRIP_EVERY_SOON = 4 * 6e4;
  var CAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>';
  var BTN = {
    prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="2.4" height="14" rx="1"/><path d="M19 5.8v12.4a.8.8 0 0 1-1.2.7L9 12.7a.8.8 0 0 1 0-1.4l8.8-6.2a.8.8 0 0 1 1.2.7z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.6" y="5" width="2.4" height="14" rx="1"/><path d="M5 5.8v12.4a.8.8 0 0 0 1.2.7l8.8-6.2a.8.8 0 0 0 0-1.4L6.2 5.1A.8.8 0 0 0 5 5.8z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a.9.9 0 0 0 1.4.8l11-7.2a.9.9 0 0 0 0-1.6l-11-7.2A.9.9 0 0 0 7 4.8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>'
  };
  var demoTag = '<span class="tag-demo">ejemplo</span>';
  var NOTE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 17.5V6.2a1 1 0 0 1 .78-.98l9-2A1 1 0 0 1 20 4.2v11.3a3 3 0 1 1-2-2.83V8.04l-7 1.56v7.9A3 3 0 1 1 9 14.67z"/></svg>';
  var DEMO_MODE = typeof location !== "undefined" && /[?&]demo=1(&|$)/.test(location.search);
  function visibilityText(m) {
    if (m == null || !Number.isFinite(m)) return "";
    if (m >= 1e4) return `${Math.round(m / 1e3)} km`;
    if (m >= 1e3) return `${(m / 1e3).toFixed(1).replace(".", ",").replace(",0", "")} km`;
    return `${Math.max(100, Math.round(m / 100) * 100)} m`;
  }
  function createV2(ctx2) {
    const { $: $2, state: state2, now: now2, icon: icon2, weatherKind: weatherKind2, weatherText: weatherText2, escapeHtml: esc6 } = ctx2;
    const v = {
      tasks: null,
      tasksDemo: false,
      tasksOld: false,
      tasksError: null,
      tasksAt: 0,
      tasksBusy: false,
      pending: /* @__PURE__ */ new Map(),
      // ticked off here, not yet confirmed by Google: keep them off the wall
      tripJson: null,
      tripDemo: false,
      tripOld: false,
      song: null,
      songDemo: false,
      pausedAt: null,
      spotifyError: null
    };
    const scriptUrl = () => state2.settings.calendarUrl;
    const spotify = createSpotify(scriptUrl);
    function renderWeather2(f, t) {
      if (!f) return;
      $2("nowTemp").innerHTML = `${Math.round(f.current.temp)}\xB0<small>${esc6(weatherText2(f.current.code))}</small>`;
      const names = ["Hoy", "Ma\xF1ana"];
      $2("days3").innerHTML = f.daily.slice(0, 3).map((d2, i) => {
        var _a2;
        const label = (_a2 = names[i]) != null ? _a2 : new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(d2.date).replace(/^./, (c) => c.toUpperCase());
        const wet = d2.prob >= 30 ? `<span class="wet">${Math.round(d2.prob)} %</span>` : "";
        return `<li><b>${label}</b>${icon2(weatherKind2(d2.code, true))}<span>${Math.round(d2.max)}\xB0</span><span class="lo">${Math.round(d2.min)}\xB0</span>${wet}</li>`;
      }).join("");
      void t;
    }
    function nextEvent(t) {
      return nextOuting(state2.agenda.events, t);
    }
    function shownInNext(t) {
      const ev = nextEvent(t);
      return [ev, afterOuting(state2.agenda.events, ev, t)].filter(Boolean);
    }
    function agendaEvents(events, t) {
      const shown = shownInNext(t);
      return shown.length ? events.filter((e) => !shown.includes(e)) : events;
    }
    const dot4 = (color, cls = "ag-dot") => `<i class="${cls}"${color ? ` style="background:${esc6(color)}"` : ""}></i>`;
    function nextInfo(t = now2()) {
      const ev = nextEvent(t);
      if (!ev) return null;
      let trip = tripFor(ev, v.tripJson);
      let demo = false;
      if (!trip && v.tripDemo) {
        trip = { min: DEMO_TRIP_MIN };
        demo = true;
      }
      const go2 = travelLine(ev, trip, t);
      return { ev, go: go2, demo, place: ev.place && (go2 == null ? void 0 : go2.state) !== "place" ? ev.place : "", after: afterOuting(state2.agenda.events, ev, t) };
    }
    function tripNow(t = now2()) {
      var _a2, _b2, _c, _d;
      let ev = (_b2 = ((_a2 = state2.agenda.events) != null ? _a2 : []).find((e) => !e.allDay && e.start > t && tripFor(e, v.tripJson))) != null ? _b2 : null;
      let trip = ev ? tripFor(ev, v.tripJson) : null;
      if (!trip && v.tripDemo) {
        ev = nextEvent(t);
        trip = ev ? { min: DEMO_TRIP_MIN, km: null, mode: "car", free: null, map: null } : null;
      }
      return trip ? { ...trip, ev, start: ev.start, text: (_d = (_c = travelLine(ev, trip, t)) == null ? void 0 : _c.text) != null ? _d : "" } : null;
    }
    function renderNext(t = now2()) {
      const el = $2("next");
      if (!scriptUrl()) {
        el.innerHTML = "";
        return;
      }
      const info = nextInfo(t);
      if (!info) {
        el.innerHTML = state2.agenda.at ? '<p class="next-label">Pr\xF3ximo</p><p class="next-empty">Nada en el calendario en las pr\xF3ximas 24 horas.</p>' : "";
        return;
      }
      const { ev, go: go2, demo, after } = info;
      const place = info.place ? esc6(info.place) : "";
      el.innerHTML = `<p class="next-label">Pr\xF3ximo \xB7 ${dayWord2(ev, t).toLowerCase()}</p>
      <p class="next-main">${dot4(ev.color, "next-dot")}<span class="next-time">${fmtTime(ev.start)}</span><span class="next-title">${esc6(ev.title)}</span></p>
      ${place ? `<p class="next-when">${place}</p>` : ""}
      ${go2 ? `<p class="next-go go-${go2.state}">${go2.state === "place" ? "" : CAR}<span>${esc6(go2.text)}</span>${demo ? demoTag : ""}</p>` : ""}
      ${after ? `<p class="next-after"><span class="next-after-label">Despu\xE9s</span>${dot4(after.color)}<span class="next-after-time">${fmtTime(after.start)}</span><span class="next-after-title">${esc6(after.title)}</span></p>` : ""}`;
    }
    async function refreshTrip() {
      var _a2;
      if (!scriptUrl()) return;
      try {
        const j = await fetchTrip(scriptUrl(), state2.settings.place);
        const knows = j && ("min" in j || "evento" in j || j.error === "sin-ruta" || j.error === "sin-origen");
        v.tripOld = !knows;
        v.tripDemo = !knows && DEMO_MODE;
        v.tripJson = knows ? j : null;
      } catch {
        v.tripDemo = !v.tripJson && DEMO_MODE;
      }
      renderNext();
      (_a2 = ctx2.changed) == null ? void 0 : _a2.call(ctx2);
    }
    function listHtml(key, items, max) {
      const name = key === "compra" ? "Compra" : "Pared";
      const { shown, more } = visibleItems(items, max);
      const head2 = `<p class="list-head">${name}${items.length ? ` <b>${items.length}</b>` : ""}${v.tasksDemo ? demoTag : ""}</p>`;
      if (!items.length) {
        const hint = key === "compra" ? "Vac\xEDa. Dile a Siri: \xABApunta en la compra\xBB." : "Sin notas. Dile a Siri: \xABApunta en la pared\xBB.";
        return `${head2}<p class="list-empty">${hint}</p>`;
      }
      return `${head2}<ul>${shown.map((i) => `<li data-id="${esc6(i.id)}"><i></i><span>${esc6(i.title)}</span></li>`).join("")}</ul>${more ? `<p class="list-more">y ${more} m\xE1s</p>` : ""}`;
    }
    function renderLists() {
      var _a2, _b2;
      const data = (_a2 = v.tasks) != null ? _a2 : v.tasksDemo ? DEMO : null;
      const box = $2("lists");
      if (!data) {
        box.hidden = true;
        $2("listCompra").innerHTML = "";
        $2("listPared").innerHTML = "";
        return;
      }
      box.hidden = false;
      const fits = (c, p) => {
        $2("listCompra").innerHTML = listHtml("compra", data.compra, c);
        $2("listPared").innerHTML = listHtml("pared", data.pared, p);
        return box.scrollHeight <= box.clientHeight + 1;
      };
      let best = null;
      for (let p = Math.min(data.pared.length, 3); p >= Math.min(1, data.pared.length); p--) {
        for (let c = data.compra.length; c >= Math.min(1, data.compra.length); c--) {
          if (!fits(c, p)) continue;
          const score = (c + p) * 10 + c;
          if (!best || score > best.score) best = { c, p, score };
          break;
        }
      }
      const pick3 = best != null ? best : { c: Math.min(1, data.compra.length), p: Math.min(1, data.pared.length) };
      fits(pick3.c, pick3.p);
      (_b2 = ctx2.changed) == null ? void 0 : _b2.call(ctx2);
    }
    async function refreshTasks() {
      if (!scriptUrl()) {
        renderLists();
        return;
      }
      if (v.tasksBusy) return;
      v.tasksBusy = true;
      v.tasksAt = Date.now();
      try {
        const parsed = withoutPending(parseTasks(await fetchTasks(scriptUrl())));
        v.tasksOld = !parsed;
        v.tasksDemo = !parsed && DEMO_MODE;
        v.tasks = parsed;
        v.tasksError = null;
      } catch (e) {
        v.tasksError = e.message || String(e);
        if (!v.tasks) v.tasksDemo = DEMO_MODE;
      } finally {
        v.tasksBusy = false;
      }
      renderLists();
    }
    function withoutPending(lists2) {
      if (!lists2 || !v.pending.size) return lists2;
      const t = Date.now();
      for (const [id, until] of v.pending) if (until < t) v.pending.delete(id);
      const out = {};
      for (const key of Object.keys(lists2)) out[key] = lists2[key].filter((i) => !v.pending.has(i.id));
      return out;
    }
    function tasksTick() {
      if (tasksDue(v.tasksAt, Date.now(), { dark: ctx2.isDark(), hidden: document.hidden })) refreshTasks();
    }
    function onListTap(e) {
      const li = e.target.closest("li[data-id]");
      if (!li || li.classList.contains("done")) return;
      const key = li.closest(".list").dataset.list;
      const id = li.dataset.id;
      v.pending.set(id, Date.now() + 2 * 6e4);
      li.classList.add("done");
      setTimeout(() => li.classList.add("leaving"), 700);
      setTimeout(() => completeItem(key, id), 1150);
    }
    async function completeItem(key, id) {
      var _a2;
      v.pending.set(id, Date.now() + 2 * 6e4);
      const source = (_a2 = v.tasks) != null ? _a2 : DEMO;
      const before = source[key];
      source[key] = before.filter((i) => i.id !== id);
      renderLists();
      if (v.tasks && !v.tasksDemo) {
        let ok = false;
        try {
          ok = await completeTask(scriptUrl(), key, id);
        } catch {
          ok = false;
        }
        if (!ok) {
          v.pending.delete(id);
          source[key] = before;
          renderLists();
        } else setTimeout(() => v.pending.delete(id), 6e4);
      }
    }
    const listData = () => {
      var _a2;
      return (_a2 = v.tasks) != null ? _a2 : v.tasksDemo ? DEMO : null;
    };
    function renderMusic(t = Date.now()) {
      const strip3 = $2("music");
      const song = v.song;
      const visible = v.songDemo ? !!song : showStrip(song, t, v.pausedAt);
      strip3.hidden = !visible;
      if (!visible) return;
      $2("musicTitle").innerHTML = `${esc6(song.title)}${v.songDemo ? demoTag : ""}`;
      $2("musicArtist").textContent = song.artist;
      $2("musicArt").style.backgroundImage = song.art ? `url("${song.art}")` : "";
      $2("musicToggle").innerHTML = song.playing ? BTN.pause : BTN.play;
      $2("musicToggle").setAttribute("aria-label", song.playing ? "Pausar" : "Reproducir");
      $2("musicBar").style.width = `${(progressAt(song, t) * 100).toFixed(2)}%`;
    }
    function nightMusicHtml() {
      const s = v.song;
      if (!s || !s.playing) return "";
      const artist = s.artist ? ` \xB7 ${esc6(s.artist)}` : "";
      return `<span class="nl-music">${NOTE}<span><b>${esc6(s.title)}</b>${artist}</span></span>`;
    }
    let pollTimer = 0, nightKey = "";
    async function pollSpotify() {
      var _a2, _b2, _c, _d;
      clearTimeout(pollTimer);
      let wait = 2e4;
      const dark = ctx2.isDark();
      if (document.hidden) {
        wait = 3e4;
      } else if (scriptUrl()) {
        try {
          const song = await spotify.nowPlaying();
          if (((_a2 = v.song) == null ? void 0 : _a2.playing) && song && !song.playing) v.pausedAt = Date.now();
          if (song == null ? void 0 : song.playing) v.pausedAt = null;
          v.song = song;
          v.songDemo = false;
          v.spotifyError = null;
          wait = (song == null ? void 0 : song.playing) ? dark ? 1e4 : 5e3 : dark ? 3e4 : 2e4;
        } catch (e) {
          v.spotifyError = e.message || String(e);
          if (DEMO_MODE && (!v.song || v.songDemo)) {
            v.songDemo = true;
            v.song = (_b2 = v.song) != null ? _b2 : { ...DEMO2, at: Date.now() };
          }
          wait = 6e4;
        }
        renderMusic();
        const key = nightMusicHtml();
        if (key !== nightKey) {
          nightKey = key;
          if (dark) (_c = ctx2.renderNight) == null ? void 0 : _c.call(ctx2);
          (_d = ctx2.changed) == null ? void 0 : _d.call(ctx2);
        }
      }
      pollTimer = setTimeout(pollSpotify, wait);
    }
    async function onMusicTap(e) {
      const btn = e.target.closest("button[data-act]");
      if (!btn || !v.song) return;
      musicAction(btn.dataset.act);
    }
    async function musicAction(which) {
      var _a2, _b2;
      if (!v.song) return;
      const act = which === "toggle" ? v.song.playing ? "pause" : "play" : which;
      if (v.songDemo) {
        if (act === "pause" || act === "play") v.song = { ...v.song, playing: act === "play", progress: progressAt(v.song) * v.song.duration, at: Date.now() };
        else v.song = { ...v.song, progress: 0, at: Date.now() };
        renderMusic();
        (_a2 = ctx2.changed) == null ? void 0 : _a2.call(ctx2);
        return;
      }
      if (act === "pause" || act === "play") {
        v.song = { ...v.song, playing: act === "play", progress: progressAt(v.song) * v.song.duration, at: Date.now() };
        if (act === "pause") v.pausedAt = Date.now();
        renderMusic();
        (_b2 = ctx2.changed) == null ? void 0 : _b2.call(ctx2);
      }
      try {
        await spotify.control(act);
      } catch (err) {
        v.spotifyError = err.message;
      }
      setTimeout(pollSpotify, 500);
    }
    function renderSunLine(t = now2()) {
      const rise = $2("rise"), set = $2("set");
      const m = moonPhase(t);
      rise.innerHTML = `<span>${esc6(rise.textContent)}</span><span class="sun-extra">${moonIcon(m.fraction)}${m.name} \xB7 ${Math.round(m.illumination * 100)} %</span>`;
      const s = state2.forecast ? sunsetFor(state2.forecast, t) : null;
      if (!s) return;
      const dots2 = [0, 1, 2, 3].map((i) => `<i class="${i < s.score ? "on" : ""}"></i>`).join("");
      const vis = visibilityText(s.visibility);
      set.innerHTML = `<span>${esc6(set.textContent)}</span><span class="sun-extra">${s.tomorrow ? "Ma\xF1ana \xB7 " : ""}${vis ? `Visibilidad ${vis} \xB7 ` : ""}<span class="score" role="img" aria-label="Puesta de sol: ${s.score} de 4">${dots2}</span></span>`;
    }
    function status() {
      var _a2;
      const old = "falta actualizar el script";
      const evs = (_a2 = state2.agenda.events) != null ? _a2 : [];
      const colours = !evs.length ? "\u2014" : evs.some((e) => e.sendsOwnColor) ? "los del evento" : `los del calendario (${old})`;
      const tasks = v.tasks ? "conectadas" : v.tasksOld ? old : v.tasksError ? `error ${v.tasksError}` : "\u2014";
      const trip = v.tripJson ? "conectado" : v.tripOld ? old : "\u2014";
      const music2 = v.song && !v.songDemo ? "conectado" : v.spotifyError === "sin-conectar" ? "sin conectar" : v.spotifyError ? `error ${v.spotifyError}` : "\u2014";
      return `Compra y Pared: ${tasks}.<br>Tiempo en coche: ${trip}.<br>Spotify: ${music2}.<br>Colores de la agenda: ${colours}.`;
    }
    function start2() {
      const wall = $2("wall"), side = document.querySelector(".side");
      wall.insertBefore($2("agenda"), $2("next").nextSibling);
      side.insertBefore($2("lists"), side.firstChild);
      side.appendChild($2("music"));
      if ("ResizeObserver" in window) {
        let queued = false;
        const sizes = /* @__PURE__ */ new Map();
        const ro = new ResizeObserver((entries) => {
          let changed2 = false;
          for (const e of entries) {
            const h = Math.round(e.contentRect.height);
            if (sizes.get(e.target) !== h) {
              sizes.set(e.target, h);
              changed2 = true;
            }
          }
          if (!changed2 || queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            ctx2.renderAgenda();
            renderLists();
          });
        });
        ro.observe($2("lists"));
        ro.observe($2("agenda"));
      }
      requestAnimationFrame(() => {
        ctx2.renderAgenda();
        renderLists();
      });
      $2("lists").addEventListener("click", onListTap);
      $2("music").addEventListener("click", onMusicTap);
      document.querySelectorAll('#music button[data-act="prev"], #music button[data-act="next"]').forEach((b) => {
        b.innerHTML = BTN[b.dataset.act];
      });
      $2("spotifyConnect").addEventListener("click", () => {
        if (scriptUrl()) window.wallOpenPage(`${scriptUrl()}?spotify=conectar`);
      });
      refreshTasks();
      refreshTrip();
      pollSpotify();
      setInterval(tasksTick, 5e3);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) tasksTick();
      });
      document.addEventListener("pointerdown", () => {
        if (Date.now() - v.tasksAt > TASKS_ON_TOUCH) refreshTasks();
      }, true);
      let tripAt = Date.now();
      setInterval(() => {
        const next = nextEvent(now2()), soon = next && next.start - now2() < 90 * 6e4 && !document.hidden && !ctx2.isDark();
        if (Date.now() - tripAt >= (soon ? TRIP_EVERY_SOON : TRIP_EVERY) - 500) {
          tripAt = Date.now();
          refreshTrip();
        }
      }, 6e4);
      setInterval(() => renderMusic(), 1e3);
      setInterval(() => renderNext(), 3e4);
      addEventListener("resize", () => {
        ctx2.renderAgenda();
        renderLists();
      });
    }
    const songNow = () => v.songDemo ? v.song : showStrip(v.song, Date.now(), v.pausedAt) ? v.song : null;
    const musicDetails = () => v.songDemo ? Promise.resolve(null) : spotify.details();
    return { start: start2, renderWeather: renderWeather2, renderNext, renderSunLine, nightMusicHtml, nextInfo, tripNow, completeItem, listData, musicAction, songNow, progressAt, agendaEvents, renderLists, status, state: v, refreshTasks, refreshTrip, pollSpotify, musicDetails };
  }

  // js/horizon.js
  var RAD3 = Math.PI / 180;
  function sunAltitude(date, lat, lon) {
    const s = sunPosition(date);
    const v = Math.sin(lat * RAD3) * Math.sin(s.lat * RAD3) + Math.cos(lat * RAD3) * Math.cos(s.lat * RAD3) * Math.cos((lon - s.lon) * RAD3);
    return Math.asin(Math.max(-1, Math.min(1, v))) / RAD3;
  }
  function moonAltitude(date, lat, lon) {
    const d2 = date.getTime() / 864e5 - 0.5 + 2440588 - 2451545;
    const e = RAD3 * 23.4397;
    const L = RAD3 * (218.316 + 13.176396 * d2), M = RAD3 * (134.963 + 13.064993 * d2), F = RAD3 * (93.272 + 13.22935 * d2);
    const l = L + RAD3 * 6.289 * Math.sin(M), b = RAD3 * 5.128 * Math.sin(F);
    const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
    const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
    const H5 = RAD3 * (280.16 + 360.9856235 * d2) + lon * RAD3 - ra;
    const phi = lat * RAD3;
    return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H5)) / RAD3;
  }
  function horizonWindow(now2, { before = 2, span = 15 } = {}) {
    const from = new Date(now2.getTime() - before * 36e5);
    return { from, to: new Date(from.getTime() + span * 36e5), span };
  }
  function skyMood(code, sunAlt, morning) {
    const k = code == null ? "partly" : weatherKind(code, true);
    const weather2 = k === "sun" ? "clear" : k === "partly" ? "partly" : k;
    const light = sunAlt > 6 ? "day" : sunAlt > -6 ? morning ? "dawn" : "dusk" : "night";
    return { weather: weather2, light };
  }
  var WEEKDAY = ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"];
  var sameDay3 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  function weekRow(forecast, now2, count = 7) {
    var _a2;
    const days2 = ((_a2 = forecast == null ? void 0 : forecast.daily) != null ? _a2 : []).filter((x) => x.date >= new Date(now2.getFullYear(), now2.getMonth(), now2.getDate()));
    return days2.slice(0, count).map((x) => ({
      label: sameDay3(x.date, now2) ? "Hoy" : WEEKDAY[x.date.getDay()],
      kind: weatherKind(x.code, true),
      max: x.max,
      min: x.min,
      prob: x.prob >= 30 ? x.prob : null
    }));
  }
  function airLine(air, forecast, now2) {
    var _a2, _b2, _c, _d, _e;
    const aqi = (_a2 = air == null ? void 0 : air.european_aqi) != null ? _a2 : 0;
    if (aqi > 80) return `Calidad del aire ${aqiLabel(aqi).toLowerCase()} hoy`;
    const uv = Math.round((_d = (_c = ((_b2 = forecast == null ? void 0 : forecast.daily) != null ? _b2 : []).find((x) => sameDay3(x.date, now2))) == null ? void 0 : _c.uvMax) != null ? _d : 0);
    if (uv >= 6) {
      const win = uvWindow(forecast == null ? void 0 : forecast.hourly, now2);
      return `UV ${uv} hoy${win ? `, ${win.replace("\u2013", " a ")}` : ""}: ponte crema`;
    }
    const p = pollenSummary(air);
    if (((_e = p == null ? void 0 : p.value) != null ? _e : 0) >= 100) return `Mucho polen de ${p.name.toLowerCase()} hoy`;
    return null;
  }

  // js/action.js
  var H = 36e5;
  var sameDay4 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var strip = (s) => String(s != null ? s : "").replace(/\.$/, "");
  var short = (s, n = 22) => s.length > n ? `${s.slice(0, n - 1).trimEnd()}\u2026` : s;
  var sailingDay = (t) => (t.getDay() === 5 || t.getDay() === 6) && t.getMonth() >= 2 && t.getMonth() <= 9;
  function modeAt(t) {
    const h = t.getHours();
    return h >= 5 && h < 13 ? "manana" : "tarde";
  }
  function rainBetween(f, from, to) {
    if (!(f == null ? void 0 : f.hourly)) return false;
    const start2 = new Date(from);
    start2.setMinutes(0, 0, 0);
    return f.hourly.some((h) => {
      var _a2, _b2;
      return h.time >= start2 && h.time <= to && (((_a2 = h.prob) != null ? _a2 : 0) >= 50 || ((_b2 = h.precip) != null ? _b2 : 0) >= 0.3);
    });
  }
  function rainNow(f, t) {
    const r2 = rainOutlook(f, t);
    let m = r2.match(/^Está lloviendo\. Parará hacia las (\d{1,2}:\d\d)/);
    if (m) return `Llueve hasta las ${m[1]}: si sales, paraguas`;
    if (r2.startsWith("Est\xE1 lloviendo")) return "Est\xE1 lloviendo: si sales, paraguas";
    m = r2.match(/^Empezará a llover en unos (\d+) min/);
    if (m) return `Llover\xE1 en unos ${m[1]} min: si sales, paraguas`;
    return null;
  }
  function actionFor({ t, forecast: f = null, warnings = [], next = null, prices = [], sea: sea2 = null, lists: lists2 = null, events = [] }) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k;
    const mode = modeAt(t);
    const h = t.getHours() + t.getMinutes() / 60;
    const soon = (w, hours) => w.from.getTime() <= t.getTime() + hours * H;
    const serious = warnings.find((w) => w.rank >= 3 && (!w.coastal || w.rank >= 4) && soon(w, 12));
    if (serious) return { kind: "warning", tone: serious.rank >= 4 || serious.from <= t ? "now" : "soon", icon: "alert", text: warningText(serious, t) };
    const go2 = next == null ? void 0 : next.go;
    const ev = next == null ? void 0 : next.ev;
    const wet = ev && rainBetween(f, t, new Date((_c = (_b2 = (_a2 = ev.end) == null ? void 0 : _a2.getTime) == null ? void 0 : _b2.call(_a2)) != null ? _c : ev.start.getTime() + H));
    const drive = (_e = (_d = go2 == null ? void 0 : go2.text) == null ? void 0 : _d.match(/(\d+ min (?:en coche|andando))/)) == null ? void 0 : _e[1];
    if ((go2 == null ? void 0 : go2.state) === "now") return { kind: "go", tone: "now", icon: wet ? "umbrella" : "car", text: `Sal ya \xB7 ${wet ? "coge paraguas" : drive}` };
    if ((go2 == null ? void 0 : go2.state) === "soon") {
      const at = (_f = go2.text.match(/Sal a las (\d{1,2}:\d\d)/)) == null ? void 0 : _f[1];
      return { kind: "go", tone: "soon", icon: wet ? "umbrella" : "car", text: `Sal a las ${at} \xB7 ${wet ? "coge paraguas" : drive}` };
    }
    const due = events.find((e) => !e.allDay && e.end - e.start <= 30 * 6e4 && e.start - t <= 10 * 6e4 && t - e.start <= 15 * 6e4);
    if (due) return { kind: "reminder", tone: "soon", icon: "bell", text: due.title };
    const mild = warnings.find((w) => w.rank === 2 && !w.coastal && soon(w, 6));
    if (mild) return { kind: "warning", tone: "soon", icon: "alert", text: warningText(mild, t) };
    if (f) {
      const r2 = rainNow(f, t);
      if (r2) return { kind: "rain", tone: "rain", icon: "umbrella", text: r2 };
    }
    const later = (go2 == null ? void 0 : go2.state) === "later" && ev && sameDay4(ev.start, t) && ev.start - t <= 3 * H ? { kind: "go", tone: "plain", icon: wet ? "umbrella" : "car", text: `${short(ev.title)}: sal a las ${(_g = go2.text.match(/sal a las (\d{1,2}:\d\d)/)) == null ? void 0 : _g[1]}${wet ? " con paraguas" : ""}` } : null;
    const advice = f ? strip(adviceLine(f, t)) : "";
    const adviceAction = advice ? { kind: "advice", tone: /paraguas/i.test(advice) ? "rain" : "plain", icon: /paraguas/i.test(advice) ? "umbrella" : "shirt", text: advice } : null;
    if (mode === "manana") return (_h = later != null ? later : adviceAction) != null ? _h : null;
    if (later) return later;
    const tomorrow = new Date(t);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (h >= 17 && sailingDay(t) && (sea2 == null ? void 0 : sea2.which) === "Ma\xF1ana" && sea2.level === "verde") {
      return { kind: "sea", tone: "good", icon: "boat", text: "Ma\xF1ana buen d\xEDa para navegar" };
    }
    if (h >= 19) {
      const tw = (_i = f == null ? void 0 : f.daily) == null ? void 0 : _i.find((d2) => sameDay4(d2.date, tomorrow));
      if (((_j = tw == null ? void 0 : tw.prob) != null ? _j : 0) >= 60) {
        const first = events.find((e) => !e.allDay && sameDay4(e.start, tomorrow));
        const early = first && first.start.getHours() < 12 ? ` para las ${fmtTime(first.start)}` : "";
        return { kind: "tomorrow", tone: "rain", icon: "umbrella", text: `Ma\xF1ana llueve: paraguas a mano${early}` };
      }
    }
    const compra = (_k = lists2 == null ? void 0 : lists2.compra) != null ? _k : [];
    if (h >= 16 && h < 21 && compra.length) {
      const names = compra.slice(0, 2).map((i) => i.title.toLowerCase());
      const rest = compra.length - names.length;
      return { kind: "shop", tone: "plain", icon: "cart", text: `Compra pendiente: ${names.join(rest ? ", " : " y ")}${rest ? ` y ${rest} m\xE1s` : ""}` };
    }
    return adviceAction;
  }
  var wrap2 = (inner) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  var ICONS2 = {
    umbrella: wrap2('<path d="M4 15a12 12 0 0 1 24 0z"/><path d="M16 15v10a3 3 0 0 1-6 0"/><path d="M16 3v2"/>'),
    car: wrap2('<path d="M6.5 21v-6l2.6-6.2A2 2 0 0 1 11 7.5h10a2 2 0 0 1 1.9 1.3L25.5 15v6"/><path d="M4.5 21h23v3.5h-23z"/><circle cx="10" cy="17.5" r="1.2"/><circle cx="22" cy="17.5" r="1.2"/>'),
    alert: wrap2('<path d="M16 4 29 27H3z"/><path d="M16 12v7M16 23h.01"/>'),
    bolt: wrap2('<path d="M18 3 7 18h8l-2 11 12-16h-8z"/>'),
    boat: wrap2('<path d="M16 4v18M16 5l9 15h-9M16 9l-7 11h7"/><path d="M4 24h24l-3 4H7z"/>'),
    calendar: wrap2('<rect x="5" y="7" width="22" height="20" rx="2.5"/><path d="M5 13h22M11 4v6M21 4v6"/>'),
    cart: wrap2('<path d="M3 5h4l3 15h14l3-10H8.5"/><circle cx="12" cy="25.5" r="1.8"/><circle cx="22" cy="25.5" r="1.8"/>'),
    shirt: wrap2('<path d="M11 4 5 7l-2 7 4 1.5V28h18V15.5L29 14l-2-7-6-3a5 5 0 0 1-10 0z"/>'),
    bell: wrap2('<path d="M13 25a3 3 0 0 0 6 0"/><path d="M8 22h16c-1.6-1.6-2.4-3.6-2.4-6v-2.6A5.6 5.6 0 0 0 16 7.8a5.6 5.6 0 0 0-5.6 5.6V16c0 2.4-.8 4.4-2.4 6z"/><path d="M16 4.5v3.3"/>')
  };
  var actionIcon = (name) => {
    var _a2;
    return (_a2 = ICONS2[name]) != null ? _a2 : "";
  };

  // js/v3.js
  var esc2 = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var sameDay5 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var ymd3 = (d2) => `${d2.getFullYear()}-${String(d2.getMonth() + 1).padStart(2, "0")}-${String(d2.getDate()).padStart(2, "0")}`;
  var comma2 = (n) => String(n).replace(".", ",");
  var euro2 = (v) => v.toFixed(2).replace(".", ",");
  var dot2 = (color, cls = "v3-dot") => `<i class="${cls}"${color ? ` style="background:${esc2(color)}"` : ""}></i>`;
  var CAR2 = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>';
  var BTN2 = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 9 12l9 7zM6 5h2v14H6z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l9 7-9 7zM16 5h2v14h-2z"/></svg>'
  };
  var SKY = {
    day: {
      clear: ["#2a5d92", "#4d84b7", "#a6c6dd"],
      cloud: ["#4f6276", "#73879a", "#a5b3bf"],
      wet: ["#36434f", "#4e5e6d", "#7d8b97"],
      storm: ["#232b35", "#38434f", "#5b6672"],
      fog: ["#7f8c97", "#9eaab3", "#c0c8ce"],
      snow: ["#6f8295", "#9aabb9", "#d0d9e0"]
    },
    dawn: {
      clear: ["#22325e", "#7a6a93", "#f2b98a"],
      cloud: ["#343e55", "#6a6a7e", "#b89a8c"],
      wet: ["#2b333f", "#4b505e", "#86766e"],
      storm: ["#1d232d", "#353a47", "#5f5a5e"],
      fog: ["#5d6674", "#8a8f99", "#c4b6aa"]
    },
    dusk: {
      clear: ["#1c2a55", "#7a5a86", "#f09a5e"],
      cloud: ["#2f3850", "#655e77", "#b98c74"],
      wet: ["#29303c", "#4a4c5a", "#8a6e62"],
      storm: ["#1b2029", "#33363f", "#5e5250"],
      fog: ["#535b68", "#82818b", "#bba08e"]
    },
    night: {
      clear: ["#060b18", "#0c1630", "#1c2b4a"],
      cloud: ["#0d121b", "#161e2a", "#26303f"],
      wet: ["#0a0f16", "#131a24", "#202935"],
      storm: ["#080b10", "#10151d", "#1b222c"],
      fog: ["#141a22", "#212934", "#333c47"],
      snow: ["#111824", "#1e2735", "#323d4d"]
    }
  };
  var GROUP = { clear: "clear", partly: "clear", cloud: "cloud", rain: "wet", storm: "storm", fog: "fog", snow: "snow" };
  var skyColours = ({ weather: weather2, light }) => {
    var _a2;
    return (_a2 = SKY[light][GROUP[weather2]]) != null ? _a2 : SKY[light].cloud;
  };
  var VEIL = { clear: 1, partly: 0.85, cloud: 0.45, fog: 0.4, rain: 0.32, storm: 0.25, snow: 0.4 };
  function scatter(n, seed, w, h) {
    const out = [];
    let s = seed;
    const rnd = () => {
      s = s * 16807 % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < n; i++) out.push([rnd() * w, rnd() * h, rnd()]);
    return out;
  }
  var tile = (svg) => `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
  var RAIN_TILE = tile('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">' + [[8, 4], [44, 30], [82, 10], [104, 56], [20, 64], [62, 76], [96, 100], [36, 104], [70, 44], [6, 92]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 18}" stroke="rgba(214,228,242,0.36)" stroke-width="1.3" stroke-linecap="round"/>`).join("") + "</svg>");
  var SNOW_TILE = tile('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140">' + [[12, 8], [60, 30], [110, 14], [30, 64], [90, 70], [130, 96], [52, 110], [8, 126], [100, 128], [76, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.3}" fill="rgba(255,255,255,0.8)"/>`).join("") + "</svg>");
  function createV3(ctx2) {
    const { $: $2, state: state2, now: now2, v2: v22, marina: marina2 } = ctx2;
    const root = $2("v3");
    root.hidden = false;
    let queued = 0, fxKey = "";
    const glance = !!ctx2.glance;
    let action = null;
    if (glance) root.classList.add("v4");
    const place = () => state2.settings.place;
    const scriptUrl = () => state2.settings.calendarUrl;
    const on = () => {
      var _a2;
      return (_a2 = state2.settings.cards) != null ? _a2 : {};
    };
    function layout() {
      const W = root.clientWidth || innerWidth, H5 = root.clientHeight || innerHeight;
      const portrait = H5 > W;
      const hz = Math.round(portrait ? H5 * (glance ? 0.55 : 0.52) : H5 * 0.617);
      root.style.setProperty("--hz", `${hz}px`);
      root.classList.toggle("portrait", portrait);
      return { W, H: H5, hz, portrait, pad: portrait ? 34 : 50, span: portrait ? 12 : 15 };
    }
    function renderFx(g, mood) {
      const [top, mid2, bottom] = skyColours(mood);
      $2("v3Sky").style.background = `linear-gradient(${top} 0%, ${mid2} 50%, ${bottom} 100%)`;
      root.dataset.light = mood.light;
      root.dataset.weather = mood.weather;
      const key = `${mood.weather}-${mood.light}-${g.W}x${g.hz}`;
      if (key === fxKey) return;
      fxKey = key;
      const { W, hz } = g;
      const night = mood.light === "night";
      const dim = night || mood.light === "dusk" || mood.light === "dawn";
      let html = "";
      if (night && (mood.weather === "clear" || mood.weather === "partly")) {
        const stars = scatter(170, 7, W, hz - 30).map(([x, y, r2], i) => {
          const size = r2 > 0.93 ? 1.6 : r2 > 0.6 ? 1.1 : 0.75;
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size}" fill="#fff" opacity="${(0.25 + r2 * 0.6).toFixed(2)}"${i % 23 === 0 ? ' class="tw"' : ""}/>`;
        }).join("");
        html += `<svg class="v3-stars" width="${W}" height="${hz}" aria-hidden="true">${stars}</svg>`;
      }
      const clouds = { partly: [4, 0.22], cloud: [7, 0.3], rain: [6, 0.5], storm: [6, 0.6], snow: [6, 0.32], fog: [3, 0.25] }[mood.weather];
      if (clouds) {
        const [n, alpha] = clouds;
        const heavy = mood.weather === "rain" || mood.weather === "storm";
        const colour = heavy ? night ? "#05080c" : "#1e2832" : night ? "#8a99b0" : dim ? "#f1d9c8" : "#ffffff";
        const a = heavy ? alpha : night ? alpha * 0.35 : alpha;
        const layer = (seed, cls) => `<svg class="v3-clouds ${cls}" width="${W + 160}" height="${hz}" aria-hidden="true"><defs><radialGradient id="v3c${seed}"><stop offset="0" stop-color="${colour}" stop-opacity="${a.toFixed(2)}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient></defs>` + scatter(n, seed, W + 160, hz * 0.85).map(([x, y, r2]) => {
          const rx = (heavy ? 260 : 150) + r2 * 160, ry = rx * (0.22 + r2 * 0.08);
          return `<ellipse cx="${x.toFixed(0)}" cy="${(y + 30).toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="url(#v3c${seed})"/>`;
        }).join("") + "</svg>";
        html += layer(11, "slow") + layer(29, "fast");
      }
      if (mood.weather === "fog") html += '<div class="v3-fog one"></div><div class="v3-fog two"></div><div class="v3-fog three"></div>';
      if (mood.weather === "rain" || mood.weather === "storm") html += `<div class="v3-rain" style="background-image:${RAIN_TILE}"></div>`;
      if (mood.weather === "storm") html += '<div class="v3-flash"></div>';
      if (mood.weather === "snow") html += `<div class="v3-snow" style="background-image:${SNOW_TILE}"></div>`;
      $2("v3Fx").innerHTML = html;
    }
    function renderScene(g, t, mood) {
      var _a2, _b2, _c, _d;
      const f = state2.forecast;
      const { W, hz, pad: pad8, span } = g;
      const { from, to } = horizonWindow(t, { span });
      const sea2 = on().boat ? boatSummary(state2.extras.boat, t, parseWarnings(state2.warnings.json, t), state2.forecast) : null;
      const boatW = sea2 ? g.portrait ? 104 : 124 : 0;
      const padR = sea2 ? boatW + 26 : pad8;
      const x = (d2) => pad8 + (d2 - from) / (to - from) * (W - pad8 - padR);
      const { lat, lon } = place();
      const textBottom = Math.max(0, ...[".v3-left", ".v3-right", ".v4-action:not([hidden])"].map((sel) => {
        var _a3, _b3;
        return (_b3 = (_a3 = root.querySelector(sel)) == null ? void 0 : _a3.getBoundingClientRect().bottom) != null ? _b3 : 0;
      }));
      const amp = hz - Math.min(hz - 110, Math.max(textBottom + 40, hz * 0.3));
      const rad = (deg) => deg * Math.PI / 180;
      const peakOf = (alt, around) => {
        let m = 5;
        for (let k = -36; k <= 36; k++) m = Math.max(m, alt(new Date(around.getTime() + k * 20 * 6e4)));
        return m;
      };
      const lift = (peak) => (alt) => hz - amp * Math.min(1, Math.pow(Math.max(0, Math.sin(rad(alt))) / Math.sin(rad(peak)), 0.75));
      let s = '<defs><radialGradient id="v3glow"><stop offset="0" stop-color="#fff3cf" stop-opacity=".75"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient><radialGradient id="v3warm"><stop offset="0" stop-color="#f3a55e" stop-opacity=".6"/><stop offset="1" stop-color="#f3a55e" stop-opacity="0"/></radialGradient></defs>';
      if (mood.light === "dusk" || mood.light === "dawn") {
        const cx = Math.max(0, Math.min(W, x(t)));
        s += `<ellipse cx="${cx}" cy="${hz}" rx="${W * 0.32}" ry="${hz * 0.22}" fill="url(#v3warm)" opacity="${mood.weather === "clear" || mood.weather === "partly" ? 0.9 : 0.55}"/>`;
      }
      const step = 10 * 6e4;
      const path = (alt, yAlt, visible, solid, dashed) => {
        let past = "", future = "", penPast = false, penFuture = false;
        for (let ms = from.getTime(); ms <= to.getTime(); ms += step) {
          const d2 = new Date(ms), a = alt(d2);
          const up = a > 0 && visible(d2);
          const pt = `${x(d2).toFixed(1)} ${yAlt(a).toFixed(1)}`;
          if (d2 <= t) {
            past += up ? `${penPast ? "L" : "M"}${pt} ` : "";
            penPast = up;
          } else penPast = false;
          if (d2 >= t - step) {
            future += up ? `${penFuture ? "L" : "M"}${pt} ` : "";
            penFuture = up;
          }
        }
        return (past ? `<path d="${past}" fill="none" stroke="${solid}" stroke-width="2"/>` : "") + (future ? `<path d="${future}" fill="none" stroke="${dashed}" stroke-width="1.4" stroke-dasharray="3 7"/>` : "");
      };
      const sunAlt = (d2) => sunAltitude(d2, lat, lon);
      const moonAlt = (d2) => moonAltitude(d2, lat, lon);
      const noon = new Date(t);
      noon.setHours(12, 30, 0, 0);
      const ySun = lift(peakOf(sunAlt, noon)), yMoon = lift(peakOf(moonAlt, t));
      s += path(sunAlt, ySun, () => true, "rgba(255,236,190,.85)", mood.light === "night" ? "rgba(255,220,160,.35)" : "rgba(255,255,255,.42)");
      s += path(moonAlt, yMoon, (d2) => sunAlt(d2) < -4, "rgba(225,232,245,.75)", "rgba(225,232,245,.3)");
      const aSun = sunAlt(t), aMoon = moonAlt(t);
      const disc2 = aSun > 0 ? [x(t), ySun(aSun)] : aMoon > 0 && aSun < -4 ? [x(t), yMoon(aMoon)] : null;
      s += `<line x1="0" y1="${hz}" x2="${sea2 ? W - boatW + 4 : W}" y2="${hz}" stroke="rgba(255,255,255,.72)" stroke-width="1.2"/>`;
      if ((_a2 = f == null ? void 0 : f.hourly) == null ? void 0 : _a2.length) {
        const hours = f.hourly.filter((h) => h.time >= new Date(from.getTime() - 36e5) && h.time <= new Date(to.getTime() + 36e5) && h.temp != null);
        const inside = hours.filter((h) => h.time >= from && h.time <= to);
        if (inside.length > 1) {
          const temps = inside.map((h) => h.temp);
          const tmin = Math.min(...temps), tmax = Math.max(...temps);
          const k = glance ? Math.min(5, 40 / Math.max(1, tmax - tmin)) : Math.min(7, 70 / Math.max(1, tmax - tmin));
          const ty = (v) => hz - (glance ? 34 : 40) - (v - tmin) * k;
          const ic = glance ? 30 : 24, iy = glance ? 62 : 56, tyOff = glance ? 12 : 10;
          const pts = hours.map((h) => `${x(h.time).toFixed(1)} ${ty(h.temp).toFixed(1)}`);
          s += `<clipPath id="v3clip"><rect x="0" y="0" width="${W - padR + 24}" height="${hz}"/></clipPath>`;
          s += `<path d="M${pts.join(" L")}" clip-path="url(#v3clip)" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2.2" stroke-linejoin="round"/>`;
          const near = (px2, py, r2) => disc2 && Math.hypot(px2 - disc2[0], py - disc2[1]) < r2;
          for (const h of inside) {
            if (h.time.getHours() % 2 !== 0) continue;
            const px2 = x(h.time), py = ty(h.temp), op = h.time < t ? 0.45 : 1;
            s += `<circle cx="${px2}" cy="${py}" r="3" fill="#fff" opacity="${op}"/>`;
            if (glance) {
              let base = py - 14;
              const box = () => ({ top: base - 30, bottom: base + 5, left: px2 - 40, right: px2 + 54 });
              let b = box();
              if (disc2 && disc2[0] + 22 > b.left && disc2[0] - 22 < b.right && b.bottom > disc2[1] - 22 && b.top < disc2[1] + 22) {
                const up = disc2[1] - 24 - b.bottom, down = disc2[1] + 24 - b.top;
                if (b.top + up >= textBottom + 6) base += up;
                else if (b.bottom + down <= hz - 6) base += down;
                else continue;
              }
              s += `<text x="${px2 - 1}" y="${base}" text-anchor="start" class="v3-s-temp" opacity="${op}">${h.temp}\xB0</text>`;
              if (h.code != null) s += icon(weatherKind(h.code, h.isDay !== false)).replace("<svg ", `<svg x="${px2 - 39}" y="${base - 28}" width="34" height="34" color="#fff" opacity="${op}" `);
              continue;
            }
            if (!near(px2, py - tyOff, 28)) s += `<text x="${px2}" y="${py - tyOff}" text-anchor="middle" class="v3-s-temp" opacity="${op}">${h.temp}\xB0</text>`;
            if (!near(px2, py - iy + ic / 2, 56) && h.code != null) {
              const svg = icon(weatherKind(h.code, h.isDay !== false)).replace("<svg ", `<svg x="${px2 - ic / 2}" y="${py - iy}" width="${ic}" height="${ic}" color="#fff" opacity="${op}" `);
              s += svg;
            }
          }
        }
        let lastLabel = -1e9;
        for (const h of f.hourly) {
          if (h.time < from || h.time > to || ((_b2 = h.prob) != null ? _b2 : 0) < 20) continue;
          const px2 = x(h.time), len = Math.min(glance ? 22 : 26, h.prob * (glance ? 0.24 : 0.28));
          s += `<line x1="${px2}" y1="${hz + 3}" x2="${px2}" y2="${hz + 3 + len}" stroke="#7cc4f5" stroke-width="5" stroke-linecap="round" opacity="${h.time < t ? 0.5 : 1}"/>`;
          if (h.prob >= 60 && px2 - lastLabel > 70) {
            s += `<text x="${px2 + 8}" y="${hz + 3 + len}" class="v3-s-rain">${h.prob} %</text>`;
            lastLabel = px2;
          }
        }
      }
      if (aSun > 0) {
        const sx = x(t), sy = ySun(aSun), veil = (_c = VEIL[mood.weather]) != null ? _c : 0.6;
        s += `<circle cx="${sx}" cy="${sy}" r="36" fill="url(#v3glow)" opacity="${veil}"/><circle cx="${sx}" cy="${sy}" r="15" fill="#fff4d6" opacity="${Math.max(0.35, veil)}"/>`;
        s += `<line x1="${sx}" y1="${sy + 22}" x2="${sx}" y2="${hz}" stroke="rgba(255,255,255,.22)" stroke-dasharray="2 4"/>`;
      } else if (aMoon > 0 && aSun < -4) {
        const mx = x(t), my = yMoon(aMoon), m = moonPhase(t), r2 = 13;
        const veil = mood.weather === "clear" || mood.weather === "partly" ? 1 : 0.45;
        s += `<g opacity="${veil}"><circle cx="${mx}" cy="${my}" r="40" fill="url(#v3glow)" opacity=".3"/><circle cx="${mx}" cy="${my}" r="${r2}" fill="#1d2a44" opacity=".85"/><path transform="translate(${mx - r2} ${my - r2})" d="${moonLitPath(m.fraction, r2)}" fill="#eef1f6"/></g><text x="${mx}" y="${my - 22}" text-anchor="middle" class="v3-s-moon">${Math.round(m.illumination * 100)} %</text>`;
      }
      const first = new Date(from);
      first.setMinutes(0, 0, 0);
      first.setHours(first.getHours() + 1);
      for (let d2 = first; d2 <= to; d2 = new Date(d2.getTime() + 36e5)) {
        if (d2.getHours() % 2 || Math.abs(d2 - t) < (glance ? 75 : 50) * 6e4) continue;
        s += `<line x1="${x(d2)}" y1="${hz}" x2="${x(d2)}" y2="${hz + 5}" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><text x="${x(d2)}" y="${hz + (glance ? 50 : 44)}" text-anchor="middle" class="v3-s-hour">${String(d2.getHours()).padStart(2, "0")}</text>`;
      }
      s += `<text x="${x(t)}" y="${hz + (glance ? 50 : 44)}" text-anchor="middle" class="v3-s-now">ahora</text>`;
      const look = f ? sunsetFor(f, t) : null;
      for (const day2 of (_d = f == null ? void 0 : f.daily) != null ? _d : []) {
        for (const [when, rise] of [[day2.sunrise, true], [day2.sunset, false]]) {
          if (!when || when < from || when > to) continue;
          const px2 = x(when);
          s += `<path d="M${px2 - 9} ${hz} a9 9 0 0 1 18 0" fill="${rise ? "rgba(255,220,160,.75)" : "#f2b84b"}"/><text x="${px2}" y="${hz - 16}" text-anchor="middle" class="${rise ? "v3-s-rise" : "v3-s-set"}">${fmtTime(when)}</text>`;
          if (!rise && look && look.time.getTime() === when.getTime()) {
            const vis = visibilityText(look.visibility);
            const right = px2 + 150 < W - padR + pad8;
            const dots2 = [0, 1, 2, 3].map((i) => {
              var _a3;
              return `<circle cx="${right ? (vis ? 70 : 0) + i * 10 : -36 + i * 10}" cy="-4" r="3.3" fill="${i < ((_a3 = look.score) != null ? _a3 : 0) ? "#f2b84b" : "rgba(246,244,239,.25)"}"/>`;
            }).join("");
            const text2 = vis ? `<text x="${right ? 0 : -46}" text-anchor="${right ? "start" : "end"}" class="v3-s-vis">vis. ${vis}</text>` : "";
            s += `<g transform="translate(${right ? px2 + 16 : px2 - 16} ${hz + 20})">${text2}${dots2}</g>`;
          }
        }
      }
      const boat = $2("v3Boat");
      boat.hidden = !sea2;
      if (sea2) {
        const h = Math.round(boatW * 56 / 76);
        boat.style.cssText = `left:${W - boatW}px;top:${hz - Math.round(h * 48 / 56)}px;width:${boatW}px;height:${h}px`;
        const key = `${sea2.level}`;
        if (boat.dataset.key !== key) {
          boat.dataset.key = key;
          boat.innerHTML = boatArt(sea2.level, null).replace('viewBox="0 0 120 72"', 'viewBox="22 6 76 56"');
        }
      }
      $2("v3Scene").setAttribute("width", W);
      $2("v3Scene").setAttribute("height", g.H);
      $2("v3Scene").innerHTML = s;
    }
    function alertLine(t) {
      const f = state2.forecast;
      const warns = parseWarnings(state2.warnings.json, t);
      if (warns.length) return { cls: warns[0].level === "amarillo" ? "amber" : "red", text: warningText(warns[0], t) };
      if (f) {
        const r2 = rainOutlook(f, t);
        if (!r2.startsWith("No se espera")) return { cls: "rain", text: r2 };
      }
      const radar = state2.radar;
      if (radar.summary && Date.now() - radar.at < 30 * 6e4 && radarRelevant(radar.summary)) {
        const w = radarWords(radar.summary);
        return { cls: "rain", text: `${w.big}. ${w.note}` };
      }
      if (on().air) {
        const a = airLine(state2.extras.air, f, t);
        if (a) return { cls: "amber", text: a };
      }
      if (f) {
        const a = adviceLine(f, t);
        if (a) return { cls: "", text: a };
      }
      return null;
    }
    function renderTop(t) {
      var _a2;
      $2("v3Date").textContent = fmtDate(t);
      $2("v3Clock").textContent = fmtTime(t);
      const f = state2.forecast;
      if (f) {
        const c = f.current;
        const feels = Math.abs(((_a2 = c.feels) != null ? _a2 : c.temp) - c.temp) >= 3 ? `<small>sensaci\xF3n ${c.feels}\xB0</small>` : "";
        $2("v3Now").innerHTML = `${icon(weatherKind(c.code, c.isDay))}<span><b>${c.temp}\xB0</b> \xB7 ${esc2(weatherText(c.code).toLowerCase())}</span>${feels}`;
      } else {
        $2("v3Now").innerHTML = `<span>${state2.triedFetch ? "Sin datos del tiempo ahora" : "Cargando el tiempo\u2026"}</span>`;
      }
      const a = alertLine(t);
      $2("v3Alert").innerHTML = a ? `${a.cls ? `<i class="v3-alert-dot ${a.cls}"></i>` : ""}<span>${esc2(a.text)}</span>` : "";
    }
    function findAction(t) {
      var _a2, _b2, _c;
      const today = on().prices ? priceSeries(state2.extras.prices).filter((x) => sameDay5(x.time, t)) : [];
      const sea2 = on().boat ? boatSummary(state2.extras.boat, t, parseWarnings(state2.warnings.json, t), state2.forecast) : null;
      return actionFor({
        t,
        forecast: state2.forecast,
        warnings: parseWarnings(state2.warnings.json, t),
        next: scriptUrl() && v22 ? v22.nextInfo(t) : null,
        prices: today,
        sea: sea2,
        lists: (_b2 = (_a2 = v22 == null ? void 0 : v22.listData) == null ? void 0 : _a2.call(v22)) != null ? _b2 : null,
        events: (_c = state2.agenda.events) != null ? _c : []
        // all of them: the agenda column leaves out the one in Próximo
      });
    }
    function renderAction() {
      const el = $2("v4Action");
      el.hidden = !action;
      if (!action) {
        el.innerHTML = "";
        return;
      }
      el.className = `v4-action tone-${action.tone}`;
      el.innerHTML = `<i class="v4-action-icon">${actionIcon(action.icon)}</i><span class="v4-action-text">${esc2(action.text)}</span>`;
      const text2 = el.querySelector(".v4-action-text");
      el.classList.remove("wrap");
      for (let size = 42; size >= 34; size -= 2) {
        text2.style.fontSize = `${size}px`;
        if (text2.scrollWidth <= text2.clientWidth + 1) return;
      }
      el.classList.add("wrap");
    }
    function renderNext(t) {
      const el = $2("v3Next");
      if (!scriptUrl() || !v22) {
        el.innerHTML = "";
        return;
      }
      const info = v22.nextInfo(t);
      if (!info) {
        el.innerHTML = state2.agenda.at ? '<p class="v3-label">Pr\xF3ximo</p><p class="v3-next-empty">Nada en el calendario en las pr\xF3ximas 24 horas.</p>' : "";
        return;
      }
      const { ev, go: go2, after } = info;
      el.innerHTML = `<p class="v3-label">Pr\xF3ximo \xB7 ${esc2(dayWord2(ev, t).toLowerCase())}</p>
      <p class="v3-next-main">${dot2(ev.color, "v3-dot big")}<span class="v3-next-time">${fmtTime(ev.start)}</span><span class="v3-next-title">${esc2(ev.title)}</span></p>
      ${info.place ? `<p class="v3-next-place">${esc2(info.place)}</p>` : ""}
      ${go2 && !(glance && (action == null ? void 0 : action.kind) === "go") ? `<p class="v3-go go-${go2.state}">${go2.state === "place" ? "" : CAR2}<span>${esc2(go2.text)}</span></p>` : ""}
      ${after ? `<p class="v3-after"><span>Despu\xE9s</span>${dot2(after.color)}<b>${fmtTime(after.start)}</b><span class="v3-after-title">${esc2(after.title)}</span></p>` : ""}`;
    }
    function renderMusic() {
      var _a2;
      const el = $2("v3Music");
      const song = (_a2 = v22 == null ? void 0 : v22.songNow) == null ? void 0 : _a2.call(v22);
      el.hidden = !song;
      if (!song) {
        el.innerHTML = "";
        return;
      }
      el.innerHTML = `<i class="v3-art"${song.art ? ` style="background-image:url('${esc2(song.art)}')"` : ""}></i>
      <p class="v3-song"><b>${esc2(song.title)}</b>${song.artist ? ` \xB7 <span>${esc2(song.artist)}</span>` : ""}</p>
      <button type="button" data-act="prev" aria-label="Anterior">${BTN2.prev}</button>
      <button type="button" data-act="toggle" aria-label="${song.playing ? "Pausar" : "Reproducir"}">${song.playing ? BTN2.pause : BTN2.play}</button>
      <button type="button" data-act="next" aria-label="Siguiente">${BTN2.next}</button>`;
    }
    function renderWeek(t) {
      const days2 = weekRow(state2.forecast, t, glance ? 5 : 7);
      $2("v3Week").innerHTML = days2.map((d2) => `<div class="v3-day"><span class="v3-day-name">${d2.label}</span>${icon(d2.kind)}<span class="v3-day-t"><span><b>${d2.max}\xB0</b> <span class="v3-min">${d2.min}\xB0</span></span>${d2.prob != null ? `<span class="v3-p">${d2.prob} %</span>` : ""}</span></div>`).join("");
    }
    const fits = (el) => el.scrollHeight <= el.clientHeight + 1;
    let merge = "";
    const AGENDA_NONE = '<h3>Agenda</h3><p class="v3-empty">Nada estos d\xEDas.</p>';
    const LISTS_NONE = '<h3>Compra y Pared</h3><p class="v3-empty">Nada apuntado.</p>';
    const AGENDA_LINE = '<h3 class="v4-none">Agenda \xB7 nada estos d\xEDas</h3>';
    const LISTS_LINE = '<h3 class="v4-none">Compra y Pared \xB7 nada apuntado</h3>';
    function renderAgenda2(t) {
      const el = $2("v3Agenda");
      if (!scriptUrl()) {
        el.innerHTML = '<h3>Agenda</h3><p class="v3-empty">Conecta tu Google Calendar en Ajustes.</p>';
        return;
      }
      const today = ymd3(t);
      const tomorrow = new Date(t);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const base = v22 ? v22.agendaEvents(state2.agenda.events, t) : state2.agenda.events;
      const events = base.filter((e) => e.allDay ? e.day >= today : e.end > t);
      el.dataset.empty = !events.length && state2.agenda.at ? "1" : "";
      if (!events.length && glance && state2.agenda.at) {
        el.innerHTML = AGENDA_NONE + (merge === "both" ? LISTS_NONE : "");
        return;
      }
      if (!events.length) {
        el.innerHTML = `<h3>Agenda</h3>${state2.agenda.at ? '<p class="v3-empty">Nada m\xE1s en el calendario estos d\xEDas.</p>' : ""}`;
        return;
      }
      const label = (e) => {
        const d2 = e.allDay ? /* @__PURE__ */ new Date(`${e.day}T12:00`) : e.start;
        return sameDay5(d2, t) ? "Hoy" : sameDay5(d2, tomorrow) ? "Ma\xF1ana" : ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"][d2.getDay()];
      };
      const rows = (n) => {
        let last = "";
        const html = events.slice(0, n).map((e) => {
          const l = label(e), show = l !== last;
          last = l;
          const ongoing = !e.allDay && e.start <= t;
          return `<div class="v3-row${l === "Hoy" ? " today" : ""}"><span class="v3-row-day">${show ? l : ""}</span><span class="v3-row-time">${e.allDay ? "todo" : ongoing ? "ahora" : fmtTime(e.start)}</span><span class="v3-row-title">${dot2(e.color)}${esc2(e.title)}</span></div>`;
        }).join("");
        const more = events.length - n;
        return `<h3>Agenda</h3>${html}${more > 0 ? `<p class="v3-more">y ${more} m\xE1s</p>` : ""}`;
      };
      const tail = glance && merge === "lists" ? LISTS_LINE : "";
      for (let n = Math.min(events.length, 8); n >= 1; n--) {
        for (const end of tail ? [tail, ""] : [""]) {
          el.innerHTML = rows(n) + end;
          if (fits(el)) return;
        }
      }
    }
    function renderLists() {
      var _a2;
      const el = $2("v3Lists");
      const data = (_a2 = v22 == null ? void 0 : v22.listData) == null ? void 0 : _a2.call(v22);
      el.hidden = !data;
      if (!data) {
        el.innerHTML = "";
        return;
      }
      const list = (key, name, items, n) => `<h3>${name}${items.length ? ` \xB7 ${items.length}` : ""}</h3>` + (items.length ? `<ul data-list="${key}">${items.slice(0, n).map((i) => `<li data-id="${esc2(i.id)}"><i></i><span>${esc2(i.title)}</span></li>`).join("")}</ul>${items.length > n ? `<p class="v3-more">y ${items.length - n} m\xE1s</p>` : ""}` : '<p class="v3-empty">Nada apuntado.</p>');
      const paint = (c, p, end = "") => {
        el.innerHTML = list("compra", "Compra", data.compra, c) + list("pared", "Pared", data.pared, p) + end;
        return fits(el);
      };
      if (glance) {
        if (merge === "agenda" && paint(data.compra.length, Math.min(data.pared.length, 3), AGENDA_LINE)) return;
        for (let c = data.compra.length; c >= 0; c--) {
          for (let p = Math.min(data.pared.length, 3); p >= 0; p--) if (paint(c, p)) return;
        }
        return;
      }
      for (let p = Math.min(data.pared.length, 3); p >= 0; p--) {
        for (let c = data.compra.length; c >= 0; c--) if (paint(c, p)) return;
      }
    }
    function onListTap(e) {
      const li = e.target.closest("li[data-id]");
      if (!li || li.classList.contains("done") || !v22) return;
      const key = li.closest("ul").dataset.list;
      li.classList.add("done");
      setTimeout(() => v22.completeItem(key, li.dataset.id), 700);
    }
    function renderSea(t) {
      var _a2;
      const el = $2("v3Sea");
      const s = on().boat ? boatSummary(state2.extras.boat, t, parseWarnings(state2.warnings.json, t), state2.forecast) : null;
      el.hidden = !s;
      if (!s) {
        el.innerHTML = "";
        return;
      }
      const lvl = (l) => `<i class="v3-lvl ${l}"></i>`;
      const detail = [`Rachas ${s.gust}\xA0kn ${s.dir}`, s.wave != null ? `olas\xA0${comma2(s.wave)}\xA0m` : null, s.sstDay != null ? `agua ${Math.round(s.sstDay)}\xB0` : null].filter(Boolean);
      el.innerHTML = `<h3>Mar \xB7 ${s.which.toLowerCase()} \xB7 ${esc2(marina2().short)}</h3>
      <p class="v3-verdict">${lvl(s.level)}${s.words}</p>
      <p class="v3-detail">${detail.join(" \xB7 ")}</p>
      ${s.coastal ? `<p class="v3-detail v3-warn">${esc2(warningText(s.coastal, t))}</p>` : s.best ? `<p class="v3-detail">${esc2(s.best)}</p>` : ""}
      <p class="v3-lights">${s.days.map((d2) => `<span>${lvl(d2.level)}${d2.label}</span>`).join("")}</p>`;
      if (!fits(el)) (_a2 = el.querySelectorAll(".v3-detail")[1]) == null ? void 0 : _a2.remove();
    }
    function renderPower(t) {
      const el = $2("v3Power");
      const today = on().prices ? priceSeries(state2.extras.prices).filter((x) => sameDay5(x.time, t)) : [];
      el.hidden = !today.length;
      if (!today.length) {
        el.innerHTML = "";
        return;
      }
      const hourStart = new Date(t);
      hourStart.setMinutes(0, 0, 0);
      const cur = today.find((x) => x.time.getTime() === hourStart.getTime());
      const win = cheapestWindow(today, t, 2);
      const max = Math.max(...today.map((x) => x.value));
      const level = cur ? priceLevel(cur.value, today) : null;
      const bars = today.map((x) => {
        const cls = [
          x.time < hourStart ? "past" : "",
          cur && x === cur ? "cur" : "",
          win && x.time >= win.start && x.time < win.end ? "cheap" : "",
          glance ? `lvl-${priceLevel(x.value, today)}` : ""
        ].join(" ").trim();
        return `<i class="${cls}" style="height:${Math.max(6, Math.round(x.value / max * 100))}%"></i>`;
      }).join("");
      el.innerHTML = `<h3>Luz \xB7 PVPC</h3>
      <p class="v3-price">${cur ? `<b>${euro2(cur.value)} \u20AC/kWh</b> ahora${level ? `, ${level}` : ""}` : "\u2014"}</p>
      <div class="v3-bars" aria-hidden="true">${bars}</div>
      <p class="v3-axis"><span>0 h</span><span>12</span><span>23</span></p>
      <p class="v3-cheap">${win ? `M\xE1s barata <b>${win.start.getHours()}\u2013${win.end.getHours()} h</b> \xB7 ${euro2(win.avg)} \u20AC` : "Lo m\xE1s barato de hoy ya ha pasado"}</p>`;
    }
    const ORDER = [["v3Agenda", "1.3fr"], ["v3Lists", "0.95fr"], ["v3Sea", "1.05fr"], ["v3Power", "1.05fr"]];
    const MERGED = {
      both: [["v3Agenda", "0.75fr"], ["v3Sea", "1.2fr"], ["v3Power", "1.25fr"]],
      // one small card says both are empty
      agenda: [["v3Lists", "1fr"], ["v3Sea", "1.15fr"], ["v3Power", "1.2fr"]],
      // the lists card starts with "Agenda: nada"
      lists: [["v3Agenda", "1.4fr"], ["v3Sea", "1.1fr"], ["v3Power", "1.15fr"]]
      // the agenda card ends with "Compra y Pared: nada"
    };
    function renderColumns(t) {
      var _a2, _b2;
      merge = "";
      renderAgenda2(t);
      renderLists();
      renderSea(t);
      renderPower(t);
      let cols;
      if (glance) {
        const data = (_a2 = v22 == null ? void 0 : v22.listData) == null ? void 0 : _a2.call(v22);
        const agendaEmpty = $2("v3Agenda").dataset.empty === "1";
        const listsEmpty = !!data && !data.compra.length && !data.pared.length;
        merge = agendaEmpty && listsEmpty ? "both" : agendaEmpty && data ? "agenda" : listsEmpty ? "lists" : "";
        const order = (_b2 = MERGED[merge]) != null ? _b2 : ORDER;
        renderAgenda2(t);
        renderLists();
        for (const id of ["v3Agenda", "v3Lists", "v3Sea", "v3Power"]) {
          const i = order.findIndex(([x]) => x === id);
          $2(id).style.order = String(i);
          if (i < 0) $2(id).hidden = true;
        }
        $2("v3Cols").classList.toggle("roomy", !!merge);
        cols = order.map(([id, w]) => [$2(id), w]).filter(([c]) => !c.hidden);
        $2("v3Cols").style.gridTemplateColumns = root.classList.contains("portrait") ? "" : cols.map(([, w]) => w).join(" ");
        renderAgenda2(t);
        renderLists();
        if (!order.some(([x]) => x === "v3Lists")) $2("v3Lists").hidden = true;
        return;
      } else {
        cols = ["v3Agenda", "v3Lists", "v3Sea", "v3Power"].map($2).filter((c) => !c.hidden);
        $2("v3Cols").style.gridTemplateColumns = root.classList.contains("portrait") ? "" : cols.map((c) => c.id === "v3Agenda" ? "1.3fr" : "1fr").join(" ");
      }
      renderAgenda2(t);
      renderLists();
    }
    function draw() {
      var _a2, _b2, _c, _d;
      queued = 0;
      const t = now2();
      const g = layout();
      const { lat, lon } = place();
      const alt = sunAltitude(t, lat, lon);
      const mood = skyMood((_c = (_b2 = (_a2 = state2.forecast) == null ? void 0 : _a2.current) == null ? void 0 : _b2.code) != null ? _c : null, alt, alt > sunAltitude(new Date(t.getTime() - 6e5), lat, lon));
      root.classList.toggle("resting", !!((_d = ctx2.isDark) == null ? void 0 : _d.call(ctx2)));
      if (glance) {
        root.dataset.mode = modeAt(t);
        try {
          action = findAction(t);
        } catch (e) {
          action = null;
          console.warn("Horizonte de lejos", e);
        }
      }
      for (const [name, fn] of [
        ["fx", () => renderFx(g, mood)],
        ["top", () => renderTop(t)],
        ["action", () => glance && renderAction()],
        ["next", () => renderNext(t)],
        ["music", () => renderMusic()],
        ["week", () => renderWeek(t)],
        ["cols", () => renderColumns(t)],
        ["scene", () => renderScene(g, t, mood)]
      ]) {
        try {
          fn();
        } catch (e) {
          console.warn("Horizonte", name, e);
        }
      }
    }
    function render() {
      if (queued) return;
      queued = requestAnimationFrame(draw);
    }
    root.addEventListener("click", (e) => {
      var _a2;
      const btn = e.target.closest("#v3Music button[data-act]");
      if (btn) {
        v22 == null ? void 0 : v22.musicAction(btn.dataset.act);
        return;
      }
      if (e.target.closest("#v3Lists")) {
        onListTap(e);
        return;
      }
      if (e.target.closest("#v3Agenda") && scriptUrl()) (_a2 = window.wallOpen) == null ? void 0 : _a2.call(window, "googlecalendar://");
    });
    addEventListener("resize", () => {
      fxKey = "";
      render();
    });
    setInterval(() => {
      const s = fmtTime(now2());
      if ($2("v3Clock").textContent !== s) render();
    }, 1e3);
    render();
    return { render, draw };
  }

  // js/tabler.js
  var P = {
    "dental": '<path d="M12 5.5c-1.074 -.586 -2.583 -1.5 -4 -1.5c-2.1 0 -4 1.247 -4 5c0 4.899 1.056 8.41 2.671 10.537c.573 .756 1.97 .521 2.567 -.236c.398 -.505 .819 -1.439 1.262 -2.801c.292 -.771 .892 -1.504 1.5 -1.5c.602 0 1.21 .737 1.5 1.5c.443 1.362 .864 2.295 1.262 2.8c.597 .759 2 .993 2.567 .237c1.615 -2.127 2.671 -5.637 2.671 -10.537c0 -3.74 -1.908 -5 -4 -5c-1.423 0 -2.92 .911 -4 1.5"/> <path d="M12 5.5l3 1.5"/>',
    "tools-kitchen-2": '<path d="M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12m0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3"/>',
    "swimming": '<path d="M14 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M6 11l4 -2l3.5 3l-1.5 2"/> <path d="M3 16.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25"/>',
    "ball-tennis": '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/> <path d="M6 5.3a9 9 0 0 1 0 13.4"/> <path d="M18 5.3a9 9 0 0 0 0 13.4"/>',
    "barbell": '<path d="M2 12h1"/> <path d="M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2"/> <path d="M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/> <path d="M9 12h6"/> <path d="M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1"/> <path d="M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2"/> <path d="M22 12h-1"/>',
    "cake": '<path d="M3 20h18v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8"/> <path d="M3 14.803c.312 .135 .654 .204 1 .197a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1c.35 .007 .692 -.062 1 -.197"/> <path d="M12 4l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737"/>',
    "plane": '<path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3l4 7"/>',
    "train": '<path d="M21 13c0 -3.87 -3.37 -7 -10 -7h-8"/> <path d="M3 15h16a2 2 0 0 0 2 -2"/> <path d="M3 6v5h17.5"/> <path d="M3 11v4"/> <path d="M8 11v-5"/> <path d="M13 11v-4.5"/> <path d="M3 19h18"/>',
    "phone": '<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"/>',
    "users": '<path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/> <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/> <path d="M16 3.13a4 4 0 0 1 0 7.75"/> <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/>',
    "ticket": '<path d="M15 5l0 2"/> <path d="M15 11l0 2"/> <path d="M15 17l0 2"/> <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2"/>',
    "sailboat": '<path d="M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1"/> <path d="M4 18l-1 -3h18l-1 3"/> <path d="M11 12h7l-7 -9v9"/> <path d="M8 7l-2 5"/>',
    "book": '<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/> <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/> <path d="M3 6l0 13"/> <path d="M12 6l0 13"/> <path d="M21 6l0 13"/>',
    "scissors": '<path d="M3 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/> <path d="M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/> <path d="M8.6 8.6l10.4 10.4"/> <path d="M8.6 15.4l10.4 -10.4"/>',
    "stethoscope": '<path d="M6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1"/> <path d="M8 15a6 6 0 1 0 12 0v-3"/> <path d="M11 3v2"/> <path d="M6 3v2"/> <path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>',
    "shopping-cart": '<path d="M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M17 17h-11v-14h-2"/> <path d="M6 5l14 1l-1 7h-13"/>',
    "umbrella": '<path d="M4 12a8 8 0 0 1 16 0l-16 0"/> <path d="M12 12v6a2 2 0 0 0 4 0"/>',
    "car": '<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5"/>',
    "bolt": '<path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/>',
    "alert-triangle": '<path d="M12 9v4"/> <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0"/> <path d="M12 16h.01"/>',
    "calendar-event": '<path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12"/> <path d="M16 3l0 4"/> <path d="M8 3l0 4"/> <path d="M4 11l16 0"/> <path d="M8 15h2v2h-2l0 -2"/>',
    "sunset-2": '<path d="M3 13h1"/> <path d="M20 13h1"/> <path d="M5.6 6.6l.7 .7"/> <path d="M18.4 6.6l-.7 .7"/> <path d="M8 13a4 4 0 1 1 8 0"/> <path d="M3 17h18"/> <path d="M7 20h5"/> <path d="M16 20h1"/> <path d="M12 5v-1"/>',
    "sunrise": '<path d="M3 17h1m16 0h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7m-9.7 5.7a4 4 0 0 1 8 0"/> <path d="M3 21l18 0"/> <path d="M12 9v-6l3 3m-6 0l3 -3"/>',
    "movie": '<path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12"/> <path d="M8 4l0 16"/> <path d="M16 4l0 16"/> <path d="M4 8l4 0"/> <path d="M4 16l4 0"/> <path d="M4 12l16 0"/> <path d="M16 8l4 0"/> <path d="M16 16l4 0"/>',
    "school": '<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/>',
    "briefcase": '<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9"/> <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2"/> <path d="M12 12l0 .01"/> <path d="M3 13a20 20 0 0 0 18 0"/>',
    "gift": '<path d="M3 9a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1l0 -2"/> <path d="M12 8l0 13"/> <path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7"/> <path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"/>',
    "run": '<path d="M11.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/> <path d="M4 17l5 1l.75 -1.5"/> <path d="M15 21v-4l-4 -3l1 -6"/> <path d="M7 12v-3l5 -1l3 3l3 1"/>',
    "notes": '<path d="M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -14"/> <path d="M9 7l6 0"/> <path d="M9 11l6 0"/> <path d="M9 15l4 0"/>',
    "shirt": '<path d="M15 4l6 2v5h-3v8a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-8h-3v-5l6 -2a3 3 0 0 0 6 0"/>',
    "sun": '<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>',
    "settings": '<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065"/> <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
    "microphone": '<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5"/> <path d="M5 10a7 7 0 0 0 14 0"/> <path d="M8 21l8 0"/> <path d="M12 17l0 4"/>',
    "bell": '<path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"/> <path d="M9 17v1a3 3 0 0 0 6 0v-1"/>',
    "keyboard": '<path d="M2 8a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2l0 -8"/> <path d="M6 10l0 .01"/> <path d="M10 10l0 .01"/> <path d="M14 10l0 .01"/> <path d="M18 10l0 .01"/> <path d="M6 14l0 .01"/> <path d="M18 14l0 .01"/> <path d="M10 14l4 .01"/>',
    "x": '<path d="M18 6l-12 12"/> <path d="M6 6l12 12"/>',
    "check": '<path d="M5 12l5 5l10 -10"/>',
    "wash-machine": '<path d="M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -14"/> <path d="M8 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/> <path d="M8 6h.01"/> <path d="M11 6h.01"/> <path d="M14 6h2"/> <path d="M8 14c1.333 -.667 2.667 -.667 4 0c1.333 .667 2.667 .667 4 0"/>',
    "trash": '<path d="M4 7l16 0"/> <path d="M10 11l0 6"/> <path d="M14 11l0 6"/> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    "wind": '<path d="M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24"/> <path d="M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24"/> <path d="M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24"/>',
    "cloud-rain": '<path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7"/> <path d="M11 13v2m0 3v2m4 -5v2m0 3v2"/>',
    "ripple": '<path d="M3 7c3 -2 6 -2 9 0s6 2 9 0"/> <path d="M3 17c3 -2 6 -2 9 0s6 2 9 0"/> <path d="M3 12c3 -2 6 -2 9 0s6 2 9 0"/>',
    "snowflake": '<path d="M10 4l2 1l2 -1"/> <path d="M12 2v6.5l3 1.72"/> <path d="M17.928 6.268l.134 2.232l1.866 1.232"/> <path d="M20.66 7l-5.629 3.25l.01 3.458"/> <path d="M19.928 14.268l-1.866 1.232l-.134 2.232"/> <path d="M20.66 17l-5.629 -3.25l-2.99 1.738"/> <path d="M14 20l-2 -1l-2 1"/> <path d="M12 22v-6.5l-3 -1.72"/> <path d="M6.072 17.732l-.134 -2.232l-1.866 -1.232"/> <path d="M3.34 17l5.629 -3.25l-.01 -3.458"/> <path d="M4.072 9.732l1.866 -1.232l.134 -2.232"/> <path d="M3.34 7l5.629 3.25l2.99 -1.738"/>',
    "temperature": '<path d="M10 13.5a4 4 0 1 0 4 0v-8.5a2 2 0 0 0 -4 0v8.5"/> <path d="M10 9l4 0"/>',
    "sun-wind": '<path d="M14.468 10a4 4 0 1 0 -5.466 5.46"/> <path d="M2 12h1"/> <path d="M11 3v1"/> <path d="M11 20v1"/> <path d="M4.6 5.6l.7 .7"/> <path d="M17.4 5.6l-.7 .7"/> <path d="M5.3 17.7l-.7 .7"/> <path d="M15 13h5a2 2 0 1 0 0 -4"/> <path d="M12 16h5.714l.253 0a2 2 0 0 1 2.033 2a2 2 0 0 1 -2 2h-.286"/>',
    "map-pin": '<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0"/>',
    "droplet": '<path d="M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546"/>',
    "external-link": '<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/> <path d="M11 13l9 -9"/> <path d="M15 4h5v5"/>',
    "arrow-narrow-up": '<path d="M12 5l0 14"/> <path d="M16 9l-4 -4"/> <path d="M8 9l4 -4"/>',
    "dots": '<path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/> <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/> <path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    "pencil": '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/> <path d="M13.5 6.5l4 4"/>',
    "star": '<path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245"/>',
    "sparkles": '<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6"/>',
    "christmas-tree": '<path d="M12 3l4 4l-2 1l4 4l-3 1l4 4h-14l4 -4l-3 -1l4 -4l-2 -1l4 -4"/> <path d="M14 17v3a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-3"/>',
    "music": '<path d="M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/> <path d="M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/> <path d="M9 17v-13h10v13"/> <path d="M9 8h10"/>',
    "device-speaker": '<path d="M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -14"/> <path d="M9 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/> <path d="M12 7l0 .01"/>',
    "playlist": '<path d="M11 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/> <path d="M17 17v-13h4"/> <path d="M13 5h-10"/> <path d="M3 9l10 0"/> <path d="M9 13h-6"/>'
  };
  var ti = (name, cls = "") => P[name] ? `<svg class="ti${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>` : "";

  // js/vistazo.js
  var H2 = 36e5;
  var sameDay6 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var plain = (s) => String(s != null ? s : "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var EVENT_ICONS = [
    [/dentist|dental|ortodon/, "dental"],
    [/medic|doctor|hospital|clinica|analisis|fisio|pediatra|urgencias|vacuna/, "stethoscope"],
    [/natacion|piscina|nadar/, "swimming"],
    [/padel|tenis/, "ball-tennis"],
    [/gym|gimnasio|entreno|crossfit|pesas/, "barbell"],
    [/correr|running|carrera|maraton|yoga|pilates/, "run"],
    [/cumple/, "cake"],
    [/regalo|navidad|reyes/, "gift"],
    [/vuelo|aeropuerto|avion/, "plane"],
    [/\btren\b|\bave\b|renfe/, "train"],
    [/barco|regata|\bvela\b|navegar|rcnv|nautico|amarre/, "sailboat"],
    [/cena|comida|almuerzo|desayuno|brunch|restaurante|vermu|tapas/, "tools-kitchen-2"],
    [/llamada|\bcall\b|telefono/, "phone"],
    [/reunion|meet|zoom|teams|entrevista|equipo/, "users"],
    [/cine|pelicula/, "movie"],
    [/teatro|concierto|entradas|partido|museo/, "ticket"],
    [/colegio|\bcole\b|clase|examen|curso|tutoria/, "school"],
    [/pelu|barber/, "scissors"],
    [/compra|super|mercadona/, "shopping-cart"],
    [/trabajo|oficina|cliente|demo/, "briefcase"]
  ];
  function eventIcon(title) {
    var _a2, _b2;
    const s = plain(title);
    return (_b2 = (_a2 = EVENT_ICONS.find(([re]) => re.test(s))) == null ? void 0 : _a2[1]) != null ? _b2 : null;
  }
  function tint(hex3, dark = false) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex3 != null ? hex3 : "").trim());
    const [r2, g, b] = m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : [128, 128, 128];
    const mix3 = (c, to, k) => Math.round(c + (to - c) * k);
    const rgb2 = (a) => `rgb(${a.join(", ")})`;
    return dark ? { fill: rgb2([r2, g, b].map((c) => mix3(c, 24, 0.72))), edge: rgb2([r2, g, b]), ink: rgb2([r2, g, b].map((c) => mix3(c, 255, 0.45))) } : { fill: rgb2([r2, g, b].map((c) => mix3(c, 255, 0.82))), edge: rgb2([r2, g, b]), ink: rgb2([r2, g, b].map((c) => mix3(c, 0, 0.45))) };
  }
  var ymdOf2 = (d2) => `${d2.getFullYear()}-${String(d2.getMonth() + 1).padStart(2, "0")}-${String(d2.getDate()).padStart(2, "0")}`;
  var hm2 = (d2) => `${String(d2.getHours()).padStart(2, "0")}:${String(d2.getMinutes()).padStart(2, "0")}`;
  var WEEK = ["domingo", "lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado"];
  var MON = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function dayName(d2, t) {
    const a = new Date(t);
    a.setHours(0, 0, 0, 0);
    const b = new Date(d2);
    b.setHours(0, 0, 0, 0);
    const n = Math.round((b - a) / (24 * H2));
    return n === 0 ? "Hoy" : n === 1 ? "Ma\xF1ana" : `${cap(WEEK[b.getDay()])} ${b.getDate()} de ${MON[b.getMonth()]}`;
  }
  function duration(ms) {
    const m = Math.round(ms / 6e4);
    if (m < 60) return `${m} min`;
    return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
  }
  function eventWhen(e, t) {
    const day2 = dayName(e.allDay ? /* @__PURE__ */ new Date(`${e.day}T12:00`) : e.start, t);
    if (e.allDay) return { day: day2, time: "Todo el d\xEDa", rel: "" };
    const time = `${hm2(e.start)} \u2013 ${hm2(e.end)}${e.end > e.start ? ` \xB7 ${duration(e.end - e.start)}` : ""}`;
    const rel = e.end <= t ? "Ya ha terminado" : e.start <= t ? `Ahora \xB7 termina en ${duration(e.end - t)}` : e.start - t < 12 * H2 ? `Dentro de ${duration(e.start - t)}` : "";
    return { day: day2, time, rel };
  }
  function agendaDays(events, t, days2 = 7) {
    const out = [];
    for (let k = 0; k < days2; k++) {
      const d2 = new Date(t);
      d2.setHours(12, 0, 0, 0);
      d2.setDate(d2.getDate() + k);
      const key = ymdOf2(d2);
      const list = events.filter((e) => (e.allDay ? e.day === key : ymdOf2(e.start) === key) && (e.allDay || e.end > t)).sort((a, b) => b.allDay - a.allDay || a.start - b.start);
      if (list.length) out.push({ key, label: dayName(d2, t), events: list });
    }
    return out;
  }
  function priceDays(series, t) {
    const tomorrow = new Date(t);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const pick3 = (d2) => series.filter((x) => sameDay6(x.time, d2)).sort((a, b) => a.time - b.time);
    const today = pick3(t), next = pick3(tomorrow);
    return { today, tomorrow: next.length >= 20 ? next : null };
  }
  function seaHours(boat, day2) {
    var _a2;
    if (!((_a2 = boat == null ? void 0 : boat.wind) == null ? void 0 : _a2.length)) return [];
    const waveAt = (time) => {
      var _a3, _b2;
      return (_b2 = (_a3 = boat.waves) == null ? void 0 : _a3.find((w) => w.time.getTime() === time.getTime())) != null ? _b2 : {};
    };
    return boat.wind.filter((x) => sameDay6(x.time, day2) && x.time.getHours() >= 9 && x.time.getHours() <= 19).map((x) => {
      var _a3, _b2, _c;
      return { time: x.time, wind: Math.round(x.wind), gust: Math.round(x.gust), dir: (_a3 = x.dir) != null ? _a3 : 0, wave: (_b2 = waveAt(x.time).wave) != null ? _b2 : null, sst: (_c = waveAt(x.time).sst) != null ? _c : null };
    });
  }

  // js/voice.js
  var H3 = 36e5;
  var MIN = 6e4;
  var WORDS = {
    un: 1,
    uno: 1,
    una: 1,
    dos: 2,
    tres: 3,
    cuatro: 4,
    cinco: 5,
    seis: 6,
    siete: 7,
    ocho: 8,
    nueve: 9,
    diez: 10,
    once: 11,
    doce: 12,
    trece: 13,
    catorce: 14,
    quince: 15,
    dieciseis: 16,
    diecisiete: 17,
    dieciocho: 18,
    diecinueve: 19,
    veinte: 20,
    veinticinco: 25,
    treinta: 30,
    cuarenta: 40,
    cuarentaicinco: 45,
    cincuenta: 50
  };
  var NUMW = Object.keys(WORDS).sort((a, b) => b.length - a.length).join("|");
  var NUM = `(\\d{1,2}|${NUMW})`;
  var num2 = (s) => {
    var _a2;
    return s == null ? null : /^\d+$/.test(s) ? Number(s) : (_a2 = WORDS[s]) != null ? _a2 : null;
  };
  var DAYS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var plain2 = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var REMIND = /\b(?:(?:ponme|pon|pone|crea(?:me)?|hazme|haz|programa(?:me)?|anade|anademe|mete(?:me)?)\s+(?:un|una)\s+(?:recordatorio|aviso|alarma)(?:\s+(?:para|de|que))?|(?:un|una)\s+(?:recordatorio|aviso|alarma)\s+(?:para|de|que)|recuerdame|recordarme|recuerda(?:me)?|avisame|avisa(?:me)?|acuerdate(?: de)?|no (?:me )?(?:dejes|olvides)(?: de)?|que no se me olvide|tengo que acordarme de)\b/g;
  var GENERIC = /\b(?:apuntame|apunta(?:r)?|anademe|anade(?:lo|la|los|las)?|anadir|anota(?:r)?|ponme|pon(?:lo|la|los|las)?|poner|mete(?:lo|la|los|las)?|meter|incluye)\b/g;
  var SHOP_ANY = /\b(?:(?:a|en|para|de)\s+)?(?:la\s+)?lista\s+de\s+(?:la\s+)?compras?\b|\b(?:a|en|para|de)\s+(?:la\s+)?compras?\b|\b(?:a|en|para)\s+(?:la\s+)?lista\b|\b(?:(?:para|en)\s+)?(?:el\s+)?super(?:mercado)?\b/g;
  var SHOP_START = /^[^a-z0-9]*((?:compras?|comprar|(?:hay|tengo|tenemos) que comprar|necesito|necesitamos|nos faltan?|faltan?|se (?:ha|han) acabado|se acabo|se acabaron|no (?:queda|quedan|hay|tenemos)))\b/;
  var WALL = /\b(?:en|a|para)\s+la\s+pared\b|^\W*(?:una\s+)?nota\b:?/g;
  var NOUNS_IN_AR = /* @__PURE__ */ new Set(["azucar", "nectar", "collar", "hogar", "lugar", "mar", "bar", "alfiler", "taller", "alquiler", "yogur", "licor", "jaguar"]);
  var isVerb = (w) => /^[a-z]+(?:ar|er|ir)(?:me|te|se|le|la|lo|les|los|las|nos)?$/.test(w) && !NOUNS_IN_AR.has(w);
  var looksLikeThings = (s) => {
    const parts = plain2(s).split(/\s*,\s*|\s+(?:y|e)\s+/).map((x) => x.trim()).filter(Boolean);
    return parts.length > 0 && parts.every((x) => {
      const w = x.split(/\s+/);
      return w.length <= 4 && !isVerb(w[0]);
    });
  };
  function understand(said, now2) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    const text2 = String(said != null ? said : "").normalize("NFC").replace(/\s+/g, " ").trim();
    const n = plain2(text2);
    const cuts = [];
    const cut = (re) => {
      const out = [];
      for (const m of n.matchAll(re)) {
        cuts.push([m.index, m.index + m[0].length]);
        out.push(m);
      }
      return out;
    };
    let day2 = null, part = null, hour2 = null, minute = 0, inMs = null, dayGiven = false;
    const rel = cut(new RegExp(`\\b(?:en|dentro de)\\s+(?:${NUM}|media)\\s*(minutos?|min|horas?)(\\s+y\\s+media)?\\b`, "g"))[0];
    if (rel) {
      const amount = rel[1] ? (_a2 = num2(rel[1])) != null ? _a2 : 1 : 0.5;
      const unit2 = /^h/.test(rel[2]) ? H3 : MIN;
      inMs = (amount + (rel[3] ? 0.5 : 0)) * unit2;
    }
    if (cut(/\bpasado manana\b/g).length) {
      day2 = 2;
      dayGiven = true;
    } else if (cut(/(?<!\b(?:la|esta) )\bmanana\b/g).length) {
      day2 = 1;
      dayGiven = true;
    }
    if (cut(/\bhoy\b/g).length) {
      day2 = 0;
      dayGiven = true;
    }
    const wd = cut(new RegExp(`\\b(?:(?:el|este|el proximo|el siguiente|el que viene)\\s+)?(${DAYS.join("|")})(?:\\s+que viene)?\\b`, "g"))[0];
    if (wd) {
      const d2 = DAYS.indexOf(wd[1]);
      day2 = (d2 - now2.getDay() + 7) % 7 || 7;
      dayGiven = true;
    }
    const date = cut(new RegExp(`\\b(?:el\\s+(?:dia\\s+)?|dia\\s+)(\\d{1,2})(?:\\s+de\\s+(${MONTHS.join("|")}))?\\b|\\b(\\d{1,2})\\s+de\\s+(${MONTHS.join("|")})\\b`, "g"))[0];
    if (date) {
      const dd = Number((_b2 = date[1]) != null ? _b2 : date[3]), mm = (_c = date[2]) != null ? _c : date[4];
      const target = new Date(now2.getFullYear(), mm ? MONTHS.indexOf(mm) : now2.getMonth(), dd);
      if (!mm && target < new Date(now2.getFullYear(), now2.getMonth(), now2.getDate())) target.setMonth(target.getMonth() + 1);
      if (mm && target < new Date(now2.getFullYear(), now2.getMonth(), now2.getDate())) target.setFullYear(target.getFullYear() + 1);
      day2 = Math.round((target - new Date(now2.getFullYear(), now2.getMonth(), now2.getDate())) / (24 * H3));
      dayGiven = true;
    }
    const pm = cut(/\b(?:(?:por|de|a) la (manana|tarde|noche|madrugada)|(esta) (manana|tarde|noche)|(?:al|a|a la hora de)l? ?(medio ?dia))\b/g)[0];
    if (pm) {
      part = (_e = (_d = pm[1]) != null ? _d : pm[3]) != null ? _e : "mediodia";
      if (part === "medio dia" || part === "mediodia" || pm[4]) part = "mediodia";
      if (pm[2] === "esta" && day2 == null) {
        day2 = 0;
        dayGiven = true;
      }
    }
    const at = cut(new RegExp(`\\b(?:a|sobre|hacia|para|antes de)\\s+las?\\s+${NUM}(?:[:.h](\\d{2}))?(?:\\s+y\\s+(cuarto|media|${NUM.slice(1, -1)})|\\s+menos\\s+(cuarto|${NUM.slice(1, -1)}))?(?:\\s*(?:h|horas|en punto))?\\b`, "g"))[0];
    if (at) {
      hour2 = num2(at[1]);
      minute = at[2] ? Number(at[2]) : at[3] === "cuarto" ? 15 : at[3] === "media" ? 30 : at[3] ? (_f = num2(at[3])) != null ? _f : 0 : 0;
      if (at[4]) {
        hour2 -= 1;
        minute = 60 - (at[4] === "cuarto" ? 15 : (_g = num2(at[4])) != null ? _g : 0);
      }
    }
    let when = null;
    if (inMs != null) when = new Date(now2.getTime() + inMs);
    else if (hour2 != null || part || dayGiven) {
      const base = new Date(now2);
      base.setHours(0, 0, 0, 0);
      base.setDate(base.getDate() + (day2 != null ? day2 : 0));
      let h = hour2;
      if (h == null) h = (_h = { manana: 9, madrugada: 7, mediodia: 14, tarde: 17, noche: 21 }[part]) != null ? _h : 9;
      else if ((part === "tarde" || part === "noche") && h < 12) h += 12;
      else if (part === "mediodia" && h < 6) h += 12;
      else if (!part && h >= 1 && h <= 6) h += 12;
      when = new Date(base);
      when.setHours(h % 24, minute, 0, 0);
      const late = now2.getHours() >= 20 || now2.getHours() < 6;
      if (!part && hour2 === 12 && day2 == null && late) {
        const night = new Date(now2);
        night.setHours(0, minute, 0, 0);
        if (night <= now2) night.setDate(night.getDate() + 1);
        when = night;
      } else if (!part && hour2 != null && hour2 < 12 && h === hour2 && day2 == null && when <= now2) {
        const later = new Date(when);
        later.setHours(h + 12);
        if (later > now2) when = later;
        else when.setDate(when.getDate() + 1);
      } else if (day2 == null && when <= now2) when.setDate(when.getDate() + 1);
    }
    cut(REMIND);
    const generic = cut(GENERIC).length > 0;
    const wall = cut(WALL).length > 0;
    let shop = false;
    if (!when && !wall) {
      const kept = plain2(keep2());
      const start2 = SHOP_START.exec(kept);
      const span = start2 ? [start2[0].length - start2[1].length, start2[0].length] : null;
      if (new RegExp(SHOP_ANY.source).test(kept)) shop = true;
      else if (start2 && !start2[1].startsWith("necesit")) shop = true;
      else if (start2) shop = looksLikeThings(kept.slice(span[1]));
      else if (generic) shop = looksLikeThings(tidy(keep2()));
      if (shop) {
        cut(SHOP_ANY);
        if (span) cuts.push(span);
      }
    }
    const left = tidy(keep2());
    if (shop) {
      const items = left.split(/\s*,\s*|\s+(?:y|e)\s+/i).map((s) => cap2(tidy(s.replace(/^(?:de|del|unas?|unos?)\s+/i, "")))).filter(Boolean);
      return { kind: "compra", title: items.join(", "), items, when: null, said: text2 };
    }
    if (when && !wall) return { kind: "recordatorio", title: cap2(left) || "Recordatorio", items: [], when, said: text2 };
    return { kind: "pared", title: cap2(left), items: [], when: null, said: text2 };
    function keep2() {
      const gone = new Array(text2.length).fill(false);
      for (const [a, b] of cuts) for (let i = a; i < b; i++) gone[i] = true;
      return [...text2].map((c, i) => gone[i] ? " " : c).join("");
    }
  }
  function tidy(s) {
    let t = s.replace(/\s+/g, " ").replace(/\s+([,.;:])/g, "$1").trim();
    for (let i = 0; i < 4; i++) {
      t = t.replace(/^(?:[,.;:¡!¿?]\s*|(?:que|de|para|a|y|tengo que|hay que|tienes que|tenemos que)\s+(?=\S))/i, "").trim();
      t = t.replace(/(?:\s*[,.;:!?]|\s+(?:a|de|el|la|para|y|que|por|sobre|hacia))$/i, "").trim();
    }
    return t;
  }
  var cap2 = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  var WEEKDAY2 = ["domingo", "lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado"];
  function whenText(when, now2) {
    const d0 = new Date(now2);
    d0.setHours(0, 0, 0, 0);
    const d1 = new Date(when);
    d1.setHours(0, 0, 0, 0);
    const days2 = Math.round((d1 - d0) / (24 * H3));
    const hm3 = `${String(when.getHours()).padStart(2, "0")}:${String(when.getMinutes()).padStart(2, "0")}`;
    const word = days2 === 0 ? "Hoy" : days2 === 1 ? "Ma\xF1ana" : days2 === 2 ? "Pasado ma\xF1ana" : days2 < 7 ? `El ${WEEKDAY2[when.getDay()]}` : `El ${when.getDate()} de ${MONTHS[when.getMonth()]}`;
    return `${word} ${hm3}`;
  }
  async function call(scriptUrl, query) {
    const res = await fetch(`${scriptUrl}?${query}`, { cache: "no-store" });
    return res.json();
  }
  async function save(scriptUrl, it) {
    const q2 = (o) => Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
    if (it.kind === "recordatorio") {
      const j2 = await call(scriptUrl, q2({ recuerda: it.title, inicio: it.when.toISOString() }));
      return { ok: (j2 == null ? void 0 : j2.ok) === true, undo: (j2 == null ? void 0 : j2.id) ? { kind: "evento", ids: [j2.id] } : null, old: (j2 == null ? void 0 : j2.ok) !== true && Array.isArray(j2 == null ? void 0 : j2.eventos) };
    }
    const list = it.kind === "compra" ? "compra" : "pared";
    const j = await call(scriptUrl, q2({ apunta: list, texto: it.kind === "compra" ? it.items.join(", ") : it.title }));
    return { ok: (j == null ? void 0 : j.ok) === true, undo: Array.isArray(j == null ? void 0 : j.ids) && j.ids.length ? { kind: list, ids: j.ids } : null };
  }
  async function undo(scriptUrl, u) {
    const all = await Promise.all(u.ids.map((id) => call(scriptUrl, `deshaz=${u.kind}&id=${encodeURIComponent(id)}`).catch(() => null)));
    return all.every((j) => (j == null ? void 0 : j.ok) === true);
  }

  // js/eventedit.js
  var pad4 = (n) => String(n).padStart(2, "0");
  var dateValue = (d2) => `${d2.getFullYear()}-${pad4(d2.getMonth() + 1)}-${pad4(d2.getDate())}`;
  var timeValue = (d2) => `${pad4(d2.getHours())}:${pad4(d2.getMinutes())}`;
  var DAY = 864e5;
  var canEdit = (e) => !!(e == null ? void 0 : e.id) && e.editable !== false;
  function fromForm(e, { title, day: day2, from, to }) {
    const t = String(title != null ? title : "").trim().slice(0, 120);
    if (!t) return { error: "Falta el t\xEDtulo." };
    const [y, m, d2] = String(day2 != null ? day2 : "").split("-").map(Number);
    if (!y || !m || !d2) return { error: "Falta el d\xEDa." };
    if (e.allDay) {
      const days2 = Math.max(1, Math.round((e.end - e.start) / DAY));
      return { title: t, start: new Date(y, m - 1, d2), end: new Date(y, m - 1, d2 + days2), allDay: true, days: days2 };
    }
    const hm3 = (s) => {
      const x = /^(\d{1,2}):(\d{2})/.exec(String(s != null ? s : ""));
      return x ? [Number(x[1]), Number(x[2])] : null;
    };
    const a = hm3(from);
    if (!a) return { error: "Falta la hora." };
    const start2 = new Date(y, m - 1, d2, a[0], a[1]);
    const b = hm3(to);
    let end = b ? new Date(y, m - 1, d2, b[0], b[1]) : null;
    if (!end || end.getTime() === start2.getTime()) end = new Date(start2.getTime() + Math.max(15 * 6e4, e.end - e.start));
    else if (end < start2) end = new Date(end.getTime() + DAY);
    return { title: t, start: start2, end, allDay: false };
  }
  var changed = (e, n) => n.title !== e.title || n.start.getTime() !== e.start.getTime() || n.end.getTime() !== e.end.getTime();
  var q = (o) => Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  var deleteQuery = (e) => q({ borra: e.id, inicio: e.start.toISOString() });
  var editQuery = (e, n) => {
    var _a2;
    return q({
      cambia: e.id,
      inicio: e.start.toISOString(),
      titulo: n.title,
      ...n.allDay ? { dia: dateValue(n.start), dias: (_a2 = n.days) != null ? _a2 : 1 } : { empieza: n.start.toISOString(), acaba: n.end.toISOString() }
    });
  };
  async function call2(url, query) {
    const res = await fetch(`${url}?${query}`, { cache: "no-store" });
    return res.json();
  }
  var deleteEvent = (url, e) => call2(url, deleteQuery(e));
  var editEvent = (url, e, n) => call2(url, editQuery(e, n));
  function problem(j) {
    var _a2;
    if (!j) return "No hay conexi\xF3n con Google. Prueba otra vez.";
    if (Array.isArray(j.eventos)) return "Falta poner el script nuevo de Google (docs/calendario.md).";
    const err = String((_a2 = j.error) != null ? _a2 : "");
    if (err === "no-encontrado") return "Ese evento ya no est\xE1 en el calendario.";
    if (/permis|permission|access|acceso|not allowed|no tienes/i.test(err)) return "Google no deja cambiar este evento: es de un calendario que no es tuyo.";
    return err ? `Google dice: ${err}` : "No ha salido bien. Prueba otra vez.";
  }

  // js/xmas.js
  var XMAS_KEY = "ipad-wall:navidad";
  function xmasOn() {
    try {
      return localStorage.getItem(XMAS_KEY) !== "off";
    } catch {
      return true;
    }
  }
  function season(t) {
    const m = t.getMonth(), d2 = t.getDate();
    if (m === 11 && d2 >= 6) return { kind: d2 <= 25 ? "santa" : "reyes" };
    if (m === 0 && d2 <= 6) return { kind: "reyes" };
    return null;
  }
  var DAY2 = 864e5;
  var daysTo = (t, month, date) => {
    const a = new Date(t);
    a.setHours(0, 0, 0, 0);
    let b = new Date(a.getFullYear(), month, date);
    if (b < a) b = new Date(a.getFullYear() + 1, month, date);
    return Math.round((b - a) / DAY2);
  };
  var days = (n) => n === 1 ? "1 d\xEDa" : `${n} d\xEDas`;
  function countdown(t) {
    if (!season(t)) return null;
    const m = t.getMonth(), d2 = t.getDate();
    if (m === 11 && d2 <= 22) {
      const n = days(daysTo(t, 11, 24));
      return { icon: "christmas-tree", text: `${n} para Nochebuena`, short: n };
    }
    if (m === 11 && d2 === 23) return { icon: "christmas-tree", text: "Ma\xF1ana es Nochebuena", short: "Ma\xF1ana" };
    if (m === 11 && d2 === 24) return { icon: "star", text: "Hoy es Nochebuena", short: "Nochebuena" };
    if (m === 11 && d2 === 25) return { icon: "christmas-tree", text: "\xA1Feliz Navidad!", short: "\xA1Feliz Navidad!" };
    if (m === 11 && d2 <= 29) {
      const n = days(daysTo(t, 11, 31));
      return { icon: "sparkles", text: `${n} para Nochevieja`, short: n };
    }
    if (m === 11 && d2 === 30) return { icon: "sparkles", text: "Ma\xF1ana es Nochevieja", short: "Ma\xF1ana" };
    if (m === 11 && d2 === 31) {
      if (t.getHours() < 23) return { icon: "sparkles", text: "Hoy es Nochevieja", short: "Nochevieja" };
      const min = 60 - t.getMinutes();
      return { icon: "sparkles", text: `Campanadas en ${min} min`, short: `${min} min` };
    }
    if (m === 0 && d2 === 1) return { icon: "sparkles", text: `\xA1Feliz ${t.getFullYear()}!`, short: `\xA1Feliz ${t.getFullYear()}!` };
    if (m === 0 && d2 <= 4) {
      const n = days(daysTo(t, 0, 6));
      return { icon: "star", text: `${n} para Reyes`, short: n };
    }
    if (m === 0 && d2 === 5) return { icon: "star", text: "Ma\xF1ana es Reyes", short: "Ma\xF1ana" };
    return { icon: "gift", text: "\xA1Feliz d\xEDa de Reyes!", short: "\xA1Feliz Reyes!" };
  }
  function holdToday(t) {
    const f = festMark(t);
    if (!f) return null;
    const at = new Date(t);
    at.setHours(0, 0, 0, 0);
    return new Date(at.getTime() + f.hour * 36e5);
  }
  var FLIGHT_GAP = 3e4;
  function staysAwake(t) {
    const m = t.getMonth(), d2 = t.getDate(), h = t.getHours();
    return m === 11 && d2 === 31 && h >= 23 || m === 0 && d2 === 1 && h === 0 && t.getMinutes() < 30;
  }
  var fireworksNow = (t) => t.getMonth() === 0 && t.getDate() === 1 && t.getHours() === 0 && t.getMinutes() < 5;
  function festMark(day2) {
    const m = day2.getMonth(), d2 = day2.getDate();
    if (m === 11 && d2 === 24) return { hour: 21, icon: "star", label: "Nochebuena" };
    if (m === 11 && d2 === 31) return { hour: 24, icon: "sparkles", label: "Campanadas" };
    return null;
  }
  var RED = "#d63a32";
  var BROWN = "#9a6b45";
  var TAN = "#c9a36b";
  var GOLD = "#e8b33a";
  var SKIN = "#f1c7a1";
  var WHITE = "#fffdf8";
  var reindeer = (x, y, i) => `<g class="xm-rd" transform="translate(${x} ${y})"><g class="xm-bob" style="animation-delay:${(-i * 0.21).toFixed(2)}s">
  <path class="xm-legs a" d="M10 4L18 10M7 5L13 13M-12 4L-21 8M-9 5L-16 12"/>
  <path class="xm-legs b" d="M10 4L12 11L16 11M7 5L7 12L11 13M-12 4L-13 11L-17 12M-9 5L-8 12L-12 13"/>
  <path d="M-16 -3L-20 -6" />
  <path fill="${BROWN}" d="M-16 0Q-17 -7 -8 -8L8 -8Q15 -8 15 -2Q15 4 8 5L-9 5Q-16 5 -16 0Z"/>
  <path fill="${BROWN}" d="M8 -7L13 -17L18 -15L14 -3Z"/>
  <path fill="${BROWN}" d="M13 -19Q14 -23 19 -22L25 -19Q27 -17 24 -16L18 -15Q13 -15 13 -19Z"/>
  <circle cx="19" cy="-19.3" r="0.9" fill="currentColor" stroke="none"/>
  <path d="M15 -21L11 -23M15 -22Q13 -29 8 -31M13.5 -26.5Q10.5 -25.5 9 -27M18 -22Q19 -29 23 -32M19 -27Q22 -27 24 -25.5"/>
  <path stroke="${RED}" stroke-width="2.2" d="M11 -10L14 -2"/>
</g></g>`;
  function sleighArt() {
    const dust = [[10, 46, 1.6], [22, 54, 1.2], [31, 42, 1.9], [16, 34, 1.1], [38, 56, 1.3], [4, 58, 1]].map(([x, y, r2], i) => `<circle class="xm-dust" cx="${x}" cy="${y}" r="${r2}" style="animation-delay:${(-i * 0.35).toFixed(2)}s"/>`).join("");
    return `<svg class="xm-art" viewBox="0 0 300 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <g fill="${GOLD}" stroke="none">${dust}</g>
    <path stroke="${GOLD}" stroke-width="1" d="M93 32Q125 36 150 34M168 34Q182 36 200 34M218 34Q232 36 250 34"/>
    <path fill="${TAN}" d="M47 35Q41 23 51 19Q60 16 62 27Q63 35 56 36Z"/><path d="M51 20L53 16M53 19L57 17"/>
    <path fill="${RED}" d="M64 46Q62 32 72 30Q82 30 84 40L86 46Z"/>
    <path stroke="${RED}" stroke-width="4" d="M80 37Q88 37 92 32"/><circle cx="93" cy="31" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="75" cy="24.5" r="6" fill="${SKIN}"/>
    <path fill="${WHITE}" d="M69 25Q70 35 75 36Q80 35 81 25Q75 29.5 69 25Z"/>
    <path fill="${RED}" d="M69 21L81 21Q84 15 78.5 12Q71 11 69 21Z"/><path stroke="${RED}" stroke-width="2.4" d="M79 12.5Q87 13 89.5 20"/>
    <circle cx="90" cy="21.5" r="2.3" fill="${WHITE}"/><path stroke="${WHITE}" stroke-width="3.2" d="M68.5 21.5H81.5"/>
    <path fill="${RED}" d="M46 57L44 36Q44 32 49 33L57 35L59 46L98 46Q104 46 106 40Q111 41 109 48Q107 57 98 57Z"/>
    <path stroke="${GOLD}" stroke-width="1.4" d="M50 52H101"/>
    <path d="M54 57V64M92 57V64M41 59Q38 64 44 64H104Q114 64 112 55Q111 49 106 51"/>
    ${reindeer(150, 40, 0)}${reindeer(200, 39, 1)}${reindeer(250, 38, 2)}
  </svg>`;
  }
  var camel = (x, y, i, cape, skin, beard) => `<g transform="translate(${x} ${y})"><g class="xm-bob slow" style="animation-delay:${(-i * 0.3).toFixed(2)}s">
  <path class="xm-legs a slow" d="M-16 3L-19 26M-10 3L-8 26M8 3L5 26M14 3L18 26"/>
  <path class="xm-legs b slow" d="M-16 3L-13 26M-10 3L-14 26M8 3L11 26M14 3L10 26"/>
  <path d="M-24 -2Q-28 2 -26 9"/>
  <path fill="${TAN}" d="M-24 -2Q-22 -12 -12 -14Q-4 -26 6 -14Q12 -10 16 -12Q18 -22 22 -28Q25 -32 30 -30L35 -27Q36 -25 33 -25L29 -25Q26 -18 24 -8Q22 4 10 4L-18 4Q-24 4 -24 -2Z"/>
  <circle cx="29" cy="-28.5" r="0.9" fill="currentColor" stroke="none"/>
  <path fill="${cape}" stroke-width="1.2" d="M-14 -12Q-4 -24 6 -12Z"/>
  <path fill="${cape}" d="M-11 -16Q-10 -33 -3 -33Q4 -33 5 -16Z"/>
  <rect x="5" y="-27" width="6" height="6" rx="1" fill="${GOLD}"/>
  <circle cx="-3" cy="-37.5" r="4.6" fill="${skin}"/>
  ${beard ? `<path fill="${WHITE}" d="M-7 -37Q-3 -29.5 1 -37Q-3 -34.5 -7 -37Z"/>` : ""}
  <path fill="${GOLD}" stroke-width="1.1" d="M-7.5 -41L-7.5 -46.5L-5.2 -43.5L-3 -47.5L-0.8 -43.5L1.5 -46.5L1.5 -41Z"/>
</g></g>`;
  function camelsArt() {
    const dust = [[262, 22, 1.4], [252, 28, 1.1], [270, 30, 1], [244, 20, 0.9], [280, 25, 1.2]].map(([x, y, r2], i) => `<circle class="xm-dust" cx="${x}" cy="${y}" r="${r2}" style="animation-delay:${(-i * 0.4).toFixed(2)}s"/>`).join("");
    return `<svg class="xm-art" viewBox="0 0 330 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <g fill="${GOLD}" stroke="none">${dust}</g>
    <g class="xm-star"><path fill="${GOLD}" stroke="${GOLD}" stroke-width="1" d="M308 9L310.6 15.6L317.6 15.8L312.1 20.1L314.1 26.9L308 23L301.9 26.9L303.9 20.1L298.4 15.8L305.4 15.6Z"/>
      <path stroke="${GOLD}" stroke-width="1.2" d="M308 2V5M320 18H323M293 18H296M318 7L316 9M298 7L300 9"/></g>
    ${camel(52, 58, 0, "#c0392b", SKIN, true)}${camel(135, 57, 1, "#2f8f5b", "#e6b08a", false)}${camel(218, 58, 2, "#7b4bb0", "#7b4f35", false)}
  </svg>`;
  }
  function snowHtml(n = 28) {
    let s = 7;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: n }, () => {
      const size = (2 + rnd() * 3.2).toFixed(1), dur = (14 + rnd() * 14).toFixed(1);
      return `<i style="left:${(rnd() * 100).toFixed(1)}%;--s:${size}px;--dx:${Math.round(rnd() * 80 - 40)}px;animation-duration:${dur}s;animation-delay:${(-rnd() * Number(dur)).toFixed(1)}s"></i>`;
    }).join("");
  }
  function fireworksHtml() {
    const spots = [[18, 22, "#f2c14e", 0], [72, 16, "#ff6b6b", 0.6], [45, 30, "#7fd1ff", 1.2], [85, 38, "#9ee37d", 1.8], [30, 12, "#ffffff", 2.4], [60, 40, "#d58cff", 3]];
    const rays2 = Array.from({ length: 12 }, (_, i) => {
      const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
      return `<path d="M${(c * 10).toFixed(1)} ${(s * 10).toFixed(1)}L${(c * 30).toFixed(1)} ${(s * 30).toFixed(1)}"/><circle cx="${(c * 34).toFixed(1)}" cy="${(s * 34).toFixed(1)}" r="2"/>`;
    }).join("");
    return spots.map(([x, y, c, d2]) => `<svg class="xm-burst" viewBox="-40 -40 80 80" style="left:${x}%;top:${y}%;color:${c};animation-delay:${d2}s" aria-hidden="true"
    fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${rays2}</svg>`).join("");
  }

  // js/feasts.js
  var DAY3 = 864e5;
  var midnight = (y, m, d2) => new Date(y, m, d2);
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d2 = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d2 - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    return midnight(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  var BIG = 7;
  var SMALL = 3;
  function ofYear(y) {
    const at = (m, d2, name, art, lead = SMALL, more = {}) => ({ name, art, lead, date: midnight(y, m - 1, d2), ...more });
    const E = easter(y), fromEaster = (n, name, art, lead = SMALL) => ({ name, art, lead, date: midnight(y, E.getMonth(), E.getDate() + n) });
    const mother = midnight(y, 4, 1 + (7 - midnight(y, 4, 1).getDay()) % 7);
    return [
      at(1, 1, "A\xF1o Nuevo", "fireworks", 0),
      at(1, 6, "Reyes", "crown", BIG, { xmas: true }),
      at(1, 22, "San Vicente M\xE1rtir", "flags"),
      at(2, 14, "San Valent\xEDn", "heart"),
      at(3, 19, "San Jos\xE9", "fire", BIG, { long: "Fallas, San Jos\xE9" }),
      fromEaster(-2, "Viernes Santo", "candle"),
      fromEaster(0, "Domingo de Pascua", "egg"),
      fromEaster(1, "Lunes de Pascua", "egg", 0),
      fromEaster(8, "San Vicente Ferrer", "flags"),
      at(5, 1, "D\xEDa del Trabajo", "flags"),
      { name: "D\xEDa de la Madre", art: "heart", lead: SMALL, date: mother },
      at(6, 23, "Noche de San Juan", "fire"),
      at(6, 24, "San Juan", "fire", 0),
      at(8, 15, "La Asunci\xF3n", "flags"),
      at(10, 9, "D\xEDa de la Comunitat", "flags"),
      at(10, 12, "Fiesta Nacional", "flags", 2),
      at(10, 31, "Halloween", "pumpkin"),
      at(11, 1, "Todos los Santos", "candle", 0),
      at(12, 6, "D\xEDa de la Constituci\xF3n", "flags"),
      at(12, 8, "La Inmaculada", "flags", 1),
      at(12, 24, "Nochebuena", "tree", BIG, { xmas: true }),
      at(12, 25, "Navidad", "tree", 0),
      at(12, 31, "Nochevieja", "clock", BIG, { xmas: true })
    ];
  }
  function feast(t, { count = true } = {}) {
    var _a2;
    const today = midnight(t.getFullYear(), t.getMonth(), t.getDate());
    return (_a2 = [...ofYear(t.getFullYear()), ...ofYear(t.getFullYear() + 1)].map((f) => ({ ...f, days: Math.round((f.date - today) / DAY3) })).filter((f) => f.days === 0 || f.days > 0 && f.days <= f.lead && (count || !f.xmas)).sort((a, b) => a.days - b.days).map(({ name, long, art, date, days: days2 }) => ({ name: long != null ? long : name, art, date, days: days2 }))[0]) != null ? _a2 : null;
  }
  var GOLD2 = "#ffc94a";
  var RED2 = "#ea6257";
  var GREEN = "#4cbb5f";
  var CREAM = "#fff4dc";
  var LILAC = "#b79cf2";
  var SKY2 = "#7cc8ff";
  var LINE = "#0f1830";
  var rays = (x, y, r1, r2, n, color, w = 3) => `<g stroke="${color}" stroke-width="${w}">${Array.from({ length: n }, (_, i) => {
    const a = i * 2 * Math.PI / n - Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
    return `<path d="M${(x + c * r1).toFixed(1)} ${(y + s * r1).toFixed(1)}L${(x + c * r2).toFixed(1)} ${(y + s * r2).toFixed(1)}"/>`;
  }).join("")}</g>`;
  var star = (x, y, r2, color = GOLD2) => `<path fill="${color}" d="M${Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5 - Math.PI / 2, q2 = i % 2 ? r2 * 0.45 : r2;
    return `${(x + Math.cos(a) * q2).toFixed(1)} ${(y + Math.sin(a) * q2).toFixed(1)}`;
  }).join("L")}Z"/>`;
  var dots = (list) => list.map(([x, y, r2, c]) => `<circle cx="${x}" cy="${y}" r="${r2}" fill="${c}"/>`).join("");
  var flag = (x, y, c) => `<path fill="${c}" d="M${x - 9} ${y}L${x + 9} ${y}L${x} ${y + 21}Z"/>`;
  var ART = {
    // the clock of the Puerta del Sol at midnight, and the grapes
    clock: `${rays(97, 24, 6, 15, 10, RED2)}${rays(20, 28, 5, 12, 10, SKY2)}<circle cx="54" cy="62" r="39" fill="${CREAM}" stroke="${GOLD2}" stroke-width="6"/>
    ${rays(54, 62, 29, 33, 12, "#8a7a5c", 2.6)}<path stroke="${LINE}" stroke-width="5" d="M54 62V39M54 62L49 44"/><circle cx="54" cy="62" r="4" fill="${LINE}"/>
    <path stroke="${GREEN}" stroke-width="4" d="M92 73Q92 66 99 63"/>${dots([[84, 80, 7.5, LILAC], [97, 79, 7.5, "#9f80e6"], [90, 90, 7.5, "#9f80e6"], [103, 90, 7.5, LILAC], [96, 101, 7.5, LILAC]])}`,
    fireworks: `${rays(42, 46, 10, 30, 14, GOLD2, 4)}${rays(88, 34, 7, 20, 12, RED2, 3.4)}${rays(84, 84, 8, 23, 12, SKY2, 3.6)}${dots([[42, 46, 4, CREAM], [88, 34, 3, CREAM], [84, 84, 3, CREAM], [20, 88, 3, LILAC], [32, 98, 2.4, GOLD2], [112, 60, 2.6, GREEN], [60, 14, 2.4, LILAC]])}`,
    tree: `<rect x="53" y="94" width="14" height="16" rx="2" fill="#a9713f"/><path fill="#3a9d57" d="M60 50L94 96H26Z"/><path fill="${GREEN}" d="M60 32L86 70H34Z"/><path fill="#63cc76" d="M60 17L78 46H42Z"/>
    ${star(60, 15, 11)}${dots([[52, 42, 3.6, RED2], [68, 60, 3.8, GOLD2], [48, 64, 3.8, SKY2], [42, 86, 4, GOLD2], [61, 82, 4, RED2], [79, 87, 4, LILAC]])}`,
    crown: `${star(60, 17, 11)}<path fill="${GOLD2}" d="M20 44L40 64L60 36L80 64L100 44L92 92H28Z"/><rect x="27" y="90" width="66" height="13" rx="4" fill="#f0a92e"/>
    ${dots([[20, 42, 5.5, RED2], [60, 35, 5.5, SKY2], [100, 42, 5.5, GREEN], [43, 96.5, 3.6, RED2], [60, 96.5, 3.6, CREAM], [77, 96.5, 3.6, SKY2]])}<path fill="${LILAC}" d="M60 68L68 78L60 88L52 78Z"/>`,
    heart: `<path fill="${RED2}" d="M60 102Q14 70 14 43Q14 20 36 20Q52 20 60 36Q68 20 84 20Q106 20 106 43Q106 70 60 102Z"/><path stroke="#ffb8b0" stroke-width="6" d="M28 44Q28 33 38 32"/>`,
    fire: `<path stroke="#a9713f" stroke-width="10" d="M32 103L88 91M32 91L88 103"/><path fill="${RED2}" d="M60 92Q26 92 26 62Q26 46 40 36Q41 48 48 50Q46 26 66 10Q66 30 80 40Q94 50 94 66Q94 92 60 92Z"/>
    <path fill="#f59a3c" d="M61 92Q38 92 38 70Q38 60 47 54Q50 62 56 61Q54 46 66 36Q68 48 76 56Q83 63 83 71Q83 92 61 92Z"/><path fill="#ffe08a" d="M61 92Q48 92 48 79Q48 71 60 60Q73 71 73 80Q73 92 61 92Z"/>`,
    candle: `<circle cx="60" cy="32" r="27" fill="${GOLD2}" opacity=".18"/><path fill="${GOLD2}" d="M60 10Q74 28 71 37Q68 47 60 47Q52 47 49 37Q46 28 60 10Z"/><path fill="${CREAM}" d="M60 27Q66 36 64 40Q62 44 60 44Q58 44 56 40Q54 36 60 27Z"/>
    <path stroke="${CREAM}" stroke-width="3" d="M60 45V55"/><rect x="44" y="54" width="32" height="47" rx="5" fill="${CREAM}"/><path fill="#e3d3ae" d="M44 66Q52 74 52 60Q60 72 62 59Q70 68 76 60V56Q76 54 71 54H49Q44 54 44 59Z"/><path stroke="${GOLD2}" stroke-width="7" d="M30 104H90"/>`,
    egg: `<path fill="${SKY2}" d="M60 12Q96 48 96 74Q96 106 60 106Q24 106 24 74Q24 48 60 12Z"/><path stroke="${GOLD2}" stroke-width="7" d="M30 56L42 47L54 56L66 47L78 56L90 48"/><path stroke="${RED2}" stroke-width="7" d="M27 88Q43 98 60 90Q77 82 93 90"/>${dots([[38, 72, 5, CREAM], [60, 72, 5, CREAM], [82, 72, 5, CREAM]])}`,
    pumpkin: `<path stroke="${GREEN}" stroke-width="8" d="M60 34Q60 20 70 15"/><ellipse cx="36" cy="68" rx="24" ry="32" fill="#e07a22"/><ellipse cx="84" cy="68" rx="24" ry="32" fill="#e07a22"/><ellipse cx="60" cy="68" rx="27" ry="35" fill="#f59a3c"/>
    <path fill="${LINE}" d="M34 62L43 48L52 62ZM68 62L77 48L86 62ZM30 75Q60 90 90 75Q84 95 60 95Q36 95 30 75Z"/><path fill="#f59a3c" d="M52 81H60V89H52ZM66 87H73V95H66Z"/>`,
    flags: `<path stroke="${CREAM}" stroke-width="3" d="M8 26Q60 58 112 26M8 66Q60 98 112 66"/>${flag(24, 34, RED2)}${flag(48, 41, GOLD2)}${flag(72, 41, SKY2)}${flag(96, 34, GREEN)}${flag(24, 74, SKY2)}${flag(48, 81, GREEN)}${flag(72, 81, RED2)}${flag(96, 74, GOLD2)}`,
    cake: `<path fill="${CREAM}" d="M20 72Q20 60 32 60H88Q100 60 100 72V100H20Z"/><path fill="${RED2}" d="M20 72Q20 60 32 60H88Q100 60 100 72V76Q92 86 84 76Q76 86 68 76Q60 86 52 76Q44 86 36 76Q28 86 20 76Z"/><path stroke="${GOLD2}" stroke-width="7" d="M12 103H108"/>
    <path stroke="${SKY2}" stroke-width="7" d="M38 58V42"/><path stroke="${LILAC}" stroke-width="7" d="M60 58V38"/><path stroke="${GREEN}" stroke-width="7" d="M82 58V42"/>
    <g fill="${GOLD2}"><path d="M38 18Q46 30 38 36Q30 30 38 18Z"/><path d="M60 13Q68 26 60 32Q52 26 60 13Z"/><path d="M82 18Q90 30 82 36Q74 30 82 18Z"/></g>`
  };
  var feastArt = (name) => {
    var _a2;
    return `<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${(_a2 = ART[name]) != null ? _a2 : ART.flags}</svg>`;
  };

  // js/board.js
  var MIN2 = 6e4;
  var H4 = 60 * MIN2;
  var LEAVE_WINDOW = 60;
  var GREY = "#8e9bb3";
  var WD = ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"];
  var WEEK2 = ["Domingo", "Lunes", "Martes", "Mi\xE9rcoles", "Jueves", "Viernes", "S\xE1bado"];
  var MONTH = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var MONTHS2 = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var pad5 = (n) => String(n).padStart(2, "0");
  var sameDay7 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var ymd4 = (d2) => `${d2.getFullYear()}-${pad5(d2.getMonth() + 1)}-${pad5(d2.getDate())}`;
  var dayAfter = (t, n) => {
    const d2 = new Date(t);
    d2.setHours(0, 0, 0, 0);
    d2.setDate(d2.getDate() + n);
    return d2;
  };
  var hoursIn = (d2, day2) => (d2 - dayAfter(day2, 0)) / H4;
  function inText(ms) {
    const m = Math.max(1, Math.round(ms / MIN2));
    return m < 60 ? `en ${m} min` : m % 60 ? `en ${Math.floor(m / 60)} h ${m % 60} min` : `en ${m / 60} h`;
  }
  function shortPlace(s) {
    const p = String(s != null ? s : "").split(",").map((x) => x.trim()).filter(Boolean);
    if (!p.length) return "";
    return p[1] && /^\d+\s?[a-z]?$/i.test(p[1]) ? `${p[0]}, ${p[1]}` : p[0];
  }
  function backdrop(h, rise, set, sky = null) {
    var _a2;
    const day2 = (_a2 = { storm: "tormenta", rain: "lluvia", cloud: "nublado" }[sky]) != null ? _a2 : null;
    const key = day2 ? [[rise - 1, "noche"], [rise + 0.3, day2], [set - 0.3, day2], [set + 1, "noche"]] : [[rise - 1, "noche"], [rise - 0.1, "amanecer"], [rise + 0.5, "amanecer"], [rise + 1.8, "sol"], [set - 2, "sol"], [set - 0.4, "atardecer"], [set + 0.2, "atardecer"], [set + 1.1, "noche"]];
    const wet = sky === "rain" || sky === "storm";
    if (h <= key[0][0] || h >= key[key.length - 1][0]) return { a: "noche", b: wet ? day2 : "noche", t: wet ? 0.35 : 0 };
    const i = key.findIndex((k2) => k2[0] > h);
    const [x, a] = key[i - 1], [y, b] = key[i];
    const k = (h - x) / (y - x), t = a === b ? 0 : Math.round(k * k * (3 - 2 * k) * 1e3) / 1e3;
    if (wet && a !== b) return a === "noche" ? { a, b, t: 0.35 + 0.65 * t } : { a: b, b: a, t: 1 - 0.65 * t };
    return { a, b, t };
  }
  var isWet = (x) => {
    var _a2, _b2;
    return ((_a2 = x.prob) != null ? _a2 : 0) >= 50 || ((_b2 = x.precip) != null ? _b2 : 0) >= 0.3;
  };
  function hourKind(x) {
    const k = weatherKind(x.code, true);
    if (k === "snow") return "snow";
    if (k === "storm") return "storm";
    if (isWet(x)) return "rain";
    return k === "sun" || k === "partly" ? "sun" : "cloud";
  }
  var isRainy = (k) => k === "rain" || k === "storm" || k === "snow";
  function stretches(hours) {
    const out = [];
    for (const h of hours) {
      const last = out[out.length - 1];
      if (last && last.k === h.k) last.n++;
      else out.push({ k: h.k, from: h.h, n: 1 });
    }
    const join = (i) => {
      const a = out[i - 1], b = out[i + 1], into = !a ? b : !b ? a : a.n >= b.n ? a : b;
      if (into === b) b.from = out[i].from;
      into.n += out[i].n;
      out.splice(i, 1);
      for (let j = 1; j < out.length; j++) if (out[j].k === out[j - 1].k) {
        out[j - 1].n += out[j].n;
        out.splice(j, 1);
        j--;
      }
    };
    for (let i = 1; i < out.length; i++) if (out[i].n < 2 && !isRainy(out[i].k) && out.length > 1) {
      join(i);
      i = 0;
    }
    while (out.length > 3) {
      let k = -1;
      out.forEach((s, i) => {
        if (i && (k < 0 || s.n + (isRainy(s.k) ? 100 : 0) < out[k].n + (isRainy(out[k].k) ? 100 : 0))) k = i;
      });
      join(k);
    }
    return out;
  }
  var SAY = { sun: "sol", partly: "sol y nubes", cloud: "nublado", fog: "niebla", rain: "lluvia", storm: "tormentas", snow: "nieve" };
  function weather(f, t, set, triedFetch) {
    var _a2, _b2, _c, _d, _e, _f;
    if (!(f == null ? void 0 : f.current)) return { empty: triedFetch ? "Sin datos del tiempo" : "Cargando el tiempo\u2026" };
    const c = f.current, kind = weatherKind(c.code, c.isDay);
    const start2 = new Date(t);
    start2.setMinutes(0, 0, 0);
    const rest = ((_a2 = f.hourly) != null ? _a2 : []).filter((x) => x.time >= start2 && sameDay7(x.time, t));
    const feels = Math.abs(((_b2 = c.feels) != null ? _b2 : c.temp) - c.temp) >= 3 ? c.feels : null;
    const w = { kind, temp: c.temp, text: weatherText(c.code), feels, soon: null, rest: null, wet: false, segs: null, air: null, days: [] };
    const r2 = rainOutlook(f, t);
    const stop = /Parará hacia las (\d{1,2}:\d\d)/.exec(r2), begin = /^Empezará a llover en unos (\d+) min/.exec(r2);
    if (stop) w.soon = `parar\xE1 hacia las ${stop[1]}`;
    else if (begin) w.soon = `llover\xE1 en unos ${begin[1]} min`;
    if (t.getHours() >= 20) {
      const d2 = ((_c = f.daily) != null ? _c : []).find((x) => sameDay7(x.date, dayAfter(t, 1)));
      if (d2) {
        const k = ((_d = d2.prob) != null ? _d : 0) >= 50 ? "rain" : weatherKind(d2.code, true);
        w.wet = isRainy(k);
        w.rest = `Ma\xF1ana ${(_e = SAY[k]) != null ? _e : "nublado"}, de ${d2.min}\xB0 a ${d2.max}\xB0`;
      }
    } else if (rest.length) {
      const hours = rest.map((x, i) => ({ h: x.time.getHours(), k: i === 0 && isRainy(weatherKind(c.code, true)) ? weatherKind(c.code, true) : hourKind(x) }));
      const segs2 = stretches(hours), temps = rest.map((x) => x.temp).filter((x) => x != null);
      if (segs2.length > 1) w.segs = segs2;
      else if (segs2[0].k === "sun") w.rest = hoursIn(t, t) > set - 1.5 ? `Sin cambios, m\xEDnima ${Math.min(...temps)}\xB0` : `Sol todo el d\xEDa, m\xE1xima ${Math.max(...temps, c.temp)}\xB0`;
      else {
        w.rest = `${isRainy(segs2[0].k) ? "Lluvia" : "Sin cambios"} hasta la noche`;
        w.wet = isRainy(segs2[0].k);
      }
    }
    w.days = ((_f = f.daily) != null ? _f : []).filter((d2) => d2.date >= dayAfter(t, 1)).slice(0, 5).map((d2) => {
      var _a3;
      const k = weatherKind(d2.code, true);
      return { name: WD[d2.date.getDay()], k: ((_a3 = d2.prob) != null ? _a3 : 0) >= 50 && !isRainy(k) ? "rain" : k, max: d2.max, min: d2.min };
    });
    return w;
  }
  var WARN_ICON = [[/viento/, "wind"], [/nieve|hielo|frío/, "snowflake"], [/lluvia|inundac/, "cloud-rain"], [/torment/, "bolt"], [/coster|oleaje/, "ripple"], [/calor/, "temperature"]];
  var hour = (d2) => d2.getHours() === 23 && d2.getMinutes() >= 55 ? "24" : d2.getMinutes() ? fmtTime(d2) : String(d2.getHours());
  function warnWhen(w, t) {
    const word = (d2) => sameDay7(d2, t) ? "hoy" : sameDay7(d2, dayAfter(t, 1)) ? "ma\xF1ana" : `el ${WEEK2[d2.getDay()].toLowerCase()}`;
    const cap5 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const at = (d2) => {
      const h = hour(d2);
      return h === "24" || h === "0" ? "medianoche" : `las ${h}${h.includes(":") ? "" : " h"}`;
    };
    const end = w.to.getHours() === 0 && w.to.getMinutes() === 0 ? new Date(w.to - MIN2) : w.to;
    if (w.from <= t) return sameDay7(end, t) ? `Hoy hasta ${at(end)}` : `Hasta ${word(end)} a ${at(end)}`;
    if (!sameDay7(w.from, end)) return `Desde ${word(w.from)} a ${at(w.from)}`;
    const a = hour(w.from), b = hour(end);
    return `${cap5(word(w.from))} de ${a} a ${b}${b.includes(":") || a.includes(":") ? "" : " h"}`;
  }
  var warnView = (w, t) => {
    var _a2;
    return { level: w.level, what: w.type, icon: ((_a2 = WARN_ICON.find(([re]) => re.test(w.type))) != null ? _a2 : [0, "alert-triangle"])[1], when: warnWhen(w, t) };
  };
  function dayLine(name, day2, list, t, sun2, { dusk = null, fest = null } = {}) {
    const hs = (d2) => Math.max(0, Math.min(24, hoursIn(d2, day2)));
    const h = t ? hoursIn(t, day2) : 0, rise = sun2.rise, set = sun2.set;
    const from = Math.max(0, Math.min(7, ...t ? [Math.floor(h)] : [], ...list.map((e) => Math.floor(hs(e.start)))));
    const to = Math.min(24, Math.max(from + 10, set + 0.8, h + 3, fest ? fest.hour + 0.5 : 0, ...list.map((e) => sameDay7(e.start, e.end) ? hs(e.end) + 0.4 : 24)));
    const cut = t ? Math.min(0.13, Math.max(0, (h - from) / (to - from))) : 0, start2 = t ? Math.max(from, h) : from;
    const at = (x) => {
      const p = x <= start2 && t ? (x - from) / Math.max(0.01, start2 - from) * cut : cut + (x - start2) / (to - start2) * (1 - cut);
      return Math.round(Math.max(0, Math.min(1, p)) * 1e4) / 1e4;
    };
    let next = true;
    const stops = list.map((e) => {
      var _a2;
      const past = !!t && e.end <= t, s = { ref: e.ref, title: e.title, time: fmtTime(e.start), icon: e.icon, color: e.color, at: at(hs(e.start)), past, next: !past && next, leave: (_a2 = e.leave) != null ? _a2 : null, walk: !!e.walk };
      if (!past) next = false;
      return s;
    });
    const marks = [];
    const hhmm = (x) => `${pad5(Math.floor(x))}:${pad5(Math.round(x % 1 * 60) % 60)}`;
    if (!t || h < rise) marks.push({ at: at(rise), text: hhmm(rise), icon: "sunrise" });
    if (!t || h < set) marks.push({ at: at(set), text: hhmm(set), icon: "sunset-2", dusk });
    if (fest && (!t || h < fest.hour)) marks.push({ at: at(fest.hour), text: fest.label, icon: fest.icon, fest: true });
    return { name, sub: t ? null : `${WD[day2.getDay()]} ${day2.getDate()}`, stops, marks, now: t ? Math.round(cut * 1e4) / 1e4 : null, light: [at(Math.max(rise, from)), at(Math.min(set, to))] };
  }
  function power(series, t) {
    const start2 = new Date(t);
    start2.setMinutes(0, 0, 0);
    const days2 = /* @__PURE__ */ new Map();
    const dayOf = (d2) => {
      const k = ymd4(d2);
      if (!days2.has(k)) days2.set(k, series.filter((x) => sameDay7(x.time, d2)));
      return days2.get(k);
    };
    const bars = series.filter((x) => x.time - start2 >= -3 * H4 && x.time - start2 <= 20 * H4).sort((a, b) => a.time - b.time).map((x) => ({ v: x.value, h: x.time.getHours(), l: priceLevel(x.value, dayOf(x.time)), past: x.time < start2, cur: x.time.getTime() === start2.getTime(), tomorrow: !sameDay7(x.time, t) }));
    const i = bars.findIndex((b) => b.cur);
    if (i < 0) return null;
    const cur = bars[i], fut = bars.slice(i), end = (b) => (b.h + 1) % 24;
    const until = (h) => h === 0 ? "medianoche" : `las ${h} h`, span = (a, b) => `de ${a} a ${b === 0 ? 24 : b} h`;
    const block = (from) => {
      var _a2;
      let n = from;
      while (((_a2 = fut[n + 1]) == null ? void 0 : _a2.l) === "cara") n++;
      return n;
    };
    const day2 = (b) => b.tomorrow && t.getHours() < 20 ? "ma\xF1ana " : "";
    let note2;
    if (cur.l === "cara") note2 = { tone: "cara", text: `Cara hasta ${until(end(fut[block(0)]))}` };
    else {
      const j = fut.findIndex((b) => b.l === "cara");
      let best = null;
      for (let x = 0; x + 2 < fut.length; x++) {
        const s = fut[x].v + fut[x + 1].v + fut[x + 2].v;
        if (fut[x].l === "barata" && fut[x + 2].l === "barata" && (!best || s < best.s - 1e-9)) best = { s, x };
      }
      if (j > 0 && j <= 2) note2 = { tone: "cara", text: `Cara ${span(fut[j].h, end(fut[block(j)]))}` };
      else if (best) note2 = { tone: "barata", text: best.x === 0 ? `Barata hasta ${until(end(fut[2]))}` : `M\xE1s barata ${day2(fut[best.x])}${span(fut[best.x].h, end(fut[best.x + 2]))}` };
      else note2 = { tone: "media", text: "Lo barato ya pas\xF3" };
    }
    return { now: cur.v, level: cur.l, bars, note: note2 };
  }
  function sea(boat, t, warnings, forecast) {
    const s = boatSummary(boat, t, warnings, forecast, { today: t.getHours() < 12 });
    if (!s) return null;
    const wd = (s.which === "Hoy" ? t : dayAfter(t, 1)).getDay(), out = wd === 5 || wd === 6 || wd === 0;
    const word = (out ? { verde: "Buen d\xEDa para salir", ambar: "Con precauci\xF3n", rojo: "Mejor no salir" } : { verde: "Mar tranquilo", ambar: "Algo movido", rojo: "Mar revuelto" })[s.level];
    return {
      level: s.level,
      sky: s.sky,
      gust: s.gust,
      dir: s.dir,
      wave: s.wave,
      water: s.sstDay == null ? null : Math.round(s.sstDay),
      best: out ? s.best : null,
      when: s.which,
      word,
      out,
      warn: s.coastal ? { level: s.coastal.level, when: warnWhen(s.coastal, t) } : null
    };
  }
  var DAYS2 = 24 * H4;
  function lastDay(e, t) {
    if (!e.allDay || !e.day) return null;
    const [y, m, d2] = e.day.split("-").map(Number), n = Math.max(1, Math.round((e.end - e.start) / DAYS2) || 1), last = new Date(y, m - 1, d2 + n - 1);
    return e.day <= ymd4(t) && last >= dayAfter(t, 0) ? last : null;
  }
  var isFeastCalendar = (e) => {
    var _a2;
    return /festiv|holiday/i.test((_a2 = e.calendar) != null ? _a2 : "");
  };
  var daysTo2 = (d2, t) => Math.round((dayAfter(d2, 0) - dayAfter(t, 0)) / DAYS2);
  var dayWord3 = (d2, t) => {
    const n = daysTo2(d2, t);
    return n === 0 ? "hoy" : n === 1 ? "ma\xF1ana" : `el ${WEEK2[d2.getDay()].toLowerCase()}${n > 6 ? ` ${d2.getDate()}` : ""}`;
  };
  var cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function bestOut(f, day2, from, to) {
    var _a2, _b2;
    const hs = ((_a2 = f == null ? void 0 : f.hourly) != null ? _a2 : []).filter((x) => sameDay7(x.time, day2) && x.time.getHours() >= Math.floor(from) && x.time.getHours() + 1 <= to && x.temp != null);
    const cost = (x) => {
      var _a3;
      return Math.abs(x.temp - 21) + ((_a3 = { sun: 0, partly: 0.5 }[weatherKind(x.code, true)]) != null ? _a3 : 2);
    };
    const dry = (x) => {
      var _a3, _b3;
      return ((_a3 = x.prob) != null ? _a3 : 0) < 40 && ((_b3 = x.precip) != null ? _b3 : 0) < 0.2 && !isRainy(weatherKind(x.code, true));
    };
    let best = null;
    for (let i = 0; i + 1 < hs.length; i++) {
      const [a, b] = [hs[i], hs[i + 1]];
      if (b.time - a.time !== H4 || !dry(a) || !dry(b)) continue;
      const c = cost(a) + cost(b);
      if (!best || c < best.c - 1e-9) best = { c, from: a.time.getHours(), to: a.time.getHours() + 2, temp: Math.round(Math.max(a.temp, b.temp)), sky: (_b2 = SAY[weatherKind(b.code, true)]) != null ? _b2 : "nublado" };
    }
    return best && { from: best.from, to: best.to, temp: best.temp, sky: best.sky };
  }
  var clockOf = (x) => {
    const m = Math.round(x * 60);
    return `${pad5(Math.floor(m / 60))}:${pad5(m % 60)}`;
  };
  function sunCard(f, t, sunOf) {
    var _a2;
    if (!((_a2 = f == null ? void 0 : f.daily) == null ? void 0 : _a2.length)) return null;
    const h = hoursIn(t, t), late = h >= sunOf(0).set, day2 = dayAfter(t, late ? 1 : 0), { rise, set } = sunOf(late ? 1 : 0);
    const best = bestOut(f, day2, late ? rise + 0.5 : Math.max(h, rise + 0.5), set);
    const up = !late && h >= rise, on = up && best && best.from <= h;
    const out = !best ? null : on ? `hasta las ${best.to} h` : `de ${best.from} a ${best.to} h`;
    const light = up ? `Se pone el sol a las ${clockOf(set)}` : `${late ? "Ma\xF1ana amanece" : "Amanece"} a las ${clockOf(rise)}`;
    const at = (x) => Math.round(Math.max(0, Math.min(1, (x - rise) / (set - rise))) * 1e3) / 1e3;
    return {
      kind: "sun",
      title: out ? `Mejor rato para salir${late ? " ma\xF1ana" : ""}: ${out}` : up ? `Puesta de sol, ${clockOf(set)}` : light,
      sub: out ? [`${cap1(best.sky)} y ${best.temp}\xB0`, light] : up ? [`Quedan ${inText((set - h) * H4).slice(3)} de luz`] : [],
      rise: clockOf(rise),
      set: clockOf(set),
      now: up ? at(h) : null,
      best: best ? [at(best.from), at(best.to)] : null
    };
  }
  function todaySlot(events, t) {
    const e = events.find((x) => !isFeastCalendar(x) && lastDay(x, t));
    if (!e) return null;
    const last = lastDay(e, t);
    return { kind: "allday", ref: e.ref, title: e.title, icon: e.icon, art: e.icon === "cake" ? "cake" : null, color: e.color, sub: [sameDay7(last, t) ? "Hoy, todo el d\xEDa" : `Hoy y hasta ${dayWord3(last, t)}`, ...e.place ? [e.place] : []] };
  }
  function feastSlot(f, t, xmas) {
    if (!f) return null;
    const long = `${WEEK2[f.date.getDay()].toLowerCase()} ${f.date.getDate()} de ${MONTHS2[f.date.getMonth()]}`;
    const bells = f.name === "Nochevieja" && !f.days ? dayAfter(t, 1) - t : null;
    return { kind: "feast", title: f.name, art: f.art, tag: f.days > 1 ? `en ${f.days} d\xEDas` : f.days ? "ma\xF1ana" : null, sub: [f.days ? cap1(long) : bells ? `Hoy, campanadas ${inText(bells)}` : `Hoy, ${long}`], xmas: xmas && ["clock", "crown", "tree", "fireworks"].includes(f.art) };
  }
  function nextSlot(events, t) {
    const when = (e2) => e2.allDay ? /* @__PURE__ */ new Date(`${e2.day}T00:00`) : e2.start;
    const e = events.filter((x) => !isFeastCalendar(x) && when(x) > t).sort((a, b) => when(a) - when(b))[0];
    if (!e) return null;
    const n = daysTo2(when(e), t);
    return { kind: "next", ref: e.ref, title: e.title, icon: e.icon, art: null, color: e.color, tag: n > 1 ? `en ${n} d\xEDas` : null, sub: [cap1(e.allDay ? `${dayWord3(when(e), t)}, todo el d\xEDa` : `${dayWord3(e.start, t)} a las ${fmtTime(e.start)}`), ...e.place ? [e.place] : []] };
  }
  function board(x) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
    const { t, forecast: f = null, xmas = false } = x;
    const h = hoursIn(t, t);
    const daily = (n) => {
      var _a3;
      return ((_a3 = f == null ? void 0 : f.daily) != null ? _a3 : []).find((d2) => sameDay7(d2.date, dayAfter(t, n)));
    };
    const sunOf = (n) => {
      const d2 = daily(n), day2 = dayAfter(t, n);
      return { rise: (d2 == null ? void 0 : d2.sunrise) ? hoursIn(d2.sunrise, day2) : 7.5, set: (d2 == null ? void 0 : d2.sunset) ? hoursIn(d2.sunset, day2) : 19 };
    };
    const sun2 = sunOf(0);
    const events = ((_a2 = x.events) != null ? _a2 : []).map((e, ref) => {
      var _a3, _b3;
      return { ...e, ref, icon: (_a3 = eventIcon(e.title)) != null ? _a3 : "calendar-event", color: /^#[0-9a-f]{6}$/i.test((_b3 = e.color) != null ? _b3 : "") ? e.color : GREY, place: shortPlace(e.place) };
    });
    const timed = events.filter((e) => !e.allDay).sort((a, b) => a.start - b.start);
    const today = timed.filter((e) => sameDay7(e.start, t));
    const ahead = timed.filter((e) => e.end > t && (sameDay7(e.start, t) || e.start < t));
    let hero2 = null;
    const trip = x.trip, out = trip ? timed.find((e) => e.start > t && e.start.getTime() === trip.start.getTime()) : null;
    if (out) {
      const leave = leaveAt(out.start, trip.min), wait = Math.ceil((leave - t) / MIN2);
      out.leave = fmtTime(leave);
      out.walk = trip.mode === "walk";
      if (wait <= LEAVE_WINDOW) {
        const go2 = wait > 0 ? leave : t, slow = trip.free ? trip.min / trip.free : null;
        hero2 = {
          kind: "leave",
          walk: out.walk,
          wait,
          ref: out.ref,
          title: out.title,
          time: fmtTime(out.start),
          place: out.place,
          min: trip.min,
          arrive: fmtTime(new Date(+go2 + trip.min * MIN2)),
          traffic: out.walk || slow == null ? null : slow < 1.2 ? "fluido" : slow < 1.5 ? "denso" : "atasco",
          wet: rainBetween(f, t, out.end > out.start ? out.end : new Date(+out.start + H4)),
          map: !out.walk && !!trip.map
        };
      }
    }
    const land = ((_b2 = x.warnings) != null ? _b2 : []).filter((w2) => !w2.coastal || w2.rank >= 4);
    const big = land.find((w2) => w2.rank >= 3 && w2.from - t <= 12 * H4);
    if (!hero2 && big) hero2 = { kind: "warn", warn: warnView(big, t) };
    const due = timed.find((e) => e.end - e.start <= 30 * MIN2 && e.start - t <= 10 * MIN2 && t - e.start <= 15 * MIN2);
    if (!hero2 && due) hero2 = { kind: "remind", ref: due.ref, title: due.title, icon: due.icon === "calendar-event" ? "bell" : due.icon, time: fmtTime(due.start), when: due.start > t ? inText(due.start - t) : "ahora" };
    const strip3 = land.find((w2) => !((hero2 == null ? void 0 : hero2.kind) === "warn" && w2 === big) && w2.from - t <= 30 * H4);
    const rest = ahead.filter((e) => e.ref !== (hero2 == null ? void 0 : hero2.ref));
    const hold = xmas ? holdToday(t) : null;
    const near = feast(t, { count: xmas }), hoy = x.calendar === "loading" || hero2 ? null : (_c = todaySlot(events, t)) != null ? _c : (near == null ? void 0 : near.days) === 0 ? feastSlot(near, t, xmas) : null;
    let line = null;
    if (x.calendar !== "off") {
      const sunset = f ? sunsetFor(f, t) : null;
      const tomorrow = dayAfter(t, 1), next = timed.filter((e) => sameDay7(e.start, tomorrow));
      if (rest.some((e) => sameDay7(e.start, t)) || hero2 && hold && t < hold) line = dayLine("Hoy", dayAfter(t, 0), today, t, sun2, { dusk: sunset && !sunset.tomorrow ? sunset.score : null, fest: xmas ? festMark(t) : null });
      else if (!hero2 && !hoy && h >= 19 && next.length) line = dayLine("Ma\xF1ana", tomorrow, next, null, sunOf(1), { fest: xmas ? festMark(tomorrow) : null });
    }
    const plan2 = x.calendar === "loading" ? null : (_d = x.plan) != null ? _d : null;
    const slot2 = hero2 || line || x.calendar === "loading" ? null : plan2 ? { kind: "plan", ...plan2 } : (_f = (_e = hoy != null ? hoy : feastSlot(near, t, xmas)) != null ? _e : nextSlot(events, t)) != null ? _f : sunCard(f, t, sunOf);
    const row = (e) => ({ ref: e.ref, title: e.title, color: e.color, place: e.place, from: e.allDay ? null : fmtTime(e.start), to: e.allDay ? null : fmtTime(e.end), when: e.allDay ? "todo el d\xEDa" : e.start <= t ? "ahora" : inText(e.start - t) });
    const groups = [];
    for (let i = 1; i < 9; i++) {
      const d2 = dayAfter(t, i), key = ymd4(d2);
      const list = events.filter((e) => e.allDay ? e.day === key : sameDay7(e.start, d2)).filter((e) => !((slot2 == null ? void 0 : slot2.kind) === "next" && e.ref === slot2.ref)).sort((a, b) => (b.allDay ? 1 : 0) - (a.allDay ? 1 : 0) || a.start - b.start);
      if (list.length) groups.push({ name: i === 1 ? "Ma\xF1ana" : `${WEEK2[d2.getDay()]} ${d2.getDate()}`, list: list.map(row) });
    }
    const lists2 = x.lists && (x.lists.compra.length || x.lists.pared.length) ? { compra: x.lists.compra, notas: x.lists.pared } : null;
    const lit = ((_h = (_g = x.lights) == null ? void 0 : _g.list) != null ? _h : []).filter((l) => {
      var _a3;
      return l.on && ((_a3 = l.kind) != null ? _a3 : "light") === "light";
    }).length;
    const action = (hero2 == null ? void 0 : hero2.kind) === "leave" ? ["Me voy", "door-exit", "casa"] : h >= 22 || h < 5 ? ["Buenas noches", "moon", "casa", "A dormir"] : lit ? ["Apagar luces", "power", "todas", "Apagar"] : ["Me voy", "door-exit", "casa"];
    const pills = events.filter((e) => lastDay(e, t) && e.ref !== (slot2 == null ? void 0 : slot2.ref) && !((slot2 == null ? void 0 : slot2.kind) === "feast" && isFeastCalendar(e))).map((e) => ({ ref: e.ref, text: e.title, icon: e.icon, color: e.color }));
    const sign = xmas && (slot2 == null ? void 0 : slot2.kind) !== "feast" ? countdown(t) : null;
    if (sign) pills.push({ text: sign.text, short: sign.short, icon: sign.icon, color: "#ff8a80", xmas: true });
    if (f && staleNote(x.fetchedAt, t)) pills.unshift({ text: "Sin conexi\xF3n", icon: "alert-triangle", color: "#ffb25e" });
    const kind = (f == null ? void 0 : f.current) ? weatherKind(f.current.code, true) : null;
    const w = weather(f, t, sun2.set, x.triedFetch);
    if (f && !strip3 && h >= 9 && h < 18) w.air = airLine(x.air, f, t);
    return {
      clock: fmtTime(t),
      date: `${WD[t.getDay()]} ${t.getDate()} ${MONTH[t.getMonth()]}`,
      pills,
      bg: backdrop(h, sun2.rise, sun2.set, (_i = { storm: "storm", rain: "rain", snow: "cloud", cloud: "cloud", fog: "cloud" }[kind]) != null ? _i : null),
      hero: hero2,
      line,
      slot: slot2,
      strip: slot2 ? null : plan2,
      today: rest.map(row),
      groups,
      calendar: x.calendar,
      lists: lists2,
      music: x.song ? { title: x.song.title, artist: x.song.artist, art: (_j = x.song.art) != null ? _j : null, playing: !!x.song.playing } : null,
      weather: w,
      warn: strip3 ? warnView(strip3, t) : null,
      sea: x.boat ? sea(x.boat, t, (_k = x.warnings) != null ? _k : [], f) : null,
      power: ((_l = x.prices) == null ? void 0 : _l.length) ? power(x.prices, t) : null,
      lights: ((_n = (_m = x.lights) == null ? void 0 : _m.list) == null ? void 0 : _n.length) ? { list: x.lights.list, lit, off: !!x.lights.off, action: { label: action[0], icon: action[1], id: action[2], short: (_o = action[3]) != null ? _o : action[0] }, name: x.lights.list.some((l) => {
        var _a3;
        return ((_a3 = l.kind) != null ? _a3 : "light") !== "light";
      }) ? "Casa" : "Luces" } : null
    };
  }

  // js/hoy.js
  var API2 = "https://fddploeseaizodobaksy.supabase.co/rest/v1/rpc/";
  var KEY5 = "sb_publishable_2V0yzhV0zNu7QygnxXu8Uw_NR-uL921";
  var SAVED = "ipad-wall:hoy";
  var LINKED = "ipad-wall:hoy-enlace";
  var HOY_EVERY = 5 * 6e4;
  var TASKS_LAST = 36 * 36e5;
  var MOST = 3;
  var ROOM = /^[\w-]{1,60}$/;
  var WORK_ROOM = "fitness";
  var pad6 = (n) => String(n).padStart(2, "0");
  var ymd5 = (d2) => `${d2.getFullYear()}-${pad6(d2.getMonth() + 1)}-${pad6(d2.getDate())}`;
  var text = (s, n) => String(s != null ? s : "").trim().slice(0, n);
  var num3 = (v) => Number(v) > 0 ? Number(v) : null;
  var cleanCode = (s) => String(s != null ? s : "").toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  function parseHoy(j) {
    var _a2, _b2;
    if (!j || typeof j !== "object" || !/^\d{4}-\d\d-\d\d$/.test(j.day)) return null;
    const w = j.workout, at = new Date((_a2 = j.tasksAt) != null ? _a2 : NaN);
    return {
      day: j.day,
      work: w && w.type ? { label: text(w.label, 60), type: String(w.type), exercises: (_b2 = num3(w.exercises)) != null ? _b2 : 0, km: num3(w.km), min: num3(w.min), done: w.done === true } : null,
      tasks: (Array.isArray(j.tasks) ? j.tasks : []).filter((x) => text(x == null ? void 0 : x.title, 1)).map((x) => {
        var _a3, _b3, _c;
        return { title: text(x.title, 90), project: text(x.project, 30), room: ROOM.test((_a3 = x.room) != null ? _a3 : "") ? x.room : null, icon: text(x.icon, 20), color: /^#[0-9a-f]{6}$/i.test((_b3 = x.color) != null ? _b3 : "") ? x.color : null, date: /^\d{4}-\d\d-\d\d$/.test((_c = x.date) != null ? _c : "") ? x.date : null };
      }),
      tasksAt: Number.isNaN(at.getTime()) ? null : at.toISOString()
    };
  }
  var ICONS3 = { email: "mail", movil: "mobile", hablar: "users", presentar: "briefcase", firmar: "pencil", casa: "home", comprar: "shopping-cart", llamar: "phone", estudiar: "book", viaje: "plane", reunion: "calendar-event" };
  var WORDS2 = [
    [/email|correo|escribir|mandar|responder|contestar|confirma/i, "email"],
    [/llamar/i, "llamar"],
    [/hablar|preguntar|reuni/i, "hablar"],
    [/compra/i, "comprar"],
    [/present/i, "presentar"],
    [/estudiar|preparar|repasar/i, "estudiar"],
    [/probar|comprobar|m[oó]vil/i, "movil"],
    [/casa|tele|llegada/i, "casa"]
  ];
  var iconOf = (title) => {
    var _a2;
    return (_a2 = WORDS2.find(([r2]) => r2.test(title))) == null ? void 0 : _a2[1];
  };
  var COLORS2 = ["#7fb4ff", "#f2a2cf", "#ffb98a"];
  var panelUrl = (room) => `proyectos/?desde=pared${room ? `#${room}` : ""}`;
  function planFor(d2, t) {
    var _a2;
    if (!d2) return null;
    const today = ymd5(t), w = d2.day === today ? d2.work : null;
    let work = null;
    if (w) {
      const rest = w.type === "rest", n = w.exercises, km = w.km ? `${String(w.km).replace(".", ",")} km` : w.min ? `${w.min} min` : null;
      const sub2 = rest ? "Sin entreno" : [n ? `${n} ${n > 1 ? "ejercicios" : "ejercicio"}` : null, km].filter(Boolean).join(" y ");
      work = {
        title: rest ? "Descanso" : w.label || "Entreno",
        sub: w.done ? "Hecho" : sub2,
        room: WORK_ROOM,
        rest,
        done: w.done,
        icon: w.done ? "check" : rest ? "moon" : w.type === "cardio" ? (_a2 = eventIcon(w.label)) != null ? _a2 : "run" : "barbell",
        color: w.done ? "#8fe0a0" : rest ? "#b9c3d8" : "#8fb8ff"
      };
    }
    const fresh = d2.tasksAt && t - new Date(d2.tasksAt) < TASKS_LAST;
    const tasks = (fresh ? d2.tasks : []).slice(0, MOST).map((x, i) => {
      var _a3, _b2, _c;
      return { title: x.title, project: x.project, room: x.room, icon: (_b2 = (_a3 = ICONS3[x.icon]) != null ? _a3 : ICONS3[iconOf(x.title)]) != null ? _b2 : "pencil", color: (_c = x.color) != null ? _c : COLORS2[i], due: !!x.date && x.date <= today };
    });
    return tasks.length || work && !work.rest && !work.done ? { work, tasks } : null;
  }
  var hex2 = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
  async function ask(name, body) {
    const r2 = await fetch(API2 + name, { method: "POST", headers: { apikey: KEY5, "content-type": "application/json" }, body: JSON.stringify(body), cache: "no-store" });
    if (!r2.ok) throw new Error(`Hoy ${r2.status}`);
    return r2.json();
  }
  var keep = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
    }
  };
  async function fetchHoy({ hoyCode, calendarUrl }, tv = false) {
    if (!hoyCode && !(tv && calendarUrl)) return null;
    const d2 = parseHoy(await ask("wall_today", { k: hoyCode || await hex2(calendarUrl) }));
    if (d2) keep(SAVED, JSON.stringify(d2));
    else forgetHoy();
    if (d2 && hoyCode && calendarUrl) await link(hoyCode, calendarUrl).catch((e) => console.warn("Hoy: the TV is not let in yet", e));
    return d2;
  }
  async function link(code, calendarUrl) {
    const other = await hex2(calendarUrl);
    let had = null;
    try {
      had = localStorage.getItem(LINKED);
    } catch {
    }
    if (had !== other && await ask("wall_link", { k: code, other })) keep(LINKED, other);
  }
  async function unpairHoy({ hoyCode }) {
    if (hoyCode) await ask("wall_link", { k: hoyCode, other: null });
    forgetHoy();
  }
  function loadCachedHoy() {
    try {
      return JSON.parse(localStorage.getItem(SAVED) || "null");
    } catch {
      return null;
    }
  }
  function forgetHoy() {
    try {
      localStorage.removeItem(SAVED);
      localStorage.removeItem(LINKED);
    } catch {
    }
  }

  // js/boarddraw.js
  var S = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  var BULB = '<path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"/><path d="M9.7 17l4.6 0"/>';
  var MORE = {
    walk: S('<path d="M12 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M7 21l3 -4"/><path d="M16 21l-2 -4l-3 -3l1 -6"/><path d="M6 12l2 -3l4 -1l3 3l3 1"/>'),
    on: S(`<path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"/>${BULB}`),
    off: S(BULB),
    tv: S('<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M16 3l-4 4l-4 -4"/>'),
    plug: S('<path d="M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054z"/><path d="M4 20l3.5 -3.5"/><path d="M15 4l-3.5 3.5"/><path d="M20 9l-3.5 3.5"/>'),
    dots: S('<path d="M5 12v.01"/><path d="M12 12v.01"/><path d="M19 12v.01"/>'),
    power: S('<path d="M7 6a7.75 7.75 0 1 0 10 0"/><path d="M12 4l0 8"/>'),
    moon: S('<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454"/>'),
    "door-exit": S('<path d="M13 12v.01"/><path d="M3 21h18"/><path d="M5 21v-16a2 2 0 0 1 2 -2h7.5m2.5 10.5v7.5"/><path d="M14 7h7m-3 -3l3 3l-3 3"/>'),
    mail: S('<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"/><path d="M3 7l9 6l9 -6"/>'),
    mobile: S('<path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14z"/><path d="M11 4h2"/><path d="M12 17v.01"/>'),
    home: S('<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/>'),
    next: S('<path fill="currentColor" d="M4 5v14l11 -7z"/><path d="M19 5v14"/>'),
    play: S('<path fill="currentColor" d="M7 4.5v15l12 -7.5z"/>'),
    pause: S('<path fill="currentColor" d="M7 5h3v14h-3z"/><path fill="currentColor" d="M14 5h3v14h-3z"/>')
  };
  var ti2 = (n) => {
    var _a2;
    return (_a2 = MORE[n]) != null ? _a2 : ti(n);
  };
  var esc3 = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var rgb = (hex3) => {
    const n = parseInt(hex3.slice(1), 16);
    return [n >> 16, n >> 8 & 255, n & 255];
  };
  var mix2 = (hex3, to, k) => `rgb(${rgb(hex3).map((c, i) => Math.round(c + (to[i] - c) * k)).join(",")})`;
  var WHITE2 = [255, 255, 255];
  var CARD = [22, 27, 44];
  var euro3 = (v) => v.toFixed(2).replace(".", ",");
  var comma3 = (v) => String(v).replace(".", ",");
  var ctx = null;
  var widthOf = (text2, font) => {
    ctx = ctx != null ? ctx : document.createElement("canvas").getContext("2d");
    ctx.font = `${font} Archivo, system-ui, sans-serif`;
    return ctx.measureText(text2).width;
  };
  function clock(m) {
    const pill = (p) => `<span class="pill${p.xmas ? " v5-xmas" : ""}"${p.xmas ? ` role="button" title="${esc3(p.text)}"` : ""}${p.ref != null ? ` data-open="event" data-ref="${p.ref}"` : ""}${p.short ? ` data-short="${esc3(p.short)}"` : ""}><span class="pi" style="color:${mix2(p.color, WHITE2, 0.35)}">${ti2(p.icon)}</span><span class="pt">${esc3(p.text)}</span></span>`;
    const song = m.mini ? `<span class="pill" data-open="music"><span class="pi" style="color:#ffc38a">${ti2("music")}</span><span class="pt">${esc3(m.music.title)}</span></span>` : "";
    return `<b class="w-time">${m.clock}</b><p class="w-date"><span class="day">${m.date}</span>${song}${m.pills.map(pill).join("")}</p>`;
  }
  var tone = (k) => k === "rain" || k === "storm" ? " wet" : k === "sun" || k === "partly" ? "" : " dull";
  var segIcon = (k) => icon(k);
  function segs(list, short2) {
    const end = (i) => {
      var _a2;
      return (_a2 = list[i + 1]) == null ? void 0 : _a2.from;
    };
    if (short2 && list.length > 2) return `<div class="segs"><p class="bar">${list.map((s) => `<i class="k-${s.k}" style="flex:${s.n}"></i>`).join("")}</p><p class="keys">${list.map((s, i) => `<span class="k-${s.k}">${segIcon(s.k)}${i === 0 ? `hasta ${end(0)} h` : end(i) ? `${s.from}\u2013${end(i)} h` : `desde ${s.from} h`}</span>`).join("")}</p></div>`;
    return `<div class="segs"><p class="bar">${list.map((s) => `<i class="k-${s.k}" style="flex:${s.n}"></i>`).join("")}</p><p class="keys">${list.map((s, i) => `<span class="k-${s.k}">${segIcon(s.k)}${i === 0 ? `hasta las ${end(0)}` : end(i) ? `${s.from} a ${end(i)} h` : `desde las ${s.from}`}</span>`).join("")}</p></div>`;
  }
  function wx(m, g) {
    const v = m.weather;
    if (v.empty) return `<div class="w-now"><p class="rest"><b>${v.empty}</b></p></div>`;
    const first = `<b>${esc3(v.text)}</b>${v.soon ? `<em class="wet">, ${v.soon}</em>` : v.feels != null ? `, sensaci\xF3n ${v.feels}\xB0` : ""}`;
    const now2 = `<div class="w-now" data-open="hours"><div class="now-main${tone(v.kind)}">${icon(v.kind)}<b class="w-temp">${v.temp}\xB0</b></div><p class="rest">${first}${v.segs || !v.rest ? "" : `<br><span${v.wet ? ' class="wet"' : ""}>${v.rest}</span>`}</p>${v.segs ? segs(v.segs, g.name !== "tv") : ""}${v.air ? `<p class="rest air">${esc3(v.air)}</p>` : ""}</div>`;
    const warn = m.warn ? `<div class="strip ${m.warn.level}">${ti2(m.warn.icon)}<p><b>Aviso ${m.warn.level} por ${esc3(m.warn.what)}</b><span>${m.warn.when}</span></p></div>` : "";
    const days2 = v.days.length ? `<div class="w-days" data-open="week" style="grid-template-columns:repeat(${v.days.length}, 1fr)">${v.days.map((d2) => `<div class="k-${d2.k}"><p class="n">${d2.name}</p>${icon(d2.k)}<p class="t">${d2.max}\xB0<span>${d2.min}\xB0</span></p></div>`).join("")}</div>` : "";
    return `${now2}${warn}${days2}${m.sea ? `<div class="seabox${m.sea.out ? " out" : ""}" data-open="sea" data-sea></div>` : ""}`;
  }
  function seaBox(m, g, w, h, xmas) {
    const s = m.sea, tall = h > w * 0.72, room = tall ? h - g.seaText - 26 : Math.min(h - 24, 236);
    const aw = tall ? Math.min(room * 1.58, w * 0.72) : Math.min(room * 1.56, w * (s.out ? 0.42 : 0.455));
    const bw = Math.round(tall ? w : aw), art = aw > 70 ? `<div class="boat ${s.level}" style="width:${bw}px;height:${Math.round(aw / 1.58)}px"><div class="hold" style="width:${Math.round(aw)}px;left:${Math.round((bw - aw) / 2)}px">${boatLayers(s.level, s.sky, { lights: xmas })}</div></div>` : "";
    const more = s.warn ? `<p class="best bad">Aviso ${s.warn.level}: ${s.warn.when.toLowerCase()}</p>` : s.best && h > 170 ? `<p class="best">${s.best}</p>` : "";
    return { tall, html: `${art}<div class="say${h < 126 ? " low" : ""}"><p class="nh"><span class="tag">${s.when}</span></p><h3><i class="${s.level}"></i>${s.word}</h3><p class="nums"><span>${ti2("wind")}${s.gust} kn ${s.dir}</span>${s.wave != null ? `<span>${ti2("ripple")}${comma3(s.wave)} m</span>` : ""}${s.out && s.water != null && h > 200 ? `<span>${ti2("droplet")}agua ${s.water}\xB0</span>` : ""}</p>${more}</div>` };
  }
  function hero(m) {
    const x = m.hero;
    if (x.kind === "warn") return `<div class="info w-row"><p class="go">${ti2(x.warn.icon)}<b class="fit">Aviso ${x.warn.level} por ${esc3(x.warn.what)}</b></p><div class="w-side"><p class="what">${x.warn.when}</p></div></div>`;
    if (x.kind === "remind") return `<div class="info w-row" data-open="event" data-ref="${x.ref}"><p class="go">${ti2(x.icon)}<b class="fit">${esc3(x.title)}</b></p><div class="w-side"><p class="what">${x.time}</p><p class="how"><span>${x.when}</span></p></div></div>`;
    const go2 = x.wait > 0 ? `Sal en ${x.wait} min` : "Sal ya", wet = x.wet ? `<span class="wet">${ti2("umbrella")}coge paraguas</span>` : "";
    if (x.walk || !x.map) {
      return `<div class="info w-row" data-open="event" data-ref="${x.ref}"><p class="go">${ti2(x.walk ? "walk" : "car")}<b>${go2}</b></p><div class="w-side"><p class="what">${esc3(x.title)} a las ${x.time}</p><p class="how"><span>${x.min} min ${x.walk ? "andando" : "en coche"}</span>${wet || (x.walk ? "" : `<span>llegas a las ${x.arrive}</span>`)}</p></div></div>`;
    }
    const jam = { fluido: ["ok", "tr\xE1fico fluido"], denso: ["mid", "tr\xE1fico denso"], atasco: ["bad", "mucho tr\xE1fico"] }[x.traffic];
    return `<div class="info" data-open="event" data-ref="${x.ref}"><p class="go">${ti2("car")}<b>${go2}</b></p><p class="what">${esc3(x.title)} a las ${x.time}${x.place ? ` <span>en ${esc3(x.place)}</span>` : ""}</p>
    <p class="how"><span>${x.min} min en coche</span>${jam ? `<span class="${jam[0]}"><i></i>${jam[1]}</span>` : ""}<span>llegas a las ${x.arrive}</span>${wet}</p></div><div class="map" data-map></div>`;
  }
  function arc(x, w, h) {
    const R = Math.min((w - 90) / 2, h - 66), cx = w / 2, cy = h - 40, n = (v) => v.toFixed(1);
    const pt = (a) => {
      const r2 = Math.PI * (1 - a);
      return [cx + Math.cos(r2) * R, cy - Math.sin(r2) * R];
    };
    const seg = (a, b) => {
      const [p, q2] = [pt(a), pt(b)];
      return `M${n(p[0])} ${n(p[1])}A${n(R)} ${n(R)} 0 0 1 ${n(q2[0])} ${n(q2[1])}`;
    };
    const sun2 = x.now != null ? pt(x.now) : null;
    const beams = sun2 ? Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
      return `M${n(sun2[0] + c * 23)} ${n(sun2[1] + s * 23)}L${n(sun2[0] + c * 30)} ${n(sun2[1] + s * 30)}`;
    }).join("") : "";
    return `<svg class="arc" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" aria-hidden="true"><path stroke="rgba(255,255,255,.22)" stroke-width="3" d="M${n(cx - R - 26)} ${cy}H${n(cx + R + 26)}"/>
    <path stroke="#e9bd62" stroke-width="8" d="${seg(0, 1)}"/>${x.now ? `<path stroke="#8d95a8" stroke-width="8" d="${seg(0, x.now)}"/>` : ""}${x.best ? `<path stroke="#4cbb5f" stroke-width="15" d="${seg(...x.best)}"/>` : ""}
    ${sun2 ? `<circle cx="${n(sun2[0])}" cy="${n(sun2[1])}" r="29" fill="#172139"/><circle cx="${n(sun2[0])}" cy="${n(sun2[1])}" r="15" fill="#ffc94a"/><path stroke="#ffc94a" stroke-width="4" d="${beams}"/>` : ""}
    <g fill="rgba(255,255,255,.78)" font-size="24" font-weight="600" text-anchor="middle"><text x="${n(cx - R)}" y="${h - 9}">${x.rise}</text><text x="${n(cx + R)}" y="${h - 9}">${x.set}</text></g></svg>`;
  }
  function slot(m, g, w, h) {
    const x = m.slot, tv = g.name === "tv", padX = tv ? 44 : 34, a = Math.round(Math.min(h - 44, tv ? 270 : 240)), sun2 = x.kind === "sun", aw = sun2 ? Math.round(Math.min(w * 0.4, (h - 100) * 2 + 90, tv ? 480 : 400)) : a;
    const room = w - 2 * padX - aw - 40, most = Math.min(tv ? 92 : 76, Math.round(h * 0.34)), size = (n) => `700 ${n}px`;
    let fs = most;
    while (fs > 40 && widthOf(x.title, size(fs)) > room * 0.97) fs -= 2;
    const small = Math.round(most * 0.66), two = fs < small;
    const pic = sun2 ? arc(x, aw, Math.min(h - 40, Math.round((aw - 90) / 2) + 72)) : x.art ? feastArt(x.art) : `<span class="disc" style="border-color:${x.color};background:${mix2(x.color, CARD, 0.62)}">${ti2(x.icon)}</span>`;
    const open = x.open ? x.open : x.ref != null ? ` data-open="event" data-ref="${x.ref}"` : sun2 ? ' data-open="hours"' : m.calendar === "ok" && !x.xmas ? ' data-open="agenda"' : "";
    return `<div class="tell${x.xmas ? " v5-xmas" : ""}"${x.xmas ? ' role="button"' : ""}${open} style="padding:0 ${padX}px"><div class="pic" style="width:${aw}px;${sun2 ? "" : `height:${a}px`}">${pic}</div><div class="txt"><p class="ti2${two ? " two" : ""}" style="font-size:${two ? small : fs}px">${esc3(x.title)}</p>
    <p class="more2">${x.tag ? `<b>${x.tag}</b>` : ""}${x.sub.map((s) => `<span>${esc3(s)}</span>`).join("")}</p></div></div>`;
  }
  var disc = (icon2, color, d2) => `<span class="disc" style="width:${d2}px;height:${d2}px;border-color:${color};color:${color}">${ti2(icon2)}</span>`;
  var go = (tv, room) => !tv ? ` data-open="panel"${room ? ` data-room="${room}"` : ""}` : "";
  var fitted = (text2, room, most, least) => {
    let s = most;
    while (s > least && widthOf(text2, `700 ${s}px`) > room * 0.97) s -= 2;
    return s;
  };
  function plan(m, g, w, h) {
    const { work, tasks } = m.slot, tv = g.name === "tv", wide = !tasks.length;
    if (wide) return slot({ ...m, calendar: "off", slot: { ...work, sub: work.sub ? [work.sub] : [], open: go(tv, work.room) } }, g, w, h);
    const lw = work ? Math.round(w * 0.36) : 0, tall = h >= 290, padX = tv ? 40 : 30, big = tv ? 50 : 42;
    const d2 = tall ? Math.round(Math.min(h - (tv ? 178 : 156), tv ? 190 : 170)) : tv ? 104 : 88, room = tall ? lw - 40 : lw - padX - d2 - 38;
    const side = work ? `<div class="work${tall ? "" : " flat"}"${go(tv, work.room)} style="width:${lw}px;padding:0 ${tall ? 20 : 0}px 0 ${tall ? 20 : padX}px">${disc(work.icon, work.color, d2)}<div><b style="font-size:${fitted(work.title, room, big, 28)}px">${esc3(work.title)}</b>${work.sub ? `<span${work.done ? ' class="ok"' : ""}>${work.sub}</span>` : ""}</div></div>` : "";
    const row = tv ? 88 : 76, n = Math.max(1, Math.min(tasks.length, Math.floor((h - 32) / row)));
    const each = Math.round(Math.min((h - 32) / n, row * 1.35)), two = each >= (tv ? 116 : 100);
    return `<div class="plan">${side}<ul class="todo${work ? " by" : ""}${two ? " two" : ""}" style="padding:0 ${padX}px">${tasks.slice(0, n).map((x) => `<li${go(tv, x.room)} style="height:${each}px">${disc(x.icon, mix2(x.color, WHITE2, 0.4), tv ? 64 : 56)}<div><b>${esc3(x.title)}</b>${x.project ? `<span>${esc3(x.project)}</span>` : ""}</div>${x.due ? "<em>Hoy</em>" : ""}</li>`).join("")}</ul></div>`;
  }
  function strip2(m, g, w) {
    const { work, tasks } = m.strip, x = tasks[0], d2 = 50, tv = g.name === "tv", pad8 = tv ? 52 : 40;
    const big = (s) => widthOf(s, `650 ${tv ? 29 : 27}px`), small = (s) => s ? widthOf(s, `600 ${tv ? 26 : 24}px`) + 16 : 0;
    let sub2 = work == null ? void 0 : work.sub, project2 = x == null ? void 0 : x.project;
    const over = () => (work ? pad8 + d2 + 14 + big(work.title) + small(sub2) : 0) + pad8 + d2 + 14 + big(x.title) + small(project2) + (x.due ? 90 : 0) + (tasks.length > 1 ? small("y 2 m\xE1s") + 18 : 0) > w;
    if (x && over()) project2 = null;
    if (x && work && !work.done && over()) sub2 = null;
    return `<div class="strip1">${work ? `<div class="w${x ? "" : " alone"}"${go(tv, work.room)}>${disc(work.icon, work.color, d2)}<b>${esc3(work.title)}</b>${sub2 ? `<span${work.done ? ' class="ok"' : ""}>${sub2}</span>` : ""}</div>` : ""}${x ? `<div class="t${work ? " by" : ""}"${go(tv, x.room)}>${disc(x.icon, mix2(x.color, WHITE2, 0.4), d2)}<b>${esc3(x.title)}</b>${project2 ? `<span>${esc3(project2)}</span>` : ""}${x.due ? "<em>Hoy</em>" : ""}${tasks.length > 1 ? `<span class="n"${go(tv)}>y ${tasks.length - 1} m\xE1s</span>` : ""}</div>` : ""}</div>`;
  }
  var LINK = /^(con|de|del|en|y|a|al|la|el|los|las|para|por)$/i;
  function shorter(title) {
    const w = title.split(" "), out = [];
    for (let n = w.length; n > 0; n--) {
      const c = w.slice(0, n);
      while (c.length > 1 && LINK.test(c[c.length - 1])) c.pop();
      const s = c.join(" ");
      if (out[out.length - 1] !== s) out.push(s);
    }
    return [...out, ""];
  }
  function dayPlan(m, g, w) {
    const L = m.line, big = !m.hero, r1 = big ? 42 : 34, r0 = big ? 32 : 28, cy = big ? 100 : 83, nameW = L.sub ? 142 : 88;
    const beside = m.powerAt === "line", x0 = g.dayPad + nameW + 22, tw = w - (beside ? g.powerW + 1 : 0) - x0 - (beside ? 38 : 52);
    const stops = [];
    for (const s of L.stops) {
      const last = stops[stops.length - 1];
      const x = s.past || L.now == null ? s.at * tw : Math.max(s.at * tw, L.now * tw + (s.next ? r1 : r0) + 12);
      if (last && !s.past && !last.past && x - last.x < (last.next ? r1 : r0) + r0 + 8) {
        last.refs.push(s.ref);
        continue;
      }
      stops.push({ ...s, x, refs: [s.ref] });
    }
    const lab = stops.filter((s) => !s.past).map((s) => ({ s, x: s.x, opts: shorter(s.title), i: 0 }));
    const wide = (l) => Math.ceil(Math.max(widthOf(l.s.time, l.s.next ? "700 31px" : "700 27px"), widthOf(l.opts[l.i], l.s.next ? "600 27px" : "400 25px"))) + 6;
    for (const l of lab) while (l.i < l.opts.length - 2 && wide(l) > 300) l.i++;
    for (let again = true, n = 0; again && n < 80; n++) {
      again = false;
      for (let i = 0; i + 1 < lab.length; i++) {
        const a = lab[i], b = lab[i + 1];
        if ((wide(a) + wide(b)) / 2 + 14 <= b.x - a.x) continue;
        const c = [a, b].filter((l) => l.i < l.opts.length - 1).sort((p, q2) => wide(q2) - wide(p))[0];
        if (c) {
          c.i++;
          again = true;
        }
      }
    }
    for (const l of lab) {
      l.w = wide(l);
      const over = l.x + l.w / 2 - (tw + 26);
      l.cx = over > 0 ? l.x - over : Math.max(l.x, l.w / 2 - x0 + 40);
    }
    const ly = cy + r1 + 9;
    const h = ly + 35 + (lab.some((l) => l.opts[l.i]) ? 30 : 0) + (big && lab.some((l) => l.s.next && l.s.leave) ? 31 : 0) + (big ? 20 : 16);
    return { L, big, r1, r0, cy, x0, tw, stops, lab, ly, h: lab.length ? h : cy + 46 };
  }
  var dayHeight = (m, g, w) => dayPlan(m, g, w).h;
  function day(m, g, w) {
    const { L, big, r1, r0, cy, x0, tw, stops, lab, ly } = dayPlan(m, g, w), px2 = (a) => Math.round(a * tw * 10) / 10;
    let last = -Infinity;
    const marks = L.marks.slice().sort((a, b) => a.at - b.at).map((s) => {
      const mw = widthOf(s.text, "650 24px") + 34 + (s.dusk != null ? 58 : 0), x = Math.max(mw / 2 - x0 + 20, Math.min(tw + 30 - mw / 2, px2(s.at)));
      if (x - mw / 2 < last + 12) return "";
      last = x + mw / 2;
      return `<span class="mark${s.fest ? " fest" : ""}" style="left:${Math.round(x)}px">${ti2(s.icon)}${esc3(s.text)}${s.dusk != null ? [1, 2, 3, 4].map((n) => `<i class="${n <= s.dusk ? "on" : ""}"></i>`).join("") : ""}</span>`;
    }).join("");
    const dots2 = stops.map((s) => {
      const r2 = s.past ? 8 : s.next ? r1 : r0, more = s.refs.length - 1;
      return `<i class="stop${s.past ? " past" : ""}${s.next ? " w-next" : ""}" data-open="event" data-ref="${s.refs.join(",")}" style="left:${Math.round(s.x) - r2}px;top:${cy - r2}px;width:${2 * r2}px;height:${2 * r2}px;border-color:${s.color};background:${s.past ? "#e8ecf4" : mix2(s.color, CARD, 0.62)}">${s.past ? "" : `<span style="width:${Math.round(r2 * 1.02)}px;height:${Math.round(r2 * 1.02)}px">${ti2(s.icon)}</span>`}${more && !s.past ? `<b class="more">+${more}</b>` : ""}</i>`;
    }).join("");
    const labels = lab.map((l) => `<p class="lab${l.s.next ? " w-next" : ""}" style="left:${Math.round(l.cx)}px;top:${ly}px;width:${Math.ceil(l.w) + 2}px"><b>${l.s.time}</b>${l.opts[l.i] ? `<span>${esc3(l.opts[l.i])}</span>` : ""}${big && l.s.next && l.s.leave ? `<em>${ti2(l.s.walk ? "walk" : "car")}sal ${l.s.leave}</em>` : ""}</p>`).join("");
    return `<div class="w-hours" data-open="agenda"><p class="name" style="top:${cy - (L.sub ? 34 : 18)}px;left:${g.dayPad}px">${L.name}${L.sub ? `<small>${L.sub}</small>` : ""}</p>
    <div class="track" style="left:${x0}px;width:${tw}px"><i class="rail" style="top:${cy - 5}px"></i><i class="light" style="top:${cy - 5}px;left:${px2(L.light[0])}px;width:${Math.max(0, px2(L.light[1] - L.light[0]))}px"></i>${L.now != null ? `<i class="gone" style="top:${cy - 5}px;width:${px2(L.now)}px"></i><i class="nowm" style="top:${cy - 23}px;left:${px2(L.now)}px"></i>` : ""}${marks}${dots2}${labels}</div></div>${m.powerAt === "line" ? `<i class="sep"></i>${luz(m, g.powerW)}` : ""}`;
  }
  function luz(m, w = 0, h = 0) {
    const p = m.power, top = Math.max(...p.bars.map((b) => b.v)), axis = h >= 236;
    const hours = axis ? `<p class="axis">${p.bars.map((b, i) => b.cur ? '<span class="cur"><b>ahora</b></span>' : b.h % 6 === 0 && !p.bars.slice(Math.max(0, i - 2), i + 3).some((q2) => q2.cur) && i < p.bars.length - 1 ? `<span><b>${b.h} h</b></span>` : "<span></span>").join("")}</p>` : "";
    return `<div class="luz" data-open="power"${w ? ` style="width:${w}px"` : ""}><p class="head">${ti2("bolt")}<b>${euro3(p.now)} \u20AC</b><span>el kWh, <em class="${p.level}">${p.level}</em></span></p><div class="pbars">${p.bars.map((b) => `<i class="${b.l}${b.past ? " past" : ""}${b.cur ? " cur" : ""}" style="height:${Math.max(14, Math.round(b.v / top * 100))}%"></i>`).join("")}</div>${hours}<p class="note ${p.note.tone}">${p.note.text}</p></div>`;
  }
  function agenda(m, rows) {
    const today = m.today.map((e, i) => `<div class="ev${i ? "" : " first"}" data-open="event" data-ref="${e.ref}"><i class="c" style="background:${e.color}"></i><div><p class="tt">${esc3(e.title)}</p><p class="tm">${e.from} \u2013 ${e.to}</p>${e.place ? `<p class="sub">${ti2("map-pin")}<span>${esc3(e.place)}</span></p>` : ""}</div><span class="when" style="background:rgba(${rgb(e.color).join(",")},.38);color:${mix2(e.color, WHITE2, 0.72)}">${e.when}</span></div>`).join("");
    let left = rows, out = "";
    for (const g of m.groups) {
      if (left <= 0) break;
      const list = g.list.slice(0, left);
      left -= list.length;
      out += `<p class="sub-h">${g.name}</p>${list.map((e, i) => {
        var _a2;
        return `<div class="ev later${i ? "" : " first"}" data-open="event" data-ref="${e.ref}"><i class="c" style="background:${e.color}"></i><div><p class="tt">${esc3(e.title)}</p></div><span class="when">${(_a2 = e.from) != null ? _a2 : "todo el d\xEDa"}</span></div>`;
      }).join("")}`;
    }
    return `<h4>${ti2("calendar-event")}Agenda</h4>${today}${m.more ? `<p class="sub-h">y ${m.more} m\xE1s hoy</p>` : ""}${out}`;
  }
  var note = (text2) => `<h4>${ti2("calendar-event")}Agenda</h4><p class="msg">${text2}</p>`;
  function lists(m, rows) {
    const col = (key, name, ic, list) => {
      if (!list.length) return "";
      const cut = list.length > rows ? rows - 1 : list.length;
      return `<div><h4>${ti2(ic)}${name}<span>${list.length}</span></h4><ul data-list="${key}">${list.slice(0, cut).map((x) => `<li data-id="${esc3(x.id)}"><i></i><span>${esc3(x.title)}</span></li>`).join("")}${cut < list.length ? `<li class="more"><i></i><span>y ${list.length - cut} m\xE1s</span></li>` : ""}</ul></div>`;
    };
    return col("compra", "Compra", "shopping-cart", m.lists.compra) + col("pared", "Notas", "notes", m.lists.notas);
  }
  function keys(n, g, w, h, long) {
    const head2 = h >= g.lightsHead ? 82 : 20, least = 44;
    let best = null;
    for (let cols = n <= 4 ? n : 3; cols <= Math.min(n, 5); cols++) {
      const rows = Math.ceil(n / cols), cell = (w - 40) / cols, two = long && cols > 3;
      if (cell < 74) break;
      const c = Math.floor(Math.min(g.roundMax, cell - 18, (h - head2) / rows - (two ? 48 : 31)));
      if (c >= least && (!best || c > best.c)) best = { cols, rows, c, two, tight: cols > 3 };
    }
    return best;
  }
  function keysHeight(n, g) {
    const [a, b, c] = g.size.lights, rows = n <= 6 ? 2 : n <= 8 ? 2 : 3;
    return rows === 2 ? n > 6 ? [a + 24, b + 10, c] : [a, b, c] : [a + 60, b + 70, c + 60];
  }
  var houseIcon = S('<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/>');
  var ICON = { light: ["off", "on"], tv: ["tv", "tv"], plug: ["plug", "plug"] };
  var switchKey = (l, cls = "rd") => {
    var _a2, _b2;
    return `<button type="button" class="${cls} is-${(_a2 = l.kind) != null ? _a2 : "light"}${l.on ? " on" : ""}${l.ok === false ? " gone" : ""}" data-light="${esc3(l.id)}" aria-pressed="${!!l.on}"><i>${ti2(ICON[(_b2 = l.kind) != null ? _b2 : "light"][l.on ? 1 : 0])}</i><span>${esc3(l.name)}</span></button>`;
  };
  function lights(m, g, w, h) {
    const x = m.lights, long = x.list.some((l) => l.name.length > 10);
    let n = x.list.length, k = keys(n + 1, g, w, h, long);
    while (!k && n > 2) {
      n--;
      k = keys(n + 2, g, w, h, long);
    }
    k = k != null ? k : { cols: 3, c: 40, two: false, tight: false };
    const rest = x.list.length - n, head2 = h >= g.lightsHead, lit = x.lit ? `${x.lit} ${x.name === "Casa" ? x.lit > 1 ? "luces encendidas" : "luz encendida" : x.lit > 1 ? "encendidas" : "encendida"}` : x.name === "Casa" ? "luces apagadas" : "apagadas";
    return `<div class="all" data-open="home">${head2 ? `<h4>${x.name}<span>${x.off ? "sin conexi\xF3n" : lit}</span></h4>` : ""}<div class="rounds${x.off ? " off" : ""}${k.tight ? " tight" : ""}${k.two ? " two" : ""}" style="--c:${k.c}px;grid-template-columns:repeat(${k.cols}, minmax(0,1fr))">${x.list.slice(0, n).map((l) => switchKey(l)).join("")}${rest ? `<button type="button" class="rd" data-open="home"><i>${ti2("dots")}</i><span>y ${rest} m\xE1s</span></button>` : ""}<button type="button" class="rd act" data-light="${x.action.id}"><i>${ti2(x.action.icon)}</i><span>${esc3(k.tight ? x.action.short : x.action.label)}</span></button></div></div>`;
  }
  function music(m, w, h) {
    const c = Math.round(h >= 168 ? h - 44 : Math.min(h - 36, 112)), s = m.music;
    return `<div class="cover${s.art ? " art" : ""}" style="width:${c}px;height:${c}px${s.art ? `;background-image:url('${esc3(s.art)}')` : ""}">${s.art ? "" : ti2("music")}</div><div class="talk"><p class="t"><b>${esc3(s.title)}</b><span>${esc3(s.artist)}</span></p><p class="ctl"><button type="button" class="main" data-music="toggle" aria-label="${s.playing ? "Pausar" : "Reproducir"}">${ti2(s.playing ? "pause" : "play")}</button><button type="button" data-music="next" aria-label="Siguiente">${ti2("next")}</button></p></div>`;
  }

  // js/boardlayout.js
  var WIDE = {
    name: "tv",
    W: 1920,
    PAD: 44,
    GAP: 24,
    LEFT: 600,
    TOP: 236,
    AW: 676,
    KMIN: 1.27,
    KMAX: 1.6,
    LMIN: 1.05,
    LMAX: 1.5,
    // at KMIN the smallest letter of the agenda is 24: the least that reads well from the sofa
    calm: 640,
    slot: [220, 400],
    strip: 92,
    heroCar: 264,
    heroRow: 158,
    powerW: 380,
    dayPad: 32,
    seaText: 190,
    lightsHead: 300,
    roundMax: 118,
    size: { music: [122, 148, 196], luz: [178, 206, 380], lights: [220, 290, 428] }
  };
  var PAD43 = {
    name: "pad",
    W: 1500,
    PAD: 32,
    GAP: 18,
    LEFT: 440,
    TOP: 204,
    AW: 566,
    KMIN: 1.06,
    KMAX: 1.5,
    LMIN: 0.98,
    LMAX: 1.4,
    calm: 820,
    slot: [200, 400],
    strip: 82,
    heroCar: 240,
    heroRow: 142,
    powerW: 340,
    dayPad: 26,
    seaText: 170,
    lightsHead: 280,
    roundMax: 112,
    size: { music: [112, 136, 186], luz: [168, 196, 360], lights: [206, 280, 410] }
  };
  var UPRIGHT = { ...PAD43, name: "pad upright", W: 1125, AW: 610 };
  function geometry(w, h) {
    const g = w < h ? UPRIGHT : w / h >= 1.55 ? WIDE : PAD43, k = w / g.W;
    return { ...g, k, H: Math.round(h / k) };
  }
  var TONE = { amanecer: [142, 83, 64], sol: [250, 230, 180], atardecer: [152, 82, 72], noche: [29, 36, 78], lluvia: [37, 83, 120], tormenta: [39, 57, 98], nublado: [81, 93, 109] };
  var lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  var sum = (a) => a.reduce((s, x) => s + x, 0);
  var Stage = class {
    constructor(root) {
      this.root = root;
      this.cards = /* @__PURE__ */ new Map();
      this.known = /* @__PURE__ */ new Map();
      this.still = false;
      this.g = null;
      root.innerHTML = '<div class="w-clock"></div>';
      this.lab = document.createElement("div");
      this.lab.className = "lab-bench still";
      this.lab.setAttribute("aria-hidden", "true");
      root.append(this.lab);
    }
    /**
     * The height a card needs at a given size. Kept, because measuring is what costs on the TV: from one minute to the next
     * only a few figures change ("en 3 h 25 min"), and all the figures are measured as zeros, the widest one.
     */
    need(cls, html, w, k = 1) {
      html = html.replace(/>([^<]+)</g, (_, x) => `>${x.replace(/(&#?\w+;)|\d/g, (c, sign) => sign || "0")}<`);
      const key = `${this.g.name}|${cls}|${w}|${k}|${html}`, had = this.known.get(key);
      if (had) {
        this.cut = had.cut;
        return had.h;
      }
      const e = document.createElement("div");
      e.className = `w-card ${cls}`;
      e.style.cssText = `width:${w}px;--k:${k}`;
      e.innerHTML = `<div class="in" style="height:auto">${html}</div>`;
      this.lab.append(e);
      const h = e.firstChild.offsetHeight + 1;
      this.cut = [...e.querySelectorAll("h4")].some((x) => x.scrollWidth > x.clientWidth + 1) || [...e.querySelectorAll(".tt, li span")].some((x) => x.offsetHeight > 1.7 * parseFloat(getComputedStyle(x).fontSize));
      e.remove();
      if (this.known.size > 600) this.known.clear();
      this.known.set(key, { h, cut: this.cut });
      return h;
    }
    /** The letters have arrived: what was measured with others is no use. */
    forget() {
      this.known.clear();
    }
    /** The biggest size between lo and hi at which it fits the height and wraps nothing; null if not even the smallest fits. */
    fit(cls, html, w, room, lo, hi) {
      if (this.need(cls, html, w, lo) > room) return null;
      if (this.cut) return lo;
      const ok = (k) => this.need(cls, html, w, k) <= room && !this.cut;
      if (ok(hi)) return hi;
      let a = lo, b = hi;
      for (let i = 0; i < 6; i++) {
        const c = (a + b) / 2;
        if (ok(c)) a = c;
        else b = c;
      }
      return a;
    }
    /** The agenda for a given height: as many days as read well, then as big as they fit. Null when there is nothing in it. */
    agenda(m, w, room, maxRows = 9) {
      const { KMIN, KMAX } = this.g;
      if (m.calendar === "off" || !m.today.length && !m.groups.length) {
        const text2 = m.calendar === "off" ? "Conecta tu Google Calendar en Ajustes." : m.calendar === "loading" ? "Cargando la agenda\u2026" : null;
        if (!text2) return null;
        const html = note(text2), k = Math.min(KMAX, KMIN + 0.15);
        return { html, k, rows: 0, x: 0, h: this.need("w-agenda", html, w, k) };
      }
      const total = sum(m.groups.map((g) => g.list.length));
      let best = null;
      for (let rows = Math.min(maxRows, total); rows >= (m.today.length ? 0 : 1) && !best; rows--) {
        const html = agenda(m, rows), k = this.fit("w-agenda", html, w, room, KMIN, KMAX);
        if (k) best = { html, k, rows };
      }
      for (let n2 = m.today.length - 1; !best && n2 > 0; n2--) {
        const html = agenda({ ...m, today: m.today.slice(0, n2), more: m.today.length - n2 }, 0), k = this.fit("w-agenda", html, w, room, KMIN, KMAX);
        if (k) best = { html, k, rows: 0 };
      }
      if (!best) best = { html: agenda({ ...m, today: m.today.slice(0, 1) }, m.today.length ? 0 : 1), k: KMIN, rows: 0 };
      best.h = this.need("w-agenda", best.html, w, best.k);
      const n = (best.html.match(/class="ev/g) || []).length + (best.html.match(/sub-h/g) || []).length;
      best.x = Math.min(16, Math.max(0, (room - best.h) / (2 * Math.max(1, n))));
      return best;
    }
    /** Some cards sharing one column: { parts, hs, L, h, ok }. `fill`: up to the last pixel. */
    column(m, w, room, parts, fill) {
      const { GAP, LMIN, LMAX } = this.g, size = { ...this.g.size };
      if (m.lights) size.lights = keysHeight(m.lights.list.length + 1, this.g);
      parts = parts.slice();
      let L = null, ok = true;
      const bar = (n) => GAP * (n - 1);
      if (parts.includes("lists")) {
        const one = !m.lists.compra.length || !m.lists.notas.length ? " one" : "", cls = `w-lists${one}`, most = Math.max(m.lists.compra.length, m.lists.notas.length);
        const others = (i) => sum(parts.filter((p) => p !== "lists").map((p) => size[p][i])), space = room - bar(parts.length) - others(0), comfy = room - bar(parts.length) - others(1);
        for (let rows = Math.min(most, 12); rows >= Math.min(2, most) && !L; rows--) {
          const html = lists(m, rows);
          let k = this.fit(cls, html, w, Math.max(comfy, 0), LMIN, LMAX);
          if (k == null) k = this.fit(cls, html, w, space, LMIN, LMIN + 0.07);
          if (k != null) L = { html, k, cls, rows, whole: rows >= most };
        }
        if (!L) {
          parts.splice(parts.indexOf("lists"), 1);
          ok = false;
        } else {
          L.h = this.need(L.cls, L.html, w, L.k);
          size.lists = [L.h, L.h, Math.round(L.h * (parts.includes("lights") ? 1.2 : 1.4))];
          if (!L.whole && L.rows < 4) ok = false;
        }
      }
      const hs = {}, g = bar(parts.length), slack = () => room - g - sum(parts.map((p) => hs[p]));
      for (const p of parts) hs[p] = size[p][1];
      for (let pass = 0; pass < 6 && Math.abs(slack()) > 0.5; pass++) {
        const diff = slack(), lim = diff > 0 ? 2 : 0, open = parts.filter((p) => Math.abs(size[p][lim] - hs[p]) > 0.5);
        if (!open.length) break;
        const tot = sum(open.map((p) => Math.abs(size[p][lim] - hs[p])));
        for (const p of open) {
          const cap5 = size[p][lim] - hs[p];
          hs[p] += Math.sign(diff) * Math.min(Math.abs(cap5), Math.abs(diff) * Math.abs(cap5) / tot);
        }
      }
      if (slack() < -1) ok = false;
      if (fill && slack() > 0.5 && parts.length) {
        const last = ["lights", "luz", "lists", "music"].find((p) => parts.includes(p));
        hs[last] += slack();
      }
      return { parts, hs, L, w, h: g + sum(parts.map((p) => hs[p])), ok };
    }
    /** Every card with its place: [{ id, cls, x, y, w, h, html, k }]. */
    compose(m, xmas) {
      const g = this.g, { W, H: H5, PAD, GAP, LEFT, TOP } = g, upright = g.name.includes("upright"), out = [];
      const put = (id, cls, x, y2, w, h, html, k = 1, extra = {}) => out.push({ id, cls, x: Math.round(x), y: Math.round(y2), w: Math.round(w), h: Math.round(h), html, k, ...extra });
      const bottom = H5 - PAD;
      const wxX = upright ? PAD + LEFT + GAP : PAD, wxW = upright ? W - PAD - wxX : LEFT, wxY = upright ? PAD : PAD + TOP + GAP, wxRoom = upright ? 560 : bottom - wxY;
      const wxCls = `wx${m.warn ? "" : " roomy"}`, wxHtml = wx(m, g), used = this.need(wxCls, wxHtml, wxW);
      const seaH = wxRoom - used, sea2 = m.sea && seaH > 90 ? seaBox(m, g, wxW, seaH, xmas) : null;
      const full = sea2 || m.sea && !upright;
      put("wx", `${wxCls}${sea2 || !full ? "" : " spread"}`, wxX, wxY, wxW, full ? wxRoom : used, sea2 ? wxHtml.replace(/(<div class="seabox[^"]*)("[^>]*) data-sea><\/div>/, (_, a, b) => `${a}${sea2.tall ? " tall" : ""}${b}>${sea2.html}</div>`) : wxHtml.replace(/<div class="seabox[^>]*><\/div>/, ""));
      const extras = ["lists", "music", "luz", "lights"].filter((p) => ({ lists: m.lists, music: m.music, luz: m.power, lights: m.lights })[p]);
      const ZX = upright ? PAD : PAD + LEFT + GAP, ZW = W - PAD - ZX;
      let top = PAD, side = null;
      if (upright) {
        const parts = extras.filter((p) => p === "lights" || p === "lists" || p === "luz" && !(m.lights && m.lists)), y2 = PAD + TOP + GAP, room = PAD + wxRoom - y2;
        side = this.column(m, LEFT, room, parts, true);
        this.stack(put, m, side, PAD, y2);
        top = PAD + wxRoom + GAP;
      }
      const taken = side ? side.parts : [];
      const compact = !!m.hero && !!m.line;
      m.mini = !!m.music && compact && (!!m.lists || !!m.lights || !m.hero.walk) && !(upright && !m.lists);
      const inCol = extras.filter((p) => !taken.includes(p) && !(p === "music" && m.mini));
      const heroH = m.hero ? m.hero.kind === "leave" && m.hero.map ? g.heroCar : g.heroRow : 0;
      const plan2 = (at, strip3) => {
        m.powerAt = m.power && !taken.includes("luz") ? at : null;
        const lineH = m.line ? dayHeight(m, g, ZW) : 0, y2 = top + (heroH ? heroH + GAP : 0) + (lineH ? lineH + GAP : 0) + (strip3 ? g.strip + GAP : 0), room = bottom - y2;
        const parts = inCol.filter((p) => p !== "luz" || at === "col");
        return { at, strip: strip3, lineH, y: y2, room: room - least, parts, floor: m.slot ? room - g.slot[1] - GAP : 0 };
      };
      const order = !m.line ? ["col"] : g.name === "tv" ? m.lists && m.lights ? ["line", "col"] : ["col", "line"] : ["col", "line"];
      let P2 = null, A = null, R = null;
      const calm = !m.hero && !m.line;
      const least = m.slot ? g.slot[0] + GAP : 0;
      for (const [at, strip3] of [...m.strip ? order.map((x) => [x, true]) : [], ...order.map((x) => [x, false])]) {
        const p = plan2(at, strip3), two = p.parts.length > 0;
        const cap5 = calm ? Math.min(p.room, g.calm + (m.lists ? 76 : 0)) : p.room;
        let a = this.agenda(m, two ? g.AW : ZW, cap5, calm ? 6 : 9), r2 = null;
        if (two && a) {
          const rw = ZW - g.AW - GAP;
          if (calm) {
            r2 = this.column(m, rw, Math.min(p.room, Math.max(a.h, 560, p.floor)), p.parts, false);
            const body = Math.min(p.room, Math.max(a.h, r2.h, p.floor));
            a = this.agenda(m, g.AW, body, Math.max(1, a.rows));
            r2 = this.column(m, rw, body, p.parts, true);
            p.y = bottom - body;
            p.room = body;
          } else r2 = this.column(m, rw, p.room, p.parts, true);
        } else if (!a && two) {
          const first = p.parts[0], restParts = p.parts.slice(1), lw = restParts.length ? g.AW : ZW;
          const l = this.column(m, lw, Math.min(p.room, 520), [first], false), q2 = restParts.length ? this.column(m, ZW - g.AW - GAP, Math.min(p.room, 640), restParts, false) : null;
          const body = Math.min(p.room, Math.max(l.h, q2 ? q2.h : 0, p.floor));
          a = { cards: this.column(m, lw, body, [first], true) };
          r2 = q2 ? this.column(m, ZW - g.AW - GAP, body, restParts, true) : null;
          p.y = calm ? bottom - body : p.y;
          p.room = body;
        }
        if (calm && m.slot && a && !two) {
          p.room = Math.min(p.room, Math.max(a.h, p.floor));
          p.y = bottom - p.room;
        }
        const good = (!r2 || r2.ok) && !(strip3 && (p.room < 340 || /más hoy/.test(a == null ? void 0 : a.html)));
        if (!P2 || good || P2.strip && !strip3) {
          P2 = p;
          A = a;
          R = r2;
        }
        if (good) break;
      }
      m.powerAt = m.power && !taken.includes("luz") ? P2.at : null;
      let y = top;
      if (heroH) {
        put("hero", `hero h-${m.hero.kind}${m.hero.wait <= 0 ? " late" : ""}`, ZX, y, ZW, heroH, hero(m));
        y += heroH + GAP;
      }
      if (P2.lineH) {
        put("day", "day", ZX, y, ZW, P2.lineH, day(m, g, ZW));
        y += P2.lineH + GAP;
      }
      if (P2.strip) put("strip", "today1", ZX, y, ZW, g.strip, strip2(m, g, ZW));
      if (m.slot) {
        const h = Math.min(g.slot[1] + 60, (A || R ? P2.y - GAP : bottom) - top);
        if (h >= g.slot[0] - 1) put("slot", `slot s-${m.slot.kind}`, ZX, top, ZW, h, m.slot.kind === "plan" ? plan(m, g, ZW, h) : slot(m, g, ZW, h));
      }
      y = P2.y;
      if (A == null ? void 0 : A.cards) this.stack(put, m, A.cards, ZX, y);
      else if (A) put("agenda", "w-agenda", ZX, y, R ? g.AW : ZW, R || !calm || m.slot ? P2.room : A.h, A.html, A.k, { gap: A.x });
      if (R) this.stack(put, m, R, ZX + g.AW + GAP, y);
      return out;
    }
    stack(put, m, c, x, y) {
      const { GAP } = this.g;
      for (const p of c.parts) {
        const h = c.hs[p];
        if (p === "lists") {
          const n = Math.max(1, ...(c.L.html.match(/<ul.*?<\/ul>/g) || []).map((u) => (u.match(/<li/g) || []).length));
          put(p, c.L.cls, x, y, c.w, h, c.L.html, c.L.k, { gap: Math.min(26, Math.max(0, h - c.L.h) / n) });
        } else if (p === "music") put(p, h >= 168 ? "w-music big" : "w-music", x, y, c.w, h, music(m, c.w, h));
        else if (p === "luz") put(p, "price", x, y, c.w, h, luz(m, 0, h));
        else put(p, "lights", x, y, c.w, h, lights(m, this.g, c.w, h));
        y += h + GAP;
      }
    }
    /** `w`, `h`: the room on the screen in px. `mapSrc`: the picture of the route, kept as one element so it never blinks. */
    render(m, { w, h, mapSrc = null, xmas = false }) {
      var _a2, _b2;
      this.g = geometry(w, h);
      const { W, H: H5, k, name } = this.g, r2 = this.root;
      const cls = `stage ${name}${this.still ? " still" : ""}`;
      if (this.base !== cls) {
        this.base = cls;
        r2.className = cls;
      }
      Object.assign(r2.style, { width: `${W}px`, height: `${H5}px`, transform: `scale(${k})` });
      this.mood(m.bg);
      const cards = this.compose(m, xmas), seen = /* @__PURE__ */ new Set();
      const ck = r2.querySelector(".w-clock"), html = clock(m);
      if (ck.dataset.h !== `${name}${html}`) {
        ck.innerHTML = html;
        ck.dataset.h = `${name}${html}`;
        this.fitDate(ck.querySelector(".w-date"));
      }
      for (const c of cards) {
        seen.add(c.id);
        let e = this.cards.get(c.id);
        const fresh = !e;
        if (fresh) {
          e = document.createElement("div");
          e.style.opacity = 0;
          e.innerHTML = '<div class="in"></div>';
          r2.append(e);
          this.cards.set(c.id, e);
        }
        e.className = `w-card ${c.cls}`;
        e.dataset.card = c.id;
        const open = { agenda: "agenda", lists: "lists", music: "music" }[c.id];
        if (open) e.dataset.open = open;
        Object.assign(e.style, { left: `${c.x}px`, top: `${c.y}px`, width: `${c.w}px`, height: `${c.h}px` });
        const body = e.firstChild;
        const set = () => {
          var _a3;
          e.style.setProperty("--k", c.k.toFixed(3));
          e.style.setProperty("--x", `${((_a3 = c.gap) != null ? _a3 : 0).toFixed(1)}px`);
          body.innerHTML = c.html;
          e.classList.remove("swap");
          const map = body.querySelector("[data-map]");
          if (map && mapSrc) map.append(this.mapImage(mapSrc));
          this.shrink(body);
          this.sail(body);
        };
        const key = `${c.html}|${c.k.toFixed(2)}|${(_a2 = c.gap) != null ? _a2 : ""}|${c.id === "hero" && ((_b2 = m.hero) == null ? void 0 : _b2.map) ? String(mapSrc).length : ""}`, box = [c.x, c.y, c.w, c.h, c.cls].join();
        const calm = e.dataset.box === box && Math.abs(c.k - (parseFloat(e.style.getPropertyValue("--k")) || c.k)) < 0.09;
        e.dataset.box = box;
        if (e.dataset.k !== key) {
          e.dataset.k = key;
          clearTimeout(e.swapTimer);
          if (fresh || calm || this.still) set();
          else {
            e.classList.add("swap");
            e.swapTimer = setTimeout(set, 240);
          }
        }
        if (fresh) {
          if (this.still) e.style.opacity = 1;
          else requestAnimationFrame(() => {
            e.style.opacity = 1;
          });
        }
      }
      for (const [id, e] of this.cards) if (!seen.has(id)) {
        this.cards.delete(id);
        clearTimeout(e.swapTimer);
        if (this.still) e.remove();
        else {
          e.style.opacity = 0;
          setTimeout(() => e.remove(), 420);
        }
      }
    }
    mapImage(src) {
      if (!this.map || this.map.src !== src) {
        this.map = new Image();
        this.map.alt = "";
        this.map.src = src;
      }
      return this.map;
    }
    /** The date's line: a sign that does not fit uses its short words, then the last ones go. */
    fitDate(d2) {
      const over = () => d2.scrollWidth > d2.clientWidth + 1, pills = [...d2.querySelectorAll(".pill")];
      for (const p of pills.slice().reverse()) {
        if (!over()) return;
        if (p.dataset.short) p.querySelector(".pt").textContent = p.dataset.short;
      }
      while (pills.length > 1 && over()) pills.pop().remove();
      if (over() && pills[0]) pills[0].classList.add("squeeze");
    }
    /** One-line titles of the top slot: smaller until they fit. */
    shrink(body) {
      for (const e of body.querySelectorAll(".fit")) {
        let s = parseFloat(getComputedStyle(e).fontSize);
        while (e.scrollWidth > e.clientWidth + 1 && s > 34) {
          s -= 3;
          e.style.fontSize = `${s}px`;
        }
      }
    }
    /** A new drawing of the boat carries on where the clock says the sea is, so it never jumps. */
    sail(body) {
      const now2 = /* @__PURE__ */ new Date(), T2 = now2.getHours() * 3600 + now2.getMinutes() * 60 + now2.getSeconds() + now2.getMilliseconds() / 1e3;
      for (const e of body.querySelectorAll(".bo")) e.style.animationDelay = `${(-T2 - (e.classList.contains("r1") ? 0.45 : 0)).toFixed(2)}s`;
    }
    /** Behind the cards: two still pictures of soft colour, the second one more or less see-through. Moving along the day only changes that. */
    mood({ a, b, t }) {
      const pair = `${a}|${b}`, old = this.back;
      if (pair !== this.pair) {
        const e = document.createElement("div");
        e.className = "mood";
        e.innerHTML = [a, b].map((n) => `<i style="background-image:url(img/fondo-${n}.jpg)"></i>`).join("");
        e.lastChild.style.opacity = t;
        if (old) old.after(e);
        else this.root.prepend(e);
        this.back = e;
        this.pair = pair;
        if (old && !this.still) {
          e.style.opacity = 0;
          requestAnimationFrame(() => requestAnimationFrame(() => {
            e.style.opacity = 1;
          }));
          setTimeout(() => old.remove(), 2200);
        } else if (old) old.remove();
      } else old.lastChild.style.opacity = t;
      const c = TONE[a].map((v, i) => v * (1 - t) + TONE[b][i] * t), L = 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
      this.root.classList.toggle("light", (L + 0.05) / 0.063 > 1.05 / (L + 0.05));
      this.root.classList.toggle("dark", a === "noche" && t < 0.5 || b === "noche" && t >= 0.5);
    }
  };

  // js/lights.js
  var LIGHTS_EVERY = 2e4;
  var EVERY_DARK = 5 * 6e4;
  var EVERY_NONE = 5 * 6e4;
  var HOLD = { tv: 6e4, light: 8e3, plug: 8e3 };
  var KIND = { luz: "light", tele: "tv", enchufe: "plug" };
  var cap3 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var esc4 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function shortNames(list) {
    const short2 = list.map((l) => {
      var _a2;
      let n = l.name;
      if (l.room) n = n.replace(new RegExp(`(^|\\s)(de(l| la)?\\s+)?${esc4(l.room)}(?=\\s|$)`, "i"), " ").trim();
      if (l.room && /^luz\s+\d+$/i.test(n)) return cap3(n.replace(/^luz/i, l.room));
      n = n.replace(/^(luz|luces)\s+(de\s+(la|los|las)\s+|del\s+|de\s+)?(?=\S{3})/i, "").trim();
      return !n || /^(luz|luces|light)$/i.test(n) ? cap3((_a2 = l.room) != null ? _a2 : l.name) : cap3(n);
    });
    return list.map((l, i) => ({ ...l, name: short2.filter((x) => x.toLowerCase() === short2[i].toLowerCase()).length > 1 ? cap3(l.name) : short2[i] }));
  }
  function parseLights(json) {
    if (!Array.isArray(json == null ? void 0 : json.luces)) return null;
    return shortNames(json.luces.filter((l) => l && l.id).map((l) => {
      var _a2;
      return { id: String(l.id), name: String(l.nombre || l.id).trim(), room: l.sala || null, kind: (_a2 = KIND[l.tipo]) != null ? _a2 : "light", on: !!l.on, ok: l.ok !== false };
    }));
  }
  function createLights({ scriptUrl, isDark = () => false, changed: changed2 = () => {
  }, fetchJson = async (u) => (await fetch(u, { cache: "no-store" })).json(), clock: clock2 = () => Date.now() }) {
    const s = { list: null, off: false, at: 0, busy: false, held: /* @__PURE__ */ new Map() };
    const mine = () => {
      for (const [id, h] of s.held) if (h.until < clock2()) s.held.delete(id);
      return s.list.map((l) => s.held.has(l.id) ? { ...l, on: s.held.get(l.id).on } : l);
    };
    async function refresh() {
      if (!scriptUrl() || s.busy) return;
      s.busy = true;
      s.at = clock2();
      try {
        const list = parseLights(await fetchJson(`${scriptUrl()}?luces=1`));
        if (list) {
          s.list = list;
          s.off = false;
        } else if (s.list) s.off = true;
      } catch {
        if (s.list) s.off = true;
      } finally {
        s.busy = false;
      }
      changed2();
    }
    async function tap(id) {
      var _a2;
      if (!s.list || s.off) return;
      const now2 = mine(), many = id === "todas" || id === "casa", one = now2.find((l) => l.id === id);
      if (!many && (!one || !one.ok)) return;
      const them = many ? now2.filter((l) => l.on && (l.kind === "light" || id === "casa" && l.kind === "tv")) : [one], on = many ? false : !one.on, ids = them.map((l) => l.id);
      for (const l of them) s.held.set(l.id, { on, until: clock2() + HOLD[l.kind] });
      changed2();
      let ok = false;
      try {
        ok = ((_a2 = await fetchJson(`${scriptUrl()}?luz=${encodeURIComponent(id)}&pon=${on ? "on" : "off"}`)) == null ? void 0 : _a2.ok) === true;
      } catch {
        ok = false;
      }
      if (ok) s.list = s.list.map((l) => ids.includes(l.id) ? { ...l, on } : l);
      else for (const i of ids) s.held.delete(i);
      changed2();
    }
    function tick() {
      const every = !s.list ? EVERY_NONE : isDark() || typeof document !== "undefined" && document.hidden ? EVERY_DARK : LIGHTS_EVERY;
      if (clock2() - s.at >= every) refresh();
    }
    return { refresh, tap, tick, data: () => s.list && s.list.length ? { list: mine(), off: s.off } : null };
  }

  // js/remote.js
  var KEY6 = { left: 37, up: 38, right: 39, down: 40, ok: 13, back: 10009, esc: 27, imeDone: 65376, imeCancel: 65385 };
  var DIR = { 37: "left", 38: "up", 39: "right", 40: "down" };
  var HIDE_AFTER = 12e3;
  var mid = ([a, b]) => (a + b) / 2;
  function pick2(from, list, dir) {
    const flat = dir === "left" || dir === "right", s = dir === "right" || dir === "down" ? 1 : -1;
    const along = (r2) => flat ? [r2.left, r2.right] : [r2.top, r2.bottom], across = (r2) => flat ? [r2.top, r2.bottom] : [r2.left, r2.right];
    const a = along(from), c = across(from);
    let best = -1, least = Infinity;
    list.forEach((r2, i) => {
      const b = along(r2), d2 = across(r2);
      const gap = s > 0 ? b[0] - a[1] : a[0] - b[1];
      if (s * (mid(b) - mid(a)) <= 4 || gap < -0.5 * Math.min(a[1] - a[0], b[1] - b[0])) return;
      const off = Math.max(0, d2[0] - c[1], c[0] - d2[1]);
      const cost = Math.max(0, gap) + off * 3 + Math.abs(mid(d2) - mid(c)) * 0.25;
      if (cost < least) {
        least = cost;
        best = i;
      }
    });
    return best;
  }
  var OPPOSITE = { left: "right", right: "left", up: "down", down: "up" };
  var ON_BOARD = "[data-open],[data-light],[data-music],.v5-xmas";
  var IN_CARD = "button,input,li[data-id]";
  function nameOf(el) {
    const d2 = el.dataset;
    return ["light", "open", "ref", "music", "act", "i", "day", "wview", "mact", "id"].map((k) => d2[k] != null ? `${k}=${d2[k]}` : "").join("|") + (el.name || el.id || "");
  }
  function createRemote({ root, scope, board: board2, back, touched, exit }) {
    const ring = document.createElement("div");
    ring.className = "v5-ring";
    ring.setAttribute("aria-hidden", "true");
    let at = null;
    let home = null;
    let was = null;
    let seen = 0, timer = 0, came = null;
    const drawn = {};
    let changed2 = 0;
    function places() {
      const s = scope(), all = [...s.querySelectorAll(s === board2 ? ON_BOARD : IN_CARD)].filter((el) => {
        if (el.disabled || el.classList.contains("v5-open-x") || el.classList.contains("stop")) return false;
        return !(s === board2 && el.closest("li"));
      });
      const list = [], view = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
      for (const el of all) {
        let box = el.matches("[data-light], .rd") && el.querySelector("i") ? el.querySelector("i") : el;
        if (all.some((o) => o !== el && el.contains(o))) {
          box = el.querySelector("h4, .cover");
          if (!box || all.some((o) => o !== el && o.contains(box))) continue;
        } else {
          const card = s === board2 && el.closest(".w-card");
          if (box === el && card && all.filter((o) => card.contains(o)).length === 1) box = card;
        }
        const r2 = box.getBoundingClientRect();
        if (r2.width < 8 || r2.height < 8 || getComputedStyle(box).visibility === "hidden") continue;
        if (s === board2 && (r2.left >= view.right || r2.right <= view.left || r2.top >= view.bottom || r2.bottom <= view.top)) continue;
        list.push({ el, box, name: nameOf(el), rect: { left: r2.left, top: r2.top, right: r2.right, bottom: r2.bottom } });
      }
      return list;
    }
    function first(list, s) {
      var _a2, _b2, _c, _d;
      if (list[0] && list[0].el.tagName === "INPUT") return list[0];
      if (s !== board2) return (_b2 = (_a2 = list.find((p) => p.el.classList.contains("on"))) != null ? _a2 : list.find((p) => p.el.classList.contains("primary") || p.el.classList.contains("main"))) != null ? _b2 : list[0];
      return (_d = (_c = list.find((p) => p.el.classList.contains("info"))) != null ? _c : list.find((p) => p.el.classList.contains("ev"))) != null ? _d : list[0];
    }
    function show(p) {
      at = p != null ? p : null;
      if (!p) {
        if (ring.classList.contains("on")) ring.classList.remove("on");
        return;
      }
      const r2 = p.rect, rr = root.getBoundingClientRect(), row = p.el.matches(".ev, li") || p.box.tagName === "H4", pad8 = row ? 14 : 7, up = p.box.tagName === "H4" ? 4 : row ? 0 : 7;
      const round = parseFloat(getComputedStyle(p.box).borderTopLeftRadius) || 0, w = r2.right - r2.left, h = r2.bottom - r2.top;
      if (!ring.isConnected) root.append(ring);
      for (const [k, v] of Object.entries({
        width: `${Math.round(w + pad8 * 2)}px`,
        height: `${Math.round(h + up * 2)}px`,
        borderRadius: `${Math.round(Math.min(round ? round + pad8 : 18, (Math.min(w, h) + up * 2) / 2))}px`,
        transform: `translate(${Math.round(r2.left - rr.left - pad8)}px, ${Math.round(r2.top - rr.top - up)}px)`
      })) if (drawn[k] !== v) {
        ring.style[k] = v;
        drawn[k] = v;
      }
      if (!ring.classList.contains("on")) ring.classList.add("on");
    }
    const awake = () => Date.now() - seen < HIDE_AFTER;
    function follow() {
      var _a2, _b2, _c, _d;
      const s = scope();
      if (!awake() && s === board2) {
        stop();
        return;
      }
      const list = places();
      if (was !== s) {
        const before = s === board2 && home ? (_a2 = list.find((p) => p.name === home.name)) != null ? _a2 : near(list, home) : null;
        was = s;
        came = null;
        changed2 = Date.now();
        show((_b2 = before != null ? before : first(list, s)) != null ? _b2 : null);
        return;
      }
      const same = at && ((_c = list.find((p) => p.el === at.el)) != null ? _c : list.find((p) => p.name === at.name));
      show((_d = same != null ? same : near(list, at)) != null ? _d : null);
      if (at && s === board2) home = at;
    }
    function near(list, to) {
      if (!to) return first(list, scope());
      const x = mid([to.rect.left, to.rect.right]), y = mid([to.rect.top, to.rect.bottom]);
      return list.slice().sort((a, b) => far(a) - far(b))[0];
      function far(p) {
        return Math.hypot(mid([p.rect.left, p.rect.right]) - x, mid([p.rect.top, p.rect.bottom]) - y);
      }
    }
    function start2() {
      if (!timer) timer = setInterval(follow, 200);
    }
    function stop() {
      clearInterval(timer);
      timer = 0;
      ring.classList.remove("on");
    }
    const scrolls = (el) => el.scrollHeight > el.clientHeight + 8 && /auto|scroll/.test(getComputedStyle(el).overflowY);
    function reveal(p, s) {
      let el = p.box.parentElement;
      while (el && el !== s.parentElement && !scrolls(el)) el = el.parentElement;
      if (!el || el === s.parentElement) return;
      const v = el.getBoundingClientRect(), by = p.rect.bottom > v.bottom ? p.rect.bottom - v.bottom + 16 : p.rect.top < v.top ? p.rect.top - v.top - 16 : 0;
      el.scrollTop += by;
      const r2 = p.box.getBoundingClientRect();
      p.rect = { left: r2.left, top: r2.top, right: r2.right, bottom: r2.bottom };
    }
    function move(dir) {
      var _a2, _b2;
      const s = scope(), list = places();
      if (!at || was !== s || !ring.classList.contains("on")) {
        follow();
        return;
      }
      const here = (_b2 = (_a2 = list.find((p) => p.el === at.el)) != null ? _a2 : list.find((p) => p.name === at.name)) != null ? _b2 : near(list, at);
      const others = list.filter((p) => p !== here);
      const undo2 = here && came && came.dir === OPPOSITE[dir] ? others.find((p) => p.name === came.name) : null;
      const i = here ? pick2(here.rect, others.map((p) => p.rect), dir) : -1;
      const next = undo2 != null ? undo2 : i >= 0 ? others[i] : null;
      if (next) {
        came = { name: here.name, dir };
        if (s !== board2) reveal(next, s);
        show(next);
      } else if (s !== board2 && (dir === "up" || dir === "down")) {
        const el = [...s.querySelectorAll("*")].find(scrolls);
        if (el) el.scrollTop += (dir === "down" ? 1 : -1) * innerHeight * 0.3;
      }
    }
    function press() {
      var _a2;
      const s = scope();
      if (Date.now() - changed2 < 450 && s !== board2) return;
      if (!ring.classList.contains("on")) {
        if (s !== board2 && !places().length) back();
        else follow();
        return;
      }
      const p = at && ((_a2 = places().find((q2) => q2.el === at.el)) != null ? _a2 : places().find((q2) => q2.name === at.name));
      if (!p) {
        follow();
        return;
      }
      if (p.el.tagName === "INPUT") {
        p.el.focus({ preventScroll: true });
        return;
      }
      ring.classList.remove("hit");
      void ring.offsetWidth;
      ring.classList.add("hit");
      if (s === board2) home = p;
      p.el.click();
      setTimeout(follow, 30);
    }
    function key(code) {
      var _a2;
      const typing = ((_a2 = document.activeElement) == null ? void 0 : _a2.tagName) === "INPUT" ? document.activeElement : null;
      if (code === KEY6.imeDone || code === KEY6.imeCancel) {
        typing == null ? void 0 : typing.blur();
        return true;
      }
      if (typing && (code === KEY6.left || code === KEY6.right || code === KEY6.ok)) return false;
      if (!DIR[code] && code !== KEY6.ok && code !== KEY6.back && code !== KEY6.esc) return false;
      typing == null ? void 0 : typing.blur();
      seen = Date.now();
      start2();
      if (scope() !== board2) touched();
      if (DIR[code]) move(DIR[code]);
      else if (code === KEY6.ok) press();
      else if (!back()) {
        if (ring.classList.contains("on")) stop();
        exit();
      } else setTimeout(follow, 30);
      return true;
    }
    addEventListener("keydown", (e) => {
      if (key(e.keyCode)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
    addEventListener("resize", () => {
      if (timer) follow();
    });
    return { key };
  }

  // js/v5.js
  var esc5 = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var sameDay8 = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var comma4 = (n) => String(n).replace(".", ",");
  var euro4 = (v) => v.toFixed(2).replace(".", ",");
  var WEEKDAY3 = ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"];
  var BTN3 = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 9 12l9 7zM6 5h2v14H6z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l9 7-9 7zM16 5h2v14h-2z"/></svg>'
  };
  var kindTone = (kind) => kind === "sun" || kind === "partly" ? "sunny" : kind === "rain" || kind === "storm" ? "wet" : "grey";
  function createV5(ctx2) {
    var _a2;
    const { $: $2, state: state2, now: now2, v2: v22, marina: marina2 } = ctx2;
    const root = $2("v5");
    root.hidden = false;
    let queued = 0;
    const TV = window.__tvScale || 0;
    const detail = { kind: null, events: null, day: "today", timer: 0, closing: 0, edit: null };
    const holding = () => {
      var _a3;
      return ["edit", "delete", "busy"].includes((_a3 = detail.edit) == null ? void 0 : _a3.mode);
    };
    const place = () => state2.settings.place;
    const scriptUrl = () => state2.settings.calendarUrl;
    const on = () => {
      var _a3;
      return (_a3 = state2.settings.cards) != null ? _a3 : {};
    };
    const dark = () => true;
    const xmas = (t) => {
      var _a3;
      return ((_a3 = ctx2.xmasOn) == null ? void 0 : _a3.call(ctx2)) !== false ? season(t) : null;
    };
    const snow = document.createElement("div");
    snow.className = "v5-snow";
    snow.setAttribute("aria-hidden", "true");
    root.append(snow);
    let flightTimer = 0;
    function fly(kind) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("resting")) return false;
      if (root.querySelector(".v5-flight")) return false;
      const el = document.createElement("div");
      el.className = `v5-flight ${kind}`;
      el.innerHTML = kind === "santa" ? sleighArt() : camelsArt();
      root.append(el);
      let gone = false;
      const done = () => {
        if (gone) return;
        gone = true;
        el.remove();
        clearTimeout(flightTimer);
        flightTimer = setTimeout(flights, FLIGHT_GAP);
      };
      el.addEventListener("animationend", (e) => {
        if (e.target === el) done();
      });
      setTimeout(done, 4e4);
      return true;
    }
    function flights() {
      clearTimeout(flightTimer);
      const s = xmas(now2());
      if (s && $2("v5Detail").hidden && fly(s.kind)) return;
      flightTimer = setTimeout(flights, FLIGHT_GAP);
    }
    flightTimer = setTimeout(flights, 1e3);
    function christmas(t) {
      const s = xmas(t);
      root.classList.toggle("xmas", !!s);
      if (s && !snow.firstChild) snow.innerHTML = snowHtml();
      const fw = root.querySelector(".v5-fireworks");
      if (s && fireworksNow(t)) {
        if (!fw) {
          const el = document.createElement("div");
          el.className = "v5-fireworks";
          el.setAttribute("aria-hidden", "true");
          el.innerHTML = fireworksHtml();
          root.append(el);
        }
      } else fw == null ? void 0 : fw.remove();
    }
    const stage = new Stage($2("v5Stage"));
    const lights2 = createLights({ scriptUrl, isDark: () => {
      var _a3;
      return !!((_a3 = ctx2.isDark) == null ? void 0 : _a3.call(ctx2));
    }, changed: () => render() });
    let events = [];
    let shown = { sig: "", clock: "" };
    const born = Date.now();
    const house = () => {
      const d2 = lights2.data();
      if (!d2 || !TV) return d2;
      const list = d2.list.filter((l) => l.kind !== "tv");
      return list.length ? { ...d2, list } : null;
    };
    function renderBoard(t) {
      var _a3, _b2, _c, _d, _e, _f, _g, _h, _i, _j;
      const on5 = on(), url = scriptUrl();
      const trip = url ? (_b2 = (_a3 = v22 == null ? void 0 : v22.tripNow) == null ? void 0 : _a3.call(v22, t)) != null ? _b2 : null : null;
      events = url ? (_c = state2.agenda.events) != null ? _c : [] : [];
      const m = board({
        t,
        forecast: state2.forecast,
        triedFetch: state2.triedFetch,
        fetchedAt: state2.fetchedAt,
        events,
        trip,
        calendar: !url ? "off" : state2.agenda.at ? "ok" : "loading",
        lists: url ? (_e = (_d = v22 == null ? void 0 : v22.listData) == null ? void 0 : _d.call(v22)) != null ? _e : null : null,
        song: (_g = (_f = v22 == null ? void 0 : v22.songNow) == null ? void 0 : _f.call(v22)) != null ? _g : null,
        warnings: parseWarnings(state2.warnings.json, t),
        prices: on5.prices ? priceSeries(state2.extras.prices) : null,
        boat: on5.boat ? state2.extras.boat : null,
        air: on5.air ? state2.extras.air : null,
        lights: house(),
        plan: planFor(state2.hoy, t),
        xmas: !!xmas(t)
      });
      const w = root.clientWidth, h = root.clientHeight, still = Date.now() - born < 4e3;
      const sig = JSON.stringify([m, w, h, still, (_i = (_h = trip == null ? void 0 : trip.map) == null ? void 0 : _h.length) != null ? _i : 0]);
      if (sig === shown.sig) return;
      shown = { sig, clock: m.clock };
      stage.still = still;
      stage.render(m, { w, h, mapSrc: (_j = trip == null ? void 0 : trip.map) != null ? _j : null, xmas: !!xmas(t) });
      placeButtons();
    }
    const HOUSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 11 12 3l10 8M4.500 9.500V21h15V9.500"/>${[["8.2", "10.2", "#ffd36a"], ["12.8", "10.2", "#ff8f6b"], ["8.2", "14.8", "#6fa0ff"], ["12.8", "14.8", "#7fd6e8"]].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="3" height="3" rx=".6" fill="${c}" stroke="none"/>`).join("")}</svg>`;
    function placeButtons() {
      const mic = $2("v5Mic"), gear = $2("v5Gear"), house2 = $2("v5Panel"), g = stage.g;
      const left = Math.round((g.PAD + g.LEFT) * g.k - 48), top = Math.round((g.PAD + g.TOP - 20) * g.k - 28);
      gear.hidden = !!TV;
      if (!TV && !gear.firstElementChild) gear.innerHTML = ti("settings");
      gear.style.left = `${left + 10}px`;
      gear.style.top = `${Math.round(g.PAD * g.k) + 4}px`;
      house2.hidden = !!TV;
      if (!TV && !house2.firstElementChild) house2.innerHTML = HOUSE;
      const from = Math.round(g.PAD * g.k) + 42;
      house2.style.left = `${left + 10}px`;
      house2.style.top = `${Math.round((from + top - 38) / 2)}px`;
      mic.hidden = !!TV || !scriptUrl();
      if (mic.hidden) return;
      if (!mic.firstElementChild) mic.innerHTML = ti("microphone");
      mic.style.left = `${left}px`;
      mic.style.top = `${top}px`;
    }
    function onListTap(e) {
      const li = e.target.closest("li[data-id]");
      if (!li || li.classList.contains("done") || !v22) return;
      const key = li.closest("ul").dataset.list;
      li.classList.add("done");
      setTimeout(() => v22.completeItem(key, li.dataset.id), 700);
    }
    const sheet = { rec: null, timer: 0, undo: null, busy: false };
    const btn = (act, label, cls = "") => `<button type="button" class="v5-btn ${cls}" data-act="${act}">${label}</button>`;
    function showSheet(state3, body, buttons) {
      clearTimeout(sheet.timer);
      const icon2 = { listening: "microphone", done: "check", error: "alert-triangle", typing: "keyboard", busy: "microphone" }[state3];
      $2("v5Veil").hidden = false;
      const el = $2("v5Sheet");
      el.hidden = false;
      el.className = `v5-sheet is-${state3}`;
      el.innerHTML = `<span class="v5-sheet-icon">${ti(icon2)}</span><div class="v5-sheet-body">${body}</div><div class="v5-sheet-btns">${buttons}</div>`;
    }
    function closeSheet() {
      clearTimeout(sheet.timer);
      if (sheet.rec) {
        const r2 = sheet.rec;
        sheet.rec = null;
        r2.onend = r2.onerror = r2.onresult = null;
        try {
          r2.abort();
        } catch {
        }
      }
      sheet.busy = false;
      $2("v5Veil").hidden = true;
      $2("v5Sheet").hidden = true;
    }
    function listen() {
      if (!scriptUrl()) {
        showSheet("error", '<p class="v5-sheet-big">Conecta tu calendario en Ajustes para poder apuntar.</p>', btn("close", "Cerrar"));
        return;
      }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec = null;
      try {
        rec = SR ? new SR() : null;
      } catch {
        rec = null;
      }
      if (!rec) {
        typeIt();
        return;
      }
      sheet.rec = rec;
      let heard = "", final = "", failed = false;
      rec.lang = "es-ES";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      showSheet(
        "listening",
        '<p class="v5-sheet-lead">Te escucho\u2026</p><p class="v5-sheet-big" id="v5Heard">Di por ejemplo \xABrecu\xE9rdame sacar la basura a las nueve\xBB</p>',
        btn("type", "Escribir") + btn("close", "Cancelar")
      );
      rec.onresult = (e) => {
        heard = [...e.results].map((r2) => r2[0].transcript).join("");
        const h = $2("v5Heard");
        if (h) {
          h.textContent = `\xAB${heard}\xBB`;
          h.classList.add("said");
        }
        if (e.results[e.results.length - 1].isFinal) final = heard;
      };
      rec.onerror = (e) => {
        failed = true;
        if (e.error === "aborted") return;
        if (e.error === "no-speech") nothingHeard();
        else typeIt("Aqu\xED no puedo usar el micr\xF3fono: escr\xEDbelo, o toca el micro del teclado y d\xEDctalo.");
      };
      rec.onend = () => {
        if (sheet.rec !== rec) return;
        sheet.rec = null;
        if (failed) return;
        const s = (final || heard).trim();
        if (s) keep2(s);
        else nothingHeard();
      };
      try {
        rec.start();
      } catch {
        sheet.rec = null;
        typeIt();
        return;
      }
      sheet.timer = setTimeout(() => {
        try {
          rec.stop();
        } catch {
        }
      }, 12e3);
    }
    function nothingHeard() {
      showSheet("error", '<p class="v5-sheet-big">No te he o\xEDdo.</p>', btn("again", "Otra vez", "primary") + btn("type", "Escribir") + btn("close", "Cerrar"));
    }
    function typeIt(note2 = "Escr\xEDbelo, o toca el micro del teclado y d\xEDctalo.") {
      if (sheet.rec) {
        const r2 = sheet.rec;
        sheet.rec = null;
        try {
          r2.abort();
        } catch {
        }
      }
      showSheet(
        "typing",
        `<p class="v5-sheet-lead">${esc5(note2)}</p><input class="v5-type" id="v5Type" type="text" enterkeyhint="done" autocomplete="off" placeholder="recu\xE9rdame sacar la basura a las nueve">`,
        btn("save", "Guardar", "primary") + btn("close", "Cancelar")
      );
      const input = $2("v5Type");
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (input.value.trim()) keep2(input.value.trim());
        }
      });
      setTimeout(() => input.focus(), 50);
    }
    async function keep2(said) {
      var _a3, _b2;
      if (sheet.busy) return;
      sheet.busy = true;
      const it = understand(said, now2());
      if (!(it.kind === "compra" ? it.items.length : it.title)) {
        sheet.busy = false;
        showSheet(
          "error",
          `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">\xAB${esc5(said)}\xBB</p><p class="v5-sheet-got">No s\xE9 qu\xE9 apuntar. Di tambi\xE9n qu\xE9: \xABcompra ajo y cebolla\xBB.</p>`,
          btn("again", "Otra vez", "primary") + btn("close", "Cerrar")
        );
        return;
      }
      showSheet("busy", `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">\xAB${esc5(said)}\xBB</p><p class="v5-sheet-got">Guardando\u2026</p>`, "");
      let r2 = { ok: false };
      try {
        r2 = await save(scriptUrl(), it);
      } catch {
        r2 = { ok: false };
      }
      sheet.busy = false;
      if (!r2.ok) {
        showSheet(
          "error",
          `<p class="v5-sheet-big">${r2.old ? "Para los recordatorios con hora hace falta poner el script nuevo (docs/calendario.md)." : "No he podido guardarlo."}</p>`,
          btn("again", "Otra vez", "primary") + btn("close", "Cerrar")
        );
        return;
      }
      sheet.undo = r2.undo;
      const got = it.kind === "recordatorio" ? `Recordatorio <i>${esc5(whenText(it.when, now2()))} \xB7 ${esc5(it.title)}</i>` : it.kind === "compra" ? `En Compra <i>${esc5(it.items.join(", "))}</i>` : `En Pared <i>${esc5(it.title)}</i>`;
      showSheet(
        "done",
        `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">\xAB${esc5(said)}\xBB</p><p class="v5-sheet-got">${got}</p>`,
        (r2.undo ? btn("undo", "Deshacer") : "") + btn("close", "Listo", "primary")
      );
      if (it.kind === "recordatorio") (_a3 = ctx2.refreshAgenda) == null ? void 0 : _a3.call(ctx2);
      else (_b2 = v22 == null ? void 0 : v22.refreshTasks) == null ? void 0 : _b2.call(v22);
      sheet.timer = setTimeout(closeSheet, 9e3);
    }
    async function undoIt() {
      var _a3, _b2;
      if (!sheet.undo || sheet.busy) return;
      sheet.busy = true;
      const u = sheet.undo;
      sheet.undo = null;
      showSheet("busy", '<p class="v5-sheet-big">Quitando\u2026</p>', "");
      let ok = false;
      try {
        ok = await undo(scriptUrl(), u);
      } catch {
        ok = false;
      }
      sheet.busy = false;
      showSheet(ok ? "done" : "error", `<p class="v5-sheet-big">${ok ? "Quitado." : "No se ha podido quitar."}</p>`, btn("close", "Cerrar"));
      if (u.kind === "evento") (_a3 = ctx2.refreshAgenda) == null ? void 0 : _a3.call(ctx2);
      else (_b2 = v22 == null ? void 0 : v22.refreshTasks) == null ? void 0 : _b2.call(v22);
      sheet.timer = setTimeout(closeSheet, 2500);
    }
    function onSheetTap(e) {
      var _a3, _b2;
      const act = (_a3 = e.target.closest("[data-act]")) == null ? void 0 : _a3.dataset.act;
      if (act === "close") closeSheet();
      else if (act === "again") listen();
      else if (act === "type") typeIt();
      else if (act === "undo") undoIt();
      else if (act === "save") {
        const v = (_b2 = $2("v5Type")) == null ? void 0 : _b2.value.trim();
        if (v) keep2(v);
      }
    }
    const OPEN_FOR = 15e3;
    const zone = () => {
      const g = stage.g, top = (g.PAD + g.TOP + g.GAP) * g.k, h = (g.H - g.PAD) * g.k - top;
      return { left: g.PAD * g.k, top, width: (g.W - 2 * g.PAD) * g.k, height: innerHeight > innerWidth ? Math.min(h, 640) : h };
    };
    const room = () => {
      const z = zone(), u = TV || 1, el = $2("v5Detail"), body = $2("v5DetailBody"), cap5 = { week: 400, hours: 380 }[detail.kind];
      if (cap5) return { ...z, height: Math.min(z.height, cap5 * u) };
      if (detail.kind !== "event" && detail.kind !== "lists" && detail.kind !== "home") return z;
      const css = el.style.cssText, hid = el.hidden;
      el.hidden = false;
      el.style.cssText = `left:0;top:0;width:${z.width}px;height:auto;visibility:hidden;transition:none`;
      body.style.height = "auto";
      const h = el.offsetHeight;
      el.hidden = hid;
      el.style.cssText = `${css};transition:none`;
      body.style.height = "";
      void el.offsetWidth;
      el.style.cssText = css;
      return { ...z, height: Math.min(z.height, Math.max(h + 14 * u, 230 * u)) };
    };
    const box = (r2) => `left:${r2.left}px;top:${r2.top}px;width:${r2.width}px;height:${r2.height}px`;
    function openDetail(kind, from, extra = {}) {
      const el = $2("v5Detail");
      const wasOpen = !el.hidden && !detail.closing;
      clearTimeout(detail.closing);
      detail.closing = 0;
      Object.assign(detail, { kind, events: null, day: "today", edit: null }, extra);
      renderDetail();
      const z = room();
      if (!wasOpen && from) {
        const rr = root.getBoundingClientRect(), f = from.getBoundingClientRect();
        el.className = "v5-open opening";
        el.style.cssText = box({ left: f.left - rr.left, top: f.top - rr.top, width: f.width, height: f.height });
        el.hidden = false;
        void el.offsetWidth;
        el.classList.add("grow");
        el.style.cssText = box(z);
        setTimeout(() => el.classList.remove("opening"), 260);
      } else {
        el.className = "v5-open";
        el.style.cssText = box(z);
        el.hidden = false;
      }
      restartTimer();
    }
    function closeDetail() {
      const el = $2("v5Detail");
      if (el.hidden || detail.closing) return;
      clearTimeout(detail.timer);
      el.classList.add("closing");
      detail.closing = setTimeout(() => {
        el.hidden = true;
        el.className = "v5-open";
        detail.closing = 0;
        detail.kind = null;
        detail.edit = null;
      }, 180);
    }
    function restartTimer() {
      var _a3;
      clearTimeout(detail.timer);
      const bar = $2("v5DetailTimer");
      bar.classList.remove("run");
      if (holding() || ((_a3 = detail.edit) == null ? void 0 : _a3.mode) === "done") return;
      detail.timer = setTimeout(closeDetail, OPEN_FOR);
      void bar.offsetWidth;
      bar.classList.add("run");
    }
    const dhead = (icon2, title, sub2 = "", tools = "", tile2 = "") => `<header class="v5-dh"><span class="v5-tile ${tile2}">${icon2}</span><div class="v5-dh-text"><h2>${title}</h2>${sub2 ? `<p>${sub2}</p>` : ""}</div>${tools}</header>`;
    function renderDetail() {
      var _a3, _b2, _c;
      const t = now2();
      const body = $2("v5DetailBody");
      const html = (_c = (_b2 = (_a3 = {
        event: () => eventDetail(t),
        power: () => powerDetail(t),
        agenda: () => agendaDetail(t),
        lists: () => listsDetail(),
        sea: () => seaDetail(t),
        week: () => weekDetail(t),
        hours: () => hoursDetail(t),
        music: () => musicDetail(),
        home: () => homeDetail()
      })[detail.kind]) == null ? void 0 : _b2.call(_a3)) != null ? _c : "";
      body.innerHTML = html;
      body.className = `v5-open-body is-${detail.kind}`;
      if (TV) void body.offsetHeight;
    }
    function eventDetail(t) {
      var _a3, _b2;
      const list = (_a3 = detail.events) != null ? _a3 : [];
      const ed = detail.edit;
      if (ed && ed.mode !== "menu") return editView(list[ed.i], ed, t);
      const trip = (_b2 = v22 == null ? void 0 : v22.tripNow) == null ? void 0 : _b2.call(v22, t);
      const one = (e, big, i) => {
        var _a4, _b3;
        const c = tint(e.color, dark());
        const ic = eventIcon(e.title);
        const w = eventWhen(e, t);
        const go2 = trip && trip.ev.start.getTime() === ((_a4 = e.start) == null ? void 0 : _a4.getTime()) && trip.ev.title === e.title ? (_b3 = trip.text) != null ? _b3 : "" : "";
        const row = (icon2, text2) => text2 ? `<p class="v5-ev-row">${ti(icon2)}<span>${esc5(text2)}</span></p>` : "";
        const more = canEdit(e) ? `<button class="v5-ev-more" data-act="evmore" data-i="${i}" aria-label="Editar o eliminar">${ti("dots")}</button>
        ${(ed == null ? void 0 : ed.mode) === "menu" && ed.i === i ? `<div class="v5-ev-menu"><button data-act="evedit" data-i="${i}">${ti("pencil")}Editar</button><button class="danger" data-act="evdel" data-i="${i}">${ti("trash")}Eliminar</button></div>` : ""}` : "";
        return `<article class="v5-ev${big ? " big" : ""}${more ? " has-more" : ""}">${more}
        <span class="v5-ev-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${ic ? ti(ic) : `<b>${esc5(e.title.trim().charAt(0).toUpperCase())}</b>`}</span>
        <div class="v5-ev-text"><h3>${esc5(e.title)}</h3>
          <p class="v5-ev-when">${esc5(w.day)} \xB7 ${esc5(w.time)}</p>${w.rel ? `<p class="v5-ev-rel">${esc5(w.rel)}</p>` : ""}
          ${row("map-pin", e.place)}${row((trip == null ? void 0 : trip.mode) === "walk" ? "run" : "car", go2)}${row("calendar-event", e.calendar ? `Calendario ${e.calendar}` : "")}
          ${e.notes ? `<p class="v5-ev-row notes">${ti("notes")}<span>${esc5(e.notes)}</span></p>` : ""}
        </div></article>`;
      };
      if (!list.length) return dhead(ti("calendar-event"), "Pr\xF3ximo", "Nada en el calendario en las pr\xF3ximas 24 horas.");
      return list.length === 1 ? one(list[0], true, 0) : `<div class="v5-ev-many">${list.map((e, i) => one(e, false, i)).join("")}</div>`;
    }
    function editView(e, ed, t) {
      var _a3, _b2, _c;
      if (ed.mode === "done") return `<div class="v5-done">${ti("check")}<h2>${esc5(ed.msg)}</h2><p>${esc5((_a3 = ed.title) != null ? _a3 : "")}</p></div>`;
      if (!e) return dhead(ti("calendar-event"), "Evento", "Ya no est\xE1.");
      const c = tint(e.color, dark());
      const busy = ed.mode === "busy";
      const deleting = ed.mode === "delete" || busy && ed.back === "delete";
      const msg = `<p class="v5-form-msg${ed.error ? " bad" : ""}">${esc5((_b2 = ed.msg) != null ? _b2 : "")}</p>`;
      const btns = (okAct, okText, cls) => `<div class="v5-form-btns">
      <button class="ghost" data-act="evcancel"${busy ? " disabled" : ""}>Cancelar</button>
      <button class="${cls}" data-act="${okAct}"${busy ? " disabled" : ""}>${okText}</button></div>`;
      const dot4 = `<span class="v5-ev-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${eventIcon(e.title) ? ti(eventIcon(e.title)) : `<b>${esc5(e.title.trim().charAt(0).toUpperCase())}</b>`}</span>`;
      if (deleting) {
        const w = eventWhen(e, t);
        return `${dhead(ti("trash"), "\xBFEliminar este evento?", e.recurring ? "Se repite: solo se quita este d\xEDa." : "Se borra de tu Google Calendar.", "", "danger")}
        <div class="v5-ev big">${dot4}<div class="v5-ev-text"><h3>${esc5(e.title)}</h3><p class="v5-ev-when">${esc5(w.day)} \xB7 ${esc5(w.time)}</p></div></div>
        <div class="v5-form-foot">${msg}${btns("evconfirm", busy ? "Eliminando\u2026" : "Eliminar", "danger")}</div>`;
      }
      const v = (_c = ed.values) != null ? _c : { title: e.title, day: dateValue(e.start), from: timeValue(e.start), to: timeValue(e.end) };
      return `${dhead(ti("pencil"), "Editar evento", [e.calendar ? `Calendario ${esc5(e.calendar)}` : "", e.recurring ? "se repite: solo cambia este d\xEDa" : ""].filter(Boolean).join(" \xB7 "))}
      <form class="v5-form${e.allDay ? " allday" : ""}" autocomplete="off">
        <label><span>T\xEDtulo</span><input name="title" maxlength="120" value="${esc5(v.title)}"${busy ? " disabled" : ""}></label>
        <label><span>D\xEDa</span><input type="date" name="day" value="${esc5(v.day)}"${busy ? " disabled" : ""}></label>
        ${e.allDay ? "" : `<label><span>Empieza</span><input type="time" name="from" value="${esc5(v.from)}"${busy ? " disabled" : ""}></label>
        <label><span>Acaba</span><input type="time" name="to" value="${esc5(v.to)}"${busy ? " disabled" : ""}></label>`}
      </form><div class="v5-form-foot">${msg}${btns("evsave", busy ? "Guardando\u2026" : "Guardar", "primary")}</div>`;
    }
    function formValues() {
      const f = $2("v5DetailBody").querySelector(".v5-form");
      const val = (n) => {
        var _a3, _b2;
        return (_b2 = (_a3 = f == null ? void 0 : f.elements[n]) == null ? void 0 : _a3.value) != null ? _b2 : "";
      };
      return { title: val("title"), day: val("day"), from: val("from"), to: val("to") };
    }
    function setEdit(next) {
      detail.edit = next;
      renderDetail();
      placeDetail(true);
      restartTimer();
    }
    function placeDetail(anim) {
      const el = $2("v5Detail");
      const ed = detail.edit;
      const typing = ed && (ed.mode === "edit" || ed.mode === "busy" && ed.back === "edit");
      const z = typing ? zone() : room();
      if (anim) el.classList.add("grow");
      el.style.cssText = box(typing ? { left: z.left, top: z.left, width: z.width, height: 260 * (TV || 1) } : z);
      el.classList.toggle("hold", holding());
    }
    function sameEv(a, b) {
      return a === b || a.id && a.id === b.id && a.start.getTime() === b.start.getTime();
    }
    function afterChange(e, n) {
      var _a3, _b2, _c;
      const evs = (_a3 = state2.agenda.events) != null ? _a3 : [];
      if (n) {
        for (const x of [e, ...evs.filter((x2) => x2 !== e && sameEv(x2, e))]) Object.assign(x, { title: n.title, start: n.start, end: n.end, day: dateValue(n.start) });
      } else {
        state2.agenda.events = evs.filter((x) => !sameEv(x, e));
        detail.events = ((_b2 = detail.events) != null ? _b2 : []).filter((x) => !sameEv(x, e));
      }
      (_c = ctx2.refreshAgenda) == null ? void 0 : _c.call(ctx2);
      render();
    }
    function finish(msg, title) {
      setEdit({ mode: "done", msg, title });
      clearTimeout(detail.timer);
      detail.timer = setTimeout(closeDetail, 1800);
    }
    async function saveEdit() {
      var _a3, _b2;
      const e = (_b2 = detail.events) == null ? void 0 : _b2[(_a3 = detail.edit) == null ? void 0 : _a3.i];
      if (!e) return;
      const values = formValues();
      const n = fromForm(e, values);
      if (n.error) {
        setEdit({ ...detail.edit, values, msg: n.error, error: true });
        return;
      }
      if (!changed(e, n)) {
        setEdit(null);
        return;
      }
      const i = detail.edit.i;
      setEdit({ i, mode: "busy", back: "edit", values, msg: "Guardando en tu calendario\u2026" });
      let j = null;
      try {
        j = await editEvent(scriptUrl(), e, n);
      } catch (err) {
        console.warn("Vistazo edit", err);
      }
      if (j == null ? void 0 : j.ok) {
        afterChange(e, n);
        finish("Guardado", n.title);
      } else setEdit({ i, mode: "edit", values, msg: problem(j), error: true });
    }
    async function confirmDelete() {
      var _a3, _b2;
      const e = (_b2 = detail.events) == null ? void 0 : _b2[(_a3 = detail.edit) == null ? void 0 : _a3.i];
      if (!e) return;
      const i = detail.edit.i;
      setEdit({ i, mode: "busy", back: "delete", msg: "Eliminando de tu calendario\u2026" });
      let j = null;
      try {
        j = await deleteEvent(scriptUrl(), e);
      } catch (err) {
        console.warn("Vistazo delete", err);
      }
      if (j == null ? void 0 : j.ok) {
        afterChange(e, null);
        finish("Eliminado", e.title);
      } else setEdit({ i, mode: "delete", msg: problem(j), error: true });
    }
    function powerDetail(t) {
      const days2 = priceDays(on().prices ? priceSeries(state2.extras.prices) : [], t);
      const showTomorrow = detail.day === "tomorrow" && days2.tomorrow;
      const list = showTomorrow ? days2.tomorrow : days2.today;
      if (!list.length) return dhead(ti("bolt"), "Luz", "Sin precios ahora mismo.");
      const ref = showTomorrow ? new Date(list[0].time) : t;
      const hourStart = new Date(t);
      hourStart.setMinutes(0, 0, 0);
      const max = Math.max(...list.map((x) => x.value));
      const cheap = cheapestWindow(list, ref, 2);
      let dear = null;
      for (let i = 0; i + 1 < list.length; i++) {
        if (list[i].time < hourStart && !showTomorrow) continue;
        const avg2 = (list[i].value + list[i + 1].value) / 2;
        if (!dear || avg2 > dear.avg) dear = { start: list[i].time, end: new Date(list[i + 1].time.getTime() + 36e5), avg: avg2 };
      }
      const avg = list.reduce((a, x) => a + x.value, 0) / list.length;
      const cur = !showTomorrow ? list.find((x) => x.time.getTime() === hourStart.getTime()) : null;
      const cols = list.map((x) => {
        const lvl = priceLevel(x.value, list);
        const past = !showTomorrow && x.time < hourStart;
        return `<div class="v5-ph${past ? " past" : ""}${cur === x ? " cur" : ""}"><span class="v5-ph-v">${Math.round(x.value * 100)}</span>
        <span class="v5-ph-bar"><i class="lvl-${lvl}" style="height:${Math.max(6, Math.round(x.value / max * 100))}%"></i></span><span class="v5-ph-h">${x.time.getHours()}</span></div>`;
      }).join("");
      const tabs = days2.tomorrow ? `<div class="v5-tabs"><button type="button" data-day="today" class="${showTomorrow ? "" : "on"}">Hoy</button><button type="button" data-day="tomorrow" class="${showTomorrow ? "on" : ""}">Ma\xF1ana</button></div>` : "";
      const hh = (w) => `${w.start.getHours()}\u2013${w.end.getHours() || 24} h`;
      return `${dhead(ti("bolt"), `Luz ${showTomorrow ? "de ma\xF1ana" : "de hoy"}`, "C\xE9ntimos por kWh cada hora, tarifa regulada (PVPC)", tabs)}
      <div class="v5-power-big"><div class="v5-phs">${cols}</div>
        <aside class="v5-power-side">
          ${cur ? `<p><span>Ahora</span><b>${euro4(cur.value)} \u20AC</b><small>${priceLevel(cur.value, list)}</small></p>` : ""}
          ${cheap ? `<p class="good"><span>M\xE1s barata</span><b>${hh(cheap)}</b><small>${euro4(cheap.avg)} \u20AC de media</small></p>` : "<p><span>M\xE1s barata</span><small>Ya ha pasado</small></p>"}
          ${dear ? `<p class="bad"><span>M\xE1s cara</span><b>${hh(dear)}</b><small>${euro4(dear.avg)} \u20AC de media \xB7 el d\xEDa, ${euro4(avg)} \u20AC</small></p>` : ""}
        </aside></div>`;
    }
    function agendaDetail(t) {
      var _a3;
      const days2 = agendaDays((_a3 = state2.agenda.events) != null ? _a3 : [], t, 7);
      const tools = TV ? "" : `<button type="button" class="v5-btn small" data-act="gcal">${ti("external-link")}<span>Google Calendar</span></button>`;
      if (!days2.length) return dhead(ti("calendar-event"), "Agenda", "Nada en los pr\xF3ximos 7 d\xEDas.", tools);
      const groups = days2.map((g) => `<section class="v5-ag-day"><h4>${esc5(g.label)}</h4>${g.events.map((e) => `<p class="v5-ag-ev">
        <span class="v5-ag-time">${e.allDay ? "todo" : fmtTime(e.start)}</span><i class="v5-dot small" style="background:${tint(e.color, dark()).edge}"></i>
        <span class="v5-ag-title">${esc5(e.title)}${e.place ? `<small>${esc5(e.place)}</small>` : ""}</span></p>`).join("")}</section>`).join("");
      return `${dhead(ti("calendar-event"), "Agenda", "Los pr\xF3ximos 7 d\xEDas", tools)}<div class="v5-ag">${groups}</div>`;
    }
    function listsDetail() {
      var _a3;
      const data = (_a3 = v22 == null ? void 0 : v22.listData) == null ? void 0 : _a3.call(v22);
      const tools = TV ? "" : `<button type="button" class="v5-btn small primary" data-act="apuntar">${ti("microphone")}<span>Apuntar</span></button>`;
      if (!data) return dhead(ti("shopping-cart"), "Listas", "Las listas salen con el script de Google conectado.");
      const col = (key, name, items) => `<section class="v5-ls"><h4>${name}${items.length ? ` \xB7 ${items.length}` : ""}</h4>
      ${items.length ? `<ul data-list="${key}">${items.map((i) => `<li data-id="${esc5(i.id)}"><i></i><span>${esc5(i.title)}</span></li>`).join("")}</ul>` : '<p class="v5-empty">Nada apuntado.</p>'}</section>`;
      return `${dhead(ti("shopping-cart"), "Listas", "Toca una cosa para tacharla", tools)}<div class="v5-lists-big v5-lists">${col("compra", "Compra", data.compra)}${col("pared", "Pared", data.pared)}</div>`;
    }
    function homeDetail() {
      var _a3;
      const d2 = house();
      if (!d2) return dhead(houseIcon, "Casa", "Sale con Home Assistant conectado.");
      const rooms = /* @__PURE__ */ new Map();
      for (const l of d2.list) {
        const r2 = (_a3 = l.room) != null ? _a3 : "Otras";
        if (!rooms.has(r2)) rooms.set(r2, []);
        rooms.get(r2).push(l);
      }
      const lit = d2.list.filter((l) => l.on).length;
      return `${dhead(houseIcon, "Casa", d2.off ? "Home Assistant no responde" : lit ? `${lit} ${lit > 1 ? "cosas encendidas" : "cosa encendida"}` : "Todo apagado")}
      <div class="v5-home${d2.off ? " off" : ""}">${[...rooms].map(([r2, list]) => `<section><h4>${esc5(r2)}</h4><div>${list.map((l) => switchKey(l, "v5-key")).join("")}</div></section>`).join("")}</div>`;
    }
    function seaDetail(t) {
      const warns = parseWarnings(state2.warnings.json, t);
      const s = on().boat ? boatSummary(state2.extras.boat, t, warns, state2.forecast, { today: t.getHours() < 12 }) : null;
      if (!s) return dhead(ti("sailboat"), "Mar", "Sin previsi\xF3n del mar ahora mismo.");
      const day2 = new Date(t);
      if (s.which !== "Hoy") day2.setDate(day2.getDate() + 1);
      const hours = seaHours(state2.extras.boat, day2);
      const skyAt = (time) => {
        var _a3, _b2;
        return (_b2 = (_a3 = state2.forecast) == null ? void 0 : _a3.hourly) == null ? void 0 : _b2.find((x) => x.time.getTime() === time.getTime());
      };
      const cols = hours.map((h) => {
        var _a3, _b2, _c;
        const lvl = boatLevel({ gust: h.gust, wave: (_a3 = h.wave) != null ? _a3 : 0 });
        const w = skyAt(h.time);
        const kind = w ? weatherKind(w.code, w.isDay !== false) : null;
        const wet = !!w && (((_b2 = w.prob) != null ? _b2 : 0) >= 50 || ((_c = w.precip) != null ? _c : 0) >= 0.3);
        return `<div class="v5-sh lvl-${lvl}"><span class="v5-sh-h">${h.time.getHours()}</span>
        <span class="v5-sh-sky v5-wx ${wet ? "wet" : kindTone(kind)}">${kind ? icon(kind) : ""}</span>
        <span class="v5-sh-arrow" style="transform:rotate(${(h.dir + 180) % 360}deg)">${ti("arrow-narrow-up")}</span>
        <b>${h.wind}</b><span class="v5-sh-g">${h.gust}</span><span class="v5-sh-w">${h.wave != null ? `${comma4(Math.round(h.wave * 10) / 10)} m` : ""}</span><i class="lvl-${lvl}"></i></div>`;
      }).join("");
      const facts = [s.best, s.sstDay != null ? `Agua a ${Math.round(s.sstDay)}\xB0` : null].filter(Boolean);
      return `${dhead(ti("sailboat"), `Mar \xB7 ${esc5(dayName(day2, t).toLowerCase())} \xB7 ${esc5(marina2().short)}`, `<b class="lvl-${s.level}">${esc5(s.words)}</b>`, "", `lvl-${s.level}`)}
      <div class="v5-sea-big">
        <div class="v5-sea-hours"><p class="v5-sea-legend"><span>hora</span><span>tiempo</span><span>viento</span><span>nudos</span><span>rachas</span><span>olas</span></p><div class="v5-shs">${cols}</div></div>
        <aside class="v5-sea-side">${boatArt(s.level, s.sky, /* @__PURE__ */ new Date(), { lights: !!xmas(t) })}
          ${facts.map((f) => `<p>${esc5(f)}</p>`).join("")}
          ${s.coastal ? `<p class="v5-warn">${esc5(warningText(s.coastal, t))}</p>` : ""}
          <p class="v5-lights">${s.days.map((d2) => `<span><i class="lvl-${d2.level}"></i>${d2.label}</span>`).join("")}</p>
        </aside></div>`;
    }
    function weekDetail(t) {
      var _a3, _b2;
      const days2 = ((_b2 = (_a3 = state2.forecast) == null ? void 0 : _a3.daily) != null ? _b2 : []).filter((d2) => {
        const a = new Date(t);
        a.setHours(0, 0, 0, 0);
        return d2.date >= a;
      }).slice(0, 7);
      if (!days2.length) return dhead(icon("partly"), "Pr\xF3ximos d\xEDas", "Sin previsi\xF3n ahora mismo.");
      const cols = days2.map((d2) => {
        var _a4, _b3;
        const kind = weatherKind(d2.code, true);
        const wet = ((_a4 = d2.prob) != null ? _a4 : 0) >= 50;
        const name = sameDay8(d2.date, t) ? "Hoy" : WEEKDAY3[d2.date.getDay()];
        return `<div class="v5-wd${wet ? " wet" : ""}"><span class="v5-wd-name">${name} <small>${d2.date.getDate()}</small></span>
        <span class="v5-wx ${wet ? "wet" : kindTone(kind)}">${icon(kind)}</span><p class="v5-wd-t"><b>${d2.max}\xB0</b> <span class="v5-min">${d2.min}\xB0</span></p>
        <p>${ti("droplet")}<span>${(_b3 = d2.prob) != null ? _b3 : 0}%</span></p><p>${ti("wind")}<span>${d2.windMax != null ? `${d2.windMax} km/h` : "\u2013"}</span></p>
        <p>${ti("sun")}<span>UV ${d2.uvMax != null ? Math.round(d2.uvMax) : "\u2013"}</span></p>
        <p class="is-sun">${ti("sunrise")}<span>${d2.sunrise ? fmtTime(d2.sunrise) : "\u2013"}</span></p><p class="is-sun">${ti("sunset-2")}<span>${d2.sunset ? fmtTime(d2.sunset) : "\u2013"}</span></p></div>`;
      }).join("");
      return `${dhead(icon("partly"), "Pr\xF3ximos d\xEDas", "Lluvia, viento, UV, amanecer y atardecer", weatherTabs("week"))}<div class="v5-wds">${cols}</div>`;
    }
    const weatherTabs = (on2) => `<div class="v5-tabs"><button type="button" data-wview="hours" class="${on2 === "hours" ? "on" : ""}">Por horas</button><button type="button" data-wview="week" class="${on2 === "week" ? "on" : ""}">7 d\xEDas</button></div>`;
    function hoursDetail(t) {
      var _a3, _b2;
      const from = new Date(t);
      from.setMinutes(0, 0, 0);
      const hours = ((_b2 = (_a3 = state2.forecast) == null ? void 0 : _a3.hourly) != null ? _b2 : []).filter((h) => h.time >= from).filter((_, i) => i % 2 === 0).slice(0, 12);
      if (!hours.length) return dhead(icon("partly"), "Tiempo", "Sin previsi\xF3n ahora mismo.");
      const cols = hours.map((h, i) => {
        var _a4, _b3, _c, _d;
        const kind = weatherKind(h.code, h.isDay !== false);
        const wet = ((_a4 = h.prob) != null ? _a4 : 0) >= 50 || ((_b3 = h.precip) != null ? _b3 : 0) >= 0.3;
        const newDay = i > 0 && h.time.getHours() < 2 && !sameDay8(h.time, hours[i - 1].time);
        const label = i === 0 ? "Ahora" : String(h.time.getHours()).padStart(2, "0");
        return `<div class="v5-wd${wet ? " wet" : ""}"><span class="v5-wd-name">${label}${newDay ? ` <small>${WEEKDAY3[h.time.getDay()]}</small>` : ""}</span>
        <span class="v5-wx ${wet ? "wet" : kindTone(kind)}">${icon(kind)}</span><p class="v5-wd-t"><b>${h.temp}\xB0</b></p>
        <p>${ti("droplet")}<span>${(_c = h.prob) != null ? _c : 0}%</span></p>
        <p>${ti("umbrella")}<span>${((_d = h.precip) != null ? _d : 0) >= 0.1 ? `${comma4(Math.round(h.precip * 10) / 10)} mm` : "\u2013"}</span></p>
        <p>${ti("sun")}<span>${h.uv != null && h.isDay !== false ? `UV ${Math.round(h.uv)}` : "\u2013"}</span></p></div>`;
      }).join("");
      return `${dhead(icon("partly"), "Tiempo por horas", "Las pr\xF3ximas 24 horas", weatherTabs("hours"))}<div class="v5-wds" style="grid-template-columns:repeat(${hours.length}, minmax(0, 1fr))">${cols}</div>`;
    }
    let musicExtra = null, musicAt = 0;
    async function loadMusicExtra(force = false) {
      if (!(v22 == null ? void 0 : v22.musicDetails) || !force && Date.now() - musicAt < 2e4) return;
      musicAt = Date.now();
      try {
        musicExtra = await v22.musicDetails();
      } catch (e) {
        console.warn("Vistazo music", e);
      }
      if (detail.kind === "music" && !$2("v5Detail").hidden) renderDetail();
    }
    const mmss = (ms) => {
      const s = Math.max(0, Math.round(ms / 1e3));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
    const FROM = { playlist: "De la lista", album: "Del disco", artist: "De", show: "Del p\xF3dcast" };
    function musicDetail() {
      var _a3, _b2, _c;
      const song = (_a3 = v22 == null ? void 0 : v22.songNow) == null ? void 0 : _a3.call(v22);
      if (!song) return dhead(ti("music"), "M\xFAsica", "No suena nada ahora mismo.");
      const x = musicExtra;
      const p = v22.progressAt(song, Date.now());
      const art = (x == null ? void 0 : x.artBig) || song.art;
      const from = (x == null ? void 0 : x.from) ? `${(_b2 = FROM[x.from.type]) != null ? _b2 : "De"}${x.from.name ? ` ${esc5(x.from.name)}` : ""}` : "";
      const album = [x == null ? void 0 : x.album, x == null ? void 0 : x.year].filter(Boolean).map(esc5).join(" \xB7 ");
      const next = ((_c = x == null ? void 0 : x.next) != null ? _c : []).slice(0, 5);
      return `<div class="v5-mu${next.length ? "" : " alone"}">
      <i class="v5-mu-art"${art ? ` style="background-image:url('${esc5(art)}')"` : ""}></i>
      <div class="v5-mu-main">
        ${from ? `<p class="v5-mu-from">${ti("playlist")}<span>${from}</span></p>` : ""}
        <h2>${esc5(song.title)}</h2>
        ${song.artist ? `<p class="v5-mu-artist">${esc5(song.artist)}</p>` : ""}
        ${album ? `<p class="v5-mu-album">${album}</p>` : ""}
        <div class="v5-mu-bar"><i style="width:${(p * 100).toFixed(1)}%"></i></div>
        <p class="v5-mu-times"><span class="v5-mu-pos">${mmss(p * song.duration)}</span><span>${mmss(song.duration)}</span></p>
        <div class="v5-mu-btns">
          <button type="button" data-mact="prev" aria-label="Anterior">${BTN3.prev}</button>
          <button type="button" data-mact="toggle" class="main" aria-label="${song.playing ? "Pausar" : "Reproducir"}">${song.playing ? BTN3.pause : BTN3.play}</button>
          <button type="button" data-mact="next" aria-label="Siguiente">${BTN3.next}</button>
        </div>
        ${(x == null ? void 0 : x.device) ? `<p class="v5-mu-dev">${ti("device-speaker")}<span>En ${esc5(x.device)}</span></p>` : ""}
      </div>
      ${next.length ? `<aside class="v5-mu-next"><p class="v5-label">A continuaci\xF3n</p><ol>${next.map((n) => `<li><i${n.art ? ` style="background-image:url('${esc5(n.art)}')"` : ""}></i><span><b>${esc5(n.title)}</b><small>${esc5(n.artist)}</small></span></li>`).join("")}</ol></aside>` : ""}
    </div>`;
    }
    setInterval(() => {
      var _a3;
      if (detail.kind !== "music" || $2("v5Detail").hidden) return;
      const song = (_a3 = v22 == null ? void 0 : v22.songNow) == null ? void 0 : _a3.call(v22);
      const bar = root.querySelector(".v5-mu-bar i"), pos = root.querySelector(".v5-mu-pos");
      if (!song || !bar) return;
      const p = v22.progressAt(song, Date.now());
      bar.style.width = `${(p * 100).toFixed(1)}%`;
      pos.textContent = mmss(p * song.duration);
    }, 1e3);
    function onDetailTap(e) {
      var _a3, _b2, _c, _d;
      restartTimer();
      const el = e.target.closest("[data-act]");
      const act = el == null ? void 0 : el.dataset.act;
      if (act === "dclose") {
        closeDetail();
        return;
      }
      const light = e.target.closest("[data-light]");
      if (light) {
        lights2.tap(light.dataset.light);
        return;
      }
      if (act === "evmore") {
        const i = +el.dataset.i;
        setEdit(((_a3 = detail.edit) == null ? void 0 : _a3.mode) === "menu" && detail.edit.i === i ? null : { i, mode: "menu" });
        return;
      }
      if (act === "evedit") {
        setEdit({ i: +el.dataset.i, mode: "edit" });
        return;
      }
      if (act === "evdel") {
        setEdit({ i: +el.dataset.i, mode: "delete" });
        return;
      }
      if (act === "evcancel") {
        if (((_b2 = detail.edit) == null ? void 0 : _b2.mode) !== "busy") setEdit(null);
        return;
      }
      if (act === "evsave") {
        e.preventDefault();
        saveEdit();
        return;
      }
      if (act === "evconfirm") {
        confirmDelete();
        return;
      }
      if (((_c = detail.edit) == null ? void 0 : _c.mode) === "menu" && !e.target.closest(".v5-ev-menu")) {
        setEdit(null);
        return;
      }
      if (act === "gcal") {
        (_d = window.wallOpen) == null ? void 0 : _d.call(window, "googlecalendar://");
        return;
      }
      if (act === "apuntar") {
        listen();
        return;
      }
      const tab = e.target.closest("[data-day]");
      if (tab) {
        detail.day = tab.dataset.day;
        renderDetail();
        return;
      }
      const wv = e.target.closest("[data-wview]");
      if (wv) {
        detail.kind = wv.dataset.wview;
        renderDetail();
        return;
      }
      const mb = e.target.closest("[data-mact]");
      if (mb) {
        v22 == null ? void 0 : v22.musicAction(mb.dataset.mact);
        setTimeout(() => {
          renderDetail();
          loadMusicExtra(true);
        }, 900);
        return;
      }
      if (e.target.closest("li[data-id]")) onListTap(e);
    }
    const openPanel = (room2) => {
      var _a3;
      return (_a3 = window.wallOpen) == null ? void 0 : _a3.call(window, new URL(panelUrl(room2), location.href).href);
    };
    function tapTarget(e) {
      var _a3, _b2;
      const el = e.target.closest("#v5Stage [data-open]");
      if (!el) return null;
      const kind = el.dataset.open, from = (_a3 = el.closest(".w-card")) != null ? _a3 : el;
      if (kind === "event") {
        const list = String((_b2 = el.dataset.ref) != null ? _b2 : "").split(",").map((i) => events[+i]).filter(Boolean);
        return list.length ? ["event", from, { events: list }] : null;
      }
      if (kind === "panel") {
        openPanel(el.dataset.room);
        return null;
      }
      if (kind === "agenda" && !scriptUrl()) return null;
      if (kind === "music") loadMusicExtra(true);
      return [kind, from];
    }
    function draw() {
      var _a3, _b2;
      queued = 0;
      const t = now2();
      const { lat, lon } = place();
      root.classList.toggle("night", sunAltitude(t, lat, lon) < -3);
      root.classList.toggle("resting", !!((_a3 = ctx2.isDark) == null ? void 0 : _a3.call(ctx2)));
      try {
        christmas(t);
      } catch (e) {
        console.warn("Vistazo xmas", e);
      }
      try {
        renderBoard(t);
      } catch (e) {
        console.error("Vistazo", e);
      }
      if (detail.kind && !$2("v5Detail").hidden) {
        if ((_b2 = ctx2.isDark) == null ? void 0 : _b2.call(ctx2)) closeDetail();
        else {
          try {
            if (!holding()) renderDetail();
            placeDetail();
          } catch (e) {
            console.warn("Vistazo detail", e);
          }
        }
      }
    }
    function render() {
      if (queued) return;
      queued = requestAnimationFrame(draw);
    }
    root.addEventListener("click", (e) => {
      var _a3;
      if (e.target.closest("#v5Sheet")) {
        onSheetTap(e);
        return;
      }
      if (e.target.closest("#v5Veil")) {
        if (!sheet.busy) closeSheet();
        return;
      }
      if (e.target.closest("#v5Detail")) {
        onDetailTap(e);
        return;
      }
      if (holding()) return;
      if (e.target.closest("#v5Mic")) {
        closeDetail();
        listen();
        return;
      }
      if (e.target.closest("#v5Gear")) {
        closeDetail();
        (_a3 = ctx2.openSettings) == null ? void 0 : _a3.call(ctx2);
        return;
      }
      if (e.target.closest("#v5Panel")) {
        closeDetail();
        openPanel();
        return;
      }
      if (e.target.closest(".v5-xmas")) {
        const s = xmas(now2());
        if (s) fly(s.kind);
        return;
      }
      const light = e.target.closest("[data-light]");
      if (light) {
        lights2.tap(light.dataset.light);
        return;
      }
      const btn2 = e.target.closest("[data-music]");
      if (btn2) {
        v22 == null ? void 0 : v22.musicAction(btn2.dataset.music);
        return;
      }
      if (e.target.closest("#v5Stage li[data-id]")) {
        onListTap(e);
        return;
      }
      const open = tapTarget(e);
      if (open) {
        openDetail(...open);
        return;
      }
      if (!$2("v5Detail").hidden) closeDetail();
    });
    root.querySelector(".v5-open-x").innerHTML = ti("x");
    $2("v5Detail").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.closest(".v5-form")) {
        e.preventDefault();
        e.target.blur();
        saveEdit();
      }
    });
    $2("v5Detail").addEventListener("submit", (e) => e.preventDefault());
    addEventListener("resize", () => {
      render();
      if (!$2("v5Detail").hidden) placeDetail();
    });
    setInterval(() => {
      if (shown.clock !== fmtTime(now2())) render();
    }, 1e3);
    setInterval(lights2.tick, 5e3);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) lights2.tick();
    });
    (_a2 = document.fonts) == null ? void 0 : _a2.ready.then(() => {
      stage.forget();
      shown.sig = "";
      render();
    });
    setTimeout(render, 4200);
    lights2.refresh();
    render();
    const remote = ({ exit }) => createRemote({
      root,
      exit,
      board: $2("v5Stage"),
      scope: () => {
        var _a3;
        return !$2("v5Sheet").hidden ? $2("v5Sheet") : !$2("v5Detail").hidden && !detail.closing ? (_a3 = $2("v5Detail").querySelector(".v5-ev-menu")) != null ? _a3 : $2("v5Detail") : $2("v5Stage");
      },
      touched: () => {
        if (!$2("v5Detail").hidden && !detail.closing) restartTimer();
      },
      back: () => {
        var _a3, _b2;
        if (!$2("v5Sheet").hidden) {
          if (!sheet.busy) closeSheet();
          return true;
        }
        if ($2("v5Detail").hidden || detail.closing) return false;
        if (((_a3 = detail.edit) == null ? void 0 : _a3.mode) === "busy") return true;
        if (["menu", "edit", "delete"].includes((_b2 = detail.edit) == null ? void 0 : _b2.mode)) setEdit(null);
        else closeDetail();
        return true;
      }
    });
    return { render, draw, remote };
  }

  // js/agenda.js
  var pad7 = (n) => String(n).padStart(2, "0");
  var ymd6 = (d2) => `${d2.getFullYear()}-${pad7(d2.getMonth() + 1)}-${pad7(d2.getDate())}`;
  var dayFmt3 = new Intl.DateTimeFormat("es-ES", { weekday: "long" });
  var cap4 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var EVENT_COLORS = {
    1: "#7986CB",
    // Lavanda
    2: "#33B679",
    // Salvia
    3: "#8E24AA",
    // Uva
    4: "#E67C73",
    // Flamenco
    5: "#F6BF26",
    // Plátano
    6: "#F4511E",
    // Mandarina
    7: "#039BE5",
    // Pavo real
    8: "#616161",
    // Grafito
    9: "#3F51B5",
    // Arándano
    10: "#0B8043",
    // Albahaca
    11: "#D50000"
    // Tomate
  };
  function eventColor(e) {
    var _a2;
    const c = String((_a2 = e == null ? void 0 : e.colorEvento) != null ? _a2 : "").trim();
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const own = EVENT_COLORS[c];
    if (own) return own;
    return typeof (e == null ? void 0 : e.color) === "string" ? e.color : null;
  }
  function parseAgenda(json) {
    const list = Array.isArray(json == null ? void 0 : json.eventos) ? json.eventos : [];
    return list.map((e) => {
      var _a2, _b2, _c, _d, _e, _f;
      const start2 = new Date(e.inicio), end = new Date(e.fin);
      if (Number.isNaN(start2.getTime())) return null;
      return {
        title: String((_a2 = e.titulo) != null ? _a2 : "").trim() || "(sin t\xEDtulo)",
        start: start2,
        end: Number.isNaN(end.getTime()) ? start2 : end,
        allDay: !!e.todoElDia,
        day: e.todoElDia ? (_b2 = e.dia) != null ? _b2 : ymd6(start2) : ymd6(start2),
        color: eventColor(e),
        sendsOwnColor: "colorEvento" in e,
        // an older script does not send event colours
        place: String((_c = e.lugar) != null ? _c : "").trim(),
        calendar: String((_d = e.calendario) != null ? _d : "").trim(),
        // newer script only
        notes: String((_e = e.notas) != null ? _e : "").trim(),
        id: String((_f = e.id) != null ? _f : ""),
        // newer script: lets the wall change or delete it
        recurring: !!e.repite,
        editable: e.editable !== false
      };
    }).filter(Boolean).sort((a, b) => a.day === b.day ? b.allDay - a.allDay || a.start - b.start : a.day.localeCompare(b.day));
  }
  function labelFor(day2, now2) {
    const today = ymd6(now2);
    const t = new Date(now2);
    t.setDate(t.getDate() + 1);
    if (day2 === today) return "Hoy";
    if (day2 === ymd6(t)) return "Ma\xF1ana";
    const [y, m, d2] = day2.split("-").map(Number);
    return cap4(dayFmt3.format(new Date(y, m - 1, d2)));
  }
  function agendaView(events, now2, max = 4) {
    const today = ymd6(now2);
    const upcoming = events.filter((e) => e.allDay ? e.day >= today : e.end > now2);
    const groups = [];
    let shown = 0;
    for (const e of upcoming) {
      if (shown >= max) break;
      let g = groups[groups.length - 1];
      if (!g || g.day !== e.day) {
        g = { day: e.day, label: labelFor(e.day, now2), items: [] };
        groups.push(g);
      }
      const ongoing = !e.allDay && e.start <= now2 && e.end > now2;
      g.items.push({ time: e.allDay ? "Todo el d\xEDa" : ongoing ? "Ahora" : fmtTime(e.start), title: e.title, color: e.color, now: ongoing });
      shown++;
    }
    return { groups, more: upcoming.length - shown };
  }
  var longFmt = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });
  function whenText2(e, now2) {
    const t = new Date(now2);
    t.setDate(t.getDate() + 1);
    const word = e.day === ymd6(now2) ? "hoy" : e.day === ymd6(t) ? "ma\xF1ana" : `el ${longFmt.format(e.allDay ? /* @__PURE__ */ new Date(`${e.day}T12:00`) : e.start).replace(",", "")}`;
    return e.allDay ? `${word}, todo el d\xEDa` : `${word} a las ${fmtTime(e.start)}`;
  }
  function nightLine(forecast, events, now2) {
    var _a2, _b2, _c, _d, _e;
    const target = new Date(now2);
    if (now2.getHours() >= 12) target.setDate(target.getDate() + 1);
    const day2 = ymd6(target);
    const label = day2 === ymd6(now2) ? "Hoy" : "Ma\xF1ana";
    const w = (_a2 = forecast == null ? void 0 : forecast.daily) == null ? void 0 : _a2.find((d2) => ymd6(d2.date) === day2);
    const today = ymd6(now2);
    const next = (_c = (_b2 = events.find((e) => !e.allDay && e.start > now2)) != null ? _b2 : events.find((e) => e.allDay && e.day >= today)) != null ? _c : null;
    return {
      label,
      code: (_d = w == null ? void 0 : w.code) != null ? _d : null,
      max: (_e = w == null ? void 0 : w.max) != null ? _e : null,
      event: next ? { when: whenText2(next, now2), title: next.title } : null
    };
  }
  var KEY7 = "ipad-wall:agenda";
  function loadCachedAgenda(url) {
    try {
      const c = JSON.parse(localStorage.getItem(KEY7));
      return c && c.url === url ? { events: parseAgenda(c.json), at: new Date(c.at) } : null;
    } catch {
      return null;
    }
  }
  async function fetchAgenda(url) {
    const res = await fetch(url, { cache: "no-store", redirect: "follow" });
    if (!res.ok) throw new Error(`Calendario ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json == null ? void 0 : json.eventos)) throw new Error("Respuesta sin eventos");
    try {
      localStorage.setItem(KEY7, JSON.stringify({ url, at: Date.now(), json }));
    } catch {
    }
    return parseAgenda(json);
  }
  var isScriptUrl = (u) => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec(\?.*)?$/.test(String(u).trim());

  // js/tvapp.js
  function fromApp(e, parent) {
    return !!e && e.source === parent && !/^https?:/.test(String(e.origin)) && !!e.data && typeof e.data === "object" && typeof e.data.wall === "string";
  }
  var addressFor = (mine, brought) => !mine && isScriptUrl(brought) ? "save" : "keep";
  function connectTvApp({ settings, save: save2, again, remote }) {
    if (window.parent === window) return;
    const app = window.parent, say = (wall, more) => app.postMessage({ wall, ...more }, "*");
    let keys2 = null;
    addEventListener("message", (e) => {
      if (!fromApp(e, app)) return;
      const { wall, calendarUrl, code } = e.data;
      if (wall === "key") {
        keys2 == null ? void 0 : keys2.key(code);
        return;
      }
      if (wall !== "app" || keys2) return;
      document.documentElement.classList.add("tv-app");
      if (addressFor(settings.calendarUrl, calendarUrl) === "save") {
        settings.calendarUrl = calendarUrl.trim();
        if (save2()) {
          location.reload();
          return;
        }
        again();
      }
      keys2 = remote({ exit: () => say("exit") });
      setInterval(() => say("alive"), 2e4);
      const ready = () => {
        if (window.wallReady) say("ready");
        else setTimeout(ready, 100);
      };
      ready();
    });
    say("hello");
  }

  // js/station.js
  var STATION = { code: "ESPVA4600000046021B", name: "Valencia - Caravaca", lat: 39.4667, lon: -0.35 };
  var STATION_EVERY = 5 * 6e4;
  var STATION_MAX_AGE = 30 * 6e4;
  var NEAR_KM = 15;
  var KEY8 = "ipad-wall:estacion";
  function nearStation(place, st = STATION) {
    if (!place || place.lat == null || place.lon == null) return false;
    const rad = Math.PI / 180;
    const dLat = (place.lat - st.lat) * rad, dLon = (place.lon - st.lon) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(st.lat * rad) * Math.cos(place.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a)) <= NEAR_KM;
  }
  function parseStation(json) {
    if (!json || json.temperatura == null || json.temperatura === "" || !json.medido) return null;
    const temp = Number(json.temperatura);
    const at = new Date(json.medido);
    if (!Number.isFinite(temp) || temp < -30 || temp > 55 || Number.isNaN(at.getTime())) return null;
    return { temp, at, name: json.nombre || "" };
  }
  function freshStation(s, now2) {
    if (!(s == null ? void 0 : s.at)) return null;
    const age = now2.getTime() - new Date(s.at).getTime();
    return age <= STATION_MAX_AGE && age >= -5 * 6e4 ? s : null;
  }
  function withStation(current, s, now2) {
    var _a2;
    if (!current) return current;
    const model = (_a2 = current.model) != null ? _a2 : { temp: current.temp, feels: current.feels };
    const f = model.temp == null ? null : freshStation(s, now2);
    const temp = f ? Math.round(f.temp) : model.temp;
    const feels = model.feels == null ? model.feels : model.feels + (temp - model.temp);
    return Object.assign(current, { model, temp, feels, measured: !!f });
  }
  async function fetchStation(scriptUrl, code = STATION.code) {
    const res = await fetch(`${scriptUrl}${scriptUrl.includes("?") ? "&" : "?"}estacion=${encodeURIComponent(code)}`, { cache: "no-store", redirect: "follow" });
    if (!res.ok) throw new Error(`Estaci\xF3n ${res.status}`);
    const s = parseStation(await res.json());
    if (s) try {
      localStorage.setItem(KEY8, JSON.stringify(s));
    } catch {
    }
    return s;
  }
  function loadCachedStation() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY8) || "null");
      return s ? { ...s, at: new Date(s.at) } : null;
    } catch {
      return null;
    }
  }

  // js/app.js
  var $ = (id) => document.getElementById(id);
  var WEATHER_EVERY = 15 * 6e4;
  var EXTRAS_EVERY = 30 * 6e4;
  var AGENDA_EVERY = 3 * 6e4;
  var AGENDA_EVERY_DARK = 10 * 6e4;
  var AGENDA_ON_TOUCH = 3e4;
  var RADAR_EVERY = 5 * 6e4;
  var CARD_EVERY = 12e3;
  var WAKE_FOR = 6e4;
  var ASKED_LAYOUT = new URLSearchParams(location.search).get("layout");
  var TRYING = (() => {
    try {
      return localStorage.getItem("ipad-wall:prueba");
    } catch {
      return null;
    }
  })();
  var LAYOUT = ASKED_LAYOUT != null ? ASKED_LAYOUT : TRYING === "v4" || TRYING === "v5" ? TRYING : null;
  var LAYOUT_V2 = LAYOUT !== "v1";
  var LAYOUT_V3 = LAYOUT !== "v1" && LAYOUT !== "v2";
  var LAYOUT_V4 = LAYOUT === "v4";
  var LAYOUT_V5 = LAYOUT === "v5";
  if (LAYOUT_V2) document.body.classList.add("v2");
  if (LAYOUT_V3) document.body.classList.add("is-v3");
  if (LAYOUT_V5) document.body.classList.add("is-v5");
  var LAYOUT_QS = ["v1", "v2", "v4", "v5"].includes(ASKED_LAYOUT) ? `&layout=${ASKED_LAYOUT}` : "";
  var hooks = { nightMusic: () => "" };
  var v3 = null;
  addEventListener("scroll", () => {
    if (scrollX || scrollY) scrollTo(0, 0);
  }, { passive: true });
  var state = {
    settings: loadSettings(),
    forecast: null,
    fetchedAt: null,
    triedFetch: false,
    lastMinute: -1,
    wakeUntil: 0,
    photoOrder: [],
    photoPos: 0,
    photoTimer: null,
    photoUrl: null,
    front: "A",
    wakeLock: null,
    extras: { air: null, boat: null, prices: null },
    radar: { frames: loadFrames(), summary: null, error: null, at: 0, stop: null, force: false },
    agenda: { events: [], at: null, error: false },
    warnings: { json: null, error: null },
    station: loadCachedStation(),
    // the thermometer near home (Meteoclimatic), for the big temperature
    hoy: loadCachedHoy(),
    // today's workout and tasks (js/hoy.js)
    cards: [],
    cardIndex: 0,
    cardTimer: null,
    photosReady: false,
    nightView: (() => {
      try {
        return localStorage.getItem("ipad-wall:nightView") === "clock" ? "clock" : "globe";
      } catch {
        return "globe";
      }
    })()
  };
  var now = () => /* @__PURE__ */ new Date();
  var sameDay9 = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var marina = () => {
    var _a2;
    return (_a2 = MARINAS.find((m) => m.id === state.settings.marina)) != null ? _a2 : MARINAS[0];
  };
  var ambient = createAmbient($("ambient"));
  var globe = createGlobe($("globe"), { dayUrl: "img/earth-day.jpg", nightUrl: "img/earth-night.jpg", style: state.settings.night.globe });
  var applyGlobeLook = () => document.body.classList.toggle("globe-satellite", state.settings.night.globe === "satellite");
  applyGlobeLook();
  globe.setPlace(state.settings.place);
  function applyAmbient() {
    var _a2, _b2;
    const mode = state.settings.ambient;
    const c = (_a2 = state.forecast) == null ? void 0 : _a2.current;
    let scene = presetScene(mode === "auto" ? "off" : mode, now());
    if (mode === "auto" && c) {
      const t = Date.now();
      const nextHour = Math.max(0, ...state.forecast.minutely.filter((m) => m.time.getTime() >= t - 15 * 6e4 && m.time.getTime() <= t + 60 * 6e4).map((m) => m.precip));
      const t0 = now();
      const today = state.forecast.daily.find((d2) => sameDay9(d2.date, t0));
      scene = sceneFor(c.code, c.isDay, (_b2 = c.precip) != null ? _b2 : 0, nextHour, twilightFor(today, t0));
    }
    ambient.setScene(scene);
    document.body.classList.toggle("twilight", scene.name === "atardecer" || scene.name === "amanecer");
  }
  window.wallDebug = {
    station: () => {
      var _a2, _b2, _c, _d, _e;
      return { station: state.station, measured: !!((_b2 = (_a2 = state.forecast) == null ? void 0 : _a2.current) == null ? void 0 : _b2.measured), model: (_e = (_d = (_c = state.forecast) == null ? void 0 : _c.current) == null ? void 0 : _d.model) != null ? _e : null };
    },
    strike: () => ambient.strike(),
    lastBolt: () => ambient.lastBolt(),
    cards: () => state.cards.map((c) => c.id),
    showCard: (id) => {
      const i = state.cards.findIndex((c) => c.id === id);
      if (i >= 0) showCard(i, false);
      return i >= 0;
    },
    current: () => {
      var _a2;
      return (_a2 = state.cards[state.cardIndex]) == null ? void 0 : _a2.id;
    },
    sunPath: () => state.sunPath,
    radar: () => ({ frames: state.radar.frames.length, summary: state.radar.summary, error: state.radar.error, at: state.radar.at }),
    showRadar: () => {
      state.radar.force = true;
      buildCards();
      showCard(state.cards.findIndex((c) => c.id === "radar"), false);
    },
    nightView: () => globe.ok ? state.nightView : "clock",
    tasks: () => v2 == null ? void 0 : v2.refreshTasks(),
    globe: () => {
      var _a2;
      return { ok: globe.ok, style: globe.style(), ready: globe.ready(), offset: globe.offset(), tilt: globe.tilt(), away: globe.away(), roll: globe.roll(), spinning: globe.spinning(), fling: (_a2 = globe.fling) == null ? void 0 : _a2.call(globe) };
    }
  };
  function todayAndTomorrow(t) {
    var _a2, _b2, _c;
    const days2 = (_b2 = (_a2 = state.forecast) == null ? void 0 : _a2.daily) != null ? _b2 : [];
    const i = days2.findIndex((d2) => sameDay9(d2.date, t));
    return i === -1 ? [null, null, []] : [days2[i], (_c = days2[i + 1]) != null ? _c : null, days2.slice(i + 2, i + 6)];
  }
  function renderHours(f, t) {
    $("hours").innerHTML = hourlyStrip(f, t, 12).map((x) => x.kind === "sun" ? `<li class="hsun"><span class="hl">${x.label}</span>${icon(x.event === "Amanecer" ? "sunrise" : "sunset")}<span class="ht">${x.event === "Amanecer" ? "Amanecer" : "Puesta"}</span><span class="hp"></span></li>` : `<li><span class="hl">${x.label}</span>${icon(weatherKind(x.code, x.isDay))}<span class="ht">${x.temp}\xB0</span><span class="hp">${x.prob >= 20 ? `${x.prob}\xA0%` : ""}</span></li>`).join("");
  }
  function renderDays(t) {
    const [, tomorrow, next] = todayAndTomorrow(t);
    $("tomorrow").innerHTML = tomorrow ? `<p class="tl">Ma\xF1ana</p>
    <div class="tm">${icon(weatherKind(tomorrow.code, true))}
      <span class="tmax">${tomorrow.max}\xB0</span><span class="tmin">${tomorrow.min}\xB0</span>
      <span class="tc">${weatherText(tomorrow.code)}${tomorrow.prob >= 30 ? `<small>${tomorrow.prob}\xA0% de lluvia</small>` : '<small class="dry">Sin lluvia</small>'}</span>
    </div>` : "";
    $("week").innerHTML = next.map((d2) => `<li>
      <span class="day">${fmtWeekday(d2.date)}${d2.prob >= 30 ? `<span class="p">${d2.prob}\xA0%</span>` : ""}</span>
      <span class="temps">${icon(weatherKind(d2.code, true))}<span class="hi">${d2.max}\xB0</span><span class="lo">${d2.min}\xB0</span></span>
    </li>`).join("");
  }
  function renderWeather() {
    const f = state.forecast;
    const t = now();
    if (!f) {
      if (state.triedFetch) {
        $("temp").textContent = "";
        $("cond").textContent = "Sin datos del tiempo";
        $("stale").textContent = "Sin conexi\xF3n. Lo vuelvo a intentar en unos minutos.";
      }
      return;
    }
    const c = withStation(f.current, nearStation(state.settings.place) ? state.station : null, t);
    $("temp").textContent = `${c.temp}\xB0`;
    $("cond").textContent = weatherText(c.code);
    $("nowIcon").innerHTML = icon(weatherKind(c.code, c.isDay));
    const rain = rainOutlook(f, t);
    $("rain").textContent = rain;
    $("rain").classList.toggle("wet", !rain.startsWith("No se espera"));
    $("advice").textContent = adviceLine(f, t, { ignoreRain: !rain.startsWith("No se espera") });
    $("feels").textContent = `Sensaci\xF3n de ${c.feels}\xB0, viento de ${c.wind}\xA0km/h.`;
    renderWarnings();
    renderHours(f, t);
    v2 == null ? void 0 : v2.renderWeather(f, t);
    renderDays(t);
    $("stale").textContent = staleNote(state.fetchedAt, t);
    applyAmbient();
    try {
      updateSunPath();
    } catch (e) {
      console.warn("Sun path", e);
    }
    v3 == null ? void 0 : v3.render();
  }
  async function refreshWeather() {
    const { lat, lon } = state.settings.place;
    try {
      const r2 = await fetchForecast(lat, lon);
      state.forecast = r2.forecast;
      state.fetchedAt = r2.fetchedAt;
    } catch (e) {
      console.warn("Weather fetch failed", e);
    }
    state.triedFetch = true;
    renderWeather();
    renderSky(true);
    buildCards();
  }
  async function refreshExtras() {
    const { lat, lon } = state.settings.place;
    const on = state.settings.cards;
    const t = now();
    await Promise.allSettled([
      on.air ? fetchAir(lat, lon).then((v) => {
        state.extras.air = v;
      }) : null,
      on.boat ? fetchBoat(marina()).then((v) => {
        state.extras.boat = boatFromData(v);
      }) : null,
      on.prices ? fetchPrices(t).then((v) => {
        state.extras.prices = v;
      }) : null
    ]);
    buildCards();
  }
  function buildCards() {
    var _a2;
    v3 == null ? void 0 : v3.render();
    const t = now();
    const on = state.settings.cards;
    const make2 = {
      sunset: () => !LAYOUT_V2 && on.sunset && sunsetCard(state.forecast, t),
      // the new wall puts it on the sun line
      boat: () => on.boat && boatCard(state.extras.boat, marina(), t, parseWarnings(state.warnings.json, t), state.forecast),
      air: () => on.air && airIsSerious(state.extras.air, state.forecast, t) && airCard(state.extras.air, state.forecast, t),
      // only when it matters
      prices: () => on.prices && pricesCard(state.extras.prices, t),
      countdown: () => on.countdown && countdownCard(state.settings.events, t),
      radar: () => radarCard(state.radar.summary, state.radar.frames)
    };
    const showRadar = radarOn() && radarFresh(t) && (state.radar.force || radarRelevant(state.radar.summary));
    const [today] = todayAndTomorrow(t);
    let currentId = (_a2 = state.cards[state.cardIndex]) == null ? void 0 : _a2.id;
    if (!currentId) {
      try {
        currentId = sessionStorage.getItem("ipad-wall:card");
      } catch {
      }
    }
    const cards = [];
    for (const id of cardOrder(t, today == null ? void 0 : today.sunset, { radar: showRadar })) {
      let html = null;
      try {
        html = make2[id]();
      } catch (e) {
        console.warn("Card failed", id, e);
      }
      if (html) cards.push({ id, html });
    }
    state.cards = cards;
    $("cardSlot").hidden = cards.length === 0;
    if (!cards.length) return;
    const keep2 = cards.findIndex((c) => c.id === currentId);
    showCard(keep2 >= 0 ? keep2 : 0, false);
  }
  function showCard(i, animate = true, dir = "left") {
    var _a2;
    const n = state.cards.length;
    if (!n) return;
    state.cardIndex = (i % n + n) % n;
    const stage = $("cardStage");
    const paint = () => {
      var _a3, _b2;
      (_b2 = (_a3 = state.radar).stop) == null ? void 0 : _b2.call(_a3);
      state.radar.stop = null;
      stage.innerHTML = state.cards[state.cardIndex].html;
      if (state.cards[state.cardIndex].id === "radar") {
        try {
          state.radar.stop = paintRadar(stage.querySelector(".card-radar"), state.radar.frames, state.settings.place, COAST2, (ms) => fmtTime(new Date(ms)));
        } catch (e) {
          console.error("Radar paint", e);
        }
      }
      stage.dataset.card = state.cards[state.cardIndex].id;
      try {
        sessionStorage.setItem("ipad-wall:card", stage.dataset.card);
      } catch {
      }
      $("cardDots").innerHTML = n > 1 ? state.cards.map((_, k) => `<span class="${k === state.cardIndex ? "on" : ""}"></span>`).join("") : "";
    };
    stage.style.transform = "";
    stage.classList.remove("dragging", "out-left", "out-right", "in-left", "in-right");
    if (animate && stage.innerHTML) {
      stage.classList.add(dir === "left" ? "out-left" : "out-right");
      setTimeout(() => {
        paint();
        stage.classList.remove("out-left", "out-right");
        stage.classList.add(dir === "left" ? "in-right" : "in-left");
        void stage.offsetWidth;
        stage.classList.remove("in-left", "in-right");
      }, 280);
    } else paint();
    clearTimeout(state.cardTimer);
    if (LAYOUT_V3) return;
    state.cardTimer = setTimeout(() => showCard(state.cardIndex + 1), ((_a2 = state.cards[state.cardIndex]) == null ? void 0 : _a2.id) === "radar" ? 2e4 : CARD_EVERY);
  }
  {
    const stage = $("cardStage");
    let start2 = null;
    stage.addEventListener("pointerdown", (e) => {
      var _a2;
      start2 = { x: e.clientX, y: e.clientY, id: e.pointerId };
      (_a2 = stage.setPointerCapture) == null ? void 0 : _a2.call(stage, e.pointerId);
      stage.classList.add("dragging");
    });
    stage.addEventListener("pointermove", (e) => {
      if (!start2 || e.pointerId !== start2.id) return;
      const dx = e.clientX - start2.x;
      stage.style.transform = `translateX(${dx * 0.6}px)`;
      stage.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 400));
    });
    const end = (e, cancelled) => {
      var _a2;
      if (!start2 || e.pointerId !== start2.id) return;
      const dx = e.clientX - start2.x, dy = e.clientY - start2.y;
      start2 = null;
      stage.style.opacity = "";
      if (!cancelled && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        showCard(state.cardIndex + (dx < 0 ? 1 : -1), true, dx < 0 ? "left" : "right");
      } else if (!cancelled && Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        stage.classList.remove("dragging");
        stage.style.transform = "";
        if (((_a2 = state.cards[state.cardIndex]) == null ? void 0 : _a2.id) === "radar") window.wallOpenPage(AEMET_RADAR_PAGE);
        else showCard(state.cardIndex + 1, true, "left");
      } else {
        stage.classList.remove("dragging");
        stage.style.transform = "";
      }
    };
    stage.addEventListener("pointerup", (e) => end(e, false));
    stage.addEventListener("pointercancel", (e) => end(e, true));
  }
  function updateSunPath() {
    const landscape = innerWidth > innerHeight;
    const range = document.createRange();
    range.selectNodeContents($("clock"));
    const digits = range.getBoundingClientRect();
    const row = document.querySelector(".clock-row").getBoundingClientRect();
    const side = document.querySelector(".side").getBoundingClientRect();
    const hours = $("hours").getBoundingClientRect();
    const nowTop = document.querySelector(".now").getBoundingClientRect().top;
    if (!hours.height) return;
    state.sunPath = landscape ? { x: (digits.right + side.left) / 2, y: (row.bottom + nowTop) / 2, horizon: hours.top - 2 } : { x: (row.right + innerWidth) / 2, horizon: side.top - 6 };
    ambient.setSunPath(state.sunPath);
  }
  function renderWarnings() {
    const t = now();
    const list = parseWarnings(state.warnings.json, t);
    $("warns").innerHTML = list.length ? `<p class="warn ${list[0].level}"><span>${warningText(list[0], t)}</span>${list.length > 1 ? `<small>+${list.length - 1}</small>` : ""}</p>` : "";
  }
  async function refreshWarnings() {
    const url = state.settings.calendarUrl;
    if (!url) return;
    try {
      state.warnings.json = await fetchWarnings(url, state.settings.warnZone);
      state.warnings.error = null;
    } catch (e) {
      console.warn("Warnings unavailable", e);
      state.warnings.error = e.message;
    }
    renderWarnings();
    buildCards();
  }
  async function refreshStation() {
    const url = state.settings.calendarUrl;
    if (!url || !nearStation(state.settings.place)) return;
    try {
      const s = await fetchStation(url);
      if (s) state.station = s;
    } catch (e) {
      console.warn("Station unavailable", e);
    }
    if (state.forecast) {
      renderWeather();
      buildCards();
    }
  }
  async function refreshHoy() {
    try {
      state.hoy = await fetchHoy(state.settings, !!window.__tvScale);
    } catch (e) {
      console.warn("Hoy unavailable", e);
    }
    v3 == null ? void 0 : v3.render();
  }
  function agendaHtml(t, max) {
    const v = agendaView(v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events, t, max);
    let html = v.groups.length ? v.groups.map((g) => `<div class="ag-day${g.label === "Hoy" ? " ag-today" : ""}"><p class="ag-label">${g.label}</p><ul>${g.items.map((i) => `<li class="ag-item${i.now ? " ag-now" : ""}"><span class="ag-time">${i.time}</span><i class="ag-dot"${i.color ? ` style="background:${escapeHtml(i.color)}"` : ""}></i><span class="ag-title">${escapeHtml(i.title)}</span></li>`).join("")}</ul></div>`).join("") : state.agenda.at ? '<p class="ag-empty">Nada en la agenda estos d\xEDas.</p>' : '<p class="ag-empty">Cargando la agenda\u2026</p>';
    if (v.more > 0) html += `<p class="ag-more">y ${v.more} m\xE1s</p>`;
    if (state.agenda.error && (!state.agenda.at || t - state.agenda.at > 30 * 6e4)) {
      html += `<p class="ag-stale">Sin conexi\xF3n con el calendario${state.agenda.at ? `. Datos de las ${fmtTime(state.agenda.at)}` : ""}.</p>`;
    }
    return html;
  }
  function renderAgenda() {
    v3 == null ? void 0 : v3.render();
    $("agenda").classList.toggle("can-open", !!state.settings.calendarUrl);
    const el = $("agenda");
    if (!state.settings.calendarUrl) {
      el.innerHTML = '<p class="ag-empty">Conecta tu Google Calendar en Ajustes.</p>';
      return;
    }
    const t = now();
    v2 == null ? void 0 : v2.renderNext(t);
    const fits = () => el.scrollHeight <= el.clientHeight + 1;
    for (let max = 6; max >= 1; max--) {
      el.innerHTML = agendaHtml(t, max);
      if (fits()) return;
    }
    const all = agendaView(v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events, t, 99);
    const n = all.groups.reduce((a, g) => a + g.items.length, 0) + all.more;
    el.innerHTML = n ? `<p class="ag-more">${n === 1 ? "1 evento m\xE1s" : `${n} eventos m\xE1s`} estos d\xEDas</p>` : "";
    if (!fits()) el.innerHTML = "";
  }
  var agendaTriedAt = 0;
  var agendaBusy = false;
  async function refreshAgenda() {
    const url = state.settings.calendarUrl;
    if (!url) {
      renderAgenda();
      return;
    }
    if (agendaBusy) return;
    agendaBusy = true;
    agendaTriedAt = Date.now();
    try {
      state.agenda.events = await fetchAgenda(url);
      state.agenda.at = /* @__PURE__ */ new Date();
      state.agenda.error = false;
    } catch (e) {
      console.warn("Agenda fetch failed", e);
      state.agenda.error = true;
    } finally {
      agendaBusy = false;
    }
    renderAgenda();
    renderNightLine();
  }
  function agendaTick() {
    const resting = document.hidden || !$("night").hidden;
    if (Date.now() - agendaTriedAt >= (resting ? AGENDA_EVERY_DARK : AGENDA_EVERY) - 500) safe(refreshAgenda);
  }
  function renderSky(force = false) {
    var _a2, _b2;
    const t = now();
    if (!force && t.getMinutes() === state.lastMinute) return;
    state.lastMinute = t.getMinutes();
    $("clock").textContent = fmtTime(t);
    renderNightClock(t);
    v3 == null ? void 0 : v3.render();
    $("date").textContent = fmtDate(t);
    const [today, tomorrow] = todayAndTomorrow(t);
    const sunrise = (_a2 = today == null ? void 0 : today.sunrise) != null ? _a2 : null, sunset = (_b2 = today == null ? void 0 : today.sunset) != null ? _b2 : null;
    const sky = skyColors(t, sunrise, sunset);
    document.documentElement.style.setProperty("--sky-top", sky.top);
    document.documentElement.style.setProperty("--sky-bottom", sky.bottom);
    if (t.getMinutes() === 0) buildCards();
    const horizon = $("horizon");
    const p = sunProgress(t, sunrise, sunset);
    horizon.hidden = p === null;
    if (p === null) return;
    $("rise").textContent = `Amanecer ${fmtTime(sunrise)}`;
    $("set").textContent = `Atardecer ${fmtTime(sunset)}`;
    if (LAYOUT_V2) v2 == null ? void 0 : v2.renderSunLine(t);
    horizon.classList.toggle("before", p < 0);
    horizon.classList.toggle("after", p > 1);
    const clamped = Math.min(1, Math.max(0, p));
    let done = $("line").querySelector(".done");
    if (!done) {
      done = document.createElement("span");
      done.className = "done";
      $("line").prepend(done);
    }
    done.style.width = `${clamped * 100}%`;
    $("sun").style.left = `${clamped * 100}%`;
    const moon2 = moonPhase(t);
    const moonText = `${moon2.name}, ${Math.round(moon2.illumination * 100)} %`;
    let note2;
    if (p < 0) note2 = `${moonIcon(moon2.fraction)}<span>Amanece ${fmtIn(sunrise - t)}. ${moonText}.</span>`;
    else if (p > 1) note2 = `${moonIcon(moon2.fraction)}<span>${moonText}.${(tomorrow == null ? void 0 : tomorrow.sunrise) ? ` Ma\xF1ana amanece a las ${fmtTime(tomorrow.sunrise)}.` : ""}</span>`;
    else if (sunset - t <= 4 * 36e5) note2 = `<span>El sol se pone ${fmtIn(sunset - t)}</span>`;
    else {
      const len = sunset - sunrise;
      note2 = `<span>Hoy hay ${Math.floor(len / 36e5)} h ${Math.round(len % 36e5 / 6e4)} min de luz</span>`;
    }
    $("sunnote").innerHTML = note2;
  }
  function renderNightLine(t = now()) {
    const l = nightLine(state.forecast, state.agenda.events, t);
    const parts = [];
    if (l.max != null) parts.push(`<span class="nl-w">${l.code != null ? icon(weatherKind(l.code, true)) : ""}<span>${l.label} ${l.max}\xB0</span></span>`);
    if (l.event) parts.push(`<span class="nl-ev">Pr\xF3ximo: <b>${escapeHtml(l.event.title)}</b>, ${l.event.when}</span>`);
    const music2 = hooks.nightMusic();
    if (music2) parts.push(music2);
    $("nightLine").innerHTML = parts.join("");
  }
  function nightViewNow() {
    return globe.ok ? state.nightView : "clock";
  }
  function renderNightClock(t = now()) {
    const el = $("nightClock");
    const [hh, mm] = fmtTime(t).split(":");
    const portrait = innerHeight > innerWidth;
    const withGlobe = nightViewNow() === "globe";
    const rows = portrait && !withGlobe ? 2 : 1;
    el.innerHTML = rows === 2 ? `<span>${hh}</span><span>${mm}</span>` : `<span>${hh}:${mm}</span>`;
    renderNightLine(t);
    if ($("night").hidden) return;
    el.style.fontSize = "100px";
    const w = Math.max(...[...el.children].map((c) => c.getBoundingClientRect().width)) || 1;
    let size;
    if (withGlobe) {
      const col = el.parentElement.clientWidth || innerWidth * 0.38;
      size = Math.min(100 * col / w, innerHeight * (portrait ? 0.2 : 0.34) / 0.82);
    } else {
      const line = $("nightLine").getBoundingClientRect().height;
      const byWidth = 100 * innerWidth * 0.94 / w;
      const byHeight = (innerHeight * 0.94 - (line ? line + innerHeight * 0.04 : 0)) / (0.82 * rows);
      size = Math.min(byWidth, byHeight);
    }
    el.style.fontSize = `${Math.floor(size)}px`;
  }
  function applyNightView(animate) {
    const night = $("night");
    const view = nightViewNow();
    const clock2 = $("nightClock"), line = $("nightLine");
    const before = animate ? clock2.getBoundingClientRect() : null;
    night.classList.toggle("view-globe", view === "globe");
    night.classList.toggle("view-clock", view === "clock");
    renderNightClock();
    globe.setActive(!night.hidden && view === "globe");
    if (!before || !clock2.animate) return;
    const after = clock2.getBoundingClientRect();
    if (before.width && after.width) {
      const from = `translate(${before.left - after.left}px, ${before.top - after.top}px) scale(${before.width / after.width})`;
      clock2.animate(
        [{ transform: from, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }],
        { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    }
    line.animate([{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease-out" });
  }
  function setNightView(view) {
    state.nightView = view;
    try {
      localStorage.setItem("ipad-wall:nightView", view);
    } catch {
    }
    applyNightView(true);
  }
  function unlockNight(kind) {
    const el = $("night");
    el.classList.add(kind === "up" ? "out-up" : "out-down");
    setTimeout(() => {
      state.wakeUntil = Date.now() + WAKE_FOR;
      renderNight();
      el.classList.remove("out-up", "out-down");
    }, 380);
  }
  function renderNight() {
    const t = now();
    const { from, to, dim } = state.settings.night;
    const on = state.settings.night.on && !window.__tvScale;
    const awake = Date.now() <= state.wakeUntil;
    const newYear = LAYOUT_V5 && xmasOn() && staysAwake(t);
    const dark = on && isNight(t, from, to) && !awake && !newYear;
    const fade = on && !dark && !awake ? dawnFade(t, to, 20) : 0;
    const el = $("night");
    const show = dark || fade > 0;
    if (show === el.hidden) {
      el.hidden = !show;
      if (show) applyNightView(false);
      else globe.setActive(false);
    }
    el.style.opacity = dark ? "1" : fade > 0 ? String(fade) : "";
    document.body.classList.toggle("is-night", dark);
    $("dim").style.opacity = on && dim !== false && !awake ? String(eveningDim(t, from, 90, 0.4)) : "0";
    if (dark || LAYOUT_V3) ambient.pause();
    else ambient.resume();
  }
  var nightGesture = null;
  var nightTouches = /* @__PURE__ */ new Map();
  var twoFingers = () => {
    const [a, b] = [...nightTouches.values()];
    return { angle: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  $("night").addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    nightTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      $("night").setPointerCapture(e.pointerId);
    } catch {
    }
    if (nightTouches.size === 2 && nightViewNow() === "globe" && nightGesture) {
      globe.grab();
      nightGesture.mode = "twist";
      nightGesture.two = twoFingers();
      return;
    }
    if (nightTouches.size > 1) return;
    const onGlobe = nightViewNow() === "globe" && globe.hit(e.clientX, e.clientY);
    nightGesture = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, mode: onGlobe ? "spin" : null };
    if (onGlobe) globe.grab();
  });
  $("night").addEventListener("pointermove", (e) => {
    const g = nightGesture;
    if (!g || !nightTouches.has(e.pointerId)) return;
    nightTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.mode === "twist") {
      if (nightTouches.size < 2) return;
      const now2 = twoFingers();
      globe.twistBy(angleStep(g.two.angle, now2.angle), e.timeStamp);
      globe.dragBy(now2.x - g.two.x, now2.y - g.two.y, e.timeStamp);
      g.two = now2;
      return;
    }
    if (e.pointerId !== g.id || g.mode === "done") return;
    if (!g.mode && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 10) g.mode = "swipe";
    if (g.mode === "spin") globe.dragBy(e.clientX - g.lastX, e.clientY - g.lastY, e.timeStamp);
    g.lastX = e.clientX;
    g.lastY = e.clientY;
  });
  function endNightGesture(e, cancelled) {
    if (!nightTouches.delete(e.pointerId)) return;
    const g = nightGesture;
    if (!g) return;
    if (g.mode === "twist") {
      globe.release(e.timeStamp);
      g.mode = "done";
    }
    if (nightTouches.size) return;
    nightGesture = null;
    if (g.mode === "done" || e.pointerId !== g.id) return;
    if (g.mode === "spin") {
      globe.release(e.timeStamp);
      return;
    }
    if (cancelled) return;
    const next = nextNightView(nightViewNow(), swipeKind(e.clientX - g.x, e.clientY - g.y), { globe: globe.ok });
    if (next.unlock) unlockNight(e.clientY - g.y < 0 ? "up" : "down");
    else if (next.view !== nightViewNow()) setNightView(next.view);
  }
  for (const type of ["gesturestart", "gesturechange"]) $("night").addEventListener(type, (e) => e.preventDefault());
  $("night").addEventListener("pointerup", (e) => endNightGesture(e, false));
  $("night").addEventListener("pointercancel", (e) => endNightGesture(e, true));
  document.addEventListener("pointerdown", () => {
    if (Date.now() <= state.wakeUntil) state.wakeUntil = Date.now() + WAKE_FOR;
  }, true);
  addEventListener("resize", () => {
    renderNightClock();
    globe.redraw();
    renderAgenda();
    updateSunPath();
  });
  async function setupPhotos() {
    clearInterval(state.photoTimer);
    let ids = [];
    try {
      ids = await listPhotoIds();
    } catch (e) {
      console.warn("Photos unavailable", e);
    }
    document.body.classList.toggle("has-photos", ids.length > 0);
    ambient.setPhotoMode(ids.length > 0);
    if (!ids.length) {
      $("photoA").classList.remove("on");
      $("photoB").classList.remove("on");
      state.photosReady = true;
      return;
    }
    state.photoOrder = shuffled(ids);
    let keep2 = null;
    try {
      keep2 = sessionStorage.getItem("ipad-wall:photo");
    } catch {
    }
    const at = keep2 == null ? -1 : state.photoOrder.findIndex((id) => String(id) === keep2);
    if (at > 0) state.photoOrder.unshift(...state.photoOrder.splice(at, 1));
    state.photoPos = 0;
    try {
      await showNextPhoto();
    } finally {
      state.photosReady = true;
    }
    state.photoTimer = setInterval(showNextPhoto, state.settings.interval * 1e3);
  }
  async function showNextPhoto() {
    if (LAYOUT_V3 || document.body.classList.contains("is-night") || !state.photoOrder.length) return;
    if (state.photoPos >= state.photoOrder.length) {
      state.photoOrder = shuffled(state.photoOrder);
      state.photoPos = 0;
    }
    const id = state.photoOrder[state.photoPos++];
    let rec;
    try {
      rec = await getPhoto(id);
    } catch {
      return;
    }
    if (!(rec == null ? void 0 : rec.blob)) return;
    const url = URL.createObjectURL(rec.blob);
    const img = new Image();
    img.src = url;
    try {
      await img.decode();
    } catch {
      URL.revokeObjectURL(url);
      return;
    }
    const back = state.front === "A" ? "B" : "A";
    const backEl = $(`photo${back}`), frontEl = $(`photo${state.front}`);
    const first = !state.photoUrl;
    if (first) backEl.style.transition = "none";
    backEl.style.backgroundImage = `url("${url}")`;
    backEl.classList.add("on");
    if (first) requestAnimationFrame(() => requestAnimationFrame(() => {
      backEl.style.transition = "";
    }));
    try {
      sessionStorage.setItem("ipad-wall:photo", String(id));
    } catch {
    }
    frontEl.classList.remove("on");
    const old = state.photoUrl;
    state.photoUrl = url;
    state.front = back;
    if (old) setTimeout(() => URL.revokeObjectURL(old), 4e3);
  }
  var dialog = $("settings");
  var hideButtonTimer;
  function showSettingsButton() {
    const b = $("openSettings");
    b.hidden = false;
    clearTimeout(hideButtonTimer);
    hideButtonTimer = setTimeout(() => {
      b.hidden = true;
    }, 6e3);
    keepAwake();
  }
  $("wall").addEventListener("pointerdown", showSettingsButton);
  $("v3").addEventListener("pointerdown", showSettingsButton);
  $("v5").addEventListener("pointerdown", window.__tvScale ? showSettingsButton : keepAwake);
  async function openSettings() {
    fillSettings();
    renderDiag();
    await updatePhotoCount();
    if (!dialog.open) dialog.showModal();
  }
  $("openSettings").addEventListener("click", openSettings);
  dialog.addEventListener("close", () => {
    $("openSettings").hidden = true;
    $("placeResults").innerHTML = "";
    $("photoProgress").textContent = "";
    $("eventMsg").textContent = "";
  });
  $("marina").innerHTML = MARINAS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
  $("warnZone").innerHTML = ZONES.map((z) => `<option>${z}</option>`).join("");
  function fillSettings() {
    const s = state.settings;
    $("placeNow").textContent = [s.place.name, s.place.region].filter(Boolean).join(", ");
    $("interval").value = String(s.interval);
    $("ambientMode").value = s.ambient;
    $("nightOn").checked = s.night.on;
    $("nightFrom").value = s.night.from;
    $("nightTo").value = s.night.to;
    $("nightDim").checked = s.night.dim !== false;
    $("nightGlobe").value = s.night.globe === "satellite" ? "satellite" : "lines";
    $("warnZone").value = s.warnZone;
    $("marina").value = s.marina;
    $("calUrl").value = s.calendarUrl;
    updateCalStatus();
    $("hoyCode").value = s.hoyCode;
    updateHoyStatus();
    for (const box of document.querySelectorAll("[data-card]")) box.checked = !!s.cards[box.dataset.card];
    renderEvents();
  }
  function renderEvents() {
    const list = [...state.settings.events].sort((a, b) => a.date.localeCompare(b.date));
    $("events").innerHTML = list.length ? list.map((e) => `<li><span>${escapeHtml(e.name)}<small>${(/* @__PURE__ */ new Date(`${e.date}T12:00`)).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</small></span><button type="button" data-del="${escapeHtml(e.id)}">Quitar</button></li>`).join("") : '<li class="hint" style="background:none;border:0;padding:0">Todav\xEDa no hay fechas. A\xF1ade la primera abajo.</li>';
  }
  $("events").addEventListener("click", (e) => {
    var _a2;
    const id = (_a2 = e.target.closest("[data-del]")) == null ? void 0 : _a2.dataset.del;
    if (!id) return;
    state.settings.events = state.settings.events.filter((x) => x.id !== id);
    saveSettings(state.settings);
    renderEvents();
    buildCards();
  });
  $("eventAdd").addEventListener("click", () => {
    const name = $("eventName").value.trim();
    const date = $("eventDate").value;
    if (!name || !date) {
      $("eventMsg").textContent = "Escribe un nombre y elige la fecha.";
      return;
    }
    state.settings.events = [...state.settings.events, { id: String(Date.now()), name, date }];
    saveSettings(state.settings);
    $("eventName").value = "";
    $("eventDate").value = "";
    $("eventMsg").textContent = `A\xF1adido: ${name}.`;
    renderEvents();
    buildCards();
  });
  for (const box of document.querySelectorAll("[data-card]")) {
    box.addEventListener("change", () => {
      state.settings.cards = { ...state.settings.cards, [box.dataset.card]: box.checked };
      saveSettings(state.settings);
      refreshExtras();
    });
  }
  function updateCalStatus(msg) {
    const s = state.settings;
    $("calStatus").textContent = msg != null ? msg : !s.calendarUrl ? "Sin conectar." : state.agenda.error ? "Conectado, pero ahora no responde." : state.agenda.at ? `Conectado. ${state.agenda.events.length} eventos en los pr\xF3ximos d\xEDas.` : "Conectado.";
    $("calRemove").hidden = !s.calendarUrl;
  }
  $("calPaste").addEventListener("click", async () => {
    try {
      const text2 = (await navigator.clipboard.readText()).trim();
      if (!text2) {
        updateCalStatus("El portapapeles est\xE1 vac\xEDo. Copia primero la URL del script.");
        return;
      }
      $("calUrl").value = text2;
      $("calSave").click();
    } catch {
      updateCalStatus("No he podido leer el portapapeles. Mant\xE9n pulsado el campo y elige Pegar.");
    }
  });
  $("calSave").addEventListener("click", async () => {
    const url = $("calUrl").value.trim();
    if (!isScriptUrl(url)) {
      updateCalStatus("Esa URL no parece la de tu script: tiene que empezar por https://script.google.com/macros/s/ y acabar en /exec.");
      return;
    }
    updateCalStatus("Probando\u2026");
    try {
      const events = await fetchAgenda(url);
      state.settings.calendarUrl = url;
      saveSettings(state.settings);
      state.agenda = { events, at: /* @__PURE__ */ new Date(), error: false };
      updateCalStatus(`Conectado. ${events.length} eventos en los pr\xF3ximos d\xEDas.`);
      renderAgenda();
      renderNightLine();
      refreshWarnings();
    } catch (e) {
      console.warn(e);
      updateCalStatus('No he podido leer el calendario con esa URL. Revisa que la implementaci\xF3n sea "Aplicaci\xF3n web" con acceso para "Cualquier usuario".');
    }
  });
  $("calRemove").addEventListener("click", () => {
    state.settings.calendarUrl = "";
    saveSettings(state.settings);
    state.agenda = { events: [], at: null, error: false };
    $("calUrl").value = "";
    updateCalStatus();
    renderAgenda();
    renderNightLine();
  });
  function updateHoyStatus(msg) {
    var _a2, _b2;
    const s = state.settings, p = planFor(state.hoy, now());
    $("hoyStatus").textContent = msg != null ? msg : !state.hoy ? s.hoyCode ? "Conectado, pero ahora no responde." : "Sin conectar." : `Conectado. Hoy: ${[(_b2 = (_a2 = p == null ? void 0 : p.work) == null ? void 0 : _a2.title) != null ? _b2 : "sin entreno", (p == null ? void 0 : p.tasks.length) ? `${p.tasks.length} ${p.tasks.length > 1 ? "tareas" : "tarea"}` : "sin tareas"].join(" y ")}.`;
  }
  $("hoySave").addEventListener("click", async () => {
    const code = cleanCode($("hoyCode").value);
    if (code.length < 10) {
      updateHoyStatus("El c\xF3digo tiene 10 letras y n\xFAmeros.");
      return;
    }
    updateHoyStatus("Probando\u2026");
    try {
      const d2 = await fetchHoy({ ...state.settings, hoyCode: code });
      if (!d2) {
        updateHoyStatus("Ese c\xF3digo no vale. M\xEDralo otra vez.");
        return;
      }
      state.settings.hoyCode = code;
      saveSettings(state.settings);
      state.hoy = d2;
      $("hoyCode").value = code;
      updateHoyStatus();
      v3 == null ? void 0 : v3.render();
    } catch (e) {
      console.warn(e);
      updateHoyStatus("No he podido comprobarlo. Prueba otra vez en un momento.");
    }
  });
  $("hoyRemove").addEventListener("click", async () => {
    try {
      await unpairHoy(state.settings);
    } catch (e) {
      console.warn(e);
      updateHoyStatus("No he podido quitarlo tambi\xE9n de la tele. Prueba otra vez en un momento.");
      return;
    }
    state.settings.hoyCode = "";
    saveSettings(state.settings);
    state.hoy = null;
    $("hoyCode").value = "";
    updateHoyStatus();
    v3 == null ? void 0 : v3.render();
  });
  $("marina").addEventListener("change", (e) => {
    state.settings.marina = e.target.value;
    saveSettings(state.settings);
    state.extras.boat = null;
    refreshExtras();
  });
  async function updatePhotoCount() {
    let n = 0;
    try {
      n = await countPhotos();
    } catch {
    }
    $("photoCount").textContent = n === 0 ? "Sin fotos todav\xEDa. Se ver\xE1 el color del cielo." : n === 1 ? "1 foto guardada en este iPad." : `${n} fotos guardadas en este iPad.`;
    $("photoClear").disabled = n === 0;
  }
  async function runPlaceSearch() {
    const q2 = $("placeQuery").value.trim();
    const list = $("placeResults");
    if (q2.length < 2) {
      list.innerHTML = '<li class="hint">Escribe al menos dos letras.</li>';
      return;
    }
    list.innerHTML = '<li class="hint">Buscando\u2026</li>';
    try {
      const places = await searchPlaces(q2);
      if (!places.length) {
        list.innerHTML = `<li class="hint">No encuentro \xAB${escapeHtml(q2)}\xBB. Prueba con otro nombre.</li>`;
        return;
      }
      list.innerHTML = "";
      for (const p of places) {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = `${escapeHtml(p.name)}<small>${escapeHtml(p.region)}</small>`;
        b.addEventListener("click", () => {
          state.settings.place = p;
          globe.setPlace(p);
          saveSettings(state.settings);
          fillSettings();
          list.innerHTML = "";
          $("placeQuery").value = "";
          state.forecast = null;
          refreshWeather();
          refreshExtras();
          v2 == null ? void 0 : v2.refreshTrip();
        });
        li.append(b);
        list.append(li);
      }
    } catch {
      list.innerHTML = '<li class="hint">No se pudo buscar. Comprueba la conexi\xF3n del iPad.</li>';
    }
  }
  $("placeSearch").addEventListener("click", runPlaceSearch);
  $("placeQuery").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runPlaceSearch();
    }
  });
  $("photoInput").addEventListener("change", async (e) => {
    const files = e.target.files;
    if (!(files == null ? void 0 : files.length)) return;
    const prog = $("photoProgress");
    prog.textContent = `Guardando 0 de ${files.length}\u2026`;
    const saved = await addPhotos(files, (done, total) => {
      prog.textContent = `Guardando ${done} de ${total}\u2026`;
    });
    const skipped = files.length - saved;
    prog.textContent = `${saved === 1 ? "A\xF1adida 1 foto" : `A\xF1adidas ${saved} fotos`}.${skipped ? ` ${skipped} no se pudieron abrir.` : ""}`;
    e.target.value = "";
    await updatePhotoCount();
    await setupPhotos();
  });
  var clearArmed = null;
  $("photoClear").addEventListener("click", async () => {
    const b = $("photoClear");
    if (!clearArmed) {
      b.textContent = "Toca otra vez para borrar";
      clearArmed = setTimeout(() => {
        b.textContent = "Borrar todas";
        clearArmed = null;
      }, 4e3);
      return;
    }
    clearTimeout(clearArmed);
    clearArmed = null;
    b.textContent = "Borrar todas";
    await clearPhotos();
    $("photoProgress").textContent = "Fotos borradas.";
    await updatePhotoCount();
    await setupPhotos();
  });
  $("ambientMode").addEventListener("change", (e) => {
    state.settings.ambient = e.target.value;
    saveSettings(state.settings);
    applyAmbient();
  });
  $("interval").addEventListener("change", (e) => {
    state.settings.interval = Number(e.target.value);
    saveSettings(state.settings);
    setupPhotos();
  });
  $("warnZone").addEventListener("change", (e) => {
    state.settings.warnZone = e.target.value;
    saveSettings(state.settings);
    state.warnings.json = loadCachedWarnings(e.target.value);
    refreshWarnings();
  });
  for (const id of ["nightOn", "nightFrom", "nightTo", "nightDim", "nightGlobe"]) {
    $(id).addEventListener("change", () => {
      state.settings.night = {
        on: $("nightOn").checked,
        from: $("nightFrom").value || "23:30",
        to: $("nightTo").value || "07:30",
        dim: $("nightDim").checked,
        globe: $("nightGlobe").value === "satellite" ? "satellite" : "lines"
      };
      saveSettings(state.settings);
      globe.setStyle(state.settings.night.globe);
      applyGlobeLook();
      renderNight();
    });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  async function keepAwake() {
    if (!("wakeLock" in navigator) || state.wakeLock) return;
    try {
      state.wakeLock = await navigator.wakeLock.request("screen");
      state.wakeLock.addEventListener("release", () => {
        state.wakeLock = null;
      });
    } catch {
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      keepAwake();
      renderSky(true);
      if (!state.fetchedAt || Date.now() - state.fetchedAt > WEATHER_EVERY) refreshWeather();
    }
  });
  function radarOn() {
    return !!state.settings.calendarUrl && state.settings.cards.radar !== false;
  }
  function radarFresh(t) {
    const last = state.radar.frames[state.radar.frames.length - 1];
    return !!last && t - last.t < 40 * 6e4;
  }
  async function refreshRadar() {
    var _a2;
    if (!radarOn()) return;
    try {
      const frame = await fetchRadarFrame(state.settings.calendarUrl, Date.now());
      state.radar.frames = addFrame(state.radar.frames, frame);
      saveFrames(state.radar.frames);
      state.radar.error = null;
    } catch (e) {
      state.radar.error = e.message || String(e);
    }
    state.radar.at = Date.now();
    state.radar.summary = radarSummary(state.radar.frames, state.settings.place);
    const had = state.cards.some((c) => c.id === "radar");
    buildCards();
    if (!had && ((_a2 = state.cards[0]) == null ? void 0 : _a2.id) === "radar" && state.cardIndex !== 0) showCard(0, true, "left");
  }
  window.wallOpenPage = (url) => {
    try {
      window.open(url, "_blank", "noopener");
    } catch {
    }
  };
  var CALENDAR_APP = "googlecalendar://";
  window.wallOpen = (url) => {
    try {
      window.top.location.href = url;
    } catch {
      location.href = url;
    }
  };
  $("agenda").addEventListener("click", () => {
    if (state.settings.calendarUrl) window.wallOpen(CALENDAR_APP);
  });
  var _a, _b;
  var APP_VERSION = (_b = (_a = document.querySelector('meta[name="app-version"]')) == null ? void 0 : _a.content) != null ? _b : "dev";
  var SHELL = (() => {
    var _a2;
    try {
      return window.parent !== window ? (_a2 = window.parent.wallShell) != null ? _a2 : null : null;
    } catch {
      return null;
    }
  })();
  var lastTouch = 0;
  document.addEventListener("pointerdown", () => {
    lastTouch = Date.now();
  }, true);
  window.wallBusy = () => dialog.open || Date.now() - lastTouch < 9e4;
  function markReadyWhenShown() {
    const t0 = Date.now();
    const check = () => {
      var _a2, _b2;
      const waited = Date.now() - t0;
      const nightGlobe = !$("night").hidden && nightViewNow() === "globe";
      const weather2 = $("temp").textContent !== "--" || !$("night").hidden;
      const done = weather2 && state.photosReady && (!nightGlobe || globe.ready()) || waited > 6e3;
      if (!done) {
        setTimeout(check, 100);
        return;
      }
      const settle = nightGlobe ? 700 : 0;
      ((_b2 = (_a2 = document.fonts) == null ? void 0 : _a2.ready) != null ? _b2 : Promise.resolve()).then(() => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        window.wallReady = true;
      })), settle));
    };
    check();
  }
  async function checkVersion() {
    if (SHELL || APP_VERSION === "dev" || dialog.open) return;
    try {
      const res = await fetch(`version.json?x=${Date.now()}`, { cache: "no-store" });
      const { v } = await res.json();
      if (!v || v === APP_VERSION) return;
      const tried = sessionStorage.getItem("ipad-wall:tried");
      if (tried === v) return;
      sessionStorage.setItem("ipad-wall:tried", v);
      location.replace(`${location.pathname}?v=${encodeURIComponent(v)}${LAYOUT_QS}`);
    } catch {
    }
  }
  function renderDiag() {
    let errors = [];
    try {
      errors = JSON.parse(localStorage.getItem("ipad-wall:errors") || "[]");
    } catch {
    }
    const r2 = state.radar;
    const radarLine = !state.settings.calendarUrl ? "Radar: necesita el script de Google." : r2.error === "sin-clave" ? "Radar: falta la clave de AEMET en el script (AEMET_KEY)." : r2.error ? `Radar: error ${escapeHtml(r2.error)}.` : `Radar: ${r2.frames.length} im\xE1genes guardadas.`;
    if (v2) $("v2Status").innerHTML = v2.status();
    $("diag").innerHTML = `Versi\xF3n ${escapeHtml(APP_VERSION)}${LAYOUT_V5 ? " (Vistazo)" : LAYOUT_V4 ? " (Horizonte de lejos, prueba)" : LAYOUT_V3 ? " (Horizonte)" : LAYOUT_V2 ? " (dise\xF1o anterior)" : " (pared cl\xE1sica)"}.<br>${radarLine}<br>${errors.length ? `\xDAltimos errores:<br>${errors.slice(0, 3).map(escapeHtml).join("<br>")}` : "Sin errores."}`;
  }
  $("layoutHint").textContent = LAYOUT_V3 ? "Horizonte: el cielo cambia con el tiempo sobre una l\xEDnea de horas. Si lo prefieres, puedes volver al dise\xF1o anterior." : "Est\xE1s usando el dise\xF1o anterior. Horizonte es el dise\xF1o de ahora.";
  $("layoutSwitch").textContent = LAYOUT_V3 ? "Volver al dise\xF1o anterior" : "Usar Horizonte";
  $("layoutSwitch").addEventListener("click", () => {
    try {
      if (LAYOUT_V3) localStorage.setItem("ipad-wall:layout", "v2");
      else localStorage.removeItem("ipad-wall:layout");
    } catch {
    }
    if (SHELL) SHELL.reload(true);
    else location.replace(`${location.pathname}?r=${Date.now()}${LAYOUT_V3 ? "&layout=v2" : ""}`);
  });
  $("trySection").hidden = !LAYOUT_V3;
  $("tryHint").textContent = LAYOUT_V5 ? "Est\xE1s usando \xABVistazo\xBB: solo lo que importa ahora, y las tarjetas se reparten la pantalla solas." : LAYOUT_V4 ? "Est\xE1s probando \xABHorizonte de lejos\xBB: Horizonte con una frase grande de lo que toca hacer y letra m\xE1s grande." : "Dos dise\xF1os de prueba: \xABHorizonte de lejos\xBB (Horizonte con una frase grande y letra m\xE1s grande) y \xABVistazo\xBB (solo lo que importa ahora).";
  $("xmasOn").checked = xmasOn();
  $("xmasOn").addEventListener("change", () => {
    try {
      localStorage.setItem(XMAS_KEY, $("xmasOn").checked ? "on" : "off");
    } catch {
    }
    v3 == null ? void 0 : v3.render();
  });
  for (const b of document.querySelectorAll("#tryRow [data-try]")) {
    const mine = (b.dataset.try || "") === (LAYOUT_V5 ? "v5" : LAYOUT_V4 ? "v4" : "");
    b.classList.toggle("primary", mine);
    b.disabled = mine;
    b.addEventListener("click", () => {
      const v = b.dataset.try;
      try {
        if (v) localStorage.setItem("ipad-wall:prueba", v);
        else localStorage.removeItem("ipad-wall:prueba");
      } catch {
      }
      if (SHELL) SHELL.reload(true);
      else location.replace(`${location.pathname}?r=${Date.now()}${v ? `&layout=${v}` : ""}`);
    });
  }
  $("reloadNow").addEventListener("click", () => SHELL ? SHELL.reload(true) : location.replace(`${location.pathname}?r=${Date.now()}${LAYOUT_QS}`));
  var v2 = LAYOUT_V2 ? createV2({
    $,
    state,
    now,
    icon,
    weatherKind,
    weatherText,
    escapeHtml,
    renderAgenda,
    changed: () => v3 == null ? void 0 : v3.render(),
    // lists, song or trip changed
    isDark: () => !$("night").hidden,
    renderNight: () => renderNightClock()
    // the line under the time changed size: fit the time again
  }) : null;
  if (v2) hooks.nightMusic = v2.nightMusicHtml;
  if (LAYOUT_V3) {
    const opts = { $, state, now, v2, marina, isDark: () => !$("night").hidden, glance: LAYOUT_V4, refreshAgenda: () => safe(refreshAgenda), xmasOn, openSettings: () => safe(openSettings) };
    v3 = LAYOUT_V5 ? createV5(opts) : createV3(opts);
  }
  var loadedAt = /* @__PURE__ */ new Date();
  function start() {
    setInterval(() => {
      safe(renderSky);
      safe(renderNight);
      if (!SHELL && shouldReload(now(), loadedAt, dialog.open)) location.reload();
    }, 1e3);
    setInterval(() => safe(refreshWeather), WEATHER_EVERY);
    setInterval(() => safe(refreshExtras), EXTRAS_EVERY);
    setInterval(agendaTick, 1e4);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) agendaTick();
    });
    document.addEventListener("pointerdown", () => {
      if (Date.now() - agendaTriedAt > AGENDA_ON_TOUCH) safe(refreshAgenda);
    }, true);
    setInterval(() => safe(refreshRadar), RADAR_EVERY);
    setInterval(() => safe(refreshWarnings), WEATHER_EVERY);
    setInterval(() => safe(refreshStation), STATION_EVERY);
    setInterval(() => safe(refreshHoy), HOY_EVERY);
    setInterval(() => {
      if (state.forecast) safe(renderWeather);
      safe(renderAgenda);
    }, 6e4);
    setInterval(checkVersion, 5 * 6e4);
    setTimeout(checkVersion, 15e3);
    safe(() => {
      const cached2 = loadCachedForecast();
      const { lat, lon } = state.settings.place;
      if (cached2 && cached2.key === `${lat},${lon}`) {
        state.forecast = cached2.forecast;
        state.fetchedAt = cached2.fetchedAt;
      }
      if (state.settings.calendarUrl) {
        const ca = loadCachedAgenda(state.settings.calendarUrl);
        if (ca) {
          state.agenda.events = ca.events;
          state.agenda.at = ca.at;
        }
      }
      state.warnings.json = loadCachedWarnings(state.settings.warnZone);
      state.radar.summary = radarSummary(state.radar.frames, state.settings.place);
    });
    for (const step of [
      () => renderSky(true),
      renderWeather,
      renderAgenda,
      applyAmbient,
      renderNight,
      renderWarnings,
      refreshWeather,
      refreshExtras,
      refreshAgenda,
      refreshWarnings,
      refreshStation,
      refreshHoy,
      refreshRadar,
      setupPhotos,
      keepAwake,
      () => v2 == null ? void 0 : v2.start()
    ]) safe(step);
    window.wallStarted = true;
    markReadyWhenShown();
    if (window.__tvScale && (v3 == null ? void 0 : v3.remote)) safe(() => connectTvApp({
      settings: state.settings,
      remote: v3.remote,
      save: () => {
        saveSettings(state.settings);
        return loadSettings().calendarUrl === state.settings.calendarUrl;
      },
      again: () => {
        safe(refreshAgenda);
        safe(() => {
          var _a2;
          return (_a2 = v2 == null ? void 0 : v2.refreshTasks) == null ? void 0 : _a2.call(v2);
        });
        v3.render();
      }
    }));
  }
  function safe(fn) {
    var _a2;
    try {
      const r2 = fn();
      if (r2 && typeof r2.catch === "function") r2.catch((e) => console.error("Step failed", e));
    } catch (e) {
      console.error("Step failed", e);
      try {
        const list = JSON.parse(localStorage.getItem("ipad-wall:errors") || "[]");
        list.unshift(`${(/* @__PURE__ */ new Date()).toLocaleString("es-ES")} ${(_a2 = e == null ? void 0 : e.message) != null ? _a2 : e}`);
        localStorage.setItem("ipad-wall:errors", JSON.stringify(list.slice(0, 8)));
      } catch {
      }
    }
  }
  start();
})();
