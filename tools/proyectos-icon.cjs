// Draws the icon of Proyectos: the night house with its rooms lit. node tools/proyectos-icon.cjs (needs playwright)
const { chromium } = require('playwright'), fs = require('fs');
const room = (x, y, w, c, i) => `<rect x="${x}" y="${y}" width="${w}" height="92" rx="10" fill="${c}"/>${i}`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#4b6492"/><stop offset=".74" stop-color="#2a4377"/><stop offset=".74" stop-color="#071f44"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#g)"/><path d="M84 212 166 108h180l82 104z" fill="#123274"/><rect x="330" y="86" width="34" height="50" rx="5" fill="#123274"/><rect x="106" y="200" width="300" height="232" rx="10" fill="#0c2557"/>
${room(124, 218, 126, '#ffd36a', '')}${room(262, 218, 126, '#ff8f6b', '')}${room(124, 322, 78, '#4f7fe0', '')}${room(214, 322, 174, '#7fd6e8', '')}
<g fill="none" stroke="#14213d" stroke-width="9" stroke-linecap="round"><path d="M158 264h58M158 246v36M216 246v36"/></g>
<path d="M300 322v62l-38 6zM309 332v56l34 2z" fill="#fff"/><path d="M254 396h98l-16 18h-66z" fill="#e5533b"/></svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 512 } });
  for (const n of [180, 192, 512]) {
    await p.setViewportSize({ width: n, height: n });
    await p.setContent(`<style>body{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg}`);
    fs.writeFileSync(`proyectos/icon-${n}.png`, await p.screenshot());
  }
  await b.close();
})();
