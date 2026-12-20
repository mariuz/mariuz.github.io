// Firebird and Python in 2026, pages 8 to 15: firebirdsql, the comparison of the two drivers, the versions they support, SQLAlchemy.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo, M }) => {

/* ---------- firebirdsql ---------- */
sheet('pure', 'firebirdsql: pure Python',
  'Two drawings. First, a table of facts about firebirdsql: its repository, author, licence, latest version, Python and Firebird versions, what it needs and its first release. Second, a list of what it can do, with green ticks: asyncio, wire encryption and compression in Python, the Firebird 4 types, arrays, events and services; and two rings for what it does not have: an embedded mode and scrollable cursors.',
  'firebirdsql is the driver that needs nothing but Python. Its README puts it in one line: “Written in pure Python : no C compiler needed or fbclient library”. The author is Hajime Nakagami, who has also written Firebird drivers for Go, Rust, Elixir, Erlang and Julia; the Python one is the oldest, first uploaded to PyPI on 26 September 2010, with 76 releases since. The repository is called pyfirebirdsql, the package firebirdsql. It is under the BSD 2-clause licence. Its README says it works on Python 3.10 and newer and supports Firebird 2.5 and newer; the tests run on Python 3.10 to 3.15 against Firebird 2.5 in two server modes, 3, 4 and 5. The package declares no dependencies at all. Two optional packages change what it does when they are present: pycryptodome, whose ciphers written in C replace the Python ones for wire encryption, and passlib, needed only for the old Legacy_Auth passwords. Because everything is written by hand, the list of features is the list of what has been written. Authentication is Srp256 by default, with Srp and Legacy_Auth behind it. Wire encryption knows ChaCha64, ChaCha and Arc4. Firebird 4’s INT128, DECFLOAT and time zone types are decoded in Python, the zones with the standard library’s zoneinfo. There is an event conduit and a services module with backup, restore, trace and statistics. And there is something the official driver does not have: an asyncio interface, firebirdsql.aio, with a connection pool. Missing by design is an embedded mode. Not found in the source is any scrollable cursor. Each upload to PyPI is a source archive only; a request to publish a wheel (#126) is open.',
  ['pfs', 'pfsReadme', 'pfsProj', 'pyPfs', 'pfsCi', 'pfsWire', 'pfsCore', 'pfsConsts', 'pfsTz', 'pfsAio', 'pfsSvc', 'pfs126'], [
    [412, s => s.cap('In short').grid(15, 60, 600, [0, 170], ['', 'nakagami/pyfirebirdsql'], [
      ['Package', 'firebirdsql; import firebirdsql'],
      ['Author', 'Hajime Nakagami'],
      ['Licence', 'BSD 2-clause'],
      ['Latest release', '1.5.1 of 9 November 2026'],
      ['Python', '3.10 or newer, by the README; tested to 3.15'],
      ['Firebird', '2.5 or newer; tested with 2.5, 3, 4 and 5'],
      ['Needs', 'nothing; pycryptodome and passlib are optional'],
      ['First release', '0.1.0 of 26 September 2010; 76 versions since']], { size: 18, pad: 9 })],
    [410, s => {
      s.cap('What is written into it');
      s.list(24, 86, ['asyncio: firebirdsql.aio, with a pool', 'Srp256, Srp and Legacy_Auth', 'Wire encryption: ChaCha64, ChaCha, Arc4', 'Wire compression with zlib, new in 2026', 'INT128, DECFLOAT, time zones, arrays', 'Events, and services: backup, restore, trace'], 37, 19, 400, D.ok);
      s.dots(24, 318, ['No embedded mode: there is no engine in it', 'No scrollable cursor found in the source'], 37, 19, 400, D.open);
      s.logo('py', 452, 96, 46).t(529, 170, 'only Python', 18, { ...A, c: MUT });
    }, 1],
  ]);

sheet('pure-year', 'firebirdsql in 2026',
  'Two drawings. First, a dated list of the eight releases from 1.4.2 on 25 January to 1.5.1 on 9 November. Second, a bar chart of commits on master in each month of 2026.',
  'Eight releases in a year is the most of any package in this book, and they tell a story in three parts. The first part is asyncio. In January a user reported that firebirdsql.aio was “not fully async”: sending data blocked the event loop (#127). Version 1.4.2, on 25 January, carries the answer, a non-blocking socket stream contributed by attid in pull request #128. The second part is April: 1.4.3 adds wire compression, which a user had asked for in issue #119, and 1.4.4 and 1.4.5 follow within a day with changes “for sqlalchemy dialect”, the first sign of the dialect that appears in May. Version 1.4.6, on 2 May, repairs fetching of very wide rows under asyncio and makes fetchone() return a tuple. The third part is autumn, and it is the largest. Version 1.4.7, on 30 September, honours cursor.arraysize as a hint for how many rows to fetch per round trip, adds a readonly argument to connect() and ships type hints with a py.typed marker. Version 1.5.0, on 25 October, adds the array type, the Batch Execution API of Firebird 4 inside executemany, statement timeouts, and a faster way of parsing rows; it also closes a leak of cursors and statements on long-running connections, issue #111, filed under the title “DB crash on Memory Full”. Version 1.5.1, on 9 November, fixes what 1.5.0 broke and is mostly about speed: faster ChaCha20 and Arc4 in Python, faster DECFLOAT decoding, faster BLOB reads, fewer round trips per statement. The repository has no GitHub releases, only tags, and the changelog is a file in the documentation folder.',
  ['pfsLog', 'pfsTags', 'pyPfs', 'pfs127', 'pfs128', 'pfs119', 'pfs129', 'pfs134', 'pfsBatch', 'pfs111', 'pfsCommits'], [
    [440, s => s.cap('Eight releases').tl(20, 58, [
      ['25 Jan', '1.4.2: the asyncio interface no longer blocks on send', '#127', D.ok],
      ['11 Apr', '1.4.3: wire compression', '#129', D.ok],
      ['11 Apr', '1.4.4, and 1.4.5 the next day: changes for a SQLAlchemy dialect', 'tags', D.ok],
      ['2 May', '1.4.6: wide rows under asyncio; fetchone() returns a tuple', '#132', D.ok],
      ['30 Sep', '1.4.7: arraysize honoured, readonly connections, type hints', '#134', D.ok],
      ['25 Oct', '1.5.0: arrays, the batch API, statement timeouts', '8954365', D.ok],
      ['9 Nov', '1.5.1: regressions of 1.5.0 fixed; faster ciphers, DECFLOAT and BLOBs', '#144', D.ok]], { tw: 84, max: 392, c: D.pure, gap: 11 })],
    [382, s => s.cap('Commits on master, month by month').bars(24, 64, M.pfs, { lw: 120, bw: 330, step: 25, size: 17, bh: 15, c: D.pure }), 1],
  ]);

