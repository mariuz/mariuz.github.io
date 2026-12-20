// Firebird and Python in 2026: a ninth book, drawn with the same kit. Build with: node build.js python
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: firebird-driver (native client), firebirdsql (pure Python), SQLAlchemy, Django, Firebird, released or done, open, Python, people, quiet, broken
const D = { nat: '#3f6f9a', pure: '#2f7f86', sa: '#6a5a9a', dj: '#3f7a5a', fb: '#e0661c', ok: '#4f8a5f', open: '#c9962c', py: '#3a6f9f', who: '#3f8a8a', grey: '#9a9288', red: '#b5413a', ink: '#2a2a2a' };
const meta = {
  dir: 'firebird-python-2026', title: 'Firebird and Python in 2026: The Drivers, Django and SQLAlchemy', short: 'Firebird and Python in 2026',
  h1: 'Firebird and Python in 2026: the drivers, Django and SQLAlchemy',
  desc: 'An illustrated tour of a year of Firebird in Python: firebird-driver, the official driver built on the client library; firebirdsql, the driver written in pure Python; the SQLAlchemy dialect; the Django backends; the releases with their dates, what each supports of Firebird 3 to 6, a fair comparison of the two approaches, the numbers on GitHub, and what is still open.',
  social: [0, 3, 11], last: 0,
};
const SRC = require('./python-sources.js');
// Two logos, each the owner's own file, embedded as it is (see logos/README.md): only placed and scaled.
const b64 = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', f)).toString('base64');
const IMG = { fb: [b64('ds-firebird-logo.svg'), 1], py: [b64('python-logo-generic.svg'), 388.84 / 115.02] };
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
const C = { plaques: [['firebird-driver', '2.1.2'], ['firebirdsql', '1.5.1'], ['sqlalchemy-firebird', '2.2.0'], ['django-firebird', '5.1.1']],
  text: 'A year of Firebird in Python, read from the repositories and from PyPI on 20 December 2026: the official firebird-driver and its four releases, the pure Python firebirdsql and its eight, the SQLAlchemy dialect that came back after twenty-eight months, the Django backend that jumped from Django 2.2 to 6.1 in two days, a side by side comparison of the two drivers, which versions of Python and Firebird go together, the numbers on GitHub, and the list of what is open or not known. About twenty minutes to read.' };
page('cover', 'Firebird and Python in 2026',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands in the middle on a warm ground, and under it the official Python logo, two interlocked snakes in blue and yellow beside the word python. Above them the title Firebird and Python in 2026. Below them four plaques with the names and latest versions of four packages: firebird-driver, firebirdsql, sqlalchemy-firebird and django-firebird.',
  C.text, [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 420, 400, 250, '#ffc46b', .6) + el(350, 400, 170, 170, '#ffe9b0', '') + shadow(350, 690, 170, 10) +
    R(196, 594, 308, 92, '#fffdf7', 6) +
    plaque(40, D.nat) + plaque(202, D.pure) + plaque(364, D.sa) + plaque(526, D.dj) + '</g>' +
    logo('fb', 225, 270, 250) + logo('py', 248.6, 610, 60) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${(600 / K.width('Firebird and Python in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird and Python in 2026'))}</text></g>` +
    T(350, 200, 'the drivers, Django and SQLAlchemy', 26, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, package by package · December 2026', 21, { ...A, c: MUT }) +
    C.plaques.map(([n, v], i) => T(108 + i * 162, 758, v, 26, { ...A, c: '#4a3a34', max: 124 }) + T(108 + i * 162, 784, n, 15, { ...A, c: MUT, max: 128 })).join('') +
    T(350, 868, 'Both logos are their owners’ own files, shown unchanged.', 19, { ...A, c: MUT }) + T(350, 894, 'An independent page; neither project endorses it.', 19, { ...A, c: MUT }) +
    T(350, 940, 'Read from the repositories and PyPI on 20 December 2026', 22, { ...A, c: '#4a3a34' }));

// commits on the default branch in each month of 2026, counted from the GitHub API on 20 December 2026
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months = a => a.map((n, i) => [MONTHS[i], n, i === 11 ? n + ', to the 20th' : String(n)]);
const M = { drv: months([2, 0, 0, 10, 5, 0, 0, 0, 0, 45, 1, 3]), pfs: months([8, 6, 0, 19, 5, 5, 0, 0, 9, 57, 5, 0]) };
const tools = { page, sheet, pages, SRC, meta, D, logo, IMG, M };
for (const f of ['./python-pages.js', './python-pages2.js', './python-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
