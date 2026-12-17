// Drawing kit: hand-lettered comic pieces as SVG strings.
const opentype = require('opentype.js');
const fs = require('fs');
const load = f => { const b = fs.readFileSync(f); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const hand = load(__dirname + '/fonts/PatrickHand.ttf');
const brush = load(__dirname + '/fonts/CaveatBrush.ttf');
const INK = '#2a1a22';
const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const width = (t, size, f = hand) => f.getAdvanceWidth(t, size);
const warnings = [];
let ctx = null;

function wrap(t, size, max) {
  const out = [];
  for (const part of t.split('\n')) {
    let line = '';
    for (const w of part.split(' ')) {
      const n = line ? line + ' ' + w : w;
      if (line && width(n, size) > max) { out.push(line); line = w; } else line = n;
    }
    out.push(line);
  }
  return out;
}
const note = (x, y, w, h, t) => { if (ctx) ctx.boxes.push({ x, y, w, h, t }); };
const T = (x, y, t, size = 22, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.a || 'start'}" fill="${o.c || INK}"${o.f ? ` class="${o.f}"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${esc(t)}</text>`;

// Yellow caption box; x,y is its top-left corner.
function cap(x, y, t, max = 560, size = 23) {
  const L = wrap(t, size, max), lh = size * 1.12;
  const w = Math.max(...L.map(l => width(l, size))) + 22, h = L.length * lh + 13;
  note(x, y, w, h, t);
  return `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="#fff1c4" stroke="${INK}" stroke-width="2.2"/>` +
    L.map((l, i) => T(x + 11, (y + 5 + size * .88 + i * lh).toFixed(1), l, size)).join('');
}
// Speech bubble centred at cx,cy with its tail tip at tx,ty.
function say(cx, cy, t, max, tx, ty, size = 23) {
  const L = wrap(t, size, max), lh = size * 1.1;
  const w = Math.max(...L.map(l => width(l, size))) + 36, h = L.length * lh + 24;
  note(cx - w / 2, cy - h / 2, w, h, t);
  const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1, px = -dy / d * 11, py = dx / d * 11;
  // start the tail at the bubble edge region so it reads as a tail, not a wedge
  const k = Math.min((w / 2 - 14) / Math.abs(dx || .01), (h / 2 - 6) / Math.abs(dy || .01), 1);
  const bx = cx + dx * k, by = cy + dy * k;
  const shape = `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h / 2, 28).toFixed(1)}"/>` +
    `<path d="M${(bx + px).toFixed(1)} ${(by + py).toFixed(1)} L${tx} ${ty} L${(bx - px).toFixed(1)} ${(by - py).toFixed(1)}Z"/>`;
  return `<g fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">${shape}</g><g fill="#fff">${shape}</g>` +
    L.map((l, i) => T(cx, (cy - h / 2 + 12 + size * .82 + i * lh).toFixed(1), l, size, { a: 'middle' })).join('');
}
const at = (x, y, s, c, flip, r) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${flip ? -s : s} ${s})">${c}</g>`;
const p = (d, f, e = S) => `<path d="${d}" fill="${f}" ${e}/>`;
const line = (d, w = 3, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const el = (x, y, rx, ry, f, e = S) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const R = (x, y, w, h, f, rx = 3, e = S) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
const wash = (x, y, rx, ry, c, o = .5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#wash)"/>`;

const eyes = (m, a, b, r) => m === 'shut'
  ? line(`M${a[0] - r} ${a[1]}q${r} ${-r} ${2 * r} 0M${b[0] - r} ${b[1]}q${r} ${-r} ${2 * r} 0`, 4)
  : [a, b].map(([x, y]) => el(x, y, r, r * 1.12, '#fff', `stroke="${INK}" stroke-width="2.6"`) +
    `<circle cx="${x + (m === 'down' ? 0 : 2.5)}" cy="${y + (m === 'down' ? 4 : m === 'up' ? -4 : 1)}" r="${r * .48}" fill="${INK}"/><circle cx="${x + 4}" cy="${y - 2 + (m === 'up' ? -4 : 0)}" r="${r * .16}" fill="#fff"/>`).join('');

// The phoenix. Roughly 220 x 240, feet at y=240, faces right.
function bird({ wing = 'down', eye = '', beak = 'open' } = {}) {
  const back = wing === 'up' ? p('M146 138C176 122 200 92 206 48C190 54 184 62 180 70C176 62 170 60 164 62C162 84 142 100 134 124Z', '#e8452c') : '';
  const w = {
    down: p('M80 134C56 152 52 186 68 208C76 204 78 200 80 196C84 202 88 204 94 204C112 190 118 164 110 138Z', '#e8452c'),
    up: p('M96 140C62 130 34 98 26 50C42 56 48 64 52 74C56 64 62 62 70 64C74 88 104 102 114 128Z', '#e8452c'),
    point: p('M104 134C138 124 172 122 218 108C214 120 206 126 200 130C206 132 208 136 208 140C176 158 138 172 106 162Z', '#e8452c'),
    hold: p('M92 138C110 142 136 150 166 148C172 160 166 168 158 170C130 180 100 176 88 160Z', '#e8452c'),
  }[wing];
  return p('M66 168C34 178 6 160 -14 122C-6 126 4 126 12 122C-2 106 -6 88 -2 66C8 80 18 86 30 86C28 72 34 62 42 52C46 84 60 112 78 130Z', '#f9a11b') +
    p('M68 164C46 166 24 150 12 126C22 130 32 128 38 124C32 112 30 104 32 92C46 106 60 120 76 138Z', '#ffd84d', '') +
    line('M96 214v22m0 0l-10 5m10 -5l11 5M128 214v22m0 0l-10 5m10 -5l11 5', 5, '#c8741a') + back +
    p('M64 138C54 186 74 222 112 222C150 222 168 184 156 136Z', '#f26a2e') +
    p('M96 142C86 180 96 212 118 213C142 212 154 180 146 142Z', '#ffd98a', '') +
    p('M88 34C74 14 82 0 78 -20C94 -12 102 2 104 12C106 -8 118 -22 130 -30C130 -14 134 -4 132 8C140 -2 150 -8 160 -8C152 10 150 24 140 40Z', '#f9a11b') +
    p('M98 34C92 22 96 14 95 6C104 14 108 20 110 26C112 12 118 4 124 -4C126 10 126 22 126 34Z', '#ffe06a', '') +
    p('M62 78C58 40 88 22 116 24C148 26 166 50 162 80C158 110 138 126 110 126C82 126 66 108 62 78Z', '#f26a2e') +
    (beak === 'open'
      ? p('M144 92C150 104 162 108 170 104C168 98 166 94 164 90Z', '#c9462a') + p('M142 78C160 66 184 76 190 90C176 96 156 98 144 94Z', '#ffc93c')
      : p('M142 80C160 68 184 78 188 90C176 100 156 102 144 98Z', '#ffc93c')) +
    `<ellipse cx="92" cy="98" rx="11" ry="7" fill="#ff9d86" opacity=".9"/>` +
    eyes(eye, [112, 68], [142, 64], 12.5) +
    p('M66 120C88 136 134 138 158 118C162 126 162 132 160 138C134 154 88 152 64 136Z', '#1d8a8a') +
    p('M78 138C70 152 62 160 50 166C60 172 68 172 74 168C74 174 76 178 80 182C92 170 96 156 96 144Z', '#1d8a8a') + w;
}
// The InterBase-era chick. Roughly 130 x 150, feet at y=150.
function chick({ wing = 'down', eye = '' } = {}) {
  const u = wing === 'up';
  return line('M54 132v14m0 0l-8 3m8 -3l9 3M78 132v14m0 0l-8 3m8 -3l9 3', 4, '#c8741a') +
    p('M54 18C48 8 50 2 46 -6C56 -2 60 4 62 8C64 0 70 -4 76 -6C74 4 76 12 72 20Z', '#f9a11b') +
    (u ? p('M104 82C122 72 132 58 134 42C120 46 106 56 96 72Z', '#ffc93c') : '') +
    p('M10 78C8 34 34 14 66 14C98 14 120 38 116 80C114 116 94 136 64 136C32 136 12 114 10 78Z', '#ffd84d') +
    p('M84 62C98 52 118 60 122 70C112 80 94 80 86 76Z', '#f28a1e') +
    `<ellipse cx="42" cy="74" rx="9" ry="6" fill="#ffab7a"/>` + eyes(eye, [58, 52], [86, 48], 10.5) +
    p('M14 88C40 102 92 102 114 86C115 94 114 98 112 102C88 116 40 116 16 102Z', '#1d8a8a') +
    (u ? p('M28 92C10 82 -2 66 -4 48C12 52 28 64 38 82Z', '#ffc93c') : p('M24 102C16 114 20 126 32 130C44 124 48 112 44 102Z', '#ffc93c'));
}
const egg = (crack) => p('M0 60C0 24 20 0 38 0C58 0 78 26 78 60C78 88 60 104 39 104C17 104 0 88 0 60Z', '#ffeec9') +
  `<circle cx="24" cy="46" r="6" fill="#f2a65a"/><circle cx="52" cy="68" r="8" fill="#f2a65a"/><circle cx="46" cy="28" r="4" fill="#f2a65a"/>` +
  (crack ? line('M4 46l12 10 9 -13 11 14 12 -14 10 13 16 -10', 3) : '');
const nest = () => p('M-22 0C-18 34 96 34 102 0C70 14 10 14 -22 0Z', '#a8743c') + line('M-10 8l26 12M20 10l30 10M90 8l-28 14M50 10l20 8', 2);

// A person from the waist up, 120 x 200. Generic cartoon figures, not portraits.
function person({ skin = '#f2c6a0', hair = '#4a2f20', style = 'short', shirt = '#5b7f95', glasses, beard, arm = '', mood = 'smile' } = {}) {
  const limb = d => line(d, 29) + line(d, 23, shirt), fist = (x, y) => el(x, y, 13, 12, skin);
  const arms = {
    '': '', point: limb('M92 128L150 106') + fist(162, 102), type: limb('M30 130Q22 176 72 182') + limb('M90 130Q104 172 140 172') + fist(86, 182) + fist(152, 170),
    up: limb('M92 128L136 74') + fist(142, 62), both: limb('M92 128L136 74') + fist(142, 62) + limb('M28 128L-16 74') + fist(-22, 62), hold: limb('M92 130Q110 160 146 148') + fist(158, 144),
  }[arm];
  const H = {
    short: p('M22 50C16 12 42 -4 64 -2C92 0 106 20 98 52C92 40 90 32 84 24C66 32 44 30 34 26C28 34 26 42 22 50Z', hair),
    curly: [[26, 36], [34, 18], [52, 6], [72, 6], [88, 18], [96, 36], [22, 54], [98, 54]].map(c => el(...c, 15, 15, hair)).join('') + `<circle cx="60" cy="24" r="24" fill="${hair}"/>`,
    long: p('M22 52C14 8 44 -6 62 -4C94 -4 108 20 100 60C104 84 104 96 108 110L88 106L90 36C70 34 50 30 36 22C30 40 32 80 32 106L12 110C18 90 20 80 22 52Z', hair),
    bald: p('M22 54C20 44 20 40 24 34C28 40 28 48 28 58ZM98 54C100 44 100 40 96 34C92 40 92 48 92 58Z', hair),
    bob: p('M18 74C8 20 36 -4 62 -4C92 -4 112 22 102 74L88 70C92 50 90 38 84 26C68 34 46 32 36 26C30 38 30 54 32 72Z', hair),
  }[style];
  const back = style === 'long' ? p('M24 40L14 112L106 112L98 40Z', hair) : '';
  return back + p('M2 210C-2 140 20 106 60 104C100 106 122 140 118 210Z', shirt) + p('M46 88L46 110Q60 124 74 110L74 88Z', skin) +
    p('M26 50C26 20 40 10 60 10C82 10 94 22 94 50C94 80 78 96 60 96C42 96 26 80 26 50Z', skin) +
    (beard ? p('M28 58C34 70 48 66 60 68C72 66 88 70 92 58C92 88 78 104 60 104C42 104 28 88 28 58Z', hair) : '') + H +
    `<circle cx="49" cy="50" r="3.6" fill="${INK}"/><circle cx="76" cy="50" r="3.6" fill="${INK}"/>` + line('M62 54q7 6 -1 9', 2.4) +
    (glasses ? `<g fill="#fff" fill-opacity=".35" stroke="${INK}" stroke-width="2.6"><circle cx="49" cy="50" r="11"/><circle cx="76" cy="50" r="11"/></g>` + line('M60 50h5', 2.6) : '') +
    (mood === 'smile' ? line('M50 74q12 10 23 0', 3) : mood === 'oh' ? el(62, 78, 6, 7, '#8c3b2e') : line('M50 80q12 -9 23 0', 3)) + arms;
}
const jim = o => person({ hair: '#6b4a2c', style: 'short', glasses: 1, beard: 1, shirt: '#4f7d6a', ...o });
const ann = o => person({ hair: '#8a5a34', style: 'bob', shirt: '#9a4f6b', ...o });
const don = o => person({ hair: '#2f2420', style: 'curly', shirt: '#c98b3b', ...o });

const cat = (c = '#e8d5b5', d = '#7a5a44') => p('M86 50C104 44 108 24 98 14C112 16 120 46 92 62Z', d) + p('M14 62C6 36 30 26 52 28C82 28 96 42 92 64Z', c) +
  p('M4 34L2 10L16 18Q24 14 32 18L44 10L44 36C42 50 8 50 4 34Z', c) + p('M14 32C16 24 32 24 34 32C32 42 18 42 14 32Z', d, '') +
  line('M10 28q4 4 8 0M28 28q4 4 8 0', 2.4) + `<circle cx="24" cy="35" r="2.4" fill="${INK}"/>`;
const crt = (t = '', { c = '#12323a', tc = '#8ff0b0', size = 20 } = {}) => p('M14 128L10 146H130L126 128Z', '#cdbf9f') + R(0, 0, 140, 120, '#e6dabd', 10) + R(13, 12, 114, 88, c, 12) +
  String(t).split('\n').map((l, i, A) => T(70, 62 + (i - (A.length - 1) / 2) * (size + 3), l, size, { a: 'middle', c: tc })).join('') + `<circle cx="118" cy="110" r="4" fill="#e8452c"/>`;
const kbd = () => p('M8 0H118L128 22H-2Z', '#efe5cc') + line('M14 7h98M12 14h104', 2);
const db = (w = 90, h = 100, c = '#f9a11b', t = '', size = 22, tc = INK) => { const r = w * .17; return p(`M0 ${r}V${h - r}C0 ${h + r * .4} ${w} ${h + r * .4} ${w} ${h - r}V${r}Z`, c) + el(w / 2, r, w / 2, r, '#ffe9b8') + (h > 70 ? line(`M0 ${h * .46}C0 ${h * .46 + r * 1.3} ${w} ${h * .46 + r * 1.3} ${w} ${h * .46}`, 2.2) : '') + String(t).split('\n').map((l, i) => T(w / 2, h * .72 + i * size, l, size, { a: 'middle', c: tc })).join(''); };
const doc = (w = 70, h = 88, c = '#fff', t = '', size = 22) => R(0, 0, w, h, c, 3) + (t ? T(w / 2, h / 2 + size * .35, t, size, { a: 'middle' }) : Array.from({ length: Math.floor((h - 18) / 13) }, (_, i) => line(`M10 ${16 + i * 13}H${w - (i % 3 === 2 ? 28 : 10)}`, 2.2, '#8a98a5')).join(''));
const table = (w = 130, h = 90, c = '#fff') => R(0, 0, w, h, c, 3) + `<rect x="1.5" y="1.5" width="${w - 3}" height="${h / 4}" fill="#f9a11b"/>` + line(`M0 ${h / 4}H${w}M0 ${h / 2}H${w}M0 ${h * .75}H${w}M${w / 3} 0V${h}M${w * 2 / 3} 0V${h}`, 2.2);
const tower = (t = '', c = '#d9d3c4') => R(0, 0, 84, 150, c, 5) + R(12, 14, 60, 12, '#f5f1e6') + R(12, 34, 60, 12, '#f5f1e6') + `<circle cx="20" cy="132" r="5" fill="#3fae6a"/><circle cx="36" cy="132" r="5" fill="#f9a11b"/>` + String(t).split('\n').map((l, i) => T(42, 76 + i * 20, l, 19, { a: 'middle' })).join('');
const desk = (y, w = 630, h = 300, c = '#d99a5b') => p(`M-10 ${y}H${w + 10}V${h}H-10Z`, c) + line(`M30 ${y + 18}h120M${w * .5} ${y + 24}h150`, 2, '#b5763d');
const sign = (w, t, c = '#fff', size = 24, h = 44) => R(0, 0, w, h, c, 4) + T(w / 2, h / 2 + size * .33, t, size, { a: 'middle' });
const tree = (s = '#6fa35a') => p('M-8 0L-5 -50H5L8 0Z', '#8a5a34') + p('M-40 -44C-58 -64 -44 -92 -24 -92C-22 -118 22 -120 26 -94C48 -92 56 -62 38 -44C22 -32 -22 -32 -40 -44Z', s);
const cloud = () => `<path d="M0 30C-12 10 12 0 22 8C30 -10 60 -8 64 8C84 2 94 22 80 32Z" fill="#fff" opacity=".9"/>`;
const gear = (c = '#b9c3c9', r = 26) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r : r * 1.28, b = a + Math.PI / 10; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}L${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`; } return p(d + 'Z', c) + el(0, 0, r * .4, r * .4, '#fff'); };
const flame = (s = 1) => `<g transform="scale(${s})">` + p('M0 0C-34 -6 -40 -40 -22 -62C-20 -50 -14 -46 -8 -46C-12 -72 2 -92 18 -102C14 -80 34 -70 36 -44C38 -20 24 -2 0 0Z', '#f26a2e') + p('M2 -4C-16 -8 -18 -28 -6 -40C-2 -32 4 -32 6 -38C10 -46 12 -50 14 -54C24 -34 24 -8 2 -4Z', '#ffd84d', '') + '</g>';
const arrow = (x1, y1, x2, y2, c = INK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (o) => `${(x2 - 13 * Math.cos(a + o)).toFixed(1)} ${(y2 - 13 * Math.sin(a + o)).toFixed(1)}`; return line(`M${x1} ${y1}L${x2} ${y2}M${q(.55)}L${x2} ${y2}L${q(-.55)}`, w, c); };
const burst = (x, y, r = 30, c = INK) => line([-2.5, -2, -1.5, -1, -.5].map(a => `M${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * r * 1.45).toFixed(1)} ${(y + Math.sin(a) * r * 1.45).toFixed(1)}`).join(''), 3, c);
const mail = () => R(0, 0, 58, 38, '#fff') + line('M2 3L29 23L56 3', 2.6);
const lock = (c = '#ffc93c') => line('M12 24V14C12 -4 42 -4 42 14V24', 7) + R(4, 22, 46, 38, c, 5) + `<circle cx="27" cy="38" r="5" fill="${INK}"/>` + line('M27 40v9', 4);
const check = (c = '#2d9a5f') => line('M0 10l9 10 18 -24', 6, c);

let pid = 0;
// parts are drawn back to front; art gets the wobbly ink filter, words stay crisp.
function panel(x, y, w, h, bg, art, words = '') {
  const id = 'c' + (++pid);
  return `<g transform="translate(${x} ${y})"><clipPath id="${id}"><rect width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${bg}"/><g filter="url(#ink)">${art}</g>${words}</g><rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="3.5"/></g>`;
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
module.exports = { INK, S, T, cap, say, at, p, line, el, R, wash, bird, chick, egg, nest, person, jim, ann, don, cat, crt, kbd, db, doc, table, tower, desk, sign, tree, cloud, gear, flame, arrow, burst, mail, lock, check, P, warnings, width, brush, hand, esc };
