// Firebird vs PostgreSQL vs the SQL standard: a fourth book, drawn with the same kit. Build with: node build.js standard
const K = require('./kit.js');
const { mark: fbLogo } = require('./logo.js');
const { T, cap, at, p, line, el, R, wash, bird, db, doc, check, arrow, P, tone, shadow } = K;
const X = 35, W = 630, A = { a: 'middle' }, MUT = '#6b5a50', CODE = '#5a2a1a';
const meta = {
  dir: 'firebird-vs-postgresql', title: 'Firebird vs PostgreSQL vs the SQL Standard: A Picture Book of Who Supports What',
  short: 'Firebird vs PostgreSQL vs the SQL standard', h1: 'Firebird vs PostgreSQL vs the SQL standard: who supports what',
  desc: 'A page-by-page comparison of Firebird 5 and PostgreSQL 19 against the ISO SQL standard, with what is coming in Firebird 6 and PostgreSQL 20: data types, DDL, queries, procedural SQL, transactions, SQL/JSON, SQL/MED, property graphs, the wire protocols, server architecture, embedded use and WebAssembly builds.',
  social: [0, 9, 33], last: 0,
};
const pages = [];
const SRC = require('./standard-sources.js');
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => { if (!SRC[k]) throw new Error('no source ' + k); return SRC[k]; }), art: art() });

