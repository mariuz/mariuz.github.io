const K = require('./kit.js');
const { INK, S, T, cap, say, at, p, line, el, R, wash, bird, chick, egg, nest, person, jim, ann, don, cat, crt, kbd, db, doc, table, tower, desk, sign, tree, cloud, gear, flame, arrow, burst, mail, lock, check, P, tone, lit, shadow } = K;
const X = 35, W = 630, H2 = 309, X2 = 356;
const A = { a: 'middle' };

// the official Firebird logo, shown once, on the about page; the narrator stays a drawing
const LOGO = require('./logo.js');
const SRC = {
  ann: ["Ann Harrison's reminiscences on InterBase's beginnings (firebirdsql.org)", 'https://www.firebirdsql.org/en/ann-harrison-s-reminiscences-on-interbase-s-beginnings/'],
  jim: ['How Jim Starkey remembers it (firebirdsql.org)', 'https://www.firebirdsql.org/en/how-jim-starkey-remembers-it/'],
  faq: ['History of Firebird, a timeline (Firebird FAQ)', 'https://firebirdfaq.org/faq238'],
  hist: ['Historical reference (firebirdsql.org)', 'https://www.firebirdsql.org/en/historical-reference/'],
  paper: ['Software release history (Firebird Enterprise Whitepaper)', 'https://firebirdsql.org/file/documentation/papers_presentations/html/paper-fbent-history.html'],
  retro: ['Firebird Foundation retrospective (firebirdsql.org)', 'https://firebirdsql.org/en/firebird-foundation-retrospective/'],
  wiki: ['Firebird (database server) (Wikipedia)', 'https://en.wikipedia.org/wiki/Firebird_(database_server)'],
  wikiIB: ['InterBase (Wikipedia)', 'https://en.wikipedia.org/wiki/InterBase'],
  cert: ['Vulnerability note VU#247371 (CERT/CC)', 'https://www.kb.cert.org/vuls/id/247371'],
  fb25: ['Firebird 2.5 is released (firebirdsql.org, 2010)', 'https://firebirdsql.org/en/news/firebird-2-5-released-10044'],
  rn25: ['Firebird 2.5 release notes', 'https://www.firebirdsql.org/file/documentation/release_notes/html/en/2_5/rlsnotes25.html'],
  fb3: ['Firebird 3.0 is released (firebirdsql.org)', 'https://firebirdsql.org/en/news/firebird-3-0-is-released/'],
  rn3: ['Firebird 3.0 release notes', 'https://www.firebirdsql.org/file/documentation/release_notes/html/en/3_0/rlsnotes30.html'],
  repo: ['The Firebird source repository (GitHub)', 'https://github.com/FirebirdSQL/firebird'],
  org: ['The FirebirdSQL organisation (GitHub)', 'https://github.com/FirebirdSQL'],
  issues: ['Firebird issue tracker (GitHub)', 'https://github.com/FirebirdSQL/firebird/issues'],
  pulls: ['Merged pull requests (GitHub)', 'https://github.com/FirebirdSQL/firebird/pulls?q=is%3Apr+is%3Amerged'],
  j2g: ['jira-to-github-issues, the migration tool (GitHub)', 'https://github.com/FirebirdSQL/jira-to-github-issues'],
  mJay: ['Jaybird releases and tags (GitHub)', 'https://github.com/FirebirdSQL/jaybird/tags'],
  mNet: ['Firebird .NET provider releases (GitHub)', 'https://github.com/FirebirdSQL/NETProvider/releases'],
  mOdbc: ['Firebird ODBC driver releases (GitHub)', 'https://github.com/FirebirdSQL/firebird-odbc-driver/releases'],
  mPhp: ['php-firebird releases (GitHub)', 'https://github.com/FirebirdSQL/php-firebird/releases'],
  mFdb: ['FDB release history (PyPI)', 'https://pypi.org/project/fdb/#history'],
  mPy: ['firebird-driver release history (PyPI)', 'https://pypi.org/project/firebird-driver/#history'],
  mGo: ['firebirdsql for Go, tags (GitHub)', 'https://github.com/nakagami/firebirdsql/tags'],
  mFbx: ['fbx, the Go driver of the Firebird project (GitHub)', 'https://github.com/FirebirdSQL/fbx'],
  mNode: ['node-firebird versions (npm)', 'https://www.npmjs.com/package/node-firebird?activeTab=versions'],
  mNodeN: ['node-firebird-drivers (GitHub)', 'https://github.com/asfernandes/node-firebird-drivers'],
  mRust: ['rsfbclient versions (crates.io)', 'https://crates.io/crates/rsfbclient/versions'],
  fb4: ['Firebird 4.0 is released (firebirdsql.org)', 'https://firebirdsql.org/en/news/firebird-4-0-is-released/'],
  rn5: ['Firebird 5.0 release notes', 'https://www.firebirdsql.org/file/documentation/release_notes/html/en/5_0/rlsnotes50.html'],
  gh: ['Firebird releases (GitHub)', 'https://github.com/FirebirdSQL/firebird/releases'],
  road: ['Firebird 6 roadmap (firebirdsql.org, October 2026)', 'https://firebirdsql.org/en/roadmap-v6/'],
  drv: ['Firebird drivers (firebirdsql.org)', 'https://firebirdsql.org/en/drivers/'],
  news: ['Firebird news, November and December 2026 (firebirdsql.org)', 'https://firebirdsql.org/en/news/'],
  jay: ['Jaybird JDBC driver downloads (firebirdsql.org)', 'https://firebirdsql.org/en/jdbc-driver/'],
  node: ['node-firebird (GitHub)', 'https://github.com/hgourvest/node-firebird'],
  go: ['firebirdsql for Go (GitHub)', 'https://github.com/nakagami/firebirdsql'],
  rust: ['rsfbclient for Rust (GitHub)', 'https://github.com/fernandobatels/rsfbclient'],
  lisp: ['cl-firebird for Common Lisp (GitHub)', 'https://github.com/mariuz/cl-firebird'],
  rn4: ['Firebird 4.0 release notes', 'https://www.firebirdsql.org/file/documentation/release_notes/html/en/4_0/rlsnotes40.html'],
  docker: ['Firebird Docker images (firebirdsql.org)', 'https://firebirdsql.org/en/docker/'],
  kube: ['Kubebird, a Kubernetes operator for Firebird (GitHub)', 'https://github.com/henryx/kubebird'],
  efb: ['Electric Firebird, firebird-wasm (GitHub)', 'https://github.com/mariuz/electric-firebird'],
  efbdemo: ['Electric Firebird SQL console, in your browser', 'https://mariuz.github.io/electric-firebird/'],
  doom: ['Firebird DOOM, source and how it works (GitHub)', 'https://github.com/mariuz/firebird-doom'],
  play: ['Play Firebird DOOM in the browser', 'https://mariuz.github.io/firebird-doom/'],
};

// brown speckles around a point, for eggshell
const specks = (c, x, y) => c + [[-24, -4, 3], [-10, 8, 2], [4, -6, 2.6], [16, 6, 3.2], [26, -8, 2], [-2, 14, 1.8], [-18, 10, 1.8], [10, 14, 2]].map(([a, b, q]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="${q}" ry="${q * .8}" fill="#a8542a" opacity=".7"/>`).join('');
// a labelled plaque with a coloured edge: tag() is the art, tagT() the words
const tag = (x, y, w, c) => shadow(x + w / 2, y + 62, w / 2, 5) + R(x, y, w, 60, '#fbf4e3', 4) + R(x, y, 9, 60, c, 2);
const tagT = (x, y, a, b, size = 22, sub = 17) => T(x + 20, y + 26, a, size) + T(x + 20, y + 48, b, sub, { c: '#6b5a50' });
const tags = (list, w, size, sub) => [list.map(([x, y, , , c]) => tag(x, y, w, c)).join(''), list.map(([x, y, a, b]) => tagT(x, y, a, b, size, sub)).join('')];
const dashed = (d, c = '#4a3a34', w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="9 7" stroke-linecap="round"/>`;
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => SRC[k]), art: art() });

/* ---------- cover ---------- */
page('cover', '42 Years of Firebird',
  'Cover: a red and gold phoenix stands on a hill at sunrise, wings raised, beside a cracked eggshell; a winding path leads back to a small house in the woods.',
  'An illustrated history of the Firebird relational database, from a spare bedroom in Groton, Massachusetts in 1984 to 2026. About fifteen minutes to read.', [],
  () => {
    const rays = Array.from({ length: 13 }, (_, i) => { const a = Math.PI + i * Math.PI / 12; return `<path d="M350 640L${350 + Math.cos(a - .05) * 620} ${640 + Math.sin(a - .05) * 620}L${350 + Math.cos(a + .05) * 620} ${640 + Math.sin(a + .05) * 620}Z" fill="#ffd27a" opacity=".38"/>`; }).join('');
    return `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 560, 420, 260, '#ffc46b', .75) + rays + el(350, 640, 178, 178, '#ffd15c', '') +
      p('M-10 660C80 600 170 640 250 612C350 580 470 640 560 604C620 584 680 600 710 612V990H-10Z', '#a9c3a0', '') +
      [[40, 660, .8], [96, 648, .95], [160, 652, .75], [530, 640, .8], [676, 646, .9]].map(([x, y, s]) => at(x, y, s, tree('#7fa878'))).join('') +
      at(568, 566, .68, p('M0 50L60 4L120 50Z', '#8c4a3a') + R(12, 50, 96, 70, '#f4e3c4') + R(26, 64, 24, 24, '#9fd3e0') + R(68, 70, 24, 50, '#7a5a44') + p('M86 24V0H100V35Z', '#b86b52')) +
      p('M-10 760C120 690 260 700 380 716C520 734 640 720 710 700V990H-10Z', '#6f9f68', '') +
      p('M618 646C606 700 520 704 524 756C530 806 600 812 596 900H676C680 800 606 792 594 752C588 712 654 694 636 646Z', '#efd6a2', '') +
      p('M-10 872C160 830 420 900 710 850V990H-10Z', '#4f8357', '') +
      at(214, 500, 1.5, bird({ wing: 'up' })) +
      shadow(566, 906, 52, 7) + at(520, 826, 1, specks(p('M0 34L9 28 15 36 24 24 33 37 41 27 50 38 58 25 66 35 72 29 78 36C80 66 62 82 39 82C16 82 -2 66 0 34Z', 'url(#fEgg)'), 39, 60)) +
      at(598, 846, .8, p('M0 30L10 20 17 29 28 16 36 28 46 14 56 34C50 52 8 52 0 30Z', 'url(#fEgg)')) +
      line('M60 900l6 -22M74 902l2 -26M88 902l10 -20M620 900l6 -22M634 902l2 -26M650 902l10 -20M180 930l4 -18M194 930l8 -16', 4, '#2f6140') + '</g>' +
      `<g class="brush" text-anchor="middle">${[['42 Years', 156, 540, '#7d1f1a'], ['of Firebird', 254, 540, '#b5411f'], ['1984–2026', 318, 230, '#4a3a34']].map(([t, y, w, c]) => `<text x="350" y="${y}" font-size="${(w / K.width(t, 1, K.brush)).toFixed(1)}" fill="${c}">${t}</text>`).join('')}</g>`;
  });

page('about', 'About this book',
  'A quiet page. At the top the official Firebird logo. At the bottom an egg, a chick and a grown phoenix stand in a row, with a short note introducing the narrator.',
  'Published by Mariuz (Popa Marius Adrian), who builds tools and experiments around Firebird. Every page lists its sources. The format is a homage to Bytebase’s “40 Years of Postgres”; the drawings, characters and text here are original. The Firebird logo is the Firebird Project’s own file from firebirdsql.org, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo.',
  [], () => {
    const id = [['https://www.bytebase.com/40-years-of-postgres/']];
    return `<rect width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 560, 260, 120, '#ffe2a8', .8) + line('M110 640H590', 3) +
      at(150, 548, .9, egg()) + at(268, 516, .84, chick()) + at(420, 446, .82, bird({ wing: 'down' })) + '</g>' + LOGO.logo(280, 250, 140) +
      [['1984', 186], ['the InterBase years', 322], ['2000 and after', 506]].map(([t, x]) => T(x, 676, t, 23, { ...A, c: '#7a5a50' })).join('') +
      T(70, 766, 'Your guide', 30) + ['An egg, then a chick, then a phoenix. One bird the whole way:', 'the code that began as InterBase is the code that became Firebird.'].map((l, i) => T(70, 802 + i * 30, l, 21)).join('') +
      T(70, 882, 'The people are illustrations, not likenesses.', 20, { c: '#7a5a50' }) + T(70, 908, 'Speech bubbles are invented. Dates and facts are sourced.', 20, { c: '#7a5a50' });
  });
pages[1].src = [['40 Years of Postgres (Bytebase), the inspiration for this format', 'https://www.bytebase.com/40-years-of-postgres/'], ['More Firebird projects by Mariuz', 'https://mariuz.github.io/'], LOGO.SRC.fbsql, LOGO.SRC.fblogos, LOGO.SRC.fbbrand, LOGO.SRC.logosrc];

