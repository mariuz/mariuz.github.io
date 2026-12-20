// Firebird in Rust, pages 1 to 12: how to read, the method, and the dated milestones.
const { K, A, MUT, CODE, C, crab } = require('./rust-kit.js');
const { T, at, el, wash, bird, db, shadow, check, tone } = K;
module.exports = ({ page, sheet }) => {

page('about', 'How to read this book',
  'A legend of five coloured marks: green for converted and checked, teal for a first slice, amber for in progress, grey for planned and red for refused. A crab stands beside them.',
  'fire-crab is an experiment by Popa Marius Adrian (mariuz on GitHub): a conversion of the Firebird 6 engine from C++ to Rust, one piece at a time, each piece checked against the real engine. This book reads the project’s own repository and repeats its own words for the state of each part. “Done” and “first slice” are the labels of its subsystem map; a first slice means the rules of a subsystem are converted and checked, not that the subsystem is finished. “Planned” means written in the project’s plans with no code yet. Everything was read at commit ae0e2b55 of 20 December 2026, and the numbers that the book measured itself say so. fire-crab is not a product of the Firebird Project and does not replace Firebird.',
  ['repo', 'readme', 'map', 'site', 'book3', 'book4', 'fblogos', 'fbbrand', 'rustlogo', 'rusttm', 'logosrc'], () => {
    const L = [['Done', 'converted and checked against the engine', C.ship], ['First slice', 'the rules are converted and checked; depth is missing', C.slice], ['In progress', 'being converted now', C.prog], ['Planned', 'in the project’s plans, no code yet', C.plan], ['Refused', 'what fire-crab does not know, it refuses', C.red]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 470, 260, 230, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 330 + i * 92, 24, 4) + el(112, 300 + i * 92, 25, 25, c) + el(112, 300 + i * 92, 19, 19, tone(c, .22)) + (i < 2 ? at(101, 302 + i * 92, .8, check('#fff')) : '')).join('') + at(440, 770, .8, crab()) + '</g>' +
      T(350, 200, 'How to read this book', 40, A) + L.map(([t, d], i) => T(158, 297 + i * 92, t, 28) + T(158, 322 + i * 92, d, 19, { c: MUT })).join('') +
      T(70, 800, 'Read on 20 December 2026,', 22) + T(70, 830, 'at commit ae0e2b55 of mariuz/fire-crab.', 19, { c: MUT });
  });

/* ---------- why and how ---------- */
sheet('why', 'Why convert, and by what rules',
  'Three drawings. First, a large blue-grey cylinder marked C++ beside three plaques: a million lines, thirty years, one specification. Second, the three rules of the conversion as three plaques. Third, a list of what the project says it is not, with a crab.',
  'The project’s README opens with a warning: Firebird’s engine is on the order of a million lines of C++ with thirty years of accumulated correctness, and fire-crab “is not a rewrite announcement”. It calls itself a methodical conversion experiment with three rules. Every converted piece must be verifiable against the C++ engine today, not when the project is finished. The C++ source is the specification: each Rust struct, constant and algorithm carries a pointer to the file and line it was converted from. And the work is documented as it happens, dead ends included. The project grew out of a conceptual-architecture paper on Firebird whose 44 subsystem documents serve as the guidebook: each tells the converter what the C++ is doing before a line of it is read.',
  ['readme', 'method', 'paper', 'cratesio'], [
    [270, s => {
      s.cap('The engine being converted').a(at(34, 70, 1, db(130, 176, C.cpp, 'C++', 40, '#fff')));
      s.box(200, 64, 404, 54, C.cpp, 'About a million lines of C++', '', { size: 21 }).box(200, 128, 404, 54, C.cpp, 'Thirty years of accumulated correctness', '', { size: 21 }).box(200, 192, 404, 54, C.fb, 'The C++ source is the specification', '', { size: 21 });
    }],
    [300, s => {
      s.cap('The three rules');
      [['1 · Verifiable today', 'every converted piece is checked against the C++ engine now, not at the end'], ['2 · The C++ is the specification', 'each Rust struct, constant and algorithm names the file and line it came from'], ['3 · Documented as it happens', 'the steps, the decisions and the dead ends are written down']].forEach(([t, u], i) => s.box(20, 60 + i * 78, 590, 68, C.rust, t, u, { size: 21 }));
    }],
    [240, s => s.cap('What the project says it is not').dots(24, 84, ['Not a rewrite announcement', 'Not a replacement for Firebird: an experiment', 'Not finished: breadth first, depth still missing'], 44, 20, 400, C.red).crab(462, 96, .72)],
  ]);