sheet('pure-new', 'Async, compression, batch',
  'Two drawings. First, a short asyncio program that connects with firebirdsql.aio, runs a query and prints the rows. Second, three plaques: wire compression since 1.4.3, the batch API since 1.5.0, and statement timeouts since 1.5.0, each with the argument that switches it on.',
  'Three of the year’s additions to firebirdsql deserve a closer look, because they are the ones people ask a Firebird driver about. The asyncio interface is older than 2026: the changelog calls it “experimental” in version 1.3.0, of August 2024. What changed this year is that it became really asynchronous. Until 1.4.2 a large send could hold up the event loop; since then the socket is non-blocking, and later releases fixed its handling of wide rows, large BLOB parameters and prepared statements that run twice. Wire compression is new. It is off unless asked for, with wire_compress=True in connect(), it uses zlib from the standard library, and it is offered to the server only for protocol versions 13 and higher, which means Firebird 3 and newer. The first version, 1.4.3, had a flaw that 1.5.1 repaired under the plain title “Fix wire compression”, so 1.5.1 is the version to use it with. The batch interface is the newest. Firebird 4 lets a client send many rows of parameters for one statement in a single message; since 1.5.0 executemany() does that by itself when the server speaks a new enough protocol, and falls back to one execute per row when it does not. With it came statement timeouts: a statement_timeout argument for the connection, and a timeout argument on cursor() and execute(). One limit is worth knowing. The source offers the server protocol versions 10 to 17 and has no constant for 18 or 19, so what Firebird 5 added to the protocol after version 17 is not used, though the driver is tested against Firebird 5 and connects to it.',
  ['pfsReadme', 'pfsLog', 'pfsAio', 'pfs127', 'pfs128', 'pfsStream', 'pfs129', 'pfsBatch', 'pfsWire', 'pfsConsts', 'pfsCore', 'pfsBeyond'], [
    [400, s => {
      s.cap('asyncio, as the README shows it');
      s.a(shadow(315, 372, 280, 5) + R(20, 60, 590, 310, '#fffdf4', 4) + R(20, 60, 590, 28, D.pure, 4));
      s.t(34, 80, 'example.py', 16, { c: '#fff' });
      ['import asyncio', 'import firebirdsql', '', 'async def conn_example():', '    conn = await firebirdsql.aio.connect(', '        host="localhost", database="/foo/bar.fdb",', '        port=3050, user="alice", password="secret")', '    cur = conn.cursor()', '    await cur.execute("select * from baz")', '    print(await cur.fetchall())', '', 'asyncio.run(conn_example())'].forEach((l, i) => l && s.t(34, 112 + i * 22.5, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), 17, { c: CODE, max: 560 }));
    }],
    [422, s => {
      s.cap('Three switches, all new in 2026');
      s.box(20, 62, 590, 96, D.pure, 'wire_compress=True', 'zlib compression of the connection, for Firebird 3 and newer; added in 1.4.3, repaired in 1.5.1', { size: 22, ss: 17 });
      s.box(20, 172, 590, 96, D.pure, 'executemany()', 'uses the Batch Execution API of Firebird 4 since 1.5.0: many rows in one message', { size: 22, ss: 17 });
      s.box(20, 282, 590, 96, D.pure, 'statement_timeout, timeout=', 'a time limit for statements, per connection, per cursor or per call, since 1.5.0', { size: 22, ss: 17 });
    }, 1],
  ]);