/* ---------- 1 ---------- */
page('before', 'Before the bird',
  'At DEC in the 1970s Jim Starkey types Datatrieve on a terminal while an egg sits in a nest. A tangle of linked boxes stands for network databases; then a tidy table appears and the egg starts tapping.',
  'In the 1970s Jim Starkey wrote Datatrieve at Digital Equipment Corporation, a query language that ran over flat files. Conventional wisdom said only network databases could carry commercial work. Datatrieve’s users wanted more: flexibility, better concurrency and atomic transactions.',
  ['ann', 'faq'], () =>
  P(X, 92, W, 258, '#e9f1ec', () => [
    wash(120, 90, 170, 80, '#bcd9cf') + R(470, 66, 124, 76, '#bfe3ef') + line('M532 66v76M470 104h124') + desk(198) + at(150, 66, .9, jim({ arm: 'type' })) + at(290, 62, 1, crt('DATA\nTRIEVE', { size: 22 })) + at(300, 206, .95, kbd()) + at(500, 188, .8, nest()) + at(506, 122, .72, egg()) + at(498, 196, .86, nest()),
    cap(12, 12, 'DEC · 1976') + cap(132, 12, 'Jim Starkey writes a query language for plain files.', 490)]) +
  P(X, 362, W, 236, '#fbe9dc', () => {
    const b = [[250, 60], [340, 110], [270, 160], [430, 62], [440, 166], [530, 116], [350, 190]];
    return [wash(400, 130, 190, 90, '#f6c9ae') + line('M280 76C360 20 420 130 460 80C520 10 560 100 556 130M280 76C230 130 420 140 370 126C330 110 470 200 468 182M300 176C340 100 420 60 460 80M380 206C460 240 560 190 556 130M370 126C420 40 560 60 556 130M300 176C210 120 260 80 280 76', 3, '#b04a3a') +
      b.map(([x, y]) => R(x, y, 60, 32, '#fff', 4) + line(`M${x + 10} ${y + 12}h40M${x + 10} ${y + 21}h26`, 2.2, '#8a98a5')).join('') + at(50, 116, .88, person({ style: 'bob', hair: '#3a2a3a', shirt: '#7a6a9a', mood: 'flat', arm: 'point' })),
      cap(12, 12, 'Serious business runs on network databases.') + say(134, 80, 'Follow the pointers...', 260, 112, 112)];
  }) +
  P(X, 610, W, 226, '#fdf3d6', () => [
    wash(250, 130, 180, 80, '#ffe09a') + desk(176, 630, 300) + at(170, 76, 1.1, table(170, 100)) + at(470, 168, .9, nest()) + at(474, 92, .84, egg(1)) + at(466, 176, .97, nest()) + burst(506, 96, 44),
    cap(12, 12, 'Rows and columns look simpler. Can they keep up?') + say(440, 84, 'Tap. Tap.', 200, 486, 110)]) +
  `<g><rect x="35" y="850" width="630" height="76" rx="3" fill="#f3e4c8"/></g>` + T(60, 883, 'Jim Starkey', 27) + T(60, 911, 'Wrote Datatrieve, then InterBase, the ancestor of Firebird.', 22, { c: '#a03c1a' }));

/* ---------- 2 ---------- */
page('eureka', 'Eureka, in the shower',
  'A house in the woods with steam pouring from a bathroom window and a shout of Eureka. Below, old and new copies of a record sit side by side, a reader looks calmly at the old one, and an undo simply drops the new copy.',
  'The idea has an address: a blue-tiled shower at 297 Reedy Meadow Road, Groton. Starkey had been playing with keeping shadow copies of records so readers got a repeatable view. One morning he saw that shadows could also prevent update conflicts and undo failed transactions. He began coding a database called jrd.',
  ['ann', 'wikiIB'], () =>
  P(X, 92, W, 290, '#d8ecf0', () => [
    wash(330, 60, 320, 60, '#fff3c9') + at(70, 240, 1.5, tree()) + at(150, 232, 1.2, tree('#5c9150')) + at(560, 238, 1.6, tree()) + at(620, 232, 1.1, tree('#5c9150')) + p('M-10 226C200 210 420 214 640 228V300H-10Z', '#9cc08a') +
    p('M196 110L330 34L464 110Z', '#8c4a3a') + R(214, 110, 232, 136, '#f4e3c4') + line('M214 136h232M214 162h232M214 188h232M214 214h232', 1.6, '#d8bd90') + R(240, 170, 46, 76, '#7a5a44') + R(344, 122, 76, 66, '#8fd0e4') + line('M382 122v66M344 154h76') + at(340, 98, .9, cloud()) + at(372, 72, .8, cloud()) + at(404, 50, .6, cloud()),
    cap(12, 12, 'Groton, Massachusetts', 300) + say(526, 92, 'Eureka!', 200, 424, 138, 34)]) +
  P(X, 394, H2, 250, '#fdf3d6', () => [
    wash(150, 160, 120, 60, '#ffe09a') + at(50, 108, 1, doc(86, 100, '#e3ded2')) + at(176, 108, 1, doc(86, 100, '#fff')) + arrow(142, 158, 170, 158) + T(93, 232, 'old', 22, A) + T(219, 232, 'new', 22, A),
    cap(12, 12, 'Don’t overwrite a record. Keep the old one as a shadow.', 262)]) +
  P(X2, 394, H2, 250, '#e9f1ec', () => [
    wash(130, 150, 120, 60, '#bcd9cf') + desk(214, 309) + at(40, 92, .8, ann({ arm: 'hold' })) + at(156, 160, .72, doc(80, 80, '#e3ded2')) + at(236, 148, .6, doc(80, 100, '#fff')),
    cap(12, 12, 'Readers see a steady picture.', 262) + say(224, 98, 'All quiet here.', 120, 124, 128, 21)]) +
  P(X, 656, W, 270, '#fbe9dc', () => [
    wash(330, 170, 260, 80, '#f9d3b6') + desk(222) + at(96, 124, 1, doc(84, 96, '#e3ded2')) + at(262, 92, 1, `<g transform="rotate(16)">${doc(84, 96, '#fff')}</g>`) + line('M270 90L336 196M346 106L256 186', 7, '#e8452c') + p('M352 168H432L420 250H364Z', '#b9c3c9') + line('M380 180l4 58M404 180l-4 58', 2.4) + check('#2d9a5f').replace('<path', '<path transform="translate(124 104)"') + at(502, 212, .9, nest()) + at(506, 134, .86, egg(1)) + at(498, 220, .97, nest()) + burst(540, 138, 48),
    cap(12, 12, 'Need to undo? Drop the new copy. The old one never left.') + say(514, 92, 'Crack!', 200, 540, 130)]));

/* ---------- 3 ---------- */
page('door', 'A door for a desk',
  'Jim codes at a desk made from a door laid over two filing cabinets in a spare room. Two Siamese cats sleep on warm computers, a technician vacuums up cat hair, and a chick hatches next to a sign reading Groton Database Systems.',
  'Starkey founded the company the day after Labor Day weekend in 1984, and Don DePalma and Ann Harrison joined him. Starting capital was $243.50: a comfortable chair, and two filing cabinets to hold up the door that served as a desk. Workstation maker Apollo was the first major deal. Groton Database Systems left its initials behind, and “gds” still turns up in Firebird today.',
  ['ann', 'jim', 'faq'], () =>
  P(X, 92, W, 280, '#fdf0d8', () => [
    wash(200, 80, 240, 70, '#ffe0a0') + R(40, 66, 96, 84, '#bfe3ef') + line('M88 66v84M40 108h96') + at(62, 152, .44, tree()) + p('M-10 250H640V290H-10Z', '#c98b5a') +
    at(226, 66, .9, jim({ arm: 'type' })) + R(170, 196, 330, 16, '#b5763d') + `<circle cx="482" cy="204" r="5" fill="#ffd84d" stroke="${INK}" stroke-width="2"/>` + R(184, 212, 66, 58, '#9fb0b8') + R(420, 212, 66, 58, '#9fb0b8') + line('M184 240h66M420 240h66M210 226h14M210 254h14M446 226h14M446 254h14') + at(360, 86, .78, crt('jrd', { size: 30 })) + at(530, 168, .62, p('M0 10C0 -6 60 -6 60 10V60H120V90H0Z', '#7a6a9a') + line('M20 90v40M100 90v40', 6)),
    cap(12, 12, 'September 1984') + cap(170, 12, 'A spare bedroom, a door, two filing cabinets.', 440) + say(548, 104, 'Total budget: $243.50', 120, 488, 150, 22)]) +
  P(X, 384, H2, 256, '#e9f1ec', () => [
    wash(150, 150, 130, 70, '#bcd9cf') + desk(220, 309) + at(26, 128, .78, crt('zzz')) + at(168, 128, .78, crt('zz')) + at(28, 72, .9, cat()) + at(172, 72, .9, cat('#f0e2c8', '#5a4438')),
    cap(12, 12, 'Cassandra and Hector on duty.', 280)]) +
  P(X2, 384, H2, 256, '#fbe9dc', () => [
    wash(160, 150, 130, 70, '#f6c9ae') + p('M-10 226H320V260H-10Z', '#c98b5a') + at(44, 100, .74, person({ style: 'short', hair: '#222', shirt: '#4a6fa5', arm: 'hold' })) + line('M164 206L222 112', 8, '#7a8890') + p('M140 206H196L206 226H130Z', '#b9c3c9') + at(232, 134, .7, crt('!')) + [[180, 180], [214, 196], [222, 172], [206, 160]].map(([x, y]) => line(`M${x} ${y}q6 -8 10 0t10 -2`, 2, '#7a5a44')).join(''),
    cap(12, 12, 'Apollo’s crew comes weekly to vacuum out the cat hair.', 276)]) +
  P(X, 652, W, 274, '#d8ecf0', () => [
    wash(300, 120, 260, 80, '#fff3c9') + p('M-10 222C200 208 420 212 640 224V280H-10Z', '#9cc08a') + line('M92 232V120M330 232V120', 8, '#8a5a34') + at(66, 88, 1, sign(290, '', '#fff', 26, 86)) + T(211, 126, 'GROTON DATABASE', 27, { ...A }) + T(211, 158, 'SYSTEMS', 27, A) + at(430, 108, .9, chick({ wing: 'up' })) + specks(p('M418 214L430 203 440 216 452 200 463 217 476 203 488 218 499 202 511 215 524 203 536 214C540 250 516 262 478 262C440 262 416 250 418 214Z', 'url(#fEgg)'), 478, 238),
    cap(12, 12, 'The company is named after the town.') + say(536, 78, 'Hello, world!', 200, 512, 132)]));

/* ---------- 4 ---------- */
page('versions', 'Readers don’t block writers',
  'First, a queue of grumpy people waits behind a padlocked table. Then a record is shown as a chain of versions, with a reader on version 2 while a writer adds version 3. Finally the chick sweeps old versions into a dustpan.',
  'This is the multi-generational architecture, today usually called MVCC. Each update creates a new record version, so a long report can read a consistent snapshot while others keep writing. Rollback is simple and crash recovery is automatic. The price is housekeeping: versions nobody needs must be swept away.',
  ['ann', 'wiki'], () =>
  P(X, 92, W, 236, '#f3dfdc', () => [
    wash(460, 130, 160, 70, '#e8b8b0') + p('M-10 216H640V240H-10Z', '#c0a09a') + at(30, 96, .8, person({ style: 'bald', hair: '#555', shirt: '#8a98a5', mood: 'flat' })) + at(146, 96, .8, ann({ mood: 'flat' })) + at(262, 96, .8, don({ mood: 'flat' })) + at(424, 92, 1.1, table(140, 100)) + at(470, 104, 1.15, lock()),
    cap(12, 12, 'The old way: one at a time, please.') + say(400, 78, 'Still waiting...', 200, 336, 128)]) +
  P(X, 340, W, 330, '#fdf3d6', () => [
    wash(320, 180, 280, 90, '#ffe09a') + [['v1', 60, '#e3ded2'], ['v2', 250, '#cfe6dc'], ['v3', 440, '#ffd9b0']].map(([t, x, c]) => at(x, 92, 1, R(0, 0, 128, 78, c, 6) + T(64, 50, t, 36, A))).join('') + arrow(246, 131, 194, 131) + arrow(436, 131, 384, 131) + at(120, 216, .74, ann({ arm: 'point' })) + arrow(248, 246, 300, 180, '#1d8a8a', 5) + at(560, 216, .74, don({ arm: 'point' }), 1) + arrow(460, 250, 500, 180, '#e0561c', 5),
    cap(12, 12, 'The new way: every change adds a version.') + T(66, 252, 'reader', 25, { ...A, c: '#146a6a' }) + T(590, 252, 'writer', 25, { ...A, c: '#b5400f' }) + say(352, 226, 'I’m reading v2.', 150, 218, 258, 21) + say(370, 288, 'I’m saving v3.', 150, 486, 270, 21)]) +
  P(X, 682, W, 244, '#e9f1ec', () => [
    wash(260, 150, 220, 70, '#bcd9cf') + p('M-10 206H640V250H-10Z', '#b9d3c6') + at(112, 74, .95, chick({ wing: 'up' })) + line('M98 112L214 200', 7, '#8a5a34') + p('M200 186L228 176L262 214L214 222Z', '#e8c15a') + line('M218 198l12 18M230 190l16 22', 2) + at(282, 162, .62, doc(70, 74, '#e3ded2')) + at(330, 178, .55, `<g transform="rotate(-14)">${doc(70, 74, '#e3ded2')}</g>`) + at(380, 160, .62, `<g transform="rotate(10)">${doc(70, 74, '#e3ded2')}</g>`) + p('M470 196H590L576 226H486Z', '#e0561c') + line('M590 198l36 -22', 8, '#e0561c') + T(530, 218, '', 16),
    cap(12, 12, 'When nobody needs an old version, sweep it out.') + say(346, 108, 'Tidy database, fast database.', 170, 226, 122)]));

