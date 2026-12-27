// Firebird ODBC in 2026 and the future: an eleventh book, drawn with the same kit. Build with: node build.js odbc
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: the driver (merged on master), Firebird, released or done, open proposal, stated plan, this book's reading, other drivers, people, quiet, broken
const D = { drv: '#2f7f86', fb: '#e0661c', ok: '#4f8a5f', open: '#c9962c', plan: '#3f6f9a', read: '#9a9288', other: '#6a5a9a', who: '#3f8a8a', grey: '#9a9288', red: '#b5413a', app: '#8a5a3a', ink: '#2a2a2a' };
const meta = {
  dir: 'firebird-odbc-2026', title: 'Firebird ODBC in 2026 and the Future: The Driver, Release by Release', short: 'Firebird ODBC in 2026 and the future',
  h1: 'Firebird ODBC in 2026 and the future: the driver, release by release',
  desc: 'An illustrated tour of a year in the official Firebird ODBC driver: version 3.5.0 of 27 December and its five release candidates, the new tests, CMake build, CI and MSI installers, the bugs fixed, who did the work, the seventy-nine pull requests merged in six days of December, and what is still open and planned, Firebird 6, the tools that use ODBC, and what could not be confirmed.',
  social: [0, 4, 16], last: 0,
};
const SRC = require('./odbc-sources.js');
// ODBC has no logo of its own and neither has the driver; the one logo in this book is the Firebird Project's own file, embedded as it is (see logos/README.md): only placed and scaled.
const IMG = { fb: ['data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', 'ds-firebird-logo.svg')).toString('base64'), 1] };
// logo(kind, x, y, height): x and y are the top left corner; it goes with the words of a panel, outside the ink filter
const logo = (k, x, y, h) => `<image href="${IMG[k][0]}" x="${x}" y="${y}" width="${(h * IMG[k][1]).toFixed(1)}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => { if (!SRC[k]) throw new Error('no source ' + k); return SRC[k]; }), art: art() });
// a short panel heading may grow to 320 wide in a translation; the shared cap() keeps a translation as narrow as the English and shrinks it
function shortCap(t, max) {
  const size = 21, room = 320;
  if (K.tr(t) === t || t.includes('\n') || K.width(t, size) >= room) return K.cap(12, 12, t, max);
  const L = K.wrap(t, size, room / .97), lh = size * 1.12, w = Math.max(...L.map(l => K.width(l, size))) + 22, h = L.length * lh + 13;
  return `<rect x="12" y="12" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="#fbf4e3" stroke="#8a7158" stroke-width="1"/>` + L.map((l, i) => K.T(23, (17 + size * .88 + i * lh).toFixed(1), l, size)).join('');
}
// a page of stacked panels: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheet = (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.cap = (t, max = 590) => { s.w(shortCap(t, max)); return s; }; s.logo = (k, lx, ly, lh) => s.w(logo(k, lx, ly, lh)); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});

/* ---------- cover ---------- */
const plaque = (x, c) => shadow(x + 90, 800, 80, 5) + R(x, 716, 180, 80, '#fbf4e3', 5) + R(x, 716, 180, 10, c, 3);
page('cover', 'Firebird ODBC in 2026 and the future',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands large in the middle on a warm ground. Above it the title Firebird ODBC in 2026 and the words and the future. Below it three plaques: 3.0.1, the release of July 2025; 3.5.0, the release of 27 December 2026; and master, at 920 commits.',
  'A year in the official Firebird ODBC driver, the library that lets Excel, Power BI, LibreOffice, Python, PHP and any other ODBC program reach a Firebird database, read from its repository on 27 December 2026: five release candidates and the release of version 3.5.0, a new test suite, build and installer, the bugs fixed, seven months without a merge, then six days of December in which seventy-nine pull requests were merged, four more candidates were published and 3.5.0 was released, and what is still open and planned, each marked as such. About twenty minutes to read.', [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 480, 400, 270, '#ffc46b', .6) + el(350, 480, 205, 205, '#ffe9b0', '') + shadow(350, 672, 150, 12) +
    plaque(60, D.ok) + plaque(260, D.ok) + plaque(460, D.drv) + '</g>' +
    logo('fb', 200, 330, 300) +
    `<g class="brush" text-anchor="middle"><text x="350" y="130" font-size="${(560 / K.width('Firebird ODBC in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird ODBC in 2026'))}</text></g>` +
    T(350, 188, 'and the future', 38, { ...A, c: '#7d1f1a' }) +
    T(350, 236, 'the official ODBC driver for the Firebird database', 25, { ...A, c: '#4a3a34' }) + T(350, 270, 'what changed, and what is planned · December 2026', 21, { ...A, c: MUT }) +
    T(150, 760, '3.0.1', 30, { ...A, c: '#4a3a34' }) + T(150, 784, 'released, July 2025', 16, { ...A, c: MUT }) +
    T(350, 760, '3.5.0', 30, { ...A, c: '#4a3a34' }) + T(350, 784, 'released, 27 Dec 2026', 16, { ...A, c: MUT }) +
    T(550, 760, 'master', 30, { ...A, c: '#4a3a34' }) + T(550, 784, '920 commits, 369 in 2026', 14.5, { ...A, c: MUT }) +
    T(350, 868, 'The driver has no logo of its own: this is the Firebird logo.', 19, { ...A, c: MUT }) +
    T(350, 934, 'FirebirdSQL/firebird-odbc-driver, read on 27 December 2026', 21, { ...A, c: '#4a3a34' }));

const tools = { page, sheet, pages, SRC, meta, D, logo, IMG };
for (const f of ['./odbc-pages.js', './odbc-pages2.js', './odbc-pages3.js', './odbc-pages4.js']) require(f)(tools);

// back cover: closes the book on an even page; every string on it is used elsewhere in the book
page('back', 'Firebird ODBC in 2026 and the future',
  'The driver has no logo of its own: this is the Firebird logo.',
  'Nothing was built, installed or run for this book.',
  ['repo', 'fblogos', 'logosrc'],
  () => '<g filter="url(#ink)">' + wash(350, 440, 330, 230, '#ffc46b', .5) + el(350, 440, 170, 170, '#ffe9b0', '') + shadow(350, 600, 125, 10) + '</g>' +
    logo('fb', 225, 315, 250) +
    T(350, 690, 'The driver has no logo of its own: this is the Firebird logo.', 19, { ...A, c: MUT }) +
    T(350, 770, 'Nothing was built, installed or run for this book.', 23, { ...A, c: '#4a3a34', max: 600 }) +
    T(350, 804, 'It reads the source, the tests and what people wrote.', 19, { ...A, c: MUT, max: 600 }) +
    T(350, 880, 'FirebirdSQL/firebird-odbc-driver, read on 27 December 2026', 21, { ...A, c: '#4a3a34' }));
if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
// French sets a space before a semicolon, also between two bare numbers such as 279; 25
if (process.env.BOOK_LANG === 'fr') pages.forEach(pg => { pg.art = pg.art.replace(/>(\d[\d\u00a0 ]*); (\d+)</g, '>$1\u00a0; $2<'); });
module.exports = { pages, warnings: K.warnings, meta };
