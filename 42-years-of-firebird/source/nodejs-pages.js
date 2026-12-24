// Firebird and Node.js in 2026, pages 1 to 8: how to read, who is who, the three roads, and node-firebird.
const { K, A, MUT } = require('./rust-kit.js');
const { T, el, wash, shadow, tone } = K;
module.exports = ({ page, sheet, D, logo, M }) => {

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, and the WebAssembly logo, a violet square with the letters WA, at the top. Under them a legend of six coloured marks: green for node-firebird, blue for the client library driver, teal for the wire driver, violet for firebird-wasm, orange for Firebird, and plum for the layers on top.',
  'A Node.js program reaches a Firebird database through a driver, and in 2026 there were three kinds to choose from. This book covers what happened to each during the year. Every date, version and number was read on 24 December 2026 from the repositories on GitHub, from the GitHub API and from npm; nothing is from memory. A release date is the day npm received the version, in UTC. “Released” means published on npm; “merged” means in the source of the main branch; “open” means an issue or pull request still open that day, which is not a promise. Descriptions of features come from the projects’ own release notes, READMEs and source code. One thing in this book was run: a small benchmark of the three drivers against a Firebird 5 server, on pages 19 and 20, with its script and raw results in this site’s repository. Nothing else was run or tested: the code examples were not executed, and firebird-wasm and the packages built on the drivers were not installed. A disclosure comes before everything else. The publisher of this site, Popa Marius Adrian (mariuz on GitHub), maintains node-firebird, wrote firebird-wasm and drizzle-firebird, and has commits and open pull requests in node-firebird-drivers. A book from this site cannot be neutral by position, so it tries to be by method: each claim has its source under the page, the comparison pages use each project’s own words, and where the publisher’s hand is in a number the page says so. The book is an independent page, not a publication of the Firebird Project, of the OpenJS Foundation, of npm or of any maintainer named in it. It was researched and written with AI help (Claude), and the pictures are drawn by code. The Firebird logo is the Firebird Foundation’s file. The WebAssembly logo is by Carlos Baraza, released under CC0; it is shown unchanged. The Node.js and npm logos are not shown: their published terms ask for permission, so the book uses the names only. Node.js is a trademark of the OpenJS Foundation, and npm is a registered trademark of npm, Inc.',
  ['nf', 'nd', 'ef', 'npmNf', 'fblogos', 'fbbrand', 'wasmLogo', 'cc0', 'openjs', 'nodeBrand', 'npmLogos', 'logosrc', 'site'], () => {
    const L = [['node-firebird', 'the pure JavaScript driver; it speaks the wire protocol itself', D.nf], ['Client library driver', 'node-firebird-driver-native, which calls fbclient', D.nat], ['Wire driver', 'node-firebird-driver-wire, new in May 2026', D.wire], ['firebird-wasm', 'the Firebird engine compiled to WebAssembly', D.wasm], ['Firebird', 'the database, versions 3 to 6', D.fb], ['Layers', 'ORMs and query builders on top of a driver', D.lay]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 260, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22))).join('') + '</g>' +
      logo('fb', 150, 160, 170) + logo('wasm', 370, 204, 84) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 378, 'The Firebird logo and the WebAssembly logo, each shown unchanged', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 24 December 2026 from GitHub and npm.', 20, { max: 580 }) + T(70, 898, 'The publisher of this site maintains node-firebird and wrote firebird-wasm.', 18, { c: MUT, max: 580 }) + T(70, 922, 'An independent page; written with AI help; one benchmark was run.', 18, { c: MUT });
  });

