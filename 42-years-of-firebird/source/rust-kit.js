// Shared pieces of the fifth book, Firebird in Rust: the crab, the scene and the sheet. Used by rust.js and rust-pages*.js.
const K = require('./kit.js');
const { T, cap, at, p, line, el, R, wash, bird, db, doc, gear, check, arrow, P, tone, shadow } = K;
const X = 35, W = 630, A = { a: 'middle' }, MUT = '#6b5a50', CODE = '#5a2a1a', INK = K.INK;
// state colours: converted and wired, first slice, in progress, planned, C++ side, Rust side
const C = { ship: '#4f8a5f', slice: '#3f8a8a', prog: '#c9962c', plan: '#9a9288', red: '#b5413a', fb: '#c9502c', cpp: '#4a6a9a', rust: '#b5602c', other: '#6a5a9a' };
const lintW = (t, size, max) => { const w = K.width(t, size); if (w > max) K.warnings.push(`too wide "${t}" ${Math.round(w)} > ${Math.round(max)}`); };
const wrap = K.wrap;

// A shore crab seen from above and a little in front, about 200 x 130, facing the reader. Painted, not a mascot: no smile.
function crab(c = '#b5562c') {
  const dk = tone(c, -.16), lt = tone(c, .12), limb = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 2.6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${dk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${lt}" stroke-width="${(w * .28).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
  const legs = [['M46 84L16 92L2 118', 'M154 84L184 92L198 118'], ['M42 74L8 72L-12 96', 'M158 74L192 72L212 96'], ['M44 64L14 50L-8 62', 'M156 64L186 50L208 62']].map(([l, r]) => limb(l, 8) + limb(r, 8)).join('');
  const claw = f => `<g transform="${f ? 'translate(200 0) scale(-1 1)' : ''}">` + limb('M56 56L38 34L44 16', 11) +
    p('M30 20C22 6 30 -14 50 -20C60 -22 66 -16 62 -8C54 -8 48 -4 46 4C52 0 60 2 62 8C60 20 40 30 30 20Z', c) + line('M46 4C44 8 42 12 40 15', 2, dk) + '</g>';
  return shadow(100, 122, 96, 8) + legs + claw(0) + claw(1) +
    line('M84 44L80 28M116 44L120 28', 4) + el(80, 27, 4.2, 4.6, '#2a1a16') + el(120, 27, 4.2, 4.6, '#2a1a16') + `<circle cx="81" cy="25.6" r="1.1" fill="#fff" opacity=".6"/><circle cx="121" cy="25.6" r="1.1" fill="#fff" opacity=".6"/>` +
    p('M34 76C34 52 62 38 100 38C138 38 166 52 166 76C166 98 138 112 100 112C62 112 34 98 34 76Z', c) +
    `<path d="M46 70C50 54 72 45 100 45C128 45 150 54 154 70C140 60 120 56 100 56C80 56 60 60 46 70Z" fill="#fff" opacity=".13"/>` +
    line('M70 62Q100 54 130 62M62 80Q100 70 138 80M76 98Q100 92 124 98', 2, dk) +
    [[58, 70], [142, 70], [86, 48], [114, 48], [100, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${dk}" opacity=".7"/>`).join('');
}
// the Rust gear and the C++ block, as small emblems
const cog = (c = C.rust, r = 20) => gear(c, r) + el(0, 0, r * .42, r * .42, '#fbf4e3');

// A scene collects drawings (inked) and words (crisp) for one panel, and checks that words fit.
function scene(h) {
  const a = [], w = [];
  const s = {
    a: x => (a.push(x), s), w: x => (w.push(x), s),
    t(x, y, t, size = 20, o = {}) { if (o.max) lintW(t, size, o.max); if (y > h - 6) K.warnings.push(`too low "${t}" ${y} in ${h}`); w.push(T(x, y, t, size, o)); return s; },
    para(x, y, t, max, size = 19, o = {}) { const L = wrap(t, size, max), lh = size * 1.2; L.forEach((l, i) => s.t(x, y + i * lh, l, size, o)); s.y = y + (L.length - 1) * lh; return s; },
    // cream plaque with a coloured spine: title, and a sub line or wrapped sub text
    box(x, y, bw, bh, c, title, sub, o = {}) {
      a.push(shadow(x + bw / 2, y + bh + 2, bw * .47, 4) + R(x, y, bw, bh, o.fill || '#fbf4e3', 4) + R(x, y, 9, bh, c, 2));
      const size = o.size || 22, ss = o.ss || 16, tx = o.mid ? x + bw / 2 + 4 : x + 20, to = o.mid ? A : {};
      if (!sub) return s.t(tx, y + bh / 2 + size * .33, title, size, { ...to, max: bw - 28 });
      const L = wrap(sub, ss, bw - 30), lh = ss * 1.22, top = y + (bh - (size + L.length * lh)) / 2 + size * .82;
      s.t(tx, top, title, size, { ...to, max: bw - 28 });
      L.forEach((l, i) => s.t(tx, top + (i + 1) * lh + 1, l, ss, { ...to, c: MUT }));
      if (top + L.length * lh + 6 > y + bh) K.warnings.push(`box too small for "${title}"`);
      return s;
    },
    tag(x, y, bw, t, c, o = {}) { const bh = o.h || 34, size = o.size || 18; a.push(R(x, y, bw, bh, c, 5)); return s.t(x + bw / 2, y + bh / 2 + size * .33, t, size, { ...A, c: o.tc || '#fff', max: bw - 10 }); },
    pill(xr, y, t, c) { const pw = K.width(t, 16) + 24; a.push(R(xr - pw, y, pw, 28, c, 6)); return s.t(xr - pw / 2, y + 19.5, t, 16, { ...A, c: '#fff' }); },
    arr(x1, y1, x2, y2, c = '#4a3a34', wd = 4) { a.push(arrow(x1, y1, x2, y2, c, wd)); return s; },
    list(x, y, items, step = 38, size = 20, max = 540, c = C.ship) { items.forEach((t, i) => { a.push(at(x, y - 10 + i * step, .7, check(c))); s.t(x + 30, y + i * step, t, size, { max }); }); return s; },
    // a plain bulleted list for things that are not done: a small ring instead of a tick
    dots(x, y, items, step = 38, size = 20, max = 540, c = C.plan) { items.forEach((t, i) => { a.push(el(x + 10, y - 6 + i * step, 7, 7, c)); s.t(x + 30, y + i * step, t, size, { max }); }); return s; },
    // a ruled table on a paper card: cols = x offsets, head = labels, rows = arrays of strings; cells wrap inside their column
    grid(x, y, gw, cols, head, rows, o = {}) {
      const size = o.size || 17, lh = size * 1.18, pad = o.pad || 9, hh = o.hh || 30, xs = [...cols, gw];
      const cells = rows.map(r => r.map((t, j) => wrap(String(t), size, xs[j + 1] - xs[j] - 20)));
      const hs = cells.map(L => Math.max(...L.map(l => l.length)) * lh + pad * 2 - 4), total = hh + hs.reduce((n, v) => n + v, 0);
      a.push(shadow(x + gw / 2, y + total + 3, gw * .46, 5) + R(x, y, gw, total, '#fffdf4', 2) + R(x, y, gw, hh, o.hc || '#e9dcc0', 2));
      head.forEach((t, j) => s.t(x + xs[j] + 12, y + hh - 9, t, size, { c: '#8a4a2a', max: xs[j + 1] - xs[j] - 10 }));
      let yy = y + hh;
      cells.forEach((L, i) => {
        if (i) a.push(line(`M${x + 4} ${yy}H${x + gw - 4}`, 1.2, '#cfc3a8'));
        L.forEach((ls, j) => ls.forEach((l, k) => s.t(x + xs[j] + 12, yy + pad + size * .78 + k * lh, l, size, { c: j === 0 ? INK : (o.cc && o.cc[j]) || MUT, max: xs[j + 1] - xs[j] - 8 })));
        if (o.marks && o.marks[i]) a.push(R(x, yy + 3, 6, hs[i] - 6, o.marks[i], 1));
        yy += hs[i];
      });
      s.y = y + total; if (s.y > h - 8) K.warnings.push(`grid too tall: ${Math.round(s.y)} in ${h}`);
      return s;
    },
    // a dated list: [[date, text, commit], ...]; the text wraps, the commit sits at the right in small letters
    tl(x, y, items, o = {}) {
      const size = o.size || 18, tw = o.tw || 96, max = o.max || 392, lh = size * 1.16, gap = o.gap || 13, col = o.c || C.rust;
      let yy = y;
      items.forEach(([d, t, hsh, cc]) => {
        const L = wrap(t, size, max), bh = Math.max(30, L.length * lh + 8);
        a.push(R(x, yy, tw, 28, cc || col, 5)); s.t(x + tw / 2, yy + 19.5, d, 16, { ...A, c: '#fff', max: tw - 8 });
        L.forEach((l, i) => s.t(x + tw + 14, yy + 19 + i * lh, l, size, { max }));
        if (hsh) s.t(606, yy + 19, hsh, 14, o.hmax ? { a: 'end', c: MUT, max: o.hmax } : { a: 'end', c: MUT });
        yy += bh + gap;
      });
      s.y = yy - gap; if (s.y > h - 6) K.warnings.push(`timeline too tall: ${Math.round(s.y)} in ${h}`);
      return s;
    },
    // horizontal bars: [[label, value, words, colour], ...]
    bars(x, y, rows, o = {}) {
      const lw = o.lw || 200, bw = o.bw || 260, max = o.max || Math.max(...rows.map(r => r[1])), step = o.step || 30, size = o.size || 17, bh = o.bh || 16;
      rows.forEach(([l, v, t, c], i) => {
        const yy = y + i * step, wv = Math.max(2, bw * v / max);
        s.t(x, yy + size * .33 + bh / 2, l, size, { max: lw - 8 });
        a.push(R(x + lw, yy, +wv.toFixed(1), bh, c || o.c || C.rust, 2));
        s.t(x + lw + wv + 8, yy + size * .33 + bh / 2, t, size - 1, { c: MUT });
      });
      s.y = y + rows.length * step; if (s.y > h) K.warnings.push(`bars too tall: ${s.y} in ${h}`);
      return s;
    },
    cap(t, max = 590) { w.push(cap(12, 12, t, max)); return s; },
    // the official Firebird logo, unchanged, where the drawn phoenix used to stand (see logo.js); it goes with the words, outside the ink filter
    bird(x, y, sc = .5, wing, flip) { w.push(require('./logo.js').mark(x, y, sc, flip)); return s; },
    crab(x, y, sc = .6, c) { a.push(at(x, y, sc, crab(c))); return s; },
    out: () => [a.join(''), w.join('')],
  };
  return s;
}
const tints = [['#e3e6ea', '#c9d3dc'], ['#efe4cf', '#e6cf9f'], ['#e6ebe0', '#c8d8c0'], ['#f3e0cc', '#eac49c'], ['#e9e2f0', '#d5c9e6']];
module.exports = { K, X, W, A, MUT, CODE, INK, C, wrap, crab, cog, scene, tints };