/* ---------- 5 ---------- */
page('name', 'Picking a name',
  'Three columns of syllables on a blackboard with Inter, ba and se circled. A small office with a sagging floor sits above a donut shop. Someone trips over a power cord; a moment later the database is simply back.',
  'Better names kept failing trademark search, so the founders made lists and took a syllable from each column: InterBase, around 1986. By then they were a company of seven, working above what became a donut shop. They ran everything on their own database, and tripping over the power cord was a regular test of crash recovery.',
  ['jim', 'ann', 'faq'], () =>
  P(X, 92, W, 290, '#f1e3cc', () => {
    const c = (x, L, k) => L.map((t, i) => T(x, 128 + i * 42, t, 33, { ...A, c: i === k ? '#ffe06a' : '#b9d3c6' })).join('');
    return [R(150, 66, 450, 206, '#2f5d50', 4) + line('M300 82v172M450 82v172', 2, '#8fb5a6') + at(6, 110, .9, ann({ arm: 'point' })) + line('M180 160C180 136 274 136 274 160C274 184 180 184 180 160ZM346 116C346 94 410 94 410 116C410 140 346 140 346 116ZM488 202C488 178 560 178 560 202C560 226 488 226 488 202Z', 3.5, '#ffe06a') + at(566, 190, .62, chick()),
      cap(12, 12, 'One syllable from column A, one from B, one from C.') + c(226, ['Data', 'Inter', 'Rela', 'Omni'], 1) + c(378, ['ba', 'to', 'vi', 'lo'], 0) + c(524, ['nix', 'rex', 'se', 'dex'], 2)];
  }) +
  P(X, 394, W, 270, '#d8ecf0', () => [
    at(60, 60, 1, cloud()) + at(500, 50, 1.1, cloud()) + p('M-10 236H640V280H-10Z', '#b9b3a8') + R(150, 84, 330, 156, '#f2d2b0') + p('M136 84H494L480 62H150Z', '#8c4a3a') + [0, 1, 2, 3].map(i => R(172 + i * 76, 98, 50, 44, '#fff3c9') + el(197 + i * 76, 124, 10, 11, ['#f2c6a0', '#c98f66', '#f2c6a0', '#8d5b3c'][i]) + p(`M${182 + i * 76} 142q15 -16 30 0Z`, ['#4f7d6a', '#9a4f6b', '#c98b3b', '#4a6fa5'][i])).join('') + line('M150 156Q315 172 480 156', 5) + R(170, 184, 190, 56, '#bfe3ef') + R(392, 176, 60, 64, '#7a5a44') + at(170, 164, 1, R(0, 0, 190, 34, '#f59ab0', 4)) + el(520, 170, 32, 32, '#e8a05c') + el(520, 170, 11, 11, '#d8ecf0') + line('M500 154l6 6M532 150l-4 8M544 172l-9 1M506 190l6 -6', 4, '#e0466a') + T(265, 188, 'DONUTS', 25, A),
    cap(12, 12, 'Seven people, one sagging floor.') + say(544, 66, 'Smells better than the dry cleaner!', 124, 466, 124, 20)]) +
  P(X, 676, H2, 250, '#fbe9dc', () => [
    wash(150, 150, 130, 60, '#f6c9ae') + p('M-10 216H320V260H-10Z', '#c98b5a') + at(192, 104, .74, crt('', { c: '#222' })) + `<g transform="rotate(-20 90 150)">${at(50, 92, .68, don({ arm: 'both', mood: 'oh' }))}</g>` + line('M204 206C170 232 140 200 108 226C90 238 70 232 52 230', 5) + R(28, 222, 24, 16, '#fff'),
    cap(12, 12, 'Trip over the power cord?')]) +
  P(X2, 676, H2, 250, '#e9f1ec', () => [
    wash(150, 150, 130, 60, '#bcd9cf') + desk(208, 309) + at(38, 90, .88, crt('READY', { size: 26 })) + at(186, 92, .8, chick({ wing: 'up', eye: 'shut' })),
    cap(12, 12, 'It just comes back.') + say(236, 76, 'Ta-da!', 120, 246, 106)]));

/* ---------- 6 ---------- */
page('fish', 'Changing hands',
  'A big fish, Borland, has its jaws around a middle fish, Ashton-Tate, which has its jaws around a small one, InterBase. Then the chick arrives in California with a suitcase and gets new tools: stored procedures, a Windows port and SuperServer.',
  'Ashton-Tate, the dBASE company, took a stake and then exercised its option to buy InterBase in 1991. That October Borland bought Ashton-Tate and got InterBase, then at version 3, with it. Part of the company moved to Scotts Valley, California. Under Borland it gained stored procedures, a Windows port and SuperServer.',
  ['jim', 'hist', 'faq'], () =>
  P(X, 92, W, 330, '#bfe3ef', () => {
    // a fish is drawn at 270x120; with `prey` its jaws gape, and the prey sits between the mouth cavity and the body
    const fish = (x, y, s, c, prey) => {
      const g = t => `<g transform="translate(${x} ${y}) scale(${s})">${t}</g>`, o = prey ? 34 : 0, cols = prey ? 6 : 9;
      const scales = Array.from({ length: cols * 3 }, (_, i) => `M${92 + o + (i % cols) * 13 + (i / cols | 0) % 2 * 6} ${34 + (i / cols | 0) * 16}q6 6 0 12`).join('');
      const body = prey ? 'M2 2C36 -14 100 -12 146 8C178 18 196 36 214 48C218 58 218 66 214 76C194 94 176 112 144 118C100 132 50 136 12 124C8 120 8 114 14 112C44 106 66 90 84 64C64 42 40 24 6 14C0 12 -2 6 2 2Z' : 'M0 60C30 14 92 -4 146 10C178 18 196 36 214 48C218 58 218 66 214 76C194 90 176 106 144 112C90 122 30 104 0 60Z';
      const belly = prey ? 'M14 123C50 134 100 130 144 117C174 108 194 92 212 76C170 96 120 108 72 92C58 106 38 112 14 114Z' : 'M8 66C40 104 92 116 144 110C174 104 194 90 212 76C170 92 90 100 8 66Z';
      return (prey ? g(p('M6 10C40 20 70 40 86 64C70 92 44 108 14 116C34 86 32 40 6 10Z', '#4a1a1a')) + prey + g('<path d="M34 22C58 32 74 48 86 64C74 84 60 98 40 108C56 80 54 48 34 22Z" fill="#2a0c0c" opacity=".5"/>') : '') + g(
        p('M92 10C108 -22 156 -22 178 6L166 20C140 8 116 6 92 10Z', tone(c, -.08)) + p('M112 110C118 130 136 136 150 130L146 106Z', tone(c, -.08)) + p('M200 46C226 34 244 14 268 6C256 34 252 48 254 62C254 80 260 96 270 114C246 106 226 90 200 78Z', tone(c, -.06)) +
        (prey ? p('M14 16L19 27 25 20L31 32 37 26L42 39 49 33L53 46 60 42M20 111L24 100 31 107L36 95 43 101L47 88 55 92L58 79 66 83', '#fdf6e4') : '') + p(body, c) + `<path d="${belly}" fill="#fff" opacity=".28"/>` + line(scales, 1.8, tone(c, -.2)) + line(`M${prey ? 100 : 70} ${prey ? 18 : 22}c16 20 16 ${prey ? '66 -4 88' : '60 -4 80'}`, 2.6) + p(`M${88 + o} 66c16 -6 36 2 44 16c-16 4 -34 0 -44 -16Z`, tone(c, -.1)) + line('M212 54L256 24M214 62L252 62M212 70L258 98M108 8L118 -8M128 8L142 -8M148 12L162 -2', 1.6, tone(c, -.25)) +
        `<g transform="translate(${prey ? 30 : 0} ${prey ? -26 : 0})">` + el(42, 46, 7.5, 7.5, '#e8d9a8') + `<circle cx="41" cy="46" r="4.2" fill="#1c1210"/><circle cx="39.5" cy="44.5" r="1.2" fill="#fff"/></g>`);
    };
    return [wash(300, 170, 320, 120, '#dff2f6') + line('M20 80q14 -10 28 0t28 0M500 290q14 -10 28 0t28 0M40 300q14 -10 28 0t28 0M330 62q14 -10 28 0t28 0', 3, '#7fb6c8') +
      fish(225, 84, 1.5, '#c9604a', fish(122, 128, .8, '#d9a04c', fish(58, 152, .45, '#7fae86'))) + [[52, 158, 6], [38, 140, 4], [48, 124, 5]].map(([x, y, r]) => el(x, y, r, r, '#fff', `stroke="#7fb6c8" stroke-width="2"`)).join(''),
      cap(12, 12, '1991: a very busy year in the food chain.') + T(80, 246, 'InterBase', 23, A) + line('M90 227V211', 2.5) + T(172, 284, 'Ashton-Tate', 23, A) + line('M176 265V240', 2.5) + T(470, 160, 'Borland', 38, { ...A, c: '#fff' }) + say(112, 84, 'Is this normal?', 200, 66, 170)];
  }) +
  P(X, 434, H2, 492, '#fdf0d8', () => [
    wash(160, 160, 150, 90, '#ffd98a') + el(236, 136, 34, 34, '#ffc93c') + p('M-10 350C60 300 130 330 200 310C250 296 290 310 330 320V500H-10Z', '#9cc08a') + p('M-10 420C100 390 200 410 330 396V500H-10Z', '#e8cf98') + line('M62 420C66 340 58 290 70 232', 11, '#8a5a34') + [[-50, 10], [-40, -22], [0, -40], [42, -22], [50, 12]].map(([x, y]) => p(`M70 232Q${70 + x * .5} ${232 + y - 16} ${70 + x} ${232 + y + 12}Q${70 + x * .6} ${232 + y + 4} 70 232Z`, '#5c9150')).join('') + at(128, 290, 1.05, chick()) + R(246, 400, 50, 40, '#a8743c') + line('M260 400v-9h22v9', 4),
    cap(12, 12, 'Part of the company moves to Scotts Valley, California.', 270) + say(206, 240, 'Warmer than Groton.', 130, 206, 290)]) +
  P(X2, 434, H2, 240, '#e9f1ec', () => [
    wash(150, 140, 130, 60, '#bcd9cf') + desk(196, 309) + R(30, 96, 110, 100, '#fff', 4) + at(192, 92, .8, crt('EXECUTE\nPROCEDURE', { size: 18 })) + `<g text-anchor="start">${['CREATE', ' PROCEDURE', '  ... SUSPEND;', 'END'].map((l, i) => T(38, 120 + i * 21, l, 15)).join('')}</g>` + arrow(148, 142, 184, 142),
    cap(12, 12, 'New tools: stored procedures...', 280)]) +
  P(X2, 686, H2, 240, '#fbe9dc', () => [
    wash(150, 140, 130, 60, '#f6c9ae') + desk(206, 309) + at(34, 84, .82, tower('Super\nServer', '#ffe0b0')) + R(140, 92, 136, 104, '#4a8fb5', 4) + line('M208 92v104M140 144h136', 6),
    cap(12, 12, '...a Windows port, and SuperServer.', 280)]));

/* ---------- 7 ---------- */
page('lights', 'Lights out?',
  'A dark office with empty chairs and the chick holding a candle. Then letters fly between people around a world map. Finally a newspaper reads: InterBase goes open source.',
  'In late 1999 Borland, by then called Inprise, halted work on version 6. Its key InterBase people resigned. Customers and developers organised as the InterBase Developer Initiative and made it plain that serious businesses depended on the database. On 3 January 2000 Inprise announced it would open the source.',
  ['hist', 'paper', 'faq'], () =>
  P(X, 92, W, 270, '#2d2a44', () => [
    wash(420, 170, 130, 90, '#ffcf6a', .55) + R(60, 66, 130, 100, '#171630') + line('M125 66v100M60 116h130', 3) + el(158, 92, 12, 12, '#fff3c9', '') + p('M-10 226H640V280H-10Z', '#211e36') + R(230, 160, 120, 12, '#4a4468') + line('M244 172v58M336 172v58', 5) + at(254, 92, .56, crt('', { c: '#111' })) + R(90, 186, 70, 54, '#5a4a3a') + line('M90 200h70M112 186v-10M130 186v-18', 4) + at(410, 108, .86, chick({ eye: 'up' })) + R(528, 176, 18, 50, '#fff8e6') + at(537, 176, .34, flame()),
    cap(12, 12, 'Late 1999 · Version 6 is stopped. People leave.') + say(400, 82, 'Is this the end?', 200, 450, 112)]) +
  P(X, 374, W, 280, '#d8ecf0', () => [
    p('M40 110C80 70 160 70 190 100C200 130 160 140 150 170C140 210 120 200 116 170C80 160 40 150 40 110Z', '#b5d3a6', '') + p('M286 96C330 66 440 70 540 84C590 100 560 140 520 140C500 170 470 160 450 140C420 150 400 140 390 150C396 200 370 240 346 200C330 170 300 160 286 96Z', '#b5d3a6', '') + p('M510 196C540 180 586 190 580 220C560 240 516 236 510 196Z', '#b5d3a6', '') +
    line('M110 130Q220 50 330 116M330 116Q450 40 510 112M510 112Q590 160 546 208M110 130Q220 260 350 190M350 190Q450 260 546 208', 3, '#e0561c') + [[110, 130, '#c98b3b'], [330, 116, '#9a4f6b'], [510, 112, '#4f7d6a'], [546, 208, '#4a6fa5'], [350, 190, '#7a6a9a']].map(([x, y, c]) => p(`M${x - 19} ${y + 28}q19 -34 38 0Z`, c) + el(x, y, 13, 14, '#f2c6a0')).join('') + at(196, 66, .7, mail()) + at(404, 62, .7, mail()) + at(168, 168, .7, mail()) + at(430, 216, .7, mail()),
    cap(12, 12, 'The users refuse to let go.') + cap(12, 234, 'InterBase Developer Initiative') ]) +
  P(X, 666, W, 260, '#fdf3d6', () => [
    wash(300, 130, 260, 80, '#ffe09a') + desk(216) + at(120, 64, 1, `<g transform="rotate(-4)">${R(0, 0, 280, 172, '#fffdf4', 2) + line('M16 42h248', 2) + line('M16 118h70M16 132h70M16 146h60M98 118h70M98 132h60M98 146h70', 2.2, '#8a98a5') + R(184, 110, 80, 48, '#e3ded2') + `<text x="140" y="32" font-size="22" text-anchor="middle" fill="${INK}">THE DATABASE NEWS</text><text x="140" y="72" font-size="28" text-anchor="middle" fill="${INK}">InterBase to become</text><text x="140" y="102" font-size="28" text-anchor="middle" fill="${INK}">open source</text>`}</g>`) + at(470, 92, .92, chick({ wing: 'up' })),
    cap(12, 12, '3 January 2000') + say(500, 64, 'Open to everyone?', 220, 530, 98)]));