/* ---------- comparison ---------- */
sheet('compare', 'The two drivers, side by side',
  'One table across the page with fourteen rows comparing firebird-driver 2.1.2 and firebirdsql 1.5.1: client library, embedded, protocol versions, authentication, wire encryption, wire compression, INT128 and DECFLOAT, time zones, asyncio, batch, scrollable cursors, events and services, type hints and licence.',
  'This table sets the two drivers against each other as they stood on 20 December 2026, firebird-driver at 2.1.2 and firebirdsql at 1.5.1, from their source and documentation. Where the official driver says “by fbclient”, the feature belongs to Firebird’s client library and comes in the version of the library that is installed: the driver passes configuration to it and reads back the result, for instance with is_encrypted() and is_compressed() on a connection, but it has no code of its own for ciphers or compression, and its user guide has no page on them. Where firebirdsql names things, they are the things written in its own code. The rows that differ most are four. Embedded: only the official driver can run the engine in the process. Asyncio: only firebirdsql has it. Batch: firebirdsql’s executemany() uses Firebird 4’s batch interface since October, while the official driver has the low-level wrapper but loops in executemany(). Scrollable cursors: only the official driver. In the rows on data types, events and services the two are level, each in its own way: for time zones one uses python-dateutil and the other the standard library’s zoneinfo. Neither driver’s documentation claims support for Firebird 6; page 13 has what exists. Nothing here was measured or run. Speed is not in the table: page 14 has it, measured for this book with fbadmin’s benchmark script.',
  ['drvReadme', 'drvApi', 'drvConfig', 'drvCore', 'drvIface', 'drvData', 'drvDbapi', 'drvSvc', 'drvEvents', 'pfsReadme', 'pfsWire', 'pfsCore', 'pfsConsts', 'pfsStream', 'pfsTz', 'pfsAio', 'pfsSvc', 'pfsProj'], [
    [834, s => s.cap('Read from source and documentation on 20 December 2026').grid(15, 58, 600, [0, 164, 384], ['', 'firebird-driver 2.1.2', 'firebirdsql 1.5.1'], [
      ['Client library', 'required: fbclient, loaded with ctypes', 'none'],
      ['Embedded engine', 'yes; also from the firebird-embedded wheels', 'no'],
      ['Protocol versions', 'those of the installed fbclient', '10 to 17, in its own code'],
      ['Authentication', 'by fbclient and its plugins', 'Srp256, Srp; Legacy_Auth with passlib'],
      ['Wire encryption', 'by fbclient', 'ChaCha64, ChaCha, Arc4, in Python or with pycryptodome'],
      ['Wire compression', 'by fbclient', 'zlib, off by default; since 1.4.3'],
      ['INT128, DECFLOAT', 'yes, as decimal.Decimal', 'yes'],
      ['Time zones', 'yes, with python-dateutil', 'yes, with zoneinfo'],
      ['asyncio', 'no', 'yes: firebirdsql.aio, with a pool'],
      ['Batch (Firebird 4)', 'low-level wrapper only; executemany loops', 'inside executemany, since 1.5.0'],
      ['Scrollable cursors', 'yes', 'none found'],
      ['Events, services', 'yes, both', 'yes, both'],
      ['Type hints', 'inline; no py.typed file found', 'yes, with py.typed, since 1.4.7'],
      ['Licence', 'MIT', 'BSD 2-clause']], { size: 17, pad: 10.5, hh: 34, cc: { 1: K.INK, 2: K.INK } })],
  ]);

sheet('choose', 'Which one, when',
  'Two columns of plaques. On the left, under firebird-driver, four reasons to take it: you need the embedded engine, you want what the Firebird Project itself ships and tests, you use SQLAlchemy or Django today, or you need scrollable cursors. On the right, under firebirdsql, four reasons: nothing can be installed beside Python, you need asyncio, you still run Firebird 2.5, or you want batch inserts through executemany. Below them a line of what both share.',
  'A fair comparison has to start from what each approach costs. The native road gives the official driver the whole client library for nothing: when Firebird adds a protocol version, a cipher or an authentication plugin, a new fbclient brings it and the driver need not change. It also gives embedded use, which no pure driver can. The cost is deployment. fbclient is a compiled library that must match the machine, and until this year that meant installing Firebird or copying files by hand; the firebird-embedded wheels of October are the first answer to that from inside PyPI, for the embedded engine. A second cost showed in this year’s issue list: a mistake at the border between Python and C is a segmentation fault, not an exception, and three of the year’s reports are of that kind (#65, #69, #77). The pure road turns both around. Deployment is one pip install on anything that runs Python, containers and unusual processors included, and a mistake is a Python traceback. But each feature exists only once somebody has written it: wire compression, which the server has offered since Firebird 3, arrived in firebirdsql only in 2026, and the protocol versions above 17 are not there yet. Speed is the usual worry about pure Python, and the author spent the autumn on it; page 14 has measurements. The frameworks have mostly chosen the official driver: sqlalchemy-firebird and django-firebird both sit on it, and firebirdsql got a SQLAlchemy dialect of its own only in May. So the short advice is the dull one. If you need embedded, scrollable cursors, Django or the long-standing SQLAlchemy dialect, take firebird-driver. If you cannot install a native library, need asyncio, or still talk to Firebird 2.5, take firebirdsql. Both are alive, which was the real news of 2026.',
  ['drvReadme', 'pfsReadme', 'emb', 'pyEmb', 'drv65', 'drv69', 'drv77', 'pfs129', 'pfsConsts', 'saReadme', 'djReadme', 'saSql', 'pfsCi'], [
    [640, s => {
      s.cap('Reasons to pick one or the other');
      s.tag(20, 60, 290, 'firebird-driver', D.nat, { h: 40, size: 22 }).tag(320, 60, 290, 'firebirdsql', D.pure, { h: 40, size: 22 });
      [['Embedded', 'the engine inside your process, no server'], ['The project’s own', 'published by the Firebird Project, sponsored by IBPhoenix'], ['The frameworks', 'sqlalchemy-firebird and django-firebird are built on it'], ['Scrollable cursors', 'first, last, prior, absolute, relative']].forEach(([t, d], i) => s.box(20, 114 + i * 128, 290, 114, D.nat, t, d, { size: 21, ss: 16 }));
      [['Nothing to install', 'one pip install; no fbclient, no compiler'], ['asyncio', 'firebirdsql.aio, non-blocking since 1.4.2'], ['Firebird 2.5', 'still tested, in two server modes'], ['Batch inserts', 'executemany uses the Firebird 4 batch API']].forEach(([t, d], i) => s.box(320, 114 + i * 128, 290, 114, D.pure, t, d, { size: 21, ss: 16 }));
    }],
    [182, s => s.cap('What both give you').list(24, 84, ['PEP 249 with question mark parameters', 'Firebird 3, 4 and 5; INT128, DECFLOAT, time zones', 'Events and the services: backup, restore, trace'], 34, 19, 560, D.ok), 1],
  ]);

