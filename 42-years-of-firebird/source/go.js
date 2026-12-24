// Firebird and Go in 2026: a thirteenth book, drawn with the same kit. Build with: node build.js go
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: firebirdsql (nakagami), fbx, Firebird, layers on top, fixed or released, open, a warning, quiet, ink
const D = { nk: '#2f7f86', fbx: '#6a5a9a', fb: '#e0661c', lay: '#3f6f9a', ok: '#4f8a5f', open: '#c9962c', red: '#b5413a', grey: '#9a9288', ink: '#2a2a2a' };
const meta = {
  dir: 'firebird-go-2026', title: 'Firebird and Go in 2026: firebirdsql and fbx', short: 'Firebird and Go in 2026',
  h1: 'Firebird and Go in 2026: firebirdsql and fbx',
  desc: 'An illustrated tour of a year of Firebird in Go: firebirdsql, the pure Go driver for database/sql that Hajime Nakagami began in 2013, and its ten tagged versions of 2026; fbx, the new driver in the FirebirdSQL organization, ported from pgx by Red Soft; a fair comparison of the two, with the same query written for each; the ORMs, query builders and migration tools on top; Firebird 6 readiness; the numbers on GitHub; and what could not be confirmed.',
  social: [0, 3, 19], last: 0,
};
const SRC = require('./go-sources.js');
// Two pictures, each the owner's own file, embedded as it is (see logos/README.md): only placed and scaled.
const b64 = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', f)).toString('base64');
const IMG = { fb: [b64('ds-firebird-logo.svg'), 1], go: [b64('go-gopher-blue.svg'), 336 / 457] };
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
const plaque = (x, c) => shadow(x + 110, 800, 100, 5) + R(x, 716, 220, 80, '#fbf4e3', 5) + R(x, 716, 220, 10, c, 3);
const C = { plaques: [['firebirdsql, by Hajime Nakagami', 'v0.9.25'], ['fbx, at FirebirdSQL/fbx', 'v0.8.0']],
  text: 'A year of Firebird in Go, read from the repositories, from pkg.go.dev and from the GitHub API on 24 December 2026. Two drivers matter, and both are written entirely in Go: neither needs Firebird’s client library. firebirdsql, which Hajime Nakagami began in August 2013, plugs into Go’s standard database/sql package; after a quiet 2025 it tagged ten versions in 2026, hardened its login and its parsing of what a server sends, and learned the protocols of Firebird 5. fbx is new: a port of the PostgreSQL driver pgx to the Firebird wire protocol, written at Red Soft since August 2025 and moved into the FirebirdSQL organization on GitHub in October 2026, with a pool, typed values, events and a services API of its own. The book follows each release by release, sets the two side by side, looks at what is built on top, counts the numbers, and lists what it could not confirm. Only the benchmark of pages 25 and 26 was run. The publisher of this site has a few commits and two open pull requests in firebirdsql; the second page says how the book deals with that. About twenty-five minutes to read.' };
page('cover', 'Firebird and Go in 2026',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands in the middle on a warm ground, with the blue Go gopher by Renee French beside it. Above them the title Firebird and Go in 2026. Below, two plaques: firebirdsql v0.9.25 and fbx v0.8.0.',
  C.text, [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 420, 400, 250, '#ffc46b', .6) + el(300, 420, 170, 170, '#ffe9b0', '') + shadow(300, 690, 170, 10) + shadow(548, 622, 58, 6) +
    plaque(110, D.nk) + plaque(370, D.fbx) + '</g>' +
    logo('fb', 165, 285, 270) + logo('go', 486, 446, 172) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${Math.min(66, 600 / K.width('Firebird and Go in 2026', 1, K.brush), 600 / K.width(K.tr('Firebird and Go in 2026'), 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird and Go in 2026'))}</text></g>` +
    T(350, 200, 'firebirdsql and fbx, two drivers in pure Go', 24, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, release by release · December 2026', 21, { ...A, c: MUT }) +
    C.plaques.map(([n, v], i) => T(220 + i * 260, 758, v, 26, { ...A, c: '#4a3a34', max: 200 }) + T(220 + i * 260, 784, n, 15.5, { ...A, c: MUT, max: 208 })).join('') +
    T(350, 846, 'The Firebird logo is the Firebird Foundation’s file, shown unchanged.', 18, { ...A, c: MUT }) + T(350, 870, 'The Go gopher was designed by Renee French; CC BY 4.0; shown unchanged.', 18, { ...A, c: MUT }) + T(350, 894, 'An independent page; no project or person named here endorses it.', 18, { ...A, c: MUT }) +
    T(350, 940, 'Read from the repositories and pkg.go.dev on 24 December 2026', 22, { ...A, c: '#4a3a34' }));

// commits in each month of 2026 on the default branch, by author date, counted from clones on 24 December 2026
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months = a => a.map((n, i) => [MONTHS[i], n, String(n)]);
const M = { nk: months([0, 19, 47, 14, 23, 10, 0, 3, 5, 23, 11, 11]), fbx: months([21, 63, 63, 47, 61, 134, 68, 81, 106, 73, 100, 27]) };
const tools = { page, sheet, pages, SRC, meta, D, logo, IMG, M };
for (const f of ['./go-pages.js', './go-pages2.js', './go-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
