// The narrator: egg, fledgling, phoenix. Feathers are placed by code, so a pose is a few angles.
const LINE = '#5b1a14';
const f1 = n => +n.toFixed(1);
const path = (d, fill, w = 1.8, stroke = LINE) => `<path d="${d}" fill="${fill}"${w ? ` stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`;
const stroke = (d, w = 1.6, c = LINE, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}/>`;

// One feather from its root, pointing along angle a (degrees, 0 = right, 90 = down).
function feather(x, y, a, len, w, fill, bend = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})">` +
    path(`M0 0C${f1(len * .25)} ${f1(-w * .9)} ${f1(len * .72)} ${f1(-w + bend)} ${len} ${f1(bend * 1.6)}C${f1(len * .78)} ${f1(w * .9 + bend)} ${f1(len * .3)} ${f1(w * .8)} 0 0Z`, fill, 1.5) +
    stroke(`M${f1(len * .2)} 0Q${f1(len * .6)} ${f1(bend * .3)} ${f1(len * .88)} ${f1(bend * 1.25)}`, 1, LINE, .45) + '</g>';
}
// A fan of n feathers: roots run from (x0,y0) to (x1,y1), angles a0 to a1, lengths l0 to l1.
const fan = (n, [x0, y0], [x1, y1], a0, a1, l0, l1, w, fill, bend = 0) => Array.from({ length: n }, (_, i) => {
  const t = n > 1 ? i / (n - 1) : 0, m = (a, b) => a + (b - a) * t;
  return feather(m(x0, x1), m(y0, y1), m(a0, a1), m(l0, l1), w, fill, bend);
}).join('');

// A raised wing, shoulder at 0,0, sweeping up and to the right.
const raised = () =>
  fan(8, [40, -46], [4, 4], -84, 2, 104, 56, 9.5, 'url(#fRed)', -6) +
  fan(7, [30, -34], [4, 4], -80, -2, 70, 42, 8.5, 'url(#fOrange)', -4) +
  fan(6, [20, -22], [4, 6], -76, -4, 42, 28, 7.5, 'url(#fGold)', -2) +
  path('M-16 20C-20 2 -4 -22 16 -38C28 -48 42 -54 44 -46C44 -32 26 -14 16 4C10 18 2 30 -6 32C-12 32 -15 28 -16 20Z', 'url(#fBody)');