/* ---------- 8 ---------- */
page('rises', 'The phoenix rises',
  'On 25 July 2000 a treasure chest full of source code is opened. Below, in a tall panel, the chick has become a phoenix rising out of flames with wings spread.',
  'On 25 July 2000 InterBase 6.0 was released as open source, and Inprise ended talks to spin the product off. A source tree was up within 24 hours. Mark O’Donohue, in Australia, forked the code that same day, and by the end of the month the Firebird project was live on SourceForge.',
  ['hist', 'retro', 'paper'], () =>
  P(X, 92, W, 264, '#fdf0d8', () => [
    wash(250, 120, 210, 90, '#ffe09a') + p('M-10 220H640V270H-10Z', '#d9b27c') + p('M150 138L166 92H354L370 138Z', '#8a5a34') + [[176, 74, -8], [232, 60, 4], [290, 72, 10]].map(([x, y, r]) => at(x, y, .9, `<g transform="rotate(${r})">${doc(62, 84, '#fff')}</g>`)).join('') + R(146, 138, 228, 94, '#b5763d', 5) + line('M146 166h228', 3) + R(244, 152, 32, 34, '#ffd84d') + at(446, 98, .86, chick({ wing: 'up' })),
    cap(12, 12, '25 July 2000 · InterBase 6.0 source code is released.') + say(520, 78, 'All of it?!', 200, 506, 104) + T(260, 214, 'SOURCE', 27, A)]) +
  P(X, 368, W, 558, '#ffd9a0', () => {
    const r = Array.from({ length: 11 }, (_, i) => { const a = Math.PI * 1.04 + i * Math.PI * .092; return `<path d="M315 400L${315 + Math.cos(a - .06) * 700} ${400 + Math.sin(a - .06) * 700}L${315 + Math.cos(a + .06) * 700} ${400 + Math.sin(a + .06) * 700}Z" fill="#ffeab8" opacity=".75"/>`; }).join('');
    return [r + wash(315, 420, 300, 130, '#f9a11b', .8) + [[60, 560, 1.5], [150, 566, 1.9], [490, 566, 1.9], [580, 560, 1.5], [315, 566, 2.3], [230, 570, 1.7], [400, 570, 1.7]].map(([x, y, s]) => at(x, y, s, flame())).join('') + at(194, 130, 1.32, bird({ wing: 'up' })) + [[130, 570, 1], [270, 572, 1.1], [360, 572, 1.1], [510, 570, 1], [20, 570, 1], [620, 570, 1]].map(([x, y, s]) => at(x, y, s, flame())).join(''),
      cap(12, 12, 'Within a week, the code has a new home and a new name.') + say(520, 130, 'Hello again, world!', 150, 432, 218, 27) + T(96, 120, '', 20)];
  }));

/* ---------- 9 ---------- */
page('backdoor', 'politically / correct',
  'The phoenix and a developer read source code with a magnifying glass and spot something odd. A little door in the side of a database carries a login card: user politically, password correct. Calendars show 1994 to 2000. At last the door is boarded up.',
  'In December 2000 Frank Schlottmann-Gödde, reading the newly opened source, found an account compiled into the server: user “politically”, password “correct”. It had shipped since 1994 and could not be changed or removed. CERT published it in January 2001 and fixes followed from both Borland and the Firebird side. Opening the code is what exposed it.',
  ['cert', 'faq', 'wikiIB', 'hist'], () =>
  P(X, 92, W, 270, '#e3e8f3', () => [
    wash(330, 140, 260, 90, '#c5d0ea') + desk(226) + at(40, 94, .84, person({ style: 'short', hair: '#b58a4a', shirt: '#5a6a8a', arm: 'hold', mood: 'oh' })) + R(206, 66, 246, 150, '#12323a', 8) + el(352, 154, 44, 44, '#fff', `stroke="#b8935a" stroke-width="6" fill-opacity=".16"`) + line('M384 186L420 222', 12, '#8a5a34') + at(470, 74, .68, bird({ wing: 'hold' }), 0),
    cap(12, 12, 'December 2000 · Many eyes start reading.') + ['jrd/dyn.e', 'jrd/isc.c', 'jrd/jrd.c'].map((l, i) => T(222, 96 + i * 26, l, 20, { c: '#8fb5a6' })).join('') + T(352, 161, 'pwd.h', 25, { ...A, c: '#ffe06a' }) + say(560, 58, 'Hmm...', 120, 576, 92, 22)]) +
  P(X, 374, W, 300, '#f3dfdc', () => [
    wash(240, 160, 200, 100, '#e8b8b0') + p('M-10 266H640V310H-10Z', '#c0a09a') + at(60, 62, 1, db(230, 214, '#8fc0d0')) + p('M120 160H206V266H120Z', '#2d2a44') + p('M206 160L256 176V282L206 266Z', '#b5763d') + el(246, 226, 5, 5, '#ffd84d') + R(306, 76, 226, 112, '#fffdf4', 8) + line('M306 132h226', 2, '#c9bfa8') + at(612, 144, .56, bird({ beak: 'shut', eye: '' }), 1),
    cap(12, 12, 'A back door, compiled right into the server.') + T(322, 112, 'user: politically', 24) + T(322, 168, 'password: correct', 24) + say(398, 230, 'Who left this here?', 210, 512, 202, 23)]) +
  P(X, 686, H2, 240, '#fdf3d6', () => [
    wash(150, 150, 130, 60, '#ffe09a') + [1994, 1996, 1998, 2000].map((y, i) => at(26 + i * 64, 128 - i * 6, 1, R(0, 0, 58, 64, '#fff', 4) + `<rect x="1.5" y="1.5" width="55" height="15" fill="#e8452c"/>` + T(29, 47, y, 23, A))).join(''),
    cap(12, 12, 'It had been shipping since 1994.', 280)]) +
  P(X2, 686, H2, 240, '#e9f1ec', () => [
    wash(150, 150, 130, 60, '#bcd9cf') + p('M-10 214H320V250H-10Z', '#b9d3c6') + at(34, 84, .62, bird({ wing: 'point' })) + R(196, 92, 84, 126, '#b5763d') + line('M190 128l96 46M286 128l-96 46', 15) + line('M190 128l96 46M286 128l-96 46', 9, '#e8c15a'),
    cap(12, 12, 'Found in the open. Fixed.', 280)]));

/* ---------- 10 ---------- */
page('own-feet', 'On its own feet',
  'In March 2002 the phoenix cuts the ribbon on Firebird 1.0. In November members gather around a Firebird Foundation table. In 2004 a grey block marked C gives way to a bright one marked C++ while the phoenix cheers.',
  'Firebird 1.0 arrived in March 2002: the InterBase 6 code, cleaned up, with long-standing bugs fixed. The FirebirdSQL Foundation was incorporated that November with 15 financial members, to fund development. Firebird 1.5, in February 2004, moved the whole codebase from C to C++ to make room for bigger changes.',
  ['paper', 'retro', 'faq', 'wiki'], () =>
  P(X, 92, W, 270, '#fdf0d8', () => [
    wash(330, 120, 260, 90, '#ffe09a') + p('M-10 226H640V280H-10Z', '#d9b27c') + at(370, 92, 1, db(130, 136, '#f26a2e')) + R(250, 120, 12, 110, '#8a5a34') + R(560, 120, 12, 110, '#8a5a34') + p('M256 146Q330 172 408 158L404 176Q330 190 256 164Z', '#1d8a8a') + p('M566 146Q500 172 426 158L430 176Q500 190 566 164Z', '#1d8a8a') + at(60, 62, .72, bird({ wing: 'point' })) + line('M226 138l26 18M226 160l26 -14', 5, '#7a8890') + el(220, 134, 8, 8, 'none') + el(220, 164, 8, 8, 'none'),
    cap(12, 12, 'March 2002') + T(435, 216, '1.0', 40, { ...A, c: '#fff' }) + say(336, 58, 'Our very own release!', 240, 204, 118)]) +
  P(X, 374, W, 270, '#e9f1ec', () => [
    wash(330, 120, 280, 80, '#bcd9cf') + at(64, 84, .86, person({ style: 'short', hair: '#6a6a6a', shirt: '#4a6fa5' })) + at(186, 84, .86, person({ style: 'bob', hair: '#c9a15a', shirt: '#9a4f6b', glasses: 1 })) + at(308, 84, .86, person({ style: 'bald', hair: '#555', shirt: '#c98b3b', beard: 1 })) + at(430, 66, .76, bird({ wing: 'down' })) + desk(204) + at(150, 216, 1, sign(330, 'FirebirdSQL Foundation', '#ffe9b8', 28, 42)),
    cap(12, 12, 'November 2002 · Members chip in to pay for the work.')]) +
  P(X, 656, W, 270, '#fbe9dc', () => [
    wash(330, 150, 260, 80, '#f6c9ae') + p('M-10 226H640V280H-10Z', '#c98b5a') + R(60, 138, 92, 92, '#b9c3c9', 5) + arrow(168, 184, 226, 184, '#e0561c', 7) + R(242, 110, 164, 120, '#f9a11b', 6) + at(436, 74, .72, bird({ wing: 'up', eye: 'shut' })) + at(58, 250, 0, ''),
    cap(12, 12, 'February 2004 · Firebird 1.5 is rebuilt in C++.') + T(106, 204, 'C', 60, A) + T(324, 190, 'C++', 70, { ...A, c: '#fff' })]));

/* ---------- 11 ---------- */
const fox = () => p('M26 50C14 34 12 14 18 -2C32 4 46 18 52 32Z', '#b5602c') + p('M94 50C106 34 108 14 102 -2C88 4 74 18 68 32Z', '#b5602c') + p('M29 42C22 30 20 16 22 8C32 14 40 24 44 34Z', '#3a2620', '') + p('M91 42C98 30 100 16 98 8C88 14 80 24 76 34Z', '#3a2620', '') +
  p('M60 22C82 22 98 36 100 54C106 64 110 70 112 78C98 82 88 90 80 100C74 112 68 120 60 121C52 120 46 112 40 100C32 90 22 82 8 78C10 70 14 64 20 54C22 36 38 22 60 22Z', '#c96f34') + `<path d="M8 78C24 74 38 78 48 88C54 96 56 104 60 106C64 104 66 96 72 88C82 78 96 74 112 78C98 82 88 90 80 100C74 112 68 120 60 121C52 120 46 112 40 100C32 90 22 82 8 78Z" fill="#f6ead8"/>` +
  line('M60 28v16M52 30l2 13M68 30l-2 13M44 35l5 11M76 35l-5 11M30 60l8 5M90 60l-8 5M24 70l10 4M96 70l-10 4M36 48l7 6M84 48l-7 6', 2, '#8a4520') +
  p('M34 62C40 55 48 56 53 65C46 68 39 67 34 62ZM86 62C80 55 72 56 67 65C74 68 81 67 86 62Z', '#2a1812') + [44, 76].map(x => `<ellipse cx="${x}" cy="61.5" rx="3.6" ry="3.8" fill="#c98a2c"/><ellipse cx="${x}" cy="61.5" rx="1.4" ry="3.4" fill="#120a08"/>`).join('') +
  p('M52 104C56 100 64 100 68 104C67 110 63 113 60 113C57 113 53 110 52 104Z', '#2a1812', '') + line('M60 113v4M60 117q-6 3 -11 0M60 117q6 3 11 0', 1.8);
const browser = (w, h, t) => R(0, 0, w, h, '#fff', 8) + line(`M0 30H${w}`, 2.5) + ['#e8452c', '#ffc93c', '#3fae6a'].map((c, i) => `<circle cx="${18 + i * 18}" cy="16" r="5.5" fill="${c}"/>`).join('') + R(72, 7, w - 86, 17, '#eef1f3', 8, `stroke="${INK}" stroke-width="1.6"`) + (t ? T(w / 2, h / 2 + 22, t, 30, A) : '');
page('two-birds', 'Two Firebirds',
  'In April 2003 a web browser window introduces itself as Firebird and the phoenix spreads its wings in surprise. Letters pour in. In February 2004 a fox leans out of the browser window and the two wave to each other.',
  'In April 2003 Mozilla renamed its Phoenix browser, after a trademark complaint, to Firebird, a name this project had used since 2000. The database community objected loudly. On 9 February 2004 the browser was renamed again, to Firefox, and has kept that name ever since.',
  ['wiki'], () =>
  P(X, 92, W, 290, '#e3e8f3', () => [
    wash(330, 140, 280, 90, '#c5d0ea') + p('M-10 250H640V300H-10Z', '#aab6d6') + at(60, 70, .8, bird({ wing: 'up', beak: 'open' })) + at(330, 106, 1, browser(230, 140, '')) + line('M380 246v12M510 246v12', 6) + el(445, 190, 34, 34, '#7fb0c4') + line('M411 190h68M445 156v68M445 156C426 170 426 210 445 224M445 156C464 170 464 210 445 224M416 173h58M416 207h58', 1.8, '#3f6a80'),
    cap(12, 12, 'April 2003 · A browser needs a new name.') + say(466, 76, 'Call me Firebird.', 220, 446, 150) + say(270, 92, 'Wait, what?', 200, 212, 130)]) +
  P(X, 394, W, 224, '#fbe9dc', () => [
    wash(330, 130, 260, 70, '#f6c9ae') + desk(186) + [[40, 80, -14], [112, 66, 8], [190, 84, -6], [84, 128, 5], [168, 132, 12], [250, 118, -10], [258, 66, 14]].map(([x, y, r]) => at(x, y, 1, `<g transform="rotate(${r})">${mail()}</g>`)).join('') + line('M330 88h26M338 108h30M330 128h22', 3) + at(400, 78, .6, bird({ wing: 'hold', eye: 'down' })),
    cap(12, 12, 'The database community writes in. A lot.') + say(554, 84, 'We had it first!', 110, 520, 120)]) +
  P(X, 630, W, 296, '#d8ecf0', () => [
    wash(330, 120, 280, 80, '#fff3c9') + p('M-10 250C200 238 420 242 640 252V300H-10Z', '#9cc08a') + at(54, 72, .78, bird({ wing: 'point', eye: 'shut' })) + at(376, 92, 1, browser(230, 160, '')) + at(438, 128, .9, fox()) + line('M426 252v8M556 252v8', 5),
    cap(12, 12, 'February 2004 · The browser becomes Firefox.') + say(276, 92, 'No hard feelings.', 200, 206, 136)]));