// colours: the two systems, the standard, and the five verdicts
const C = { fb: '#c9502c', pg: '#3a6f9a', std: '#6b5a50', yes: '#4f8a5f', part: '#c9962c', no: '#a8503f', ext: '#6a5a9a', six: '#3f8a8a' };
const lintW = (t, size, max) => { const w = K.width(t, size); if (w > max) K.warnings.push(`too wide "${t}" ${Math.round(w)} > ${Math.round(max)}`); };
const wrap = K.wrap, wrapOld = (t, size, max) => { const out = []; for (const part of String(t).split('\n')) { let l = ''; for (const w of part.split(' ')) { const n = l ? l + ' ' + w : w; if (l && K.width(n, size) > max) { out.push(l); l = w; } else l = n; } out.push(l); } return out; };
const dash = (d, c = '#4a3a34', w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="7 6" stroke-linecap="round"/>`;

// The verdict marks. Drawn in the art layer; the "6" of a Firebird 6 mark is lettering.
function mark(kind, x, y, r = 10) {
  if (kind === 'yes') return el(x, y, r, r, C.yes) + at(x - r * .44, y + r * .08, r * .032, check('#fff'));
  if (kind === 'part') return el(x, y, r, r, C.part) + `<path d="M${x} ${y - r + 2.5}A${r - 2.5} ${r - 2.5} 0 0 1 ${x} ${y + r - 2.5}Z" fill="#fff6dc"/>`;
  if (kind === 'no') return el(x, y, r, r, C.no) + `<path d="M${x - r * .42} ${y - r * .42}L${x + r * .42} ${y + r * .42}M${x + r * .42} ${y - r * .42}L${x - r * .42} ${y + r * .42}" stroke="#fff" stroke-width="${(r * .24).toFixed(1)}" stroke-linecap="round"/>`;
  if (kind === 'ext') return p(`M${x} ${y - r - 1}L${x + r + 1} ${y}L${x} ${y + r + 1}L${x - r - 1} ${y}Z`, C.ext);
  if (kind === 'six') return el(x, y, r, r, C.six);
  return '';
}

// A scene collects drawings (inked) and words (crisp) for one panel, and checks that words fit.
function scene(h) {
  const a = [], w = [];
  const s = {
    a: x => (a.push(x), s), w: x => (w.push(x), s),
    t(x, y, t, size = 20, o = {}) { if (o.max) lintW(t, size, o.max); if (y > h - 6) K.warnings.push(`too low "${t}" ${y} in ${h}`); w.push(T(x, y, t, size, o)); return s; },
    para(x, y, t, max, size = 19, o = {}) { const L = wrap(t, size, max), lh = size * 1.2; L.forEach((l, i) => s.t(x, y + i * lh, l, size, o)); s.y = y + (L.length - 1) * lh; return s; },
    box(x, y, bw, bh, c, title, sub, o = {}) {
      a.push(shadow(x + bw / 2, y + bh + 2, bw * .47, 4) + R(x, y, bw, bh, o.fill || '#fbf4e3', 4) + R(x, y, 9, bh, c, 2));
      const size = o.size || 22, ss = o.ss || 16, tx = o.mid ? x + bw / 2 + 4 : x + 20, to = o.mid ? A : {};
      if (!sub) return s.t(tx, y + bh / 2 + size * .33, title, size, { ...to, max: bw - 28 });
      const L = wrap(sub, ss, bw - 30), lh = ss * 1.22, top = y + (bh - (size + L.length * lh)) / 2 + size * .82;
      s.t(tx, top, title, size, { ...to, max: bw - 28 });
      L.forEach((l, i) => s.t(tx, top + (i + 1) * lh + 1, l, ss, { ...to, c: o.sc || MUT }));
      if (top + L.length * lh + 6 > y + bh) K.warnings.push(`box too small for "${title}"`);
      return s;
    },
    tag(x, y, bw, t, c, o = {}) { const bh = o.h || 34, size = o.size || 18; a.push(R(x, y, bw, bh, c, 5)); return s.t(x + bw / 2, y + bh / 2 + size * .33, t, size, { ...A, c: o.tc || '#fff', max: bw - 10 }); },
    arr(x1, y1, x2, y2, c = '#4a3a34', wd = 4) { a.push(arrow(x1, y1, x2, y2, c, wd)); return s; },
    cap(t, max = 590) { w.push(cap(12, 12, t, max)); return s; },
    // a verdict mark with wrapped words to its right; returns the scene, last baseline in s.y
    v(kind, x, y, t, max = 170, size = 16, o = {}) {
      a.push(mark(kind, x + 10, y - 5));
      if (kind === 'six') w.push(T(x + 10, y, '6', 15, { ...A, c: '#fff' }));
      return s.para(x + (kind ? 27 : 4), y, t, max + (kind ? 0 : 20), size, o);
    },
    // code lines on a pale slip
    code(x, y, bw, lines, size = 17) {
      const lh = size * 1.24, bh = lines.length * lh + 14;
      a.push(R(x, y, bw, bh, '#fffdf4', 2) + R(x, y, 5, bh, '#8a7158', 1));
      lines.forEach((l, i) => s.t(x + 16, y + 8 + size * .8 + i * lh, l.replace(/^ +/, m => '\u00a0'.repeat(m.length * 2)), size, { c: CODE, max: bw - 22 }));
      s.y = y + bh; return s;
    },
    // The comparison table: rows of [feature, standard note, firebird kind, firebird words, postgres kind, postgres words].
    grid(y, rows, o = {}) {
      const x0 = 10, gw = 610, w0 = o.w0 || 166, cx = [x0 + 10, 40 + w0, 40 + w0 + (570 - w0) / 2 + 4], cw = [w0, (570 - w0) / 2 - 30, (570 - w0) / 2 - 30], fs = o.fs || 16, lh = fs * 1.2, head = 32;
      rows.forEach(r => [[r[0], 18, cw[0]], [r[1] || '', 14.5, cw[0]], [r[3], fs, cw[1]], [r[5], fs, cw[2]]].forEach(([t, z, m]) => wrap(t, z, m).forEach(l => lintW(l, z, m + 4))));
      const hs = rows.map(r => Math.max(wrap(r[0], 18, cw[0]).length * 20 + (r[1] ? wrap(r[1], 14.5, cw[0]).length * 17 : 0), wrap(r[3], fs, cw[1]).length * lh, wrap(r[5], fs, cw[2]).length * lh) + (o.pad || 13));
      const total = head + hs.reduce((n, q) => n + q, 0);
      a.push(shadow(x0 + gw / 2, y + total + 3, gw * .47, 5) + R(x0, y, gw, total, '#fffdf4', 2) + `<rect x="${x0 + 1}" y="${y + 1}" width="${gw - 2}" height="${head - 1}" fill="${tone('#e6cf9f', .06)}"/>` + line(`M${cx[1] - 12} ${y}V${y + total}M${cx[2] - 12} ${y}V${y + total}`, 1.6, '#b8a888'));
      s.t(cx[0], y + 22, o.h0 || 'In the standard', 17, { c: C.std }).t(cx[1], y + 22, 'Firebird', 17, { c: tone(C.fb, -.08) }).t(cx[2], y + 22, 'PostgreSQL', 17, { c: tone(C.pg, -.08) });
      let yy = y + head;
      rows.forEach((r, i) => {
        a.push(line(`M${x0} ${yy}H${x0 + gw}`, 1.4, '#b8a888'));
        const top = yy + (o.pad || 13) / 2 + 14;
        const L0 = wrap(r[0], 18, cw[0]); L0.forEach((l, j) => s.t(cx[0], top + j * 20, l, 18));
        if (r[1]) wrap(r[1], 14.5, cw[0]).forEach((l, j) => s.t(cx[0], top + L0.length * 20 + j * 17 - 2, l, 14.5, { c: MUT }));
        s.v(r[2], cx[1] - 4, top, r[3], cw[1] - 2, fs).v(r[4], cx[2] - 4, top, r[5], cw[2] - 2, fs);
        yy += hs[i];
      });
      if (yy > h - 8) K.warnings.push(`grid too tall: ${Math.round(yy)} in ${h}`);
      s.y = yy; return s;
    },
    // the official logo, in the place the drawn phoenix used to take
    bird(x, y, sc = .5, wing, flip) { w.push(fbLogo(x, y, sc, flip)); return s; },
    out: () => [a.join(''), w.join('')],
  };
  return s;
}
const tints = [['#e3e6ea', '#c9d3dc'], ['#efe4cf', '#e6cf9f'], ['#e6ebe0', '#c8d8c0'], ['#f3e0cc', '#eac49c'], ['#e9e2f0', '#d5c9e6']];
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

const env = { K, page, sheet, scene, mark, C, MUT, CODE, A, wrap, dash, pages };
require('./standard-pages.js')(env);
require('./standard-pages2.js')(env);
require('./standard-pages3.js')(env);

require('./stats-pages.js')('standard', { page, SRC, pages });
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
