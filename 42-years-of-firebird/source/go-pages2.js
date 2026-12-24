// Firebird and Go in 2026, pages 10 to 17: fbx, and the two drivers side by side.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { R, shadow } = K;
module.exports = ({ sheet, D, M }) => {
const code = (s, x, y, lines, step = 22, size = 14.5, max = 276) => lines.forEach((l, i) => l && s.t(x, y + i * step, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), size, { c: CODE, max }));

/* ---------- fbx ---------- */
sheet('fbx', 'fbx: the new driver',
  'Two drawings. First, a table of facts about fbx: its first commit, its arrival on GitHub, its latest version, its licence, the Go version it needs, its module path, what its tests run against, and its size. Second, a list with green ticks of what it offers, and three amber rings for its limits: five character sets, no protocol older than 13, and no statement of how stable it is.',
  'fbx describes itself in its README as “a pure Go driver for Firebird”, and then says what kind: “The driver is designed as a richer native Go client than a minimal database/sql adapter: it exposes a high-level fbx.Conn API, connection pooling for production workloads, a database/sql compatibility layer, typed Firebird values, tracing hooks, and modern Firebird features.” Its package documentation adds a second database to the first: “a driver and toolkit for working with Firebird / RedDatabase”. On 24 December 2026 its latest version was v0.8.0, of 30 November, and 28 more commits were on the main branch. The repository in the FirebirdSQL organization is two months old, created on 20 October 2026, but the code is not: 1,039 of its 1,179 commits were already there at v0.7.0, six days after the move, and the first is dated 18 August 2025. The module path changed twice on the way and is now github.com/firebirdsql/fbx, in lower case; pkg.go.dev answers only to that spelling. It is by far the larger of the two drivers: 54,945 lines of Go outside the tests and 63,103 in them, with 1,556 test functions, 44 runnable examples and 94 benchmarks, none of whose results are published. A reader should hold three limits against the list of features. fbx implements five character sets, UTF8, NONE, OCTETS, ASCII and UNICODE_FSS; the national ones, WIN1251, ISO8859_1 and the rest, are commented out in its source, so a connection in one of them is refused. It offers a server protocols 13 to 19 and none older, which puts Firebird 2.5 out of reach. And nothing in the README, the changelog or the package documentation says how stable the interfaces are: there is no word such as beta, every version begins with a zero, and one configuration field was renamed on the main branch ten days after v0.8.0.',
  ['fx', 'fxReadme', 'fxDoc', 'fxChangelog', 'fxLicense', 'fxGomod', 'fxCi', 'fxRename', 'fxPkg', 'fxEnc', 'fxProto', 'fxRel', 'fp76'], [
    [432, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'FirebirdSQL/fbx'], [
      ['Since', '18 August 2025; 1,179 commits'],
      ['On GitHub', 'since 20 October 2026; before that on GitFlic'],
      ['Latest', 'v0.8.0, 30 November 2026; 28 commits after it'],
      ['Licence', 'MIT; RED SOFT and Jack Christensen'],
      ['Go', '1.26.2 or higher'],
      ['Module', 'github.com/firebirdsql/fbx, in lower case'],
      ['Tested with', 'Firebird 3, 4, 5, master; Red Database 3 to 6'],
      ['Size', '54,945 lines; 63,103 lines of tests']], { size: 17.5, pad: 10 })],
    [390, s => {
      s.cap('What it has, and its limits');
      s.list(24, 84, ['An interface of its own, with a context in every call', 'fbxpool, a pool; and a database/sql driver, “fbx”', 'Typed values: Int128, Numeric, DecFloat16, DecFloat34', 'Events, services, batches, arrays, named arguments', 'Firebird 6: schemas and search_path'], 34, 18.5, 560, D.ok);
      s.dots(24, 262, ['Five character sets: no WIN1251, no ISO8859_1', 'Protocols 13 to 19 only: no Firebird 2.5', 'No statement of stability; every version is 0.x'], 30, 18.5, 560, D.open);
      s.t(24, 366, 'Read from README.md, doc.go, go.mod and the source at commit 6c517fd3.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('fbx-design', 'fbx: how it is built',
  'Two drawings. First, a table of the nine packages of fbx and what each is for: fbx, fbconn, fbproto, fbtype, fbxpool, stdlib, fbevent, fbservice and tracelog. Second, a dated list of the versions of pgx that fbx has ported: 5.7.5 at the start in August 2025, 5.8.0 in version 0.3 of April 2026, 5.9.2 in 0.5.0 of June, and 5.10.0 in 0.6.0 of September.',
  'fbx is built in layers, and a program may enter at any of them. At the bottom, fbproto holds the wire protocol: one file for each kind of message, the XDR encoding, the login plugins and the ciphers. Above it, fbconn is what its documentation calls a low-level driver that “operates at nearly the same level” as the C library libfbclient: attach, prepare, execute, fetch, open a BLOB, queue an event, start a service. It also parses the connection string. fbtype converts between Go values and Firebird’s, with a codec for each type and a map that a program can extend. The root package, fbx, is the one most programs use: Conn, Tx, Rows, prepared statements with a cache of 512 by default, batches, named arguments, and helper functions that collect rows into slices, maps and structs by column name. fbxpool wraps the same interface around a pool. stdlib is the adapter for database/sql; fbevent and fbservice are the events and the services; tracelog turns the tracing hooks into a logger. Anyone who knows pgx has seen this plan before, down to the names: pgxpool became fbxpool, pgconn fbconn, pgtype fbtype. The first version’s changelog says so in one line, “Most of PGX driver ported to Firebird Wire protocol”, and the port did not stop there. Each later changelog has entries that begin “Port pgx”, and the second panel follows them: fbx has kept pace with four versions of pgx in a year, taking its pool fixes, its cache and its scanning rules. Fourteen commits in fbx’s history still carry the names of pgx’s own authors. What fbx had to write itself is everything pgx never needed: Firebird’s protocol, its transactions, BLOBs, arrays, events and services. The README does not use the word fork, and GitHub does not mark the repository as one.',
  ['fxDoc', 'fxConnDoc', 'fxTypeDoc', 'fxPoolDoc', 'fxStd', 'fxEventDoc', 'fxSvcDoc', 'fxTracelog', 'fxRows', 'fxChangelog', 'fxC1', 'fxLicense', 'pgx'], [
    [470, s => s.cap('Nine packages').grid(15, 56, 600, [0, 120], ['Package', 'What it holds'], [
      ['fbx', 'Conn, Tx, Rows, batches, named arguments, row helpers'],
      ['fbxpool', 'a pool with the same methods, hooks and statistics'],
      ['stdlib', 'the database/sql driver named “fbx”'],
      ['fbtype', 'Go values to Firebird values and back; typed numbers'],
      ['fbevent', 'POST_EVENT: listeners, channels, waits'],
      ['fbservice', 'backup, restore, nbackup, statistics, maintenance, trace'],
      ['tracelog', 'the tracing hooks as an ordinary logger'],
      ['fbconn', 'the low level: attach, prepare, fetch, BLOBs; the config'],
      ['fbproto', 'the wire messages, login plugins, ciphers, compression']], { size: 17, pad: 9.5, marks: [D.fbx, D.fbx, D.fbx, D.fbx, D.fbx, D.fbx, D.fbx, D.grey, D.grey] })],
    [352, s => s.cap('Keeping pace with pgx, by fbx’s own changelog').tl(20, 60, [
      ['18 Aug 2025', 'The first commit: the pgx interface, “based on v5.7.5”', 'pgx 5.7.5', D.grey],
      ['6 Apr 2026', 'Pool hooks, a ping timeout on acquire, a faster statement cache', 'pgx 5.8.0', D.fbx],
      ['26 Jun 2026', 'A new cache; sessions with open transactions discarded', 'pgx 5.9.2', D.fbx],
      ['3 Sep 2026', 'Struct named arguments; a closed-connection error; pool fixes', 'pgx 5.10.0', D.fbx]], { tw: 112, max: 350, c: D.fbx, gap: 11, size: 17, hmax: 90 })
      .t(24, 300, 'Dates are those of the fbx versions 0.3, 0.5.0 and 0.6.0.', 16.5, { c: MUT, max: 580 })
      .t(24, 326, 'pgx is Jack Christensen’s driver for PostgreSQL; its licence is MIT too.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

sheet('fbx-year', 'fbx in 2026: eight versions',
  'Two drawings. First, a dated list of the eight versions of 2026, from v0.2 on 9 February to v0.8.0 on 30 November, and a ninth line for what is on the main branch in December. Second, a bar chart of commits per month in 2026: 21 in January, 63 in February, 63 in March, 47 in April, 61 in May, 134 in June, 68 in July, 81 in August, 106 in September, 73 in October, 100 in November and 27 in December.',
  'fbx has what firebirdsql lacks, a changelog, and this page is read from it. Version 0.1, of 11 December 2025, could log in with Srp or the legacy plugin, encrypt the wire, and run queries through the interface it took from pgx. The eight versions of 2026 built a full driver on that, about one every six weeks. 0.2 in February added BLOBs, INT128, DECFLOAT and named arguments, and a way to say whether a connection must reach a primary or may reach a replica. 0.3 in April brought the fetch size option and the Firebird 4 types to the database/sql adapter. 0.4.0 in May was the largest step in features: the batch interface, arrays, schemas, and the creation of databases; 0.4.1 followed five days later with one fix. 0.5.0 in June added events, the dropping of databases, login plugins that a program can supply itself, and BatchInsert. 0.6.0 in September opened the services with backup and restore, and added wire compression, TIME WITH TIME ZONE and multifactor login for Red Database. Until then the entries carry ticket numbers that begin with RS, from a tracker the public cannot see. That changes with 0.7.0 of 26 October, the first version tagged after the move to GitHub: trace, maintenance and statistics services, and Go 1.26.2 as the minimum. 0.8.0, of 30 November, is the first whose changelog links to public pull requests: nbackup, the new scanning mechanism of Go 1.27, a default isolation level, and a cursor’s Execute sent together with its first Fetch to save a round trip. December’s work is on the main branch: Unix domain sockets for Firebird 6, tests against the Firebird master snapshot, and a run of small speed-ups. The chart counts 844 commits in the year, five times firebirdsql’s 166; the two figures do not measure the same habit, since fbx’s history keeps every small commit and firebirdsql squashes most pull requests into one.',
  ['fxChangelog', 'fxTags', 'fxRel', 'fxCommits', 'fxR7', 'fxR8', 'fp35', 'fp44', 'fp73', 'fp99', 'fp37'], [
    [500, s => s.cap('What each version brought, by its changelog').tl(20, 56, [
      ['9 Feb', 'BLOBs, INT128, DECFLOAT, named arguments', 'v0.2', D.fbx],
      ['6 Apr', 'A fetch size; INT128 and DECFLOAT through database/sql', 'v0.3', D.fbx],
      ['15 May', 'Batches, arrays, schemas, creating a database', 'v0.4.0', D.fbx],
      ['20 May', 'One fix, for races in the tests', 'v0.4.1', D.grey],
      ['26 Jun', 'Events; login plugins of one’s own; BatchInsert', 'v0.5.0', D.fbx],
      ['3 Sep', 'Services: backup and restore; compression; TIME WITH TIME ZONE', 'v0.6.0', D.fbx],
      ['26 Oct', 'Services: trace, maintenance, statistics; the first on GitHub', 'v0.7.0', D.fb],
      ['30 Nov', 'nbackup; Go 1.27 scanning; a default isolation level', 'v0.8.0', D.fbx],
      ['9 Dec', 'Unix domain sockets for Firebird 6; not yet in a version', 'on main', D.open]], { tw: 78, max: 400, c: D.fbx, gap: 8, size: 17 })],
    [322, s => s.cap('Commits on main in each month of 2026: 844 in all').bars(24, 56, M.fbx, { lw: 120, bw: 330, step: 21.5, size: 16.5, bh: 13, c: D.fbx, max: 134 }), 1],
  ]);

sheet('fbx-wire', 'fbx: protocols, logins, and what it is tested on',
  'Two drawings. First, four plaques: protocols 13 to 19; login plugins Srp256, Srp, Srp224, Srp384, Srp512 and Legacy_Auth, with others pluggable; wire encryption with Arc4, ChaCha and ChaCha64; and compression with zlib, off by default, with TCP and Unix sockets as transports. Second, a table of the nine servers in the test matrix: Firebird 3.0.14, 4.0.7, 5.0.4 twice and the master snapshot; Red Database 3.0.24, 5.1.6, 5.2.5, 5.3.1 and a 6.0.0 snapshot.',
  'fbx offers a server seven protocol versions, 13 to 19. The older numbers are defined in its constants and never sent, so the driver begins where Firebird 3 begins. The upper end is the same as firebirdsql’s: 19, the last protocol of Firebird 5, with batches from 16, cursor flags from 18 and inline BLOBs from 19. Protocol 20 of Firebird 6 is not offered. Login is richer than in the older driver. Six plugins are built in, tried in the order Srp256, Srp, Srp224, Srp384, Srp512, Legacy_Auth, and the auth_plugin_list option narrows the list. Since 0.5.0 a program can register a plugin of its own, and two exist as separate modules from Red Soft: fbx-gss for Kerberos, which was part of fbx until July, and fbx-cryptopro. The README also lists multifactor authentication “using Red Database security policies”, which is a feature of that server and not of Firebird. The wire can be encrypted with Arc4, ChaCha or ChaCha64 and compressed with zlib, both together if wanted. The wire_crypt option is a boolean that allows the negotiation, on by default; the documented options have no value that refuses a connection the server leaves unencrypted, and the book did not trace what happens then. Transport is TCP, and on the main branch also a Unix domain socket, which Firebird 6 introduces. The tests show whom the driver is written for. Its one workflow runs on runners of the project’s own against nine servers installed from archives: four builds of Firebird, among them since 18 December the nightly snapshot of the master branch, and five of Red Database, from 3.0 to a snapshot of 6.0. The same run checks formatting, runs a linter and merges the test coverage of every run.',
  ['fxProto', 'fxAuth', 'fxCryptB', 'fxConfig', 'fxReadme', 'fxCi', 'fxChangelog', 'fxEnc', 'fbProto', 'fbSnap', 'fp73', 'fp99', 'fxGss'], [
    [432, s => {
      s.cap('On the wire');
      s.box(20, 60, 290, 118, D.fbx, 'Protocols', '13 to 19: Firebird 3, 4 and 5; nothing older, and not 20', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 118, D.fbx, 'Login plugins', 'Srp256, Srp, Srp224, Srp384, Srp512, Legacy_Auth; others can be registered', { size: 20, ss: 15.5 });
      s.box(20, 190, 290, 118, D.fbx, 'Wire encryption', 'Arc4, ChaCha, ChaCha64; wire_crypt is true or false, true by default', { size: 20, ss: 15.5 });
      s.box(320, 190, 290, 118, D.grey, 'Compression, transport', 'zlib, off by default; TCP, and on main a Unix socket for Firebird 6', { size: 20, ss: 15.5 });
      s.t(24, 346, 'Kerberos and CryptoPro logins are separate modules, fbx-gss and fbx-cryptopro.', 17, { c: MUT, max: 580 });
      s.t(24, 372, 'No TLS: Firebird’s own wire encryption is the only kind.', 17, { c: MUT, max: 580 });
      s.t(24, 398, 'Read from fbproto/fbproto.go, fbproto/auth and fbconn/config.go.', 17, { c: MUT, max: 580 });
    }],
    [390, s => s.cap('The nine servers of the test matrix').grid(15, 60, 600, [0, 170], ['Server', 'Versions in .github/workflows/go.yml'], [
      ['Firebird 3', '3.0.14'],
      ['Firebird 4', '4.0.7'],
      ['Firebird 5', '5.0.4, with Go 1.26 and again with Go 1.27'],
      ['Firebird master', 'the nightly snapshot, since 18 December 2026'],
      ['Red Database', '3.0.24, 5.1.6, 5.2.5, 5.3.1'],
      ['Red Database 6', '6.0.0-SNAPSHOT.1623']], { size: 17, pad: 10, marks: [D.fb, D.fb, D.fb, D.open, D.fbx, D.open] })
      .t(24, 348, 'Servers are installed from archives on the project’s own runners.', 17, { c: MUT, max: 580 })
      .t(24, 372, 'Firebird 2.5 is not there: it speaks no protocol newer than 12.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('fbx-api', 'fbx: pool, transactions, batches, events',
  'Two drawings. First, six plaques: the pool, transactions, batches, BLOBs, events and services, each with the names a program calls. Second, a card with three forms of the same connection: a URL, a list of keywords and values, and a Unix socket path for Firebird 6.',
  'What follows is read from the documentation in fbx’s source, not from trying it. The pool, fbxpool, is made with one call from a connection string and has the methods of a connection, so a program can call Query on the pool and never see a connection at all. By default it keeps a handful of connections (its documentation says four in one place, and the number of processors if that is greater in another), retires them after an hour, checks idle ones every minute, and has hooks before and after connecting, acquiring and releasing, with counters for all of it. Transactions take three options: an isolation level, read committed, repeatable read or serializable, which fbx maps to Firebird’s read committed, concurrency and consistency; read-only or read-write; and a lock timeout in seconds. There is no field for NOWAIT; for that and anything else a program hands over a raw transaction parameter block with BeginTxTPB. A Begin inside a transaction makes a savepoint, as in pgx. The comment on BeginTx warns of one difference from database/sql: the context only governs the start, and cancelling it later does not roll the transaction back. Batches use the batch interface of Firebird 4, either by passing many rows to Exec or through PrepareBatch, and BatchInsert fills a table from a slice or a function; BLOB and array parameters are refused, and the driver does not split a large batch into pieces. A BLOB is read by scanning into a byte slice, a string or an io.ReadCloser that fetches as it is read, and written from the same three. Events have four styles: a listener function, a channel, a single wait, and Listen with WaitForNotification for those who come from PostgreSQL. The services cover gbak, nbackup, gstat, gfix and trace; user management is listed in the README as planned. A connection string may be a URL or keywords and values, and the same settings can come from environment variables such as FBHOST and FBDATABASE.',
  ['fxPool', 'fxPoolDoc', 'fxTx', 'fxBatch', 'fxDoc', 'fxRows', 'fxEventDoc', 'fxSvcDoc', 'fxConfig', 'fxReadme', 'fxNamed'], [
    [452, s => {
      s.cap('Six parts of the interface');
      s.box(20, 56, 290, 118, D.fbx, 'Pool', 'fbxpool.New; the methods of a connection; hooks, health checks, statistics', { size: 20, ss: 15.5 });
      s.box(320, 56, 290, 118, D.fbx, 'Transactions', 'BeginTx with isolation, access mode, lock timeout; savepoints for nesting', { size: 20, ss: 15.5 });
      s.box(20, 186, 290, 118, D.fbx, 'Batches', 'Exec with BatchRows, PrepareBatch, BatchInsert; Firebird 4 and later', { size: 20, ss: 15.5 });
      s.box(320, 186, 290, 118, D.fbx, 'BLOBs', 'scan into []byte, string or io.ReadCloser; write from an io.Reader', { size: 20, ss: 15.5 });
      s.box(20, 316, 290, 118, D.fbx, 'Events', 'fbevent: AddEventListener, Subscribe, WaitForEvent, Listen', { size: 20, ss: 15.5 });
      s.box(320, 316, 290, 118, D.fbx, 'Services', 'fbservice: Backup, Restore, NBackup, Statistics, Sweep, TraceStart', { size: 20, ss: 15.5 });
    }],
    [370, s => {
      s.cap('One connection, three spellings');
      s.a(shadow(315, 262, 290, 5) + R(15, 56, 600, 204, '#fffdf4', 4) + R(15, 56, 600, 28, D.fbx, 4));
      s.t(28, 76, 'From the documentation of fbconn.ParseConfig', 16, { c: '#fff' });
      code(s, 28, 110, ['firebird://sysdba:masterkey@localhost:3050/employee.fdb', '', 'user=sysdba password=masterkey host=localhost', '    port=3050 database=employee.fdb', '', 'firebird://sysdba:masterkey@/employee', '    ?host=/run/firebird/firebird.sock'], 21, 15, 570);
      s.t(24, 296, 'An unknown parameter is an error. A list of hosts is tried in order.', 17, { c: MUT, max: 580 });
      s.t(24, 322, 'Environment variables: FBHOST, FBPORT, FBDATABASE, FBUSER, eight more.', 17, { c: MUT, max: 580 });
      s.t(24, 348, 'The socket path needs Firebird 6 and the main branch of fbx.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('fbx-people', 'Who writes fbx, and what is planned',
  'Two drawings. First, a table of who wrote the 844 commits of 2026: Daniil Osincev 270, Daniil Rozmirskiy 202, Matvey Gubanikhin 202, Artyom Smirnov 148, Dependabot 12, Pavel 6, Andrey Fomin 2, and Maxim Igoshin and Dmitry Yemanov one each. Second, a list with amber rings of the six features the README calls planned, and three lines about the tracker: 48 issues, 30 of them open; 57 pull requests, 36 merged and 14 open.',
  'Four people wrote nearly all of fbx. Artyom Smirnov began it and has the most commits in its whole history, 392; in 2026 the three others each wrote more than he did. The names repeat under several spellings in the history, and the table merges them by person. What they have in common is stated by the sources only in part. The licence file gives the copyright to RED SOFT; Artyom Smirnov’s GitHub profile names Red Soft as his company; the other profiles name none. Most commits before the move carry ticket numbers of a private tracker, and the tests run against Red Database builds fetched from the company’s servers. The book takes that as the work of a team at Red Soft and says here that only one of the four says so himself. One commit is by Dmitry Yemanov, of the Firebird Project, an edit to the README the day after the repository arrived in the organization. Merging is shared: of the 36 pull requests merged on GitHub, four different people pressed the button. The public tracker is young. Every one of its 48 issues and 57 pull requests is from the last eight weeks of the year, the first opened on 30 October. Thirty issues are open, and most are not complaints from users but the team’s own list of things to make faster, about two dozen of them filed on a single day in November. Outside contributions have begun in a small way: two pull requests from one new contributor are open, and another, about version strings, was closed in favour of the team’s own fix. The README has a section called Planned Features, and the second panel copies it: six items, among them scrollable cursors, which firebirdsql already has, and user management in the services. The publisher of this site has no commit, issue, pull request or comment in this repository.',
  ['fxContrib', 'fxCommits', 'fxLicense', 'fxReadme', 'fxIssues', 'fxPulls', 'fi25', 'fi93', 'fi77', 'fp95', 'fp49', 'fxDy', 'orgPeople'], [
    [432, s => s.cap('Commit authors in 2026, merged by person').grid(15, 60, 600, [0, 290, 380], ['Author', 'Commits', 'Account'], [
      ['Daniil Osincev', '270', 'MrTeeett'],
      ['Daniil Rozmirskiy', '202', 'RozmiDan'],
      ['Matvey Gubanikhin', '202', 'P1cheneG'],
      ['Artyom Smirnov, who began it', '148', 'artyom-smirnov, smirnoffjr'],
      ['Dependabot', '12', 'dependency updates'],
      ['Pavel', '6', 'Pavlushechko'],
      ['Andrey Fomin', '2', ''],
      ['Maxim Igoshin, Dmitry Yemanov', '1 each', 'makssent, dyemanov']], { size: 17, pad: 9.5, marks: [D.fbx, D.fbx, D.fbx, D.fbx, D.grey, D.fbx, D.fbx, D.grey] })
      .t(24, 412, '844 commits by author date; 334 in 2025.', 16.5, { c: MUT, max: 580 })],
    [390, s => {
      s.cap('“Planned Features”, from the README');
      s.dots(24, 82, ['Geometric and spatial types', 'SQL/JSON value mapping', 'ROW and structured values', 'Services: online validation and user management', 'Scrollable cursors, in both directions', 'Two-phase commit and distributed transactions'], 31, 18.5, 560, D.open);
      s.t(24, 290, 'The tracker, all of it since 30 October 2026:', 17, { c: MUT, max: 580 });
      s.t(24, 316, '48 issues, 30 open; 57 pull requests, 36 merged, 14 open.', 17, { max: 580 });
      s.t(24, 342, 'Open bugs include #93, arrays in Rows.Values, and #22, RowsAffected.', 17, { c: MUT, max: 580 });
      s.t(24, 368, 'Batches do not take BLOB parameters yet: #77 asks for it.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- side by side ---------- */
sheet('compare', 'The two projects, side by side',
  'Two drawings. First, a table of ten rows comparing the projects: when each began, its latest version, the versions of 2026, where the history is written, commits in 2026, who merges, the Go version needed, the servers in the tests, the modules that import it, and the licence. Second, two plaques that put each project’s maturity in its own terms, with a caution under them.',
  'Put side by side, the two drivers are less rivals than two answers to different questions. firebirdsql asks how little a Go program needs in order to use Firebird, and answers: the standard library and one import. It is thirteen years old, it runs on any Go since 1.22, it still serves Firebird 2.5, and 104 modules on pkg.go.dev import it, among them the migration tool and the command-line clients of page 21 and 22. Its weak points are those of a project kept by one person in spare hours: no release notes, long silences, an interface that grew side doors rather than rooms, and a version number that has stayed at 0.9 since 2020. Its strong point in 2026 was the quality of what came in from outside, reviewed in public, with tests against four generations of server. fbx asks what a Go driver for Firebird would look like if it were as complete as the best PostgreSQL driver, and answers with 55,000 lines and a team. It has the pool, the typed values, the tracing, the row helpers and the Firebird 6 schemas that the other lacks, a changelog, and since October public issues and reviews. Its weak points are those of a young project with one sponsor: sixteen months of history, two months of it in the open; a tracker that is so far the team’s own; two importers on pkg.go.dev, one of them the same company’s GORM dialect; five character sets; a minimum Go version of 1.26.2; and no promise yet about the stability of its interfaces. Its presence in the FirebirdSQL organization is a fact about hosting. No source the book found says what status the project gives it, or what it means for firebirdsql, and the book draws no conclusion from the address. Neither project publishes a benchmark against the other; this book ran a small one, on pages 25 and 26.',
  ['nk', 'fx', 'nkTags', 'fxTags', 'fxChangelog', 'nkCommits', 'fxCommits', 'nkCi', 'fxCi', 'nkPkg', 'fxPkg', 'nkGomod', 'fxGomod', 'fp76'], [
    [500, s => s.cap('Read on 24 December 2026').grid(15, 56, 600, [0, 170, 372], ['', 'firebirdsql', 'fbx'], [
      ['Began', 'August 2013', 'August 2025'],
      ['Latest', 'v0.9.25, 13 December', 'v0.8.0, 30 November'],
      ['Versions in 2026', '10 tags', '8 tags'],
      ['The history is in', 'tags, commits, pull requests', 'CHANGELOG.md; 2 GitHub releases'],
      ['Commits in 2026', '166', '844'],
      ['Who merges', 'one person', 'four people'],
      ['Go needed', '1.22', '1.26.2'],
      ['Servers in the tests', 'Firebird 2.5, 3, 4, 5', 'Firebird 3, 4, 5, master; Red Database'],
      ['Imported by', '104 modules', '2 modules'],
      ['Licence', 'MIT', 'MIT']], { size: 16.5, pad: 9, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.fb, D.grey, D.grey], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })],
    [322, s => {
      s.cap('How settled, in each project’s own terms');
      s.box(20, 60, 290, 128, D.nk, 'firebirdsql', 'thirteen years; v0.9.x since 2020; behaviour changed in four tags of 2026, each time to be more correct', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 128, D.fbx, 'fbx', 'sixteen months; v0.x; no stated stability; a config field renamed on main after v0.8.0', { size: 20, ss: 15.5 });
      s.t(24, 228, '“Imported by” is pkg.go.dev’s count of public modules, not of users.', 17, { c: MUT, max: 580 });
      s.t(24, 254, 'Commit counts are not comparable: one history squashes, the other does not.', 17, { c: MUT, max: 580 });
      s.t(24, 290, 'No benchmark of one against the other exists in either repository.', 17, { c: '#7a2a20', max: 580 });
    }, 1],
  ]);

sheet('compare2', 'Feature by feature',
  'Two tables. The first compares the two drivers on the wire in six rows: protocol versions, login plugins, ciphers, a way to refuse an unencrypted connection, compression, and character sets. The second compares them in the interface in nine rows: named parameters, the pool, events, services, batches, scrollable cursors, arrays, Firebird 6 schemas, and Unix sockets.',
  'This page is a checklist, and a checklist flatters whoever has more rows ticked, so each cell says where the feature lives rather than only yes or no. On the wire the two are close, which is no surprise given their history. Both stop at protocol 19. firebirdsql reaches down to protocol 10 and Firebird 2.5; fbx begins at 13. fbx knows three more SRP variants, Srp224, Srp384 and Srp512, and lets a program add plugins; going by the two lists, a server set up with only Srp384 or Srp512 can be reached by fbx and not by firebirdsql. Both have the same three ciphers and zlib. firebirdsql has the one setting on this page that is about distrust: wire_crypt=required, which refuses to go on when the server does not encrypt; fbx’s documented options have no such value. And firebirdsql decodes twenty-six national character sets where fbx has only UTF8 and four special ones, which matters for old databases more than new ones. In the interface the balance tips the other way. fbx has named arguments, written @name, where firebirdsql has only question marks. fbx has a pool of its own design; firebirdsql leaves pooling to database/sql, which is a reasonable thing to do. Both have events and both have services, with one difference: firebirdsql can manage users and fbx cannot yet. Both have batches and arrays, new in both this year. Scrollable cursors are in firebirdsql and on fbx’s list of plans. Firebird 6 schemas and Unix sockets are in fbx alone. What a table cannot show is depth: how each of these behaves under load, on a slow network, or when a server restarts. For that there are the two test suites, and the reader’s own.',
  ['nkWire', 'fxProto', 'nkAuth', 'fxAuth', 'nkCrypt', 'fxCryptB', 'fxConfig', 'nkCharset', 'fxEnc', 'fxNamed', 'nkDriver18', 'fxPool', 'nkEvent', 'fxEventDoc', 'nkUser', 'fxSvcDoc', 'nkBatch', 'fxBatch', 'nkScroll', 'nkArray', 'fxReadme'], [
    [370, s => s.cap('On the wire').grid(15, 56, 600, [0, 150, 372], ['', 'firebirdsql', 'fbx'], [
      ['Protocols', '10 to 19', '13 to 19'],
      ['Login plugins', 'Srp256, Srp, Legacy_Auth', 'those, and Srp224, Srp384, Srp512'],
      ['Ciphers', 'ChaCha64, ChaCha, Arc4', 'ChaCha64, ChaCha, Arc4'],
      ['Refuse plaintext', 'wire_crypt=required', 'no documented setting'],
      ['Compression', 'zlib', 'zlib'],
      ['Character sets', 'UTF8 and 26 national ones', 'UTF8, NONE, ASCII, OCTETS, UNICODE_FSS']], { size: 16, pad: 9, marks: [D.grey, D.fbx, D.grey, D.nk, D.grey, D.nk], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })
      .t(24, 350, 'The coloured mark shows which driver has more in that row; grey is a tie.', 16, { c: MUT, max: 580 })],
    [452, s => s.cap('In the interface').grid(15, 56, 600, [0, 150, 372], ['', 'firebirdsql', 'fbx'], [
      ['Named parameters', 'no: ? only', '@name, with NamedArgs'],
      ['Pool', 'the one in database/sql', 'fbxpool'],
      ['Events', 'NewFBEvent, Subscribe', 'fbevent, four styles'],
      ['Services', 'backup, nbackup, gfix, gstat, trace, users', 'backup, nbackup, gfix, gstat, trace'],
      ['Batches', 'PrepareBatch, through Raw', 'BatchRows, PrepareBatch'],
      ['Scrollable cursors', 'QueryScrollable, through Raw', 'planned'],
      ['Arrays', 'FlatArray[T], Array[T]', 'Go slices'],
      ['Firebird 6 schemas', 'no', 'search_path'],
      ['Unix sockets', 'no', 'on main']], { size: 16, pad: 9, marks: [D.fbx, D.grey, D.grey, D.nk, D.grey, D.nk, D.grey, D.fbx, D.fbx], cc: { 1: '#1f5a60', 2: '#4a3f7a' } }), 1],
  ]);
};