/* ---------- 12 ---------- */
page('growing', 'Growing up',
  'Firebird 2.0 launches in November 2006 in front of the Prague skyline. Two trophies read 2007 and 2009, and a small volcano stands for the Vulcan branch. In October 2010 four threads run in parallel lanes and a trace log prints out.',
  'Firebird 2.0 was released in November 2006, launched in Prague, with work across the engine and optimizer. SourceForge users voted it best enterprise project in 2007 and 2009. Meanwhile Starkey had returned to rework threading in a branch called Vulcan, commissioned by SAS. Firebird 2.5, in October 2010, brought a new threading architecture and trace and audit services.',
  ['wiki', 'paper', 'fb25', 'rn25'], () =>
  P(X, 92, W, 270, '#fdf0d8', () => [
    wash(330, 100, 300, 80, '#ffd98a') + p('M-10 220V170H30V120L46 84L62 120V170H110V140H150V170H200V96L212 60L224 96V80L236 50L248 80V170H320V150L350 130L380 150V170H430V110L442 78L454 110V170H520V146H566V170H640V220Z', '#d9a877', '') + p('M-10 226C80 190 180 190 260 226C340 190 450 190 530 226C580 206 620 206 640 214V280H-10Z', '#a8b9c4') + p('M-10 238H640V280H-10Z', '#8fb0c0') + at(396, 62, .74, bird({ wing: 'up' })) + R(388, 238, 180, 26, '#b5763d') + at(130, 120, 1, db(92, 106, '#f26a2e')),
    cap(12, 12, 'November 2006 · Firebird 2.0 launches in Prague.') + T(176, 194, '2.0', 36, { ...A, c: '#fff' }) + say(320, 88, 'Dobrý den!', 200, 424, 130)]) +
  P(X, 374, H2, 270, '#fdf3d6', () => {
    const cup = () => p('M0 0H60C60 34 48 50 36 52V68H50V80H10V68H24V52C12 50 0 34 0 0Z', '#ffc93c') + line('M0 8C-20 8 -16 36 8 34M60 8C80 8 76 36 52 34', 5);
    return [wash(150, 160, 130, 70, '#ffe09a') + desk(206, 309) + at(50, 120, 1.1, cup()) + at(190, 120, 1.1, cup()) + T(83, 156, '2007', 22, A) + T(223, 156, '2009', 22, A) + burst(83, 134, 34, '#e0561c') + burst(223, 134, 34, '#e0561c'),
      cap(12, 12, 'Voted best enterprise project on SourceForge. Twice.', 265) + T(154, 246, 'Community Choice Awards', 22, A)];
  }) +
  P(X2, 374, H2, 270, '#f3dfdc', () => [
    wash(150, 170, 140, 70, '#e8b8b0') + p('M40 250L120 130H180L262 250Z', '#8a6a6a') + p('M120 130Q150 148 180 130L172 156Q150 148 140 168L130 150Z', '#e8452c') + at(150, 132, .55, flame()) + at(22, 152, .5, jim({ arm: 'point' })),
    cap(12, 12, 'A side branch, Vulcan, reworks the threading.', 280)]) +
  P(X, 656, W, 270, '#e9f1ec', () => [
    wash(330, 150, 280, 80, '#bcd9cf') + [0, 1, 2, 3].map(i => line(`M30 ${92 + i * 42}C110 ${72 + i * 42} 190 ${112 + i * 42} 330 ${92 + i * 42}`, 12) + line(`M30 ${92 + i * 42}C110 ${72 + i * 42} 190 ${112 + i * 42} 330 ${92 + i * 42}`, 7, ['#e8452c', '#f9a11b', '#1d8a8a', '#4a6fa5'][i])).join('') + R(400, 186, 180, 62, '#b9c3c9', 6) + R(420, 70, 140, 130, '#fffdf4', 2) + line('M434 92h100M434 108h112M434 124h80M434 140h106M434 156h90M434 172h64', 3, '#8a98a5') + R(394, 192, 192, 14, '#7a8890', 4),
    cap(12, 12, 'October 2010 · Firebird 2.5: new threading, plus trace and audit.', 600) + T(490, 236, 'TRACE', 24, A)]));

/* ---------- 13 ---------- */
page('three', 'One engine, many cores',
  'Three separate servers labelled Classic, SuperClassic and SuperServer are joined into one. The engine is then shown driving eight CPU cores at once. A padlocked database and a true/false switch show encryption and the new Boolean type.',
  'Firebird 3.0, released on 19 April 2016, rebuilt the core. Its main goals were to unify the server architecture and make proper use of multi-core hardware, so SuperServer could finally work with many cores and one shared cache. It also added database and connection encryption, plug-ins, and the long-awaited BOOLEAN type.',
  ['fb3', 'rn3', 'wiki', 'gh'], () =>
  P(X, 92, W, 284, '#e3e8f3', () => [
    wash(330, 140, 280, 90, '#c5d0ea') + p('M-10 246H640V290H-10Z', '#aab6d6') + at(30, 112, .9, tower('Classic')) + at(120, 112, .9, tower('Super\nClassic')) + at(210, 112, .9, tower('Super\nServer')) + arrow(304, 180, 356, 180, '#e0561c', 8) + R(374, 92, 110, 160, '#f26a2e', 8) + R(390, 108, 78, 14, '#ffe0b0') + R(390, 130, 78, 14, '#ffe0b0') + at(488, 118, .56, bird({ wing: 'up' })),
    cap(12, 12, '19 April 2016 · Three server designs become one.') + T(429, 206, '3.0', 48, { ...A, c: '#fff' })]) +
  P(X, 388, W, 262, '#fdf3d6', () => [
    wash(330, 150, 280, 70, '#ffe09a') + line('M300 70v20M340 70v20M380 70v20M420 70v20M460 70v20M500 70v20M300 236v16M340 236v16M380 236v16M420 236v16M460 236v16M500 236v16', 5) + R(270, 88, 264, 150, '#3c5a52', 8) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => at(286 + (i % 4) * 60, 102 + (i >> 2) * 64, 1, R(0, 0, 52, 56, '#ffd84d', 5) + at(26, 28, .62, gear('#f26a2e', 22)))).join('') + at(60, 66, .7, bird({ wing: 'point' })),
    cap(12, 12, 'Every core pulls its weight.') + say(570, 60, 'Whirr!', 100, 530, 108)]) +
  P(X, 662, H2, 264, '#e9f1ec', () => [
    wash(150, 160, 130, 70, '#bcd9cf') + at(92, 96, 1, db(124, 146, '#8fc0d0')) + at(124, 138, 1.15, lock()),
    cap(12, 12, 'Encryption, on disk and in transit.', 280)]) +
  P(X2, 662, H2, 264, '#fbe9dc', () => [
    wash(150, 160, 130, 70, '#f6c9ae') + R(64, 124, 180, 76, '#3fae6a', 38) + el(206, 162, 30, 30, '#fff'),
    cap(12, 12, 'After a long wait: BOOLEAN.', 280) + T(122, 173, 'TRUE', 34, { ...A, c: '#fff' }) + T(154, 238, 'no more CHAR(1)', 23, A)]));

/* ---------- 14 ---------- */
page('four-five', 'Copies, clocks and threads',
  'In 2021 two databases mirror each other through built-in replication, beside very long numbers and world clocks. In 2024 several phoenixes rake one field together for parallel operations, and a profiler times a query.',
  'Firebird 4.0, on 1 June 2021, built in logical replication and added INT128, DECFLOAT and international time zones. Firebird 5.0, on 11 January 2024, put several workers on one job with parallel operations, and added a SQL and PSQL profiler, denser record compression and a cache of compiled statements.',
  ['fb4', 'rn5', 'gh'], () =>
  P(X, 92, W, 256, '#d8ecf0', () => [
    wash(330, 140, 280, 80, '#fff3c9') + p('M-10 222H640V260H-10Z', '#a9cdd6') + at(64, 84, 1, db(120, 142, '#f26a2e')) + at(446, 84, 1, db(120, 142, '#f9b45c')) + arrow(200, 126, 430, 126, '#1d8a8a', 7) + at(236, 108, .62, doc(60, 56)) + at(296, 108, .62, doc(60, 56)) + at(356, 108, .62, doc(60, 56)) + at(262, 140, .34, bird({ wing: 'up' })),
    cap(12, 12, 'June 2021 · Firebird 4.0 learns to replicate itself.') + T(124, 188, 'primary', 25, { ...A, c: '#fff' }) + T(506, 188, 'replica', 25, A)]) +
  P(X, 360, H2, 236, '#fdf3d6', () => [
    wash(150, 140, 140, 60, '#ffe09a') + R(22, 74, 264, 42, '#fff', 4) + R(22, 152, 264, 42, '#fff', 4),
    cap(12, 12, 'Numbers get longer...') + T(154, 103, '170141183460469231731...', 24, A) + T(154, 182, '0.1 + 0.2 = 0.3', 28, A) + T(26, 136, 'INT128', 18, { c: '#a03c1a' }) + T(26, 215, 'DECFLOAT', 18, { c: '#a03c1a' })]) +
  P(X2, 360, H2, 236, '#e3e8f3', () => [
    wash(150, 140, 140, 60, '#c5d0ea') + [[62, 'Tokyo', -2, 6], [155, 'Prague', 5, 2], [248, 'Rio', -6, -3]].map(([x, t, a, b], i) => el(x, 132, 38, 38, '#fff') + line([`M${x} 132v-24M${x} 132l-14 -8`, `M${x} 132v-24M${x} 132l14 -8`, `M${x} 132v-24M${x} 132l-14 -8`][i], 4) + T(x, 200, t, 23, A)).join(''),
    cap(12, 12, '...and clocks learn time zones.')]) +
  P(X, 608, W, 318, '#fbe9dc', () => [
    wash(330, 170, 300, 90, '#f6c9ae') + p('M-10 244H640V330H-10Z', '#c98b5a') + [0, 1, 2, 3].map(i => at(30 + i * 98, 116, .5, bird({ wing: 'hold', eye: i % 2 ? 'shut' : '' })) + line(`M${106 + i * 98} 184L${124 + i * 98} 270`, 5, '#8a5a34') + line(`M${110 + i * 98} 272h30M${112 + i * 98} 272v10M${125 + i * 98} 272v10M${138 + i * 98} 272v10`, 4)).join('') + line('M20 296h420M40 308h360', 3, '#8a5a34') + el(540, 188, 56, 56, '#fff') + R(530, 112, 20, 18, '#b9c3c9') + p('M540 188V142A46 46 0 0 1 582 206Z', '#f9a11b') + line('M540 188V148', 4),
    cap(12, 12, 'January 2024 · Firebird 5.0 puts many workers on one job...', 600) + cap(454, 262, '...and times them.') + say(236, 84, 'Index by lunchtime!', 260, 200, 122)]));

/* ---------- 15 ---------- */
page('still-rising', 'Still rising',
  'In April 2026 three steps show versions 3.0.14, 4.0.7 and 5.0.4. A table lists the next updates: 5.0.5, 4.0.8 and 3.0.15. Contributors around the world close the page.',
  'The current release is 5.0.4, from April 2026. The 3.0 and 4.0 lines received updates the same day, and all three are still maintained. The October 2026 roadmap puts 5.0.5 at the end of this year, then 4.0.8 and 3.0.15 in the second quarter of 2027.',
  ['gh', 'road'], () =>
  P(X, 92, W, 262, '#fdf0d8', () => [
    wash(330, 110, 300, 80, '#ffd98a') + p('M-10 232H640V270H-10Z', '#d9b27c') + [['3.0', 70, 60, '#9fb0b8'], ['4.0', 160, 90, '#8fc0d0'], ['5.0', 250, 120, '#f26a2e']].map(([t, x, h, c]) => R(x, 236 - h, 90, h, c, 3)).join('') + at(380, 66, .74, bird({ wing: 'up' })),
    cap(12, 12, 'April 2026 · 3.0, 4.0 and 5.0 all get fresh updates.') + T(115, 216, '3.0.14', 25, A) + T(205, 200, '4.0.7', 25, A) + T(295, 184, '5.0.4', 27, { ...A, c: '#fff' }) ]) +
  P(X, 366, W, 320, '#e9f1ec', () => {
    const r = [['5.0.5', 'end of 2026', 'series from 2024'], ['4.0.8', 'spring 2027', 'series from 2021'], ['3.0.15', 'spring 2027', 'series from 2016']];
    return [wash(330, 170, 300, 90, '#bcd9cf') + desk(286, 630, 340) + shadow(230, 288, 200, 7) + R(34, 66, 392, 220, '#fffdf4', 3) + line('M54 112H406M54 168H406M54 224H406', 1.6, '#b8a88c') + at(440, 112, .74, bird({ wing: 'hold' })),
      cap(12, 12, 'Three release lines are maintained side by side.') + T(54, 100, 'Next updates', 23, { c: '#8a4a2a' }) + r.map(([v, d, n], i) => T(54, 148 + i * 56, v, 30) + T(148, 146 + i * 56, d, 23, { c: '#8a4a2a' }) + T(406, 146 + i * 56, n, 18, { a: 'end', c: '#6b5a50' })).join('')];
  }) +
  P(X, 698, W, 228, '#d8ecf0', () => [
    wash(330, 100, 300, 70, '#fff3c9') + p('M-10 206C200 192 420 196 640 208V240H-10Z', '#9cc08a') + [[24, { style: 'curly', hair: '#222', skin: '#8d5b3c', shirt: '#e0a83c' }], [112, { style: 'long', hair: '#b5522c', shirt: '#4f7d6a' }], [200, { style: 'bald', hair: '#777', shirt: '#7a6a9a', glasses: 1 }], [400, { style: 'bob', hair: '#222', skin: '#e3b088', shirt: '#e0561c' }], [488, { style: 'short', hair: '#d0a050', shirt: '#4a6fa5', beard: 1 }]].map(([x, o]) => at(x, 92, .74, person(o))).join('') + at(290, 80, .52, bird({ wing: 'up', eye: 'shut' })) + at(562, 112, .6, jim({})),
    cap(12, 12, 'Same idea. Same gds. Many more hands.')]));

