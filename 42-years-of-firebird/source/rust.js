// Firebird in Rust: a fifth book, drawn with the same kit. Build with: node build.js rust
const { K, X, W, A, MUT, C, crab, scene, tints } = require('./rust-kit.js');
const { T, at, el, R, wash, bird, db, P, shadow, line, tone, check } = K;
const meta = {
  dir: 'firebird-in-rust', title: 'Firebird in Rust: The fire-crab Conversion, Its Milestones, Its Status and What Comes Next', short: 'Firebird in Rust',
  h1: 'Firebird in Rust: the fire-crab conversion, its milestones, its status and what comes next',
  desc: 'An illustrated tour of fire-crab, the incremental conversion of the Firebird database engine from C++ to Rust: how it is tested against the real engine, what was converted when, where C++ and Rust call each other, how it compares with other database ports to Rust, and what is planned for QA and benchmarks.',
  social: [0, 16, 33], last: 0,
};
const SRC = require('./rust-sources.js');
// The two logos are the projects' own files, embedded as they are (see logos/firebird-in-rust.md): only placed and scaled, never redrawn or recoloured.
const uri = f => 'data:image/svg+xml;base64,' + require('fs').readFileSync(require('path').join(__dirname, 'logos', f)).toString('base64');
const logo = (f, x, y, h) => `<image href="${uri(f)}" x="${x}" y="${y}" width="${h}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => { if (!SRC[k]) throw new Error('no source ' + k); return SRC[k]; }), art: art() });
// a page of stacked panels: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheet = (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});

/* ---------- cover ---------- */
page('cover', 'Firebird in Rust',
  'Cover: two database cylinders side by side on a warm ground. The left one is blue-grey and marked C++, with the official Firebird logo above it, an orange phoenix in a ring; the right one is rust-coloured and marked Rust, with the official Rust logo above it, a black letter R inside a gear. An arrow runs from the first to the second.',
  'The story of fire-crab, a conversion of the Firebird database engine from C++ to Rust that is checked against the real engine at every step: how it works, what was converted when, where it stands on 20 December 2026, how the two languages call each other, how other databases have gone to Rust, and what is planned next. About twenty-five minutes to read.', [],
  () => `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 620, 420, 300, '#ffc46b', .6) + el(350, 650, 250, 250, '#ffe09a', '') +
    at(92, 560, 1, db(190, 330, C.cpp, 'C++', 62, '#fff')) + at(418, 560, 1, db(190, 330, C.rust, 'Rust', 62, '#fff')) +
    K.arrow(296, 726, 404, 726, '#4a3a34', 9) + '</g>' + logo('ds-firebird-logo.svg', 87, 352, 200) + logo('rust-logo.svg', 431, 386, 164) +
    `<g class="brush" text-anchor="middle"><text x="350" y="132" font-size="${(580 / K.width('Firebird in Rust', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">Firebird in Rust</text></g>` +
    T(350, 190, 'the fire-crab conversion, checked against the real engine', 28, { ...A, c: '#4a3a34' }) + T(350, 226, 'milestones, status and what comes next · December 2026', 22, { ...A, c: MUT }) +
    T(187, 922, 'the engine today', 24, { ...A, c: '#4a3a34' }) + T(513, 922, 'the conversion', 24, { ...A, c: '#4a3a34' }) +
    T(350, 948, 'Both logos are the projects’ own files, shown unchanged.', 15, { ...A, c: MUT }) + T(350, 966, 'An independent page; neither project endorses it.', 15, { ...A, c: MUT }));

const tools = { page, sheet, pages, SRC, meta };
for (const f of ['./rust-pages.js', './rust-pages2.js', './rust-pages3.js']) if (require('fs').existsSync(__dirname + f.slice(1))) require(f)(tools);

require('./stats-pages.js')('rust', { page, SRC, pages });
if (pages.length % 2) { K.warnings.push('odd number of pages: a blank one was added'); pages.push({ slug: 'blank', title: 'Blank', alt: '', text: '', src: [], art: '' }); }
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
