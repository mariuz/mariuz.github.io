// Firebird and Python in 2026, pages 1 to 8: how to read, who is who, the two roads, the year in dates, firebird-driver and its family.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, and the official Python logo, two interlocked snakes beside the word python, at the top. Under them a legend of six coloured marks: blue for firebird-driver, teal for firebirdsql, purple for SQLAlchemy, dark green for Django, orange for Firebird, and amber for open.',
  'A Python program reaches a Firebird database through a driver, and in 2026 there are two living ones. This book covers what happened in that year to both, to the SQLAlchemy dialects and Django backends built on them, and to the smaller projects around. Every date, version and number was read on 20 December 2026 from the repositories on GitHub, from the GitHub API, from the Python Package Index (PyPI) and from pypistats.org; nothing is from memory. A release date is the day the files were uploaded to PyPI, in UTC. “Released” means on PyPI. “Merged” means in the source of a branch, not in a release. “Open” means an issue or pull request still open that day, which is not a promise. Descriptions of features and fixes come from the projects’ own changelogs, READMEs and source; apart from the benchmark on page 14 and the checks on page 16, this book did not run or test the packages. Two logos appear, each its owner’s own file, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo. “Python” and the Python logos are trademarks of the Python Software Foundation; they are used here only to say that this software is written in and for Python, as the foundation’s trademark policy allows without asking. This is an independent page on a personal site. It is not a publication of the Firebird Project, of the Python Software Foundation or of any project named in it, and none of them endorses it. Its summaries were written with the help of an AI model (Claude) and checked against the sources linked under each page. One more disclosure: the publisher of this site, mariuz, is also the author of several of the commits and releases counted in this book, in django-firebird and pyfirebirdsql; the pages say so where it matters.',
  ['drv', 'pfs', 'sa', 'dj', 'pyDrv', 'pyPfs', 'pylogo', 'pytm', 'fblogos', 'fbbrand', 'logosrc', 'fbsql'], () => {
    const L = [['firebird-driver', 'the official driver; it loads Firebird’s client library', D.nat], ['firebirdsql', 'the driver in pure Python; it speaks the wire protocol', D.pure], ['SQLAlchemy', 'the dialects: sqlalchemy-firebird and two newer ones', D.sa], ['Django', 'the backends: django-firebird and the others', D.dj], ['Firebird', 'the database, versions 2.5 to 6', D.fb], ['Open', 'an issue or a pull request not yet decided', D.open]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 260, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22))).join('') + '</g>' +
      logo('fb', 130, 160, 170) + logo('py', 340, 212, 68) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 378, 'The Firebird logo and the Python logo, each shown unchanged', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 20 December 2026 from GitHub and PyPI.', 20) + T(70, 898, 'Release dates are PyPI upload dates, in UTC.', 18, { c: MUT }) + T(70, 922, 'An independent page; summaries made with AI help.', 18, { c: MUT });
  });