// The phoenix, about 220 x 240, feet at y=240, facing right.
function drawBird({ wing = 'down', eye = '', beak = 'open' } = {}) {
  const tail =
    stroke('M78 176C44 204 6 200 -22 170', 5, '#c8371f') + stroke('M74 170C40 186 4 170 -18 134', 5, '#e2601f') +
    [[-22, 170, 222], [-18, 134, 238]].map(([x, y, a]) => feather(x + 16, y + 14, a, 46, 14, 'url(#fRed)', 4) + `<ellipse cx="${x + 1}" cy="${y - 2}" rx="7" ry="9" fill="#ffc24a" stroke="${LINE}" stroke-width="1.4" transform="rotate(${a - 270} ${x + 1} ${y - 2})"/><ellipse cx="${x + 1}" cy="${y - 2}" rx="3" ry="4.4" fill="#1d7f86" transform="rotate(${a - 270} ${x + 1} ${y - 2})"/>`).join('') +
    fan(5, [84, 182], [74, 164], 128, 196, 78, 96, 9, 'url(#fRed)', 8) + fan(4, [86, 178], [78, 162], 138, 190, 56, 66, 8, 'url(#fOrange)', 6);
  const legs = [[104, 0], [126, 6]].map(([x, d]) => stroke(`M${x} 208L${x + 3} 232`, 5.5, '#8a4a1c') + stroke(`M${x} 208L${x + 3} 232`, 3, '#d98a35') +
    stroke(`M${x + 3} 232L${x + 17} 239M${x + 3} 232L${x + 8} 241M${x + 3} 232L${x - 8} 239`, 4.4, '#8a4a1c') + stroke(`M${x + 3} 232L${x + 16} 238.4M${x + 3} 232L${x + 7.6} 240M${x + 3} 232L${x - 7} 238.4`, 2.2, '#d98a35')).join('');
  const thighs = path('M112 186C108 202 116 216 128 220C138 212 142 198 138 184Z', 'url(#fBody)') + path('M84 182C82 200 92 216 104 219C116 212 122 196 118 180Z', 'url(#fBody)');
  const far = wing === 'up' ? `<g transform="translate(142 128) rotate(30) scale(.84)">${raised()}</g>` : '';
  const body = path('M136 29C149 28 158 35 160 46C162 58 157 68 150 76C144 86 146 98 150 110C157 128 159 146 154 166C148 190 132 204 112 204C90 203 72 186 70 160C70 134 84 116 96 98C106 82 110 70 109 54C110 38 121 29 136 29Z', 'url(#fBody)') +
    path('M138 84C134 98 146 122 146 146C146 172 132 192 116 196C108 176 116 150 120 128C123 110 126 92 138 84Z', 'url(#fBreast)', 0) +
    stroke('M132 112q5 5 10 1M126 126q6 6 12 1M136 136q4 4 8 0M122 142q6 6 12 1M132 154q6 5 11 0M120 160q6 6 11 1M128 172q5 5 10 0M118 178q4 5 9 1', 1.5, '#b8541c', .75);
  const crest = feather(124, 36, 214, 58, 6.5, 'url(#fRed)', -6) + feather(126, 33, 232, 60, 6.5, 'url(#fOrange)', -6) + feather(130, 31, 250, 52, 6, 'url(#fGold)', -5) + feather(135, 31, 266, 36, 5, 'url(#fRed)', -3);
  const head = path('M139 44C147 39 156 41 158 49C158 60 154 67 147 73C138 68 134 54 139 44Z', '#ffcf78', 0) + stroke('M116 66q5 6 11 5M108 84q6 6 13 4M112 76q6 5 12 3M102 98q7 6 14 4M120 92q5 4 10 2M94 112q7 6 14 4', 1.3, '#8e1b1c', .5);
  const bill = '<g transform="translate(33 13) scale(.79)">' + (beak === 'open' ? path('M156 64C164 68 170 70 175 75C168 78 160 76 153 72Z', '#a8641c') : stroke('M156 66Q166 68 176 66', 1.4)) +
    path(beak === 'open' ? 'M157 46C170 42 186 48 188 72C181 63 170 63 155 65C152 58 153 50 157 46Z' : 'M157 46C171 42 186 50 187 76C180 67 170 69 155 69C152 60 153 50 157 46Z', 'url(#fBill)') + stroke('M165 53l4 1', 1.6) + '</g>';
  const look = eye === 'shut' ? stroke('M139 55q7 6 14 0', 2.4) : `<ellipse cx="146" cy="53" rx="6" ry="5.6" fill="#ffb52e" stroke="${LINE}" stroke-width="1.8"/><circle cx="${eye === 'down' ? 147 : 148}" cy="${eye === 'up' ? 51 : eye === 'down' ? 55 : 53}" r="3.5" fill="#1c0d10"/><circle cx="149.4" cy="51.4" r="1.1" fill="#fff"/>`;
  const brow = stroke(eye === 'up' ? 'M136 46Q144 40 155 45' : 'M137 45Q146 41 155 47', 2) + stroke('M137 62Q131 66 127 73', 1.4, LINE, .5);
  const near = {
    up: `<g transform="translate(98 130) rotate(-6) scale(-1 1)">${raised()}</g>`,
    down: fan(6, [88, 138], [100, 168], 122, 106, 92, 52, 8.5, 'url(#fRed)', 3) + fan(5, [88, 130], [108, 156], 118, 100, 62, 42, 8, 'url(#fOrange)', 2) + fan(4, [92, 124], [112, 142], 112, 94, 38, 30, 7.5, 'url(#fGold)', 1) + path('M86 138C82 120 94 108 106 110C118 114 120 130 114 144C104 138 94 136 86 138Z', 'url(#fBody)'),
    point: fan(6, [128, 138], [112, 158], -14, 34, 94, 52, 8.5, 'url(#fRed)', 3) + fan(5, [122, 138], [108, 154], -10, 36, 66, 40, 8, 'url(#fOrange)', 2) + fan(4, [114, 136], [102, 150], -6, 40, 42, 28, 7.5, 'url(#fGold)', 1) + path('M84 138C86 122 104 118 122 126C132 130 134 138 126 144C114 146 108 156 100 160C88 158 82 150 84 138Z', 'url(#fBody)'),
    hold: fan(6, [112, 142], [100, 164], 4, 52, 62, 42, 8, 'url(#fRed)', 3) + fan(4, [106, 140], [96, 158], 6, 54, 42, 30, 7.5, 'url(#fOrange)', 2) + path('M82 138C84 122 100 118 112 128C118 136 114 148 102 158C90 160 82 152 82 138Z', 'url(#fBody)'),
  }[wing];
  return tail + far + legs + thighs + crest + body + head + bill + look + brow + near;
}

