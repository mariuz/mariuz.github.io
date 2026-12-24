// Firebird and Node.js in 2026: a twelfth book, drawn with the same kit. Build with: node build.js nodejs
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: node-firebird (pure JavaScript), node-firebird-drivers through the client library, its wire driver, firebird-wasm,
// Firebird, layers on top, fixed or released, open, a warning, quiet, ink
const D = { nf: '#4f8a4a', nat: '#3f6f9a', wire: '#2f7f86', wasm: '#654ff0', fb: '#e0661c', lay: '#8a5a8a', ok: '#4f8a5f', open: '#c9962c', red: '#b5413a', grey: '#9a9288', ink: '#2a2a2a' };
const meta = {
  dir: 'firebird-nodejs-2026', title: 'Firebird and Node.js in 2026: node-firebird, node-firebird-drivers and firebird-wasm', short: 'Firebird and Node.js in 2026',
  h1: 'Firebird and Node.js in 2026: node-firebird, node-firebird-drivers and firebird-wasm',
  desc: 'An illustrated tour of a year of Firebird in Node.js: node-firebird, the pure JavaScript driver, and its 53 versions of 2026; node-firebird-drivers, the client library driver that gained a pure wire-protocol backend in May; a fair comparison of the two roads and the two projects; a benchmark of the three drivers, run for the book; firebird-wasm, the Firebird engine compiled to WebAssembly; the ORMs and query builders on top; Firebird 6 readiness; the numbers on GitHub and npm; and what could not be confirmed.',
  social: [0, 3, 16], last: 0,
};
const SRC = require('./nodejs-sources.js');
// Two logos, each the owner's own file, embedded as it is (see logos/README.md): only placed and scaled.
const b64 = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', f)).toString('base64');
const IMG = { fb: [b64('ds-firebird-logo.svg'), 1], wasm: [b64('web-assembly-logo.svg'), 302.69 / 157.03] };
// logo(kind, x, y, height): x and y are the top left corner; it goes with the words of a panel, outside the ink filter
const logo = (k, x, y, h) => `<image href="${IMG[k][0]}" x="${x}" y="${y}" width="${(h * IMG[k][1]).toFixed(1)}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => { if (!SRC[k]) throw new Error('no source ' + k); return SRC[k]; }), art: art() });
// a page of stacked panels: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheet = (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.logo = (k, lx, ly, lh) => s.w(logo(k, lx, ly, lh)); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});

/* ---------- cover ---------- */
const plaque = (x, c) => shadow(x + 68, 800, 62, 5) + R(x, 716, 136, 80, '#fbf4e3', 5) + R(x, 716, 136, 10, c, 3);
const C = { plaques: [['node-firebird', '2.28.0'], ['driver-native', '3.7.1'], ['driver-wire', '0.0.1-beta.4'], ['firebird-wasm', '1.0.3']],
  text: 'A year of Firebird in Node.js, read from the repositories, from npm and from the GitHub API on 24 December 2026. Three things reach Firebird from JavaScript. node-firebird, the pure JavaScript driver, woke from a year without a release and published 53 versions, from 1.1.10 to 2.28.0, learning the protocols of Firebird 3, 4, 5 and 6 on the way. node-firebird-drivers, the family built on Firebird’s own client library, gained a second backend in May that speaks the wire protocol itself. And firebird-wasm puts the engine inside the JavaScript process, with no server at all. The book follows each release by release, compares the roads and the projects, looks at the layers on top, counts the numbers, and lists what it could not confirm. The publisher of this site maintains one of these projects and wrote another; the second page says how the book deals with that. About twenty-five minutes to read.' };
page('cover', 'Firebird and Node.js in 2026',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands in the middle on a warm ground. Above it the title Firebird and Node.js in 2026. Below it four plaques: node-firebird 2.28.0, driver-native 3.7.1, driver-wire 0.0.1-beta.4 and firebird-wasm 1.0.3.',
  C.text, [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 420, 400, 250, '#ffc46b', .6) + el(350, 420, 170, 170, '#ffe9b0', '') + shadow(350, 690, 170, 10) +
    plaque(40, D.nf) + plaque(202, D.nat) + plaque(364, D.wire) + plaque(526, D.wasm) + '</g>' +
    logo('fb', 215, 285, 270) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${Math.min(600 / K.width('Firebird and Node.js in 2026', 1, K.brush), 600 / K.width(K.tr('Firebird and Node.js in 2026'), 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird and Node.js in 2026'))}</text></g>` +
    T(350, 200, 'node-firebird, node-firebird-drivers and firebird-wasm', 24, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, release by release · December 2026', 21, { ...A, c: MUT }) +
    C.plaques.map(([n, v], i) => T(108 + i * 162, 758, v, v.length > 8 ? 19 : 24, { ...A, c: '#4a3a34', max: 124 }) + T(108 + i * 162, 784, n, 16, { ...A, c: MUT, max: 128 })).join('') +
    T(350, 868, 'The Firebird logo is the Firebird Foundation’s file, shown unchanged.', 19, { ...A, c: MUT }) + T(350, 894, 'An independent page; no project named here endorses it.', 19, { ...A, c: MUT }) +
    T(350, 940, 'Read from the repositories and npm on 24 December 2026', 22, { ...A, c: '#4a3a34' }));

// commits in each month of 2026 on the default branch, by author date, counted from clones on 24 December 2026
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months = a => a.map((n, i) => [MONTHS[i], n, String(n)]);
const M = { nf: months([4, 223, 11, 14, 55, 35, 80, 22, 42, 12, 6, 56]), nfd: months([5, 17, 0, 43, 4, 7, 1, 10, 0, 1, 0, 1]) };
const tools = { page, sheet, pages, SRC, meta, D, logo, IMG, M };
for (const f of ['./nodejs-pages.js', './nodejs-pages2.js', './nodejs-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