/* ---------- versions ---------- */
sheet('versions', 'Which versions go together',
  'Two drawings. First, a table of seven packages with the Python versions and Firebird versions each supports. Second, a list of what exists for Firebird 6 in each project: trace plugins in firebird-driver, two open pull requests in pyfirebirdsql, an informational test run in django-firebird, and nothing in sqlalchemy-firebird.',
  'Python 3.11 is the floor of 2026. firebird-driver has required it since version 2.0, and this year the packages above it followed: sqlalchemy-firebird 2.2.0 raised its minimum to 3.11 “because firebird-driver 2.0.3 requires it”, django-firebird 5.0 starts at 3.11 and 5.1 at 3.12. firebirdsql goes one lower, 3.10, by its README; its package metadata declares no minimum. At the top, both drivers already test on Python 3.15. On the Firebird side the line runs through version 3. Everything built on the official driver needs Firebird 3 or newer, because the driver uses the API that came with 3. Firebird 2.5 is left to firebirdsql, which still tests against it, and to the legacy fdb. This year two packages dropped it: sqlalchemy-firebird 2.2.0 removed its fdb and Firebird 2.5 code, and django-firebird moved from fdb to firebird-driver. Firebird 6 is not released, and no package here claims to support it. What exists is small and specific. firebird-driver 2.1.0 can choose trace plugins on a Firebird 6 server. In pyfirebirdsql two pull requests from October are open, one for a “string right truncation” error on CHARACTER SET NONE columns with a 6.0 snapshot; a third, to add the snapshot to the tests, was closed unmerged with the remark that Firebird 6 is not released yet. django-firebird runs its tests against a Firebird 6 snapshot as an informational target that cannot fail the build, and its 5.0.4 and 5.1 carry a collation fix for it. Those pull requests and that backend work are by mariuz, the publisher of this site. sqlalchemy-firebird tests Firebird 3.0.14, 4.0.7 and 5.0.4, and not 6.',
  ['drvProj', 'drvReadme', 'pfsReadme', 'pfsCi', 'pfsProj', 'saReadme', 'saProj', 'saCi', 'saCommits', 'djReadme', 'djLog50', 'djLog51', 'fdbReadme', 'saSql', 'drv68', 'pfs142', 'pfs153', 'pfs154'], [
    [470, s => s.cap('Python and Firebird, package by package').grid(15, 60, 600, [0, 226, 372], ['Package', 'Python', 'Firebird'], [
      ['firebird-driver 2.1.2', '3.11 and newer', '3, 4, 5'],
      ['firebirdsql 1.5.1', '3.10 and newer', '2.5, 3, 4, 5'],
      ['sqlalchemy-firebird 2.2.0', '3.11 and newer', '3, 4, 5; SQLAlchemy 2.0+'],
      ['django-firebird 5.1.1', '3.12 and newer', '3, 4, 5; Django 6.1'],
      ['django-firebird 5.0.4', '3.11 and newer', '3, 4, 5; Django 5.2'],
      ['sqlalchemy-firebirdsql 0.3.0', '3.11 and newer', '4 and newer'],
      ['fdb 2.0.4', '2.7, and 3.4 and newer', '2.5; 3 in part; not 4']], { size: 17.5, pad: 14, marks: [D.nat, D.pure, D.sa, D.dj, D.dj, D.pure, D.grey] })],
    [352, s => {
      s.cap('Firebird 6: what exists, and no more');
      s.tl(20, 62, [
        ['driver', 'Trace session plugins, in 2.1.0', '#68', D.nat],
        ['firebirdsql', 'Two open pull requests; not in the tests', '#142', D.open],
        ['Django', 'A snapshot in CI, informational; a collation fix', '5.0.4', D.dj],
        ['SQLAlchemy', 'Not in the tests of sqlalchemy-firebird', 'CI', D.grey]], { tw: 100, max: 380, c: D.nat, gap: 14 });
      s.t(24, 270, 'Firebird 6 was not released on 20 December 2026.', 18, { max: 440 }).t(24, 296, 'No package states that it supports it; see pages 15 and 16.', 18, { c: MUT, max: 440 });
      s.logo('fb', 500, 236, 96);
    }, 1],
  ]);

