// Firebird and Node.js in 2026, pages 9 to 18: node-firebird-drivers, the two roads compared, the two projects compared, code, types and one benchmark.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { R, shadow } = K;
module.exports = ({ sheet, D, M }) => {
const code = (s, x, y, lines, step = 22, size = 14.5, max = 276) => lines.forEach((l, i) => l && s.t(x, y + i * step, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), size, { c: CODE, max }));

/* ---------- node-firebird-drivers ---------- */
sheet('nfd', 'node-firebird-drivers: four packages',
  'Two drawings. First, a diagram of the four packages: a program calls either node-firebird-driver-native or node-firebird-driver-wire; both are built on node-firebird-driver, the shared interfaces; the native one calls node-firebird-native-api, which calls fbclient; the wire one goes to the server directly. The official Firebird logo marks the server. Second, a table of facts about the repository: its start, licence, tooling, releases, and maintainer.',
  'node-firebird-drivers is one repository with four packages, and its shape explains the news of the year. Adriano dos Santos Fernandes started it on 10 June 2018 with a clear split. node-firebird-driver holds the interfaces a program sees, Client, Attachment, Transaction, Statement, ResultSet, Blob, Events, together with code that any implementation can share: building parameter blocks, encoding and decoding values, a table of time zones, and a test suite written against the interfaces alone. node-firebird-driver-native implements those interfaces over fbclient. It does not call the library directly; a third package, node-firebird-native-api, is a C++ addon that maps Firebird’s object-oriented API into JavaScript, generated from Firebird’s own interface description, and the README says of it that it is “not recommended to be used directly”. For eight years that was the whole family, and the README of the interface package still carries a sentence from then: “There is also plan to create a socket-based (pure Node.js) driver”. In 2026 the plan was carried out. node-firebird-driver-wire implements the same interfaces with no addon and no library, and because the interfaces and the tests were separate from the start, it arrived with the same API and runs the same shared tests. The repository uses lerna with independent version numbers and yarn workspaces. It has no GitHub releases at all: its 88 tags are the record, with a CHANGELOG.md of one line per feature. The licence is MIT. One account, asfernandes, publishes all four packages on npm.',
  ['nd', 'ndReadme', 'ndLog', 'ndTags', 'ndIndex', 'ndTests', 'ndNatReadme', 'ndApiReadme', 'ndWireReadme', 'npmNd', 'npmNat', 'npmApi', 'npmWire'], [
    [432, s => {
      s.cap('How the four fit together');
      s.box(165, 56, 300, 46, D.ink, 'Your Node.js program', '', { size: 20, mid: 1 });
      s.arr(250, 104, 180, 124).arr(380, 104, 450, 124);
      s.box(20, 128, 290, 62, D.nat, 'node-firebird-driver-native', 'createNativeClient(library)', { size: 18, ss: 15 });
      s.box(320, 128, 290, 62, D.wire, 'node-firebird-driver-wire', 'createWireClient()', { size: 18, ss: 15 });
      s.box(110, 204, 410, 50, D.grey, 'node-firebird-driver', 'the interfaces, shared code and shared tests', { size: 18, ss: 15, mid: 1 });
      s.arr(120, 256, 120, 276, D.nat);
      s.box(20, 280, 290, 58, D.nat, 'node-firebird-native-api', 'a C++ addon over Firebird’s OO API', { size: 18, ss: 15 });
      s.arr(120, 340, 120, 356, D.nat);
      s.box(20, 360, 200, 54, D.fb, 'fbclient', 'the client library', { size: 18, ss: 15 });
      s.arr(222, 388, 316, 388, D.fb).arr(565, 192, 565, 350, D.wire);
      s.box(320, 354, 290, 62, D.fb, 'Firebird server', 'TCP, port 3050', { size: 19, ss: 15 }).logo('fb', 548, 358, 54);
    }],
    [390, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'asfernandes/node-firebird-drivers'], [
      ['Since', '10 June 2018; 455 commits'],
      ['By', 'Adriano dos Santos Fernandes, a Firebird core developer'],
      ['Licence', 'MIT'],
      ['Tooling', 'lerna, independent versions; yarn workspaces'],
      ['Releases', '88 tags; no GitHub releases; CHANGELOG.md'],
      ['Latest', '3.7.1 of 9 August; wire 0.0.1-beta.4 of 29 August'],
      ['Tested with', 'Node.js 22 to 26; Firebird 4.0.6 and 5.0.3']], { size: 17.5, pad: 10, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.nat, D.nat] }), 1],
  ]);

