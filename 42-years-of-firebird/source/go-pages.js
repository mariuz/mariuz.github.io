// Firebird and Go in 2026, pages 1 to 9: how to read, who is who, the shapes of a driver, and firebirdsql.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, el, wash, shadow, tone } = K;
module.exports = ({ page, sheet, D, logo, M }) => {
const code = (s, x, y, lines, step = 22, size = 14.5, max = 276) => lines.forEach((l, i) => l && s.t(x, y + i * step, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), size, { c: CODE, max }));

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, and the blue Go gopher designed by Renee French, at the top. Under them a legend of six coloured marks: teal for firebirdsql, violet for fbx, orange for Firebird, blue for the layers on top, green for what is fixed or released, and amber for what is open or not confirmed.',
  'A Go program reaches a Firebird database through a driver, and in 2026 there were two worth a book. This one covers what happened to each during the year. Every date, version and number was read on 24 December 2026 from the repositories on GitHub, from clones of them, from the GitHub API, from pkg.go.dev and from the Go module proxy; nothing is from memory. firebirdsql was read at commit fb3c181c of 24 December and fbx at commit 6c517fd3 of 23 December. firebirdsql publishes no release notes, so a version here is a git tag and its date is the date of the tagged commit; “on master” means in the source of the main branch and not yet in a tag; “open” means an issue or pull request still open that day, which is not a promise. Descriptions of features come from the projects’ own READMEs, changelog, source code and pull request texts. One thing was run: the benchmark of pages 25 and 26, added on 25 December 2026. Nothing else was: no test of either project was executed, and the code on page 18 was written from the two READMEs and not compiled. A disclosure comes before everything else. The publisher of this site, Popa Marius Adrian (mariuz on GitHub), has five commits in firebirdsql since 2015, two of them in 2026, and two pull requests still open there; he has no commit, issue or pull request in fbx, but he is a public member of the FirebirdSQL organization on GitHub, which now hosts it, and two small Go programs of his use firebirdsql. A book from this site cannot be neutral by position, so it tries to be by method: each claim has its source under the page, the comparison pages use each project’s own words, and where the publisher’s hand is in a number the page says so. The book is an independent page, not a publication of the Firebird Project, of Google or the Go project, of Red Soft or of any maintainer named in it. It was researched and written with AI help (Claude), and the pictures are drawn by code. The Firebird logo is the Firebird Foundation’s file. The Go gopher was designed by Renee French and is licensed under the Creative Commons Attribution 4.0 licence; it is the file blue.svg from go.dev, shown unchanged, and its presence does not mean that she, Google or the Go project endorse this book. The Go logo is not shown: its guidelines ask for permission, so the book writes the name only. Go is a trademark of Google.',
  ['nk', 'fx', 'nkPkg', 'fxPkg', 'fblogos', 'fbbrand', 'gopherReadme', 'gopherBlog', 'gopherSvg', 'ccby', 'goBrand', 'logosrc', 'site'], () => {
    const L = [['firebirdsql', 'nakagami/firebirdsql, the driver for database/sql, since 2013', D.nk], ['fbx', 'FirebirdSQL/fbx, the new driver with an API of its own', D.fbx], ['Firebird', 'the database, versions 2.5 to 6', D.fb], ['Layers', 'ORMs, query builders and tools on top of a driver', D.lay], ['Fixed or released', 'in a tag, a release or a merged pull request', D.ok], ['Open', 'still open, planned, or not confirmed', D.open]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 260, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22))).join('') + '</g>' +
      logo('fb', 170, 160, 170) + logo('go', 400, 172, 150) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 378, 'The Firebird logo, and the Go gopher by Renee French (CC BY 4.0), each shown unchanged', 17, { ...A, c: MUT, max: 600 }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 24 December 2026 from GitHub, clones and pkg.go.dev.', 20, { max: 580 }) + T(70, 898, 'The publisher of this site has commits and two open pull requests in firebirdsql.', 18, { c: MUT, max: 580 }) + T(70, 922, 'An independent page; written with AI help; only the benchmark was run.', 18, { c: MUT });
  });