/* ---------- who is who ---------- */
sheet('who', 'Who is who',
  'Two tables. The first lists the four main packages with their latest version and date: firebird-driver 2.1.2, firebirdsql 1.5.1, sqlalchemy-firebird 2.2.0 and django-firebird 5.1.1. The second lists eight smaller or older ones: firebird-base, firebird-lib, firebird-qa, firebird-embedded, sqlalchemy-firebirdsql, sqlalchemy-firebird-async, fdb and djfirebirdsql.',
  'Four packages carry most of the weight. firebird-driver is the official driver of the Firebird Project, written by Pavel Císař and kept in FirebirdSQL/python3-driver; it calls Firebird’s own client library, and its development is sponsored by IBPhoenix. firebirdsql is the other driver, written by Hajime Nakagami in nakagami/pyfirebirdsql and on PyPI since 2010; it needs no client library, because it speaks Firebird’s network protocol itself in Python. On top of the drivers sit two bridges to the big Python frameworks: sqlalchemy-firebird, the SQLAlchemy dialect kept by F. D. Castel, and django-firebird, the Django backend started by Maximiliano Robaina. All four made releases in 2026, which was not a given: sqlalchemy-firebird had been silent since January 2024 and django-firebird had been stuck at Django 2.2. Around them are the driver’s companions (firebird-base, firebird-lib, the test suite firebird-qa and the new firebird-embedded wheels), two new SQLAlchemy dialects, and the legacy driver fdb, which is for Firebird 2.5 and had no release this year. The names are easy to mix up. The package firebirdsql comes from the repository pyfirebirdsql. The repository fdcastel/sqlalchemy-firebird is the one that used to be pauldex/sqlalchemy-firebird: it was transferred, not forked. And nakagami/django-firebird is an untouched fork from 2014; the django-firebird on PyPI comes from maxirobaina/django-firebird.',
  ['drv', 'pfs', 'sa', 'dj', 'pyDrv', 'pyPfs', 'pySa', 'pyDj', 'base', 'lib', 'qa', 'emb', 'saSql', 'saAsync', 'fdb', 'djSql', 'djFork', 'drvDocs'], [
    [372, s => s.cap('The four that most programs meet').grid(15, 60, 600, [0, 178, 300, 424], ['Package on PyPI', 'Latest', 'Released', 'What it is'], [
      ['firebird-driver', '2.1.2', '31 October 2026', 'the official driver, on the client library'],
      ['firebirdsql', '1.5.1', '9 November 2026', 'the driver in pure Python'],
      ['sqlalchemy-firebird', '2.2.0', '21 May 2026', 'SQLAlchemy dialect, on firebird-driver'],
      ['django-firebird', '5.1.1', '12 August 2026', 'Django backend, on firebird-driver']], { size: 17, pad: 11, marks: [D.nat, D.pure, D.sa, D.dj] })
      .t(24, 354, 'Each of the four made at least one release in 2026.', 18, { c: MUT, max: 580 })],
    [450, s => s.cap('Companions, newcomers and the old guard').grid(15, 60, 600, [0, 222, 300], ['Package on PyPI', 'Latest', 'What it is, and its year'], [
      ['firebird-base', '2.0.4', 'shared code of the driver; two releases'],
      ['firebird-lib', '2.1.0', 'schema, monitoring, trace and log parsing; two releases'],
      ['firebird-qa', '0.22.2', 'the pytest plugin of Firebird’s test suite; three releases'],
      ['firebird-embedded', '5.0.4.4', 'new: the embedded engine as wheels, by IBPhoenix'],
      ['sqlalchemy-firebirdsql', '0.3.0', 'new: a dialect on firebirdsql, also async'],
      ['sqlalchemy-firebird-async', '0.2.5', 'new: an async wrapper for the dialect'],
      ['fdb', '2.0.4', 'legacy, for Firebird 2.5; no release in 2026'],
      ['djfirebirdsql', '0.3.0', 'Django 3.1 backend; silent since 2021']], { size: 16.5, pad: 10, marks: [D.nat, D.nat, D.nat, D.nat, D.pure, D.sa, D.grey, D.grey] }), 1],
  ]);

