// Firebird and PHP in 2026: a tenth book, drawn with the same kit. Build with: node build.js php
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, P, shadow } = K;
// colours: pdo_firebird (inside PHP), php-firebird (the ibase extension), PHP itself, Firebird, layers on top, fixed or released, open, security, quiet, ink
const D = { pdo: '#4f5b93', ib: '#2f7f86', php: '#777bb4', fb: '#e0661c', lay: '#8a5a8a', ok: '#4f8a5f', open: '#c9962c', red: '#b5413a', grey: '#9a9288', ink: '#2a2a2a' };
const meta = {
  dir: 'firebird-php-2026', title: 'Firebird and PHP in 2026: pdo_firebird and php-firebird', short: 'Firebird and PHP in 2026',
  h1: 'Firebird and PHP in 2026: pdo_firebird and php-firebird',
  desc: 'An illustrated tour of a year of Firebird in PHP: pdo_firebird, the PDO driver that ships inside PHP, release by release from PHP 8.2 to 8.6; php-firebird, the ibase extension kept at FirebirdSQL, and its release 6.1.1; a fair comparison of the two; the Laravel, Doctrine and ADOdb layers on top; the numbers on GitHub; and what is open or could not be confirmed.',
  social: [0, 3, 13], last: 0,
};
const SRC = require('./php-sources.js');
// Two logos, each the owner's own file, embedded as it is (see logos/README.md): only placed and scaled.
const b64 = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', f)).toString('base64');
const IMG = { fb: [b64('ds-firebird-logo.svg'), 1], php: [b64('php-logo.svg'), 711.20123 / 383.5975] };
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
const C = { plaques: [['PHP', '8.6.1'], ['pdo_firebird', 'in PHP 8.6'], ['php-firebird', '6.1.1'], ['Firebird', '3, 4 and 5']],
  text: 'A year of Firebird in PHP, read from the repositories, from php.net and from the GitHub API on 20 December 2026. Two drivers reach Firebird from PHP. pdo_firebird ships inside PHP itself: it gained no feature in PHP 8.6, and seven fixes during the year, two of them security fixes. php-firebird, the old ibase extension kept at FirebirdSQL, made its first final release since December 2022, version 6.1.1, on 1 December. The book follows both release by release, compares them fairly, looks at the Laravel, Doctrine and ADOdb layers on top, counts the numbers on GitHub, and lists what is open and what it could not confirm. About twenty minutes to read.' };
page('cover', 'Firebird and PHP in 2026',
  'Cover: the official Firebird logo, an orange phoenix in a ring, stands in the middle on a warm ground, and under it the official PHP logo, the letters php in a violet oval. Above them the title Firebird and PHP in 2026. Below them four plaques: PHP 8.6.1, pdo_firebird in PHP 8.6, php-firebird 6.1.1, and Firebird 3, 4 and 5.',
  C.text, [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 420, 400, 250, '#ffc46b', .6) + el(350, 400, 170, 170, '#ffe9b0', '') + shadow(350, 690, 170, 10) +
    plaque(40, D.php) + plaque(202, D.pdo) + plaque(364, D.ib) + plaque(526, D.fb) + '</g>' +
    logo('fb', 225, 262, 250) + logo('php', 350 - 84 * IMG.php[1] / 2, 590, 84) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${(600 / K.width('Firebird and PHP in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird and PHP in 2026'))}</text></g>` +
    T(350, 200, 'pdo_firebird and php-firebird', 26, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, release by release · December 2026', 21, { ...A, c: MUT }) +
    C.plaques.map(([n, v], i) => T(108 + i * 162, 758, v, 24, { ...A, c: '#4a3a34', max: 124 }) + T(108 + i * 162, 784, n, 16, { ...A, c: MUT, max: 128 })).join('') +
    T(350, 868, 'Both logos are their owners’ own files, shown unchanged.', 19, { ...A, c: MUT }) + T(350, 894, 'An independent page; neither project endorses it.', 19, { ...A, c: MUT }) +
    T(350, 940, 'Read from the repositories and php.net on 20 December 2026', 22, { ...A, c: '#4a3a34' }));

// commits in each month of 2026, counted from clones on 20 December 2026:
// php-firebird on master; pdo_firebird = commits on php-src master that touch ext/pdo_firebird, merge commits left out
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months = a => a.map((n, i) => [MONTHS[i], n, i === 11 ? n + ', to the 20th' : String(n)]);
const M = { ib: months([0, 0, 17, 2, 39, 0, 0, 0, 0, 0, 82, 6]), pdo: months([1, 0, 3, 3, 1, 1, 0, 0, 1, 2, 4, 2]) };
const tools = { page, sheet, pages, SRC, meta, D, logo, IMG, M };
for (const f of ['./php-pages.js', './php-pages2.js', './php-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
