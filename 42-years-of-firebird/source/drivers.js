// Firebird Drivers 2026: a second book, drawn with the same kit. Build with: node build.js drivers
const K = require('./kit.js');
const { mark, SRC: LOGOSRC } = require('./logo.js');
const { T, cap, at, p, line, el, R, wash, bird, db, check, P, tone, shadow } = K;
const X = 35, W = 630, A = { a: 'middle' };
// what build.js needs to know about this book
const meta = {
  dir: 'firebird-drivers-2026', title: 'Firebird Drivers 2026: What Changed This Year', short: 'Firebird Drivers 2026',
  h1: 'Firebird Drivers 2026: what changed this year',
  desc: 'An illustrated tour of the Firebird database drivers in 2026: the official Java, .NET, Python, PHP, ODBC and Go drivers, and community drivers for Node.js, Rust, Perl, Go, C++, Laravel, Ruby, Delphi and Pascal, with what changed in each.',
  social: [0, 2, 8],  // cover, Java, Node.js
};
const GH = (r, t) => [t, `https://github.com/${r}/releases`];
const SRC = {
  drv: ['Firebird drivers (firebirdsql.org)', 'https://firebirdsql.org/en/drivers/'],
  jay: GH('FirebirdSQL/jaybird', 'Jaybird releases (GitHub)'),
  net: GH('FirebirdSQL/NETProvider', 'Firebird .NET provider releases (GitHub)'),
  py: GH('FirebirdSQL/python3-driver', 'firebird-driver releases (GitHub)'),
  sqla: GH('fdcastel/sqlalchemy-firebird', 'sqlalchemy-firebird releases (GitHub)'),
  php: GH('FirebirdSQL/php-firebird', 'php-firebird releases (GitHub)'),
  odbc: GH('FirebirdSQL/firebird-odbc-driver', 'Firebird ODBC driver releases (GitHub)'),
  node: GH('hgourvest/node-firebird', 'node-firebird releases (GitHub)'),
  nodena: ['node-firebird-drivers (GitHub)', 'https://github.com/asfernandes/node-firebird-drivers'],
  rust: GH('fernandobatels/rsfbclient', 'rsfbclient releases (GitHub)'),
  perl: GH('mariuz/perl-dbd-firebird', 'DBD::Firebird releases (GitHub)'),
  cpp: ['fb-cpp (GitHub)', 'https://github.com/asfernandes/fb-cpp'],
  cppdoc: ['fb-cpp documentation', 'https://asfernandes.github.io/fb-cpp'],
  larao: GH('harrygulliford/laravel-firebird', 'laravel-firebird, the original (GitHub)'),
  lara5: ['laravel-firebird5 (GitHub)', 'https://github.com/vkrapotkin/laravel-firebird5'],
  rubyfb: ['fb, the Firebird extension for Ruby (GitHub)', 'https://github.com/rowland/fb'],
  rubygem: ['fb on RubyGems', 'https://rubygems.org/gems/fb'],
  rubyar: ['ActiveRecord Firebird adapter for Rails 7 (GitHub)', 'https://github.com/intelitechub/rubygem_firebird_active_record'],
  fib: GH('madorin/fibplus', 'FIBPlus releases (GitHub)'),
  ibx: GH('MWASoftware/ibx4lazarus', 'IBX for Lazarus releases (GitHub)'),
  fbintf: GH('MWASoftware/fbintf', 'fbintf releases (GitHub)'),
  fpc: ['Free Pascal 3.2.4 new features (wiki)', 'https://wiki.freepascal.org/FPC_New_Features_3.2.4'],
  zeos: ['ZeosLib mirror (GitHub)', 'https://github.com/marsupilami79/zeoslib'],
  lara: GH('MrSpockDe/laravel-firebird', 'laravel-firebird, the continuation (GitHub)'),
  laraann: ['Laravel Firebird driver v4.0.0-rc.1 announcement (firebird-general)', 'https://groups.google.com/g/firebird-general/c/IYHryqT2e3s'],
  fbx: GH('FirebirdSQL/fbx', 'fbx releases (GitHub)'),
  fbxdoc: ['fbx documentation (pkg.go.dev)', 'https://pkg.go.dev/github.com/firebirdsql/fbx'],
  npmnode: ['node-firebird on npm', 'https://www.npmjs.com/package/node-firebird'],
  npmnative: ['node-firebird-driver-native on npm', 'https://www.npmjs.com/package/node-firebird-driver-native'],
  npmwire: ['node-firebird-driver-wire on npm', 'https://www.npmjs.com/package/node-firebird-driver-wire'],
  efb: ['Electric Firebird, firebird-wasm (GitHub)', 'https://github.com/mariuz/electric-firebird'],
  efbdemo: ['Electric Firebird SQL console, in your browser', 'https://mariuz.github.io/electric-firebird/'],
  npmwasm: ['firebird-wasm on npm', 'https://www.npmjs.com/package/firebird-wasm'],
  go: ['firebirdsql for Go (GitHub)', 'https://github.com/nakagami/firebirdsql'],
  pyfb: ['pyfirebirdsql (GitHub)', 'https://github.com/nakagami/pyfirebirdsql'],
  ex: ['firebirdex for Elixir (GitHub)', 'https://github.com/nakagami/firebirdex'],
  lisp: ['cl-firebird for Common Lisp (GitHub)', 'https://github.com/mariuz/cl-firebird'],
  book: ['42 Years of Firebird, the illustrated history', 'https://mariuz.github.io/42-years-of-firebird/'],
  ...LOGOSRC,
};
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => SRC[k]), art: art() });
const GOLD = '#c9962c', TEAL = '#3f8a8a';
// gold seal with a tick: official. teal seal with a plus: community
const seal = (x, y, off) => shadow(x, y + 30, 26, 4) + el(x, y, 27, 27, off ? GOLD : TEAL) + el(x, y, 21, 21, off ? '#e8c35c' : '#7fc0bc') + (off ? at(x - 11, y + 2, .8, check('#6a4a10')) : line(`M${x - 9} ${y}h18M${x} ${y - 9}v18`, 5, '#1f5a5a'));
// one year as a line: x for a date 'M-D'
const dx = d => { const [m, day] = d.split('-').map(Number); return 44 + ((m - 1) * 30.4 + day) / 365 * 542; };
const MON = 'JFMAMJJASOND'.split('');
// rel: [[date, label?], ...]; labelled releases get a bigger dot and a name, staggered when close
const timeline = (rel, y = 112) => {
  let last = -99, up = 0;
  const lab = rel.filter(r => r[1]).map(([d, l]) => { const x = dx(d); up = x - last < 66 ? up + 1 : 0; last = x; return [x, l, up % 3]; });
  return [line(`M40 ${y}H592`, 4, '#6b5a50') + MON.map((_, i) => line(`M${dx(`${i + 1}-1`)} ${y - 6}v12`, 2.4, '#6b5a50')).join('') + lab.map(([x, , u]) => line(`M${x} ${y - 8}V${y - 16 - u * 19}`, 1.6, '#8a4a2a')).join('') + rel.map(([d, l]) => el(dx(d), y, l ? 6.5 : 4, l ? 6.5 : 4, l ? '#c9502c' : '#e0a04c')).join(''),
    MON.map((m, i) => T(dx(`${i + 1}-16`), y + 30, m, 15, { ...A, c: '#6b5a50' })).join('') + lab.map(([x, l, u]) => T(Math.min(Math.max(x, 56), 572), y - 21 - u * 19, l, 15, { ...A, c: '#5a2a1a' })).join('')];
};
const tints = [['#e3e6ea', '#c9d3dc'], ['#efe4cf', '#e6cf9f'], ['#e6ebe0', '#c8d8c0'], ['#f3e0cc', '#eac49c'], ['#e9e2f0', '#d5c9e6']];
// the standard page: who it is, what changed, when it shipped
const driver = (slug, ttl, o) => page(slug, ttl, o.alt, o.text, o.src, () => {
  const [bg, ws] = tints[pages.length % tints.length], n = o.changes.length, step = Math.min(44, 292 / n);
  return P(X, 92, W, 236, bg, () => [
    wash(315, 130, 290, 80, ws) + p('M-10 196H640V250H-10Z', tone(ws, -.12)) + at(30, 70, 1, db(104, 122, '#c9502c', 'Firebird', 20, '#fff')) + line('M134 130C166 130 160 124 190 124', 5.5, '#4a3a34') + shadow(336, 176, 150, 6) + R(190, 76, 292, 98, '#fbf4e3', 4) + R(190, 76, 11, 98, o.color, 2) + seal(474, 72, o.official),
    mark(512, 104, .5) + cap(12, 12, o.official ? 'Official: kept by the Firebird project' : 'From the community') + T(216, 118, o.lang, 34) + T(216, 143, o.name, 18, { c: '#6b5a50' }) + T(216, 164, o.latest, 16, { c: '#8a4a2a' })]) +
    P(X, 340, W, 392, '#f4efe2', () => [
      wash(315, 200, 290, 130, '#e6dcc0', .5) + shadow(315, 374, 280, 6) + R(22, 56, 586, 316, '#fffdf4', 2) + o.changes.map((_, i) => at(42, 92 + i * step, .74, check('#4f8a5f'))).join(''),
      cap(12, 12, 'What changed in 2026') + o.changes.map((t, i) => T(72, 102 + i * step, t, 21)).join('')]) +
    P(X, 744, W, 182, bg, () => { const [a, t] = timeline(o.rel); return [wash(315, 100, 290, 50, ws) + a, cap(12, 12, o.relcap || 'Releases in 2026') + t]; });
});