page('github', 'A new nest on GitHub',
  'A time line with five milestones: the repository created on 16 March 2016, continuous integration in December 2019, the issue tracker moved in April 2021, a QA workflow in December 2023, and Docker images in April 2024. Below, four large numbers: 60,278 commits, 1,490 stars, 993 merged pull requests and 125 contributors.',
  'The source code has lived in several places: CVS and then Subversion on SourceForge, and since 16 March 2016 a Git repository on GitHub. Builds on every change arrived in December 2019. In April 2021 the issue tracker moved over from JIRA, and the old reports kept their history: issue 1036, asking for constants, was first filed in 2003. A QA workflow followed in December 2023 and a repository for Docker images in April 2024. On 18 December 2026 the repository counts 60,278 commits, 1,490 stars, 993 merged pull requests and 125 contributors.',
  ['repo', 'org', 'issues', 'j2g'], () => {
    const ms = [['16 March 2016', 'The firebird repository is created on GitHub', '#f26a2e'], ['December 2019', 'CI: every change is built automatically', '#4f7d6a'], ['April 2021', 'The tracker moves from JIRA, history included', '#4a6fa5'], ['December 2023', 'A QA workflow runs the test suite', '#7a6a9a'], ['April 2024', 'firebird-docker: Docker images for Firebird', '#c9962c']];
    const nums = [['60,278', 'commits'], ['1,490', 'stars'], ['993', 'merged pull requests'], ['125', 'contributors']];
    return P(X, 92, W, 500, '#e9f1ec', () => [
      wash(330, 250, 300, 200, '#bcd9cf') + line('M70 78V470', 5, '#4a3a34') + ms.map(([, , c], i) => `<circle cx="70" cy="${104 + i * 84}" r="13" fill="${c}" stroke="#2a211c" stroke-width="2.4"/>` + shadow(350, 140 + i * 84, 250, 5) + R(104, 74 + i * 84, 500, 62, '#fffdf4', 3) + R(104, 74 + i * 84, 9, 62, c, 2)).join(''),
      cap(12, 12, 'From SourceForge to GitHub, step by step.') + ms.map(([d, t], i) => T(126, 100 + i * 84, d, 23, { c: '#8a4a2a' }) + T(126, 126 + i * 84, t, 20)).join('')]) +
      P(X, 604, W, 322, '#fdf0d8', () => [
        wash(330, 170, 300, 110, '#ffd98a') + nums.map((_, i) => shadow(96 + (i % 2) * 250 + 100, 66 + Math.floor(i / 2) * 124 + 104, 104, 5) + R(26 + (i % 2) * 250, 66 + Math.floor(i / 2) * 124, 232, 104, '#fffdf4', 4)).join('') + at(550, 160, .42, bird({ wing: 'up' })),
        cap(12, 12, 'The repository on 18 December 2026.') + nums.map(([n, l], i) => T(142 + (i % 2) * 250, 118 + Math.floor(i / 2) * 124, n, 40, A) + T(142 + (i % 2) * 250, 150 + Math.floor(i / 2) * 124, l, 19, { ...A, c: '#6b5a50' })).join('')]);
  });

page('pull-requests', 'Big features, one pull request at a time',
  'A list of eleven large features with the number and date of the pull request that merged each one, from replication in January 2019 to tablespaces in October 2026.',
  'Since the move, large features arrive as pull requests that anyone can read. Replication was merged in January 2019 and the INT128 type that September, both for Firebird 4. The profiler and SKIP LOCKED came in 2022, for Firebird 5. Inline BLOBs, the UNLIST function and SQL schemas were merged in 2025. In 2026 came the shared metadata cache, package constants, a CMake build and, in October, tablespaces. The busiest discussion was on the profiler, with 63 comments.',
  ['pulls', 'repo', 'gh'], () => {
    const rows = [['#182', 'January 2019', 'Replication support', '4'], ['#220', 'September 2019', 'INT128, a new data type', '4'], ['#7086', 'August 2022', 'PSQL and SQL profiler', '5'], ['#7350', 'October 2022', 'SKIP LOCKED', '5'], ['#8318', 'February 2025', 'Small BLOBs sent inline', '5.0.3'], ['#8418', 'March 2025', 'UNLIST function', '6'], ['#8445', 'June 2025', 'SQL schemas', '6'], ['#8819', 'February 2026', 'Shared metadata cache', '6'], ['#8916', 'May 2026', 'Package constants', '6'], ['#9111', 'October 2026', 'CMake and Clang build', '6'], ['#8314', 'October 2026', 'Tablespaces', '6']];
    const col = v => v === '4' ? '#8fc0d0' : v[0] === '5' ? '#f26a2e' : '#7a6a9a';
    return P(X, 92, W, 834, '#f4efe2', () => [
      wash(330, 420, 300, 330, '#e6dcc0', .6) + shadow(315, 800, 280, 7) + R(22, 62, 586, 736, '#fffdf4', 3) + rows.map((r, i) => line(`M40 ${130 + i * 62}H590`, 1.2, '#cfc3a8') + `<circle cx="566" cy="${104 + i * 62}" r="19" fill="${col(r[3])}" stroke="#2a211c" stroke-width="2"/>`).join(''),
      cap(12, 12, 'Merged pull requests, with the version each one is for.') + rows.map(([n, d, t, v], i) => T(42, 100 + i * 62, t, 23) + T(42, 122 + i * 62, n + ' · ' + d, 17, { c: '#8a4a2a' }) + T(566, 110 + i * 62, v, v.length > 1 ? 13 : 19, { ...A, c: '#fff' })).join('') + T(42, 782, 'The circle shows the Firebird version.', 17, { c: '#6b5a50' })]);
  });

/* ---------- 16 ---------- */
page('roadmap', 'What comes next: Firebird 6',
  'A winding road with three milestones: alpha at the end of 2026, beta in spring 2027, final release at the end of 2027. Two sheets list finished features and features in review. Below, the phoenix looks out at three distant goals: replication from several sources, sharper optimizer statistics, and Firebird inside iOS apps.',
  'Firebird 6.0 is the next major version. Its biggest changes are finished: SQL schemas to organise objects, tablespaces to place data in separate files, and one metadata cache shared by all connections. JSON functions, the ROW type and access to external data are in review. The alpha is in progress, with a beta due in the second quarter of 2027 and the final release in the fourth. Only what is finished before the beta goes in, so features and dates can still move.',
  ['road', 'gh'], () =>
  P(X, 92, W, 236, '#f3e3c0', () => [
    wash(330, 70, 320, 50, '#f5c98a', .7) + p('M-10 120C90 96 170 118 270 100C380 82 500 112 640 88V250H-10Z', '#a9b98c', '') + p('M-10 160C120 140 260 168 400 146C500 132 580 146 640 138V250H-10Z', '#8ba874', '') +
    p('M-10 226C80 178 130 194 200 172C280 146 320 178 400 154C470 134 520 138 640 100V190C560 206 500 198 420 212C340 232 290 212 220 230C150 250 110 240 -10 260Z', '#e0cfa4') +
    [[104, 190, '#b5411f'], [318, 166, '#c98a3a'], [540, 138, '#5f8a6a']].map(([x, y, c]) => shadow(x + 4, y, 14, 4) + p(`M${x - 3} ${y}V${y - 62}H${x + 3}V${y}Z`, '#7a5a40') + p(`M${x + 3} ${y - 62}L${x + 40} ${y - 52}L${x + 3} ${y - 40}Z`, c)).join('') + at(186, 72, .42, bird({ wing: 'up' })),
    cap(12, 12, 'The October 2026 roadmap') + [['Alpha', 'end of 2026', 110, 190], ['Beta', 'spring 2027', 322, 166], ['Final', 'end of 2027', 548, 138]].map(([a, b, x, y]) => T(x, y + 20, a, 24, A) + T(x, y + 39, b, 19, { ...A, c: '#5a3a28' })).join('')]) +
  P(X, 340, W, 336, '#e6ebe0', () => {
    const done = ['SQL schemas', 'Tablespaces', 'Shared metadata cache', 'Local temporary tables', 'Non-blocking index builds', 'Named arguments, CALL'], rev = ['JSON functions', 'ROW data type', 'External data sources'];
    return [wash(320, 180, 300, 100, '#c8d8c0') + desk(312, 630, 340) + shadow(186, 314, 160) + R(24, 20, 326, 292, '#fffdf4', 2) + R(370, 20, 240, 178, '#fffdf4', 2) + done.map((_, i) => at(44, 90 + i * 37, .8, check('#4f8a5f'))).join('') + rev.map((_, i) => el(392, 94 + i * 37, 4.5, 4.5, '#c98a3a')).join('') + line('M42 66H332M388 66H592', 1.6, '#b8a88c') + at(440, 210, .44, bird({ wing: 'hold', eye: 'up' })),
      T(42, 54, 'Finished', 29, { c: '#3f6f4c' }) + T(388, 54, 'In review', 29, { c: '#8f5a1c' }) + done.map((t, i) => T(72, 102 + i * 37, t, 24)).join('') + rev.map((t, i) => T(404, 101 + i * 37, t, 20)).join('')];
  }) +
  P(X, 688, W, 238, '#f0d9b8', () => [
    wash(330, 70, 320, 60, '#f2b878', .7) + p('M-10 150C60 110 120 92 180 122C230 92 300 78 360 118C420 84 500 76 560 112C600 100 620 104 640 112V250H-10Z', '#c9b0a0', '') + p('M-10 184C120 174 260 186 400 180C520 174 600 182 640 178V250H-10Z', '#b59a92', '') + p('M-10 250V216C60 196 120 206 190 232L200 250Z', '#6a5a5a', '') + at(34, 92, .52, bird({ wing: 'down', eye: 'up' })),
    cap(12, 12, 'Further out, still being planned') + [['replication from', 'several sources', 250, 112], ['sharper optimizer', 'statistics', 410, 146], ['Firebird inside', 'iOS apps', 550, 112]].map(([a, b, x, y]) => T(x, y, a, 21, A) + T(x, y + 23, b, 21, A)).join('')]));

/* ---------- more from the roadmap ---------- */
page('more', 'More on the way',
  'Nine plaques name small features already finished for Firebird 6, among them DROP IF EXISTS, underscores in numbers and UNLIST. Four more are written and waiting to be merged: a job scheduler, TRUNCATE, CSV external tables and parallel statistics. Three are still being built.',
  'Beyond the headline features, the roadmap lists dozens of smaller ones. Finished already: DROP IF EXISTS, underscores in numeric literals, UNLIST, GREATEST and LEAST, an EXPLAIN statement, ANY_VALUE, a FORMAT clause for CAST, SET AUTOTERM in isql and a higher record size limit. Written and waiting to be merged: a job scheduler, TRUNCATE, CSV support for external tables and parallel statistics collection. Still in progress: hash and merge joins for outer joins, referential integrity without an index, and tracing of failed connection attempts.',
  ['road'], () => {
    const g = '#5f8a6a', o = '#c98a3a', b = '#6a7a9a';
    const done = [['DROP … IF EXISTS', 'no error if it is gone'], ['1_000_000', 'underscores in numbers'], ['UNLIST(\'a,b,c\')', 'a list becomes rows'], ['GREATEST, LEAST', 'largest or smallest value'], ['EXPLAIN', 'the plan, as a statement'], ['ANY_VALUE', 'any one value per group'], ['CAST … FORMAT', 'dates to text, your way'], ['SET AUTOTERM', 'easier scripts in isql'], ['Longer records', 'the size limit is raised']].map(([a, t], i) => [22 + (i % 3) * 200, 62 + (i / 3 | 0) * 80, a, t, g]);
    const pend = [['Job scheduler', 'run tasks on a timetable'], ['TRUNCATE', 'empty a table at once'], ['CSV external tables', 'read CSV files as tables'], ['Parallel gstat', 'faster statistics']].map(([a, t], i) => [22 + (i % 2) * 232, 62 + (i / 2 | 0) * 80, a, t, o]);
    const prog = [['Hash and merge joins', 'for outer joins too'], ['Keys with no index', 'referential integrity'], ['Trace failed logins', 'see who could not connect']].map(([a, t], i) => [22 + (i % 2) * 232, 62 + (i / 2 | 0) * 80, a, t, b]);
    return P(X, 92, W, 316, '#e6ebe0', () => { const [a, t] = tags(done, 186, 19, 15); return [wash(315, 170, 290, 110, '#c8d8c0') + a, cap(12, 12, 'Small things, already finished for Firebird 6') + t]; }) +
      P(X, 420, W, 247, '#f3e3c0', () => { const [a, t] = tags(pend, 218); return [wash(315, 130, 290, 80, '#f5c98a', .6) + a + shadow(554, 226, 44, 5) + at(504, 96, .6, bird({ wing: 'hold' })), cap(12, 12, 'Written, waiting to be merged') + t]; }) +
      P(X, 679, W, 247, '#e3e6ea', () => { const [a, t] = tags(prog, 218, 21); return [wash(315, 130, 290, 80, '#c9d3dc') + a + shadow(548, 226, 44, 5) + at(600, 96, .6, bird({ wing: 'down' }), 1), cap(12, 12, 'Still being built') + t]; });
  });

/* ---------- replication ---------- */
page('replication', 'Replication: the road ahead',
  'First a primary database sends changes to two replicas, as Firebird has done since version 4. Then the planned next step: three source databases feed one replica. Last, two databases joined by dashed arrows and a question mark: multi-master replication, which is not on the roadmap yet.',
  'Firebird 4 built replication into the engine: a primary sends its changes to one or more replicas, synchronously or asynchronously, and a replica can be read-only or read-write. The roadmap lists multi-source replication, where one replica takes changes from several sources, as being planned, with no release promised. Multi-master replication, where every server accepts writes and conflicts are settled automatically, is not on the roadmap today. Multi-source is the nearest item to it.',
  ['rn4', 'road'], () =>
  P(X, 92, W, 250, '#d8ecf0', () => [
    wash(330, 140, 280, 80, '#fff3c9') + p('M-10 226H640V260H-10Z', '#a9cdd6') + at(70, 84, 1, db(120, 136, '#c9502c', 'primary', 23, '#fff')) + at(450, 66, 1, db(92, 70, '#e0a04c', 'replica', 19)) + at(450, 150, 1, db(92, 70, '#e0a04c', 'replica', 19)) + arrow(204, 140, 438, 104, '#1d7474', 6) + arrow(204, 164, 438, 190, '#1d7474', 6),
    cap(12, 12, 'Since Firebird 4: a primary, and replicas that follow it.')]) +
  P(X, 354, W, 274, '#e6ebe0', () => [
    wash(320, 150, 290, 90, '#c8d8c0') + p('M-10 246H640V280H-10Z', '#b9cfae') + [58, 122, 186].map((y, i) => at(48, y, 1, db(96, 60, ['#c9502c', '#b5602c', '#c9703c'][i], 'source', 18, '#fff')) + arrow(156, y + 28, 378, 136 + i * 14, '#1d7474', 5)).join('') + at(392, 78, 1, db(124, 150, '#e0a04c', 'replica', 23)) + shadow(574, 250, 40, 5) + at(620, 136, .52, bird({ wing: 'down' }), 1),
    cap(12, 12, 'Planned: one replica fed by several sources.')]) +
  P(X, 640, W, 286, '#f0d9b8', () => [
    wash(320, 160, 290, 90, '#f2b878', .6) + p('M-10 252H640V300H-10Z', '#d9b88a') + at(60, 100, 1, db(112, 136, '#c9502c', 'writes', 22, '#fff')) + at(318, 100, 1, db(112, 136, '#c9502c', 'writes', 22, '#fff')) + dashed('M184 150H306M184 190H306', '#4a3a34', 3.4) + line('M296 142l10 8l-10 8M194 182l-10 8l10 8', 4.4) + shadow(530, 254, 46, 5) + at(478, 116, .64, bird({ wing: 'hold', eye: 'up' })),
    cap(12, 12, 'Every server taking writes? Not on the roadmap yet.') + T(245, 136, '?', 40, { ...A, c: '#8a4a2a' }) + say(530, 96, 'One step at a time.', 150, 528, 128)]));