/* ---------- the two roads ---------- */
sheet('roads', 'Two roads to the server',
  'Two drawings. First, a diagram with a Python program at the top and two paths down. On the left, firebird-driver calls the client library fbclient through ctypes, and fbclient reaches the Firebird server over the network or runs the embedded engine in the same process. On the right, firebirdsql opens a socket itself and speaks the wire protocol to the server. The official Firebird logo marks the server. Second, the same connection written twice, once for each driver.',
  'Everything in this book follows from one design choice. firebird-driver does not talk to the server; it asks Firebird’s client library to. It loads fbclient with ctypes, the part of Python’s standard library that calls C code, asks it for the master interface, and from then on uses the object-oriented API that Firebird introduced in version 3. Whatever fbclient can do, the driver can reach: every network protocol version the library knows, every authentication and encryption plugin installed beside it, and the embedded engine, where the database runs inside the Python process with no server at all. The price is that fbclient must be there, in the version and for the processor the program runs on. firebirdsql takes the other road. It is Python code that opens a TCP socket and writes the bytes of Firebird’s wire protocol themselves, with the SRP authentication, the ChaCha and Arc4 ciphers and the data type decoding all in Python. Nothing has to be installed but the package, and it runs wherever Python runs. The price is that every protocol feature has to be written again in Python before it exists, and that there is no embedded mode, because there is no engine. Both follow PEP 249, the Python database API, with the same question mark style for parameters, so the ordinary parts of a program look alike. Pages 10 and 11 compare them point by point.',
  ['drvReadme', 'drvApi', 'drvProvider', 'drvStart', 'pfsReadme', 'pfsWire', 'pfsCore', 'pep249', 'emb'], [
    [470, s => {
      s.cap('Who calls whom');
      s.box(150, 56, 330, 52, D.py, 'Your Python program', 'PEP 249: connect, cursor, execute, fetch', { size: 21, ss: 16 }).logo('py', 494, 66, 30);
      s.arr(210, 110, 150, 130).arr(420, 110, 480, 130);
      s.box(20, 134, 280, 70, D.nat, 'firebird-driver', 'Python and ctypes; no protocol code', { size: 22, ss: 16 });
      s.box(330, 134, 280, 70, D.pure, 'firebirdsql', 'Python only; the protocol is inside', { size: 22, ss: 16 });
      s.arr(160, 206, 160, 226).box(20, 230, 280, 64, D.fb, 'fbclient', 'Firebird’s own client library, in C++', { size: 21, ss: 16 });
      s.arr(100, 296, 100, 372, D.fb).arr(240, 296, 316, 372, D.fb).arr(470, 206, 420, 372, D.pure);
      s.t(486, 290, 'a TCP socket,', 17, { c: MUT, max: 130 }).t(486, 312, 'the wire protocol', 17, { c: MUT, max: 130 });
      s.box(20, 376, 190, 70, D.fb, 'Embedded', 'the engine in the same process', { size: 20, ss: 15 });
      s.box(230, 376, 380, 70, D.fb, 'Firebird server', 'over the network, port 3050', { size: 21, ss: 16 }).logo('fb', 540, 380, 62);
    }],
    [352, s => {
      s.cap('The same query, twice');
      s.a(shadow(160, 330, 140, 5) + R(20, 60, 290, 268, '#fffdf4', 4) + R(20, 60, 290, 28, D.nat, 4) + shadow(465, 330, 140, 5) + R(320, 60, 290, 268, '#fffdf4', 4) + R(320, 60, 290, 28, D.pure, 4));
      s.t(32, 80, 'firebird-driver', 16, { c: '#fff' }).t(332, 80, 'firebirdsql', 16, { c: '#fff' });
      ['from firebird.driver import connect', '', 'con = connect("employee",', '    user="sysdba", password="...")', 'cur = con.cursor()', 'cur.execute("select * from country"', '    " where currency = ?", ["Euro"])', 'print(cur.fetchall())', 'con.close()'].forEach((l, i) => l && s.t(32, 112 + i * 24, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), 15.5, { c: CODE, max: 272 }));
      ['import firebirdsql', '', 'con = firebirdsql.connect(', '    host="localhost", database="employee",', '    user="sysdba", password="...")', 'cur = con.cursor()', 'cur.execute("select * from country"', '    " where currency = ?", ["Euro"])', 'print(cur.fetchall())', 'con.close()'].forEach((l, i) => l && s.t(332, 112 + i * 21.6, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), 15, { c: CODE, max: 272 }));
    }, 1],
  ]);