/* ---------- who is who ---------- */
sheet('who', 'Who is who',
  'Two drawings. First, a table comparing the two drivers in seven rows: repository, first commit, latest version, licence, the Go version needed, the Firebird versions named, and the kind of programming interface. Second, a dated list of how the two are related: fbx’s first commit in August 2025, its second commit two days later taking the wire protocol code from firebirdsql, its first version in December 2025, firebirdsql taking features back from fbx on 1 September 2026, and fbx’s arrival in the FirebirdSQL organization on 20 October 2026.',
  'Two drivers, thirteen years apart. firebirdsql is the work of Hajime Nakagami, who also wrote the pure Python driver of the same name. Its first commit is dated 27 August 2013, it has the MIT licence, and it does one thing: it registers itself with database/sql, the package of Go’s standard library through which most Go programs talk to SQL databases. On 24 December 2026 it had 989 commits and its latest tag was v0.9.25. fbx is of another kind and another age. Its first commit, by Artyom Smirnov, is dated 18 August 2025 and is titled “PGX interface, partial implementation and tests based on v5.7.5”: it is a port of pgx, Jack Christensen’s driver for PostgreSQL, to Firebird. Its licence file names two copyright holders, RED SOFT and Jack Christensen. Red Soft is the company behind Red Database, a database built from Firebird’s source, and fbx’s own description is “a driver and toolkit for working with Firebird / RedDatabase”. The two drivers are relatives. The second commit of fbx, two days after the first, is titled “Wire protocol implementation from nakagami/firebirdsql”, and the same Artyom Smirnov has 66 commits in firebirdsql, where he wrote the services API in 2023. The files that carried Nakagami’s copyright notice were removed by the end of October 2025, and today fbx depends only on his small ChaCha20 package; how much of the borrowed code lives on in other files, the book did not measure. Then the traffic turned around: on 1 September 2026 firebirdsql merged pull request #284, “Tests ported from Jaybird and new features ported from fbx driver”, which brought it protocols 18 and 19. Until October 2026 fbx lived on GitFlic under Red Soft’s name; its repository in the FirebirdSQL organization was created on 20 October 2026.',
  ['nk', 'fx', 'nkLicense', 'fxLicense', 'fxDoc', 'fxC1', 'fxC2', 'fxRename', 'gitflic', 'p284', 'pgx', 'nkContrib', 'fxChangelog', 'nkGomod', 'fxGomod'], [
    [432, s => s.cap('The two drivers').grid(15, 60, 600, [0, 126, 366], ['', 'firebirdsql', 'fbx'], [
      ['Repository', 'nakagami/firebirdsql', 'FirebirdSQL/fbx'],
      ['First commit', '27 August 2013', '18 August 2025'],
      ['Latest', 'v0.9.25, 13 December 2026', 'v0.8.0, 30 November 2026'],
      ['Licence', 'MIT', 'MIT'],
      ['Go needed', '1.22 or higher', '1.26.2 or higher'],
      ['Firebird', '2.5 or higher', '3 to 5 and 6 snapshots, in its tests'],
      ['Interface', 'database/sql only', 'its own, a pool, and database/sql'],
      ['Written by', 'Hajime Nakagami and contributors', 'four main authors; copyright RED SOFT']], { size: 17, pad: 8.5, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.fb, D.grey, D.grey], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })],
    [390, s => s.cap('How the two are related').tl(20, 60, [
      ['18 Aug 2025', 'fbx begins: the pgx interface, based on pgx v5.7.5', 'fbx', D.fbx],
      ['20 Aug 2025', '“Wire protocol implementation from nakagami/firebirdsql”', 'fbx', D.fbx],
      ['11 Dec 2025', 'fbx 0.1: “Initial public release”, says its changelog', 'fbx', D.fbx],
      ['1 Sep 2026', '“New features ported from fbx driver”: protocols 18 and 19', '#284', D.nk],
      ['20 Oct 2026', 'The fbx repository is created in the FirebirdSQL organization', 'fbx', D.fbx],
      ['26 Oct 2026', 'fbx v0.7.0, its first release on GitHub', 'fbx', D.fbx]], { tw: 112, max: 380, c: D.fbx, gap: 9, size: 17 })
      .t(24, 366, 'The titles in quotation marks are commit and pull request titles.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the shapes ---------- */
sheet('shapes', 'Two shapes of a driver',
  'Two drawings. First, a diagram with a Go program at the top. On the left it calls database/sql, the standard library package with its own pool, which calls the firebirdsql driver. On the right it calls fbx directly, through a connection or the fbxpool pool; a third, thinner path goes from database/sql to fbx’s stdlib adapter. Both drivers go straight over TCP to the Firebird server, marked with the official Firebird logo; no client library is involved. The Go gopher stands beside the program. Second, a table of what each shape gives.',
  'Both drivers in this book take the same road to the server: they are written entirely in Go, open a TCP socket to port 3050 and speak the Firebird wire protocol themselves. Neither uses cgo, and neither needs fbclient, the client library that ships with Firebird. That keeps a Go program what Go programmers expect it to be, a single static file that cross-compiles with one command, and its price is the usual one for a wire driver: every new protocol version, login plugin and data type has to be written again by the driver’s authors. What differs is the shape of the programming interface. firebirdsql is a driver for database/sql and nothing else. A program imports it for its side effect, opens a database by the name “firebirdsql”, and from there on uses the standard library: sql.DB with its built-in pool, Query, Exec, Scan, Begin. Any library written for database/sql works on top of it, and the same code talks to another database tomorrow. The price is that database/sql knows nothing of Firebird, so what is special, batches, scrollable cursors, events, the services, lives in side doors: extra functions in the package, or methods reached through sql.Conn.Raw. fbx follows pgx. Its main interface is its own: fbx.Connect returns a connection whose methods take a context and return Firebird’s types, fbxpool is a pool with the same methods, and everything Firebird-specific is a method or a package. For code that wants database/sql, an adapter in the package stdlib registers a driver named “fbx”. The price of that shape is that the richer interface ties a program to fbx.',
  ['nkReadme', 'fxReadme', 'fxDoc', 'fxStd', 'fxPool', 'nkGomod', 'fxGomod', 'godb', 'pgx'], [
    [452, s => {
      s.cap('Who talks to whom');
      s.box(165, 56, 300, 50, D.ink, 'Your Go program', '', { size: 21, mid: 1 }).logo('go', 500, 44, 78);
      s.arr(230, 108, 150, 130).arr(400, 108, 470, 130);
      s.box(15, 134, 290, 70, D.lay, 'database/sql', 'Go’s standard library, with its own pool', { size: 20, ss: 15.5 });
      s.box(325, 134, 290, 70, D.fbx, 'fbx.Conn or fbxpool', 'fbx’s own interface, in the manner of pgx', { size: 20, ss: 15.5 });
      s.arr(110, 206, 110, 236, D.lay).arr(270, 206, 370, 236, D.lay, 2.5).arr(500, 206, 500, 236, D.fbx);
      s.box(15, 240, 240, 70, D.nk, 'firebirdsql', 'the driver named “firebirdsql”', { size: 20, ss: 15.5 });
      s.box(325, 240, 290, 70, D.fbx, 'fbx', 'also a driver named “fbx”, in stdlib', { size: 20, ss: 15.5 });
      s.arr(135, 312, 220, 346, D.nk).arr(470, 312, 400, 346, D.fbx);
      s.box(150, 350, 330, 78, D.fb, 'Firebird server', 'TCP, port 3050; no fbclient', { size: 21, ss: 16 }).logo('fb', 404, 356, 66);
    }],
    [370, s => s.cap('What each shape gives').grid(15, 60, 600, [0, 150, 372], ['', 'firebirdsql', 'fbx'], [
      ['Interface', 'database/sql', 'its own; database/sql through stdlib'],
      ['Pool', 'the one in database/sql', 'fbxpool, or the one in database/sql'],
      ['Firebird’s extras', 'side doors: sql.Conn.Raw', 'methods and packages'],
      ['Other libraries', 'any written for database/sql', 'through stdlib, or made for fbx'],
      ['Needs', 'Go only: no cgo, no fbclient', 'Go only: no cgo, no fbclient']], { size: 16.5, pad: 11, marks: [D.grey, D.grey, D.grey, D.grey, D.ok], cc: { 1: '#1f5a60', 2: '#4a3f7a' } }), 1],
  ]);

/* ---------- firebirdsql ---------- */
sheet('nk', 'firebirdsql: the driver for database/sql',
  'Two drawings. First, a table of facts about firebirdsql: where it lives, since when, its latest tag, its licence, the Go and Firebird versions it names, what its tests run on, and its size. Second, a list with green ticks of what it offers, and three amber rings for what it does not have: named parameters, a last insert id, and release notes.',
  'The README of firebirdsql opens with one line, “Firebird RDBMS https://firebirdsql.org SQL driver for Go”, and two requirements: Firebird 2.5 or higher, Go 1.22 or higher. On 24 December 2026 its latest tag was v0.9.25, of 13 December; pkg.go.dev shows the same version and counts 104 modules that import it. The licence is MIT. After thirteen years it is still numbered 0.9: there is no 1.0 tag. What the name covers grew more in 2026 than in several years before. In January the driver offered a server the protocols up to Firebird 4, had no structured errors, and a login could be pushed down to the weakest plugin without the program noticing. In December it has protocols 18 and 19 of Firebird 5, the batch interface, scrollable cursors, BLOBs sent inline with their rows, array columns, an error type that carries Firebird’s codes and SQLSTATE, allow-lists for login plugins and ciphers, and a way to reach a server through a tunnel of the program’s own. Much of that sits beside database/sql rather than inside it, as page 8 shows. The code is small enough to read: 14,658 hand-written lines in 46 files, plus generated tables of error messages and time zones, and 22,075 lines of tests with 510 test functions. The tests run on every change against Firebird 2.5, 3, 4 and 5 in containers, with Go 1.22, 1.23 and 1.27 and the race detector on. A careful user will miss three things. Placeholders are positional question marks only; names given with sql.Named are ignored. LastInsertId always returns -1, with the comment that Firebird has no default id, so a program uses RETURNING. And there are no release notes: no GitHub release, no changelog file. The history is in the tags, the commits and the pull requests, and that is where the next pages read it.',
  ['nk', 'nkReadme', 'nkGomod', 'nkLicense', 'nkCi', 'nkTags', 'nkPkg', 'nkDriver18', 'nkResult', 'nkTests'], [
    [432, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'nakagami/firebirdsql'], [
      ['Since', '27 August 2013; 989 commits'],
      ['Latest', 'v0.9.25, 13 December 2026; 26 version tags'],
      ['Licence', 'MIT'],
      ['Go', '1.22 or higher'],
      ['Firebird', '“2.5 or higher”, says the README'],
      ['Tested with', 'Go 1.22, 1.23, 1.27; Firebird 2.5, 3, 4, 5'],
      ['Depends on', 'five small packages; no cgo'],
      ['Size', '14,658 lines by hand; 22,075 lines of tests']], { size: 17.5, pad: 10 })],
    [390, s => {
      s.cap('What it has, and what it does not');
      s.list(24, 84, ['A database/sql driver, named “firebirdsql”', 'Srp256 and Srp logins; ChaCha and Arc4 encryption', 'Events, and the services: backup, users, trace', 'New in 2026: batches, scrollable cursors, arrays', 'Cancelling a query through its context'], 34, 18.5, 440, D.ok);
      s.dots(24, 262, ['No named parameters: positional ? only', 'LastInsertId returns -1; use RETURNING', 'No release notes: tags, commits and pull requests'], 30, 18.5, 440, D.open);
      s.logo('fb', 504, 118, 96);
      s.t(24, 366, 'Read from README.md, go.mod and the source at commit fb3c181c.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nk-year', 'firebirdsql in 2026: ten tags',
  'Two drawings. First, a dated list of the ten tags of 2026, from v0.9.16 on 9 March to v0.9.25 on 13 December, with what each brought. Second, a bar chart of commits per month in 2026: none in January, 19 in February, 47 in March, 14 in April, 23 in May, 10 in June, none in July, 3 in August, 5 in September, 23 in October, 11 in November and 11 in December.',
  'The last tag before 2026 was v0.9.15, of 9 April 2025. The rest of that year brought fifteen commits, and none at all between the end of October 2025 and 12 February 2026. Then the repository woke: 166 commits in 2026 against 15 in 2025, and ten tags between 9 March and 13 December. The first, v0.9.16, gathered a month of pull requests from outside: an error type, FbError, that exposes Firebird’s error codes; a NOWAIT isolation level; and an option for wire compression. v0.9.17, eighteen days later, was the largest in commits, 43 of them, nearly all from one contributor who signs as M1xA and whose account is AnyCPU: a clean-up of error handling and character sets, and the change that makes SRP keys come from a cryptographic random source. v0.9.18 is a single fix. v0.9.19 in May settled how transactions behave in autocommit mode and gave FbError its SQLSTATE. Then no tag for three and a half months, though master kept moving until June. v0.9.20, on 1 September, is the release of the year: 28 commits that carry protocols 18 and 19, the batch interface, scrollable cursors and inline BLOBs from pull request #284, the allow-lists for login plugins and ciphers, bounds checks on everything a server sends, and the end of a dependency on a decimal library. The autumn tags came quickly: trace sessions that can be cancelled, array columns, contexts honoured everywhere, time zone repairs, and in November the fix that stopped the driver from sending a login password in clear. v0.9.25 added a custom dialer and repaired compression. Five more commits sat on master, untagged, on 24 December. No source says why the two quiet periods happened; the book does not guess.',
  ['nkTags', 'nkCommits', 't16', 't17', 't18', 't19', 't20', 't21', 't22', 't23', 't24', 't25', 'p284', 'p268', 'p274', 'p294', 'p331', 'p337', 'p342'], [
    [500, s => s.cap('What each tag brought').tl(20, 56, [
      ['9 Mar', 'The first tag in eleven months: FbError, NOWAIT, a compression option', 'v0.9.16', D.nk],
      ['27 Mar', 'A clean-up in 43 commits; SRP keys from crypto/rand', 'v0.9.17', D.nk],
      ['5 Apr', 'One fix: time zone parameters follow the bind type', 'v0.9.18', D.grey],
      ['17 May', 'A commit after each Exec in autocommit; SQLSTATE in FbError', 'v0.9.19', D.nk],
      ['1 Sep', 'Protocols 18 and 19, batches, scrollable cursors; login allow-lists', 'v0.9.20', D.fb],
      ['17 Sep', 'Trace sessions that can be cancelled; record counts', 'v0.9.21', D.grey],
      ['6 Oct', 'Array columns; the context honoured in connect and commit', 'v0.9.22', D.nk],
      ['22 Oct', 'Time zone repairs; tests under the race detector', 'v0.9.23', D.grey],
      ['28 Nov', 'No password in clear; Go 1.27 scanning; deferred cursor close', 'v0.9.24', D.red],
      ['13 Dec', 'A custom dialer; compression that works on Firebird 3 to 5', 'v0.9.25', D.nk]], { tw: 78, max: 410, c: D.nk, gap: 4, size: 16.5 })],
    [322, s => s.cap('Commits on master in each month of 2026: 166 in all').bars(24, 56, M.nk, { lw: 120, bw: 330, step: 21.5, size: 16.5, bh: 13, c: D.nk, max: 47 }), 1],
  ]);

sheet('nk-wire', 'firebirdsql: protocols, logins, encryption',
  'Two drawings. First, a table of wire protocol versions and when firebirdsql gained them: 10 to 13 since 2014; 14 to 17 in October 2021; 18 and 19 in v0.9.20 of 1 September 2026; 20, of Firebird 6, not offered. Second, four plaques: login plugins Srp256, Srp and Legacy_Auth; wire encryption ChaCha64, ChaCha and Arc4 with three policies; wire compression with zlib, off by default; and Legacy_Auth, still in the default list.',
  'A wire driver is only as current as the protocol versions it has learned. firebirdsql offers a server ten of them, 10 to 19, and the server picks the highest both know. The old ones have been there since 2014, when Firebird 3 was still in development; 14 to 17 arrived in one commit of October 2021; and 2026 added the last two, 18 and 19, on 1 September in v0.9.20. The README says what they are for: 16 and later, Firebird 4, carry the batch interface; 18, Firebird 5, scrollable cursors; 19, Firebird 5.0.3, BLOBs sent inline with the row. Firebird’s own header file defines one more, version 20, for Firebird 6: neither driver in this book offers it, and page 23 says what that means. Login is by Srp256 first, then Srp, then Legacy_Auth, the old scheme of Firebird 2.5. Until June a server, or someone pretending to be one, could choose the weakest of the three and the driver followed. Since v0.9.20 a program can give auth_plugin_list, an allow-list the server’s choice must belong to, and wire_crypt has three values that mirror the server’s own setting: disabled, enabled, which is the default and encrypts when the server offers it, and required, which refuses any connection that would not be encrypted. The ciphers are ChaCha64, ChaCha and Arc4, in that order of preference, and wire_crypt_plugin can strike the weak Arc4 from the list. The README is frank about the defaults: they stay permissive so that old servers keep working, and on a network that is not trusted a program should ask for required. Compression with zlib is an option since v0.9.16; by the project’s own account, in pull request #342, it did not work against Firebird 3, 4 and 5 until v0.9.25.',
  ['nkWire', 'nkConsts', 'nkReadme', 'nkAuth', 'nkCrypt', 'nkChannel', 'nkDsn', 'fbProto', 'p284', 'p274', 'p202', 'p342', 't20'], [
    [432, s => s.cap('Protocol versions, and when the driver learned them').grid(15, 60, 600, [0, 110, 340], ['Protocol', 'Firebird, and what it adds', 'In firebirdsql'], [
      ['10 to 13', '2.5; 13 is Firebird 3.0', 'since 2014'],
      ['14 to 17', '3.0 and 4.0; 16 has batches', 'October 2021'],
      ['18', '5.0: scrollable cursors', 'v0.9.20, 1 September 2026'],
      ['19', '5.0.3: inline BLOBs', 'v0.9.20, 1 September 2026'],
      ['20', '6.0: flags for prepare', 'not offered']], { size: 17, pad: 12, marks: [D.grey, D.grey, D.nk, D.nk, D.open] })
      .t(24, 348, 'What each version adds: the driver’s README, and Firebird’s protocol.h for 20.', 17, { c: MUT, max: 580 })
      .t(24, 374, 'All ten versions, 10 to 19, are offered at connect; the server chooses.', 17, { c: MUT, max: 580 })
      .t(24, 400, 'ProtocolVersion() tells a program which one was agreed.', 17, { c: MUT, max: 580 })],
    [390, s => {
      s.cap('Login and the wire');
      s.box(20, 60, 290, 104, D.nk, 'Login plugins', 'Srp256, Srp, Legacy_Auth, in that order; auth_plugin_list narrows the list', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 104, D.nk, 'Wire encryption', 'ChaCha64, ChaCha, Arc4; wire_crypt is disabled, enabled or required', { size: 20, ss: 15.5 });
      s.box(20, 176, 290, 104, D.grey, 'Wire compression', 'zlib, off unless wire_compress is set; working on Firebird 3 to 5 from v0.9.25', { size: 20, ss: 15.5 });
      s.box(320, 176, 290, 104, D.open, 'Legacy_Auth', 'still in the default list; leave it out of auth_plugin_list to refuse it', { size: 20, ss: 15.5 });
      s.t(24, 318, 'The default, wire_crypt=enabled, accepts a connection without encryption.', 17, { c: MUT, max: 580 });
      s.t(24, 344, 'The services API has no required mode and always allows Legacy_Auth.', 17, { c: MUT, max: 580 });
      s.t(24, 370, 'Read from wireprotocol.go, auth_plugin.go, wire_crypt.go and the README.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nk-sec', 'The year firebirdsql was hardened',
  'Two drawings. First, a dated list of six fixes that concern security: SRP keys from a cryptographic random source in March; allow-lists against downgrade in June; bounds checks on everything a server sends in June and August; no login password in clear in November; SRP completed when the server switches plugin in November; and compression repaired in December. Second, a table of five changes of 2026 that can break an existing program.',
  'Most of the commits of 2026 added no feature. They made the driver harder to fool, and the pull requests say so in plain words, which is why this page can be written. In March, #233 replaced Go’s ordinary random number generator with the cryptographic one for the SRP keys and salts of the login. In June, #274 added the allow-lists and the required mode of the previous page, so that a server in the middle can no longer talk a client down to Legacy_Auth or to no encryption. In June and August, #276 and #279 put a bounds check on every length the server supplies; before, a hostile server could crash the client or make it allocate without limit. The gravest is #331, of 8 November. Its text begins: “the driver sends the login password in cleartext whenever a connection has no cipher”. The driver had put the password into every attach request, at every protocol version, although a Firebird 3 server ignores it there; on a connection without wire encryption it travelled readable, next to the SRP proof whose whole purpose is to avoid that. Since v0.9.24 no password is sent, only the proof or, for the old plugin, its hash. A week later #333 repaired the SRP login when a server switches plugins, which had made even the default connection string fail against a Firebird 3 with encryption off. Hardening also moved some furniture, and the second panel lists what a program written for last year’s driver should check. The largest is in v0.9.20: NUMERIC, DECIMAL and DECFLOAT values now arrive as strings in the canonical form that Firebird’s own client and Jaybird use, so 12.00 is “12.00” and no longer “12”. The same tag also broke something by accident: a ten-second bound on some reads made slow commits fail, reported as #288 and fixed in v0.9.22. Whether any of these has a CVE number was not looked up.',
  ['p233', 'p274', 'p276', 'p279', 'p331', 'p333', 'p342', 'p268', 'p238', 'p251', 'p327', 'i288', 'p293', 'nkReadme', 't20', 't24'], [
    [452, s => s.cap('In the words of the pull requests').tl(20, 56, [
      ['21 Mar', 'SRP keys and salts come from crypto/rand, not math/rand', '#233', D.nk],
      ['6 Jun', 'Allow-lists, and wire_crypt=required: no downgrade of the login', '#274', D.nk],
      ['19 Aug', 'Every length a server sends is checked before it is used', '#279', D.nk],
      ['8 Nov', 'The login password is no longer sent in clear without encryption', '#331', D.red],
      ['14 Nov', 'SRP completes when the server switches plugin; Legacy_Auth hash', '#333', D.red],
      ['13 Dec', 'wire_compress works on Firebird 3, 4 and 5', '#342', D.grey]], { tw: 78, max: 400, c: D.nk, gap: 12, size: 17.5 })
      .t(24, 430, 'The dates are those of the commits on master; the right column is the pull request.', 16.5, { c: MUT, max: 580 })],
    [370, s => s.cap('Changes of 2026 that can break a program').grid(15, 60, 600, [0, 100], ['Tag', 'What changed'], [
      ['v0.9.16', 'a text BLOB is scanned as a string, no longer as []byte'],
      ['v0.9.19', 'in autocommit mode every Stmt.Exec is committed'],
      ['v0.9.20', 'NUMERIC and DECFLOAT strings keep their zeros: “12.00”'],
      ['v0.9.20', 'slow commits failed after ten seconds; fixed in v0.9.22'],
      ['v0.9.24', 'firebirdsql_createdb no longer forces pages of 4,096 bytes']], { size: 17, pad: 10.5, marks: [D.open, D.open, D.open, D.red, D.open] }), 1],
  ]);

sheet('nk-types', 'firebirdsql: what a column becomes',
  'Two drawings. First, a table of Firebird column types and the Go value firebirdsql returns for each: int64 for the integer types; a string for NUMERIC and DECIMAL with a scale, for INT128 and for DECFLOAT; float64 for FLOAT and DOUBLE PRECISION; time.Time for dates and times with or without a time zone; bool for BOOLEAN; a string for CHAR, VARCHAR and text BLOBs; a byte slice for other BLOBs; and an ArrayValue for arrays. Second, three plaques about exact numbers, time zones and arrays.',
  'database/sql asks a driver to hand back one of a few plain Go types, and lets the program’s Scan convert from there. So the interesting question about a driver is what it does with the types of Firebird 4 and 5 that have no plain Go counterpart. firebirdsql’s answer is the string. An INT128 column, a NUMERIC or DECIMAL with digits after the point, and both sizes of DECFLOAT all arrive as decimal text, exact to the last digit, which a program can scan into a string or hand to the decimal library of its choice. Until May the driver used a decimal library itself; pull request #268 removed it, wrote the formatting by hand to match Firebird’s client byte for byte, and in passing fixed a crash on NaN and Infinity and a mistake from 2018 that skewed the exponent of some DECFLOAT(34) values. Whole numbers of any width up to BIGINT are int64. Dates and times are time.Time. For the types without a zone the driver has to invent one, and it uses the timezone option of the connection string or, without it, the machine’s local zone; the README advises timezone=UTC where several machines read the same rows. The WITH TIME ZONE types of Firebird 4 carry their zone on the wire, and the driver maps Firebird’s zone numbers through a table regenerated in October from the 2026e time zone data. BOOLEAN is bool. Text is a string, decoded from the connection’s character set, for which the driver has converters for twenty-six national sets; a text BLOB is a string too since v0.9.16, and any other BLOB a byte slice. Array columns, a Firebird feature few drivers bother with, came in v0.9.22: a program scans them into the generic types FlatArray[T] or Array[T]. Their limits are stated: no NULL elements, no WITH TIME ZONE elements, and no arrays as batch parameters.',
  ['nkXsql', 'nkRows', 'nkDecfloat', 'nkArray', 'nkCharset', 'nkReadme', 'p268', 'p294', 'p308', 'p312', 'p313', 'p267'], [
    [500, s => s.cap('Scanned into an empty interface').grid(15, 56, 600, [0, 270], ['Firebird type', 'Go value'], [
      ['SMALLINT, INTEGER, BIGINT', 'int64'],
      ['NUMERIC, DECIMAL with a scale', 'string, such as “12.00”'],
      ['INT128', 'string'],
      ['FLOAT, DOUBLE PRECISION', 'float64'],
      ['DECFLOAT(16), DECFLOAT(34)', 'string; NaN and Infinity too'],
      ['DATE, TIME, TIMESTAMP', 'time.Time, in the timezone option or local'],
      ['TIME, TIMESTAMP WITH TIME ZONE', 'time.Time, in the column’s zone'],
      ['BOOLEAN', 'bool'],
      ['CHAR, VARCHAR', 'string; []byte for OCTETS'],
      ['BLOB', 'string for text; []byte otherwise'],
      ['ARRAY', 'ArrayValue; scan into FlatArray[T]']], { size: 17, pad: 9.5, marks: [D.grey, D.nk, D.nk, D.grey, D.nk, D.grey, D.nk, D.grey, D.grey, D.grey, D.nk] })],
    [322, s => {
      s.cap('Three things to know');
      s.box(20, 60, 190, 150, D.nk, 'Exact numbers', 'as text, in the form Firebird’s own client prints; no decimal library since v0.9.20', { size: 19, ss: 15 });
      s.box(220, 60, 190, 150, D.nk, 'Time zones', 'named zones through a table from tzdata 2026e; an unknown zone falls back to UTC', { size: 19, ss: 15 });
      s.box(420, 60, 190, 150, D.nk, 'Arrays', 'since v0.9.22: FlatArray[T] and Array[T]; no NULL elements', { size: 19, ss: 15 });
      s.t(24, 248, 'The marked rows are the types of Firebird 4, and arrays.', 17, { c: MUT, max: 580 });
      s.t(24, 274, 'Read from xsqlvar.go, rows.go, decfloat.go and array.go.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('nk-more', 'firebirdsql: beside database/sql',
  'Two drawings. First, four plaques for what lives outside database/sql: batches, scrollable cursors, events and the services. Second, a card with the form of the connection string, and a table of seven of its options with their defaults.',
  'database/sql has no word for a batch, a cursor that goes backwards, an event or a backup. A driver that wants to offer them has to build beside the standard library, and firebirdsql does it in two ways. Events and the services are packages of functions that open their own connections. NewFBEvent takes a connection string and returns an object on which a program subscribes to POST_EVENT names with a callback or a channel; this part dates from 2019 and was made safer to close in 2026. The services side has five managers: for the Service Manager itself, with the server’s version, log and database statistics; for gbak backup and restore; for nbackup; for maintenance in the manner of gfix, with sweep, validation, shutdown and limbo transactions; for users; and for trace sessions, which since v0.9.21 can be cancelled through a context. The newer features take the other way: they are methods of the driver’s own connection, which a program reaches from database/sql through sql.Conn.Raw. PrepareBatch gives the batch interface of Firebird 4, with Add, Flush and Exec, and a result that counts what each row did; BLOB and array parameters are refused. QueryScrollable gives a cursor of Firebird 5 that can fetch the next, prior, first, last, an absolute or a relative row. ExecImmediate runs a statement without preparing it, and ProtocolVersion and WireCipher report what was negotiated. The connection string is a URL without its scheme: user, password, host, an optional port, the database path, then options. The README warns about one thing with particular care: the second driver name, “firebirdsql_createdb”, creates the database on every new connection the pool opens, and overwrites one that exists.',
  ['nkBatch', 'nkScroll', 'nkEvent', 'nkSub', 'nkSvc', 'nkBackup', 'nkNbackup', 'nkMaint', 'nkUser', 'nkTrace', 'nkTraceMd', 'nkDsn', 'nkReadme', 'p284', 'p286', 'p290'], [
    [398, s => {
      s.cap('Four side doors');
      s.box(20, 60, 290, 112, D.nk, 'Batches', 'PrepareBatch, Add, Exec: the batch interface of Firebird 4; new in v0.9.20', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 112, D.nk, 'Scrollable cursors', 'QueryScrollable: next, prior, first, last, absolute, relative; Firebird 5', { size: 20, ss: 15.5 });
      s.box(20, 184, 290, 112, D.grey, 'Events', 'NewFBEvent and Subscribe, with a callback or a channel; since 2019', { size: 20, ss: 15.5 });
      s.box(320, 184, 290, 112, D.grey, 'Services', 'backup and restore, nbackup, maintenance, users, trace; since 2023', { size: 20, ss: 15.5 });
      s.t(24, 334, 'Batches, cursors and ExecImmediate are reached through sql.Conn.Raw.', 17, { c: MUT, max: 580 });
      s.t(24, 360, 'Events and services open connections of their own.', 17, { c: MUT, max: 580 });
    }],
    [424, s => {
      s.cap('The connection string, and seven of its options');
      s.a(shadow(315, 108, 290, 4) + K.R(15, 56, 600, 48, '#fffdf4', 4));
      code(s, 28, 76, ['user:password@host:3050/path/to/database.fdb', '    ?wire_crypt=required&auth_plugin_list=Srp256,Srp'], 19, 15, 570);
      s.grid(15, 118, 600, [0, 196, 330], ['Option', 'Default', 'What it does'], [
        ['auth_plugin_name', 'Srp256', 'the login plugin tried first'],
        ['auth_plugin_list', 'all three', 'the plugins a server may choose'],
        ['wire_crypt', 'enabled', 'disabled, enabled or required'],
        ['wire_compress', 'false', 'zlib compression'],
        ['charset', 'UTF8', 'the connection character set'],
        ['timezone', 'none', 'the zone for values without one'],
        ['column_name_to_lower', 'false', 'lower-case column names, for sqlx']], { size: 16.5, pad: 8.5 });
    }, 1],
  ]);

sheet('nk-people', 'Who keeps firebirdsql',
  'Two tables. The first lists who wrote the 166 commits of 2026: AnyCPU 73, Hajime Nakagami 48, demen1n 13, alexeykovyazin 7, the Copilot coding agent 5, Makarechi 4, deadnews 4, denernun 3, mariuz 2, and six more accounts with seven commits between them. The second shows the tracker in 2026: 14 issues opened, 27 closed, 2 open; 141 pull requests opened, 117 merged, 2 open.',
  'Hajime Nakagami owns the repository, and the history shows how he keeps it. Of the 989 commits, 732 are his. In 2026 he wrote 48, and eighteen of those are merges, because the year’s work came mostly from other hands and went through his: all 117 pull requests merged in 2026 were merged by him, as were all 179 in the repository’s life. One person merging everything is a fact a user should weigh, and so is the other side of it: he wrote 134 comments during the year, and a reported bug was sometimes fixed the same day, as #280 was in August. The largest contributor of 2026 is the account AnyCPU, who signs commits as M1xA: 73 commits and 72 merged pull requests, nearly all of the hardening described on page 6, each with a long text that explains the fault, the fix and the tests. Dmitry, as demen1n, came in June and wrote most of December, including the five commits that sit untagged on master. Alexey Kovyazin brought the largest single change, #284, and array columns after it; seven of his fourteen pull requests were merged and seven were not, among them transaction presets and a lock timeout. Others gave one thing each: Makarechi the NOWAIT level, cancellable traces and Go 1.27 scanning; deadnews the backup options; Dener Rocha the context fixes; Micah Parks the dialer. The publisher of this site is in the table with two commits: the merge of a branch in his fork, for wire compression in #202, whose code was written by GitHub’s Copilot coding agent and which did not work on Firebird 3 to 5 until #342; and #320, which sends a cursor’s close together with the next request. His other two pull requests of the year, #317 and #318, are about Firebird 6 and are still open. GitHub lists 32 contributors with an account; git knows 45 names.',
  ['nkContrib', 'nkCommits', 'nkMerged', 'nkIssues', 'p284', 'p202', 'p320', 'p317', 'p318', 'p342', 'i280', 'i311', 'i315', 'p200', 'p321', 'p337'], [
    [470, s => s.cap('Commit authors in 2026').grid(15, 56, 600, [0, 220, 310], ['Author', 'Commits', 'What'], [
      ['AnyCPU (M1xA)', '73', 'hardening, clean-up, tests'],
      ['Hajime Nakagami', '48', 'the author; 18 are merges'],
      ['demen1n (Dmitry)', '13', 'pool, batch and compression fixes'],
      ['alexeykovyazin', '7', 'protocols 18 and 19, arrays'],
      ['Copilot coding agent', '5', 'the compression code of #202'],
      ['Makarechi', '4', 'NOWAIT, trace, Go 1.27 scanning'],
      ['deadnews', '4', 'backup options, replica mode'],
      ['denernun (Dener Rocha)', '3', 'contexts and deadlines'],
      ['mariuz', '2', 'the publisher of this site'],
      ['six more accounts', '7', 'single fixes; the dialer']], { size: 17, pad: 8.5, marks: [D.nk, D.nk, D.nk, D.nk, D.grey, D.nk, D.nk, D.nk, D.open, D.nk] })
      .t(24, 452, '166 commits by author date; 15 in the whole of 2025.', 16.5, { c: MUT, max: 580 })],
    [352, s => s.cap('The tracker in 2026').grid(15, 60, 600, [0, 170, 270, 450], ['', 'Opened', 'Closed', 'Open today'], [
      ['Issues', '14', '27', '2'],
      ['Pull requests', '141', '117 merged, 22 not', '2']], { size: 18, pad: 13, marks: [D.nk, D.nk] })
      .t(24, 200, '137 issues and 212 pull requests in the life of the repository.', 17, { c: MUT, max: 580 })
      .t(24, 226, 'Open issues: #311, transactions in autocommit; #315, follow-ups of #284.', 17, { c: MUT, max: 580 })
      .t(24, 252, 'Open pull requests: #317 and #318, both about Firebird 6, both by mariuz.', 17, { c: MUT, max: 580 })
      .t(24, 290, 'Every merge of 2026 was made by Hajime Nakagami.', 17, { c: '#7a2a20', max: 580 }), 1],
  ]);
};
