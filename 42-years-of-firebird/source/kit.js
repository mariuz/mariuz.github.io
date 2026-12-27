// Drawing kit: shaded, storybook-style pieces as SVG strings.
const opentype = require('opentype.js');
const fs = require('fs');
const load = f => { const b = fs.readFileSync(f); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const hand = load(__dirname + '/fonts/CrimsonText.ttf');
const brush = load(__dirname + '/fonts/AlegreyaSC.ttf');
const INK = '#3d2b27';
const S = `stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`;

// Every flat colour given to a shape becomes a muted, softly lit gradient of itself.
const tones = new Map();
function tone(hex, dl = 0, ds = .8) {
  const [R0, G0, B0] = (hex.length === 4 ? [...hex.slice(1)].map(c => c + c) : hex.slice(1).match(/../g)).map(c => parseInt(c, 16) / 255);
  const mx = Math.max(R0, G0, B0), mn = Math.min(R0, G0, B0), d = mx - mn, l = (mx + mn) / 2;
  let h = 0; const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (d) h = mx === R0 ? ((G0 - B0) / d + 6) % 6 : mx === G0 ? (B0 - R0) / d + 2 : (R0 - G0) / d + 4;
  return `hsl(${Math.round(h * 60)} ${Math.round(Math.min(1, s * ds * (l > .93 ? .35 : 1)) * 100)}% ${Math.round(Math.max(.04, Math.min(.985, l + dl)) * 100)}%)`;
}
function lit(c, dir = 'v') {
  if (!/^#/.test(c)) return c;
  const id = (dir === 'h' ? 'h' : 't') + c.slice(1);
  if (!tones.has(id)) tones.set(id, dir === 'h'
    ? `<linearGradient id="${id}"><stop offset="0" stop-color="${tone(c, -.1)}"/><stop offset=".28" stop-color="${tone(c, .07)}"/><stop offset=".55" stop-color="${tone(c, -.01)}"/><stop offset="1" stop-color="${tone(c, -.19)}"/></linearGradient>`
    : `<linearGradient id="${id}" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${tone(c, .05)}"/><stop offset=".5" stop-color="${tone(c, -.015)}"/><stop offset="1" stop-color="${tone(c, -.12)}"/></linearGradient>`);
  return `url(#${id})`;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Translation. A book is drawn in English unless setLang() gives a dictionary of English string -> translation.
// Translated words must fit where the English ones did: a paragraph keeps its number of lines and a single line
// keeps its width, so longer translations are set a little smaller instead of spilling out of their box.
const I18N = { dict: null, seen: new Map(), fit: new Map(), done: new Set(), missing: new Set(), out: new Set() };
const setLang = dict => { I18N.dict = dict; };
function tr(t) {
  // A number-only label such as "37,507" is not collected, but a dictionary may still give its local form.
  if (I18N.dict && typeof t === 'string' && /^\d{1,3}(,\d{3})+$/.test(t) && typeof I18N.dict[t] === 'string' && I18N.dict[t]) return I18N.dict[t];
  if (typeof t !== 'string' || !/[A-Za-z]{2}/.test(t) || I18N.out.has(t)) return t;
  I18N.seen.set(t, 1);
  const d = I18N.dict; if (!d) return t;
  if (typeof d[t] === 'string' && d[t]) { I18N.out.add(d[t]); return d[t]; }
  I18N.missing.add(t); return t;
}
// Letters the two fonts do not have. Cyrillic: Crimson Text has none, the browser falls back to Alegreya SC, so measure with it.
// Chinese, Japanese and Korean: neither font has them, the browser uses a font of the reader's system; those characters are one em wide.
const CYR = /[\u0400-\u04FF\u2116]+/g, WIDE = /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u1100-\u11FF\uAC00-\uD7A3]/g, ODD = /[\u0400-\u04FF\u2116\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u1100-\u11FF\uAC00-\uD7A3]/;
const rawWidth = (t, size, f) => {
  if (!ODD.test(t)) return f.getAdvanceWidth(t, size);
  const wide = (t.match(WIDE) || []).length; t = t.replace(WIDE, '');
  if (f !== hand) return wide * size + f.getAdvanceWidth(t, size);
  return wide * size + brush.getAdvanceWidth((t.match(CYR) || []).join(''), size) + hand.getAdvanceWidth(t.replace(CYR, ''), size);
};
// where a line may break: at a space, and between Chinese or Japanese characters (but not before closing or after opening punctuation)
const W1 = /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u1100-\u11FF\uAC00-\uD7A3]/, BRK = /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/; // Korean is as wide, but breaks at its spaces only
const pieces = w => {
  if (!BRK.test(w)) return [w];
  const out = []; let cur = '';
  for (const c of w) {
    const wide = BRK.test(c), shut = /[\u3001\u3002\uFF0C\uFF0E\uFF01\uFF1F\uFF1A\uFF1B\uFF09\u300D\u300F\u3011\u30FC\u3005\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE]/.test(c), open = /[\uFF08\u300C\u300E\u3010]$/.test(cur);
    if (cur && !shut && !open && (wide || BRK.test(cur.slice(-1)))) { out.push(cur); cur = c; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
};
const width = (t, size, f = hand) => rawWidth(t, size, f) * (f === hand && I18N.fit.get(t) || 1);
const warnings = [];
let ctx = null;

function wrap(t, size, max, tight) {
  t = String(t);
  const en = wrap0(t, size, max), tt = tr(t);
  if (tt === t) { en.forEach(l => I18N.done.add(l)); return en; }
  // no more lines than the English; a caption or bubble (tight) grows with its words, so there also no wider
  const room = tight ? Math.min(max, Math.max(...en.map(l => rawWidth(l, size, hand)))) : max * 0.97;
  let L, f = 1;
  for (; f < 2.5; f += .03) { L = wrap0(tt, size, room * f); if (L.length <= en.length) break; }
  const sc = Math.min(1, room / Math.max(...L.map(l => rawWidth(l, size, hand))));
  L.forEach(l => { I18N.done.add(l); if (sc < 1) I18N.fit.set(l, sc); });
  return L;
}
function wrap0(t, size, max) {
  const out = [];
  for (const part of t.split('\n')) {
    let line = '';
    for (const word of part.split(' ')) pieces(word).forEach((w, i) => {
      const n = line ? line + (i ? '' : ' ') + w : w;
      if (line && width(n, size) > max) { out.push(line); line = w; } else line = n;
    });
    out.push(line);
  }
  return out;
}
const note = (x, y, w, h, t) => { if (ctx) ctx.boxes.push({ x, y, w, h, t }); };
const T = (x, y, t, size = 22, o = {}) => {
  t = String(t);
  if (o.f === 'brush' && W1.test(tr(t))) size = +(size * .78).toFixed(2); // a Chinese, Japanese or Korean title fills the whole em: draw it smaller
  if (I18N.fit.has(t)) size = +(size * I18N.fit.get(t)).toFixed(2);
  else if (!I18N.done.has(t)) {
    const tt = tr(t);
    if (tt !== t) {
      const f = o.f === 'brush' ? brush : hand, room = Math.max(o.max || 0, rawWidth(t, size, f) * 1.06), w = rawWidth(tt, size, f);
      if (w > room) size = +(size * room / w).toFixed(2);
      t = tt;
    }
  }
  return text_(x, y, t, size, o);
};
const text_ = (x, y, t, size, o) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.a || 'start'}" fill="${o.c || INK}"${o.f ? ` class="${o.f}"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${esc(t)}</text>`;

// Yellow caption box; x,y is its top-left corner.
function cap(x, y, t, max = 560, size = 21) {
  const L = wrap(t, size, max, 1), lh = size * 1.12;
  const w = Math.max(...L.map(l => width(l, size))) + 22, h = L.length * lh + 13;
  note(x, y, w, h, t);
  return `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="#fbf4e3" stroke="#8a7158" stroke-width="1"/>` +
    L.map((l, i) => T(x + 11, (y + 5 + size * .88 + i * lh).toFixed(1), l, size)).join('');
}
// Speech bubble centred at cx,cy with its tail tip at tx,ty.
function say(cx, cy, t, max, tx, ty, size = 21) {
  const L = wrap(t, size, max, 1), lh = size * 1.1;
  const w = Math.max(...L.map(l => width(l, size))) + 36, h = L.length * lh + 24;
  note(cx - w / 2, cy - h / 2, w, h, t);
  const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1, px = -dy / d * 7, py = dx / d * 7;
  // start the tail at the bubble edge region so it reads as a tail, not a wedge
  const k = Math.min((w / 2 - 14) / Math.abs(dx || .01), (h / 2 - 6) / Math.abs(dy || .01), 1);
  const bx = cx + dx * k, by = cy + dy * k;
  const shape = `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h / 2, 15).toFixed(1)}"/>` +
    `<path d="M${(bx + px).toFixed(1)} ${(by + py).toFixed(1)} L${tx} ${ty} L${(bx - px).toFixed(1)} ${(by - py).toFixed(1)}Z"/>`;
  return `<g fill="${INK}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">${shape}</g><g fill="#fffdf6">${shape}</g>` +
    L.map((l, i) => T(cx, (cy - h / 2 + 12 + size * .82 + i * lh).toFixed(1), l, size, { a: 'middle' })).join('');
}
const at = (x, y, s, c, flip, r) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${flip ? -s : s} ${s})">${c}</g>`;
const p = (d, f, e = S) => `<path d="${d}" fill="${lit(f)}" ${e}/>`;
const line = (d, w = 3, c = INK) => `<path d="${d}" fill="none" stroke="${/^#/.test(c) && c !== INK ? tone(c) : c}" stroke-width="${w < 5 ? +(w * .62).toFixed(2) : w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const el = (x, y, rx, ry, f, e = S) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${lit(f)}" ${e}/>`;
const R = (x, y, w, h, f, rx = 3, e = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(rx, 6)}" fill="${lit(f)}" ${e}/>`;
const shadow = (x, y, rx, ry = 6, o = .28) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2a1712" opacity="${o}" filter="url(#soft)"/>`;
const wash = (x, y, rx, ry, c, o = .5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${tone(c, 0, .7)}" opacity="${o}" filter="url(#wash)"/>`;

const { bird, chick, egg, paint, poses } = require('./mascot.js');
const nest = () => p('M-22 0C-18 34 96 34 102 0C70 14 10 14 -22 0Z', '#a8743c') + line('M-10 8l26 12M20 10l30 10M90 8l-28 14M50 10l20 8', 2);

// A person from the waist up, 120 x 210. Invented faces, not portraits.
function person({ skin = '#e8bd98', hair = '#4a2f20', style = 'short', shirt = '#5b7f95', glasses, beard, arm = '', mood = 'smile' } = {}) {
  const dark = tone(skin, -.22), hl = tone(hair, .13), hd = tone(hair, -.08);
  const limb = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${tone(shirt, -.05)}" stroke-width="22.4" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${tone(shirt, .07)}" stroke-width="8" stroke-linecap="round" transform="translate(-2 -5)" opacity=".5"/>`;
  // hand at x,y with fingers along angle a
  const hand_ = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M-9 -8C-2 -10 6 -9 11 -8C17 -9 22 -8 23 -6C23 -4 18 -4 14 -4C19 -4 25 -3 25 0C25 2 19 2 15 1C19 2 23 4 22 6C20 8 16 6 12 5C15 7 17 9 15 10C11 11 6 9 2 9C-3 9 -8 8 -9 7Z', skin) + p('M-2 -8C0 -13 5 -16 9 -16C11 -14 7 -11 6 -8Z', skin) + '</g>';
  const arms = {
    '': '', point: limb('M92 130L146 108') + hand_(164, 101, -22), type: limb('M28 132Q18 172 62 182') + limb('M92 132Q104 170 134 172') + hand_(80, 184, 4) + hand_(150, 172, 0),
    up: limb('M92 130L132 80') + hand_(142, 66, -54), both: limb('M92 130L132 80') + hand_(142, 66, -54) + limb('M28 130L-12 80') + `<g transform="translate(-22 66) scale(-1 1) translate(22 -66)">${hand_(-22, 66, -54)}</g>`, hold: limb('M92 132Q106 158 138 152') + hand_(154, 147, -12),
  }[arm];
  const strands = ds => ds.map(d => line(d, 1.7, hl)).join('');
  const parted = p('M35 52C30 22 45 5 63 5C82 5 92 24 87 52C85 40 79 30 66 19C56 28 41 34 35 52Z', hair) + strands(['M64 9C52 12 42 24 39 40', 'M66 9C78 14 84 26 85 42', 'M60 12C48 18 42 28 40 36', 'M71 12C78 18 82 26 83 34']);
  const front = {
    short: p('M36 46C31 22 44 5 64 5C83 5 93 22 86 47C85 38 83 32 78 26C68 30 55 27 47 25C41 31 39 38 36 46Z', hair) + strands(['M44 22C50 12 60 9 70 10', 'M50 24C58 16 68 14 78 18', 'M41 30C43 20 50 13 58 10', 'M60 26C68 22 76 22 81 26']),
    curly: [[40, 30, 10], [45, 17, 11], [58, 9, 12], [72, 11, 12], [83, 21, 11], [87, 35, 9], [36, 43, 8], [89, 47, 7], [60, 18, 13], [74, 20, 11]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${tone(hair)}"/>`).join('') + strands(['M42 26q6 -8 12 -2', 'M52 14q6 -8 12 0', 'M66 12q8 -6 11 3', 'M78 24q8 -4 8 5', 'M56 22q6 -6 10 0', 'M38 38q2 -7 8 -5', 'M70 22q5 -5 9 1']),
    long: parted, bob: parted,
    bald: p('M36 50C33 40 35 32 41 28C40 36 39 42 39 52ZM86 50C89 40 87 32 81 28C82 36 83 42 83 52Z', hair) + `<ellipse cx="56" cy="20" rx="10" ry="4" fill="#fff" opacity=".28" transform="rotate(-16 56 20)"/>`,
  }[style];
  const back = style === 'long' ? p('M37 26C24 56 30 88 20 116C34 126 48 118 51 98L73 98C77 118 92 126 104 114C94 88 98 56 86 24Z', hair) + strands(['M34 50C32 76 32 98 27 114', 'M90 50C92 76 92 98 97 112', 'M39 60C38 86 38 100 36 116', 'M86 60C87 86 87 100 89 114']) : style === 'bob' ? p('M36 30C27 52 28 74 34 88C44 93 80 93 89 87C96 72 96 50 87 28Z', hair) + strands(['M34 48C32 64 34 76 38 86', 'M90 48C92 64 90 76 86 85']) : '';
  const eye = x => `<path d="M${x - 5.4} 48.5Q${x} 43.6 ${x + 5.4} 48.5Q${x} 52 ${x - 5.4} 48.5Z" fill="#fdf8ee"/><circle cx="${x + .6}" cy="47.8" r="2.5" fill="#3a2418"/><circle cx="${x + 1.4}" cy="47" r=".7" fill="#fff"/><path d="M${x - 6} 48.6Q${x} 43 ${x + 6} 48.2" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`;
  const brow = mood === 'flat' ? 'M47 40Q52 40 58 43M66 43Q72 40 78 40' : mood === 'oh' ? 'M46 38Q52 33 58 37M66 37Q72 33 78 38' : 'M46 41Q52 37 58 40M66 40Q72 37 78 41';
  const lips = '#8c4636';
  const mouth = mood === 'oh' ? `<ellipse cx="62" cy="73" rx="4.4" ry="5.4" fill="#5c2420" stroke="${lips}" stroke-width="1.4"/>` : mood === 'flat' ? line('M55 74Q62 71.5 70 74', 2.8, lips) + line('M58 78Q62 77 66 78', 1.6, dark) : line('M53.5 70.5Q62 77 71 70', 2.8, lips) + line('M58 78.5Q62 80 66 78.4', 1.6, dark);
  return back + p('M-2 214C-5 164 2 126 32 111C43 106 49 103 50 98Q62 108 75 98C76 103 82 106 92 110C120 124 125 164 122 214Z', shirt) +
    line('M16 150C18 170 16 190 14 212M104 150C102 172 105 190 106 212M34 128C40 136 46 140 52 142M90 128C84 136 80 140 74 142', 2, tone(shirt, -.2)) + line('M62 122V212', 1.6, tone(shirt, -.2)) +
    p('M50 72L49 100Q62 114 76 100L74 72Z', skin) + `<path d="M50 82Q62 96 74 82L75 92Q62 102 50 92Z" fill="${dark}" opacity=".45"/>` + p('M49 97L40 108L58 126L62 112ZM76 97L85 108L67 126L62 112Z', '#f3ecdf') +
    el(37.5, 51, 4, 7, skin) + el(85, 51, 4, 7, skin) + p('M38 44C37 24 47 13 61 13C76 13 85 25 84.5 45C84 63 75 86 62 87C49 86 39 64 38 44Z', skin) +
    `<path d="M38 44C37 24 47 13 61 13C50 26 47 60 62 87C49 86 39 64 38 44Z" fill="${dark}" opacity=".22"/><ellipse cx="74" cy="61" rx="7" ry="5" fill="#c9604a" opacity=".16"/><ellipse cx="50" cy="61" rx="6" ry="5" fill="#c9604a" opacity=".14"/>` +
    (beard ? p('M38.5 52C42 64 50 64 56 62C60 60 65 60 69 62C75 64 81 62 84 51C84 76 75 96 62 97C49 96 39 76 38.5 52Z', hair) + strands(['M44 66C46 76 51 86 57 92', 'M79 66C77 76 72 86 67 92', 'M50 70C53 80 56 86 60 93', 'M73 70C70 80 68 86 64 93', 'M42 60C43 66 45 72 47 76', 'M82 60C81 66 79 72 77 76']) + `<path d="M53 69.5Q62 ${mood === 'smile' ? 77 : 73} 71 69.5Q62 73 53 69.5Z" fill="#b5604c"/>` : mouth) +
    front + eye(52.5) + eye(71.5) + `<path d="${brow}" fill="none" stroke="${style === 'bald' ? tone(hair) : hd}" stroke-width="2.1" stroke-linecap="round"/>` + `<path d="M64 48Q66.5 56 68 60Q65 63.5 59.5 61.5" fill="none" stroke="${dark}" stroke-width="1.4" stroke-linecap="round"/>` +
    (glasses ? `<g fill="#fff" fill-opacity=".14" stroke="${INK}" stroke-width="1.5"><rect x="43.5" y="40.5" width="17" height="15" rx="6"/><rect x="63.5" y="40.5" width="17" height="15" rx="6"/></g><path d="M60.5 46Q62 44.6 63.5 46M43.5 46L38 45M80.5 46L85 45" stroke="${INK}" stroke-width="1.4" fill="none"/>` : '') + arms;
}
const jim = o => person({ hair: '#6b4a2c', style: 'short', glasses: 1, beard: 1, shirt: '#4f7d6a', ...o });
const ann = o => person({ hair: '#8a5a34', style: 'bob', shirt: '#9a4f6b', ...o });
const don = o => person({ hair: '#2f2420', style: 'curly', shirt: '#c98b3b', ...o });

const cat = (c = '#e8d5b5', d = '#6a4a38') => shadow(56, 62, 50, 4) + p('M8 62C0 44 16 30 44 26C78 20 106 34 106 62Z', c) + line('M62 30C80 34 92 46 92 60M50 34C64 38 72 48 72 60', 2, tone(c, -.2)) +
  p('M104 60C112 48 108 34 96 30C112 28 122 44 114 62C100 68 70 67 52 64C68 62 92 64 104 60Z', d) + p('M6 46C4 36 6 26 9 18L18 25Q25 22 32 25L42 19C44 28 44 38 42 46C38 56 12 57 6 46Z', c) +
  p('M9 18L18 25L11 32ZM42 19L32 25L40 33Z', d) + `<ellipse cx="24" cy="43" rx="10" ry="9" fill="${tone(d)}" opacity=".75"/>` + line('M13 37q4 3 8 1M28 38q4 2 8 -1', 2.6) + p('M22 43h5l-2.500 3Z', '#b5786a', '') + line('M24.500 46v3M14 45L0 43M14 48L2 51M35 45L49 43M35 48L47 51', 1.2);
const crt = (t = '', { c = '#12323a', tc = '#8ff0b0', size = 20 } = {}) => shadow(70, 144, 72, 6) + p('M14 128L10 146H130L126 128Z', '#cdbf9f') + p('M44 116H96L102 130H38Z', '#b9ab8c') + R(0, 0, 140, 120, '#e6dabd', 10) + R(9, 8, 122, 96, '#c9bc9c', 8) + R(14, 13, 112, 86, c, 10) + '<path d="M20 18H70L34 94H20Z" fill="#fff" opacity=".07"/>' + line('M20 112h40', 2) +
  String(t).split('\n').map((l, i, A) => T(70, 62 + (i - (A.length - 1) / 2) * (size + 3), l, size, { a: 'middle', c: tc })).join('') + `<circle cx="118" cy="110" r="4" fill="#e8452c"/>`;
const kbd = () => p('M8 0H118L128 22H-2Z', '#efe5cc') + line('M14 7h98M12 14h104', 2);
// a paler version of a colour, for the lit top of a cylinder
const tint = c => tone(c, .2, .6);
const db = (w = 90, h = 100, c = '#f9a11b', t = '', size = 22, tc = INK) => { const r = w * .17; return shadow(w / 2, h - r * .3, w * .56, r * .8) + p(`M0 ${r}V${h - r}C0 ${h + r * .4} ${w} ${h + r * .4} ${w} ${h - r}V${r}Z`, lit(c, 'h')) + el(w / 2, r, w / 2, r, tint(c)) + el(w / 2, r, w * .4, r * .72, 'none', `stroke="${INK}" stroke-width=".8" opacity=".4"`) + (h > 70 ? line(`M0 ${h * .46}C0 ${h * .46 + r * 1.3} ${w} ${h * .46 + r * 1.3} ${w} ${h * .46}`, 2.4) + `<path d="M${w * .2} ${r * 2.1}V${h - r * 1.1}" stroke="#fff" stroke-width="${w * .05}" opacity=".3" stroke-linecap="round"/>` : '') + String(t).split('\n').map((l, i) => T(w / 2, h * .72 + i * size, l, size, { a: 'middle', c: tc })).join(''); };
const doc = (w = 70, h = 88, c = '#fff', t = '', size = 22) => R(0, 0, w, h, c, 3) + (t ? T(w / 2, h / 2 + size * .35, t, size, { a: 'middle' }) : Array.from({ length: Math.floor((h - 18) / 13) }, (_, i) => line(`M10 ${16 + i * 13}H${w - (i % 3 === 2 ? 28 : 10)}`, 2.2, '#8a98a5')).join(''));
const table = (w = 130, h = 90, c = '#fff') => R(0, 0, w, h, c, 3) + `<rect x="1.5" y="1.5" width="${w - 3}" height="${h / 4}" fill="#f9a11b"/>` + line(`M0 ${h / 4}H${w}M0 ${h / 2}H${w}M0 ${h * .75}H${w}M${w / 3} 0V${h}M${w * 2 / 3} 0V${h}`, 2.2);
const tower = (t = '', c = '#d9d3c4') => shadow(42, 149, 48, 5) + R(0, 0, 84, 150, c, 5) + R(12, 14, 60, 12, '#f5f1e6') + R(12, 34, 60, 12, '#f5f1e6') + `<circle cx="20" cy="132" r="5" fill="#3fae6a"/><circle cx="36" cy="132" r="5" fill="#f9a11b"/>` + String(t).split('\n').map((l, i) => T(42, 76 + i * 20, l, 19, { a: 'middle' })).join('');
const desk = (y, w = 630, h = 420, c = '#b98252') => p(`M-10 ${y}H${w + 10}V${h}H-10Z`, c) + `<path d="M-10 ${y + 1.5}H${w + 10}" stroke="#fff" stroke-width="2" opacity=".3"/>` + line(`M10 ${y + 12}C${w * .3} ${y + 8} ${w * .4} ${y + 18} ${w * .7} ${y + 12}M${w * .2} ${y + 24}C${w * .4} ${y + 20} ${w * .7} ${y + 30} ${w} ${y + 22}M0 ${y + 38}C${w * .3} ${y + 34} ${w * .5} ${y + 44} ${w * .9} ${y + 38}`, 1.6, '#8a5c38');
const sign = (w, t, c = '#fff', size = 24, h = 44) => R(0, 0, w, h, c, 4) + T(w / 2, h / 2 + size * .33, t, size, { a: 'middle' });
const tree = (s = '#6fa35a') => shadow(4, 0, 34, 5) + p('M-7 1C-4 -14 -5 -30 -6 -46L-18 -60L-3 -52L2 -70L4 -50L16 -60L6 -44C5 -28 5 -12 9 1Z', '#7a5a40') +
  [[-24, -64, 22, 18, -.05], [22, -62, 22, 18, -.07], [0, -60, 22, 15, -.1], [-14, -84, 22, 18, .02], [14, -84, 20, 18, 0], [0, -100, 18, 14, .05], [-26, -72, 12, 9, .07], [4, -90, 13, 9, .1], [24, -72, 10, 7, .05]].map(([x, y, a, b, l], i) => `<path d="${tuft(x, y, a, b, 15 + i % 3)}" fill="${tone(s, l, .62)}"/>`).join('');
// leafy edge for foliage
function tuft(cx, cy, rx, ry, n) {
  let d = '';
  for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, b = (i - .5) / n * 6.2832, k = 1.1 + (i * 5 % 4) * .05; d += i ? `Q${(cx + Math.cos(b) * rx * k * 1.08).toFixed(1)} ${(cy + Math.sin(b) * ry * k * 1.08).toFixed(1)} ${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)}` : `M${cx + rx} ${cy}`; }
  return d + 'Z';
}
const cloud = () => `<g fill="#fff" opacity=".75" filter="url(#soft)"><ellipse cx="34" cy="24" rx="40" ry="11"/><ellipse cx="24" cy="14" rx="18" ry="12"/><ellipse cx="50" cy="12" rx="20" ry="14"/></g>`;
const gear = (c = '#b9c3c9', r = 26) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r : r * 1.28, b = a + Math.PI / 10; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}L${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`; } return p(d + 'Z', c) + el(0, 0, r * .4, r * .4, '#fff'); };
const flame = (s = 1) => `<g transform="scale(${s})"><path d="M0 0C-34 -6 -40 -40 -22 -62C-20 -50 -14 -46 -8 -46C-12 -72 2 -92 18 -102C14 -80 34 -70 36 -44C38 -20 24 -2 0 0Z" fill="url(#flameA)"/><path d="M0 -2C-24 -8 -26 -32 -14 -48C-10 -38 -2 -36 2 -42C4 -56 8 -66 14 -74C14 -58 28 -48 27 -32C26 -14 16 -4 0 -2Z" fill="url(#flameB)"/><path d="M3 -4C-9 -8 -10 -22 -1 -32C2 -24 8 -28 11 -40C20 -24 18 -8 3 -4Z" fill="#fff3c4" opacity=".9"/></g>`;
const arrow = (x1, y1, x2, y2, c = INK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (o) => `${(x2 - 13 * Math.cos(a + o)).toFixed(1)} ${(y2 - 13 * Math.sin(a + o)).toFixed(1)}`; return line(`M${x1} ${y1}L${x2} ${y2}M${q(.55)}L${x2} ${y2}L${q(-.55)}`, w, c); };
const burst = () => ''; // comic impact lines, retired
const mail = () => R(0, 0, 58, 38, '#fff') + line('M2 3L29 23L56 3', 2.6);
const lock = (c = '#ffc93c') => line('M12 24V14C12 -4 42 -4 42 14V24', 7) + R(4, 22, 46, 38, c, 5) + `<circle cx="27" cy="38" r="5" fill="${INK}"/>` + line('M27 40v9', 4);
const check = (c = '#2d9a5f') => line('M0 10l9 10 18 -24', 6, c);

let pid = 0;
// parts are drawn back to front; art gets the wobbly ink filter, words stay crisp.
function panel(x, y, w, h, bg, art, words = '') {
  const id = 'c' + (++pid);
  return `<g transform="translate(${x} ${y})"><clipPath id="${id}"><rect width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g filter="url(#ink)"><rect x="-6" y="-6" width="${w + 12}" height="${h + 12}" fill="${lit(bg)}"/>${art}</g><rect width="${w}" height="${h}" fill="url(#vignette)"/>${words}</g><rect width="${w}" height="${h}" fill="none" stroke="#6b5140" stroke-width="1.6"/></g>`;
}
// Runs a panel definition, linting that its words fit inside and never collide.
function P(x, y, w, h, bg, f) {
  ctx = { boxes: [] };
  const [art, words] = f();
  const B = ctx.boxes; ctx = null;
  B.forEach((b, i) => {
    if (b.x < 3 || b.y < 3 || b.x + b.w > w - 3 || b.y + b.h > h - 3) warnings.push(`overflow "${b.t}" ${[b.x, b.y, b.x + b.w, b.y + b.h].map(Math.round)} in ${w}x${h}`);
    B.slice(i + 1).forEach(c => { if (b.x < c.x + c.w && c.x < b.x + b.w && b.y < c.y + c.h && c.y < b.y + b.h) warnings.push(`collision "${b.t}" / "${c.t}"`); });
  });
  return panel(x, y, w, h, bg, art, words);
}
// Everything the page's <defs> must hold. Read it after the pages are drawn.
const defs = () => paint + `<linearGradient id="flameA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8792a"/><stop offset=".5" stop-color="#d4481f"/><stop offset="1" stop-color="#a62a1a" stop-opacity=".75"/></linearGradient><linearGradient id="flameB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#f08a2c" stop-opacity=".85"/></linearGradient><radialGradient id="vignette" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#4a2a18" stop-opacity="0"/><stop offset="1" stop-color="#4a2a18" stop-opacity=".2"/></radialGradient>` + [...tones.values()].join('') + poses();
// the largest size of a page title: Chinese and Japanese characters fill the whole em, so they start smaller
const titleMax = t => W1.test(t) ? 40 : 54;
module.exports = { titleMax, setLang, tr, I18N, wrap, defs, tone, lit, shadow, INK, S, T, cap, say, at, p, line, el, R, wash, bird, chick, egg, nest, person, jim, ann, don, cat, crt, kbd, db, doc, table, tower, desk, sign, tree, cloud, gear, flame, arrow, burst, mail, lock, check, P, warnings, width, brush, hand, esc };