sheet('nfd-year', 'node-firebird-drivers in 2026',
  'Two drawings. First, a dated list of the seven publishing days of the year: 3.3.0 on 1 January, 3.4.0 on 30 January, 3.5.0 on 21 February, 3.6.0 with the first beta of the wire driver on 4 May, 3.7.0 on 8 August, 3.7.1 on 9 August, and the wire driver’s fourth beta on 29 August. Second, a list of three changes that are on the master branch but not yet on npm: protocol 20 and statement timeouts in the wire driver, bindings for the Firebird 4 and 5 interfaces, and the FbError class.',
  'This project moves in a different rhythm from the other one: seven publishing days in the year, each small and named. The first belongs to both years: 3.3.0, with an option to set a database read-only or read-write at connect, was tagged in the evening of 31 December 2025 in Brazil, and npm’s clock, which is UTC, wrote 1 January 2026. 3.4.0 at the end of January added a type property on statements and carried a two-line change titled “Make tests compatible with Firebird 6”. 3.5.0 in February added charSetForNONE, the author’s own answer to a contributor’s pull request about character sets, and the same day the test machines were rebuilt: Firebird 4.0.6 on Linux and Windows, macOS back with 5.0.3, new Node.js versions. Then came the event of the year. An issue titled “Create pure Node.js driver that do not depend on native fbclient” was opened on 18 April; a pull request of 43 commits, all dated 29 April, was merged on 1 May; and on 4 May version 3.6.0 came out together with node-firebird-driver-wire 0.0.1-beta.1. In June the tests moved from jest to vitest. August brought 3.7.0, with a searchPath option for the schemas of Firebird 6 that the publisher of this site contributed, then 3.7.1 a day later with time zones given as offsets and a fix by Martin Köditz for OCTETS strings, and on the 29th a fourth beta of the wire driver that answered a user’s report of slow fetching the same day. Nothing has been published since, but the master branch has moved three times, and the newest commit is of the day this book was read.',
  ['ndLog', 'ndTags', 'npmNat', 'npmWire', 'd166', 'dp168', 'dp165', 'dp169', 'dp173', 'dp171', 'dp174', 'd177', 'dc4d84', 'dc80a9', 'dc0ddf', 'dp178', 'dp183', 'd1'], [
    [452, s => s.cap('Published on npm, by day').tl(20, 56, [
      ['1 Jan', 'setDatabaseReadWriteMode; tagged on 31 December, local time', '3.3.0', D.grey],
      ['30 Jan', 'A type property on Statement; tests ready for Firebird 6', '3.4.0', D.nat],
      ['21 Feb', 'charSetForNONE; the test machines rebuilt', '3.5.0', D.nat],
      ['4 May', 'The wire driver’s first beta, with 3.6.0 of the others', 'beta.1', D.wire],
      ['8 Aug', 'searchPath for Firebird 6 schemas; vitest; wire: events fixed', '3.7.0', D.nat],
      ['9 Aug', 'Offset time zones; an OCTETS fix', '3.7.1', D.nat],
      ['29 Aug', 'Wire: fetching large result sets made faster', 'beta.4', D.wire]], { tw: 78, max: 400, c: D.nat, gap: 11, size: 17.5 })
      .t(24, 428, 'Dates are npm’s, in UTC. The wire driver has four versions, all betas.', 17, { c: MUT, max: 580 })],
    [370, s => s.cap('On master, not yet on npm').tl(20, 60, [
      ['29 Aug', 'Wire: protocol 20 offered, a statement timeout, groundwork for compression', '0ddf615', D.wire],
      ['17 Oct', 'native-api: bindings regenerated from Firebird 5.0.3, IBatch included', '#178', D.nat],
      ['24 Dec', 'An FbError class with error codes; closes issue #1, of June 2018', '#183', D.nat]], { tw: 78, max: 400, c: D.nat, gap: 14, size: 17.5 })
      .t(24, 300, 'The READMEs on master already describe FbError; npm’s 3.7.1 does not have it.', 17, { c: MUT, max: 580 })
      .t(24, 326, '#178 was written by the publisher of this site, with AI help its commit names.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('nfd-wire', 'The new wire driver',
  'Two drawings. First, a table of facts about node-firebird-driver-wire: its first version on 4 May, its latest on 29 August, protocols 13 to 19, the login plugins Srp256, Srp and Legacy_Auth, the encryption plugins Arc4, ChaCha and ChaCha64, its dependencies and its size. Second, a list with four green ticks for what it has and five amber rings for what it lacks or does not state.',
  'node-firebird-driver-wire is the pure-protocol backend the brief for this book asked about, so here is what its source says, file by file. It is written in TypeScript: 6,566 lines under src/lib, of which 1,783 are a table of error messages and 1,855 are the protocol itself. A program gets a client with createWireClient() and from there uses the same calls as with the native driver. In the published beta.4 the client offers the server protocols 13 to 19; the constants file on master adds 20, in a commit of 29 August that has not been released. Nothing older than 13 is offered, which puts Firebird 2.5 out of reach, though the repository nowhere says which Firebird versions it means to support. For login it has Srp256, Srp and Legacy_Auth, tried in that order. For the wire it implements Arc4, ChaCha and ChaCha64 in TypeScript and switches encryption on by itself when the login produced a session key and the server offers a plugin it knows; no option to require encryption or to refuse it was found. It has events over the auxiliary connection, BLOBs as segments or streams including the inline BLOBs of protocol 19, cancellation and ping, and it accepts Firebird’s URL-like addresses. Compression is not there: the code that inflates and deflates is on master only, and as read the client never asks the server for it. Embedded use is by definition not there, and the README sends such users to the native driver. Every commit in the package is by Adriano dos Santos Fernandes; the issue and the pull request that introduced it have empty descriptions, and nothing in them says how the code was written. The version number says beta; the README itself gives no warning and no list of limits.',
  ['ndWireReadme', 'ndWireConst', 'ndWireCrypt', 'ndWireProto', 'ndWirePkg', 'npmWire', 'dlWire', 'd166', 'dp168', 'dc0ddf', 'ndTests', 'd177'], [
    [452, s => s.cap('In short (version 0.0.1-beta.4)').grid(15, 60, 600, [0, 150], ['', 'node-firebird-driver-wire'], [
      ['First version', '0.0.1-beta.1, 4 May 2026'],
      ['Latest', '0.0.1-beta.4, 29 August 2026; four versions in all'],
      ['Protocols', '13 to 19; 20 on master only'],
      ['Login', 'Srp256, Srp, Legacy_Auth'],
      ['Encryption', 'Arc4, ChaCha, ChaCha64; switched on automatically'],
      ['Depends on', 'node-firebird-driver, unix-crypt-td-js'],
      ['Size', '6,566 lines of TypeScript; 855,020 bytes unpacked'],
      ['Downloads', '49 in the week to 23 December']], { size: 17.5, pad: 10.5, marks: [D.wire, D.wire, D.wire, D.wire, D.wire, D.grey, D.grey, D.grey] })],
    [370, s => {
      s.cap('What it has, and what it lacks or does not say');
      s.list(24, 84, ['The same API as the native driver', 'The same shared tests, runCommonTests', 'Events, BLOB streams, inline BLOBs, cancellation', 'inet:// and host/port:path addresses'], 32, 18, 560, D.ok);
      s.dots(24, 220, ['No wire compression in beta.4', 'No embedded use: that needs the native driver', 'No option to require or refuse encryption', 'No stated list of supported Firebird versions', 'No Deno, Bun or browser claim; it imports node:net'], 30, 18, 560, D.open);
    }, 1],
  ]);

sheet('nfd-native', 'The native driver: through fbclient',
  'Two drawings. First, a table of facts about node-firebird-driver-native: how it calls fbclient, how it is built at install, what the README and the package say about Node.js versions, where it is tested, and what types it returns. Second, two lists: three things only the low-level package offers, services, scrollable cursors and batches; and three things neither driver has, a pool, named parameters and exact BIGINT.',
  'The native driver is the settled half of the family: version 3 since December 2022, about 2,100 downloads a week, and a design that leaves the hard parts to Firebird’s own code. A program calls createNativeClient with the path of a client library; a helper returns the usual name for the platform, fbclient.dll, libfbclient.so, or the framework path on macOS. Because the library is Firebird’s, whatever the installed client can speak, the driver can reach, and the library can load the engine in-process for embedded use. The costs are at install time. node-firebird-native-api has no prebuilt binaries: npm runs node-gyp rebuild, so a C++ toolchain must be on the machine, and a request for precompiled binaries has been open since December 2018, with a pull request beside it. Three statements about Node.js versions disagree: the README says “Node.js 18+”, the engines field of the addon says 10.6.0 or newer, and the tests run on 22, 24, 25 and 26. The test machines are four operating system images, with Firebird 4.0.6 on Linux and Windows and 5.0.3 on macOS; no Firebird 3 and no Firebird 6 server is in that matrix, and the root README says the tests need Firebird 4 or newer. The high-level API is deliberately small. Services, scrollable cursors and, on master, batches exist only as raw objects in the low-level package. And both drivers share one decoder with a known limit: SMALLINT, INTEGER and BIGINT all become JavaScript numbers, so a BIGINT past 2 to the power 53 loses digits; INT128 and DECFLOAT arrive as strings.',
  ['ndNatReadme', 'ndApiReadme', 'ndApiPkg', 'ndNatUtil', 'ndCi', 'ndReadme', 'ndIndex', 'npmNat', 'npmApi', 'dlNat', 'd10', 'dp12', 'dp126', 'dp179', 'dp178'], [
    [452, s => s.cap('In short (version 3.7.1)').grid(15, 60, 600, [0, 150], ['', 'node-firebird-driver-native'], [
      ['Calls', 'fbclient, through node-firebird-native-api (N-API)'],
      ['At install', 'node-gyp rebuild: a C++ compiler is needed'],
      ['Node.js', 'README: 18+; engines: 10.6.0 or newer; tests: 22 to 26'],
      ['Client', 'README: a Firebird 3 or newer client'],
      ['Tested on', 'Ubuntu, two Windows images, macOS; Firebird 4.0.6, 5.0.3'],
      ['Embedded', 'yes, through the library'],
      ['Big numbers', 'INT128 and DECFLOAT as strings; BIGINT as a number'],
      ['Downloads', '2,106 in the week to 23 December']], { size: 17, pad: 10, marks: [D.nat, D.nat, D.open, D.nat, D.nat, D.nat, D.open, D.grey] })],
    [370, s => {
      s.cap('What the high-level API leaves out');
      s.t(24, 78, 'Only in node-firebird-native-api, as raw objects:', 17.5, { c: MUT, max: 560 });
      s.dots(24, 108, ['The Service Manager: backup, restore, users', 'Scrollable cursors', 'Batches (IBatch), on master only'], 30, 18, 560, D.nat);
      s.t(24, 214, 'In neither driver:', 17.5, { c: MUT, max: 560 });
      s.dots(24, 244, ['A connection pool', 'Named parameters: a pull request open since March 2022', 'Exact BIGINT: a pull request open since 10 December'], 30, 18, 560, D.open);
      s.t(24, 348, 'Read from index.ts and the READMEs at commit 6e27cb48.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nfd-open', 'node-firebird-drivers: people and the open list',
  'Two drawings. First, a table of nine open items in the repository, newest first: four from 10 December, one from August, and older ones back to a request of 2018 for precompiled binaries. Second, a bar chart of commits per month in 2026: 5 in January, 17 in February, none in March, 43 in April, 4 in May, 7 in June, 1 in July, 10 in August, none in September, 1 in October, none in November and 1 in December.',
  'One person writes, merges and publishes node-firebird-drivers. Of the 89 commits of 2026, 86 are by Adriano dos Santos Fernandes, two by Popa Marius Adrian and one by Martin Köditz; all eight pull requests merged in the year were merged by the author, and his is the only npm account on the four packages. The year was the busiest since 2019, which had 98 commits; 2025 had 15. The chart shows how the work arrives: in bursts, with 43 commits on the single date of 29 April for the wire driver, and four months with one commit or none. The open list is short and old. On 24 December there were 12 open issues and 10 open pull requests; five of the pull requests are automatic dependency updates from 2024. Six issues were opened in the year and five closed, one of them issue number 1. The oldest open wish is for precompiled binaries, from 2018. Two reports describe crashes in the native addon, one from 2020 on closing a result set and one from this December about worker threads. An issue of January 2024 says all dates come back a day early in time zones east of UTC, and has one comment. A disclosure is due about the top of the table: the four newest items, two issues and two pull requests of 10 December, were filed by the publisher of this site while working on node-firebird’s native backend. One of the two issues describes code from a pull request that was replaced; it is still open. The CI run of the newest commit showed a failure mark on the day of reading, with thirteen jobs passed and three macOS jobs cancelled; the logs were not read.',
  ['ndIssues', 'ndPulls', 'ndCommits', 'ndContrib', 'd181', 'd180', 'dp182', 'dp179', 'dp175', 'd140', 'dp126', 'd17', 'd10', 'dp12', 'd1', 'npmNat'], [
    [500, s => s.cap('Open on 24 December 2026').grid(15, 56, 600, [0, 78, 474], ['Number', 'What', 'Opened'], [
      ['#182', 'pull request: move node-gyp to devDependencies', '10 Dec'],
      ['#181', 'FbError instanceof can fail across duplicate copies', '10 Dec'],
      ['#180', 'the addon crashes node after a worker thread exits', '10 Dec'],
      ['#179', 'pull request: int64AsBigInt, to read BIGINT exactly', '10 Dec'],
      ['#175', 'pull request: a file name with ä on Windows', '12 Aug'],
      ['#140', 'all dates a day behind in UTC+ time zones', 'Jan 2024'],
      ['#126', 'pull request: named parameters in SQL', 'Mar 2022'],
      ['#17', 'error message encoding lost; 11 comments', 'Feb 2019'],
      ['#10', 'supply precompiled binaries', 'Dec 2018']], { size: 17, pad: 10.5, marks: [D.open, D.open, D.red, D.open, D.open, D.red, D.grey, D.grey, D.grey] })
      .t(24, 478, '12 issues and 10 pull requests open; #179 to #182 are by the publisher of this site.', 16.5, { c: MUT, max: 580 })],
    [322, s => s.cap('Commits on master in each month of 2026: 89 in all').bars(24, 56, M.nfd, { lw: 120, bw: 330, step: 21.5, size: 16.5, bh: 13, c: D.nat, max: 43 }), 1],
  ]);

/* ---------- comparisons ---------- */
sheet('approaches', 'Client library or pure protocol?',
  'Two drawings. First, two columns. On the left, in blue, the client library road with four points: Firebird’s own code does the protocol; embedded use; a compiler and a client library are needed; one call per row crosses into native code. On the right, in teal, the pure protocol road with four points: nothing to install; runs wherever Node.js runs; every protocol feature must be rewritten; bugs in login and encryption are the driver’s own. Second, a table comparing the native and the wire driver inside node-firebird-drivers.',
  'The brief for this book asked for the two approaches to be compared, and the year supplied the material, because each project now contains both. The case for the client library is that the hard code is written once, by the people who write the server. Login plugins, encryption, compression, each new protocol version: they arrive with fbclient, tested against the server they ship with. The driver above stays small, and it can also open a database with no server, in-process. The cost is everything around the code. A native addon has to be compiled for each platform and Node.js version, or prebuilt by someone; the client library has to be present and of a suitable version; and a container image or a serverless function grows by both. The case for the pure protocol is the reverse. There is one package, in one language, and it runs where the runtime runs. The cost is that the protocol is reimplemented, and reimplementations have their own bugs: the SRP failures on page 7 could not have happened in fbclient, and neither could encryption that always began with the oldest cipher. A wire driver also waits for its authors with every server release, though node-firebird’s year shows the wait can be short. Neither road is the faster one by nature; page 18 shows one set of figures and why they settle little. What the year does show is convergence. node-firebird-drivers wrote a wire driver behind its API, and node-firebird put the client library and the WebAssembly engine behind its own. A program can now choose a project for its API and a road for its deployment, separately.',
  ['ndReadme', 'ndNatReadme', 'ndWireReadme', 'ndTests', 'ndApiPkg', 'ndWireConst', 'nfReadme', 'nfNative', 'r2210', 'r281', 'r2220', 'npmNat', 'npmWire'], [
    [412, s => {
      s.cap('The two roads, as this book reads the year');
      s.a(shadow(160, 398, 140, 5) + R(20, 60, 290, 336, '#fffdf4', 4) + R(20, 60, 290, 30, D.nat, 4) + shadow(465, 398, 140, 5) + R(320, 60, 290, 336, '#fffdf4', 4) + R(320, 60, 290, 30, D.wire, 4));
      s.t(165, 81, 'Through the client library', 17, { ...A, c: '#fff' }).t(465, 81, 'Pure protocol', 17, { ...A, c: '#fff' });
      [['Firebird’s own code speaks the protocol, logs in and encrypts', 1], ['Can open a database in-process, with no server', 1], ['Needs a compiler at install, and fbclient on the machine', 0], ['Each call crosses from JavaScript into native code', 0]].forEach(([t, ok], i) => { s.a(K.el(40, 122 + i * 72, 7, 7, ok ? D.ok : D.open)); s.para(58, 116 + i * 72, t, 240, 16.5); });
      [['One package to install; nothing else on the machine', 1], ['Runs wherever the runtime has sockets', 1], ['Every protocol version and plugin is written again', 0], ['Its bugs in login and encryption are its own', 0]].forEach(([t, ok], i) => { s.a(K.el(340, 122 + i * 72, 7, 7, ok ? D.ok : D.open)); s.para(358, 116 + i * 72, t, 240, 16.5); });
    }],
    [410, s => s.cap('Inside node-firebird-drivers: native and wire').grid(15, 60, 600, [0, 180, 400], ['', 'driver-native', 'driver-wire'], [
      ['API and tests', 'the shared interfaces', 'the same'],
      ['Install', 'compiles an addon', 'JavaScript only'],
      ['Embedded', 'yes', 'no'],
      ['Protocol 20', 'with a Firebird 6 client', 'on master only'],
      ['Compression', 'whatever fbclient does', 'not in beta.4'],
      ['State', '3.7.1; since 2018', '0.0.1-beta.4; since May'],
      ['Downloads/week', '2,106', '49']], { size: 17, pad: 9.5, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey] }), 1],
  ]);

sheet('compare', 'The two projects, side by side',
  'One table comparing node-firebird and node-firebird-drivers in fourteen rows: road, latest version, versions in 2026, commits in 2026, style of API, protocols, login plugins, large numbers, services and batches, licence, who maintains, Firebird versions tested, open issues, and downloads in a week.',
  'This page sets the two projects next to each other, and since the publisher of this site maintains the one in the left column, every cell is a count or a statement from a source, with no adjectives. Some rows favour one side and some the other. node-firebird has the users: 92,606 downloads in the week to 23 December against 2,106 for the native driver, a ratio of 44 to 1 that has more to do with twelve years of being the default answer than with the events of 2026. It moved far faster, 560 commits to 89, and it covers more of what a Firebird server can do from its high-level API: the Service Manager, batches, scrollable cursors, a pool, protocol 20. node-firebird-drivers has what speed does not give. Its author is one of the developers of the Firebird engine. Its native driver does not implement the protocol at all, so a whole class of bug cannot occur in it. Its API is smaller. Its history is one person’s considered commits; node-firebird’s is half written with AI tools and merged by one person, with the regressions page 7 lists. On types the two made opposite choices: node-firebird returns JavaScript numbers by default and offers exact modes, while the other returns strings for the types JavaScript cannot hold and still loses digits on a large BIGINT. Each has one maintainer, which is the same risk in both columns. The projects are not rivals in their own words: neither repository says anything about the other, and since November node-firebird uses the other’s native driver as an optional backend. A fair summary is that they answer different questions.',
  ['nf', 'nd', 'npmNf', 'npmNat', 'npmWire', 'dlNf', 'dlNat', 'nfReadme', 'ndReadme', 'nfConst', 'ndWireConst', 'nfCi', 'ndCi', 'nfTypes', 'ndNatUtil', 'ndIndex', 'r2210'], [
    [834, s => s.cap('Read on 24 December 2026').grid(15, 56, 600, [0, 150, 372], ['', 'node-firebird', 'node-firebird-drivers'], [
      ['Road', 'wire; native and wasm as options', 'client library; wire in beta'],
      ['Latest', '2.28.0, 15 December', '3.7.1, 9 August; wire beta.4'],
      ['Versions in 2026', '53', '6 of the native driver, 4 of the wire'],
      ['Commits in 2026', '560', '89'],
      ['API', 'callbacks and promises; a pool', 'promises; no pool'],
      ['Protocols', '10 to 20', 'wire: 13 to 19; native: as fbclient'],
      ['Login', 'Srp512 to Srp, Legacy_Auth', 'wire: Srp256, Srp, Legacy_Auth'],
      ['Large numbers', 'numbers; exact with numericMode', 'strings for INT128, DECFLOAT'],
      ['Services, batches', 'in the API', 'only in the low-level package'],
      ['Licence', 'MPL 2.0', 'MIT'],
      ['Maintained by', 'one person, mariuz', 'one person, asfernandes'],
      ['Tested with', 'Firebird 3, 4, 5, 6 snapshot', 'Firebird 4.0.6 and 5.0.3'],
      ['Open issues', '0 of 284', '12 of 78'],
      ['Downloads/week', '92,606', '2,106 native; 49 wire']], { size: 17.5, pad: 12, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey], cc: { 1: '#2f5a2c', 2: '#274a6a' } })],
  ]);

sheet('code', 'The same query, three ways',
  'Three cards of code, each running the same query. The first, in green, uses node-firebird with attachAsync and queryAsync. The second, in blue, uses node-firebird-driver-native with a client, an attachment, a transaction and a result set, and a comment that createWireClient gives the same from the wire driver. The third, in violet, uses firebird-wasm with openDatabase and a database in memory.',
  'Three short programs that ask the same question of the same table, written for this page from the READMEs of the three projects and not run. They show the difference in shape better than a paragraph can. node-firebird works at the level of a database handle: attach, query with an array of parameters, detach. The transaction is implicit unless the program asks for one, and the rows come back as an array of objects. The calls ending in Async are the promise twins added in July; the older form of each takes a callback as its last argument and still works. node-firebird-drivers makes every object explicit, in the manner of Firebird’s own API: a client, an attachment, a transaction that the program starts and commits, a result set that it fetches from and closes. There is more to write and nothing hidden. Changing the first two lines to import createWireClient from node-firebird-driver-wire turns the same program into one that needs no client library; that is the whole point of the shared interfaces. firebird-wasm has no connection at all, because there is no server: openDatabase takes a name with a scheme that says where the bytes live, memory://, idb:// or opfs://, and returns a database the program queries directly. The example follows its README, which imports from firebird-wasm/browser. One more variant is not drawn: node-firebird with wasm: true or native: true in the options of the first card, which keeps the first card’s calls and swaps the road underneath.',
  ['nfReadme', 'ndNatReadme', 'ndWireReadme', 'ndIndex', 'efReadme', 'efIntegration', 'nfWasmDoc'], [
    [432, s => {
      s.cap('node-firebird, and node-firebird-drivers (not run)');
      s.a(shadow(160, 410, 140, 5) + R(20, 60, 290, 348, '#fffdf4', 4) + R(20, 60, 290, 28, D.nf, 4) + shadow(465, 410, 140, 5) + R(320, 60, 290, 348, '#fffdf4', 4) + R(320, 60, 290, 28, D.nat, 4));
      s.t(32, 80, 'node-firebird', 16, { c: '#fff' }).t(332, 80, 'node-firebird-driver-native', 16, { c: '#fff' });
      code(s, 32, 110, ['const Firebird =', '  require("node-firebird");', 'const db = await Firebird.attachAsync({', '  host: "localhost",', '  database: "employee",', '  user: "sysdba", password: "..." });', 'const rows = await db.queryAsync(', '  "select * from country"', '  + " where currency = ?",', '  ["Euro"]);', 'console.log(rows);', 'await db.detachAsync();']);
      code(s, 332, 110, ['// or createWireClient() from', '// "node-firebird-driver-wire"', 'const client = createNativeClient(', '  getDefaultLibraryFilename());', 'const att = await client.connect(', '  "localhost:employee",', '  { username: "sysdba", password: "..." });', 'const tr = await att.startTransaction();', 'const rs = await att.executeQuery(tr,', '  "select * from country"', '  + " where currency = ?", ["Euro"]);', 'console.log(await rs.fetchAsObject());', 'await rs.close(); await tr.commit();', 'await att.disconnect();']);
    }],
    [390, s => {
      s.cap('firebird-wasm (not run)');
      s.a(shadow(210, 348, 190, 5) + R(20, 60, 390, 286, '#fffdf4', 4) + R(20, 60, 390, 28, D.wasm, 4));
      s.t(32, 80, 'firebird-wasm', 16, { c: '#fff' });
      code(s, 32, 110, ['import { openDatabase }', '  from "firebird-wasm/browser";', 'await using db =', '  await openDatabase("memory://demo");', 'await db.execute("create table country ("', '  + "name varchar(40), currency varchar(20))");', 'const { rows } = await db.query(', '  "select * from country"', '  + " where currency = ?", ["Euro"]);', 'console.log(rows);'], 22, 14.5, 370);
      s.logo('wasm', 438, 96, 80);
      s.t(520, 212, 'no host,', 16, { ...A, c: MUT }).t(520, 232, 'no port,', 16, { ...A, c: MUT }).t(520, 252, 'no login', 16, { ...A, c: MUT });
      s.t(24, 366, 'Written for this page from the three READMEs.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('types', 'What a column becomes in JavaScript',
  'A table of Firebird data types and the JavaScript value each driver returns. For node-firebird: numbers for integers, BIGINT as a number by default or exact with numericMode, INT128 as a number or an exact string, DECFLOAT as a number or a string, booleans, Date objects or strings or Temporal objects for dates and times, and a function that gives a stream for a BLOB. For node-firebird-drivers: numbers for all integers including BIGINT, strings for INT128 and DECFLOAT, booleans, Date objects, ZonedDate objects for times with a zone, and a Blob object.',
  'JavaScript has one number type that holds integers exactly only up to 2 to the power 53, a BigInt type most libraries are shy of, and until recently one Date type with no notion of a date without a time. Firebird has 64-bit and 128-bit integers, exact decimals, decimal floating point, and dates and times with and without zones. Every driver has to decide what to do about the gap, and this table, read from the decoders of both projects, shows two different answers. node-firebird’s default is convenience: numbers wherever a number can be made, which silently drops digits from a large BIGINT or a NUMERIC(18) and, by a compromise its README explains at length, returns an INT128 as a number when it fits and as a string when it does not. The answer to that is numericMode, added in August: in its safe mode only values that fit become numbers, and in its string mode every such column is an exact string of digits. For dates the default is a Date in the local zone of the process; dateStrings returns the stored text instead, and since 2.26.0 the temporal option returns the new Temporal objects, a plain date for DATE and a zoned date-time for TIMESTAMP WITH TIME ZONE, on Node.js 26 or with a polyfill. node-firebird-drivers decides once, in code the native and wire drivers share. The types JavaScript cannot hold, INT128 and both DECFLOAT sizes, are requested from the server as text and arrive as strings. But BIGINT goes through a double, and the source still carries a note to that effect; the pull request that would add an exact option has been open since 10 December. A time with a zone becomes a small object holding a Date and the zone’s name. One README example in node-firebird still shows an INT128 printed as a BigInt; the decoder no longer does that.',
  ['nfReadme', 'nfTypes', 'r2150', 'r2260', 'p430', 'ndNatUtil', 'ndIndex', 'dp179', 'dp174', 'ndLog'], [
    [834, s => s.cap('Read from the decoders of both projects').grid(15, 56, 600, [0, 172, 396], ['Firebird type', 'node-firebird', 'node-firebird-drivers'], [
      ['SMALLINT, INTEGER', 'number', 'number'],
      ['BIGINT', 'number; exact string with numericMode', 'number: loses digits past 2 to the 53'],
      ['NUMERIC, DECIMAL', 'number; exact string with numericMode', 'number, scaled'],
      ['INT128', 'number if it fits, else string; or always string', 'string'],
      ['DECFLOAT', 'number or string', 'string'],
      ['FLOAT, DOUBLE', 'number', 'number'],
      ['BOOLEAN', 'boolean', 'boolean'],
      ['DATE, TIME, TIMESTAMP', 'Date; or strings; or Temporal objects', 'Date'],
      ['… WITH TIME ZONE', 'Date; or a Temporal zoned date-time', 'ZonedDate: a Date and a zone name'],
      ['BLOB', 'a function that gives a stream; text on request', 'a Blob to open and read as a stream']], { size: 17.5, pad: 16.5, marks: [D.ok, D.open, D.open, D.open, D.open, D.ok, D.ok, D.ok, D.ok, D.ok], cc: { 1: '#2f5a2c', 2: '#274a6a' } })
      .t(24, 790, 'Amber: a value can lose digits or change type with its size. Read, not tested.', 17, { c: MUT, max: 580 })],
  ]);

sheet('bench', 'Which is faster: one published table',
  'Two drawings. First, a table of four workloads and three drivers with the figures node-firebird’s repository publishes: point selects per second, rows per second for a select of 1,000 rows, rows per second for a bulk insert of 200 rows, and megabytes per second for a 64 kilobyte BLOB. Second, a list of six cautions about those figures.',
  'Before this book ran its own, on the next two pages, the sources held one comparison, and it comes from one side: the file benchmarks/COMPARISON.md in node-firebird’s repository, added with 2.21.0 in November and written by the publisher of this site. It measures node-firebird, node-firebird-driver-native and node-firebird-driver-wire on one machine, an Intel i7-9700K running Linux and Node.js 26.0.0, against a Firebird 6.0 server on the same host. The table repeats four of its rows as published. By those figures the three are close on single-row queries and on BLOBs, where the client library driver is a little ahead; node-firebird is three times faster than the native driver at fetching a thousand rows, and the wire driver of the other project is also well ahead of its native sibling there, which the page explains by the native driver crossing into C++ once per row. A reader should hold these numbers loosely, for the reasons in the second panel. The page does not say which versions of the other drivers were measured. Its script removes protocol 20 from the other wire driver’s list to work around a bug it describes, so that driver ran on protocol 19. The bulk insert row compares node-firebird’s batch call with two hundred single executes, because the others expose no batch call: a difference of features more than of speed. And the server is a development snapshot. The other project publishes no benchmark of its own. The one outside number about it is a user’s report of 29 August: 5,074 rows took 74 seconds with the wire driver and half a second with node-firebird; the author released beta.4 the same day, the user confirmed the fix, and no time after the fix was posted.',
  ['nfBench', 'nfBenchJs', 'r2210', 'd177', 'dc4d84', 'npmWire', 'book9'], [
    [432, s => s.cap('As published by node-firebird; not measured by this book').grid(15, 60, 600, [0, 222, 352, 478], ['Workload', 'node-firebird', 'driver-native', 'driver-wire'], [
      ['Point SELECT, prepared', '1,983 a second', '1,919', '1,156'],
      ['SELECT 1,000 rows, as objects', '59,982 rows a second', '17,439', '46,830'],
      ['INSERT 200 rows, one transaction', '8,754 to 13,922 rows a second', '3,173', '4,142'],
      ['BLOB of 64 KB, written', '1.75 to 2.14 MB a second', '2.16 to 2.54', '2.15 MB']], { size: 17, pad: 12, marks: [D.grey, D.grey, D.grey, D.grey], cc: { 1: '#2f5a2c', 2: '#274a6a', 3: '#1f5f66' } })
      .t(24, 352, 'One machine: Intel i7-9700K, Linux, Node.js 26.0.0, Firebird 6.0 on localhost.', 17, { c: MUT, max: 580 })
      .t(24, 378, 'Source: benchmarks/COMPARISON.md, at commit 41818bbe.', 17, { c: MUT, max: 580 })
      .t(24, 404, 'Higher is faster in every row.', 17, { c: MUT, max: 580 })],
    [390, s => s.cap('Six cautions').dots(24, 86, ['Published by one of the projects compared, and by this site’s publisher', 'One machine, with the server on the same host', 'The versions of the other two drivers are not stated', 'The other wire driver was held to protocol 19 by the script', 'The INSERT row compares a batch call with 200 single calls', 'The server was a Firebird 6 development snapshot'], 40, 18, 560, D.open)
      .t(24, 348, 'The other project publishes no benchmark. This book’s own run: next page.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the book's own benchmark ---------- */
sheet('bench-own', 'Which is faster: measured for this book',
  'Two tables with the same five rows and three columns, one column for each driver. The first gives the time of one operation, the median of five runs: connecting and disconnecting, 124, 148 and 76 milliseconds; a prepared single-row select, 0.29, 0.27 and 0.43 milliseconds; a select of 1,000 rows, 3.6, 26.4 and 18.6 milliseconds; 200 inserts in one transaction, 49, 35 and 39 milliseconds; writing a BLOB of 64 kilobytes, 44, 17 and 42 milliseconds. The second gives the fastest and the slowest of the five runs for each cell.',
  'A reader asked for more than a table copied from one side, so this book ran its own small benchmark on 24 December 2026, and the next page says exactly how. The three drivers were installed from npm as they stood that day, node-firebird 2.28.0, node-firebird-driver-native 3.7.1 and node-firebird-driver-wire 0.0.1-beta.4, and each was given the same five jobs against a Firebird 5.0.4 server on the same Windows machine. The first table gives the time one operation took, as the median of five runs; lower is faster. The second table matters as much as the first: it gives the fastest and the slowest of the five runs, and where two ranges overlap this run cannot say which driver is faster. Read that way, one row is clear. Fetching 1,000 rows as objects took node-firebird 3.6 milliseconds, the wire driver of node-firebird-drivers 18.6 and the native driver 26.4, and the three ranges do not touch; the order is the same as in the table node-firebird publishes, on a different server version and a different operating system. On a prepared single-row select node-firebird and the native driver were level at under 0.3 milliseconds, and the wire driver was slower at 0.43. Connecting, inserting 200 rows one by one and writing a BLOB gave ranges that overlap for all three, so no order should be read into them; the insert and BLOB rows include a commit to disk. One more number sits outside the table because only one driver has the feature: with its batch call node-firebird wrote the same 200 rows in 18 milliseconds, between 8 and 25 across the runs. These are figures from one machine on one evening, run by a book whose publisher maintains one of the three drivers; the script and the raw results are published so that anyone can repeat them.',
  ['benchScript', 'npmNf', 'npmNat', 'npmWire', 'nfBench', 'site'], [
    [410, s => s.cap('Measured for this book on 24 December 2026').grid(15, 60, 600, [0, 222, 352, 478], ['Workload', 'node-firebird', 'driver-native', 'driver-wire'], [
      ['Connect and disconnect', '124 ms', '148 ms', '76 ms'],
      ['Point SELECT, prepared', '0.29 ms', '0.27 ms', '0.43 ms'],
      ['SELECT 1,000 rows', '3.6 ms', '26.4 ms', '18.6 ms'],
      ['INSERT 200 rows', '49 ms', '35 ms', '39 ms'],
      ['BLOB of 64 KB, written', '44 ms', '17 ms', '42 ms']], { size: 17, marks: [D.grey, D.grey, D.ok, D.grey, D.grey], cc: { 1: '#2f5a2c', 2: '#274a6a', 3: '#1f5f66' } })
      .t(24, 330, 'One operation: the median of five runs. 200 rows: one transaction.', 17, { c: MUT, max: 580 })
      .t(24, 356, 'Firebird 5.0.4 on the same Windows machine. How it was run: next page.', 17, { c: MUT, max: 580 })
      .t(24, 382, 'With its batch call, node-firebird wrote the 200 rows in 18 ms.', 17, { c: MUT, max: 580 })],
    [412, s => s.cap('The fastest and the slowest of the five runs').grid(15, 60, 600, [0, 222, 352, 478], ['Workload', 'node-firebird', 'driver-native', 'driver-wire'], [
      ['Connect and disconnect', '101 to 282 ms', '67 to 212 ms', '59 to 155 ms'],
      ['Point SELECT, prepared', '0.28 to 0.44 ms', '0.25 to 0.36 ms', '0.40 to 0.47 ms'],
      ['SELECT 1,000 rows', '3.5 to 4.3 ms', '24.9 to 29.0 ms', '18.1 to 20.5 ms'],
      ['INSERT 200 rows', '37 to 93 ms', '32 to 69 ms', '31 to 60 ms'],
      ['BLOB of 64 KB, written', '40 to 63 ms', '11 to 47 ms', '11 to 75 ms']], { size: 17, marks: [D.open, D.grey, D.ok, D.open, D.open], cc: { 1: '#2f5a2c', 2: '#274a6a', 3: '#1f5f66' } })
      .t(24, 330, 'Where ranges overlap, this run cannot say which driver is faster.', 17, { c: MUT, max: 580 })
      .t(24, 356, 'Only the 1,000-row SELECT separates all three.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('bench-how', 'How the benchmark was run',
  'Two drawings. First, a table of seven settings: the machine, an Intel i7-9700K with 8 cores and 32 gigabytes under Windows 11 Pro; Node.js 24.14.1; the server, Firebird 5.0.4 SuperServer on the same machine over TCP; the connection, protocol 19 with Srp256 login and ChaCha encryption and no compression; the three driver versions; the data, a new database with a table of 1,000 rows; and the runs, five for each driver in turn. Second, a list of five cautions.',
  'A benchmark is only worth the description of how it was run, so here is all of it. The machine was a desktop with an Intel Core i7-9700K, eight cores and 32 gigabytes of memory, running Windows 11 Pro and Node.js 24.14.1. The server was Firebird 5.0.4 in SuperServer mode, started for the test from a private copy with its own security database, listening on 127.0.0.1; the drivers connected over TCP on the same machine, so no network is in these numbers. Each driver was asked through Firebird’s monitoring tables what it had negotiated, and all three reported the same: protocol 19, a login with Srp256, wire encryption with ChaCha and no wire compression. The native driver loaded the fbclient library of the same 5.0.4. The database was new, with a table of 1,000 rows of six columns, an integer key, two strings, a NUMERIC, a SMALLINT and a TIMESTAMP, the same shape node-firebird’s own benchmark uses. The script ran each driver in its own process, five times, taking the drivers in turn so that no driver had the machine to itself at a quieter moment. In each run every workload was warmed up and then timed operation by operation: 20 connections, 500 single-row selects through one prepared statement, 40 selects of the whole table inside a read-only transaction, 20 transactions of 200 single inserts through one prepared statement, and 20 writes of a 64 kilobyte BLOB. The script printed the median of each, and the tables on the facing page give the median, the lowest and the highest of those five medians. What this does not tell is a longer list: nothing about Firebird 6, about Linux, about a server across a network, about many connections at once or a pool, about large result sets or about memory. The wire driver of node-firebird-drivers is a beta. And the measurement was made by this book, whose publisher maintains node-firebird, which is the reason the script and every raw result are in the repository next to the book’s source.',
  ['benchScript', 'site', 'npmNf', 'npmNat', 'npmWire'], [
    [482, s => s.cap('The settings').grid(15, 60, 600, [0, 150], ['What', 'As run'], [
      ['Machine', 'Intel i7-9700K, 8 cores, 32 GB; Windows 11 Pro'],
      ['Node.js', '24.14.1'],
      ['Server', 'Firebird 5.0.4 SuperServer on the same machine, over TCP'],
      ['Connection', 'protocol 19, Srp256 login, ChaCha encryption, no compression'],
      ['Drivers', 'node-firebird 2.28.0; driver-native 3.7.1 with fbclient 5.0.4; driver-wire 0.0.1-beta.4'],
      ['Data', 'a new database; one table of 1,000 rows and six columns'],
      ['Runs', 'five for each driver, in turn; a warm-up, then 20 to 500 timed operations']], { size: 17, marks: [D.grey, D.grey, D.fb, D.fb, D.nf, D.grey, D.grey] })],
    [340, s => s.cap('Five cautions').dots(24, 86, ['Run by this book, whose publisher maintains node-firebird', 'One machine, with the server on the same host: no network', 'Firebird 5 on Windows; page 18 was Firebird 6 on Linux', 'One connection at a time: nothing about pools or load', 'INSERT and BLOB include a commit to disk and vary most'], 40, 18, 560, D.open)
      .t(24, 304, 'The script and raw results: source/nodejs-bench in this site’s repository.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