/* ---------- who is who ---------- */
sheet('who', 'Who is who',
  'Two tables. The first lists four packages a program can install: node-firebird 2.28.0 of 15 December, node-firebird-driver-native 3.7.1 of 9 August, node-firebird-driver-wire 0.0.1-beta.4 of 29 August, and firebird-wasm 1.0.3 of 19 December. The second lists five packages underneath and beside them: node-firebird-driver, node-firebird-native-api, the two engine packages of firebird-wasm, @fast-firebird/core, and the old package named firebird.',
  'Four packages on npm matter to a Node.js program that wants Firebird, and they come from three repositories. node-firebird is the oldest and by far the most installed. Henri Gourvest began it in May 2012 as a driver written entirely in JavaScript: it opens a TCP socket and speaks Firebird’s wire protocol itself, so nothing but the package has to be on the machine. Its repository is still his, hgourvest/node-firebird, and it is maintained today by the publisher of this site. node-firebird-drivers is a repository of Adriano dos Santos Fernandes, a Firebird core developer, begun in June 2018. Its original driver, node-firebird-driver-native, takes the other road: a small C++ addon calls fbclient, the client library that ships with Firebird, and the library does the talking. In May 2026 the same repository published a second driver, node-firebird-driver-wire, which offers the same programming interface with no client library underneath; it is still marked beta. The fourth package is of a different kind. firebird-wasm is not a driver for a server but the Firebird engine itself, compiled to WebAssembly, running inside the JavaScript process in Node.js or in a browser. It comes from mariuz/electric-firebird, also by the publisher of this site, and reached 1.0 on 18 December. The second table shows what sits underneath, and two other names a search on npm will turn up. The version an older book on this site gave for firebird-wasm, 1.0.3 on 20 December, was read again for this one: it is still 1.0.3, published on 19 December.',
  ['nf', 'npmNf', 'nd', 'npmNat', 'npmWire', 'npmNd', 'npmApi', 'ef', 'npmWasm', 'npmWasmSt', 'npmWasmMt', 'fast', 'npmFast', 'xdenser', 'npmFirebird', 'book1'], [
    [398, s => s.cap('What a program installs').grid(15, 60, 600, [0, 232, 396], ['Package on npm', 'Latest', 'What it is'], [
      ['node-firebird', '2.28.0, 15 December', 'a driver in pure JavaScript'],
      ['node-firebird-driver-native', '3.7.1, 9 August', 'a driver that calls fbclient'],
      ['node-firebird-driver-wire', '0.0.1-beta.4, 29 August', 'the same API with no fbclient; new in May'],
      ['firebird-wasm', '1.0.3, 19 December', 'the engine itself, as WebAssembly']], { size: 17, pad: 12, marks: [D.nf, D.nat, D.wire, D.wasm] })
      .t(24, 318, 'Three repositories: hgourvest/node-firebird, asfernandes/node-firebird-drivers,', 17, { c: MUT, max: 580 })
      .t(24, 342, 'and mariuz/electric-firebird. All dates are of 2026, from npm.', 17, { c: MUT, max: 580 })
      .t(24, 372, 'The first three need a Firebird server; the fourth is one.', 17, { c: MUT, max: 580 })],
    [424, s => s.cap('Underneath and beside them').grid(15, 60, 600, [0, 232], ['Package', 'What it is'], [
      ['node-firebird-driver', '3.7.1: the interfaces and tests the two asfernandes drivers share'],
      ['node-firebird-native-api', '3.3.0: the low-level binding to fbclient, built with node-gyp at install'],
      ['firebird-wasm-engine-st, -mt', '1.0.3: the two engine files, single-threaded and threaded'],
      ['@fast-firebird/core', '0.3.0 of 21 December: a new wire driver in TypeScript, by mreis1'],
      ['firebird', '0.1.5 of March 2021: an older C++ binding to fbclient, by xdenser']], { size: 17, pad: 11, marks: [D.nat, D.nat, D.wasm, D.grey, D.grey] }), 1],
  ]);