sheet('gate', 'Differential testing: the gate',
  'Three drawings. First, one SQL script goes to two servers, the C++ Firebird 6 and the Rust fcwire, and their answers meet in a box marked compare. Second, a list of the engine’s own tools that judge a file fire-crab wrote. Third, three numbers: 634 gates, 30,606 checks the same, 11 gates recorded red.',
  'The unit of proof in fire-crab is a gate: a shell script that sends the same statements to the real Firebird and to fcwire, the Rust server, and compares what comes back, row for row and often byte for byte. When fire-crab writes, the engine is the judge of the file: its isql reads the rows back, gfix -v -full looks for structural errors, gfix -sweep collects the old record versions, and gbak backs the file up. The whole set of gates is the sweep. At commit ae0e2b55 of 20 December 2026 the sweep had 634 gates and 30,606 checks that answer the same as the engine. Eleven gates are recorded red in a file, with 94 known differing lines: six pin rules of a newer engine build than the reference, five are open differences. The sweep fails only on news: a red gate that is not on the list, or a count that moved. The reference is Firebird 6.0.0.2182, built from source in CI.',
  ['sweep', 'knownred', 'qadoc', 'cHead', 'engineAction'], [
    [300, s => {
      s.cap('A gate: the same statements go to both engines');
      s.box(10, 128, 138, 62, C.other, 'SQL script', 'one file', { size: 20 }).arr(150, 148, 196, 106, '#4a3a34', 3).arr(150, 170, 196, 212, '#4a3a34', 3);
      s.box(200, 72, 226, 66, C.cpp, 'Firebird 6', 'the C++ engine, build 2182', { size: 21 }).box(200, 180, 226, 66, C.rust, 'fcwire', 'the Rust server', { size: 21 });
      s.arr(428, 106, 468, 148, '#4a3a34', 3).arr(428, 212, 468, 170, '#4a3a34', 3).box(472, 128, 142, 62, C.ship, 'Compare', 'row for row', { size: 20 });
      s.t(315, 278, 'The same answer is a check. A different one is a DIFF.', 19, { ...A, c: MUT, max: 600 });
    }],
    [270, s => s.cap('The engine judges the files fire-crab writes').list(24, 86, ['isql reads the rows back', 'gfix -v -full finds nothing wrong', 'gfix -sweep collects the old versions', 'gbak backs the file up, and restores it'], 42, 20, 380).a(at(470, 76, 1, db(110, 150, C.rust)))],
    [240, s => {
      s.cap('The sweep at commit ae0e2b55, 20 December 2026');
      [['634', 'gates'], ['30,606', 'checks the same'], ['11', 'gates recorded red']].forEach(([n, u], i) => s.box(14 + i * 204, 70, 194, 96, i === 2 ? C.red : C.ship, n, u, { size: 38, ss: 18, mid: 1 }));
      s.t(315, 206, 'Reference: Firebird 6.0.0.2182, built from source in CI.', 19, { ...A, c: MUT, max: 600 });
    }],
  ]);

sheet('ladder', 'The validation ladder and the oracles',
  'Two drawings. First, five plaques rising like steps: layout tests, round-trip tests, real files, differential tests and the conformance suite. Second, a table of seven oracles and what each one settles.',
  'Each converted unit climbs as many rungs as its nature allows. Layout tests decode a made-up buffer with a distinct value at every offset; they mirror the static_assert lines that pin the on-disk layouts in the C++ source. Round-trip tests pack and unpack, with random and malformed input. Real-file tests decode databases the engine wrote. Differential tests compare with the engine’s own tools and answers. The top rung is firebird-qa, the Firebird Project’s own test suite. An oracle is whatever the engine offers as the right answer. For SQL compiled to BLR, the oracle is the catalog itself: CREATE VIEW makes the engine’s compiler store its BLR in RDB$VIEW_BLR, so fire-crab’s compiler is compared byte for byte with the original for the same statement. For the optimizer, the oracle is the plan the engine prints.',
  ['method', 'qadoc', 'map', 'fbqa'], [
    [430, s => {
      s.cap('Five rungs: each unit climbs as many as it can');
      [['1 · Layout tests', 'a made-up buffer with a distinct value at every offset'], ['2 · Round-trip tests', 'pack and unpack, with random and malformed input'], ['3 · Real files', 'decode databases that the C++ engine wrote'], ['4 · Differential tests', 'compare with the engine’s own tools and answers'], ['5 · The conformance suite', 'firebird-qa, the Firebird Project’s own tests']].forEach(([t, u], i) => s.box(18 + i * 22, 354 - i * 73, 500, 62, i === 4 ? C.fb : C.rust, t, u, { size: 21 }));
    }],
    [392, s => s.cap('The oracles: where the right answer comes from').grid(15, 62, 600, [0, 196], ['Oracle', 'What it settles'], [
      ['gstat', 'page headers and statistics, field for field'], ['isql', 'the rows, names and widths of any query'], ['gfix -v -full', 'that a file fire-crab wrote is structurally sound'], ['gfix -sweep', 'that the engine can collect fire-crab’s old versions'], ['gbak', 'backup files, made and restored in both directions'], ['RDB$VIEW_BLR', 'the engine’s own compiled BLR, byte for byte'], ['SET PLANONLY', 'the access path the engine’s optimizer picks']], { size: 18 }), 1],
  ]);

