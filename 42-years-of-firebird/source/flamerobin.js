// FlameRobin in 2026: a seventh book, drawn with the same kit. Build with: node build.js flamerobin
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, db, P, shadow } = K;
// colours: FlameRobin itself, Firebird, released or done, open, the engine layer, build and CI, people, quiet
const D = { fr: '#c8322a', fb: '#e0661c', ok: '#4f8a5f', open: '#c9962c', eng: '#3f6f9a', ci: '#6a5a9a', who: '#3f8a8a', grey: '#9a9288', red: '#b5413a', ink: '#2a2a2a' };
const meta = {
  dir: 'flamerobin-2026', title: 'FlameRobin in 2026: The Firebird Administration Tool, Release by Release', short: 'FlameRobin in 2026',
  h1: 'FlameRobin in 2026: the Firebird administration tool, release by release',
  desc: 'An illustrated tour of a year in FlameRobin, the open-source administration tool for the Firebird database: version 1.0.0 after twenty-one years, a new engine layer, Firebird 4, 5 and 6 support, 115 releases, the pull requests with their numbers and authors, and what is still open.',
  social: [0, 5, 9], last: 0,
};
const SRC = require('./flamerobin-sources.js');
// The two logos are the projects' own files, embedded as they are (see logos/README.md): only placed and scaled, never redrawn or recoloured.
const uri = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', f)).toString('base64');
const IMG = { fr: [uri('flamerobin.svg'), 135.586 / 176.174], fb: [uri('ds-firebird-logo.svg'), 1] };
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
page('cover', 'FlameRobin in 2026',
  'Cover: the FlameRobin logo, a red bird with a black head and a yellow flame, stands large in the middle on a warm ground. Below it a small official Firebird logo, an orange phoenix in a ring, with the words the administration tool for the Firebird database.',
  'A year in FlameRobin, the open-source administration tool for the Firebird database, read from its repository on 20 December 2026: version 1.0.0 after twenty-one years of 0.x, then calendar versions and 111 more releases; the old database library replaced by a new one; support for Firebird 4, 5 and 6; the pull requests with their numbers and authors; and the list of what is open. About twenty minutes to read.', [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 560, 400, 300, '#ffc46b', .6) + el(350, 560, 250, 250, '#ffe9b0', '') + shadow(350, 740, 150, 12) + '</g>' +
    logo('fr', 350 - 380 * IMG.fr[1] / 2, 360, 380) + logo('fb', 150, 800, 86) +
    `<g class="brush" text-anchor="middle"><text x="350" y="140" font-size="${(560 / K.width('FlameRobin in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('FlameRobin in 2026'))}</text></g>` +
    T(350, 200, 'the administration tool for the Firebird database', 25, { ...A, c: '#4a3a34' }) + T(350, 236, 'what changed, release by release · December 2026', 21, { ...A, c: MUT }) +
    T(258, 838, 'made for Firebird,', 24, { c: '#4a3a34' }) + T(258, 868, 'versions 2.5 to 6', 22, { c: MUT }) +
    T(350, 934, 'mariuz/flamerobin, read on 20 December 2026', 22, { ...A, c: '#4a3a34' }));

const tools = { page, sheet, pages, SRC, meta, D, logo, IMG };
for (const f of ['./flamerobin-pages.js', './flamerobin-pages2.js', './flamerobin-pages3.js']) require(f)(tools);

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