/* ---------- the year ---------- */
sheet('year', '2026 in dates',
  'Two dated lists. The first runs from 7 January to 23 May 2026: a new Django backend, a new async SQLAlchemy wrapper, firebirdsql 1.4.2, firebird-qa 0.22, firebirdsql 1.4.3 with wire compression, firebird-driver 2.0.3, sqlalchemy-firebird 2.2.0 and sqlalchemy-firebirdsql 0.1.0. The second runs from 11 August to 13 December: django-firebird 5.0 and 5.1, SQLAlchemy 2.1, dbt-firebird, firebirdsql 1.4.7, firebird-embedded wheels, firebird-driver 2.1.0, firebirdsql 1.5.0, firebird-driver 2.1.2, firebirdsql 1.5.1 and two fixes merged in December.',
  'Read as one calendar, the year has three busy stretches. The first is April and May. On 11 April firebirdsql 1.4.3 brings wire compression; on 20 April firebird-driver 2.0.3 fixes a crash on closing connections; on 21 May sqlalchemy-firebird 2.2.0 ends a silence of twenty-eight months, and two days later Hajime Nakagami publishes a separate SQLAlchemy dialect for firebirdsql. The second is two days in August: on the 11th and 12th django-firebird jumps from Django 2.2 to Django 5.2 and then 6.1 in seven releases. The third is late October: on the 21st IBPhoenix uploads the Firebird embedded engine to PyPI as wheels, on the 23rd firebird-driver 2.1.0, firebird-base 2.0.4 and firebird-lib 2.1.0 come out together, and on the 25th firebirdsql 1.5.0 adds arrays, the batch interface of Firebird 4 and statement timeouts. Between these stretches the smaller news falls: a second Django backend and an async SQLAlchemy wrapper in January, a dbt adapter in September. Counted together, the four main packages made twenty releases on PyPI in 2026: four of firebird-driver, eight of firebirdsql, one of sqlalchemy-firebird and seven of django-firebird. The legacy driver fdb made none. The last changes of the year are in the source only: two pull requests merged into firebird-driver on 2 December, waiting for a release.',
  ['pyDrv', 'pyPfs', 'pySa', 'pyDj', 'pyBase', 'pyLib', 'pyQa', 'pyEmb', 'pySaSql', 'pySaAsync', 'pyDjBackend', 'pyDbt', 'drvLog', 'pfsLog', 'saRel', 'djRel', 'drv81', 'drv82'], [
    [416, s => s.cap('January to May').tl(20, 58, [
      ['7 Jan', 'django-firebird-backend 0.1.1, a new backend; its only release', 'PyPI', D.dj],
      ['18 Jan', 'sqlalchemy-firebird-async 0.1.0, a new wrapper', 'PyPI', D.sa],
      ['25 Jan', 'firebirdsql 1.4.2: asyncio without blocking', '#127', D.pure],
      ['25 Mar', 'firebird-qa 0.22.0, then two more in two days', 'PyPI', D.nat],
      ['11 Apr', 'firebirdsql 1.4.3: wire compression', '#129', D.pure],
      ['20 Apr', 'firebird-driver 2.0.3: six fixes', '#65', D.nat],
      ['21 May', 'sqlalchemy-firebird 2.2.0, the first since January 2024', 'release', D.sa],
      ['23 May', 'sqlalchemy-firebirdsql 0.1.0, a dialect on firebirdsql', 'PyPI', D.pure]], { tw: 84, max: 392, c: D.nat, gap: 11 })],
    [406, s => s.cap('August to December').tl(20, 58, [
      ['11 Aug', 'django-firebird 5.0: Django 5.2 on firebird-driver', 'release', D.dj],
      ['12 Aug', 'django-firebird 5.1: Django 6.1', 'release', D.dj],
      ['28 Sep', 'dbt-firebird 0.1.1, a new dbt adapter', 'PyPI', D.grey],
      ['30 Sep', 'firebirdsql 1.4.7: type hints, read-only connections', '#134', D.pure],
      ['21 Oct', 'firebird-embedded: the embedded engine as wheels', 'PyPI', D.fb],
      ['23 Oct', 'firebird-driver 2.1.0, firebird-base 2.0.4, firebird-lib 2.1.0', 'PyPI', D.nat],
      ['25 Oct', 'firebirdsql 1.5.0: arrays, batch, statement timeout', '8954365', D.pure],
      ['31 Oct', 'firebird-driver 2.1.2', '#80', D.nat],
      ['9 Nov', 'firebirdsql 1.5.1: speed, and fixes for 1.5.0', 'PyPI', D.pure]], { tw: 84, max: 392, c: D.nat, gap: 7, size: 17 }), 1],
  ]);