/* ---------- 17 ---------- */
page('drivers', 'Drivers: speaking your language',
  'A Firebird server at the centre with cables to five plaques: Java, .NET, Python, PHP and ODBC. Below, four more plaques for community drivers: Node.js, Go, Rust and Common Lisp. Finally a developer works at a computer with the phoenix alongside.',
  'The project itself looks after drivers for Java (Jaybird 6.0.7), .NET (an ADO.NET provider, with Entity Framework Core 11 support since November 2026), Python (firebird-driver), PHP (6.1.1, December 2026) and ODBC (version 3). Community drivers cover Node.js, Go, Rust, Common Lisp and more. Prefer a recent release: PHP 6.1.1, for one, supports the data types of Firebird 4 and 5.',
  ['drv', 'news', 'jay', 'node', 'go', 'rust', 'lisp'], () => {
    const plaque = (x, y, w, c) => shadow(x + w / 2, y + 62, w / 2, 5) + R(x, y, w, 60, '#fbf4e3', 4) + R(x, y, 9, 60, c, 2), words = (x, y, a, b) => T(x + 22, y + 27, a, 25) + T(x + 22, y + 49, b, 18, { c: '#6b5a50' });
    const off = [[22, 74, 178, 'Java', 'Jaybird 6', '#b5602c'], [22, 160, 178, '.NET', 'ADO.NET, EF Core', '#6a5a9a'], [430, 74, 178, 'Python', 'firebird-driver', '#4a7a9a'], [430, 160, 178, 'PHP', 'php-firebird', '#7a7aa8'], [226, 262, 178, 'ODBC', 'version 3', '#5f8a6a']];
    const com = [[22, 76, 136, 'Node.js', 'node-firebird', '#5f8a4a'], [172, 76, 136, 'Go', 'firebirdsql', '#4a9aa8'], [322, 76, 136, 'Rust', 'rsfbclient', '#8a5a40'], [472, 76, 136, 'Lisp', 'cl-firebird', '#8a4a5a']];
    return P(X, 92, W, 340, '#e3e6ea', () => [
      wash(315, 170, 290, 120, '#c9d3dc') + line('M200 104C236 104 236 140 270 146M200 190C236 190 240 176 270 172M430 104C394 104 394 140 360 146M430 190C394 190 390 176 360 172M315 222V262', 5.5, '#4a3a34') + at(265, 96, 1, db(100, 130, '#c9502c')) + off.map(([x, y, w, , , c]) => plaque(x, y, w, c)).join(''),
      cap(12, 12, 'Official drivers, kept by the Firebird project') + T(315, 196, 'Firebird', 23, { ...A, c: '#fff' }) + off.map(([x, y, , a, b]) => words(x, y, a, b)).join('')]) +
      P(X, 444, W, 166, '#efe4cf', () => [
        wash(315, 100, 290, 50, '#e6cf9f') + com.map(([x, y, w, , , c]) => plaque(x, y, w, c)).join(''),
        cap(12, 12, 'And from the community, among others') + com.map(([x, y, , a, b]) => words(x, y, a, b)).join('')]) +
      P(X, 622, W, 304, '#f3e0cc', () => [
        wash(320, 150, 280, 100, '#eac49c') + R(40, 74, 110, 110, '#c5dbe2') + line('M95 74v110M40 129h110', 3) + desk(236) + at(196, 102, .95, person({ style: 'long', hair: '#3a2a24', skin: '#d9a67c', shirt: '#4f6f7a', arm: 'type' })) + at(330, 100, .95, crt('SELECT *\nFROM\nprojects', { size: 19 })) + at(328, 242, .9, kbd()) + at(612, 92, .62, bird({ wing: 'down' }), 1),
        cap(12, 12, 'Same server, whichever language you write in.')]);
  });

/* ---------- kubernetes ---------- */
// a dated list on a vertical line: lane() is the art, laneT() the words
const lane = (rows, y0, step, c) => line(`M44 ${y0 - 8}V${y0 + (rows.length - 1) * step + 2}`, 4, '#4a3a34') + rows.map((_, i) => `<circle cx="44" cy="${y0 - 6 + i * step}" r="8" fill="${c}" stroke="#2a211c" stroke-width="2"/>`).join('');
const laneT = (rows, y0, step) => rows.map(([d, t], i) => T(66, y0 + i * step, d, 19, { c: '#8a4a2a' }) + T(236, y0 + i * step, t, 19)).join('');

page('driver-milestones', 'Driver milestones: Java and .NET',
  'Two dated lists. Jaybird, the Java driver: version 1.0 in April 2003, 2.0 in 2005, the move to GitHub in 2015, then 3, 4, 5 and 6. The .NET provider: version 3.0 in 2012, 5.0 in 2016, the move to GitHub in 2017, then 6, 8, 10 and the Entity Framework Core provider 14 in November 2026.',
  'The drivers have histories of their own. Jaybird, the Java driver, tagged version 1.0 in April 2003 and 2.0 in November 2005. Its repository moved to GitHub in April 2015, a year before the engine, and versions 3, 4, 5 and 6 followed between 2017 and 2024. The .NET provider reached 3.0 in October 2012 and 5.0 in May 2016, moved to GitHub in August 2017, and has released a new major version every year or two since; its Entity Framework Core provider reached 14.0 in November 2026.',
  ['mJay', 'mNet', 'gh'], () => {
    const jay = [['April 2003', 'Jaybird 1.0'], ['August 2004', 'Jaybird 1.5'], ['November 2005', 'Jaybird 2.0'], ['April 2015', 'The repository moves to GitHub'], ['May 2017', 'Jaybird 3.0'], ['March 2020', 'Jaybird 4.0'], ['January 2023', 'Jaybird 5.0'], ['December 2024', 'Jaybird 6.0'], ['October 2026', 'Jaybird 6.0.7, the current release']];
    const net = [['October 2012', '.NET provider 3.0'], ['November 2013', '.NET provider 4.0'], ['May 2016', '.NET provider 5.0'], ['August 2017', 'The repository moves to GitHub'], ['June 2018', '.NET provider 6.0'], ['April 2021', '.NET provider 8.0'], ['November 2023', '.NET provider 10.0'], ['February 2026', 'EF Core provider 13.0'], ['November 2026', 'EF Core provider 14.0']];
    return P(X, 92, W, 411, '#f3e3c0', () => [wash(330, 220, 300, 160, '#f5c98a', .6) + lane(jay, 84, 38, '#c9502c') + at(512, 250, .5, bird({ wing: 'hold' })), cap(12, 12, 'Jaybird, the Java driver') + laneT(jay, 84, 38)]) +
      P(X, 515, W, 411, '#e3e6f0', () => [wash(330, 220, 300, 160, '#c3cbe6', .6) + lane(net, 84, 38, '#4a6fa5'), cap(12, 12, 'The .NET provider') + laneT(net, 84, 38)]);
  });

page('driver-milestones-2', 'Driver milestones: ODBC, PHP, Python',
  'Three dated lists. The ODBC driver: 1.1 in 2003, 1.2 in 2004, GitHub in 2017, 3.0 in 2024 and a 3.5 release candidate in 2026. The PHP driver: a repository of its own in 2019, 1.1 in 2021, 3.0 in 2022, 5.0.2 in 2025 and 6.1.1 in 2026. Python: FDB on PyPI in 2011, FDB 2.0 in 2018, the new firebird-driver in 2020, its 1.0 that October, 2.0 in 2025 and 2.1 in 2026.',
  'The ODBC driver tagged 1.1 in October 2003 and 1.2 in August 2004; its 3.0.0 release came in September 2024 and a 3.5.0 release candidate in April 2026. The PHP driver got a repository of its own in October 2019, outside the PHP source tree, and went from 1.1.0 in January 2021 to 6.1.1 in December 2026. Python has had two drivers: FDB, on PyPI since December 2011, and firebird-driver, built on the new Firebird API, which appeared in May 2020 and reached 1.0 that October and 2.0 in April 2025.',
  ['mOdbc', 'mPhp', 'mFdb', 'mPy'], () => {
    const odbc = [['October 2003', 'ODBC driver 1.1'], ['August 2004', 'ODBC driver 1.2'], ['October 2017', 'The repository moves to GitHub'], ['September 2024', 'ODBC driver 3.0.0'], ['July 2025', 'ODBC driver 3.0.1'], ['April 2026', '3.5.0 release candidate 1']];
    const php = [['October 2019', 'A repository of its own on GitHub'], ['January 2021', 'php-firebird 1.1.0'], ['September 2022', 'php-firebird 3.0.0'], ['April 2025', 'php-firebird 5.0.2'], ['December 2026', 'php-firebird 6.1.1']];
    const py = [['December 2011', 'FDB 0.7 appears on PyPI'], ['March 2013', 'FDB 1.0'], ['April 2018', 'FDB 2.0'], ['May 2020', 'firebird-driver, on the new API'], ['October 2020', 'firebird-driver 1.0'], ['April 2025', 'firebird-driver 2.0'], ['October 2026', 'firebird-driver 2.1']];
    return P(X, 92, W, 270, '#e9f1ec', () => [wash(330, 150, 300, 100, '#bcd9cf', .6) + lane(odbc, 78, 34, '#4f7d6a'), cap(12, 12, 'ODBC') + laneT(odbc, 78, 34)]) +
      P(X, 374, W, 246, '#ece6f2', () => [wash(330, 130, 300, 90, '#cfc3e6', .6) + lane(php, 78, 34, '#7a6a9a'), cap(12, 12, 'PHP') + laneT(php, 78, 34)]) +
      P(X, 632, W, 294, '#fdf0d8', () => [wash(330, 160, 300, 110, '#ffd98a', .6) + lane(py, 76, 32, '#c9962c'), cap(12, 12, 'Python') + laneT(py, 76, 32)]);
  });

page('driver-milestones-3', 'Driver milestones: Go, Node.js, Rust',
  'Three dated lists. Go: the firebirdsql repository in 2013, its 0.9.0 tag in 2020, fbx 0.1 in December 2025 and fbx joining the Firebird project in October 2026. Node.js: node-firebird on npm in 2012, the native driver family from 2017, node-firebird 1.0 in 2021 and 2.0 in 2026, and a pure wire driver in May 2026. Rust: rsfbclient from April 2020 to version 0.30.0 in November 2026.',
  'The younger languages got their drivers from the community. For Go, firebirdsql began in August 2013 and tagged 0.9.0 in July 2020; a second driver, fbx, tagged 0.1 in December 2025 and joined the Firebird project in October 2026. For Node.js, node-firebird appeared on npm in May 2012 and reached 1.0 in November 2021 and 2.0 in February 2026; the node-firebird-drivers family began in March 2017, reached 1.0 in August 2019 and gained a pure wire driver in May 2026. For Rust, rsfbclient began in April 2020, published 0.1.0 that July, and reached 0.30.0 in November 2026.',
  ['mGo', 'mFbx', 'mNode', 'mNodeN', 'mRust'], () => {
    const go = [['August 2013', 'firebirdsql: the repository begins'], ['July 2020', 'firebirdsql 0.9.0, its first tag'], ['December 2025', 'fbx 0.1, a second Go driver'], ['October 2026', 'fbx joins the Firebird project'], ['November 2026', 'fbx 0.8.0'], ['December 2026', 'firebirdsql 0.9.25']];
    const node = [['May 2012', 'node-firebird 0.0.1 on npm'], ['March 2017', 'node-firebird-driver-native, first alpha'], ['August 2019', 'node-firebird-driver-native 1.0'], ['November 2021', 'node-firebird 1.0'], ['December 2022', 'node-firebird-driver-native 3.0'], ['February 2026', 'node-firebird 2.0'], ['May 2026', 'node-firebird-driver-wire, first beta'], ['December 2026', 'node-firebird 2.28']];
    const rust = [['April 2020', 'rsfbclient: the repository begins'], ['June 2020', 'rsfbclient 0.0.1 on crates.io'], ['July 2020', 'rsfbclient 0.1.0'], ['January 2024', 'rsfbclient 0.24.0'], ['July 2026', 'rsfbclient 0.27.0'], ['November 2026', 'rsfbclient 0.30.0']];
    return P(X, 92, W, 258, '#dfeef0', () => [wash(330, 140, 300, 100, '#b7dbe0', .6) + lane(go, 76, 32, '#4a9aa8'), cap(12, 12, 'Go') + laneT(go, 76, 32)]) +
      P(X, 362, W, 306, '#e6efe0', () => [wash(330, 160, 300, 120, '#c3dcb4', .6) + lane(node, 76, 30, '#5f8a4a'), cap(12, 12, 'Node.js') + laneT(node, 76, 30)]) +
      P(X, 680, W, 246, '#f3e3d8', () => [wash(330, 130, 300, 90, '#e6c3ac', .6) + lane(rust, 76, 30, '#b5602c'), cap(12, 12, 'Rust') + laneT(rust, 76, 30)]);
  });