// Downy outline: an ellipse whose edge is broken into small tufts.
function down(cx, cy, rx, ry, n, k = .035) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, b = (i + .62) / n * Math.PI * 2, c = (i + 1) / n * Math.PI * 2, j = 1 + k * (1 + (i * 7 % 5) / 6);
    const q = (t, r) => `${f1(cx + Math.cos(t) * rx * r)} ${f1(cy + Math.sin(t) * ry * r)}`;
    d += `${i ? '' : 'M' + q(a, 1)}Q${q((a + b) / 2, 1.05)} ${q(b, j)}Q${q(b, 1)} ${q(c, 1)}`;
  }
  return d + 'Z';
}
// The fledgling of the InterBase years, about 130 x 150, feet at y=150.
function drawChick({ wing = 'down', eye = '' } = {}) {
  const leg = x => stroke(`M${x} 126L${x + 2} 143M${x + 2} 143l10 5M${x + 2} 143l3 6M${x + 2} 143l-8 5`, 4.2, '#8a4a1c') + stroke(`M${x} 126L${x + 2} 143M${x + 2} 143l9 4.5M${x + 2} 143l2.7 5M${x + 2} 143l-7 4.5`, 2, '#d98a35');
  const up = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} .62)">${fan(5, [10, -14], [2, 0], -70, -6, 56, 36, 8, 'url(#fOrange)', -3)}${fan(4, [6, -8], [0, 2], -64, -8, 34, 24, 7, 'url(#fGold)', -2)}${path('M-8 10C-8 -4 4 -16 14 -18C16 -8 8 4 2 14Z', 'url(#fDown)')}</g>`;
  return fan(4, [30, 112], [24, 98], 150, 190, 24, 30, 5, 'url(#fOrange)', 2) + (wing === 'up' ? up(92, 100, .62) : '') + leg(50) + leg(70) +
    path(down(60, 98, 38, 35, 34), 'url(#fDown)', 1.6, '#8a4a1c') +
    feather(62, 22, 222, 24, 4, 'url(#fOrange)', -2) + feather(66, 20, 244, 26, 4, 'url(#fRed)', -2) + feather(71, 20, 264, 20, 3.6, 'url(#fOrange)', -2) +
    '<ellipse cx="74" cy="104" rx="19" ry="22" fill="#fff3cf" opacity=".75"/>' + path(down(72, 44, 27, 25, 28, .03), 'url(#fDown)', 1.6, '#8a4a1c') + '<ellipse cx="70" cy="66" rx="19" ry="9" fill="#f8ce69"/>' +
    path('M94 50C99 52 103 53 106 56C102 59 97 58 93 55Z', '#b06a24', 1.5) + path('M94 40C102 38 109 44 110 54C105 50 100 51 93 52C91 47 92 42 94 40Z', 'url(#fBill)', 1.5) +
    (eye === 'shut' ? stroke('M74 43q6 5 12 0', 2.4) : `<ellipse cx="80" cy="42" rx="6.2" ry="6" fill="#7a3a1a" stroke="${LINE}" stroke-width="1.8"/><circle cx="81" cy="${eye === 'up' ? 40 : 42}" r="3.8" fill="#1c0d10"/><circle cx="82.6" cy="${eye === 'up' ? 38.6 : 40.2}" r="1.4" fill="#fff"/>`) +
    stroke('M73 33Q79 30 85 32', 1.5, '#a8642a', .7) + stroke('M60 58q4 4 8 1M54 48q3 4 7 2M44 88q4 4 8 1M56 100q4 4 8 1M70 92q4 4 8 1M46 112q4 4 8 1M74 116q4 4 8 1', 1.4, '#c98a2c', .8) +
    (wing === 'up' ? up(34, 90, -.62) : fan(4, [40, 88], [46, 104], 112, 92, 36, 22, 6, 'url(#fOrange)', 2) + path('M34 94C32 82 42 76 50 80C58 86 56 98 50 104C44 98 38 94 34 94Z', 'url(#fDown)'));
}
// The egg, 78 x 104.
const egg = crack => path('M0 62C0 26 20 0 39 0C58 0 78 26 78 62C78 88 60 104 39 104C18 104 0 88 0 62Z', 'url(#fEgg)', 2.2) +
  [[22, 44, 3.4], [30, 58, 2], [52, 66, 4], [44, 28, 2.6], [58, 48, 2], [36, 78, 3], [20, 70, 2.4], [62, 78, 2.6], [50, 88, 2], [34, 18, 1.8], [56, 34, 1.6], [12, 56, 1.8], [44, 48, 1.4], [28, 90, 1.8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .8)}" fill="#a8542a" opacity=".7"/>`).join('') +
  (crack ? stroke('M2 48l11 9 7 -11 10 13 9 -12 8 11 12 -10 8 9 10 -7', 2.4) + stroke('M30 59l-4 11M47 58l5 10', 1.6) : '');