/* ---------- fbadmin ---------- */
sheet('fbadmin', 'fbadmin: one program, both drivers',
  'Two drawings. First, a diagram of fbadmin: a browser page at the top talks JSON over HTTP to the fbadmin backend in Python, which reaches Firebird by two paths, firebird-driver with the client library fbclient on the left and firebirdsql on the right; both end at a Firebird server, and the left path also reaches the embedded engine for local database files. Second, a list of six groups of features in release 2.6.0.',
  'fbadmin is the one program found that uses both drivers at once and publishes what it learned from doing so. It is a web administration tool for Firebird modelled on pgAdmin: a Python backend built on FastAPI that serves a page written in React and TypeScript, with an object explorer, DDL for every object, a Query Tool, an editable data grid, monitoring, backup and restore. Its repository was created on 18 October 2026, and by 16 December it had twelve tagged releases, 1.0.0 to 2.6.0, eleven of them on PyPI. The package there is called firebird-admin, because the name fbadmin belongs to an unrelated project. The first version spoke to servers through firebirdsql, so that nothing but Python had to be installed. Release 2.1.0 of 24 October made firebird-driver the default where it can be used, behind an adapter, native.py, that gives the rest of the program the same small DB-API surface, the same exception classes and the same values: CHAR without trailing blanks, INT128 without a scale as an int. The setting Automatic takes the native driver when four things hold: the package can be imported, a client library loads, that library is from Firebird 4 or newer, and it can load ICU for time zone names. Otherwise fbadmin uses firebirdsql. If the client library fails at run time for a reason that is not a Firebird error, that one connection is made with firebirdsql instead; a wrong password never causes a switch. Two things do not follow the setting: the event monitor always uses firebirdsql, because fbadmin speaks the protocol of the auxiliary port itself on that driver’s socket, and local database files in the desktop app always use the native driver, since only fbclient can run the engine inside the process. A test runs the same queries through both drivers on Firebird 3, 4, 5 and a snapshot of 6 and requires identical JSON. A disclosure: fbadmin is a project of mariuz, who also publishes this book, and 239 of the 241 commits in its repository are by Claude, an AI model.',
  ['fba', 'fbaReadme', 'fbaArch', 'fbaDrivers', 'fbaNotes21', 'fbaRel', 'fbaPypi', 'fbaProj', 'fbaGraph', 'fbaCommits'], [
    [470, s => {
      s.cap('How fbadmin is built');
      s.box(130, 56, 370, 56, D.py, 'The browser', 'React and TypeScript: tree, Query Tool, data grid', { size: 21, ss: 16 });
      s.arr(315, 114, 315, 140).t(330, 133, 'JSON over HTTP', 16, { c: MUT, max: 200 });
      s.box(130, 144, 370, 56, D.who, 'fbadmin', 'Python and FastAPI: catalog, queries, services, jobs', { size: 21, ss: 16 });
      s.arr(220, 202, 160, 226).arr(410, 202, 470, 226);
      s.box(20, 230, 280, 62, D.nat, 'firebird-driver', 'through the adapter native.py', { size: 21, ss: 16 });
      s.box(330, 230, 280, 62, D.pure, 'firebirdsql', 'the fallback; always for events', { size: 21, ss: 16 });
      s.arr(160, 294, 160, 312).box(20, 316, 280, 50, D.fb, 'fbclient', 'Firebird 4 or newer, with ICU', { size: 20, ss: 15 });
      s.arr(90, 368, 90, 388, D.fb).arr(250, 368, 300, 388, D.fb).arr(470, 294, 440, 388, D.pure);
      s.box(20, 392, 180, 62, D.fb, 'Embedded', 'local files, desktop app', { size: 20, ss: 15 });
      s.box(220, 392, 390, 62, D.fb, 'Firebird server', '3, 4, 5 and the snapshot of 6', { size: 21, ss: 16 }).logo('fb', 548, 396, 54);
    }],
    [352, s => s.cap('What it does, at release 2.6.0').list(24, 84, ['Object explorer, DDL for every object, a table designer', 'Query Tool: plans, transactions, parameters, export', 'Data grid, import and export, schema and data compare', 'Monitoring, trace, the profiler, alerts, Prometheus', 'Backup, restore, nbackup, schedules, replication setup', 'pip, Docker, Helm, desktop installers; eight languages'], 34, 19, 560, D.who)
      .t(24, 306, 'MIT licence. pip install firebird-admin; Python 3.10 and newer.', 17.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- benchmark ---------- */
sheet('benchmark', 'Which is faster: the benchmark, run again',
  'Two tables. First, eight tests on Firebird 5.0.4 with the median time in milliseconds for firebirdsql and for the native driver, and which was faster: connecting is even; a thousand round trips, native 2.8 times; fetching 100,000 rows, firebirdsql 1.7 times; inserting 5,000 rows, firebirdsql 1.2 times; writing a 10 MB BLOB, native 1.5 times; reading it, native 5.9 times; loading metadata, even; streaming a backup, native 1.9 times. Second, for five of the tests and for Firebird 3, 4, 5 and the snapshot of 6, the time of firebirdsql divided by the time of the native driver: round trips 2.4 to 2.9; fetching rows 1.1 on Firebird 3 and 0.6 on the others; inserts 0.7 to 0.9; reading a 10 MB BLOB 20.1, 2.8, 5.9 and 1.3; the backup stream 2.0, 0.9, 1.9 and 1.6.',
  'The benchmark on this page was run for this book on 20 December 2026, with fbadmin’s script driver-compare.py. It set firebirdsql 1.5.1 against firebird-driver 2.1.2 with the client library of Firebird 5.0, on Python 3.12, through fbadmin’s own connection layer. The servers were the official Docker images of Firebird 3.0.14, 4.0.7, 5.0.4 and the snapshot 6.0.0.2610, all on one computer, a Linux virtual machine under Windows with eight CPUs, reached over loopback with wire encryption on and compression off. Each test ran once to warm up and then five times; the tables give the median. The first table is Firebird 5.0.4. The second gives, for all four servers, the time of firebirdsql divided by the time of the native driver, so a number above 1 means the native driver was faster. The result is not the one most people expect. On Firebird 4 and newer the pure Python driver fetched rows about 1.7 times faster and ran inserts with parameters 1.2 to 1.4 times faster: both drivers spend that time in Python, the native one converting values through ctypes. On Firebird 3 the two were level on both. For a thousand small queries the native driver was 2.4 to 2.9 times faster on every server. Reading a 10 MB BLOB, where firebirdsql decrypts the bytes in Python and fbclient in C, it was 1.3 to 20 times faster, most of all on Firebird 3. Loading metadata cost the same, and so did connecting, except on Firebird 3, where the native driver took twice as long. BLOB writes were slow for both drivers here, several seconds for 10 MB: that is the server writing to this machine’s disk, and it hides most of the difference. The run agrees in shape with the one fbadmin published on 12 November with firebird-driver 2.0.3, where the native driver’s lead on BLOBs and backups was larger. The limits are the same: one machine, no network latency, single runs with wide spreads, so ratios near 1 mean nothing. For both drivers and all four servers, the values of every type group came back identical through fbadmin, which carries its own fixes for firebirdsql. The full output is published with the book.',
  ['bench', 'fbaScript', 'fbaDrivers', 'dockerFb', 'pyPfs', 'pyDrv', 'pfs145'], [
    [470, s => s.cap('Firebird 5.0.4: median time in milliseconds').grid(15, 60, 600, [0, 196, 304, 396], ['Test', 'firebirdsql', 'native', 'Faster'], [
      ['connect and detach', '34.3', '35.8', 'even'],
      ['1,000 round trips', '915', '328', 'native, 2.8×'],
      ['fetch 100,000 rows', '4,638', '8,059', 'firebirdsql, 1.7×'],
      ['insert 5,000 rows', '3,753', '4,533', 'firebirdsql, 1.2×'],
      ['BLOB write, 10 MB', '7,120', '4,842', 'native, 1.5×'],
      ['BLOB read, 10 MB', '667', '113', 'native, 5.9×'],
      ['metadata, 352 objects', '1,614', '1,638', 'even'],
      ['backup stream, 13 MB', '2,683', '1,446', 'native, 1.9×']], { size: 17.5, pad: 11, marks: [D.grey, D.nat, D.pure, D.pure, D.nat, D.nat, D.grey, D.nat] })
      .t(24, 440, 'firebirdsql 1.5.1 and firebird-driver 2.1.2; run on 20 December 2026.', 17, { c: MUT, max: 580 })],
    [352, s => s.cap('firebirdsql time ÷ native time; above 1, native is faster').grid(15, 60, 600, [0, 232, 326, 418, 510], ['Test', 'Firebird 3', '4', '5', '6'], [
      ['1,000 round trips', '2.4', '2.8', '2.8', '2.9'],
      ['fetch 100,000 rows', '1.1', '0.6', '0.6', '0.6'],
      ['insert 5,000 rows', '0.9', '0.7', '0.8', '0.7'],
      ['BLOB read, 10 MB', '20.1', '2.8', '5.9', '1.3'],
      ['backup stream', '2.0', '0.9', '1.9', '1.6']], { size: 17.5, pad: 9, marks: [D.nat, D.pure, D.pure, D.nat, D.nat] })
      .t(24, 300, 'One machine, loopback, encryption on; Firebird 6 is the snapshot 6.0.0.2610.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- Firebird 6, read ---------- */
sheet('fb6', 'Firebird 6: what the two drivers say',
  'Two drawings. First, a table of five rows comparing the drivers on Firebird 6: what each README states, which versions each project tests, the wire protocol, what was written for version 6 and what is open. Second, a list of the wire protocol versions 16 to 20 with what each added; firebirdsql stops at 17 and the Firebird source ties 20 to Firebird 6.',
  'Firebird 6 was not released on 20 December 2026; what exists is a snapshot build that changes from day to day. Neither driver says that it supports it. The README of firebird-driver reads “Requires: Firebird 3+”, and the one change written for version 6 is in release 2.1.0: a trace session can name the plugins it wants. Its own test suite does not run there. The test configuration picks a test database by server version, 3, 4 or 5, and stops with “Unsupported Firebird version” for anything else. But this driver holds no protocol code. It reaches the server through fbclient, so the question becomes which client library is installed: a Firebird 5 client connects to a Firebird 6 server, as the next page shows, and whatever is new in the client API of version 6 waits for a driver that knows it. firebirdsql is the opposite case. It implements the wire protocol itself, up to version 17. The Firebird source defines 18, 19 and 20 after it, and its comments tie version 20 to Firebird 6. Client and server settle on the highest version both know, so firebirdsql speaks to Firebird 6 the way it speaks to Firebird 4, and anything that needs a newer protocol is out of its reach. Its continuous integration tests Firebird 2.5, 3, 4 and 5. Three pull requests of October concern Firebird 6, all from mariuz, who also publishes this book: #142, for text columns without a character set, and #153, for two tests, are open; #154 would have added the snapshot to the test matrix and was closed the same day with the maintainer’s answer, “I’ll fix it after Firebird 6 is released.” That is a fair position for a volunteer project facing a moving target. It is also the plain state of things: on Firebird 6, today, both drivers work by compatibility and not by design.',
  ['drvReadme', 'drvLog', 'drvConftest', 'drvDev', 'drv68', 'pfsReadme', 'pfsConsts', 'pfsCi', 'fbProto', 'pfs142', 'pfs153', 'pfs154'], [
    [470, s => s.cap('Read from the repositories on 20 December 2026').grid(15, 60, 600, [0, 150, 380], ['', 'firebird-driver 2.1.2', 'firebirdsql 1.5.1'], [
      ['README', '“Requires: Firebird 3+”', '“Firebird 2.5+”'],
      ['Own tests', 'Firebird 3, 4 and 5; the suite stops at 6', 'Firebird 2.5, 3, 4 and 5'],
      ['Protocol', 'that of the fbclient installed', 'up to 17; Firebird 6 has 20'],
      ['Written for 6', 'trace session plugins, in 2.1.0', 'nothing released'],
      ['Open for 6', 'nothing found', '#142 and #153 open; #154 closed']], { size: 17.5, pad: 16, marks: [D.grey, D.grey, D.fb, D.ok, D.open] })
      .t(24, 440, 'Neither project states that it supports Firebird 6.', 18, { max: 580 })],
    [352, s => s.cap('The wire protocol, version by version').tl(20, 58, [
      ['16', 'statement timeouts', '', D.grey],
      ['17', 'batch synchronisation: where firebirdsql stops', '', D.pure],
      ['18', 'scrollable cursors over the network', '', D.grey],
      ['19', 'inline BLOBs', '', D.grey],
      ['20', 'flags on prepare: Firebird 6', '', D.fb]], { tw: 60, max: 470, c: D.grey, gap: 12 })
      .t(24, 300, 'From protocol.h in the Firebird source; firebird-driver has no such list.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- Firebird 6, run ---------- */
sheet('fb6-run', 'Firebird 6: what ran here',
  'Two drawings. First, a table of seven checks run with both drivers against the Firebird 6 snapshot 6.0.0.2610: connecting, creating a database, schemas, the Firebird 4 types, executemany and BLOBs passed for both; binary parameters with bytes that are not text, and reading text without a character set, passed with firebird-driver and failed with firebirdsql. Second, a list of four findings: firebird-driver passed 21 of 21 checks, firebirdsql 15 of 21; three of its failures are new on Firebird 6 and three also happen on Firebird 4 and 5.',
  'This page is a test, not a reading. On 20 December 2026 a short script made the same 21 checks with each driver against the snapshot 6.0.0.2610 of Firebird 6, and again against Firebird 5.0.4 and 4.0.7 to tell what is new from what is old. It is not a test suite, and a snapshot is not a release; the script and its output are published with the book. firebird-driver 2.1.2, with the client library of Firebird 5.0, passed all 21 on Firebird 6: connecting with ChaCha64 encryption, creating and dropping a database, the types of Firebird 4, text and binary BLOBs, executemany, the monitoring tables, and the feature that defines version 6, schemas, with a table and a procedure created and used in a schema of their own. firebirdsql 1.5.1 passed 15. Three of its six failures are new on Firebird 6. A binary parameter whose bytes are not valid text, for a BLOB or a column of character set OCTETS, is refused by the server with “Malformed string”, because the driver describes it as text and Firebird 6 checks. And under a UTF8 connection a text column without a character set cannot be read when its value is longer than a quarter of its declared length: “string right truncation”. That includes system columns such as RDB$CONSTRAINT_TYPE, so tools that read metadata are the first to meet it. This is the subject of the open pull request #142. The other three failures are not about Firebird 6 at all, and they are the more serious finding: on Firebird 4, 5 and 6 alike, an INT128 or NUMERIC(38) parameter larger than 64 bits is stored as a wrong number without any error, and a value of character set OCTETS with bytes that are not text cannot be read back. fbadmin carries fixes of its own for the parameters, which is why its type comparison on page 14 came out identical. firebirdsql’s own unit tests were also run, at commit e8763a2, but on a server not set up as its CI is, so their result says nothing either way and is not reported.',
  ['bench', 'fbaFb6', 'fbaTypes', 'pfs142', 'pfsConsts', 'dockerFb', 'fbaDrivers'], [
    [470, s => s.cap('Firebird 6.0.0.2610, both drivers, 20 December 2026').grid(15, 60, 600, [0, 276, 404], ['Check', 'firebird-driver', 'firebirdsql'], [
      ['connect, ChaCha64, create database', 'passed', 'passed'],
      ['schemas: a table and a procedure', 'passed', 'passed'],
      ['DECFLOAT, time zones, UTF8, BLOBs', 'passed', 'passed'],
      ['executemany, 2,000 rows', 'passed', 'passed'],
      ['binary parameters that are not text', 'passed', '“Malformed string”'],
      ['text without a character set', 'passed', 'string truncation'],
      ['INT128 above 64 bits, as a parameter', 'passed', 'wrong value stored']], { size: 17, pad: 11, marks: [D.ok, D.ok, D.ok, D.ok, D.red, D.red, D.red] })
      .t(24, 440, 'firebird-driver 2.1.2 with the Firebird 5.0 client; firebirdsql 1.5.1.', 17, { c: MUT, max: 580 })],
    [352, s => s.cap('What the checks found').dots(24, 86, ['firebird-driver: 21 of 21 passed on Firebird 6', 'firebirdsql: 15 of 21; three failures are new on 6', 'The INT128 failure is the same on Firebird 4 and 5', 'A snapshot, a short script: not a verdict on either'], 40, 18.5, 560, D.open)
      .t(24, 262, 'The script and its output are published with the book.', 18, { c: MUT, max: 580 })
      .t(24, 290, 'Neither maintainer was asked; nothing was reported upstream.', 18, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- SQLAlchemy ---------- */
sheet('sqlalchemy', 'SQLAlchemy: the dialect returns',
  'Two drawings. First, a dated list: release 2.1 on 9 January 2024, then nothing until the first commit of 15 April 2026, the modernisation commits of 7 May, release 2.2.0 on 21 May, 35 commits on the branch v3.0 the same day, two issues in July and four pull requests in September. Second, a table of what 2.2.0 is: SQLAlchemy 2.0 and newer, Python 3.11, firebird-driver only, Firebird 3 to 5, and the address firebird+firebird.',
  'SQLAlchemy once had a Firebird dialect of its own. Version 1.4 marked it deprecated and 2.0 removed it, pointing to “third party dialect support”: the package sqlalchemy-firebird, which SQLAlchemy’s documentation lists among its external dialects. Its repository was created on 20 November 2019 under the account pauldex and is now kept by F. D. Castel; it moved from one account to the other and kept its history, 143 commits by fdcastel and 137 by pauldex. Its last release before this year was 2.1, on 9 January 2024, and after July 2025 the main branch stood still. Then, between 15 April and 21 May 2026, came 28 commits and a release. Version 2.2.0 lists five fixes in its notes, among them BLOB handling, several Firebird servers on one host, and primary keys that were always created as INTEGER. The larger change is in the commits of 7 May and not in the notes: the old driver fdb and Firebird 2.5 are gone from the code, SQLAlchemy 1.4 is no longer accepted, and Python 3.11 is the minimum. What remains is one clear combination, SQLAlchemy 2.0 or newer on firebird-driver on Firebird 3 or newer, with the address firebird+firebird://. The release was published by GitHub Actions through PyPI’s Trusted Publishing. On the day of the release the maintainer also pushed a branch named v3.0 with 35 more commits: isolation levels and AUTOCOMMIT, faster reflection, a UUID type, Firebird’s UPDATE OR INSERT, tests on Linux. It has no tag and no date. Since 21 May the main branch has not moved. Two issues from July are open, and four pull requests opened in late September by one contributor wait unanswered. Whether SQLAlchemy 2.1, final on 24 September, works is not stated anywhere in the project.',
  ['sa', 'saReadme', 'saProj', 'saCi', 'saRel', 'pySa', 'saCommits', 'saV3', 'saGraph', 'saPulls', 'sa92', 'sa93', 'saCore14', 'saCore20', 'saExt'], [
    [430, s => s.cap('From silence to 2.2.0').tl(20, 58, [
      ['Jan 2024', 'Release 2.1, the last one for fdb and SQLAlchemy 1.4', 'PyPI', D.grey],
      ['15 Apr', 'The first commit of 2026 on main', 'main', D.sa],
      ['7 May', 'fdb and Firebird 2.5 removed; Python 3.11 the minimum', 'main', D.sa],
      ['21 May', 'Release 2.2.0, published by GitHub Actions', 'release', D.ok],
      ['21 May', 'Branch v3.0: 35 commits, no tag, no release', 'v3.0', D.open],
      ['July', 'Two issues opened; both still open', '#92, #93', D.open],
      ['26 Sep', 'Four pull requests by aminghadersohi; all open', '#94 to #97', D.open]], { tw: 96, max: 372, c: D.sa, gap: 12 })],
    [392, s => s.cap('sqlalchemy-firebird 2.2.0').grid(15, 60, 600, [0, 170], ['', 'fdcastel/sqlalchemy-firebird'], [
      ['SQLAlchemy', '2.0 and newer; 2.1 not stated'],
      ['Driver', 'firebird-driver only; fdb removed'],
      ['Firebird', '3.0 and newer; tested with 3.0.14, 4.0.7, 5.0.4'],
      ['Python', '3.11 and newer; 3.11 to 3.13 declared'],
      ['Address', 'firebird+firebird://user:password@host:port/path'],
      ['Async', 'none; issue #73 is open'],
      ['Licence, status', 'MIT; “Development Status: 4 - Beta”']], { size: 17, pad: 10 }), 1],
  ]);

sheet('sqlalchemy-more', 'Three dialects, not one',
  'Two drawings. First, a table of three SQLAlchemy dialects: sqlalchemy-firebird on firebird-driver, sqlalchemy-firebirdsql on firebirdsql with sync and async addresses, and sqlalchemy-firebird-async, a wrapper that runs the blocking drivers in threads. Second, a diagram of the same three as stacks, each from SQLAlchemy at the top down to its driver.',
  'For five years there was one SQLAlchemy dialect for Firebird. In 2026 there are three, and they are not rivals so much as answers to different questions. The first question was asyncio. Issue #73 of sqlalchemy-firebird, “can you add async metods ?”, has been open since January 2025. On 18 January 2026 a user, attid, published an answer as a package of their own, sqlalchemy-firebird-async, and said so in that issue three days later. It depends on sqlalchemy-firebird and wraps it: the blocking drivers fdb and firebird-driver run in a thread pool behind SQLAlchemy’s async interface, and a path through firebirdsql’s own asyncio is marked experimental in its README. It made seven releases, the latest 0.2.5 on 20 July. The same attid wrote the non-blocking socket for firebirdsql in January. The second question was the pure driver. Issue #121 of pyfirebirdsql asked in 2025 whether SQLAlchemy support was planned. On 23 May 2026, two days after sqlalchemy-firebird 2.2.0, Hajime Nakagami closed it by publishing sqlalchemy-firebirdsql, which its README describes as “based on sqlalchemy-firebird”. It needs SQLAlchemy 2.0, Python 3.11 and Firebird 4 or newer, and has two addresses: firebirdsql+syn:// for ordinary use and firebirdsql+asyn:// for real asyncio, with no threads in between. Its 0.2.0 of 29 September says it fixes compatibility with SQLAlchemy 2.1 and tests against both 2.0 and 2.1; 0.3.0 of 25 October follows firebirdsql 1.5.0. It is young: thirteen commits, one author, no stars on GitHub yet. For most programs the first dialect remains the one to use; it has the downloads, about 95,000 in the last month against 132 for the newest. The other two matter if you need asyncio or cannot install fbclient.',
  ['sa', 'sa73', 'saAsync', 'pySaAsync', 'saSql', 'pySaSql', 'pfs121', 'pfs128', 'pySa', 'stSa', 'saReadme'], [
    [420, s => s.cap('The three on 20 December 2026').grid(15, 60, 600, [0, 208, 290, 416], ['Package', 'Latest', 'Driver', 'Address'], [
      ['sqlalchemy-firebird', '2.2.0', 'firebird-driver', 'firebird+firebird://'],
      ['sqlalchemy-firebirdsql', '0.3.0', 'firebirdsql', 'firebirdsql+syn:// and firebirdsql+asyn://'],
      ['sqlalchemy-firebird-async', '0.2.5', 'fdb or firebird-driver, in threads', 'firebird+fdb_async:// and others']], { size: 16.5, pad: 12, marks: [D.sa, D.pure, D.sa] })
      .list(24, 316, ['sqlalchemy-firebird: one release in 2026, 28 commits', 'sqlalchemy-firebirdsql: three releases, the first on 23 May', 'sqlalchemy-firebird-async: seven releases, the first on 18 January'], 32, 18, 560, D.ok)],
    [402, s => {
      s.cap('What stands on what');
      s.tag(20, 60, 590, 'SQLAlchemy 2.0 and newer', D.sa, { h: 38, size: 20 });
      s.arr(110, 100, 110, 122).arr(315, 100, 315, 122).arr(520, 100, 520, 122);
      s.box(20, 126, 186, 88, D.sa, 'sqlalchemy-firebird-async', 'threads around a blocking driver', { size: 14, ss: 15 });
      s.box(222, 126, 186, 88, D.sa, 'sqlalchemy-firebird', 'the long-standing dialect', { size: 17, ss: 15 });
      s.box(424, 126, 186, 88, D.pure, 'sqlalchemy-firebirdsql', 'sync and real asyncio', { size: 15.5, ss: 15 });
      s.arr(110, 216, 220, 246).arr(315, 216, 315, 246).arr(520, 216, 520, 246);
      s.box(222, 250, 186, 70, D.nat, 'firebird-driver', 'and fbclient', { size: 19, ss: 15 });
      s.box(424, 250, 186, 70, D.pure, 'firebirdsql', 'pure Python', { size: 19, ss: 15 });
      s.arr(315, 322, 315, 344, D.fb).arr(520, 322, 400, 344, D.fb);
      s.tag(222, 348, 186, 'Firebird', D.fb, { h: 36, size: 19 });
    }, 1],
  ]);
};
