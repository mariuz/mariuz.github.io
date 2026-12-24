// Firebird in Rust, pages 13 to 23: the status today, and one engine inside the other.
const { K, A, MUT, CODE, C } = require('./rust-kit.js');
const { at, db } = K;
const ST = { done: C.ship, slice: C.slice, prog: C.prog, plan: C.plan };
module.exports = ({ page, sheet }) => {
const H = ['C++ source', 'In Rust', 'State in the map'], COLS = [0, 196, 336];
const map = (s, y, rows, marks) => s.grid(15, y, 600, COLS, H, rows, { size: 17, pad: 10, marks: marks.map(m => ST[m]) });

/* ---------- status ---------- */
sheet('st-storage', 'Status: storage and transactions',
  'Two tables. The first lists seven rows of the storage phase with their Rust modules and states: five done, two first slices. The second lists three rows of the transaction phase: two done, one converted and wired.',
  'The subsystem map is the project’s own chart of the conversion, and these pages copy its rows as they stood at commit 03ffeba3. Storage is the oldest and most finished layer. Page headers, the transaction inventory, record compression, the page inventory, pointer and data pages, the decoding of record fields and the B-tree are all marked done, each with its differential: gstat on 123 databases, the record walk against SELECT COUNT(*) from zero to 200 thousand rows, index order against ORDER BY. Character sets are a first slice: the width of a character is converted, transliteration between sets is not. Blobs are a first slice that reads and writes all three address levels. In the transaction phase, version visibility is done and the server reads through it; the analysis of garbage collection predicts exactly what the engine’s sweep removes; and the lock manager is converted and wired, so two transactions that wait on each other get the engine’s own deadlock error. Still open in the roadmap: garbage collection in the background, typed lock series and a lock table shared between processes.',
  ['map', 'roadmap', 'blbdoc', 'lckdoc'], [
    [470, s => map(s.cap('Phase 1 of the map: storage, bottom-up'), 62, [
      ['ods.h: pages, header, TIP', 'ods: pages, header, tip', 'done: equal to gstat on 123 databases'], ['sqz.cpp: record compression', 'ods::sqz', 'done'], ['PIP, pointer and data pages', 'ods: pip, pointer, data', 'done: equal to SELECT COUNT(*)'],
      ['fields, through RDB$FORMATS', 'ods::format', 'done: full rows equal a SELECT'], ['btr.cpp, btn.h: B-trees', 'ods::btr', 'done: index order equals ORDER BY'], ['intl.cpp: character sets', 'ods::intl', 'first slice: no transliteration'], ['blb.cpp: blobs', 'fire-crab-blb', 'first slice: three levels']],
      ['done', 'done', 'done', 'done', 'done', 'slice', 'slice'])],
    [352, s => map(s.cap('Phase 2 of the map: the transaction system'), 62, [
      ['tra.cpp, vio.cpp: versions', 'ods::tra', 'done, and wired into the server'], ['vio.cpp: garbage collection', 'ods::gc', 'done: predicts what the sweep removes'], ['lock.cpp: the lock manager', 'fire-crab-lck', 'converted and wired: waits, deadlocks']],
      ['done', 'done', 'done']).para(24, 262, 'Open in the roadmap: garbage collection in the background, typed lock series, a lock table shared between processes.', 580, 19, { c: MUT }), 1],
  ]);

sheet('st-language', 'Status: cache, I/O and language',
  'Two tables. The first lists the page cache and platform I/O, both first slices. The second lists the four rows of the language phase: BLR decoding done, the SQL compiler in slices, the executor serving live SELECTs, the optimizer as a first slice.',
  'The page cache row is a first slice with two parts. One is the careful-write order: which page must reach the disk before which. It was tested with a crash matrix, in which the file is rebuilt as it would be after every prefix of the writes and the engine’s own gfix judges each one. The other is a buffer pool shared by all attachments of a database, added after a gate measured two attachments losing each other’s committed rows. Eviction, and fetching page by page, are not converted. Platform I/O is a first slice for POSIX only: shadows, raw devices and the Windows half are listed as its frontier. In the language phase the BLR decoder is done. The SQL compiler, fire-crab-dsql, has grown slice by slice, each compared byte for byte with the BLR the engine’s own compiler stores. The executor has served live SELECT statements on the wire since 6 October 2026. The optimizer row is a first slice: its choice of access path equals the plan the engine prints, while the engine’s cost arithmetic is only partly converted.',
  ['map', 'roadmap', 'piodoc', 'exprdoc', 'qadoc'], [
    [300, s => map(s.cap('Phase 3 of the map: cache and physical I/O'), 62, [
      ['cch.cpp: the page cache', 'fire-crab-cch', 'first slice: careful writes, a shared pool; no eviction'], ['pag.cpp, unix.cpp: I/O', 'fire-crab-pio', 'first slice: POSIX only; no shadows, no Windows']],
      ['slice', 'slice']).t(24, 262, 'Tested with a crash matrix that the engine’s own gfix judges.', 19, { c: MUT, max: 590 })],
    [522, s => map(s.cap('Phase 4 of the map: BLR, the compiler, the executor'), 62, [
      ['par.cpp, blp.h: BLR', 'ods::blr', 'done: 171 verbs, equal to isql’s printout'], ['src/dsql: SQL to BLR', 'fire-crab-dsql', 'over sixty slices; BLR byte-identical to the engine’s'], ['exe.cpp, recsrc: the executor', 'fire-crab-exe', 'serves live SELECTs since 6 October 2026'], ['the optimizer', 'fire-crab-opt', 'first slice: access paths equal the engine’s PLAN']],
      ['done', 'prog', 'prog', 'slice']).crab(440, 370, .78).para(24, 396, 'The compiler’s oracle is the catalog: the engine stores its own BLR there.', 380, 19, { c: MUT }), 1],
  ]);

sheet('st-faces', 'Status: the outside faces',
  'Two tables. The first lists the four rows of the last phase: wire protocol, services, events and authentication. The second lists crates that the map does not have as rows: backup, the inspector fcstat and the three cross-engine crates. Under it, a quotation about breadth.',
  'The last phase of the map is what the outside world sees. The wire crate holds a client, which logs in to the real server, and a server, fcwire, which real clients log in to. The services row is a first slice: the engine’s fbsvcmgr works against fire-crab, and fire-crab’s client works against the engine. Events are a first slice of the counter-and-interest model. Authentication is a first slice of SRP, checked against verifiers the engine itself stored. Three kinds of crate have no row in the map. fire-crab-burp reads and writes gbak’s backup format; the real gbak restores what it writes. fcstat is a small inspector in the manner of gstat. And cxx, udr and hybrid are the cross-engine crates of the next chapter. The map sums itself up in one paragraph: every row now carries a converted first slice with a live differential, and that is “a statement about breadth, not completeness”. What remains is depth inside each row, “and depth is where the hard parts live”.',
  ['map', 'svcdoc', 'authdoc', 'wire', 'cargo'], [
    [400, s => map(s.cap('Phase 5 of the map: the outside faces'), 62, [
      ['src/remote: the wire protocol', 'fire-crab-wire', 'a client and a server, fcwire'], ['svc.cpp: services', 'fire-crab-svc', 'first slice: fbsvcmgr on both sides'], ['event.cpp: events', 'fire-crab-evt', 'first slice: counters, delivery at commit'], ['src/auth: login', 'fire-crab-auth', 'first slice: SRP on stored verifiers']],
      ['prog', 'slice', 'slice', 'slice'])],
    [422, s => s.cap('Crates without a row in the map').grid(15, 62, 600, [0, 196, 336], ['C++ source', 'In Rust', 'What it is'], [
      ['src/burp: gbak’s format', 'fire-crab-burp', 'backup files written and read'], ['gstat', 'fcstat', 'an inspector of database files'], ['none', 'cxx, udr, hybrid', 'cross-engine tests; not published']], { size: 17, pad: 10 })
      .para(24, 262, '“Every row now carries a converted first slice with a live differential … That is a statement about breadth, not completeness.”', 580, 20).t(24, 340, 'docs/subsystem-map.md, at commit 03ffeba3', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('st-measured', 'Measured: where the Rust is',
  'Two drawings. First, a bar chart of the lines of Rust in each of the 17 crates; the wire crate, with 196,787 lines, dwarfs the rest. Second, three numbers: 61 percent of the Rust is in the wire crate, 11 of 17 crates have no unsafe, 39 percent of traced SELECTs take the BLR route.',
  'These counts were made for this book in a clone at commit 03ffeba3 on 24 December 2026: every line of every Rust source file under crates, with tests and comments. The total is 322,793 lines. The wire crate alone has 196,787 of them, 61 percent, and most of that is one file, server.rs, which the roadmap of 12 December put at 165.6 thousand lines. That file holds the first SQL engine fire-crab had: an interpreter that grew inside the wire server. The on-disk crate, ods, is second with 56,038 lines, then the SQL compiler with 26,666 and the executor with 16,241. A search for the word unsafe outside comments finds none in eleven of the seventeen crates. The rest is at the edges: 14 in cxx, 12 in hybrid and 1 in udr, which are the bridges to C++; 2 each in auth and pio, which call the C library; and 6 in the wire server. The third number is the roadmap’s: 7,629 of the sweep’s 19,717 traced SELECT statements, 39 percent, were served by the compiler and the executor, and the rest by the interpreter.',
  ['cHead', 'cargo', 'roadmap', 'wire'], [
    [560, s => s.cap('Lines of Rust by crate, at commit 03ffeba3').bars(30, 66, [['wire', 196787, '196,787'], ['ods', 56038, '56,038'], ['dsql', 26666, '26,666'], ['exe', 16241, '16,241'], ['burp', 5986, '5,986'], ['auth', 3079, '3,079'], ['opt', 2786, '2,786'], ['cxx', 2525, '2,525'], ['blb', 2428, '2,428'], ['lck', 2252, '2,252'], ['svc', 2276, '2,276'], ['cch', 1480, '1,480'], ['pio', 906, '906'], ['fcstat', 628, '628'], ['hybrid', 497, '497'], ['evt', 408, '408'], ['udr', 353, '353']], { lw: 90, bw: 400, step: 28.6, size: 18, bh: 17 })],
    [262, s => {
      s.cap('Three numbers about the shape of the code');
      [['61%', 'of the Rust is in wire', C.prog], ['11 of 17', 'crates have no unsafe', C.ship], ['39%', 'of SELECTs on the BLR route', C.slice]].forEach(([n, u, c], i) => s.box(14 + i * 204, 70, 194, 96, c, n, u, { size: 36, ss: 17, mid: 1 }));
      s.t(315, 204, 'Two counted for this book; the third is the roadmap’s, 12 December 2026.', 18, { ...A, c: MUT, max: 606 });
    }, 1],
  ]);

sheet('st-server', 'What the server does today',
  'Three drawings. First, four kinds of client on the left, isql, node-firebird, the Python driver and the engine’s tools, all connected to a plaque marked fcwire, which stands on a database cylinder marked ODS 14. Second, a list of five things the server does. Third, a list of four things it refuses or lacks.',
  'fcwire is one program. It speaks Firebird’s wire protocol, with SRP login and wire encryption, and it reads and writes a Firebird 6 database file, ODS 14, by itself. The clients named in the project’s notes are the C++ isql, node-firebird, the Python firebird-driver over the real fbclient library, and the engine’s own gbak, gfix and fbsvcmgr; no gate for a JDBC, .NET, PHP or Delphi driver was found. What it answers is wide: queries with joins, grouping, window functions and recursion, data changes that write version chains, a large part of DDL, stored procedures and triggers, backup and restore in gbak’s format, and, since version 0.4.0, privileges. What it does not know it refuses with an SQL error: the roadmap’s rule is that the server “refuses; it never guesses”, and wrong answers rank above refusals in the backlog. All evidence is for Linux. The note published with the crates is blunt: “It is an experiment, not a replacement for Firebird”, and “Do not keep data in it that you cannot lose”.',
  ['readme', 'cratesio', 'roadmap', 'plan', 'rel041'], [
    [300, s => {
      s.cap('One program, fcwire, and the clients that drive it');
      ['isql, the C++ tool', 'node-firebird', 'Python firebird-driver', 'gbak, gfix, fbsvcmgr'].forEach((t, i) => s.box(12, 62 + i * 56, 230, 46, C.cpp, t, '', { size: 19 }).arr(246, 85 + i * 56, 300, 150 + (i - 1.5) * 12, '#4a3a34', 3));
      s.box(304, 110, 190, 84, C.rust, 'fcwire', 'SRP login, wire encryption', { size: 26 }).arr(498, 152, 524, 152, '#4a3a34', 3).a(at(530, 96, 1, db(84, 112, C.rust))).t(572, 238, 'ODS 14', 18, { ...A, c: MUT });
    }],
    [270, s => s.cap('What it answers').list(24, 84, ['Queries: joins, grouping, windows, recursion', 'INSERT, UPDATE, DELETE, with version chains', 'DDL, stored procedures and triggers', 'Backup and restore in gbak’s format', 'Privileges, enforced since version 0.4.0'], 40, 20, 560)],
    [240, s => s.cap('Refused or absent, by the project’s own lists').dots(24, 84, ['Replication, encryption, external data sources', 'UDR and plugins: declared, but nothing runs', 'Windows; sharing between server processes', 'A Rust fbclient; its own isql, gbak and gfix'], 40, 20, 560, C.red)],
  ]);

sheet('st-wire', 'Phase 1: SQL out of the wire server',
  'Three drawings. First, a statement can take two paths to become rows: the old one through an interpreter inside server.rs, the new one through dsql, BLR and exe. Second, three numbers: 73 slices, 39 percent, 12,088 declines. Third, a short text on what a decline is.',
  'The largest risk the plan names is architectural. To pass tests quickly, the first SQL engine was written inside the wire server: it parses SQL text and interprets it, and it became the largest file in the project. The real engine is built differently. Its DSQL layer compiles SQL to BLR, the optimizer plans, the executor runs a tree of record sources, and the remote layer only carries the protocol. Phase 1 moves fire-crab to that shape without ever breaking the sweep. A statement first tries the new route: dsql compiles it to BLR, opt chooses the access path, exe runs it. If any step does not cover the statement, the route declines, and the interpreter answers as before. The route has been on by default since 6 October 2026. By 12 December it had taken 73 slices and served 39 percent of the traced SELECT statements of the sweep; the roadmap counted 12,088 declines, led by collations, non-ASCII text and bound parameters. The roadmap is frank that server.rs “has not shrunk yet”, and that the item is not done until it does.',
  ['roadmap', 'plan', 'cSqlOut', 'todo'], [
    [360, s => {
      s.cap('Two ways from a statement to its rows');
      s.box(10, 150, 120, 60, C.other, 'SQL', 'a statement', { size: 22 }).arr(132, 166, 170, 110, '#4a3a34', 3).arr(132, 194, 170, 262, '#4a3a34', 3);
      s.box(174, 70, 300, 76, C.prog, 'The interpreter in server.rs', 'the first path: SQL text, interpreted', { size: 20 }).arr(476, 110, 512, 166, '#4a3a34', 3);
      s.box(174, 226, 92, 70, C.ship, 'dsql', 'compiles', { size: 20 }).arr(268, 261, 280, 261, '#4a3a34', 3).box(284, 226, 86, 70, C.ship, 'opt', 'plans', { size: 20 }).arr(372, 261, 384, 261, '#4a3a34', 3).box(388, 226, 86, 70, C.ship, 'exe', 'runs BLR', { size: 20 }).arr(476, 261, 512, 196, '#4a3a34', 3);
      s.box(516, 150, 98, 60, C.other, 'Rows', '', { size: 22 }).arr(324, 222, 324, 152, C.red, 3).t(336, 196, 'declines fall back', 17, { c: MUT, max: 170 });
      s.t(315, 334, 'The lower path is the engine’s own shape.', 19, { ...A, c: MUT, max: 600 });
    }],
    [220, s => {
      s.cap('The roadmap’s numbers, 12 December 2026');
      [['73', 'slices so far', C.prog], ['39%', 'of traced SELECTs', C.ship], ['12,088', 'declines in a sweep', C.red]].forEach(([n, u, c], i) => s.box(14 + i * 204, 70, 194, 96, c, n, u, { size: 36, ss: 17, mid: 1 }));
    }, 1],
    [230, s => s.cap('What a decline is').para(24, 86, 'When the new route cannot serve a statement, it says so and steps aside; the interpreter answers. Nothing is guessed. The most common reasons in the roadmap: collations, text outside ASCII, bound parameters.', 440, 20).bird(486, 60, .5, 'hold')],
  ]);

sheet('st-left', 'What is left: the plan in phases',
  'Two drawings. First, a table of six phases, numbered 0 to 5, with what each is and its state: phase 0 done, phase 1 in progress, phases 2 to 4 open or not started, phase 5 with its first routes working. Second, a list of three decisions waiting for an owner, beside the official Firebird logo.',
  'On 5 October 2026 the project wrote down what a full conversion still needs, and the roadmap has tracked it since. Phase 0, to stop depending on the C++ engine for creating a database, was done on 20 November. Phase 1 is the architecture: SQL out of the wire server, in progress, plus three open items, typed locks, cache eviction and background garbage collection. Phase 2 is depth in what exists, wrong answers before refusals. Phase 3 is the subsystems that do not exist yet: system packages, the batch API, external data sources, UDR and plugins, encryption, replication, Windows. Trace was on that list too; version 0.5.18 brought a first part of it, with which 15 of firebird-qa’s 73 trace tests pass, by the project’s count. Phase 4 is the client side: a Rust fbclient, which in Firebird means the y-valve and the remote client, and standalone tools; today the only tool is fcstat. Phase 5 is one engine inside the other. The plan gives no dates and no percentage for any of this, and neither does this book. It also lists decisions that wait for an owner: which engine build is the reference, whether Legacy_Auth is implemented or declared out of scope, and whether gpre and qli are in scope at all.',
  ['plan', 'roadmap', 'todo', 'xroad'], [
    [572, s => s.cap('The six phases, on 24 December 2026').grid(15, 62, 600, [0, 70, 390], ['Phase', 'What', 'State'], [
      ['0', 'Stop depending on the C++ engine: create a database natively', 'done, 20 November 2026'], ['1', 'Architecture: SQL out of the wire server; typed locks; cache eviction; background garbage collection', 'in progress: 73 slices; the rest open'], ['2', 'Depth in the existing subsystems: wrong answers first, then refusals', 'open'],
      ['3', 'Subsystems that do not exist yet: system packages, batch API, external data sources, UDR, encryption, replication, Windows', 'not started'], ['4', 'The client side and the tools: a Rust fbclient; isql, gbak, gfix, gsec, nbackup', 'not started'], ['5', 'One engine inside the other', 'first routes working, 13 December 2026']],
      { size: 18, pad: 12, marks: [C.ship, C.prog, C.plan, C.plan, C.plan, C.slice] })],
    [250, s => s.cap('Decisions the project lists as waiting for an owner').dots(24, 86, ['Which engine build is the reference', 'Legacy_Auth: implement, or out of scope', 'gpre and qli: in scope, or not'], 42, 20, 400).bird(476, 62, .52, 'down'), 1],
  ]);

/* ---------- engine in engine ---------- */
sheet('x-overview', 'Engine in engine: three bridges',
  'Three drawings. First, a table of three crates with the host and the guest of each: cxx hosts Firebird’s C++ in a Rust test, udr and hybrid host Rust inside the real engine. Second, three numbers: 7 C++ functions called from Rust, 12 engine functions replaced by Rust, 1 symbol exported by the UDR module. Third, a list of what the bridges are not.',
  'Until 13 December 2026 the two engines met only from outside: through database files, through the wire protocol, through the engine’s tools. That day three crates appeared that put one engine inside the other, in both directions, and the project calls the result Phase 5. In crates/cxx the host is a Rust test binary and the guest is Firebird’s own C++, compiled and linked in. In crates/udr the host is the real Firebird engine, which loads Rust as an external routine module. In crates/hybrid the host is again the real engine, relinked so that twelve of its own functions are replaced by fire-crab’s. All three are test instruments. None is published on crates.io and no production crate depends on them: fcwire, the server, links no C++ at all. Nothing of Firebird’s source is kept in the repository. The glue that is there is small: 1,282 lines of C++ and 3,375 lines of Rust in the three crates, counted at commit 03ffeba3. Their build scripts are written for Linux on x86-64.',
  ['xtest', 'xroad', 'cxx', 'udr', 'hybrid', 'cXeng'], [
    [300, s => s.cap('Three crates, first committed on 13 December 2026').grid(15, 62, 600, [0, 100, 330], ['Crate', 'The host', 'The guest'], [
      ['cxx', 'a Rust test binary', 'Firebird’s own C++, linked in'], ['udr', 'the real Firebird engine', 'Rust, as a UDR module'], ['hybrid', 'the real Firebird engine', 'Rust, in place of 12 C++ functions']], { size: 19, pad: 14, marks: [C.cpp, C.rust, C.rust] })],
    [270, s => {
      s.cap('The boundary, counted at commit 03ffeba3');
      [['7', 'C++ functions called from Rust', C.cpp], ['12', 'engine functions replaced by Rust', C.rust], ['1', 'symbol the UDR module exports', C.rust]].forEach(([n, u, c], i) => s.box(14 + i * 204, 76, 194, 112, c, n, u, { size: 40, ss: 17, mid: 1 }));
      s.t(315, 232, 'The glue: 1,282 lines of C++ and 3,375 lines of Rust.', 19, { ...A, c: MUT, max: 600 });
    }, 1],
    [240, s => s.cap('What the bridges are not').dots(24, 86, ['Not in the product: fcwire links no C++', 'Not published: test instruments only', 'Not portable yet: Linux on x86-64'], 44, 20, 400, C.red).crab(462, 96, .72)],
  ]);

sheet('x-cpp', 'C++ called from Rust',
  'Two drawings. First, a Rust test calls through extern C into a file named bridge.cpp, which reaches three libraries: the installed client library, the installed engine library and an archive of the engine’s own objects. Second, a table of the five kinds of C++ snippet: 7 public ones, the embedded engine, 14 internal ones, 4 live ones and 1 whole request.',
  'In crates/cxx a Rust test calls real Firebird code in its own process and compares the answer with fire-crab’s, with no server and no socket between them. The mechanism is plain: seven functions declared extern "C" in Rust and defined in a small C++ file. The build script calls g++ and ar itself; neither the cxx crate nor bindgen is used. The C++ behind the bridge is organised as 26 named snippets of rising depth. Seven use only the public IUtil interface of the installed client library. An embedded mode loads the installed engine library as a provider. Fourteen internal snippets include the engine’s private headers and are linked statically with an archive of the engine’s own object files, built from the Firebird source tree: record compression, record differences, index nodes. Four live snippets let the linked engine attach a database itself and hand the snippet a real thread context. One runs a whole BLR request: CMP_compile, then EXE_start, send and receive. Nineteen Rust tests use them. If the headers, the library or the compiler are missing, the tests skip; in CI a skip counts as a failure.',
  ['cxx', 'xtest', 'fbsrc', 'cLive', 'cReq', 'cCiX'], [
    [330, s => {
      s.cap('A Rust test, with Firebird’s C++ in the same process');
      s.box(10, 130, 150, 70, C.rust, 'A Rust test', 'cargo test', { size: 20 }).arr(162, 165, 204, 165, '#4a3a34', 3).tag(208, 148, 110, 'extern "C"', C.other).arr(320, 165, 348, 165, '#4a3a34', 3).box(352, 130, 120, 70, C.cpp, 'bridge.cpp', '7 functions', { size: 19 });
      [['libfbclient.so', 'the installed client'], ['libEngine14.so', 'the installed engine'], ['libfcengine.a', 'the engine’s objects']].forEach(([t, u], i) => s.arr(474, 165, 492, 96 + i * 76, '#4a3a34', 2.6).box(496, 64 + i * 76, 124, 64, C.cpp, t, u, { size: 15, ss: 13 }));
      s.t(240, 290, 'No server and no socket in between.', 19, { ...A, c: MUT, max: 440 });
    }],
    [492, s => s.cap('Twenty-six snippets, in five kinds').grid(15, 62, 600, [0, 120, 196], ['Kind', 'Count', 'What the C++ is'], [
      ['snippets', '7', 'the public IUtil interface of the installed client library'], ['embedded', '–', 'the installed engine, loaded in-process as a provider'], ['internal', '14', 'engine-private code, linked from the engine’s own objects: compression, differences, index nodes'],
      ['live', '4', 'the linked engine attaches a database and hands over a real thread context'], ['request', '1', 'a whole BLR request, compiled and run by the engine']], { size: 18, pad: 12, marks: [C.cpp, C.cpp, C.cpp, C.cpp, C.cpp] })
      .t(24, 448, 'Nineteen Rust tests use them. In CI a skipped test counts as a failure.', 19, { c: MUT, max: 590 }), 1],
  ]);

sheet('x-rust', 'Rust called from C++',
  'Two drawings. First, the Firebird engine calls a small C++ shim, which calls a Rust library with 29 named pieces, with a list of where the SQL function FC_CALL is used. Second, a table of the twelve engine functions replaced by Rust, in four C++ classes: Compressor, Difference, IndexNode and IndexJumpNode.',
  'The other direction has two forms. The first is a genuine UDR module. A shim of 72 lines of C++ registers one SQL function, FC_CALL, with the real engine and passes each call to a single symbol exported by a Rust static library. Behind that symbol are 29 named pieces of fire-crab, from text functions to date rendering. The gate asks the engine itself to count the rows where its own expression and the Rust piece disagree, and it uses FC_CALL in a computed column, a CHECK constraint and an expression index: 30 checks. The second form goes deeper. qa/hybrid-engine.sh relinks the engine’s own library, libEngine14.so, from the engine’s own link line with the linker’s --wrap option, so that twelve C++ functions are answered by Rust: packing and unpacking of records, record differences, index node encoding. A switch turns the Rust off again as a control, and fallbacks to C++ are counted. The gate has 18 checks: the same bytes with the switch on and off over a workload of 5,000 rows, call counters with no fallbacks, a silent gfix, each side reading the other’s database, and a backup made on the hybrid and restored on plain C++.',
  ['udr', 'hybrid', 'hybridsh', 'xtest', 'cHyb12'], [
    [390, s => {
      s.cap('A UDR module: the engine calls FC_CALL, and Rust answers');
      s.box(10, 70, 170, 76, C.cpp, 'Firebird engine', 'the real C++ server', { size: 20 }).arr(182, 108, 214, 108, '#4a3a34', 3).box(218, 70, 150, 76, C.cpp, 'The shim', '72 lines of C++', { size: 20 }).arr(370, 108, 402, 108, '#4a3a34', 3).box(406, 70, 208, 76, C.rust, 'libfcudr.so', '29 named Rust pieces', { size: 20 });
      s.list(24, 196, ['One SQL function, FC_CALL, fronts them all', 'Used in a computed column, a CHECK, an index', 'The engine counts where the two disagree', 'The gate has 30 checks'], 42, 20, 560);
    }],
    [432, s => s.cap('The hybrid engine: twelve functions swapped at link time').grid(15, 62, 600, [0, 190], ['C++ class', 'Functions answered by Rust'], [
      ['Compressor', 'unpack, pack, getUnpackedLength'], ['Difference', 'apply, make, makeNoDiff'], ['IndexNode', 'writeNode, getNodeSize, computePrefix'], ['IndexJumpNode', 'readJumpNode, writeJumpNode, getJumpNodeSize']], { size: 19, pad: 13, marks: [C.rust, C.rust, C.rust, C.rust] })
      .para(24, 324, 'libEngine14.so is relinked with the linker’s --wrap option. A switch turns the Rust off as a control. The gate has 18 checks.', 580, 19, { c: MUT }).crab(480, 352, .55), 1],
  ]);

sheet('x-next', 'Engine in engine: what is planned',
  'Two drawings. First, a table of the routes in both directions with their states: four C++-in-Rust levels and two Rust-in-C++ routes working, a plugin route and a provider route planned. Second, a list of the ways the two engines already meet from outside, without any linking.',
  'The cross-engine roadmap names the routes. In the C++-in-Rust direction, five levels exist, from the client library to a whole request run by the linked engine. In the Rust-in-C++ direction, the UDR route and the link-time route work; the documents still describe the second as a first function, while the code at commit 03ffeba3 replaces twelve. Two further routes are planned and have no code yet. One is a whole plugin that the engine loads through its plugin manager: a Rust library behind a C++ shim, with authentication named as the first candidate, then international support, an external engine and trace. The other is fire-crab as a provider under the real y-valve, so that the real firebird server, isql, gbak and every driver would talk to fire-crab’s executor. Running the firebird-qa suite against the hybrid engine is also planned, not done, and no speed comparison with the Rust switched on and off was found. The documents keep two end states side by side without choosing: a standalone engine all in Rust with its own client and tools, and Rust living inside Firebird as a provider.',
  ['xroad', 'xtest', 'roadmap', 'plan'], [
    [470, s => s.cap('The routes, from docs/cross-engine-roadmap.md').grid(15, 62, 600, [0, 196, 446], ['Route', 'What', 'State'], [
      ['C++ in Rust, 5 levels', 'client library, SQL, internals, live context, a whole request', 'working'], ['Rust in C++: UDR', 'Rust beside the engine’s code, as FC_CALL', 'working'], ['Rust in C++: link time', 'Rust in place of engine functions', 'working: 12'],
      ['Rust in C++: plugin', 'a whole plugin behind a C++ shim: login first', 'planned'], ['Rust in C++: provider', 'fire-crab under the real y-valve, as a provider', 'planned']], { size: 18, pad: 12, marks: [C.ship, C.ship, C.ship, C.plan, C.plan] })],
    [352, s => s.cap('Where the two engines already meet, without linking').list(24, 86, ['Files: each reads what the other wrote', 'The wire: C++ clients drive fcwire', 'The wire, reversed: fire-crab logs in to Firebird', 'Tools: gstat, gfix, gbak, isql as oracles'], 44, 20, 420).bird(476, 120, .56, 'up'), 1],
  ]);
};