/* ---------- firebird-driver ---------- */
sheet('driver', 'firebird-driver: the official one',
  'Two drawings. First, a table of facts about firebird-driver: its repository, author, licence, latest version, Python and Firebird versions, dependencies and first release. Second, a list of what it can do, with green ticks: the embedded engine, the services, events, scrollable cursors, time zones, DECFLOAT and INT128, and server-side trace; and two rings for what it does not have: asyncio and a high-level batch call.',
  'firebird-driver is the driver the Firebird Project itself publishes for Python 3. Its README says what sets it apart: it “exposes the new (interface-based) client API introduced in Firebird 3”, and so it requires Firebird 3 or newer. It replaced fdb, the older driver by the same author, Pavel Císař, which used the old API. Version 2.1.2 needs Python 3.11 or newer, declares Python 3.11 to 3.15, is under the MIT licence, and depends on two packages: firebird-base, its own companion, and python-dateutil, which it uses for time zones. Beyond the plain DB-API it offers most of what the client library offers. A connection to the services manager gives backup, restore, statistics, validation, user management and trace sessions. An event collector waits for the events that triggers and procedures post. Cursors can be opened as scrollable and moved to the first, last, previous or any numbered row. Firebird 4’s types arrive as Python’s own: INT128 and DECFLOAT as decimal.Decimal, TIME and TIMESTAMP WITH TIME ZONE as datetime objects that carry their zone. Two things many readers will look for are not there. There is no asyncio interface. And although the low-level wrappers for Firebird 4’s batch interface exist, Cursor.executemany does not use them: its own documentation says it “simply calls .execute in a loop”. The driver’s DB-API notes list one optional feature as unsupported, Cursor.nextset.',
  ['drv', 'drvReadme', 'drvProj', 'pyDrv', 'drvDocs', 'drvDbapi', 'drvSvc', 'drvEvents', 'drvData', 'drvCore', 'drvIface', 'drvConfig', 'fdbReadme'], [
    [412, s => s.cap('In short').grid(15, 60, 600, [0, 170], ['', 'FirebirdSQL/python3-driver'], [
      ['Package', 'firebird-driver; import firebird.driver'],
      ['Author', 'Pavel Císař; development sponsored by IBPhoenix'],
      ['Licence', 'MIT'],
      ['Latest release', '2.1.2 of 31 October 2026'],
      ['Python', '3.11 or newer; 3.11 to 3.15 declared'],
      ['Firebird', '3 or newer; tested with 3, 4 and 5'],
      ['Needs', 'fbclient; firebird-base, python-dateutil'],
      ['First release', '0.5.0 of 28 May 2020; 42 versions since']], { size: 18, pad: 9 })],
    [410, s => {
      s.cap('What it offers beyond the DB-API');
      s.list(24, 86, ['Firebird Embedded: no server needed', 'Services: backup, restore, statistics, trace', 'Events posted by triggers and procedures', 'Scrollable cursors', 'Time zones, DECFLOAT and INT128 of Firebird 4', 'Wire encryption and compression, by fbclient'], 37, 19, 410, D.ok);
      s.dots(24, 318, ['No asyncio interface', 'executemany runs execute in a loop, not a batch'], 37, 19, 400, D.open);
      s.logo('fb', 474, 120, 130);
    }, 1],
  ]);