// a three-column comparison sheet: rows are [label, left, right]
const versus = (x, y, w, h, head, rows, step, sizes = [19, 19]) => [
  shadow(x + w / 2, y + h + 2, w / 2 - 12, 6) + R(x, y, w, h, '#fffdf4', 2) + line(`M${x + 18} ${y + 48}H${x + w - 18}`, 2, '#8a7a60') + rows.map((_, i) => line(`M${x + 18} ${y + 48 + (i + 1) * step}H${x + w - 18}`, 1.2, '#cfc3a8')).join(''),
  head.map((t, k) => T(x + [20, 178, 356][k], y + 38, t, 19, { c: '#8a4a2a' })).join('') + rows.map((r, i) => T(x + 20, y + 48 + i * step + step * .64, r[0], sizes[0], { c: '#6b5a50' }) + T(x + 178, y + 48 + i * step + step * .64, r[1], sizes[1]) + T(x + 356, y + 48 + i * step + step * .64, r[2], sizes[1])).join('')];

/* ---------- cover ---------- */
page('cover', 'Firebird Drivers 2026',
  'Cover: a Firebird database in the middle, with cables running out to thirteen plaques naming languages: Java, .NET, Python, PHP, ODBC, Node.js, Rust, Perl, Go, C++, Laravel, Ruby and Delphi. The official Firebird logo stands on top.',
  'What changed in the Firebird drivers during 2026: the official ones, and the community drivers around them. About eleven minutes to read.', [],
  () => {
    const L = [['Java', '#b5602c'], ['.NET', '#6a5a9a'], ['Python', '#4a7a9a'], ['PHP', '#7a7aa8'], ['ODBC', '#5f8a6a'], ['Node.js', '#5f8a4a'], ['Rust', '#8a5a40'], ['Perl', '#4a6a8a'], ['Go', '#4a9aa8'], ['C++', '#3f5f8a'], ['Laravel', '#b5413a'], ['Ruby', '#a83a3a'], ['Delphi', '#c0452c']];
    const pos = L.map((_, i) => i < 5 ? [94 + i * 128, 742] : i < 10 ? [94 + (i - 5) * 128, 826] : [222 + (i - 10) * 128, 910]);
    return `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 520, 420, 300, '#ffc46b', .6) + el(350, 500, 230, 230, '#ffe09a', '') +
      pos.map(([x, y]) => line(`M350 640C350 ${y - 30} ${x} ${y - 90} ${x} ${y - 20}`, 5, '#4a3a34')).join('') +
      at(270, 478, 1, db(160, 180, '#c9502c')) +
      pos.map(([x, y], i) => shadow(x, y + 30, 56, 5) + R(x - 56, y - 26, 112, 52, '#fbf4e3', 4) + R(x - 56, y - 26, 9, 52, L[i][1], 2)).join('') + '</g>' + mark(260, 304, .92) +
      `<g class="brush" text-anchor="middle">${[['Firebird Drivers', 128, 560, '#7d1f1a'], ['2026', 222, 200, '#b5411f']].map(([t, y, w, c]) => `<text x="350" y="${y}" font-size="${(w / K.width(t, 1, K.brush)).toFixed(1)}" fill="${c}">${t}</text>`).join('')}</g>` +
      T(350, 264, 'what changed this year', 30, { ...A, c: '#4a3a34' }) + T(350, 592, 'Firebird', 30, { ...A, c: '#fff' }) + pos.map(([x, y], i) => T(x + 4, y + 8, L[i][0], 23, A)).join('');
  });

page('about', 'How to read this book',
  'A gold seal with a tick marks official drivers; a teal seal with a plus marks community drivers. Below, a sample year line with dots for releases.',
  'Each page shows one driver: who keeps it, its latest version, what changed during 2026, and a line of the year with a dot for every release. Versions and dates were read from each project’s release pages on 20 December 2026. For the story of the database itself, see the companion book. The Firebird logo is the Firebird Project’s own file from firebirdsql.org, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo.',
  ['drv', 'book', 'fbsql', 'fblogos', 'fbbrand', 'logosrc'], () => {
    const [a, t] = timeline([['2-10', 'a release'], ['5-4'], ['6-20'], ['10-11', 'another']], 800);
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 400, 250, 150, '#ffe09a', .5) + seal(130, 330, 1) + seal(130, 430, 0) + `<g transform="translate(35 0)">${a}</g></g>` + mark(516, 300, .8) +
      T(350, 200, 'How to read this book', 40, A) + T(176, 326, 'Official', 28) + T(176, 350, 'kept by the Firebird project', 19, { c: '#6b5a50' }) + T(176, 426, 'Community', 28) + T(176, 450, 'kept by volunteers and companies', 19, { c: '#6b5a50' }) +
      T(350, 700, 'One year, one line. Each dot is a release.', 24, A) + `<g transform="translate(35 0)">${t}</g>`;
  });

driver('java', 'Java: Jaybird', {
  official: 1, lang: 'Java', name: 'Jaybird, the JDBC driver', latest: '6.0.7 · 11 October 2026', color: '#b5602c', wing: 'up',
  changes: ['JDBC 4.5: quoting helpers, a standard DECFLOAT type code', 'Runs on Java 17, 21, 25 and 27', 'Fixed: legacy login with non-ASCII passwords', 'Fixed: closing a statement during an async fetch', 'New switches to keep a connection after a fatal error', 'Jaybird 5 is still maintained: 5.0.13 in August'],
  rel: [['1-22', '6.0.4'], ['3-27', '6.0.5'], ['8-21', '6.0.6'], ['10-11', '6.0.7']],
  alt: 'The Firebird database connected to a plaque reading Java, Jaybird, with a gold official seal. A list of six changes. A year line with four releases: 6.0.4 in January, 6.0.5 in March, 6.0.6 in August and 6.0.7 in October.',
  text: 'Jaybird 6 had four releases in 2026, ending with 6.0.7 on 11 October. The March release added JDBC 4.5 support: the quoting methods enquoteIdentifier and enquoteLiteral, and the standard type code for DECFLOAT. Later releases fixed legacy authentication with non-ASCII passwords and a broken connection after closing a statement during an asynchronous fetch. Jaybird 6 supports Firebird 3, 4 and 5 on Java 17, 21, 25 and 27. The Jaybird 5 line received matching fixes, up to 5.0.13.',
  src: ['jay', 'drv'],
});

driver('dotnet', '.NET: the Firebird provider', {
  official: 1, lang: '.NET', name: 'ADO.NET, Entity Framework Core', latest: 'EF Core provider 14.0 · 19 November', color: '#6a5a9a', flip: 1,
  changes: ['Provider 13.0 in February: Entity Framework Core 10', 'Provider 14.0 in November: Entity Framework Core 11', 'Stored procedure calls for insert, update and delete', 'Fixed: temporary tables were mapped as views', 'Fixed: table-valued functions after LATERAL', 'The ADO.NET client stays at 10.3.4, from late 2025'],
  rel: [['2-8', 'EF Core 13.0'], ['11-19', 'EF Core 14.0']],
  alt: 'The Firebird database connected to a plaque reading .NET, ADO.NET and Entity Framework Core, with a gold official seal. A list of six changes. A year line with two releases, in February and November.',
  text: 'The .NET provider shipped two Entity Framework Core releases in 2026. Version 13.0, on 8 February, added EF Core 10 support and stopped global temporary tables from being mapped as views. Version 14.0, on 19 November, added EF Core 11 support, stored procedure calls for inserts, updates and deletes, and a fix for table-valued functions used after LATERAL. The ADO.NET client itself, FirebirdClient 10.3.4, dates from November 2025 and had no new release this year.',
  src: ['net', 'drv'],
});

driver('python', 'Python: firebird-driver', {
  official: 1, lang: 'Python', name: 'firebird-driver', latest: '2.1.2 · 31 October 2026', color: '#4a7a9a', wing: 'hold',
  changes: ['Pick the client library at run time, through providers', 'Firebird 6 trace plugins are supported', 'A timeout for reading service output', 'Python 3.14 and 3.15 declared and tested', 'Breaking: the keyword keyhoder is now keyholder', 'New documentation site, with an llms.txt', 'Alongside: sqlalchemy-firebird 2.2.0, in May'],
  rel: [['4-20', '2.0.3'], ['10-23', '2.1.0'], ['10-30'], ['10-31', '2.1.2']],
  alt: 'The Firebird database connected to a plaque reading Python, firebird-driver, with a gold official seal. A list of seven changes. A year line with releases in April and October.',
  text: 'firebird-driver 2.1.0, on 23 October, was the year’s main release. It lets a program choose the Firebird client library at run time through providers, supports Firebird 6 trace plugins, and adds a timeout when reading service output. One change breaks old code: the misspelled keyword keyhoder in backup and restore is now keyholder. Two fix releases followed within eight days. The community SQLAlchemy dialect, sqlalchemy-firebird, reached 2.2.0 in May.',
  src: ['py', 'sqla', 'drv'],
});

driver('php', 'PHP: php-firebird', {
  official: 1, lang: 'PHP', name: 'php-firebird (ibase extension)', latest: '6.1.1 · 1 December 2026', color: '#7a7aa8', flip: 1, wing: 'up',
  changes: ['Firebird 4 and 5 types: INT128, DECFLOAT, time zones', 'Long object names', 'Dates use PHP formats, with fractional seconds', 'Bind and fetch PHP DateTime objects', 'ibase_close() now closes at once', 'Breaking: result resources and SQL_ARRAY are gone', 'New: ibase_query_affected_rows(), a lock timeout'],
  rel: [['5-4', 'RC 4'], ['11-10', 'RC 5'], ['11-21', 'RC 6'], ['12-1', '6.1.1']],
  alt: 'The Firebird database connected to a plaque reading PHP, php-firebird, with a gold official seal. A list of seven changes. A year line with release candidates in May and November and the final 6.1.1 on 1 December.',
  text: 'php-firebird 6.1.1 arrived on 1 December after a long run of release candidates. It supports the Firebird 4 and 5 data types INT128, DECFLOAT and the time zone types, and long object names. Date handling was rewritten around PHP’s own date formats, with fractional seconds and DateTime objects. Some old behaviour is gone: the separate result resource, SQL_ARRAY support and strftime-style formats, so read the release notes before upgrading.',
  src: ['php', 'drv'],
});

driver('odbc', 'ODBC', {
  official: 1, lang: 'ODBC', name: 'Firebird ODBC driver', latest: '3.5.0-rc1 · 11 April 2026', color: '#5f8a6a',
  changes: ['A build for Windows on ARM64', 'New CMake build; the old build files are removed', 'A regression test suite, run on every change', 'MSI installer and semantic version numbers', 'Fixed: null indicators, quoted column defaults', 'Still a release candidate: 3.0.1 is the stable version'],
  rel: [['4-11', '3.5.0-rc1']],
  alt: 'The Firebird database connected to a plaque reading ODBC, with a gold official seal. A list of six changes. A year line with one release candidate in April.',
  text: 'The ODBC driver’s one release of 2026 was 3.5.0-rc1, on 11 April. It adds a Windows on ARM64 build, replaces the old build files with CMake, and brings a regression test suite that runs automatically, an MSI installer and semantic version numbers. It is a release candidate; the stable version is still 3.0.1.',
  src: ['odbc', 'drv'],
});

driver('fbx', 'Go: fbx', {
  official: 1, lang: 'Go', name: 'fbx, pure Go', latest: '0.8.0 · 30 November 2026', color: '#4a9aa8', flip: 1, wing: 'up',
  changes: ['New home: the FirebirdSQL organisation, since October', 'Speaks the wire protocol itself; has a connection pool', 'Batches, arrays, INT128, DECFLOAT, time zones', 'Firebird 6: schema names and Unix domain sockets', '0.7: services for trace, maintenance and statistics', '0.8: nbackup, Go 1.27 row scanning, deferred Execute', 'Wire compression, also together with encryption'],
  rel: [['2-9', '0.2'], ['4-6', '0.3'], ['5-15', '0.4'], ['5-20'], ['6-26', '0.5'], ['9-3', '0.6'], ['10-26', '0.7'], ['11-30', '0.8']],
  alt: 'The Firebird database connected to a plaque reading Go, fbx, with a gold official seal. A list of seven points. A year line with eight releases, from 0.2 in February to 0.8 in November.',
  text: 'fbx is a new Go driver kept under the Firebird project: its repository, FirebirdSQL/fbx, was created on 20 October 2026. It is pure Go and speaks the wire protocol itself. Beside the standard database/sql layer it has its own connection API and a connection pool, in the manner of the pgx driver for PostgreSQL. It handles batches, arrays, INT128, DECFLOAT and time zones, and already knows Firebird 6 schema names and Unix domain sockets. Version 0.7, in October, added service modules for trace, maintenance and statistics. Version 0.8.0, on 30 November, added nbackup, the new row scanning of Go 1.27, and a deferred Execute that saves a network round trip. The older community driver, firebirdsql, has its own page.',
  src: ['fbx', 'fbxdoc'],
});

driver('nodejs', 'Node.js: node-firebird', {
  lang: 'Node.js', name: 'node-firebird, pure JavaScript', latest: '2.28.0 · 15 December 2026', color: '#5f8a4a', flip: 1, wing: 'up',
  changes: ['2.0: Firebird 3 protocol, Srp256, wire encryption', 'Rewritten in TypeScript; ChaCha encryption', 'The Firebird 6 protocol works', 'inet:// connection URLs, IPv4 or IPv6', 'ping(), a socket timeout, pool health checks', 'Temporal values, and a list of allowed login plugins', 'Also: node-firebird-native-api 3.3.0, in August'],
  rel: ['2-15', '2-18', '2-19', '2-20', '5-3', '5-7', '5-18', '6-27', '7-13', '7-14', '7-17', '7-18', '8-2', '8-14', '8-22', '9-8', '9-20', '9-21', '9-23', '10-20', '10-22', '11-5', '11-6', '12-9', '12-10', '12-11', '12-12', '12-13', '12-15'].map(d => [d, { '2-18': '2.0', '7-13': '2.4', '9-8': '2.16', '11-5': '2.20', '12-15': '2.28' }[d]]),
  relcap: 'Fifty releases in 2026',
  alt: 'The Firebird database connected to a plaque reading Node.js, node-firebird, with a teal community seal. A list of seven changes. A year line crowded with dots from February to December, from version 2.0 to 2.28.',
  text: 'node-firebird had its busiest year: fifty releases, from 1.1.10 in February to 2.28.0 on 15 December. Version 2.0 brought the Firebird 3 wire protocol, Srp256 login and wire encryption. Summer releases moved the code to TypeScript, added Srp384, Srp512 and ChaCha encryption, and made the Firebird 6 protocol work. Autumn added inet:// connection URLs, ping, a socket timeout and pool health checks, and December added Temporal values and a list of allowed login plugins. The separate native driver family, node-firebird-drivers, reached 3.3.0 in August.',
  src: ['node', 'nodena'],
});

driver('nodedrivers', 'Node.js: node-firebird-drivers', {
  lang: 'Node.js', name: 'node-firebird-drivers, native and wire', latest: 'native 3.7.1 · wire 0.0.1-beta.4 · August', color: '#3f7a5a', wing: 'hold',
  changes: ['New: node-firebird-driver-wire, pure TypeScript, in May', 'Wire driver: SRP login, encryption, BLOBs and events', 'Wire driver: faster fetch of large result sets, August', 'Native and wire share one API, so code can switch', 'A searchPath option for Firebird 6 schemas', 'Time zones given as offsets; an OCTETS fix', 'Native API binds the Firebird 4 and 5 interfaces'],
  rel: [['1-1', '3.3'], ['1-30'], ['2-21', '3.5'], ['5-4', '3.6 and wire'], ['8-8', '3.7'], ['8-9'], ['8-29', 'wire beta 4']],
  alt: 'The Firebird database connected to a plaque reading Node.js, node-firebird-drivers, with a teal community seal. A list of seven changes. A year line with releases from January to August, with the wire driver first appearing in May.',
  text: 'node-firebird-drivers is the driver family written by Adriano dos Santos Fernandes. Until this year it reached the server only through the official client library. On 4 May it gained a second backend, node-firebird-driver-wire, written in TypeScript, which speaks the wire protocol itself with SRP login, wire encryption, BLOBs and events. It is still a beta, at 0.0.1-beta.4 since 29 August, when fetching large result sets became faster. Both backends share one API. The native driver went from 3.3.0 to 3.7.1, adding a searchPath option for Firebird 6 schemas and time zones given as offsets, and the low-level API now binds the Firebird 4 and 5 interfaces, IBatch included.',
  src: ['nodena', 'npmnative', 'npmwire'],
});

page('nodecompare', 'Node.js: native or wire?', 'Two diagrams. In the first, an application calls a driver, the driver calls the fbclient library, and the library talks to the server. In the second, the driver talks to the server directly. Below, three cards compare node-firebird, node-firebird-driver-native and node-firebird-driver-wire.',
  'A Node.js program can reach Firebird in two ways. A native driver calls fbclient, the official client library: it must be installed beside the program, and in return the driver can also use the embedded server. A wire driver speaks the network protocol itself: there is nothing to install, which suits containers, but every protocol version has to be written again in JavaScript. node-firebird has always been a wire driver; it is the most used by far, about 524,000 npm downloads a month, and this year it reached protocol 20. node-firebird-driver-native takes the first road, with about 10,900 downloads a month. node-firebird-driver-wire, new in May, offers the second road behind the same API as the native driver, and is still a beta.',
  ['node', 'nodena', 'npmnode', 'npmnative', 'npmwire'], () => {
    const box = (x, y, w, t, c) => [shadow(x + w / 2, y + 48, w / 2, 4) + R(x, y, w, 44, '#fbf4e3', 4) + R(x, y, 8, 44, c, 2), T(x + w / 2 + 4, y + 29, t, 20, A)];
    const row = (y, withLib) => { const b = [box(34, y, 120, 'your app', '#6b5a50'), box(194, y, 120, 'driver', '#5f8a4a')].concat(withLib ? [box(354, y, 120, 'fbclient', '#c9962c')] : []);
      return [line(`M154 ${y + 22}H194M314 ${y + 22}H${withLib ? 354 : 510}` + (withLib ? `M474 ${y + 22}H510` : ''), 5, '#4a3a34') + b.map(v => v[0]).join('') + at(510, y - 14, 1, db(76, 72, '#c9502c')), b.map(v => v[1]).join('')]; };
    const cards = [['node-firebird', '#5f8a4a', 'Pure JavaScript with its own wire code. No client library.', 'Reaches protocol 20. Fifty releases this year.', 'About 524,000 npm downloads a month.'],
      ['node-firebird-driver-native', '#c9962c', 'Calls fbclient, the official client library.', 'Can also use the embedded server. Version 3.7.1.', 'About 10,900 npm downloads a month.'],
      ['node-firebird-driver-wire', '#3f7a5a', 'New in May: pure TypeScript, no client library.', 'Same API as the native driver. Still a beta.', 'About 170 npm downloads a month.']];
    const [a1, t1] = row(72, 1), [a2, t2] = row(196, 0);
    return P(X, 92, W, 290, '#e6ebe0', () => [wash(315, 150, 290, 110, '#c8d8c0') + a1 + a2,
      cap(12, 12, 'Native: through the client library') + t1 + T(34, 180, 'Wire: straight to the server', 21, { c: '#4a3a34' }) + t2]) +
      P(X, 394, W, 532, '#f4efe2', () => [
        wash(315, 270, 290, 200, '#e6dcc0', .5) + cards.map(([, c], i) => shadow(315, 208 + i * 156, 280, 5) + R(22, 62 + i * 156, 586, 144, '#fffdf4', 3) + R(22, 62 + i * 156, 11, 144, c, 2)).join(''),
        cap(12, 12, 'Three drivers, two roads') + cards.map(([n, , a, b, c], i) => T(50, 98 + i * 156, n, 26) + T(50, 130 + i * 156, a, 19, { c: '#4a3a34' }) + T(50, 158 + i * 156, b, 19, { c: '#4a3a34' }) + T(50, 186 + i * 156, c, 19, { c: '#8a4a2a' })).join('')]);
  });

driver('rust', 'Rust: rsfbclient', {
  lang: 'Rust', name: 'rsfbclient, native or pure Rust', latest: '0.30.0 · 30 November 2026', color: '#8a5a40', wing: 'hold',
  changes: ['Pure-Rust client: several rows per round trip', 'Protocol 19 inline BLOBs; pipelined reads, 64 KiB segments', 'Prefers Srp256; fixed Srp hashes with leading zeroes', 'Works with WireCrypt=Disabled; ARC4 survives retries', 'TCP_NODELAY, and events in the pure-Rust client', 'INT128, DECFLOAT, time zones and ARRAY slices', 'Diesel 2.3; long SQL is no longer cut short'],
  rel: [['7-3', '0.27'], ['8-23', '0.28'], ['9-30', '0.29'], ['11-30', '0.30']],
  alt: 'The Firebird database connected to a plaque reading Rust, rsfbclient, with a teal community seal. A list of seven changes, most about the wire protocol. A year line with four releases from July to November.',
  text: 'rsfbclient has two backends: one uses the official client library, the other is pure Rust and speaks the wire protocol itself. Most of 2026 went into the second. Version 0.27 fetches several rows per round trip. Version 0.28 works with WireCrypt=Disabled, turns on TCP_NODELAY and adds events. Version 0.29 prefers Srp256 and adds INT128. Version 0.30.0, on 30 November, reads BLOBs in a pipeline with 64 KiB segments, uses the inline BLOBs of protocol 19, fixes Srp login for hashes with leading zeroes, keeps the ARC4 cipher state across retries, reads DECFLOAT, time zones and ARRAY slices, updates Diesel to 2.3 and stops cutting long SQL statements short.',
  src: ['rust'],
});

driver('perl', 'Perl: DBD::Firebird', {
  lang: 'Perl', name: 'DBD::Firebird', latest: '1.82 · 20 December 2026', color: '#4a6a8a', flip: 1,
  changes: ['Firebird 4 types: time zones, INT128, DECFLOAT', 'Statement timeouts, cancel, and a cheap ping', 'Streaming BLOBs, ARRAY columns, long names', 'Services: backup, restore, trace, users, repair', 'Scrollable cursors and batch execution', 'Firebird 6 schemas in the catalog methods', 'Two prototypes: an FFI backend, a pure Perl driver'],
  rel: ['12-8', '12-9', '12-10', '12-11', '12-12', '12-13', '12-14', '12-15', '12-16', '12-17', '12-18', '12-19', '12-20'].map(d => [d, { '12-8': '1.40', '12-20': '1.82' }[d]]),
  relcap: 'Forty-three releases, all in December',
  alt: 'The Firebird database connected to a plaque reading Perl, DBD::Firebird, with a teal community seal. A list of seven changes. A year line that is empty until a tight cluster of dots in December, from 1.40 to 1.82.',
  text: 'DBD::Firebird caught up in one burst: forty-three releases between 8 and 20 December, from 1.40 to 1.82. It gained the Firebird 4 types, statement timeouts, cancel and a cheap ping, streaming BLOBs, ARRAY columns and long names. A services API now covers backup, restore, trace, user management and repair. Later releases added scrollable cursors, batch execution, Firebird 6 schemas in the catalog methods, and a prototype second backend built on FFI that needs no C compiler. The last four releases, from 1.79, add DBD::FirebirdPP, a prototype driver written only in Perl: it speaks the wire protocol itself and needs no client library.',
  src: ['perl'],
});

driver('cpp', 'C++: fb-cpp', {
  lang: 'C++', name: 'fb-cpp, a modern C++ wrapper', latest: '1.0.2 · 7 October 2026', color: '#3f5f8a', wing: 'up',
  changes: ['Version 1.0.0 on 5 September', 'Built on C++20', 'RAII: resources are released automatically', 'Errors are reported as exceptions', 'Optional Boost: load fbclient, big numbers, decimals', 'By Adriano dos Santos Fernandes'],
  rel: [['9-5', '1.0.0'], ['10-7', '1.0.2']],
  alt: 'The Firebird database connected to a plaque reading C++, fb-cpp, with a teal community seal. A list of six points. A year line with releases in September and October.',
  text: 'fb-cpp is a modern C++ wrapper around the Firebird API, written by Adriano dos Santos Fernandes of the Firebird core team. It reached 1.0.0 on 5 September and 1.0.2 on 7 October. It uses C++20, releases resources automatically through RAII and smart pointers, and reports errors as exceptions. Boost is optional, for loading the client library and for large and decimal numbers.',
  src: ['cpp', 'cppdoc'],
});

driver('laravel', 'Laravel: two drivers', {
  lang: 'Laravel', name: 'harrygulliford and mrspockde', latest: 'beta 1 · 8 August · rc 1 · 27 September', color: '#b5413a', flip: 1, wing: 'hold',
  changes: ['Original (harrygulliford): 4.0 beta 1, on 8 August', 'Continuation (mrspockde): 4.0 rc 1, on 27 September', 'Both: Laravel 12 and 13, Firebird 4 and 5, PHP 8.2+', 'Original adds insertGetId, lateral joins, better unions', 'Continuation: wider migration and schema test coverage', 'The original has about 17,000 installs a month', 'Also new: vkrapotkin/laravel-firebird5, for Laravel 13'],
  rel: [['3-29', 'beta 0'], ['8-8', 'beta 1'], ['9-19'], ['9-27', 'rc 1']],
  alt: 'The Firebird database connected to a plaque reading Laravel, with a teal community seal. A list of seven points comparing two packages. A year line with betas of the original driver in March and August, and a beta and a release candidate of the continuation in September.',
  text: 'Laravel has two Firebird drivers moving toward version 4.0. The original, harrygulliford/laravel-firebird, tagged 4.0.0 beta 0 in March and beta 1 on 8 August, adding insertGetId through RETURNING, lateral joins and better unions. It is by far the more used: about 17,000 installs a month on Packagist. An independent continuation, mrspockde/laravel-firebird, started in September and reached 4.0.0-rc.1 on 27 September, with wider test coverage of migrations and the Schema Builder; it has few users so far and asks for testers. Both target Laravel 12 and 13 with Firebird 4 and 5. A third package, vkrapotkin/laravel-firebird5, targets Laravel 13 only.',
  src: ['larao', 'lara', 'laraann', 'lara5'],
});

driver('ruby', 'Ruby: the fb gem', {
  lang: 'Ruby', name: 'fb, the Firebird extension', latest: '0.10.0 · 3 September 2025', color: '#a83a3a', wing: 'down',
  changes: ['No new release of the fb gem in 2026', 'The latest is still 0.10.0, from September 2025', 'A Rails 7 ActiveRecord adapter is being worked on', 'Adapter: encoding fixes in exec_query, April and May', 'Adapter: index columns in the right order, December', 'The adapter has no gem release yet'],
  rel: [['4-27', 'adapter work'], ['5-7'], ['5-13'], ['5-28'], ['12-2', 'adapter fix']],
  relcap: 'No releases: adapter commits in 2026',
  alt: 'The Firebird database connected to a plaque reading Ruby, fb, with a teal community seal. A list of six points. A year line with no releases, only dots for adapter commits in April, May and December.',
  text: 'Ruby was the quiet one. The fb gem, the Firebird extension for Ruby, had no release in 2026: the latest is still 0.10.0 from 3 September 2025. The activity was in a Rails 7 ActiveRecord adapter kept by intelitechub, which received encoding fixes in April and May and an index fix in December, but has no published gem release.',
  src: ['rubyfb', 'rubygem', 'rubyar'],
});

driver('pascal', 'Delphi and Pascal', {
  lang: 'Delphi · Pascal', name: 'FIBPlus, IBX, Free Pascal SQLdb', latest: 'FIBPlus 8.0.1 · 1 December 2026', color: '#c0452c', flip: 1, wing: 'up',
  changes: ['FIBPlus is back as a community project: 7.9.0, 1 October', 'FIBPlus: Firebird 3, 4 and 5 types, 63-character names', 'FIBPlus 8.0: error messages in eight more languages', 'IBX for Lazarus 2.7.14 builds with Free Pascal 3.2.4', 'fbintf 1.4.11 fixes a crash on program exit', 'Free Pascal 3.2.4: INT128 and DECFLOAT(16) in SQLdb', 'Free Pascal 3.2.4: BLOB access fixed for Firebird 4'],
  rel: [['4-14'], ['5-6', 'IBX 2.7.9'], ['5-31'], ['6-2'], ['10-1', 'FIBPlus 7.9'], ['10-9'], ['10-25'], ['10-31'], ['11-1'], ['11-7', 'FPC 3.2.4'], ['12-1', 'FIBPlus 8.0.1']],
  alt: 'The Firebird database connected to a plaque reading Delphi and Pascal, with a teal community seal. A list of seven changes. A year line with IBX releases from May to October, FIBPlus releases from October to December, and Free Pascal 3.2.4 in November.',
  text: 'Delphi and Pascal had a strong autumn. FIBPlus, the Delphi and C++Builder component set, came back as a community project: 7.9.0 on 1 October added the Firebird 3, 4 and 5 data types, 63-character names and database encryption keys, and 8.0 followed in November with translated error messages. IBX for Lazarus had four releases, ending with 2.7.14 on 25 October, which builds with the new compiler; its companion API, fbintf, reached 1.4.11. Free Pascal 3.2.4, tagged on 7 November, carries the base driver, SQLdb’s IBConnection: it now reads INT128 and DECFLOAT(16), fixes BLOB access on Firebird 4 and loads newer client libraries. ZeosLib kept receiving fixes without a tagged release.',
  src: ['fib', 'ibx', 'fbintf', 'fpc', 'zeos'],
});

driver('go', 'Go: firebirdsql', {
  lang: 'Go', name: 'firebirdsql, pure Go', latest: '0.9.25 · 13 December 2026', color: '#4a9aa8', flip: 1, wing: 'up',
  changes: ['Now speaks wire protocols 10 to 19: Firebird 2.5 to 5', 'Protocol 16: batch inserts through PrepareBatch', 'Protocol 18: scrollable cursors', 'Protocol 19: inline BLOBs, with a client cache', 'wire_crypt=required; choose ChaCha64, ChaCha or Arc4', 'A plugin list blocks downgrade to Legacy_Auth', 'Array columns; wire compression fixed for Firebird 3+'],
  rel: [['5-17', '0.9.19'], ['9-1', '0.9.20'], ['9-17'], ['10-6', '0.9.22'], ['10-22'], ['11-28', '0.9.24'], ['12-13', '0.9.25']],
  alt: 'The Firebird database connected to a plaque reading Go, firebirdsql, with a teal community seal. A list of seven changes about the wire protocol. A year line with seven releases from May to December.',
  text: 'firebirdsql is the long-standing community driver for Go, by Hajime Nakagami. It is written in pure Go and speaks the Firebird wire protocol itself. Version 0.9.20, on 1 September, added protocols 16, 18 and 19: batch inserts, scrollable cursors and inline BLOBs with a client-side cache. The year also hardened the connection. wire_crypt gained a required mode that refuses any unencrypted handshake, the cipher can be chosen from ChaCha64, ChaCha and Arc4, and a list of allowed login plugins blocks a forced downgrade to Legacy_Auth. The driver never sends a plain password, and it checks every length the server sends. Array columns arrived in October, and 0.9.25, on 13 December, fixed wire compression on Firebird 3 and later.',
  src: ['go'],
});

page('gocompare', 'Go: fbx or firebirdsql?', 'Two plaques side by side, fbx with a gold official seal and firebirdsql with a teal community seal, both wired to the Firebird database. Below, a table compares them row by row: who keeps them, when they began, latest version, the Go API, Firebird 6 support, scrollable cursors, and GitHub stars.',
  'Go now has two pure wire drivers. firebirdsql, by Hajime Nakagami, has been around since 2013 and is the one most Go programs use; it is a database/sql driver and speaks protocols 10 to 19, so it works from Firebird 2.5 to 5, including scrollable cursors. fbx is the newcomer under the Firebird project: it adds its own connection API and a pool beside database/sql, and already handles Firebird 6 schema names and Unix domain sockets, while scrollable cursors and two-phase commit are still on its plan. Both do batches, arrays, events and services. The two projects feed each other: in September firebirdsql ported features from fbx. For an existing program, firebirdsql is the proven choice; for new code that wants a richer API or Firebird 6, fbx is worth a try, and it is still before 1.0.',
  ['fbx', 'go'], () => {
    const rows = [['Kept by', 'the Firebird project', 'Hajime Nakagami'], ['Began', '0.1 in December 2025', '2013'], ['Latest', '0.8.0 · 30 November', '0.9.25 · 13 December'], ['Go API', 'own API and a pool', 'database/sql'], ['Firebird 6', 'schemas, sockets', 'not announced'], ['Scrollable cursors', 'planned', 'yes, protocol 18'], ['Batches, arrays', 'yes', 'yes'], ['Events, services', 'yes', 'yes'], ['GitHub stars', '6', '269']];
    const plaque = (x, t, sub, off) => [shadow(x + 100, 168, 100, 5) + R(x, 84, 200, 80, '#fbf4e3', 4) + R(x, 84, 10, 80, '#4a9aa8', 2) + seal(x + 186, 82, off), T(x + 24, 122, t, 28) + T(x + 24, 148, sub, 17, { c: '#6b5a50' })];
    const [a1, t1] = plaque(30, 'fbx', 'official, since October', 1), [a2, t2] = plaque(392, 'firebirdsql', 'community, since 2013', 0), [va, vt] = versus(22, 56, 586, 500, ['', 'fbx', 'firebirdsql'], rows, 49);
    return P(X, 92, W, 236, '#e3e6ea', () => [wash(315, 130, 290, 80, '#c9d3dc') + p('M-10 196H640V250H-10Z', '#b3bfc9') + line('M230 124H270M392 124H352', 5.5, '#4a3a34') + at(266, 70, 1, db(92, 116, '#c9502c', 'Firebird', 18, '#fff')) + a1 + a2, cap(12, 12, 'Two pure Go drivers, one wire protocol') + t1 + t2]) +
      P(X, 340, W, 586, '#f4efe2', () => [wash(315, 300, 290, 220, '#e6dcc0', .5) + va, cap(12, 12, 'Side by side') + vt]);
  });

page('protocol', 'The wire protocol', 'A ladder of Firebird wire protocol versions, from 10 at the bottom to 20 at the top, each step labelled with the Firebird version and what it added. Markers show how far the pure drivers climb: Go and Rust to 19, Node.js to 20. Below, a note on what a login sends.',
  'Drivers written in pure Go, Rust or JavaScript need no client library, so they must speak each protocol version themselves. Protocol 13 came with Firebird 3: SRP login, wire encryption and compression. Protocol 16 came with Firebird 4 and added batches. Protocol 18, in Firebird 5, added scrollable cursors, and 19, in Firebird 5.0.3, sends small BLOBs inline with the rows. Protocol 20 belongs to Firebird 6. This year the Go and Rust drivers reached 19, and node-firebird reached 20. With SRP the driver sends a proof and never the password; Legacy_Auth sends a weak hash, which is why the drivers now let you refuse it.',
  ['go', 'rust', 'node'], () => {
    const steps = [['20', 'Firebird 6', 'the Firebird 6 protocol'], ['19', 'Firebird 5.0.3', 'inline BLOBs'], ['18', 'Firebird 5', 'scrollable cursors'], ['16', 'Firebird 4', 'batches'], ['13', 'Firebird 3', 'SRP login, encryption, compression'], ['10', 'Firebird 2.5', 'legacy login, no encryption']];
    const y = i => 96 + i * 76, reach = [['Node.js', 0, '#5f8a4a'], ['Go', 1, '#4a9aa8'], ['Rust', 1, '#8a5a40']];
    return P(X, 92, W, 562, '#e6ebe0', () => [
      wash(315, 280, 290, 220, '#c8d8c0') + line(`M70 ${y(0) - 30}V${y(5) + 34}M150 ${y(0) - 30}V${y(5) + 34}`, 7, '#7a5a3a') + steps.map((_, i) => line(`M70 ${y(i)}H150`, 6, '#9a7a4a') + line(`M150 ${y(i)}H436`, 1.4, '#9aa890')).join('') +
      reach.map(([, i, c], k) => R(448, y(i) - 22 + (k === 2 ? 46 : 0), 166, 38, '#fbf4e3', 4) + R(448, y(i) - 22 + (k === 2 ? 46 : 0), 9, 38, c, 2)).join(''),
      mark(474, 396, .6) + cap(12, 12, 'Each Firebird version adds a step.') + steps.map(([n, v, t], i) => T(110, y(i) - 10, n, 27, A) + T(170, y(i) - 12, v, 22) + T(170, y(i) + 20, t, 17, { c: '#4a3a34' })).join('') +
      reach.map(([n, i], k) => T(468, y(i) + 4 + (k === 2 ? 46 : 0), n + ' reaches ' + steps[i][0], 18)).join('')]) +
      P(X, 666, W, 260, '#f4efe2', () => [
        wash(315, 130, 290, 90, '#e6dcc0', .5) + shadow(315, 242, 280, 6) + R(22, 56, 586, 184, '#fffdf4', 2) + at(42, 92, .74, check('#4f8a5f')) + at(42, 138, .74, check('#4f8a5f')) + line('M46 180l14 14M60 180l-14 14', 4, '#b5413a'),
        cap(12, 12, 'What a login puts on the wire') + T(72, 102, 'Srp256 and Srp: a proof, never the password', 21) + T(72, 148, 'Wire encryption: ChaCha64, ChaCha or the older Arc4', 21) + T(72, 194, 'Legacy_Auth: a weak hash. The drivers can now refuse it.', 21)]);
  });

page('matrix', 'Native or wire, by language', 'A table of thirteen languages with two columns: drivers that call the fbclient library, and drivers that speak the wire protocol themselves. Java, .NET, Python, Node.js and Rust have both; Go, Elixir and Lisp have only wire drivers; the rest are native, and Perl also lists a prototype wire driver.',
  'Every driver takes one of two roads. A native driver calls fbclient, the official client library, and follows the engine with little effort. A pure wire driver speaks the network protocol itself, needs nothing installed, and has to learn each protocol version on its own. Java, .NET, Python, Node.js and Rust offer both roads. Go, Elixir and Common Lisp have only wire drivers. PHP, ODBC, Perl, C++, Ruby, Delphi and Pascal go through the client library. Perl has had a prototype wire driver as well, DBD::FirebirdPP, since 19 December.',
  ['drv'], () => {
    const rows = [['Java', 'Jaybird, optional', 'Jaybird, the default'], ['.NET', 'embedded only', 'FirebirdClient'], ['Python', 'firebird-driver', 'pyfirebirdsql'], ['PHP, Laravel', 'php-firebird, PDO', '–'], ['ODBC', 'Firebird ODBC', '–'], ['Go', '–', 'fbx, firebirdsql'], ['Node.js', 'driver-native', 'node-firebird, driver-wire'], ['Rust', 'rsfbclient native', 'rsfbclient pure Rust'], ['Perl', 'DBD::Firebird', 'FirebirdPP, a prototype'], ['C++', 'fb-cpp', '–'], ['Ruby', 'fb', '–'], ['Delphi, Pascal', 'FIBPlus, IBX, SQLdb', '–'], ['Elixir, Lisp', '–', 'firebirdex, cl-firebird']];
    const [va, vt] = versus(22, 56, 586, 754, ['Language', 'Through fbclient', 'Pure wire protocol'], rows, 53, [21, 19]);
    return P(X, 92, W, 834, '#e6ebe0', () => [wash(315, 420, 290, 330, '#c8d8c0') + va, cap(12, 12, 'Two roads to the server') + vt]);
  });

page('wire', 'Python, Elixir, Lisp',
  'The Firebird database with three cables that plug straight into it, with no client library between. Three plaques: Python pyfirebirdsql 1.5.1, Elixir firebirdex 0.3.16 and Common Lisp cl-firebird 1.0.0. A year line shows their releases from July to November.',
  'Three more drivers speak the wire protocol themselves, all smaller than the Go and Rust ones. pyfirebirdsql, for Python, released 1.5.0 in October and 1.5.1 in November. firebirdex, for Elixir, reached 0.3.16 in September. cl-firebird, for Common Lisp, had its 1.0.0 on 31 July.',
  ['pyfb', 'ex', 'lisp'], () => {
    const L = [['Python', 'pyfirebirdsql 1.5.1 · 9 November', '#4a7a9a'], ['Elixir', 'firebirdex 0.3.16 · 4 September', '#6a4a8a'], ['Common Lisp', 'cl-firebird 1.0.0 · 31 July', '#8a4a5a']];
    const [a, t] = timeline([['7-31', 'Lisp 1.0.0'], ['9-4', 'Elixir 0.3.16'], ['10-25', 'Python 1.5.0'], ['11-9', '1.5.1']]);
    return P(X, 92, W, 236, '#e3e6ea', () => [
      wash(315, 130, 290, 80, '#c9d3dc') + p('M-10 196H640V250H-10Z', '#b3bfc9') + [84, 124, 164].map((y, i) => line(`M312 ${110 + i * 22}C400 ${100 + i * 22} 380 ${y - 8} 470 ${y - 8}`, 5, '#4a3a34') + R(470, y - 18, 96, 20, L[i][2], 3)).join('') + at(200, 64, 1, db(118, 132, '#c9502c', 'Firebird', 21, '#fff')),
      mark(46, 96, .56) + cap(12, 12, 'No client library: they speak the wire protocol themselves.')]) +
      P(X, 340, W, 392, '#f4efe2', () => [
        wash(315, 200, 290, 130, '#e6dcc0', .5) + L.map(([, , c], i) => shadow(315, 126 + i * 100, 270, 5) + R(40, 62 + i * 100, 550, 62, '#fbf4e3', 4) + R(40, 62 + i * 100, 11, 62, c, 2) + seal(548, 93 + i * 100, 0)).join(''),
        cap(12, 12, 'Latest versions') + L.map(([l, v], i) => T(66, 90 + i * 100, l, 27) + T(66, 114 + i * 100, v, 19, { c: '#6b5a50' })).join('')]) +
      P(X, 744, W, 182, '#e3e6ea', () => [wash(315, 100, 290, 50, '#c9d3dc') + a, cap(12, 12, 'Releases in 2026') + t]);
  });

driver('wasm', 'The browser: firebird-wasm', {
  lang: 'Browser', name: 'firebird-wasm (Electric Firebird)', latest: '1.0.3 · 19 December 2026', color: '#7a5aa8', wing: 'up',
  changes: ['The Firebird engine itself, compiled to WebAssembly', 'No driver and no server: the database is in the tab', 'Runs in browsers, web workers, edge runtimes, Node.js', 'First release 0.1.0 on 9 August', 'Data in memory, IndexedDB or the browser file system', 'Sync between databases; a PostgreSQL wire server', 'About 2,800 npm downloads in the last month'],
  rel: [['8-9', '0.1'], ['8-10'], ['8-12'], ['10-10', '0.4'], ['10-17'], ['10-18'], ['10-19'], ['10-24'], ['10-25'], ['10-26'], ['10-27'], ['11-2'], ['11-6', '0.20'], ['11-7'], ['11-10'], ['12-7'], ['12-12'], ['12-14'], ['12-18', '1.0'], ['12-19']],
  relcap: 'Twenty-seven releases since August',
  alt: 'The Firebird database connected to a plaque reading Browser, firebird-wasm, with a teal community seal. A list of seven points. A year line with a few releases in August and many from October to December, ending with version 1.0.',
  text: 'The last entry is not a driver at all. Electric Firebird, published on npm as firebird-wasm, is the Firebird engine compiled to WebAssembly, so a web page, a web worker, an edge runtime or Node.js can open a database with no server and no client library. It first appeared as 0.1.0 on 9 August and reached 1.0.0, its first stable version, on 18 December; 1.0.3 followed a day later, the twenty-seventh release on npm. Data can live in memory, in IndexedDB or in the browser’s private file system; databases can be kept in sync, and it can answer PostgreSQL clients over their wire protocol. It is a community project, not part of the Firebird release plan.',
  src: ['efb', 'efbdemo', 'npmwasm'],
});

page('glance', 'The year at a glance',
  'A table of seventeen drivers with their latest version and release month. The first six, Java, .NET, Python, PHP, ODBC and Go with fbx, carry a gold mark as official drivers.',
  'Seventeen drivers, one table. The six official drivers are marked in gold. If you use Firebird 4 or 5 features such as time zones, INT128 or DECFLOAT, check that your driver’s version is recent enough to carry them.',
  ['drv'], () => {
    const rows = [['Java', 'Jaybird', '6.0.7', 'October', 1], ['.NET', 'EF Core provider', '14.0', 'November', 1], ['Python', 'firebird-driver', '2.1.2', 'October', 1], ['PHP', 'php-firebird', '6.1.1', 'December', 1], ['ODBC', 'Firebird ODBC', '3.5.0-rc1', 'April', 1], ['Go', 'fbx', '0.8.0', 'November', 1],
      ['Node.js', 'node-firebird', '2.28.0', 'December'], ['Rust', 'rsfbclient', '0.30.0', 'November'], ['Perl', 'DBD::Firebird', '1.82', 'December'], ['Go', 'firebirdsql', '0.9.25', 'December'], ['C++', 'fb-cpp', '1.0.2', 'October'], ['Laravel', 'laravel-firebird', '4.0.0-rc.1', 'September'], ['Delphi', 'FIBPlus', '8.0.1', 'December'], ['Pascal', 'IBX for Lazarus', '2.7.14', 'October'], ['Ruby', 'fb gem', '0.10.0', '2025'], ['Elixir', 'firebirdex', '0.3.16', 'September'], ['Lisp', 'cl-firebird', '1.0.0', 'July']];
    return P(X, 92, W, 834, '#efe4cf', () => [
      wash(315, 420, 290, 330, '#e6cf9f') + shadow(315, 812, 280, 6) + R(22, 56, 586, 754, '#fffdf4', 2) + line('M40 104H590', 2, '#8a7a60') + rows.map((r, i) => line(`M40 ${146 + i * 40}H590`, 1.2, '#cfc3a8') + el(52, 125 + i * 40, 7, 7, r[4] ? GOLD : TEAL)).join(''),
      cap(12, 12, 'Latest versions on 20 December 2026') + [['Language', 72], ['Driver', 190], ['Latest', 400], ['Released', 498]].map(([h, x]) => T(x, 94, h, 19, { c: '#8a4a2a' })).join('') +
      rows.map((r, i) => T(72, 132 + i * 40, r[0], 22) + T(190, 132 + i * 40, r[1], 21, { c: '#4a3a34' }) + T(400, 132 + i * 40, r[2], 21) + T(498, 132 + i * 40, r[3], 20, { c: '#6b5a50' })).join('') + T(52, 803, 'gold: official · teal: community', 17, { c: '#6b5a50' })]);
  });

require('./stats-pages.js')('drivers', { page, SRC, pages });
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