sheet('rules', 'From C++ to Rust: the mapping',
  'Two drawings. First, a table of six C++ constructs and what each becomes in Rust. Second, a list of six ground rules, with a crab.',
  'The conversion follows a short table of rules. A C++ struct cast over a page buffer becomes explicit little-endian reads at documented offsets, so there is no unsafe code and no alignment trap. A static_assert on an offset becomes a unit test that also catches transposed reads. Families of constants become real enums, where an invalid byte is None and not undefined behaviour. Functions that return zero for an error return Option or Result. Two rules are about fidelity: convert behaviour, not style, and cite the source so that grep finds what to re-verify when the engine changes. The ground rules for the whole stack: no unsafe in decoding paths, no async runtime (plain threads, as explicit as Firebird’s own), and as few dependencies as possible. On 20 December 2026 the only outside dependency in the workspace was ICU4X, pinned to exact versions, for collation. The target is the on-disk structure of Firebird 6, ODS 14, little-endian only.',
  ['method', 'playbook', 'odsCargo'], [
    [440, s => s.cap('What each C++ construct becomes').grid(15, 62, 600, [0, 290], ['In the C++ engine', 'In fire-crab'], [
      ['a struct laid over a buffer by a cast', 'explicit little-endian reads at documented offsets'], ['static_assert(offsetof(…))', 'a unit test with a distinct value at every offset'], ['USHORT, ULONG, FB_UINT64, SCHAR', 'u16, u32, u64, i8'], ['families of constants: pag_*, tra_*', 'an enum; an unknown byte becomes None'], ['functions that return 0 on error', 'Option or Result'], ['pointer arithmetic over buffers', 'slice indexing, with checked bounds']], { size: 18, pad: 12 }), 1],
    [382, s => s.cap('Ground rules for the whole stack').list(24, 88, ['Convert behaviour, not style', 'Cite the source: file and line', 'No unsafe in the decoding paths', 'No async runtime: plain threads', 'One outside dependency: ICU4X', 'Firebird 6 files only: ODS 14'], 46, 20, 380).crab(450, 190, .78)],
  ]);

sheet('order', 'Bottom-up, from the storage layer',
  'Two drawings. First, five layers stacked like a wall, storage at the bottom, then transactions, cache and I/O, language, and the outside faces at the top. Second, five small plaques in a row joined by arrows: paper, samples, C++ source, Rust, differential.',
  'The methodology document gives the reason for the order: conversions of large systems fail at the validation step, not the writing step, so convert first what can be tested against the live engine with the least machinery. The on-disk structure is the best start. Every database file is a test vector; the engine ships its own oracle, gstat; and the layouts are pinned in the C++ source by static_assert lines. Nothing above storage can be converted honestly before the bytes can be read. The subsystem map then climbs in five phases: storage, the transaction system, the cache and physical I/O, the language layer (BLR, the SQL compiler and the executor), and the outside faces (wire protocol, services, events, authentication). For each subsystem the loop is the same: read the paper’s chapter, keep its sample outputs as expected values, read the C++, convert it, test it against the engine.',
  ['method', 'map', 'paper'], [
    [520, s => {
      s.cap('The five phases of the subsystem map');
      [['5 · The outside faces', 'wire protocol, services, events, authentication', C.other], ['4 · Language', 'BLR, the SQL compiler, the executor, the optimizer', C.fb], ['3 · Cache and physical I/O', 'the page cache with careful writes, platform I/O', C.prog], ['2 · Transactions', 'the TIP, record versions, garbage collection, locks', C.slice], ['1 · Storage', 'pages, records, compression, B-trees, blobs', C.rust]].forEach(([t, u, c], i) => s.box(20, 64 + i * 88, 590, 76, c, t, u, { size: 23, ss: 17 }));
    }],
    [302, s => {
      s.cap('The same loop for every subsystem');
      ['Paper', 'Samples', 'C++ source', 'Rust', 'Diff test'].forEach((t, i) => { s.box(10 + i * 124, 84, 104, 58, i < 3 ? C.cpp : i === 3 ? C.rust : C.ship, t, '', { size: 16 }); if (i < 4) s.arr(116 + i * 124, 113, 131 + i * 124, 113, '#4a3a34', 3); });
      s.para(24, 190, 'Read the paper’s chapter. Keep its sample outputs as expected values. Read the C++. Convert it. Test it against the engine.', 430, 20, { c: MUT }).crab(476, 170, .66);
    }, 1],
  ]);