sheet('driver-year', 'firebird-driver in 2026',
  'Two drawings. First, a dated list of the four releases: 2.0.3 on 20 April, 2.1.0 on 23 October, 2.1.1 on 30 October and 2.1.2 on 31 October, and the two pull requests merged on 2 December. Second, four plaques with what is new in 2.1.0: runtime providers, trace plugins of Firebird 6, a query timeout for services, and a spelling correction that breaks old code.',
  'The driver made four releases in 2026, after 2.0.2 of May 2025. Version 2.0.3, on 20 April, is fixes only, six of them, led by a segmentation fault when a connection or cursor was closed (#65) and a loss of scale when a NUMERIC column held zero (#53). Version 2.1.0, on 23 October, is the feature release of the year. It adds runtime providers: a small protocol by which another package can tell the driver where the client library is, chosen through load_api() or found through an entry point. That is what lets the new firebird-embedded wheels work: install the wheel, and the driver finds an engine without anything being installed on the system. It adds the first Firebird 6 feature in the driver, the choice of plugins when starting a trace session, contributed by Artyom Abakumov. It adds a configurable timeout for service queries. It declares Python 3.14 and 3.15. It moves the documentation from Sphinx to Zensical, and ships a generated llms.txt and an “agent skill” for AI coding tools. And it has one breaking change: the argument spelled keyhoder in the backup and restore calls is now keyholder. Two quick repairs followed. Version 2.1.1, a week later, stops finalizers from raising errors after a lost connection (#75), and 2.1.2, the next day, keeps multibyte characters whole when service output is split (#80). Since then two pull requests were merged on 2 December: a double release of a batch object (#82), and permission to use python-dateutil 3 and 4 (#81). Both wait for a release.',
  ['drvLog', 'drvRel', 'pyDrv', 'drvConf', 'drvSvc', 'drv65', 'drv69', 'drv75', 'drv80', 'drv68', 'drv81', 'drv82', 'emb', 'pyEmb', 'drvCommits'], [
    [372, s => s.cap('Four releases, and what waits').tl(20, 58, [
      ['20 Apr', '2.0.3: six fixes; a crash on close, NUMERIC zero losing its scale', '#65', D.ok],
      ['23 Oct', '2.1.0: runtime providers, Firebird 6 trace plugins, Python 3.15', 'release', D.ok],
      ['30 Oct', '2.1.1: finalizers no longer raise after a lost connection', '#75', D.ok],
      ['31 Oct', '2.1.2: multibyte characters in service output', '#80', D.ok],
      ['2 Dec', 'Merged: a double release of a batch object is prevented', '#82', D.open],
      ['2 Dec', 'Merged: python-dateutil 3 and 4 are allowed', '#81', D.open]], { tw: 84, max: 392, c: D.nat, gap: 11 })],
    [450, s => {
      s.cap('New in 2.1.0');
      s.box(20, 62, 290, 112, D.nat, 'Runtime providers', 'another package can hand the driver its client library; firebird-embedded does', { size: 21, ss: 16 });
      s.box(320, 62, 290, 112, D.fb, 'Firebird 6 trace plugins', 'the first Firebird 6 feature in the driver, pull request #68', { size: 21, ss: 16 });
      s.box(20, 188, 290, 112, D.nat, 'Server.query_timeout', 'a time limit for queries to the services manager', { size: 21, ss: 16 });
      s.box(320, 188, 290, 112, D.red, 'keyhoder is now keyholder', 'a breaking change in backup() and restore()', { size: 21, ss: 16 });
      s.list(24, 344, ['Python 3.14 and 3.15 declared; 3.15 in the tests', 'Embedded test backends for Firebird 3, 4 and 5', 'Documentation moved from Sphinx to Zensical'], 34, 18, 560, D.ok);
    }, 1],
  ]);

