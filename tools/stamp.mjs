// Gives every JS/CSS file a version query so a reload never mixes old and new files
// (GitHub Pages lets browsers cache files for 10 minutes). Run before each push:
//   node tools/stamp.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

let v;
try { v = execSync('git rev-parse --short HEAD').toString().trim() + '-' + Date.now().toString(36); }
catch { v = Date.now().toString(36); }

const files = readdirSync('js').filter((f) => f.endsWith('.js')).sort();
const map = { imports: Object.fromEntries(files.map((f) => [`./js/${f}`, `./js/${f}?v=${v}`])) };
const block = `<!-- stamp -->
  <script type="importmap">${JSON.stringify(map)}</script>
  <link rel="stylesheet" href="css/app.css?v=${v}">
  <!-- /stamp -->`;

let html = readFileSync('index.html', 'utf8');
if (html.includes('<!-- stamp -->')) html = html.replace(/<!-- stamp -->[\s\S]*?<!-- \/stamp -->/, block);
else html = html.replace(/<link rel="stylesheet" href="css\/app\.css[^"]*">/, block);
html = html.replace(/<script type="module" src="js\/app\.js[^"]*"><\/script>/, `<script type="module" src="js/app.js?v=${v}"></script>`);
html = html.replace(/<meta name="app-version" content="[^"]*">/, `<meta name="app-version" content="${v}">`);
writeFileSync('index.html', html);
writeFileSync('version.json', JSON.stringify({ v }) + '\n');
console.log('stamped', v);
