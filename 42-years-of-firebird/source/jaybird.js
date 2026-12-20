// Jaybird in 2026: an eighth book, drawn with the same kit. Build with: node build.js jaybird
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: Jaybird 7 (master), Jaybird 6, Jaybird 5, Firebird, released or done, open, Java, people, quiet, broken
const D = { v7: '#2f7f86', v6: '#3f6f9a', v5: '#6a5a9a', fb: '#e0661c', ok: '#4f8a5f', open: '#c9962c', java: '#8a5a3a', who: '#3f8a8a', grey: '#9a9288', red: '#b5413a', ink: '#2a2a2a' };
const meta = {
  dir: 'jaybird-2026', title: 'Jaybird in 2026: The Firebird JDBC Driver, Branch by Branch', short: 'Jaybird in 2026',
  h1: 'Jaybird in 2026: the Firebird JDBC driver, branch by branch',
  desc: 'An illustrated tour of a year in Jaybird, the JDBC driver for the Firebird database: seven maintenance releases of Jaybird 5 and 6, JDBC 4.5 and Java 26 support, what is merged for Jaybird 7, the design proposals, the issues with their numbers and authors, how it is tested, and what is still open.',
  social: [0, 3, 13], last: 0,
};
const SRC = require('./jaybird-sources.js');
// Jaybird has no logo of its own; the one logo in this book is the Firebird Project's own file, embedded as it is (see logos/README.md): only placed and scaled.
const IMG = { fb: ['data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', 'ds-firebird-logo.svg')).toString('base64'), 1] };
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
const plaque = (x, c, v, d) => shadow(x + 90, 800, 80, 5) + R(x, 716, 180, 80, '#fbf4e3', 5) + R(x, 716, 180, 10, c, 3);
page('cover', 'Jaybird in 2026',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands large in the middle on a warm ground. Above it the title Jaybird in 2026 and the words the JDBC driver for the Firebird database. Below it three plaques with version numbers: 5.0.13, 6.0.7 and 7.0.0-SNAPSHOT.',
  'A year in Jaybird, the JDBC driver that connects Java programs to the Firebird database, read from its repository on 20 December 2026: seven maintenance releases on two branches, support for JDBC 4.5 and Java 26, a thread-safe cancel, what is merged for Jaybird 7 and what is not, seven design proposals, the issues with their numbers and authors, and the list of what is open. About twenty minutes to read.', [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 470, 400, 280, '#ffc46b', .6) + el(350, 470, 215, 215, '#ffe9b0', '') + shadow(350, 668, 150, 12) +
    plaque(60, D.v5) + plaque(260, D.v6) + plaque(460, D.v7) + '</g>' +
    logo('fb', 190, 310, 320) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${(520 / K.width('Jaybird in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Jaybird in 2026'))}</text></g>` +
    T(350, 200, 'the JDBC driver for the Firebird database', 26, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, branch by branch · December 2026', 21, { ...A, c: MUT }) +
    T(150, 760, '5.0.13', 30, { ...A, c: '#4a3a34' }) + T(150, 784, 'Java 8 and 11', 17, { ...A, c: MUT }) +
    T(350, 760, '6.0.7', 30, { ...A, c: '#4a3a34' }) + T(350, 784, 'Java 17 and higher', 17, { ...A, c: MUT }) +
    T(550, 758, '7.0.0-SNAPSHOT', 21, { ...A, c: '#4a3a34' }) + T(550, 784, 'in development', 17, { ...A, c: MUT }) +
    T(350, 868, 'Jaybird has no logo of its own: this is the Firebird logo.', 19, { ...A, c: MUT }) +
    T(350, 934, 'FirebirdSQL/jaybird, read on 20 December 2026', 22, { ...A, c: '#4a3a34' }));

const tools = { page, sheet, pages, SRC, meta, D, logo, IMG };
for (const f of ['./jaybird-pages.js', './jaybird-pages2.js', './jaybird-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