sheet('family', 'The driver’s family',
  'Two drawings. First, a diagram: firebird-base at the bottom, firebird-driver on top of it, then firebird-lib and firebird-qa on top of the driver, and firebird-embedded beside the driver, handing it a client library. Second, a dated list of their releases in 2026: firebird-qa 0.22.0 to 0.22.2 in March, firebird-base 2.0.3 and firebird-lib 2.0.1 in April, the embedded wheels on 21 October, firebird-base 2.0.4 and firebird-lib 2.1.0 on 23 October.',
  'The official driver is one of a set of packages by the same hand. firebird-base holds what they share: configuration, logging, hooks, tracing, buffers. It made two releases, 2.0.3 on 17 April for a problem under Python 3.14 and 2.0.4 on 23 October. It is the only one of the set with a written roadmap, last updated in October: a version 3.0.0 planned for the first half of 2027, with Python 3.14 as the baseline and Google’s protobuf library replaced; longer term it names speed work “including Rust using PyO3”. firebird-lib builds on the driver: classes for the database schema, for the monitoring tables, and parsers for the output of gstat, the trace and the server log. Its 2.0.1 of 20 April adds Firebird 5 items; its 2.1.0 of 23 October requires driver 2.1, shows the system privileges of roles and the SQL SECURITY settings of Firebird 4, and tests live trace sessions against Firebird 3, 4 and 5. firebird-qa is of another size. It is the pytest plugin and the test suite of the Firebird engine itself, and its repository took 972 commits in 2026, 955 of them by Pavel Zotov, who writes the tests. The plugin had three releases in three days in March, for a new option, --max-errors. Twenty-seven pull requests are open there, twenty-six opened by one contributor in December. The newcomer is firebird-embedded, from IBPhoenix: Firebird’s embedded engine packed as Python wheels for versions 3.0.14, 4.0.7 and 5.0.4, first uploaded on 21 October, two days before the driver release that can find it. The older projects in the organization, Saturnin and Butler, had no commits in 2026.',
  ['base', 'baseLog', 'baseRoad', 'pyBase', 'lib', 'libLog', 'pyLib', 'qa', 'qaLog', 'pyQa', 'qaPulls', 'qaCommits', 'emb', 'pyEmb', 'org', 'drvConf'], [
    [396, s => {
      s.cap('Who builds on whom');
      s.box(20, 62, 280, 76, D.nat, 'firebird-lib 2.1.0', 'schema, monitoring, gstat, trace and log', { size: 21, ss: 16 });
      s.box(330, 62, 280, 76, D.nat, 'firebird-qa 0.22.2', 'pytest plugin and the engine’s tests', { size: 21, ss: 16 });
      s.arr(160, 140, 220, 168).arr(470, 140, 380, 168);
      s.box(150, 172, 290, 76, D.nat, 'firebird-driver 2.1.2', 'the DB-API, services, events', { size: 22, ss: 16, mid: 1 });
      s.arr(295, 250, 295, 278);
      s.box(150, 282, 290, 76, D.grey, 'firebird-base 2.0.4', 'configuration, logging, hooks, protobuf', { size: 22, ss: 16, mid: 1 });
      s.box(462, 172, 148, 120, D.fb, 'firebird-embedded', 'the engine as a wheel, found by the driver', { size: 15.5, ss: 15 });
      s.arr(460, 210, 444, 210, D.fb);
      s.t(24, 198, 'by Pavel Císař,', 17, { c: MUT, max: 122 }).t(24, 220, 'all under MIT', 17, { c: MUT, max: 122 });
    }],
    [426, s => s.cap('Their releases in 2026').tl(20, 58, [
      ['25 Mar', 'firebird-qa 0.22.0: the option --max-errors; 0.22.1 and 0.22.2 follow', 'PyPI', D.nat],
      ['17 Apr', 'firebird-base 2.0.3: a fix for Python 3.14', 'PyPI', D.grey],
      ['20 Apr', 'firebird-lib 2.0.1: Firebird 5 items in gstat and monitor', 'PyPI', D.nat],
      ['21 Oct', 'firebird-embedded: wheels of Firebird 3.0.14, 4.0.7 and 5.0.4', 'PyPI', D.fb],
      ['23 Oct', 'firebird-base 2.0.4: a roadmap, docs in Markdown', 'PyPI', D.grey],
      ['23 Oct', 'firebird-lib 2.1.0: role privileges, SQL SECURITY, driver 2.1', 'PyPI', D.nat]], { tw: 84, max: 392, c: D.nat, gap: 12 })
      .t(24, 392, 'Saturnin, Butler and firebird-uuid: no commits and no release in 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
