// Firebird and .NET in 2026: a sixth book, drawn with the same kit. Build with: node build.js dotnet
const fs = require('fs'), path = require('path');
const { K, X, W, A, MUT, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, bird, db, P, shadow } = K;
// layer colours: the ADO.NET provider, the EF Core provider, EF6, Firebird, released, open, .NET itself
const D = { ado: '#3f6f9a', ef: '#6a5a9a', ef6: '#9a9288', fb: '#c9502c', ok: '#4f8a5f', open: '#c9962c', red: '#b5413a', net: '#5a4a8a', grey: '#9a9288' };
const meta = {
  dir: 'firebird-dotnet-2026', title: 'Firebird and .NET in 2026: The ADO.NET Provider and the Entity Framework Core Provider, Release by Release', short: 'Firebird and .NET in 2026',
  h1: 'Firebird and .NET in 2026: the ADO.NET provider and the Entity Framework Core provider, release by release',
  desc: 'An illustrated tour of a year in the Firebird .NET provider: Entity Framework Core providers 13 and 14, what is merged for FirebirdClient 11, the dated releases, the pull requests with their numbers and authors, and what is still open.',
  social: [0, 4, 6], last: 0,
};
const SRC = require('./dotnet-sources.js');
// The Firebird logo is the project's own file, embedded as it is (see logos/README.md): only placed and scaled, never redrawn or recoloured.
const FB = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', 'ds-firebird-logo.svg')).toString('base64');
// logo(x, y, height): x and y are the top left corner; it goes with the words of a panel, outside the ink filter
const logo = (x, y, h) => `<image href="${FB}" x="${x}" y="${y}" width="${h}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => { if (!SRC[k]) throw new Error('no source ' + k); return SRC[k]; }), art: art() });
// a page of stacked panels: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheet = (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.bird = (bx, by, sc = .5) => s.w(logo(bx + 12 * sc, by + 8 * sc, 180 * sc)); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});

/* ---------- cover ---------- */
const slab = (x, y, w, h, c, t, size) => shadow(x + w / 2, y + h + 4, w * .48, 7) + R(x, y, w, h, c, 6) + `<rect x="${x + 8}" y="${y + 6}" width="${w - 16}" height="${h * .3}" rx="4" fill="#fff" opacity=".12"/>`;
page('cover', 'Firebird and .NET in 2026',
  'Cover: three layers stacked on a warm ground. On top a purple slab marked Entity Framework Core provider, under it a blue slab marked ADO.NET provider, and at the bottom an orange database cylinder marked Firebird. The official Firebird logo, an orange phoenix in a ring, stands beside the stack.',
  'A year in the Firebird .NET provider, read from its repository and from NuGet on 19 December 2026: two releases of the Entity Framework Core provider, 13.0.0 for EF Core 10 and 14.0.0 for EF Core 11; an ADO.NET provider whose next major version is still being built on master; the pull requests with their numbers and authors; and the list of what is open. About twenty minutes to read.', [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 620, 420, 300, '#ffc46b', .6) + el(350, 650, 260, 250, '#ffe09a', '') +
    slab(96, 330, 330, 92, D.ef) + slab(96, 446, 330, 92, D.ado) + K.arrow(261, 424, 261, 444, '#4a3a34', 7) + K.arrow(261, 540, 261, 566, '#4a3a34', 7) +
    at(166, 570, 1, db(190, 250, D.fb, 'Firebird', 44, '#fff')) + '</g>' + logo(446, 452, 190) +
    `<g class="brush" text-anchor="middle"><text x="350" y="132" font-size="${(600 / K.width('Firebird and .NET in 2026', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">${K.esc(K.tr('Firebird and .NET in 2026'))}</text></g>` +
    T(350, 190, 'the ADO.NET provider and the Entity Framework Core provider', 23, { ...A, c: '#4a3a34' }) + T(350, 224, 'what changed, release by release · December 2026', 21, { ...A, c: MUT }) +
    T(261, 370, 'Entity Framework Core', 26, { ...A, c: '#fff' }) + T(261, 400, 'provider', 22, { ...A, c: '#fff', max: 300 }) + T(261, 486, 'ADO.NET provider', 26, { ...A, c: '#fff' }) + T(261, 516, 'FirebirdClient', 22, { ...A, c: '#fff' }) +
    T(350, 934, 'FirebirdSQL/NETProvider, read on 19 December 2026', 22, { ...A, c: '#4a3a34' }));

const tools = { page, sheet, pages, SRC, meta, D, logo };
for (const f of ['./dotnet-pages.js', './dotnet-pages2.js']) require(f)(tools);
require('./stats-pages.js')('dotnet', { page, SRC, pages });

if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