/* ---------- the roads ---------- */
sheet('roads', 'Three roads to a database',
  'Two drawings. First, a diagram with a Node.js program at the top and three paths down. On the left a wire driver, node-firebird or node-firebird-driver-wire, goes straight over TCP to the Firebird server. In the middle node-firebird-driver-native goes through fbclient, the client library, to the same server. On the right firebird-wasm holds the engine inside the program, with no server; the WebAssembly logo marks it and the official Firebird logo marks the server. Second, a table of what each road needs on the machine.',
  'Every driver in this book takes one of three roads, and most of what differs between them follows from the road. On the first, the driver is all JavaScript. It opens a socket to port 3050 and speaks the Firebird wire protocol itself: the packets, the login exchange, the encryption. Nothing else needs to be installed, which suits containers and build pipelines, and the price is that every new protocol version, login plugin or data type has to be written again in JavaScript by the driver’s authors. node-firebird has always worked this way, and node-firebird-driver-wire now does too. On the second road the driver is a thin layer over fbclient, the client library the Firebird project itself ships. Whatever the library can do, the driver can reach: new protocol versions arrive with a new library, and the library can also load the engine in the same process, which Firebird calls embedded. The price is a native addon, compiled on the machine at install time, and a Firebird client that must be present and match. node-firebird-driver-native works this way. The third road has no network and no server. firebird-wasm is the engine compiled to WebAssembly; a program loads it like any module and the database lives in memory, in the browser’s storage, or in a file. Since November and December the roads also cross: node-firebird can be told to use the client library driver or firebird-wasm underneath, behind its own API.',
  ['nfReadme', 'nfNative', 'nfWasmSrc', 'ndReadme', 'ndNatReadme', 'ndWireReadme', 'ndApiPkg', 'efReadme', 'nfWasmDoc', 'r2210', 'r2230'], [
    [452, s => {
      s.cap('Who talks to whom');
      s.box(165, 56, 300, 50, D.ink, 'Your Node.js program', '', { size: 21, mid: 1 });
      s.arr(215, 108, 120, 130).arr(315, 108, 315, 130).arr(415, 108, 510, 130);
      s.box(15, 134, 196, 104, D.nf, 'A wire driver', 'node-firebird, or node-firebird-driver-wire', { size: 19, ss: 15 });
      s.box(217, 134, 196, 104, D.nat, 'A native driver', 'node-firebird-driver-native, a C++ addon', { size: 19, ss: 15 });
      s.box(419, 134, 196, 104, D.wasm, 'firebird-wasm', 'the engine, inside the program', { size: 19, ss: 15 });
      s.arr(315, 240, 315, 262, D.nat);
      s.box(217, 266, 196, 60, D.fb, 'fbclient', 'Firebird’s client library', { size: 19, ss: 15 });
      s.arr(113, 240, 180, 348, D.nf).arr(315, 328, 315, 348, D.fb);
      s.box(115, 352, 300, 78, D.fb, 'Firebird server', 'TCP, port 3050', { size: 21, ss: 16 }).logo('fb', 336, 358, 66);
      s.logo('wasm', 470, 262, 62).t(517, 356, 'no server,', 16, { ...A, c: MUT }).t(517, 376, 'no network', 16, { ...A, c: MUT });
    }],
    [370, s => s.cap('What each road needs').grid(15, 60, 600, [0, 150, 300, 450], ['', 'Wire', 'Client library', 'WebAssembly'], [
      ['On the machine', 'the package only', 'fbclient, and a C++ compiler at install', 'the package only'],
      ['A server', 'yes', 'yes, or embedded', 'no'],
      ['New protocol', 'written again in JavaScript', 'comes with a new fbclient', 'not used'],
      ['In a browser', 'no', 'no', 'yes']], { size: 16.5, pad: 11, marks: [D.grey, D.grey, D.grey, D.grey] })
      .t(24, 348, 'node-firebird can also drive the other two roads: native: true, wasm: true.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- node-firebird ---------- */
sheet('nf', 'node-firebird: the pure JavaScript driver',
  'Two drawings. First, a table of facts about node-firebird: where it lives, its licence, its latest version, its language, its dependencies, what it is tested with, and its size. Second, a list with green ticks of what it offers, and two amber rings for what it does not state: a minimum Node.js version, and a changelog file.',
  'node-firebird describes itself in one line: “Pure javascript and asynchronous Firebird client for Node.js.” On 24 December 2026 its latest version was 2.28.0, published on 15 December, under the Mozilla Public License 2.0. What the name covers changed more in 2026 than in the twelve years before. At the start of the year it was a CommonJS library in plain JavaScript with callbacks, two runtime dependencies, and support for the protocols of Firebird 2.5 and the first of Firebird 3. At the end it is written in TypeScript and compiled with the TypeScript 7 compiler, ships its own type declarations, loads as CommonJS or as an ES module, has no runtime dependency at all, and gives every callback method a twin that returns a promise. It keeps its own connection pool, with metrics, health checks and a variant that spreads over several hosts. It listens for POST_EVENT events, talks to the Service Manager for backup, restore and statistics, runs the batch interface of Firebird 4 and the scrollable cursors of Firebird 5, and can cancel a running query through an AbortSignal. The source is 26,036 lines under src, and the published package unpacks to about 3.1 megabytes, five times the size of 1.1.9. Its README says the tests run on Node.js 22, 24 and 26 against Firebird 3, 4, 5 and a snapshot of 6. Two things a careful user might look for are not there: package.json has no engines field, so no minimum Node.js version is declared, and there is no changelog file; the history is in the GitHub release notes and in ROADMAP_DONE.md.',
  ['nf', 'npmNf', 'nfReadme', 'nfPkg', 'nfCi', 'nfTypes', 'nfPool', 'nfService', 'nfDone', 'nfRel', 'r240', 'r250', 'r230'], [
    [432, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'hgourvest/node-firebird'], [
      ['Since', '13 May 2012; 1,037 commits'],
      ['Latest', '2.28.0, 15 December 2026; 122 versions on npm'],
      ['Licence', 'Mozilla Public License 2.0'],
      ['Written in', 'TypeScript since 2.4.0; CommonJS and ESM'],
      ['Depends on', 'nothing at run time'],
      ['Tested with', 'Node.js 22, 24, 26; Firebird 3, 4, 5 and 6 snapshot'],
      ['Road', 'wire by default; native and wasm as options'],
      ['Size', '3,128,569 bytes unpacked, 115 files']], { size: 17.5, pad: 10 })],
    [390, s => {
      s.cap('What it has, and what it does not say');
      s.list(24, 84, ['Callbacks, and promises with an Async suffix', 'A pool with metrics; a cluster over several hosts', 'Events, Service Manager, BLOB streams', 'Batches, scrollable cursors, statement timeouts', 'Query cancellation with AbortSignal'], 34, 18.5, 440, D.ok);
      s.dots(24, 262, ['No engines field: no declared minimum Node.js', 'No changelog file; the release notes are the record'], 34, 18.5, 440, D.open);
      s.logo('fb', 504, 118, 96);
      s.t(24, 352, 'Read from README.md and package.json at commit 41818bbe.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nf-year', 'node-firebird in 2026: February to July',
  'Two drawings. First, a dated list of releases from 12 February to 18 July: 1.1.10; 2.0.0 with the Firebird 3 protocol; 2.2.0 with the Firebird 4 protocol; 2.3.0; 2.3.3; 2.4.0, rewritten in TypeScript; 2.5.0 and 2.6.0 with promises and cancellation; 2.7.0 and 2.8.0 with batches and pool metrics; 2.10.0 with the Firebird 6 protocol by default; and 2.11.0 to 2.14.0. Second, a bar chart of versions published in each month: four in February, four in May, two in June, fifteen in July, four in August, nine in September, two in October, two in November and eleven in December.',
  'The last version of node-firebird before 2026 was 1.1.9, of 26 July 2024. The whole of 2025 passed with thirteen commits and no release. Then, on 12 February 2026, 1.1.10 appeared, and by 15 December there had been 53 versions. The first half of that run rebuilt the driver’s foundations. 1.1.10 added wire compression and transaction options. Six days later 2.0.0 turned the old prototype objects into classes and brought what users of Firebird 3 had waited years for: protocols 14 and 15, login with Srp256, and encryption of the connection. Its notes list no breaking change; the major number goes with the rewrite into classes. There is no 2.1: the numbers jump from 2.0.2 to 2.2.0, which on 3 May added protocol 16 of Firebird 4 with time zones and DECFLOAT, and the same day 2.3.0 replaced a big-number library with JavaScript’s own BigInt. July was the densest month. On 13 July five versions came out in seventy-five minutes: 2.4.0, the rewrite in TypeScript, with the stronger Srp384 and Srp512 logins, ChaCha encryption, the protocols of Firebird 5 and the first features of Firebird 6; then promises, then query cancellation. The batch interface followed on the 14th, protocol 20 as the default on the 17th, and four versions on the 18th, the last of which, according to its notes, left the issue tracker empty. Three versions, 2.7.0, 2.9.0 and 2.14.1, have a tag and an npm page but no GitHub release.',
  ['nfRel', 'nfTags', 'npmNf', 'r1110', 'r200', 'r220', 'r230', 'r233', 'r240', 'r250', 'r260', 'r280', 'r2100', 'r2120', 'r2130', 'r2140', 'p368', 'p372', 'p391', 'p420'], [
    [520, s => s.cap('What shipped, by day').tl(20, 56, [
      ['12 Feb', 'The first release since July 2024: wire compression, transaction options', '1.1.10', D.grey],
      ['18 Feb', 'Firebird 3: protocols 14 and 15, Srp256, wire encryption; ES6 classes', '2.0.0', D.nf],
      ['3 May', 'Firebird 4: protocol 16, time zones, DECFLOAT', '2.2.0', D.nf],
      ['3 May', 'BigInt replaces the big-integer dependency', '2.3.0', D.grey],
      ['27 Jun', 'The pool drops stale connections; login plugin fallback', '2.3.3', D.grey],
      ['13 Jul', 'Rewritten in TypeScript; Srp384, Srp512, ChaCha; protocols 18 and 19', '2.4.0', D.nf],
      ['13 Jul', 'Promises; cancelling a query with AbortSignal', '2.6.0', D.nf],
      ['14 Jul', 'The batch API of Firebird 4; pool metrics', '2.8.0', D.nf],
      ['17 Jul', 'Protocol 20 of Firebird 6 by default', '2.10.0', D.fb],
      ['18 Jul', 'Savepoints, code pages, ES modules, pools over several hosts', '2.14.0', D.nf]], { tw: 78, max: 400, c: D.nf, gap: 5.5, size: 17 })],
    [302, s => s.cap('Versions published on npm in each month of 2026: 53 in all').bars(24, 60, [['February', 4, '4'], ['May', 4, '4'], ['June', 2, '2'], ['July', 15, '15'], ['August', 4, '4'], ['September', 9, '9'], ['October', 2, '2'], ['November', 2, '2'], ['December', 11, '11']], { lw: 120, bw: 330, step: 26, size: 17, bh: 14, c: D.nf, max: 15 }), 1],
  ]);

sheet('nf-year2', 'node-firebird in 2026: August to December',
  'Two drawings. First, a dated list of releases from 22 August to 15 December: 2.15.0 with exact numbers; 2.16.0 with inet addresses; 2.18.2 with two login fixes; 2.19.0 with fetchSize; 2.20.0 with ping and a socket timeout; 2.21.0 with the optional native backend; 2.22.0 with ChaCha negotiated from the server’s list; 2.23.0 with the optional WebAssembly backend; 2.24.0 with Firebird 6 named parameters and Unix sockets; 2.26.0 with Temporal values and automated publishing; and 2.28.0. Second, a bar chart of commits per month in 2026: 4 in January, 223 in February, 11 in March, 14 in April, 55 in May, 35 in June, 80 in July, 22 in August, 42 in September, 12 in October, 6 in November and 56 in December.',
  'The second half of the year was about correctness, then reach. In August and September most of the work came from outside the maintainer’s hands: Andrea Smersi, as Gobbo89, wrote nine merged pull requests, among them numericMode in 2.15.0, which lets a program ask for exact results from BIGINT, INT128 and scaled NUMERIC columns instead of JavaScript numbers that lose digits, and a series of repairs to event delivery. 2.16.0 accepted Firebird’s own inet://, inet4:// and inet6:// addresses. 2.18.2 fixed two login bugs that page 7 describes. In October Johannes Bill’s fetchSize option arrived with the cure for a stack overflow. November brought ping(), a socket timeout and health checks for pooled connections in 2.20.0, and a day later 2.21.0, in which node-firebird learned to run over the other project’s driver: with native: true it keeps its own API and hands the work to node-firebird-driver-native and fbclient. December, after a month’s pause, had eleven versions in a week. 2.22.0 chose ChaCha encryption from the server’s list; 2.23.0 added the third road, wasm: true, over firebird-wasm; 2.24.0 added named parameters sent to a Firebird 6 server, Unix domain sockets, and gbak and gstat switches for the Service Manager; 2.26.0 accepted and returned Temporal values, began the retirement of Legacy_Auth, and was the first version published by an automated workflow rather than from the maintainer’s machine. The chart counts commits by the date written on them: February’s 223 are the rewrite into classes and the Firebird 3 work.',
  ['nfRel', 'npmNf', 'r2150', 'r2160', 'r2182', 'r2190', 'r2200', 'r2210', 'r2220', 'r2230', 'r2240', 'r2260', 'r2280', 'p430', 'p443', 'p470', 'p482', 'p487', 'nfCommits'], [
    [500, s => s.cap('What shipped, by day').tl(20, 56, [
      ['22 Aug', 'numericMode: exact BIGINT, INT128 and NUMERIC results', '2.15.0', D.nf],
      ['8 Sep', 'inet://, inet4:// and inet6:// addresses', '2.16.0', D.grey],
      ['23 Sep', 'Two SRP login bugs fixed', '2.18.2', D.red],
      ['20 Oct', 'fetchSize; a stack overflow in fetchAll fixed', '2.19.0', D.grey],
      ['5 Nov', 'ping(), a socket timeout, pool health checks', '2.20.0', D.nf],
      ['6 Nov', 'Optional native backend, over node-firebird-driver-native', '2.21.0', D.nat],
      ['9 Dec', 'ChaCha chosen from the list the server sends', '2.22.0', D.nf],
      ['9 Dec', 'Optional WebAssembly backend, over firebird-wasm', '2.23.0', D.wasm],
      ['10 Dec', 'Firebird 6: named parameters, Unix sockets', '2.24.0', D.fb],
      ['11 Dec', 'Temporal values; Legacy_Auth deprecated; automated publishing', '2.26.0', D.nf],
      ['15 Dec', 'Pool: an onConnect hook and a queue timeout', '2.28.0', D.grey]], { tw: 78, max: 400, c: D.nf, gap: 5.5, size: 17 })],
    [322, s => s.cap('Commits on master in each month of 2026: 560 in all').bars(24, 56, M.nf, { lw: 120, bw: 330, step: 21.5, size: 16.5, bh: 13, c: D.nf, max: 223 }), 1],
  ]);

sheet('nf-wire', 'node-firebird: protocols, logins, encryption',
  'Two drawings. First, a table of wire protocol versions and when node-firebird gained them: 10 to 13 before 2026; 14 and 15 in 2.0.0 of February; 16 and 17 from 2.2.0 of May; 18 and 19 in 2.4.0 of July; 20 by default from 2.10.0 of July. Second, four plaques: login plugins Srp512, Srp384, Srp256, Srp and Legacy_Auth; wire encryption ChaCha64, ChaCha and Arc4; wire compression with zlib, off by default; and Legacy_Auth, deprecated since 2.26.0.',
  'A wire driver is only as current as the protocol versions it has learned, so this is the page where node-firebird’s year shows most plainly. In January it offered a server protocols 10 to 13. On 24 December the list in src/wire/const.ts has eleven entries, 10 to 20, and the driver sends the whole list when it connects; a comment in the code says servers ignore the versions they do not know, verified back to Firebird 2.5. The project’s own table assigns 10 to 13 to Firebird 2.5, 14 and 15 to 3.0, 16 and 17 to 4.0, 18 and 19 to 5.0 and 20 to 6.0. What each number adds is told in Firebird’s protocol.h: 15 a callback for a database encryption key, 16 statement timeouts, 17 the batch calls, 18 scrollable fetch, 19 BLOBs sent inline with a row, 20 flags passed when a statement is prepared. Login followed the same climb. The driver now offers Srp512, Srp384, Srp256, Srp and Legacy_Auth, in that order, and a program can narrow the list with the authPlugins option. Legacy_Auth, the old scheme that Firebird 2.5 used, is still in the default list; since 2.26.0 a login that falls back to it prints a deprecation warning once, and the option’s description says it is planned to become opt-in in 3.0. Encryption of the connection is on by default when the server offers it, and the order is ChaCha64, ChaCha, Arc4; until 2.22.0 of 9 December the driver always began with Arc4. Compression with zlib is there and off by default. One caution from reading: a section of the README written in February still says Arc4 and “Srp256 preferred”; the code has moved on.',
  ['nfConst', 'nfConn', 'nfTypes', 'nfSocket', 'nfDone', 'nfReadme', 'nfSrp', 'fbProto', 'r200', 'r220', 'r240', 'r2100', 'r2220', 'r2260', 'p482', 'i453'], [
    [432, s => s.cap('Protocol versions, and when the driver learned them').grid(15, 60, 600, [0, 96, 190, 404], ['Protocol', 'Firebird', 'Adds (protocol.h)', 'In node-firebird'], [
      ['10 to 13', '2.5', 'the older protocols', 'before 2026'],
      ['14, 15', '3.0', 'encryption key callback', '2.0.0, 18 February'],
      ['16, 17', '4.0', 'statement timeouts, batches', 'from 2.2.0, 3 May'],
      ['18, 19', '5.0', 'scrollable fetch, inline BLOBs', '2.4.0, 13 July'],
      ['20', '6.0', 'flags for prepare', 'default from 2.10.0, 17 July']], { size: 17, pad: 12, marks: [D.grey, D.nf, D.nf, D.nf, D.fb] })
      .t(24, 348, 'The Firebird column is the project’s own table, in ROADMAP_DONE.md.', 17, { c: MUT, max: 580 })
      .t(24, 374, 'All eleven versions are offered at connect; maxNegotiatedProtocols cuts the list.', 17, { c: MUT, max: 580 })
      .t(24, 400, 'Firebird 2.5 is not in the test matrix.', 17, { c: MUT, max: 580 })],
    [390, s => {
      s.cap('Login and the wire');
      s.box(20, 60, 290, 104, D.nf, 'Login plugins', 'Srp512, Srp384, Srp256, Srp, Legacy_Auth, in that order; authPlugins narrows the list', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 104, D.nf, 'Wire encryption', 'ChaCha64, ChaCha, Arc4; on by default when the server offers it', { size: 20, ss: 15.5 });
      s.box(20, 176, 290, 104, D.grey, 'Wire compression', 'zlib, for Firebird 3 and newer; off unless wireCompression is set', { size: 20, ss: 15.5 });
      s.box(320, 176, 290, 104, D.open, 'Legacy_Auth', 'deprecated since 2.26.0: a warning once; to be opt-in in 3.0', { size: 20, ss: 15.5 });
      s.t(24, 318, 'Under Bun, which has no chacha20 cipher, 2.27.1 falls back to Arc4.', 17, { c: MUT, max: 580 });
      s.t(24, 344, 'Win_Sspi, the Windows login plugin, is not implemented.', 17, { c: MUT, max: 580 });
      s.t(24, 370, 'Read from src/wire/const.ts and src/types.ts.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nf-fixes', 'Seven bugs of the year, and an empty tracker',
  'Two drawings. First, a dated list of seven bugs fixed in node-firebird in 2026: a sandbox error in May, an upgrade failure in June, sporadic SRP login failures in July, an option that put a database into replica mode in July, a second SRP bug in September, a crash with about 1,800 parameters in November, and encryption that always began with Arc4 in December. Second, a table of the issue tracker: 22 issues opened and 111 closed in 2026, none open; 115 pull requests opened, 109 merged, none open.',
  'Fifty-three versions in a year is fast, and speed leaves marks. The release notes of node-firebird name their own bugs plainly, and a reader deciding whether to trust the driver should see them. The most serious is in the notes of 2.10.0. Versions 2.7.0 to 2.9.0, three days in July, sent several new options with wrong tags in the connection block, and one of them, parallelWorkers, “silently switched the attached database into replica mode”; the notes tell anyone who used that option to check MON$REPLICA_MODE on their databases. Two bugs were in the SRP login itself. 2.8.1 fixed mismatches in how the proof was serialised that made about 1.2 to 1.7 percent of logins fail, by the project’s own count; 2.18.2 fixed a crash on every login when a server tried Legacy_Auth before SRP, and a wrong offset that the notes say failed about one login in sixteen. Others were regressions of the rewrite: the first 2.3 versions broke in sandboxed runtimes and for one user who upgraded from 1.1.9, both fixed within weeks. A statement with more than about 1,800 parameters threw an error that killed the process until 2.20.0. And until 2.22.0 the driver always started encryption with Arc4, so a server that allowed only ChaCha refused it. Against that list stands the second panel. On 24 December the tracker held no open issue and no open pull request: 111 issues were closed during the year, 73 of them in July, many of them years old; the notes of 2.13.0 call it “the release that emptied the issue tracker”. The publisher of this site did that closing, and a closed issue is a judgement, not a proof.',
  ['r2100', 'r281', 'r2182', 'r2200', 'r2220', 'r2271', 'r233', 'r2130', 'i403', 'i411', 'i421', 'i438', 'i446', 'i453', 'i492', 'i28', 'nfClosed', 'nfMerged'], [
    [500, s => s.cap('Named in the project’s own release notes').tl(20, 56, [
      ['7 May', 'A TypeError in sandboxed runtimes, from changed prototypes', '2.3.1', D.grey],
      ['27 Jun', 'An upgrade from 1.1.9 failed: deferred socket writes were lost', '2.3.3', D.grey],
      ['14 Jul', 'SRP: about 1.2 to 1.7 percent of logins failed', '2.8.1', D.red],
      ['17 Jul', 'parallelWorkers put the database into replica mode, in 2.7.0 to 2.9.0', '2.10.0', D.red],
      ['23 Sep', 'SRP: a crash when the server tries Legacy_Auth first', '2.18.2', D.red],
      ['5 Nov', 'About 1,800 parameters ended the process with “Truncated”', '2.20.0', D.grey],
      ['9 Dec', 'Encryption always began with Arc4; ChaCha-only servers refused', '2.22.0', D.open]], { tw: 78, max: 400, c: D.nf, gap: 12, size: 17.5 })
      .t(24, 478, 'The right column is the version that fixed it. The rates are the project’s own figures.', 16.5, { c: MUT, max: 580 })],
    [322, s => s.cap('The tracker in 2026').grid(15, 60, 600, [0, 170, 270, 450], ['', 'Opened', 'Closed', 'Open today'], [
      ['Issues', '22', '111', '0'],
      ['Pull requests', '115', '109 merged, 11 not', '0']], { size: 18, pad: 13, marks: [D.nf, D.nf] })
      .t(24, 200, 'Issues closed by month: 22 in June, 73 in July, 16 in the rest of the year.', 17, { c: MUT, max: 580 })
      .t(24, 226, '284 issues and 213 pull requests in the life of the repository.', 17, { c: MUT, max: 580 })
      .t(24, 252, 'The oldest closed in 2026: #28 of August 2013, “Listen for Firebird events”.', 17, { c: MUT, max: 580 })
      .t(24, 290, 'Every 2026 merge was made by the publisher of this site.', 17, { c: '#7a2a20', max: 580 }), 1],
  ]);

sheet('nf-people', 'Who keeps node-firebird',
  'Two tables. The first lists who wrote the 560 commits of 2026: mariuz 330, the Copilot coding agent 181, Gobbo89 21, Dependabot 12, Valentin Reydy 5, Rafael Fuchs 3, Johannes Bill 3, and five more accounts one each. The second lists facts about the keeping of the project: its creator, its maintainer, who merges, who publishes to npm, and how AI assistance appears in the history.',
  'The repository belongs to Henri Gourvest, who created the driver; his last commit in it is dated 24 January 2014. The README names who came after: created by Henri Gourvest, maintained by Popa Marius Adrian, with major early contributions from Peter Širka, who wrote the pool. Popa Marius Adrian is the publisher of this site, so this page is partly a self-portrait and should be read as one. In 2026 he wrote 330 of the 560 commits, merged all 109 pull requests that were merged, and published 49 of the 53 versions from his own npm account; the last four, from 2.26.0, were published by a GitHub Actions workflow through npm’s trusted publishing, with a provenance record and no stored token. The npm package lists three maintainers: hgourvest, petersirka and mariuz. One person merging everything is the fact a user should weigh; the history shows no second reviewer. The second fact is how the code was written, and the repository does not hide it. 181 commits of the year are by GitHub’s Copilot coding agent, the author of 32 merged pull requests, beginning with the February work on Firebird 3. From summer on, 128 commits carry a trailer naming a Claude model as co-author. Together that is more than half the year’s commits. The repository has an instruction file for the Copilot agent. Whether that makes the driver better or worse is not something a count can say; the tests run against four Firebird versions on every change, and the bugs of page 7 passed them. People outside wrote the rest: Andrea Smersi’s 21 commits, and fixes from Rafael Fuchs, Johannes Bill, Martin Köditz, cevheri, who also filed six detailed reports in December, and others.',
  ['nfContrib', 'nfCommits', 'nfReadme', 'nfMerged', 'npmNf', 'nfRelWf', 'nfCopilot', 'p372', 'p487', 'p449', 'p430', 'nfCi'], [
    [452, s => s.cap('Commit authors in 2026').grid(15, 60, 600, [0, 240, 330], ['Author', 'Commits', 'What'], [
      ['mariuz', '330', 'the maintainer, publisher of this site'],
      ['Copilot coding agent', '181', 'Firebird 3 protocol, tests, events'],
      ['Gobbo89 (Andrea Smersi)', '21', 'exact numbers, pool, events'],
      ['Dependabot', '12', 'dependency updates'],
      ['Valentin Reydy', '5', 'protocol 16'],
      ['Rafael Fuchs, Johannes Bill', '3 each', 'streaming; fetchSize'],
      ['five more accounts', '1 each', 'single fixes']], { size: 17, pad: 10.5, marks: [D.nf, D.grey, D.nf, D.grey, D.nf, D.nf, D.nf] })
      .t(24, 432, '560 commits, 76 of them merges; 13 in the whole of 2025.', 17, { c: MUT, max: 580 })],
    [370, s => s.cap('How it is kept').grid(15, 60, 600, [0, 170], ['', 'What the sources show'], [
      ['Created by', 'Henri Gourvest, 2012; his last commit, January 2014'],
      ['Maintained by', 'Popa Marius Adrian, says the README'],
      ['Merges in 2026', '109 pull requests, all merged by mariuz'],
      ['npm', '49 versions by mariuz, 4 by GitHub Actions with provenance'],
      ['AI in the history', '181 Copilot agent commits; 128 with a Claude co-author trailer']], { size: 17, pad: 10.5, marks: [D.grey, D.nf, D.nf, D.nf, D.open] }), 1],
  ]);
};