const grad = (id, stops, v = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${v}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const H = 'x1="0" y1="0" x2="1" y2="0"';
// Shared paint; the page must include this once inside <defs>.
const paint = grad('fRed', [[0, '#f0682a'], [.55, '#cf3420'], [1, '#8e1b1c']], H) + grad('fOrange', [[0, '#ffb340'], [.6, '#f07a24'], [1, '#d2471f']], H) + grad('fGold', [[0, '#ffe08a'], [.6, '#ffc042'], [1, '#f08f2a']], H) +
  grad('fBody', [[0, '#e8522a'], [.5, '#d63f22'], [1, '#a82a1e']], 'x1=".7" y1="0" x2=".2" y2="1"') + grad('fBreast', [[0, '#ffc45a'], [.6, '#f89a38'], [1, '#e0622a']]) + grad('fHead', [[0, '#f0642c'], [1, '#d23e22']], 'x1=".8" y1="0" x2=".1" y2="1"') +
  grad('fBill', [[0, '#f3c25a'], [.6, '#c98a32'], [1, '#5a3a22']], 'x1="0" y1="0" x2="1" y2=".8"') + grad('fDown', [[0, '#ffe9a0'], [.6, '#f7c75a'], [1, '#dd9a3a']]) + grad('fEgg', [[0, '#fff6df'], [.6, '#f4dcb4'], [1, '#d9b07c']], 'x1=".3" y1="0" x2=".8" y2="1"');
// Each pose is drawn once and reused, which keeps the page small.
const used = new Map();
const pose = (kind, draw) => (o = {}) => {
  const id = [kind, o.wing || 'down', o.eye || 'look', o.beak || 'open'].join('-');
  if (!used.has(id)) used.set(id, `<g id="${id}">${draw(o)}</g>`);
  return `<use href="#${id}"/>`;
};
const poses = () => [...used.values()].join('');
module.exports = { bird: pose('bird', drawBird), chick: pose('chick', drawChick), egg, paint, poses };