/* ---------- milestones ---------- */
sheet('m-july1', 'July 2026: the first two days',
  'Two dated lists. The first has eight entries for 21 July 2026, from the first commit to a real query answered from the pages. The second has seven entries for 22 July, from the first INSERT to the first run of the firebird-qa suite.',
  'The repository was created on 21 July 2026, and the commits of the first two days cover a surprising distance. By commit date, 21 July holds the first slice (the on-disk structure, compared with gstat), the walk over data pages and records, B-tree pages, the transaction system with its rule of who sees which version, and a BLR decoder. The same day fire-crab logged in to the real server with SRP, and then turned around: a third-party client, node-firebird, attached to fire-crab’s own server, which answered SELECT COUNT(*) from the database file. On 22 July the server began to write: INSERT, then UPDATE and DELETE with version chains that the engine’s own garbage collector accepts, index maintenance, and CREATE TABLE as raw catalog rows. That evening the official firebird-qa runner started against fire-crab through the Python driver, and between 7 and 9 of the basic tests passed. Dates here are commit dates as recorded in the repository.',
  ['c1', 'cTra', 'cSrv', 'cIns', 'cDdl', 'cQa', 'history'], [
    [430, s => s.cap('21 July 2026: storage, transactions and the wire').tl(16, 62, [
      ['21 Jul', 'First commit: on-disk structure, checked with gstat', 'b22c2359'], ['21 Jul', 'Pointer pages, data pages and the walk over records', '853f7ce0'], ['21 Jul', 'B-tree index pages and their node encoding', '4cc91709'], ['21 Jul', 'Transactions: the TIP, versions, who sees what', '38244ff9'],
      ['21 Jul', 'BLR decoded, compared with the engine’s printer', '2d1b22ed'], ['21 Jul', 'SRP login: fire-crab logs in to the real server', 'b5f1883a'], ['21 Jul', 'A third-party client attaches to fire-crab’s server', 'c16b787e'], ['21 Jul', 'The server answers a real query from the pages', '499879df']])],
    [392, s => s.cap('22 July 2026: writing, and the first run of firebird-qa').tl(16, 62, [
      ['22 Jul', 'First INSERT: the engine validates the pages', '8141dff1'], ['22 Jul', 'UPDATE and DELETE write version chains', 'ea118c40'], ['22 Jul', 'Index maintenance: insertion with page splits', '3746415a'], ['22 Jul', 'First DDL: CREATE TABLE as raw catalog rows', 'dd99b345'],
      ['22 Jul', 'The Python firebird-driver drives fire-crab', 'ef78208e'], ['22 Jul', 'firebird-qa runs: 7 to 9 basic tests pass', '3087e8e8', C.fb], ['22 Jul', 'isql SHOW, through the BLR request API', 'b31605dd']]), 1],
  ]);

sheet('m-july2', 'Late July: compiler and subsystems',
  'Two dated lists. The first runs from 24 to 29 July: grants, triggers, procedures and the SQL-to-BLR compiler. The second runs from 29 to 31 July: first slices of the executor, the page cache, the lock manager, blobs and more, then programmes R and W.',
  'The second week turned to the language layer. A new crate, fire-crab-dsql, compiles SQL to BLR and is held to an unusual standard: its output must be byte-identical to what the engine’s own compiler stores in the catalog for the same statement. It reached window functions in slice 34 on 28 July and recursive common table expressions in slice 45 a day later. On 29 July the commit log shows a first slice of nearly every remaining subsystem: the executor of BLR requests, the careful-write order of the page cache, the lock table, blob storage, the optimizer’s choice of access path, events, authentication, the services manager and platform I/O. A first slice states the rules of a subsystem and checks them; it is breadth, not depth. Two programmes began on 31 July. Programme R replaced the rewriting of SQL text with a tree of row sources, as the engine’s own executor has. Programme W wired converted subsystems into the server, starting with the first index-driven retrieval.',
  ['cDsql', 'cExe', 'cCch', 'cLck', 'cR', 'cW', 'history', 'map'], [
    [400, s => s.cap('24 to 29 July: SQL becomes BLR').tl(16, 62, [
      ['24 Jul', 'GRANT and REVOKE; the engine recomputes the ACL', '67e69b19'], ['25 Jul', 'First user trigger: PSQL compiled to BLR', '1567efed'], ['27 Jul', 'Stored procedures run from their stored source', '37c45299'], ['27 Jul', 'Transaction rollback, then savepoints', 'e3a7ed56'],
      ['28 Jul', 'fire-crab-dsql: SQL to BLR, byte-identical', '3ff5986d', C.fb], ['28 Jul', 'dsql slice 34: window functions', 'e70aa82c'], ['29 Jul', 'dsql slice 45: recursive table expressions', '34f1951b']])],
    [422, s => s.cap('29 to 31 July: a first slice of every subsystem').tl(16, 62, [
      ['29 Jul', 'fire-crab-exe: the executor of BLR requests', 'be71d844'], ['29 Jul', 'fire-crab-cch: the careful-write order', 'dd9092b0'], ['29 Jul', 'fire-crab-lck: the lock manager’s table', 'cd906bfb'], ['29 Jul', 'fire-crab-blb: blobs, read and written', '3269c75d'],
      ['29 Jul', 'Optimizer, events, login, services, platform I/O', '1dc7e8b9'], ['31 Jul', 'Programme R: a tree of row sources', 'becdc4a0', C.fb], ['31 Jul', 'Programme W: the first index-driven retrieval', '350879b3', C.fb]]), 1],
  ]);

sheet('m-aug', 'August 2026: wiring it together',
  'Two dated lists for August 2026. The first runs from 1 to 17 August: careful writes and platform I/O wired in, events, nbackup, the first gbak backup, hash joins. The second runs from 19 to 28 August: the gbak programme closes, arrays, the rest of login, LIST, several transactions per attachment, database triggers.',
  'August was the busiest month, with 485 commits. The first days finished programme W: the careful write order and the platform I/O layer, converted in July as models, were now called by the server. Events reached clients over the auxiliary connection. Backup arrived in both kinds on 7 August: physical backup, with nbackup as a service, and a first logical backup file that the real gbak restores. Over the next two weeks the backup learned the whole catalog (sequences, constraints, triggers, views, procedures, domains, shadows, mappings), and the roadmap closed the gbak programme on 19 August. Joins gained a hash join for every family of key and a resumable cursor that streams rows. The last third of the month filled in the edges of the API: arrays and array slices, inline blobs, the remaining login plugins and wire compression, LIST as the first aggregate that builds a blob, several transactions on one attachment, and database triggers.',
  ['cW2', 'cNbak', 'cBurp', 'cGbakDone', 'cAuthTail', 'history', 'ledger'], [
    [411, s => s.cap('1 to 17 August 2026').tl(16, 62, [
      ['1 Aug', 'The careful write order is called by the server', 'ba1be6e1'], ['1 Aug', 'Platform I/O is wired in', '0923ab50'], ['4 Aug', 'The fetch pulls rows from the row-source tree', 'f35ecf80'], ['7 Aug', 'Events arrive over the auxiliary connection', '836d9ff8'],
      ['7 Aug', 'Physical backup: nbackup as a service', '6717c5e9'], ['7 Aug', 'Logical backup: a file the real gbak restores', '5cd1075e', C.fb], ['16 Aug', 'Hash join for every family of join key', '8a0973f6'], ['17 Aug', 'Joins fetch as a resumable, streaming cursor', '13a71518']])],
    [411, s => s.cap('19 to 28 August 2026').tl(16, 62, [
      ['19 Aug', 'The gbak programme closes in the roadmap', '990f43c6', C.fb], ['21 Aug', 'Arrays and array slices; inline blobs', '01abd678'], ['21 Aug', 'The rest of login, and wire compression', '3d3b45c1'], ['24 Aug', 'LIST, the first aggregate that builds a blob', '5055e661'],
      ['26 Aug', 'Several transactions on one attachment', '3455005a'], ['28 Aug', 'Database triggers: connect and transactions', '504bc8ec']]).bird(480, 308, .46, 'up'), 1],
  ]);

sheet('m-autumn', 'Autumn: restore, a plan, independence',
  'Two dated lists. The first has four entries for September 2026 about gbak restore and a hunt for wrong answers. The second has seven entries for October and November: the full-conversion plan, native database creation, the BLR route on by default, the reference engine, Phase 0 done.',
  'September closed the loop on backup. On 5 September gbak’s restore, driven by the real gbak client, completed through fire-crab; the next day the employee sample database restored through it; and on 7 September the real gbak restored a backup that fire-crab had made. Late September was a divergence hunt: five rounds of finding and fixing answers that differed from the engine’s. On 5 October the project wrote down what was left for a full conversion, in phases. Phase 0 was to stop depending on the C++ engine: that same day fire-crab created a database natively, with no Firebird installed, and on 20 November the catalog of a new database was assembled in Rust, which the roadmap records as Phase 0 done. Phase 1 is the architecture, called the largest risk: move SQL execution out of the wire server so that dsql compiles, the optimizer plans, exe runs and the wire layer is protocol only. The first SELECT went that way on 5 October and the route was switched on by default a day later. October and November were quieter months: 134 and 33 commits.',
  ['cRestore', 'cEmp', 'cPlan', 'cNative', 'cSqlOut', 'cPhase0', 'plan', 'roadmap'], [
    [300, s => s.cap('September 2026').tl(16, 62, [
      ['5 Sep', 'gbak’s restore completes through fire-crab', '1507066b'], ['6 Sep', 'The employee sample database restores', 'cbc47243'], ['7 Sep', 'The real gbak restores fire-crab’s own backup', 'a6a75321', C.fb], ['26 Sep', 'The divergence hunt: five rounds of fixes', '478b8fe4']])],
    [522, s => s.cap('October and November 2026').tl(16, 62, [
      ['5 Oct', 'The plan: what is left for a full conversion', 'f05fded6', C.fb], ['5 Oct', 'Databases created natively, without Firebird', 'bd324f33'], ['5 Oct', 'A SELECT served by dsql, BLR and exe', '953ec531'], ['6 Oct', 'The BLR route is on by default', '3356c9b'],
      ['6 Nov', 'Reference engine written down: build 2182', 'a93ea320'], ['20 Nov', 'Phase 0 done: the catalog is built in Rust', '8181ca72', C.fb], ['26 Nov', 'Phase 1 reaches slice 70', 'b0b31722']]).bird(60, 372, .56, 'hold').t(250, 420, 'Phase 0: stop depending on the C++ engine.', 20, { max: 360 }).t(250, 448, 'Done on 20 November 2026.', 19, { c: MUT, max: 360 }), 1],
  ]);