page('on-github', 'Arriving on GitHub',
  'A chart from 2012 to 2026 with one row for each of twelve repositories and a dot in the year it was created on GitHub: node-firebird in 2012, firebirdsql for Go in 2013, Jaybird in 2015, the Firebird engine in 2016, the .NET provider, ODBC driver and FDB in 2017, node-firebird-drivers in 2018, the PHP driver in 2019, rsfbclient and firebird-driver in 2020, and fbx in the Firebird organisation in 2026.',
  'Put side by side, the repositories show how the project gathered on GitHub. Two community drivers were there first: node-firebird in 2012 and firebirdsql for Go in 2013. Jaybird came in 2015, the engine itself in March 2016, and the .NET provider, the ODBC driver and FDB for Python in 2017. The PHP driver followed in 2019, the Rust driver and the new Python driver in 2020. The newest arrival is fbx, the Go driver, in the Firebird organisation since October 2026.',
  ['org', 'repo', 'mJay', 'mNode'], () => {
    const rows = [['node-firebird', 2012.37, '#5f8a4a'], ['firebirdsql (Go)', 2013.65, '#4a9aa8'], ['Jaybird', 2015.31, '#c9502c'], ['Firebird engine', 2016.2, '#f26a2e'], ['.NET provider', 2017.65, '#4a6fa5'], ['ODBC driver', 2017.8, '#4f7d6a'], ['FDB (Python)', 2017.77, '#c9962c'], ['node-firebird-drivers', 2018.44, '#3f7a5a'], ['PHP driver', 2019.83, '#7a6a9a'], ['rsfbclient (Rust)', 2020.33, '#b5602c'], ['firebird-driver (Python)', 2020.33, '#c9962c'], ['fbx (Go)', 2026.8, '#4a9aa8']];
    const x = y => 236 + (y - 2012) * 23.2, yy = i => 112 + i * 54;
    const years = [2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026];
    return P(X, 92, W, 834, '#f4efe2', () => [
      wash(330, 420, 300, 330, '#e6dcc0', .6) + shadow(315, 800, 280, 7) + R(22, 62, 586, 736, '#fffdf4', 3) + years.map(y => line(`M${x(y)} 84V744`, 1, '#d8ccb0')).join('') +
        rows.map(([, y, c], i) => line(`M40 ${yy(i) + 22}H590`, 1.2, '#cfc3a8') + line(`M${x(y)} ${yy(i)}H${x(2026.96)}`, 7, c) + `<circle cx="${x(y)}" cy="${yy(i)}" r="10" fill="${c}" stroke="#2a211c" stroke-width="2.2"/>`).join(''),
      cap(12, 12, 'The year each repository was created on GitHub.') + rows.map(([n], i) => T(40, yy(i) + 6, n, 18)).join('') + years.map(y => T(x(y), 774, String(y), 16, { ...A, c: '#6b5a50' })).join('')]);
  });

page('kubernetes', 'Firebird in the cluster',
  'A shipping container labelled firebirdsql/firebird, the official image. Then a diagram of a Kubernetes cluster: you write an Instance, the Kubebird operator reads it and creates a pod running Firebird, a Service that your app connects to, a Secret with the SYSDBA password, and three volumes: primary, shadow and backup. Last, an upgrade from 4.0 to 5.0 passes through a gbak backup.',
  'The Firebird project publishes an official container image, firebirdsql/firebird. Kubebird, a community operator by Enrico Bianchi (0.5.0, November 2026), runs it on Kubernetes. You describe an Instance, and the operator creates a single-pod StatefulSet, a Service, volumes for data, shadow files and backups, and a Secret holding the SYSDBA password. It can take scheduled backups, and it moves to a newer major version by backing up and restoring. Each Instance is one server, not a cluster of them.',
  ['docker', 'kube'], () =>
  P(X, 92, W, 180, '#e9dcc4', () => [
    wash(320, 110, 280, 50, '#e6cf9f') + p('M-10 148H640V190H-10Z', '#b9a888') + shadow(300, 150, 150, 7) + R(160, 62, 280, 88, '#4a7a9a', 3) + line(Array.from({ length: 13 }, (_, i) => `M${180 + i * 20} 70V142`).join(''), 2.6, '#35607c') + R(184, 86, 232, 40, '#fbf4e3', 3) + shadow(520, 150, 38, 5) + at(478, 46, .5, bird({ wing: 'down' })),
    cap(12, 12, 'The project publishes an official container image.') + T(300, 113, 'firebirdsql/firebird', 21, A)]) +
  P(X, 284, W, 440, '#e3e9ee', () => [
    wash(380, 240, 240, 150, '#f4f7fa', .7) + `<rect x="150" y="58" width="466" height="370" rx="10" fill="#fff" fill-opacity=".4" stroke="#4a6a8a" stroke-width="2" stroke-dasharray="9 7"/>` +
    shadow(74, 186, 58, 5) + R(16, 92, 116, 92, '#fffdf4', 2) + arrow(136, 128, 308, 128, '#4a3a34', 4) +
    shadow(400, 166, 90, 5) + R(314, 96, 172, 66, '#d9e3f0', 4) + at(342, 129, .5, gear('#8a9aac')) + arrow(400, 166, 400, 202, '#4a3a34', 4) +
    shadow(400, 334, 108, 6) + R(296, 206, 208, 126, '#fdf6e4', 4) + at(356, 240, 1, db(88, 80, '#c9502c', 'Firebird', 17, '#fff')) +
    shadow(74, 294, 56, 5) + R(20, 238, 108, 54, '#fbf4e3', 4) + arrow(130, 265, 170, 265, '#1d7474', 4) + shadow(220, 294, 48, 5) + R(174, 238, 92, 54, '#d9e3f0', 4) + arrow(268, 265, 292, 265, '#1d7474', 4) +
    line('M504 265H522', 4.4) + shadow(564, 294, 44, 5) + R(524, 238, 80, 54, '#f3dfa0', 4) + at(588, 222, .34, lock()) +
    line('M340 332V352M400 332V352M460 332V352', 4.4) + [312, 372, 432].map(x => at(x, 352, 1, db(56, 38, '#9aa8b4'))).join(''),
    cap(12, 12, 'Kubebird, a community operator, runs it on Kubernetes.') + T(604, 80, 'Kubernetes cluster', 18, { a: 'end', c: '#4a6a8a' }) +
    ['kind: Instance', 'version: …', 'databases: …'].map((l, i) => T(26, 116 + i * 24, l, 16)).join('') + T(74, 208, 'you write this', 17, { ...A, c: '#6b5a50' }) +
    T(368, 126, 'Kubebird', 22) + T(368, 148, 'operator', 18, { c: '#5a5a66' }) + T(400, 226, 'StatefulSet, one pod', 16, { ...A, c: '#6b5a50' }) +
    T(74, 272, 'your app', 20, A) + T(220, 272, 'Service', 20, A) + T(558, 272, 'Secret', 19, A) + T(564, 312, 'SYSDBA', 15, { ...A, c: '#6b5a50' }) + T(564, 328, 'password', 15, { ...A, c: '#6b5a50' }) +
    ['primary', 'shadow', 'backup'].map((l, i) => T(340 + i * 60, 414, l, 15, { ...A, c: '#4a3a34' })).join('') + T(296, 380, 'volumes', 16, { a: 'end', c: '#6b5a50' })]) +
  P(X, 736, W, 190, '#efe4cf', () => [
    wash(320, 110, 280, 50, '#e6cf9f') + p('M-10 160H640V200H-10Z', '#d4bf96') + at(70, 70, 1, db(86, 86, '#b5602c', '4.0', 24, '#fff')) + arrow(172, 114, 240, 114, '#4a3a34', 5) + shadow(304, 152, 44, 5) + R(260, 76, 88, 74, '#fffdf4', 2) + arrow(366, 114, 434, 114, '#4a3a34', 5) + at(450, 70, 1, db(86, 86, '#c9502c', '5.0', 24, '#fff')),
    cap(12, 12, 'Upgrading: back up on the old version, restore on the new.') + T(304, 110, 'gbak', 21, A) + T(304, 132, 'backup', 17, { ...A, c: '#6b5a50' })]));

/* ---------- wasm ---------- */
page('wasm', 'Firebird in a browser tab',
  'A browser window with a Firebird database running inside it, marked WASM; the phoenix says no server is needed. Then three places the data can live: memory, IndexedDB and OPFS, above the command npm install firebird-wasm. Last, two browser windows keep their databases in sync.',
  'Electric Firebird, published on npm as firebird-wasm, compiles the Firebird engine to WebAssembly, so it runs inside a browser tab, a web worker or Node.js with no server. Its TypeScript API is modelled on PGlite. Data lives in memory, in IndexedDB or in the browser’s private file system; queries can be watched for changes, and two databases can be kept in sync. It is a community project, not an official Firebird release, and version 1.0.0-rc.1 came out in December 2026. The next page shows it at play.',
  ['efb', 'efbdemo'], () => {
    const st = [[22, 66, 'memory', 'for quick tests', '#8a7a9a'], [222, 66, 'IndexedDB', 'survives a reload', '#5f8a6a'], [422, 66, 'OPFS', 'a private file system', '#4a7a9a']];
    const win = (x, y) => shadow(x + 100, y + 152, 96, 6) + at(x, y, 1, browser(200, 150)) + at(x + 62, y + 50, 1, db(76, 80, '#c9502c', 'Firebird', 16, '#fff'));
    return P(X, 92, W, 312, '#e9e2f0', () => [
      wash(300, 170, 280, 110, '#d5c9e6') + p('M-10 276H640V320H-10Z', '#c4b6d6') + shadow(270, 278, 170, 7) + at(100, 64, 1, browser(340, 212)) + at(214, 114, 1, db(112, 132, '#c9502c', 'Firebird', 22, '#fff')) + R(352, 112, 70, 30, '#5a4a8a', 4) + shadow(536, 278, 46, 5) + at(484, 138, .64, bird({ wing: 'up' })),
      cap(12, 12, 'Electric Firebird: the real engine, compiled to WebAssembly.') + T(387, 134, 'WASM', 18, { ...A, c: '#fff' }) + say(536, 100, 'No server needed.', 130, 530, 142)]) +
      P(X, 416, W, 238, '#e3e6ea', () => { const [a, t] = tags(st, 186); return [wash(315, 130, 290, 80, '#c9d3dc') + a + shadow(315, 208, 290, 5) + R(22, 152, 586, 54, '#12323a', 5), cap(12, 12, 'The database is kept by the browser itself.') + t + T(42, 187, '$ npm install firebird-wasm', 23, { c: '#8ff0b0' })]; }) +
      P(X, 666, W, 260, '#f3e0cc', () => [
        wash(320, 150, 280, 80, '#eac49c') + p('M-10 226H640V270H-10Z', '#dcc09a') + win(50, 70) + win(380, 70) + arrow(262, 128, 368, 128, '#1d7474', 5) + arrow(368, 166, 262, 166, '#1d7474', 5),
        cap(12, 12, 'Two copies can stay in sync, tab to tab.')]);
  });

/* ---------- 18 ---------- */
page('one-more', 'One more thing…',
  'A monitor shows a blocky first-person corridor with a status bar. The phoenix sits at the keyboard. Below, a SELECT statement turns into a game frame. At the bottom the phoenix flies off into the sunset.',
  'Of course it runs DOOM. Firebird 6, compiled to WebAssembly, runs the whole game inside the database in a browser tab: each game tic is a stored procedure call and each frame is a SELECT. Forty-two years on, old record versions are still keeping readers out of writers’ way. Happy querying.',
  ['play', 'doom'], () => {
    const corridor = () => R(0, 0, 320, 200, '#2a1a14', 4) + `<path d="M2 2H318L214 70H106Z" fill="#4a3a30"/><path d="M2 160H318L214 112H106Z" fill="#6a5238"/><path d="M2 2L106 70V112L2 160Z" fill="#8a4a30"/><path d="M318 2L214 70V112L318 160Z" fill="#723a26"/><rect x="106" y="70" width="108" height="42" fill="#3a2a22"/><rect x="146" y="76" width="28" height="36" fill="#b3261e"/>` + line('M40 27V143M74 49V126M280 27V143M246 49V126', 3, '#4a2418') + line('M2 80L106 90M318 80L214 90', 2.5, '#4a2418') + R(0, 160, 320, 40, '#8a8478', 2) + line('M80 160v40M136 160v40M184 160v40M240 160v40', 2.5) + p('M140 160V142H150V124H170V142H180V160Z', '#b9c3c9') + T(40, 189, '50', 27, { ...A, c: '#b3261e' }) + T(108, 189, '100%', 25, { ...A, c: '#b3261e' }) + `<svg x="139" y="163" width="43" height="35" viewBox="84 -8 110 90">${bird({ beak: 'shut' })}</svg>` + T(212, 189, '42%', 25, { ...A, c: '#b3261e' }) + T(280, 189, 'SQL', 25, { ...A, c: '#b3261e' });
    return P(X, 92, W, 400, '#2d2a44', () => [
      wash(300, 190, 280, 130, '#e0561c', .45) + p('M-10 340H640V410H-10Z', '#5a3a2c') + R(84, 68, 356, 240, '#b9ab8c', 12) + at(102, 84, 1, corridor()) + p('M220 308H304L320 342H204Z', '#a2946f') + at(470, 170, .72, bird({ wing: 'hold' }), 0) + at(430, 350, 1, kbd()),
      cap(12, 12, 'But can it run DOOM?') + say(540, 100, 'It IS running DOOM.', 130, 540, 180)]) +
      P(X, 504, W, 160, '#fdf3d6', () => [
        wash(330, 90, 280, 50, '#ffe09a') + R(60, 66, 230, 68, '#12323a', 6) + arrow(304, 100, 352, 100, '#e0561c', 7) + R(368, 58, 100, 84, '#2a1a14', 4) + `<path d="M370 60H466L436 88H400Z" fill="#4a3a30"/><path d="M370 140H466L436 110H400Z" fill="#6a5238"/><path d="M370 60L400 88V110L370 140Z" fill="#8a4a30"/><path d="M466 60L436 88V110L466 140Z" fill="#723a26"/>` + at(500, 48, .42, bird({ wing: 'up', eye: 'shut' })),
        cap(12, 12, 'Every frame is a SELECT.') + T(175, 94, 'SELECT *', 23, { ...A, c: '#8ff0b0' }) + T(175, 120, 'FROM frame_walls', 23, { ...A, c: '#8ff0b0' })]) +
      P(X, 676, W, 250, '#ffcf8a', () => [
        wash(315, 130, 330, 80, '#ff9d5c', .7) + el(315, 196, 92, 92, '#ffe06a', '') + p('M-10 206C100 176 200 190 315 196C430 202 540 176 640 200V260H-10Z', '#7a5a78', '') + p('M-10 226C160 206 420 232 640 214V260H-10Z', '#4a3a58', '') + at(352, 64, .5, bird({ wing: 'up' }), 0, -10) + line('M120 120q12 -12 22 0q10 -12 22 0M186 88q9 -9 16 0q8 -9 16 0', 3.5),
        cap(12, 12, '42 years, still rising.') + say(544, 62, 'See you in 2084!', 120, 452, 92, 22)]);
  });

// page frame: paper, title, number
const { width, brush, warnings } = K;
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (width(pg.title, s, brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings };
