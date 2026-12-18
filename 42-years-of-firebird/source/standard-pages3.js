// The pages of "Firebird vs PostgreSQL vs the SQL standard", third part: architecture, embedded use,
// WebAssembly builds, the next versions, and the closing table. Loaded by standard.js.
module.exports = ({ K, page, sheet, scene, mark, C, MUT, CODE, A, wrap, dash, pages }) => {
  const { T, at, p, line, el, R, wash, bird, db, doc, check, arrow, tone, shadow } = K;
  const frame = (s, x, y, w, h, c, t) => { s.a(shadow(x + w / 2, y + h + 3, w * .47, 5) + R(x, y, w, h, '#fbf4e3', 4) + `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="26" fill="${tone(c, .04)}"/>`); return s.t(x + 12, y + 19, t, 16, { c: '#fff', max: w - 20 }); };

  /* ---------- architecture ---------- */
  sheet('arch-server', 'Architecture: threads and processes',
    'Three drawings. First, Firebird in its default Super mode: one server process holding a thread for each connection and one shared page cache. Second, PostgreSQL: a postmaster process that starts one backend process for each connection, all sharing one buffer area, with background processes beside them. Third, a table comparing connections, caches and parallel work.',
    'How a server divides its work is outside the standard, and here the two differ at the root. Firebird 3.0 made one server program that runs in three modes. In Super, the default, there is one process: every connection is a thread in it and all share one page cache. SuperClassic is also one process with threads, but each connection has its own cache; Classic starts a separate process for each connection. PostgreSQL has one model: a supervisor, the postmaster, starts a new backend process for every connection, and the backends share a buffer area in shared memory. Beside them run background processes such as the checkpointer, the WAL writer and the autovacuum launcher. PostgreSQL can split one query across parallel workers; Firebird 5.0 runs backup, restore, sweep and index creation on several threads, but not queries. PostgreSQL 18 added asynchronous I/O. Making PostgreSQL itself multithreaded is being worked on, with the first patches under review for version 20.',
    ['rn3', 'rn5', 'fbconfm', 'pgconn', 'pgarch', 'pgres', 'pgpar', 'pgthreads', 'cfThr', 'book3'], [
      [260, s => {
        s.cap('Firebird, Super mode: one process, many threads');
        frame(s, 150, 62, 440, 190, C.fb, 'the firebird process');
        [0, 1, 2].forEach(i => s.box(20, 76 + i * 58, 96, 44, '#6a5a9a', 'client', '', { size: 17 }).arr(118, 98 + i * 58, 166, 112 + i * 42, '#4a3a34', 3).tag(170, 96 + i * 42, 130, 'thread', '#8a5a40', { size: 16, h: 30 }).arr(302, 112 + i * 42, 368, 150, '#4a3a34', 2.6));
        s.box(372, 106, 200, 84, C.fb, 'One page cache', 'shared by all connections', { size: 20, ss: 15 });
        s.t(370, 240, 'SuperClassic: a cache per connection. Classic: a process per connection.', 13.5, { ...A, c: MUT, max: 430 });
      }],
      [280, s => {
        s.cap('PostgreSQL: one process for each connection');
        s.box(150, 64, 150, 50, C.pg, 'postmaster', 'starts the others', { size: 18, ss: 14 });
        [0, 1, 2].forEach(i => s.box(20, 124 + i * 52, 96, 40, '#6a5a9a', 'client', '', { size: 17 }).arr(118, 144 + i * 52, 146, 144 + i * 52, '#4a3a34', 3).box(150, 124 + i * 52, 150, 40, '#4a7a9a', 'backend process', '', { size: 16 }).arr(302, 144 + i * 52, 346, 178, '#4a3a34', 2.6));
        s.box(350, 136, 250, 84, C.pg, 'Shared buffers', 'shared memory, used by every process', { size: 20, ss: 15 });
        ['checkpointer', 'WAL writer', 'autovacuum'].forEach((t, i) => s.tag(350 + i * 88, 70, 84, t, '#5f8a6a', { size: 13, h: 28 }));
        s.t(475, 250, 'background processes run beside the backends', 14, { ...A, c: MUT });
      }],
      [270, s => s.cap('Side by side').grid(56, [
        ['A connection is', '', '', 'A thread, by default; a process in Classic mode', '', 'Always a process'],
        ['The page cache', '', '', 'One per server in Super; one per connection otherwise', '', 'One, in shared memory'],
        ['Work in parallel', '', '', 'Backup, restore, sweep, index creation (5.0)', '', 'Queries; asynchronous I/O since 18'],
      ], { h0: 'Topic', pad: 8, fs: 15.5 })],
    ]);

  sheet('arch-storage', 'Architecture: files and durability',
    'Two drawings. First, a Firebird database as one file made of pages, next to a PostgreSQL cluster as a folder with a file for every table and index and a folder of write-ahead log files. Second, a table comparing the files on disk, page size, how each survives a crash, and replication.',
    'A Firebird database is one file. It can be split into several, which the manual calls an anachronism, and tablespaces, merged for Firebird 6 in October 2026, will let tables and indexes be placed in other files. The page size is chosen when the database is created: 4, 8, 16 or 32 kilobytes. A PostgreSQL cluster is a directory: each table and each index is a file of its own, cut into segments of one gigabyte, with tablespaces to place them elsewhere, and the block size of 8 kilobytes is fixed when the server is built. The two also survive a crash in different ways. PostgreSQL writes every change first to the write-ahead log and replays the log after a crash; the log also feeds its streaming replication. Firebird has no such log: it writes pages in an order that leaves the file consistent at every moment, a strategy called careful writes, and after a crash the versions written by unfinished transactions are simply never seen. Firebird 4.0 added replication built into the engine, which ships changed records.',
    ['fbdb', 'fbdisk', 'fbint', 'p8314', 'rn4', 'pgfiles', 'pgwal', 'pgprotorep', 'book3'], [
      [350, s => {
        s.cap('What is on the disk');
        s.t(160, 78, 'Firebird: one file', 18, { ...A, c: tone(C.fb, -.08) }).t(468, 78, 'PostgreSQL: a directory', 18, { ...A, c: tone(C.pg, -.08) }).a(line('M315 58V336', 1.6, '#b8a888'));
        s.a(shadow(160, 262, 100, 5) + R(60, 96, 200, 162, '#fffdf4', 3) + Array.from({ length: 12 }, (_, i) => R(72 + (i % 4) * 46, 132 + (i >> 2) * 40, 38, 30, i < 1 ? tone(C.fb, .2) : i < 7 ? '#f3e4c4' : '#e3e6ea', 2)).join(''));
        s.t(160, 120, 'employee.fdb', 17, { ...A, c: CODE }).t(160, 286, 'pages: header, data, indexes, all in one file', 14.5, { ...A, c: MUT }).t(160, 310, 'no write-ahead log', 16, A);
        const f = (x, y, t, c) => { s.a(at(x, y, .42, doc(46, 56, c))); s.t(x + 28, y + 16, t, 15, { c: CODE }); };
        s.t(340, 108, 'PGDATA/', 17, { c: CODE }).a(line('M352 114V282M352 136H366M352 222H366', 2, '#8a7a60'));
        s.t(370, 141, 'base/  ·  one file per table and index', 15); f(384, 152, '16384   a table', '#fffdf4'); f(384, 180, '16390   its index', '#fffdf4');
        s.t(370, 227, 'pg_wal/  ·  the write-ahead log', 15); f(384, 238, '000000010000000000000001', tone(C.pg, .3));
        s.t(468, 310, 'changes go to the log first', 16, A);
      }],
      [472, s => s.cap('Storage, side by side').grid(58, [
        ['A database on disk', '', '', 'One file; more are optional. Tablespaces are merged for 6', '', 'A directory; a file for each table and index; tablespaces'],
        ['Page size', '', '', '4, 8, 16 or 32 KB, chosen for each database', '', '8 KB, fixed when the server is built'],
        ['Surviving a crash', '', '', 'Careful writes: pages are written in a safe order. No log to replay', '', 'The write-ahead log is replayed'],
        ['Old row versions', '', '', 'In the same file, behind the newest; removed by garbage collection and sweep', '', 'In the table itself; removed by VACUUM'],
        ['Replication', '', '', 'Built in since 4.0: ships changed records', '', 'Streams the log, or decoded changes from it'],
      ], { h0: 'Topic', pad: 10, fs: 15.5 })],
    ]);

  sheet('embedded', 'Embedded: the engine inside your program',
    'Two drawings. First, a program with the Firebird client library and engine loaded inside it, reading the database file directly, next to a program that must reach PostgreSQL through a socket to a separate server. Second, a table comparing embedded use.',
    'Firebird can run without a server. Since 3.0 the engine is a library, and the client library loads it into the application’s own process when a connection string names a database file with no host. It is the same engine and the same file format as on a server, with the whole SQL language; nothing is installed and no process listens. An embedded connection skips the login, so whoever can open the file can read it. In Super mode the file is opened exclusively; in the other two modes several processes can share it. There is an embedded package for Android, and a build for iOS is planned. PostgreSQL has no embedded mode. Its client library only speaks the protocol, and the project’s own FAQ says that if the database has to run inside the application’s process PostgreSQL cannot be used, naming SQLite and Firebird as options. The nearest thing is postgres --single, a single-user mode meant for initialising a cluster and for recovery. That mode is, however, what PGlite is built on: the next page.',
    ['rn3', 'fbqsg', 'fbconfm', 'fbdl', 'fbroad', 'i7973', 'pgfaq', 'pgsingle', 'pgconn'], [
      [330, s => {
        s.cap('With and without a server');
        frame(s, 20, 62, 285, 180, C.fb, 'your program');
        s.tag(40, 104, 110, 'fbclient', '#8a5a40', { size: 16, h: 34 }).arr(152, 121, 176, 121, '#4a3a34', 3).tag(180, 104, 110, 'engine', C.fb, { size: 16, h: 34 }).arr(235, 142, 235, 170, '#4a3a34', 3).a(at(208, 176, 1, db(54, 52, C.fb)));
        s.t(110, 204, 'the database file,', 15, { ...A, c: MUT }).t(110, 222, 'opened directly', 15, { ...A, c: MUT });
        s.t(162, 270, 'Firebird: no server process at all', 17, { ...A, c: tone(C.fb, -.08) });
        frame(s, 325, 62, 130, 180, '#6a5a9a', 'your program');
        s.tag(340, 104, 100, 'libpq', '#4a7a9a', { size: 16, h: 34 }).arr(442, 121, 474, 121, '#4a3a34', 3).t(458, 146, 'socket', 13, { ...A, c: MUT });
        frame(s, 478, 62, 132, 180, C.pg, 'the server');
        s.tag(490, 104, 108, 'backend', C.pg, { size: 16, h: 34 }).arr(544, 142, 544, 170, '#4a3a34', 3).a(at(517, 176, 1, db(54, 52, C.pg)));
        s.t(468, 270, 'PostgreSQL: always a separate server', 17, { ...A, c: tone(C.pg, -.08) });
        s.t(315, 306, 'Embedding is outside the SQL standard.', 15, { ...A, c: MUT });
      }],
      [492, s => s.cap('Embedded use').grid(58, [
        ['An engine inside the application', '', 'yes', 'Yes, since 3.0: the same engine, loaded by the client library', 'no', 'No. The FAQ suggests SQLite or Firebird for this'],
        ['How it is chosen', '', '', 'A connection string with a file name and no host', '', 'Not applicable'],
        ['Login', '', '', 'None: access to the file is enough', '', 'Not applicable'],
        ['Several programs on one file', '', '', 'In SuperClassic and Classic modes; Super opens it exclusively', '', 'Not applicable'],
        ['Phones', '', '', 'An Android embedded package; iOS is planned', '', 'None'],
        ['Single-user mode', '', '', 'Not needed', '', 'postgres --single, for setup and recovery'],
      ], { h0: 'Topic', pad: 10, fs: 15.5 })],
    ]);

  sheet('wasm', 'In the browser: PGlite and firebird-wasm',
    'Two drawings. First, a browser tab holding a web page, a database engine compiled to WebAssembly and browser storage underneath, the same picture for both projects. Second, a table comparing PGlite and firebird-wasm: who makes them, which engine they contain, their state, size, storage, connections and extensions.',
    'Both engines have been compiled to WebAssembly, so a whole database can run inside a browser tab, in Node.js or at the edge, with no server. Neither build comes from the database project itself. PGlite comes from the ElectricSQL repository on GitHub; it compiles PostgreSQL with Emscripten and, because a WebAssembly program cannot start new processes, runs it in single-user mode, so it has one connection. Version 0.6 contains PostgreSQL 19.0, and its catalogue of loadable extensions includes pgvector and PostGIS. It is widely used, with more than sixteen thousand stars on GitHub. firebird-wasm, from the electric-firebird repository, is a much younger community project by the publisher of this book: the first release was in August 2026, and 1.0.0-rc.1 is from 13 December. It compiles the Firebird 6 master branch and uses the engine in its embedded form, which needs no process model to be changed; the browser stores the single database file page by page. It cannot load engine plugins, and offers functions written in JavaScript instead. What is said here about each project is what its own documentation says; none of it was measured for this book.',
    ['pglite', 'pgliteAbout', 'pgliteFs', 'pgliteExt', 'pgliteRel', 'efb', 'efbPort', 'efbBuilds', 'efbBrowser', 'book2'], [
      [250, s => {
        s.cap('The same shape for both');
        frame(s, 60, 62, 510, 160, '#6a5a9a', 'a browser tab, a Web Worker, or Node.js');
        s.box(80, 104, 140, 60, '#6a5a9a', 'your page', 'JavaScript', { size: 18, ss: 14 }).arr(222, 134, 250, 134, '#4a3a34', 3).box(254, 104, 150, 60, '#8a5a40', 'engine.wasm', 'the database engine', { size: 18, ss: 14 }).arr(406, 134, 434, 134, '#4a3a34', 3).box(438, 104, 116, 60, '#5f8a6a', 'storage', 'in the browser', { size: 18, ss: 13 });
        s.t(315, 200, 'No server, no network: SQL runs where the page runs.', 16, { ...A, c: MUT });
      }],
      [572, s => s.cap('Two projects, from their own documentation').grid(58, [
        ['Project', '', '', 'firebird-wasm: a community project with one maintainer', '', 'PGlite, from ElectricSQL; over 16,000 GitHub stars'],
        ['Engine inside', '', '', 'Firebird 6 master, in embedded form', '', 'PostgreSQL 19.0, in single-user mode'],
        ['State in December 2026', '', '', '1.0.0-rc.1, a release candidate', '', '0.6.3; its README says alpha'],
        ['Download size', '', '', 'About 3.1 MB gzipped', '', 'About 3 MB gzipped'],
        ['Storage in a browser', '', '', 'One database file, saved page by page: memory, IndexedDB, OPFS', '', 'A few hundred files: memory, IndexedDB, OPFS'],
        ['Connections', '', '', 'One engine, several transactions', '', 'One user, one connection'],
        ['Extensions', '', '', 'No engine plugins; functions in JavaScript', '', 'Loadable: pgvector, PostGIS and others'],
        ['Licence', '', '', 'Apache 2.0', '', 'Apache 2.0 or PostgreSQL'],
      ], { h0: 'Topic', pad: 14, fs: 15.5 })],
    ]);

  /* ---------- next versions ---------- */
  const state = (s, x, y, w, t, c, items, size = 16) => { s.tag(x, y, w, t, c, { size: 16, h: 30 }); let yy = y + 54; items.forEach(it => { s.para(x + 6, yy, '· ' + it, w - 10, size); yy = s.y + size * 1.36; }); if (yy - size > s.limit) K.warnings.push(`state list "${t}" too long: ${Math.round(yy)}`); return s; };
  sheet('next-firebird', 'Next: Firebird 6',
    'Two drawings. First, a line with three points: alpha in the fourth quarter of 2026, in progress; beta in the second quarter of 2027; final release in the fourth quarter of 2027. Second, four lists of standard-related features: merged, in review, open pull requests, and not planned.',
    'Firebird 6 is where most of the gaps in this book close. The roadmap, last updated in October 2026, puts the alpha in the fourth quarter of 2026, the beta in the second quarter of 2027 and the final release in the fourth; only what is finished before the beta goes in. Already merged, and marked with a 6 on the earlier pages: schemas, tablespaces, LISTAGG, ANY_VALUE, GREATEST and LEAST, CALL, named arguments, GROUPS frames and EXCLUDE, CREATE TABLE AS, local temporary tables, and a VARCHAR without a length. Three large items are in review: SQL-compliant JSON functions, a ROW data type, and external data management after SQL/MED. Two more exist as open pull requests without a place on the roadmap: GROUPING SETS with ROLLUP and CUBE, and TLS for the wire protocol. TRUNCATE is waiting for its pull request. Not planned at all, as far as the roadmap and the tracker show: INTERSECT and EXCEPT, for which only a request exists, property graphs, row pattern recognition, temporal tables, a JSON data type and INFORMATION_SCHEMA.',
    ['fbroad', 'sqlx', 'mSchemas', 'p8314', 'mListagg', 'mCall', 'p9062', 'p9177', 'p8759', 'p9029', 'p9442', 'i1194', 'book3'], [
      [200, s => {
        s.cap('The schedule on the roadmap');
        s.a(line('M60 120H570', 4, '#8a7a60') + el(110, 120, 13, 13, C.part) + el(315, 120, 13, 13, '#9a9288') + el(520, 120, 13, 13, '#9a9288'));
        [['Alpha', 'Q4 2026, in progress', 110], ['Beta', 'Q2 2027', 315], ['Final release', 'Q4 2027', 520]].forEach(([t, d, x]) => s.t(x, 94, t, 20, A).t(x, 156, d, 16, { ...A, c: MUT }));
        s.t(315, 184, 'What is finished before the beta goes into 6.0.', 15, { ...A, c: MUT });
      }],
      [622, s => {
        s.cap('Standard features, by state'); s.limit = 616;
        state(s, 20, 62, 285, 'Merged into master', C.six, ['Schemas, with a search path', 'Tablespaces', 'LISTAGG and ANY_VALUE', 'GREATEST and LEAST', 'CALL and named arguments', 'GROUPS frames and EXCLUDE', 'CREATE TABLE AS', 'Local temporary tables', 'VARCHAR without a length', 'Underscores in numbers: 1_000_000']);
        state(s, 325, 62, 285, 'In review, on the roadmap', C.part, ['SQL-compliant JSON functions', 'A ROW data type', 'External data management, after SQL/MED']);
        state(s, 325, 230, 285, 'Open pull requests, not on the roadmap', '#4a7a9a', ['GROUPING SETS, ROLLUP, CUBE', 'TLS for the wire protocol']);
        state(s, 325, 352, 285, 'Not planned', C.no, ['INTERSECT and EXCEPT: a request only', 'Property graph queries', 'Row pattern recognition', 'Temporal tables', 'A JSON data type', 'INFORMATION_SCHEMA']);
        s.t(162, 400, 'These carry a teal 6', 15, { ...A, c: MUT }).t(162, 418, 'on the earlier pages.', 15, { ...A, c: MUT }).bird(104, 440, .56, 'down');
      }],
    ]);

  sheet('next-postgres', 'Next: PostgreSQL 20',
    'Two drawings. First, a line with three points: PostgreSQL 19 released on 19 November 2026, the last commitfest for version 20 in March 2027, and the release planned for September 2027. Second, four lists of standard-related features: committed for 20, under review, reverted, and still unsupported with no patch.',
    'PostgreSQL releases every year, and version 20 is planned for September 2027; the last round of patch review for it is in March. So far one standard feature is committed for 20: the PLAN clause of JSON_TABLE, which removes two entries from the manual’s list of unsupported features. Under review, and not certain to make it, are row pattern recognition, a patch now several years old; UPDATE and DELETE … FOR PORTION OF, re-proposed after being reverted from 19 over a problem under READ COMMITTED; JSON_TRANSFORM; and the first building blocks of a multithreaded server. Property graph queries are the open question. They were reverted from 19 in September 2026 because of concerns about design issues, and no new patch has been submitted for 20 yet. Still unsupported, with no patch found in the review queue: LISTAGG, system-versioned tables, the standard’s JSON type and its dot notation. Set against the Firebird 6 page, the two are converging: after both releases they will share schemas, MERGE, window frames in full, and most of SQL/JSON, and will still differ on INTERSECT, on LISTAGG, and on every procedural detail.',
    ['pgroad', 'pg19', 'pgdevuns', 'planCommit', 'cfRpr', 'cfFpo', 'fpoRevert', 'cfJt', 'cfThr', 'pgthreads', 'pgqRevert', 'pgqThread', 'cfPgq'], [
      [200, s => {
        s.cap('The schedule');
        s.a(line('M60 120H570', 4, '#8a7a60') + el(110, 120, 13, 13, C.yes) + el(315, 120, 13, 13, '#9a9288') + el(505, 120, 13, 13, '#9a9288'));
        [['PostgreSQL 19', 'released 19 November 2026', 110], ['Last commitfest for 20', 'March 2027', 315], ['PostgreSQL 20', 'planned for September 2027', 505]].forEach(([t, d, x]) => s.t(x, 94, t, 19, A).t(x, 156, d, 16, { ...A, c: MUT }));
        s.t(315, 184, 'A patch must be committed by the spring to be in the autumn release.', 15, { ...A, c: MUT });
      }],
      [622, s => {
        s.cap('Standard features, by state'); s.limit = 616;
        state(s, 20, 62, 285, 'Committed for 20', C.yes, ['The PLAN clause of JSON_TABLE']);
        state(s, 20, 170, 285, 'Under review', C.part, ['Row pattern recognition', 'UPDATE and DELETE … FOR PORTION OF, proposed again', 'JSON_TRANSFORM', 'Groundwork for a multithreaded server']);
        state(s, 325, 62, 285, 'Reverted from 19, not yet proposed again', '#4a7a9a', ['Property graph queries, SQL/PGQ']);
        state(s, 325, 170, 285, 'Unsupported, no patch in the queue', C.no, ['LISTAGG', 'System-versioned tables', 'The standard’s JSON type', 'Dot notation for JSON']);
        s.a(dash('M20 404H610', '#b8a888', 1.6)).t(315, 436, 'After Firebird 6 and PostgreSQL 20', 20, A);
        s.box(20, 456, 285, 130, C.yes, 'Shared by then', 'Schemas, MERGE, full window frames, CALL, ANY_VALUE, local temporary tables; JSON functions if Firebird’s review finishes', { size: 19, ss: 15 });
        s.box(325, 456, 285, 130, C.no, 'Still different', 'INTERSECT and EXCEPT, LISTAGG, INTERVAL, DECFLOAT, statement triggers, packages, and both procedural languages', { size: 19, ss: 15 });
      }],
    ]);

  /* ---------- at a glance ---------- */
  sheet('glance', 'At a glance',
    'One table of twenty-six rows with a mark for Firebird and a mark for PostgreSQL in each. Firebird leads on DECFLOAT, time zones kept with the value, global temporary tables, packages and the embedded engine; PostgreSQL leads on INTERVAL, JSON, schemas, INTERSECT and EXCEPT, GROUPING SETS, statement triggers, isolation level names, SQL/MED and TLS. Neither has property graphs or row pattern recognition.',
    'The whole book in one table. Counting marks would mislead, because the rows are not equally important, but the shape is clear. PostgreSQL covers more of the standard’s query language and has what Firebird 5 most visibly lacks: schemas, JSON, INTERSECT and EXCEPT, GROUPING SETS, INTERVAL, statement-level triggers. Firebird follows the standard more closely in several places where PostgreSQL went its own way early: DECFLOAT, time zones kept with the value, global temporary tables, NEXT VALUE FOR, BINARY and VARBINARY, and LISTAGG once Firebird 6 is out. Both wrote their own procedural language instead of SQL/PSM, both speak a protocol of their own, and neither has property graphs or row pattern recognition. Outside the standard, Firebird can run inside an application and PostgreSQL cannot, while PostgreSQL has TLS, foreign data and a far larger set of extensions. Firebird 6 will close the schema gap and several smaller ones.',
    ['fbref', 'rn5', 'sqlx', 'fbroad', 'pgfeat', 'pgsup', 'pguns', 'pg19', 'modern', 'book1', 'book2', 'book3'], [
      [834, s => s.cap('Twenty-six rows from this book').grid(58, [
        ['BOOLEAN', '', 'yes', 'Since 3.0', 'yes', 'Yes'],
        ['DECFLOAT', '', 'yes', 'Since 4.0', 'no', 'Unsupported'],
        ['INTERVAL', '', 'no', 'No such type', 'yes', 'Yes'],
        ['Time zone kept with the value', '', 'yes', 'Since 4.0', 'part', 'Converted to UTC'],
        ['Arrays', '', 'part', 'An old column type', 'part', 'Yes, with own rules'],
        ['JSON', '', 'no', 'In review for 6', 'yes', 'Most of SQL/JSON'],
        ['Schemas', '', 'six', 'Merged for 6', 'yes', 'Yes'],
        ['Identity and generated columns', '', 'yes', 'Yes', 'yes', 'Yes'],
        ['Global temporary tables', '', 'yes', 'As in the standard', 'part', 'Per session only'],
        ['Window functions', '', 'yes', 'Since 3.0', 'yes', 'Since 8.4'],
        ['WITH RECURSIVE', '', 'yes', 'Since 2.1', 'yes', 'Since 8.4'],
        ['MERGE', '', 'yes', 'Since 2.1', 'yes', 'Since 15'],
        ['FETCH FIRST, OFFSET', '', 'yes', 'Since 3.0', 'yes', 'Since 8.4'],
        ['INTERSECT, EXCEPT', '', 'no', 'UNION only', 'yes', 'Yes'],
        ['GROUPING SETS, ROLLUP', '', 'no', 'Pull request open', 'yes', 'Since 9.5'],
        ['LISTAGG', '', 'six', 'LIST() until 6', 'ext', 'string_agg()'],
        ['SQL/PSM', '', 'ext', 'PSQL instead', 'ext', 'PL/pgSQL instead'],
        ['Packages or modules', '', 'ext', 'Packages', 'no', 'None'],
        ['Statement-level triggers', '', 'no', 'Row level only', 'yes', 'Yes'],
        ['The four isolation level names', '', 'part', 'Two of them', 'yes', 'All four'],
        ['SKIP LOCKED', '', 'ext', 'Since 5.0', 'ext', 'Since 9.5'],
        ['SQL/MED, foreign tables', '', 'no', 'In review for 6', 'part', 'Since 9.1'],
        ['Property graph queries', '', 'no', 'Not planned', 'no', 'Reverted from 19'],
        ['Row pattern recognition', '', 'no', 'Not planned', 'no', 'A patch, for 20'],
        ['An engine inside the application', '', 'yes', 'Embedded mode', 'no', 'Server only'],
        ['TLS on the wire', '', 'no', 'Pull request open', 'yes', 'Yes'],
      ], { h0: 'Feature', pad: 6.5, fs: 15.5, w0: 250 }), 1],
    ]);
};