sheet('m-dec', 'December 2026: the first releases',
  'Two drawings. First, a dated list for 12 to 16 December: the roadmap rebuilt, C++ inside Rust and Rust inside C++, twelve engine functions replaced, the first honest firebird-qa score, CI. Second, a table of seven of the twenty-one tagged versions, from v0.1.0 on 16 December to v0.5.11 on 20 December.',
  'December brought three things. On 13 December the two engines met inside one process for the first time, in both directions; the chapter on “engine in engine” describes it. On 15 December the project published a firebird-qa score of 73.7 percent and retracted it the same day: the test plugin had been sending isql, gbak and gfix to the real engine’s port. The corrected figure was 870 of 2897 tests that ran, 30.0 percent, and the correction is in the changelog. On 16 December CI began to run a quick tier of the sweep on every push and the whole sweep every night, with firebird-qa and OLTP-EMUL as weekly workflows. Then came twenty-one tagged versions in five days. Version 0.2.1 fixed a dangerous fault: a commit that grew the database rewrote the file in place, so a crash could lose it. Version 0.3.0 put fourteen crates on crates.io. Version 0.4.0 enforced privileges for the first time; 0.3.0 had opened with the warning that none were enforced. Version 0.4.3 brought the first proofs: a model checker, Kani, run over the on-disk and lock code. Version 0.5.9 fixed a silent fault: a statement prepared once used the time of its prepare in every later execution. Version 0.5.11, of 20 December, is the newest this book reads.',
  ['cXeng', 'cQaFix', 'cCi', 'rel', 'changelog', 'crates', 'cratesio'], [
    [411, s => s.cap('12 to 16 December 2026').tl(16, 62, [
      ['12 Dec', 'The roadmap is rebuilt from a full re-measure', '2fa143ba'], ['13 Dec', 'C++ inside Rust tests; Rust inside the engine', 'a5233970', C.fb], ['13 Dec', 'Twelve engine functions replaced by Rust ones', 'ebd2d251'], ['15 Dec', 'firebird-qa, corrected: 870 of 2897 pass', '165fe258'],
      ['16 Dec', 'CI on every push; the whole sweep nightly', 'd8455f70'], ['16 Dec', 'firebird-qa and OLTP-EMUL run weekly', 'e5c49126'], ['16 Dec', 'v0.1.0, the first tagged version', '10251cab', C.fb]])],
    [411, s => s.cap('Twenty-one tagged versions in five days; seven shown').grid(15, 62, 600, [0, 84, 172], ['Tag', 'Date', 'From the release notes'], [
      ['v0.1.0', '16 Dec', 'first tagged version; firebird-qa 870 of 2897'], ['v0.2.0', '17 Dec', 'UNLIST, explicit PLAN, SET BIND OF'], ['v0.2.1', '18 Dec', 'fix: a growing database was rewritten in place'], ['v0.3.0', '18 Dec', 'session statements; fourteen crates on crates.io'], ['v0.4.0', '19 Dec', 'privileges are enforced'], ['v0.4.3', '19 Dec', 'damaged pages and the first proofs'], ['v0.5.11', '20 Dec', 'MIN and MAX of any expression in a larger one']], { size: 18, pad: 8 }), 1],
  ]);

sheet('m-numbers', 'Five months in numbers',
  'Three drawings. First, a bar chart of commits per month from July to December 2026: 392, 485, 347, 134, 33 and 295. Second, a list of four facts about the project on GitHub. Third, three numbers measured for this book: 17 crates, 309,162 lines of Rust, 945 unit tests.',
  'The history from the first commit on 21 July to commit ae0e2b55 on 20 December 2026 holds 1,686 commits: 392 in the last eleven days of July, 485 in August, 347 in September, then 134, 33 and, by 20 December, 295. The work is committed directly to the master branch: on 20 December the repository had no issues and no pull requests, and its twenty-one releases carry source only. Fourteen crates were on crates.io at version 0.5.11, checked on 20 December; the three cross-engine crates are not published. The last three numbers were measured for this book in a clone at commit ae0e2b55: the workspace has 17 crates and 309,162 lines in its Rust source files, tests and comments included, and 945 functions marked as unit tests. The project’s own roadmap, rebuilt a week earlier, counts 273 thousand lines in 14 crates. No count of converted C++ lines exists, and the project states no percentage of the engine converted.',
  ['commits', 'rel', 'crates', 'roadmap', 'cHead'], [
    [330, s => s.cap('1,686 commits, 21 July to 20 December 2026').bars(40, 74, [['July', 392, '392'], ['August', 485, '485'], ['September', 347, '347'], ['October', 134, '134'], ['November', 33, '33'], ['December', 295, '295, to the 20th']], { lw: 120, bw: 320, step: 40, size: 19, bh: 20, max: 485 })],
    [250, s => s.cap('On GitHub and crates.io, 20 December 2026').list(24, 84, ['21 tagged versions, each with release notes', 'No issues, no pull requests: direct commits', '6 workflows: push, nightly, three weekly, page', '14 crates on crates.io, at version 0.5.11'], 42, 20, 420).crab(486, 110, .6)],
    [230, s => {
      s.cap('Measured for this book at commit ae0e2b55');
      [['17', 'crates'], ['309,162', 'lines of Rust'], ['945', 'unit tests']].forEach(([n, u], i) => s.box(14 + i * 204, 70, 194, 96, C.rust, n, u, { size: 38, ss: 18, mid: 1 }));
      s.t(315, 204, 'Counted in a clone on 20 December 2026.', 19, { ...A, c: MUT, max: 600 });
    }],
  ]);
};
