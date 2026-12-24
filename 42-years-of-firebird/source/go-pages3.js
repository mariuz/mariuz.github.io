// Firebird and Go in 2026, pages 18 to 26: the same query twice, types, transactions, the layers on top, Firebird 6, numbers, and what is not confirmed.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { R, shadow } = K;
module.exports = ({ sheet, D }) => {
const code = (s, x, y, lines, step = 22, size = 14.5, max = 276) => lines.forEach((l, i) => l && s.t(x, y + i * step, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), size, { c: CODE, max }));
const card = (s, x, y, w, h, c, title) => { s.a(shadow(x + w / 2, y + h + 2, w * .47, 5) + R(x, y, w, h, '#fffdf4', 4) + R(x, y, w, 28, c, 4)); s.t(x + 12, y + 20, title, 16, { c: '#fff' }); };
const count = a => a.map(([l, n]) => [l, n, String(n)]);

/* ---------- code ---------- */
sheet('code', 'The same query, written for each',
  'Three cards of code, each running the same query for one row of the employee database. The first, in teal, uses firebirdsql through database/sql: sql.Open with the name firebirdsql, then QueryRowContext and Scan. The second, in violet, uses fbx’s own interface: fbx.Connect with a URL, then QueryRow and Scan. The third, below, shows the two other ways into fbx: database/sql with the driver name fbx, and a pool from fbxpool.New.',
  'Three short programs that ask the same question of the employee database that ships with Firebird, written for this page from the two READMEs and from the examples in fbx’s source. They were not compiled or run, and the error checks a real program needs are left as comments. The first two look almost the same, and that is the first thing to learn from them. Both pass a context, both mark the parameter with a question mark, both scan the row into ordinary variables. The differences are in the edges. firebirdsql is never named after its import line, which exists only so that the package registers itself; from then on the program speaks to database/sql, and the handle it holds, a sql.DB, is already a pool. Its connection string has no scheme, and the README asks that a password with reserved characters be percent-encoded. fbx is named in every call. fbx.Connect returns one connection, not a pool, which the program must close and must not share between goroutines; its string is a URL beginning firebird://, or a list of keywords. The second panel shows the two other doors of fbx. Importing its stdlib package registers a database/sql driver named “fbx”, after which the first program runs unchanged but for the name and the string, and can be moved from one driver to the other in a line. And fbxpool.New gives a pool with the methods of a connection, which is what fbx’s README means by production workloads. Where the two would part company is one step further than this page goes: a NUMERIC column scanned into an empty interface is a string in the first program and a fbtype.Numeric in the second, as the next page shows, and a second parameter could be given a name in fbx only.',
  ['nkReadme', 'fxReadme', 'fxStdEx', 'fxPoolEx', 'fxStd', 'fxPool', 'godb'], [
    [452, s => {
      s.cap('firebirdsql, and fbx (not compiled, not run)');
      card(s, 20, 60, 290, 372, D.nk, 'firebirdsql, through database/sql');
      card(s, 320, 60, 290, 372, D.fbx, 'fbx, its own interface');
      code(s, 32, 110, ['import (', '  "database/sql"', '  _ "github.com/nakagami/firebirdsql"', ')', '', 'db, err := sql.Open("firebirdsql",', '  "sysdba:masterkey@localhost/employee")', '// if err != nil { ... }', 'defer db.Close()', 'var name, phone string', 'err = db.QueryRowContext(ctx,', '  "select first_name, phone_no "+', '  "from phone_list where emp_no = ?",', '  144).Scan(&name, &phone)']);
      code(s, 332, 110, ['import "github.com/firebirdsql/fbx"', '', '', '', '', 'conn, err := fbx.Connect(ctx, "firebird://"+', '  "sysdba:masterkey@localhost/employee")', '// if err != nil { ... }', 'defer conn.Close(ctx)', 'var name, phone string', 'err = conn.QueryRow(ctx,', '  "select first_name, phone_no "+', '  "from phone_list where emp_no = ?",', '  144).Scan(&name, &phone)']);
    }],
    [370, s => {
      s.cap('fbx’s two other doors (not compiled, not run)');
      card(s, 20, 60, 590, 250, D.fbx, 'fbx through database/sql, and fbx with a pool');
      code(s, 32, 110, ['import _ "github.com/firebirdsql/fbx/stdlib"', '', 'db, err := sql.Open("fbx", url) // then as the first program', '', 'import "github.com/firebirdsql/fbx/fbxpool"', '', 'pool, err := fbxpool.New(ctx, url)', 'defer pool.Close()', 'err = pool.QueryRow(ctx, query, 144).Scan(&name, &phone)'], 22, 14.5, 560);
      s.t(24, 346, 'Written for this page from the READMEs and fbx’s example tests.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- types ---------- */
sheet('types', 'What a column becomes in Go',
  'Two drawings. First, a table of fifteen Firebird column types and the Go value each driver gives when a row is read into an empty interface. firebirdsql gives int64 for all integers and a string for INT128, scaled NUMERIC and DECFLOAT; fbx gives int16, int32 and int64 by size, and its own types Int128, Numeric, DecFloat16, DecFloat34 and Time; both give time.Time, bool and string for the rest; a BLOB is a string or a byte slice in firebirdsql and a reader in fbx. Second, three notes on how to read the table.',
  'The table is the plainest difference between the two drivers, and it follows from their shapes. A database/sql driver may return only a handful of Go types, so firebirdsql squeezes Firebird’s wider world into them: every integer up to BIGINT becomes int64, and whatever does not fit a machine number, INT128, a NUMERIC with a scale, a DECFLOAT, becomes a string of decimal digits. fbx has no such limit in its own interface and gives each Firebird type a Go type of the same size: int16 for SMALLINT, int32 for INTEGER, float32 for FLOAT, and structures from its fbtype package for the rest. fbtype.Int128 wraps a big integer; fbtype.Numeric holds a big integer and an exponent, so no digit is lost and none is invented; the two DecFloat types add fields for NaN, the infinities and negative zero. TIME, which has no date, gets a type of its own in fbx that counts microseconds, where firebirdsql returns a time.Time on a made-up day. Both hand back time.Time for the types WITH TIME ZONE; fbx also has Timetz and Timestamptz types that keep Firebird’s zone name as well as the instant, and its documentation lists six old zone names it cannot map. A BLOB shows the same split. firebirdsql reads it whole and returns a string for text and bytes for anything else. fbx returns a reader that fetches from the server as it is read, and reads it whole only when the program scans into a string or a byte slice. The table describes what arrives when a program asks for an untyped value. Scanning into a typed variable is more forgiving in both: database/sql converts a decimal string into a float if asked, and fbx will scan a Numeric into a string, an integer or a float. Through its database/sql adapter fbx is under the same rules as firebirdsql, and what it returns there the book did not tabulate.',
  ['nkXsql', 'nkRows', 'fxTypes', 'fxTypeDoc', 'fxRows', 'fxChangelog', 'fi93', 'nkArray', 'godbValue'], [
    [560, s => s.cap('Read into an empty interface, by each driver’s own interface').grid(15, 56, 600, [0, 220, 396], ['Firebird type', 'firebirdsql', 'fbx'], [
      ['SMALLINT', 'int64', 'int16'],
      ['INTEGER', 'int64', 'int32'],
      ['BIGINT', 'int64', 'int64'],
      ['INT128', 'string', 'fbtype.Int128'],
      ['NUMERIC, DECIMAL', 'string, if it has a scale', 'fbtype.Numeric'],
      ['FLOAT', 'float64', 'float32'],
      ['DOUBLE PRECISION', 'float64', 'float64'],
      ['DECFLOAT(16), (34)', 'string', 'fbtype.DecFloat16, DecFloat34'],
      ['DATE, TIMESTAMP', 'time.Time', 'time.Time'],
      ['TIME', 'time.Time', 'fbtype.Time'],
      ['… WITH TIME ZONE', 'time.Time', 'time.Time'],
      ['BOOLEAN', 'bool', 'bool'],
      ['CHAR, VARCHAR', 'string', 'string'],
      ['BLOB', 'string, or []byte', 'io.ReadCloser'],
      ['ARRAY', 'ArrayValue', 'a slice; see below']], { size: 16, pad: 7, marks: [D.grey, D.grey, D.grey, D.fb, D.fb, D.grey, D.grey, D.fb, D.grey, D.grey, D.fb, D.grey, D.grey, D.grey, D.grey], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })],
    [262, s => {
      s.cap('How to read the table');
      s.t(24, 74, 'Orange marks: the types Firebird 4 added.', 17, { c: MUT, max: 580 });
      s.t(24, 100, 'fbx column: its own interface, Rows.Values; not its database/sql adapter.', 17, { c: MUT, max: 580 });
      s.t(24, 126, 'Arrays in fbx scan into Go slices; reading one with Rows.Values', 17, { c: MUT, max: 580 });
      s.t(24, 148, 'fails, an open bug (#93).', 17, { c: MUT, max: 580 });
      s.t(24, 174, 'CHARACTER SET OCTETS columns are []byte in both.', 17, { c: MUT, max: 580 });
      s.t(24, 212, 'Read from xsqlvar.go and rows.go; fbtype/fbtype_default.go and rows.go.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- transactions ---------- */
sheet('tx', 'Transactions, contexts and pools',
  'Two drawings. First, a table of seven rows comparing the two drivers: what happens without Begin, the isolation levels, NOWAIT, a lock timeout, read-only transactions, nested transactions, and the pool. Second, two plaques on what each driver does when a context is cancelled.',
  'Firebird has no autocommit of its own; every statement runs inside a transaction that someone must start and end. Both drivers therefore keep a transaction going behind the program’s back when it has not asked for one, and both had to learn in 2026 when to end it. firebirdsql commits after each Exec since v0.9.19, and returns to its autocommit transaction when an explicit one ends since v0.9.24; one issue about the details, #311, is still open. fbx documents the same idea, a driver-managed transaction for each statement, committed when the result is closed, and since 0.8.0 lets the connection string choose its isolation level. When a program does call Begin, the three levels of database/sql map to the same three kinds of Firebird transaction in both drivers: read committed, snapshot, which Firebird calls concurrency, and consistency. Beyond that they diverge by what their contributors needed. firebirdsql has a level of its own for read committed with NOWAIT, where a lock conflict fails at once instead of waiting; pull requests for more presets and for a lock timeout were declined in 2026. fbx has the lock timeout, in whole seconds, and no NOWAIT field; for anything else a program supplies the raw parameter block. Nested transactions exist in fbx as savepoints. Cancelling is where a wire driver is most easily wrong, and both projects spent much of the year on it. firebirdsql watches the context and sends Firebird’s cancel operation to the server; it bounds its waits so that a dead socket cannot hang a goroutine, and tells the pool to discard a connection whose conversation has lost its place. fbx’s documented default is blunter and safe: when a context ends, the call returns and the connection is usually closed; a handler that sends the cancel operation instead can be chosen. Three open pull requests in fbx, #89 to #91, are about carrying the context further.',
  ['nkDriver18', 'nkTx', 'nkConsts', 'nkStmt', 'nkConn', 'nkReadme', 'fxTx', 'fxConfig', 'fxConnDoc', 'fxPool', 'p251', 'p335', 'i311', 'p200', 'p299', 'p272', 'p293', 'p341', 'fp44', 'fp89'], [
    [470, s => s.cap('Side by side').grid(15, 56, 600, [0, 150, 372], ['', 'firebirdsql', 'fbx'], [
      ['Without Begin', 'a commit after each Exec', 'a transaction for each statement'],
      ['Isolation levels', 'read committed, snapshot, consistency', 'the same three'],
      ['NOWAIT', 'LevelReadCommittedNoWait', 'only through a raw TPB'],
      ['Lock timeout', 'not offered', 'TxOptions.LockTimeout, in seconds'],
      ['Read-only', 'sql.TxOptions.ReadOnly', 'AccessMode: ReadOnly'],
      ['Nested', 'no', 'Begin in a Tx makes a savepoint'],
      ['Pool', 'database/sql; dead connections dropped', 'fbxpool, with health checks']], { size: 16, pad: 10, marks: [D.grey, D.grey, D.nk, D.fbx, D.grey, D.fbx, D.grey], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })],
    [352, s => {
      s.cap('When a context is cancelled');
      s.box(20, 60, 290, 150, D.nk, 'firebirdsql', 'sends op_cancel to the server; waits are bounded; a connection out of step is dropped from the pool; cancel_hard_drop can close the socket', { size: 20, ss: 15.5 });
      s.box(320, 60, 290, 150, D.fbx, 'fbx', 'by default the call returns and the connection is usually closed; a handler that sends op_cancel can be set', { size: 20, ss: 15.5 });
      s.t(24, 250, 'In fbx the context of BeginTx governs only the start of the transaction.', 17, { c: MUT, max: 580 });
      s.t(24, 276, 'In firebirdsql, Tx.Commit is bounded by the context given to BeginTx.', 17, { c: MUT, max: 580 });
      s.t(24, 312, 'Read from the sources and documentation; nothing here was tried.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- on top ---------- */
sheet('top', 'On top: ORMs, query builders, migrations',
  'Two drawings. First, a table of six rows: two GORM dialects, one on each driver; sqlx; golang-migrate; goose; and a Bun dialect. Second, a list with amber rings of well-known Go tools that have no Firebird support in their own repositories: sqlc, ent, xorm, upper/db, goqu, Atlas, dbmate and sql-migrate.',
  'Few Go programs call a driver bare, so what sits on top matters as much as the driver. The honest summary is short: there is something for each need, most of it small, and nearly all of it on firebirdsql. GORM, the most used ORM in Go, has no Firebird dialect of its own; its organization’s list of repositories has none. Third parties wrote several. The one firebirdsql’s README points to, flylink888/gorm-firebird, describes itself as “for Firebird 3.0” and had its last commit in February 2024; two older ones are abandoned, one of them gone from GitHub. The newest is from Red Soft: gorm-firebird, published under the company’s own module path and hosted on GitFlic, “The driver for GORM, based on fbx”, at version 0.2.1 of 26 October 2026. It is the only layer the book found that is built on fbx. sqlx, the thin and popular extension of database/sql, needs no dialect. Its list of driver names does not include firebirdsql, and it treats an unknown name as one that uses question marks, which is what Firebird wants; firebirdsql even has an option, column_name_to_lower, whose note in the README says it is for sqlx. For migrations there is one confirmed road. golang-migrate has carried a Firebird driver since March 2019, registered under the names firebird and firebirdsql and built on firebirdsql; its own go.mod still names a version of the driver from 2019, though a program’s go.mod decides which version is really used. goose, the other well-known migration tool, lists thirteen dialects in version 3.30.2 and Firebird is not among them. For Bun there is a dialect by a single author, a few weeks old, tested by its README on Firebird 3 and 5. The second panel lists the tools where the book looked and found nothing. None of these layers was installed or run for this book; each row says what a repository contains, not that it works.',
  ['gormOrg', 'gormFly', 'gormRed', 'nkReadme', 'sqlxBind', 'migrateFb', 'migrateMod', 'gooseDialects', 'bunFb', 'sqlcDocs', 'entDialect', 'atlas', 'dbmate', 'sqlMigrate', 'goqu', 'upper', 'xorm'], [
    [470, s => s.cap('What the repositories contain').grid(15, 56, 600, [0, 150, 300], ['Layer', 'Built on', 'State on 24 December 2026'], [
      ['GORM, by Red Soft', 'fbx 0.7.0', 'v0.2.1, 26 October 2026; on GitFlic'],
      ['GORM, by flylink888', 'firebirdsql', 'last commit February 2024; “for Firebird 3.0”'],
      ['sqlx', 'either', 'no dialect needed: ? placeholders work'],
      ['golang-migrate', 'firebirdsql', 'database/firebird, since March 2019'],
      ['goose', 'none', 'no Firebird dialect in v3.30.2'],
      ['Bun, by dux', 'firebirdsql', 'third party; last commit 13 December 2026']], { size: 16, pad: 10, marks: [D.fbx, D.nk, D.lay, D.nk, D.open, D.nk] })],
    [352, s => {
      s.cap('Looked for, and not found');
      s.dots(24, 84, ['sqlc: seven engines, no Firebird', 'ent: MySQL, PostgreSQL, SQLite, Gremlin', 'xorm, upper/db, goqu: no Firebird dialect', 'Atlas and dbmate: no Firebird', 'sql-migrate: seven dialects, no Firebird'], 34, 18.5, 560, D.open);
      s.t(24, 270, 'GORM itself: no Firebird dialect in the go-gorm organization.', 17, { c: MUT, max: 580 });
      s.t(24, 296, 'Squirrel has no dialects at all; its default ? placeholders suit Firebird.', 17, { c: MUT, max: 580 });
      s.t(24, 322, 'Read from each project’s own repository; none of it was run.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('others', 'Tools, and other drivers',
  'Two tables. The first lists six tools written in Go that can talk to Firebird, all through firebirdsql: usql, dbtpl, MCP Toolbox for Databases, the Firebird module of testcontainers-go, a Grafana data source, and fbrescue. The second lists three other drivers: gabrielxsuarez/go-firebird-driver, the IBSurgeon fork of firebirdsql, and the old go-fb.',
  'The 104 modules that pkg.go.dev counts as importing firebirdsql are mostly small, but a few are tools many people use, and they say something about where the driver stands in the Go world. usql, the universal command-line client by Kenneth Shaw, includes Firebird among its drivers, and on 24 December its go.mod asked for v0.9.25, the newest tag; the same author’s dburl gives Firebird a URL scheme, and his code generator dbtpl lists Firebird among the databases that “are not in the tested tier”. Google’s MCP Toolbox for Databases, a server that lets AI assistants query databases, has a Firebird source built on firebirdsql. testcontainers-go, which starts databases in containers for tests, has had a Firebird module since its version 0.44.0; its default image is still a Firebird 3. A community plugin gives Grafana a Firebird data source without ODBC, and fbrescue is a recovery tool for damaged database files. One contributor to the driver, Makarechi, publishes OpenTelemetry helpers for it. Two programs by the publisher of this site use it as well, firebirdrest and minibird, and are mentioned here for that reason only. There is no Prometheus exporter for Firebird written in Go that the book could find; the ones that exist are in Python and Rust. As for other drivers, three deserve a line. gabrielxsuarez/go-firebird-driver is a third pure Go driver for database/sql, which by its README supports Firebird 3 to 5 over protocols 13 to 18; its last commit is from August 2026 and it has three stars. IBSurgeon keeps a fork of firebirdsql with tags of its own, such as v0.9.20-ib.2. And rowland/go-fb, the only one that wraps fbclient through cgo, has not changed since 2017. A Go program that wants the client library has, in practice, no maintained driver to use; one that wants ODBC was not looked into.',
  ['nkPkg', 'usql', 'dburl', 'dbtpl', 'mcpToolbox', 'testcontainers', 'grafanaFb', 'fbrescue', 'otel', 'firebirdrest', 'minibird', 'gfd', 'ibsFork', 'gofb'], [
    [470, s => s.cap('Tools in Go that reach Firebird, all through firebirdsql').grid(15, 56, 600, [0, 220], ['Tool', 'What it is'], [
      ['xo/usql', 'a command-line client for many databases; uses v0.9.25'],
      ['xo/dbtpl', 'a code generator; Firebird is outside its tested tier'],
      ['MCP Toolbox for Databases', 'Google’s server for AI assistants; a Firebird source'],
      ['testcontainers-go', 'a Firebird module since v0.44.0, for tests'],
      ['grafana-firebird-datasource', 'a community plugin for Grafana, read-only'],
      ['formeo/fbrescue', 'a recovery tool for damaged databases']], { size: 16.5, pad: 11, marks: [D.lay, D.lay, D.lay, D.lay, D.lay, D.lay] })
      .t(24, 448, 'Each row was read from the tool’s own go.mod and source; none was run.', 16.5, { c: MUT, max: 580 })],
    [352, s => s.cap('Other drivers').grid(15, 56, 600, [0, 250], ['Driver', 'What it is'], [
      ['gabrielxsuarez/go-firebird-driver', 'pure Go, database/sql; protocols 13 to 18; last commit August 2026'],
      ['IBSurgeon/firebirdsql-go', 'a fork of firebirdsql with its own tags, such as v0.9.20-ib.2'],
      ['rowland/go-fb', 'cgo over fbclient; not a database/sql driver; unchanged since 2017']], { size: 16.5, pad: 11, marks: [D.grey, D.nk, D.grey] })
      .t(24, 300, 'No maintained Go driver uses Firebird’s client library.', 17, { c: MUT, max: 580 })
      .t(24, 326, 'So embedded Firebird is not reachable from Go through either driver.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- Firebird 6 ---------- */
sheet('fb6', 'Firebird 6: who is ready',
  'Two drawings. First, a table of six rows comparing the two drivers on Firebird 6: protocol 20, a Firebird 6 server in the tests, schemas, Unix sockets, what the README says, and known failures. Second, a list of four sentences quoted from the sources, with the official Firebird logo beside it.',
  'Firebird 6 was not released when this book was read; what exists are snapshots of the development branch, and the roadmap is told in another book on this site. For a driver, three things in it matter: a new protocol version, 20; schemas, which put every table inside a named schema and add a search path to the session; and, on the server’s side, a Unix domain socket as a transport. On the first, the two drivers are level, and behind: neither offers protocol 20. That is less grave than it sounds. A comment in Firebird’s own protocol.h shows that a Firebird 6 server still reads the older versions a client offers, so both drivers connect at 19 and lose only what 20 adds, flags passed when a statement is prepared. On the rest, fbx is plainly ahead, and says so. Schemas came in version 0.4.0 of May: a search_path option, schema names in the description of result columns, identifiers quoted with their schema, and a statement cache that is emptied when the search path changes. Unix sockets were merged on 9 December, with a note that they were verified on Firebird 6 under Linux and Windows. Since 18 December its tests run against the nightly snapshot of Firebird’s master branch, as well as a snapshot of Red Database 6. firebirdsql states less and tests less. Its README names Firebird 6 once, in a note on page sizes; its test matrix stops at Firebird 5; a comment in its array code says schema support is deferred. One of its pull request texts mentions a run against build 6.0.0.2408, and one table in its test notes has a Firebird 6 column, all passing. But two pull requests opened in October, #317 and #318, report that reading a CHARACTER SET NONE column, or an OCTETS one, fails on Firebird 6 snapshots with the current driver, and a second contributor confirmed the first. Both are by the publisher of this site and both were still open on 24 December.',
  ['fbProto', 'nkWire', 'fxProto', 'nkCi', 'fxCi', 'fxReadme', 'fxChangelog', 'fxSearch', 'fp73', 'fp99', 'nkReadme', 'nkArrayMeta', 'nkTests', 'p317', 'p318', 'p327', 'fbSnap', 'book3'], [
    [432, s => s.cap('Read from the sources on 24 December 2026').grid(15, 56, 600, [0, 150, 372], ['', 'firebirdsql', 'fbx'], [
      ['Protocol 20', 'not offered; connects at 19', 'not offered; connects at 19'],
      ['Firebird 6 in the tests', 'no', 'the master snapshot, since 18 December'],
      ['Schemas', 'deferred, says a code comment', 'search_path, since 0.4.0'],
      ['Unix sockets', 'no', 'on main, since 9 December'],
      ['In the README', 'one note, on page sizes', 'schemas, and Unix sockets'],
      ['Known failures', 'NONE and OCTETS text: #317, #318, open', 'none stated']], { size: 16, pad: 10, marks: [D.open, D.fbx, D.fbx, D.fbx, D.fbx, D.open], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })
      .t(24, 410, 'Firebird 6 itself: development snapshots only, on the day of reading.', 16.5, { c: MUT, max: 580 })],
    [390, s => {
      s.cap('In the sources’ own words');
      s.box(20, 60, 450, 66, D.fbx, 'fbx, README', '“Firebird 6 schema-qualified identifiers”', { size: 18, ss: 16 });
      s.box(20, 136, 450, 66, D.fbx, 'fbx, search_path_test.go', '“schemas / search_path are supported only in Firebird/RedDatabase 6+”', { size: 18, ss: 15 });
      s.box(20, 212, 450, 66, D.nk, 'firebirdsql, array_meta.go', '“non-schema dialect; FB6/RDB schema support deferred”', { size: 18, ss: 15.5 });
      s.box(20, 288, 450, 66, D.fb, 'Firebird, protocol.h', '“Servers before FB6 (PROTOCOL_VERSION20) uses only first 10 elements”', { size: 18, ss: 15 });
      s.logo('fb', 494, 136, 110);
    }, 1],
  ]);

/* ---------- numbers ---------- */
sheet('numbers', 'The numbers on GitHub',
  'Two drawings. First, a table of the two repositories with eleven rows: stars, forks, watchers, commits in all, commits in 2026, contributors, tags and releases, issues ever and open, pull requests ever and open, pull requests merged in 2026, and modules that import the driver. Second, a bar chart of lines of Go code: 14,658 hand-written and 22,075 of tests in firebirdsql; 48,720 hand-written and 63,103 of tests in fbx.',
  'Counted from the GitHub API between 18:59 and 19:06 UTC on 24 December 2026, from clones made the same evening, and from pkg.go.dev. firebirdsql has 269 stars, 84 forks and 15 watchers, gathered over thirteen years. Its 989 commits are spread thinly, between 42 and 91 in most years, 7 in 2022, 15 in 2025, and then 166 in 2026, the most since its first year. It has 28 tags and no GitHub release. Its issue numbers reach 349: 137 issues, two of them open, and 212 pull requests, of which 179 were merged in all those years and 117 in this one. GitHub lists 32 contributors with an account. fbx has 6 stars, 7 forks and one watcher, which measures two months of public life and nothing else. It has more commits than the older driver, 1,179, and 844 of them are from 2026; 11 tags, two of which are doubles of another, and 2 GitHub releases. Its 48 issues and 57 pull requests are all from the last weeks of the year; 30 issues and 14 pull requests are open. Seven of its seventeen listed contributors are pgx authors whose commits were carried over. pkg.go.dev knows 104 modules that import firebirdsql and 2 that import fbx. The second panel compares size, in lines of Go at the commits read, blank lines and comments included, generated tables left out: fbx has a little more than three times the hand-written code of firebirdsql and nearly three times the tests. A star is a bookmark and an import is a line in a public go.mod; neither counts the programs inside companies, which is where most database drivers do their work, and nobody outside can count those. The publisher of this site has 2 of the 166 commits and 2 of the 117 merged pull requests on the firebirdsql side of this table, and none on the other.',
  ['nk', 'fx', 'nkCommits', 'fxCommits', 'nkContrib', 'fxContrib', 'nkTags', 'fxTags', 'fxRel', 'nkIssues', 'fxIssues', 'nkMerged', 'fxPulls', 'nkPkg', 'fxPkg'], [
    [500, s => s.cap('Counted on 24 December 2026').grid(15, 56, 600, [0, 270, 440], ['', 'firebirdsql', 'fbx'], [
      ['Stars', '269', '6'],
      ['Forks', '84', '7'],
      ['Watchers', '15', '1'],
      ['Commits, in all', '989', '1,179'],
      ['Commits in 2026', '166', '844'],
      ['Contributors, by GitHub’s list', '32', '17'],
      ['Tags; GitHub releases', '28; 0', '11; 2'],
      ['Issues: ever, open', '137, 2', '48, 30'],
      ['Pull requests: ever, open', '212, 2', '57, 14'],
      ['Pull requests merged in 2026', '117', '36'],
      ['Imported by, on pkg.go.dev', '104 modules', '2 modules']], { size: 17, pad: 8.5, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.lay], cc: { 1: '#1f5a60', 2: '#4a3f7a' } })],
    [322, s => {
      s.cap('Lines of Go at the commits read');
      s.bars(24, 66, [['firebirdsql, hand-written', 14658, '14,658', D.nk], ['firebirdsql, tests', 22075, '22,075', D.nk], ['fbx, hand-written', 48720, '48,720', D.fbx], ['fbx, tests', 63103, '63,103', D.fbx]], { lw: 210, bw: 290, step: 40, size: 17.5, bh: 18, max: 63103 });
      s.t(24, 246, 'Generated tables are left out: 16,992 lines in firebirdsql, 6,087 in fbx.', 17, { c: MUT, max: 580 });
      s.t(24, 272, 'Test functions: 510 in firebirdsql, 1,556 in fbx.', 17, { c: MUT, max: 580 });
      s.t(24, 298, 'Counted with git ls-files and wc on the two clones.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- benchmark (added 25 December 2026) ---------- */
// every number on these two pages is computed from go-bench/results.json: 14 timed runs of each test, in milliseconds
const BR = require('./go-bench/results.json');
const bstat = (d, k, div) => { const a = [...BR[d].pass1[k], ...BR[d].pass2[k]].sort((x, y) => x - y).map(v => v / div), n = a.length; return [Math.round((a[n / 2 - 1] + a[n / 2]) / 2), Math.round(a[0]), Math.round(a[n - 1])]; };
const bcell = (d, k, div) => { const [m, lo, hi] = bstat(d, k, div); return `${m} (${lo}–${hi})`; };
const brow = (label, k, div) => [label, ...['firebirdsql', 'fbx-sql', 'fbx'].map(d => bcell(d, k, div))];
sheet('bench', 'A benchmark: five small tests',
  'Two drawings. First, a table of five rows and three columns, firebirdsql through database/sql, fbx through database/sql, and fbx through its own interface: milliseconds to connect, run one query and close; microseconds for one select by primary key; milliseconds to fetch 200,000 rows; microseconds for one insert; and microseconds a row for an insert sent as a batch, measured through each driver’s own batch interface. Each cell is a median of fourteen runs with the lowest and highest run in brackets. Second, a bar chart of the fetch of 200,000 rows: 1,556 milliseconds for firebirdsql, 773 for fbx through database/sql and 668 for fbx through its own interface.',
  'This spread was added on 25 December 2026, a day after the rest of the book, because the question it had left open could be answered in part: both drivers were built with Go 1.26.2 at the commits the book read, and one small program timed five tests against a Firebird 5.0.4 server on the same machine. The next page says exactly how. There are three columns because fbx has two doors: the same database/sql code was run through firebirdsql and through fbx, and then the tests were written again for fbx’s own interface. Each cell is the median of fourteen runs, with the fastest and the slowest in brackets, and the brackets matter more than the medians: the machine was not quiet, and one run in a column can be twice another. Read with that in mind, the table says five things. Opening a connection, running one query and closing takes between 59 and 194 milliseconds. fbx through its own interface was the quickest, 59 to 73, and its slowest run was just under firebirdsql’s fastest, 76; through database/sql the two drivers overlap. A select of one row by its key, through a prepared statement inside one transaction, takes about a third of a millisecond in every column, and the ranges overlap: this run cannot rank the drivers on it. An insert of one row at a time is the same story, about a third of a millisecond, with a few much slower runs in the two fbx columns during the second pass. The fetch separates the drivers most clearly: reading 200,000 rows of four columns took firebirdsql between 1,319 and 2,233 milliseconds and fbx between 534 and 1,004, by either door, so the slowest fbx run was faster than the fastest firebirdsql run, and the medians are about two to one. The batch insert separates them the other way. Each driver has a batch interface of its own, outside database/sql, that uses the batch protocol of Firebird 4: firebirdsql sent the same 20,000 rows at 14 to 21 microseconds a row and fbx at 25 to 65, both about a twentieth to a tenth of the time of single inserts, and the slowest firebirdsql run was faster than the fastest fbx run. So the two results that this run can stand behind point in opposite directions, and neither is large enough to choose a driver by. What the table does not say is which driver is faster for a real program. It is five tests, one connection, one machine and one evening.',
  ['benchScript', 'nk', 'fx', 'site'], [
    [452, s => s.cap('Median of fourteen runs (lowest–highest)').grid(15, 56, 600, [0, 184, 320, 452], ['', 'firebirdsql', 'fbx, database/sql', 'fbx, own interface'], [
      brow('Connect and query: ms', 'connect', 200),
      brow('Select by key: µs', 'select', 20),
      brow('Fetch 200,000 rows: ms', 'fetch', 1),
      brow('Insert one row: µs', 'insert', 20),
      ['Batch insert: µs a row', bcell('firebirdsql', 'batch', 20), '—', bcell('fbx', 'batch', 20)]], { size: 16.5, pad: 16, marks: [D.grey, D.grey, D.ok, D.grey, D.ok], cc: { 1: '#1f5a60', 2: '#4a3f7a', 3: '#4a3f7a' } })
      .t(24, 366, 'ms is a thousandth of a second, µs a millionth; lower is faster.', 17, { c: MUT, max: 580 })
      .t(24, 392, 'Where the brackets overlap, this run cannot say which is faster.', 17, { c: MUT, max: 580 })
      .t(24, 418, 'The fetch and the batch insert are the two clear differences.', 17, { c: '#7a2a20', max: 580 })],
    [370, s => {
      s.cap('Fetching 200,000 rows, in milliseconds');
      s.bars(24, 70, [['firebirdsql', 'firebirdsql', D.nk], ['fbx, database/sql', 'fbx-sql', D.fbx], ['fbx, own interface', 'fbx', D.fbx]].map(([l, d, c]) => [l, bstat(d, 'fetch', 1)[0], String(bstat(d, 'fetch', 1)[0]), c]), { lw: 190, bw: 320, step: 46, size: 18, bh: 20 });
      s.t(24, 232, 'Four columns a row: BIGINT, VARCHAR(40), DOUBLE PRECISION, TIMESTAMP.', 17, { c: MUT, max: 580 });
      s.t(24, 258, 'Each row was scanned into Go values, after one run that was not timed.', 17, { c: MUT, max: 580 });
      s.t(24, 284, 'Same server, same connection settings, same Go, same machine.', 17, { c: MUT, max: 580 });
      s.t(24, 330, 'Run by this book on 25 December 2026; the next page says how.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('bench-how', 'How the benchmark was run',
  'Two drawings. First, a table of seven settings: the machine, an Intel i7-9700K with 8 cores and 32 gigabytes under Windows 11 Pro; Go 1.26.2; the server, Firebird 5.0.4 SuperServer on the same machine over TCP; the connection, a login with Srp256, encryption with ChaCha64 and no compression; the two drivers at the commits the book read; the data, a new database with a table of 200,000 rows; and the runs, two passes of seven for each driver. Second, a list of six cautions.',
  'A benchmark is only worth the description of how it was run, so here is all of it. The machine was a desktop with an Intel Core i7-9700K, eight cores and 32 gigabytes of memory, running Windows 11 Pro. The program was compiled with Go 1.26.2, the version fbx asks for, as one Windows executable that holds both drivers, built from clones at the commits named on the second page of this book: firebirdsql at fb3c181c and fbx at 6c517fd3. The server was Firebird 5.0.4 in SuperServer mode, started for the test from a private copy with its own security database and default settings, listening on its own port; the program connected over TCP to localhost, so no network is in these numbers. Each driver was asked through Firebird’s monitoring tables what it had negotiated, and both reported the same: a login with Srp256, wire encryption with ChaCha64, no wire compression. Nothing was tuned on either side; each driver ran with the options it has when given only a user, a password and a database. The database was new, with pages of 8 kilobytes and a table of 200,000 rows of four columns: a BIGINT key, a VARCHAR(40), a DOUBLE PRECISION and a TIMESTAMP. There were five tests. Connect: 200 times, open a connection, select one row from RDB$DATABASE, close. Select: 20,000 single rows by primary key through one prepared statement in one transaction, each scanned into Go values. Fetch: one select of all 200,000 rows, each scanned. Insert: 20,000 rows through one prepared statement in one transaction, timed to the end of the commit, into a table emptied first. For fbx’s own interface the statement was not prepared by hand, because that interface keeps prepared statements itself. Batch: the same 20,000 rows through each driver’s PrepareBatch, with the options left at their defaults; firebirdsql’s is reached through sql.Conn.Raw and commits when it is executed outside a transaction, fbx’s ran in a transaction that was then committed. Every test ran once unmeasured and then seven times, for one driver after another; then the whole was repeated with the drivers in the opposite order, which gives the fourteen runs behind each cell. The batch test was added an hour later and run the same way, on its own. The runs differ more than a careful benchmark should allow: other programs were working on the machine, and the second pass was slower and rougher than the first. That is why the page before shows the whole range and draws a conclusion only where the ranges do not touch. The program, the SQL that made the tables, and every one of the 196 timings are in this site’s repository, in the folder go-bench.',
  ['benchScript', 'nk', 'fx', 'site'], [
    [482, s => s.cap('The settings').grid(15, 60, 600, [0, 150], ['What', 'As run'], [
      ['Machine', 'Intel i7-9700K, 8 cores, 32 GB; Windows 11 Pro'],
      ['Go', '1.26.2; one program, built with both drivers'],
      ['Server', 'Firebird 5.0.4 SuperServer on the same machine, over TCP'],
      ['Connection', 'Srp256 login, ChaCha64 encryption, no compression'],
      ['Drivers', 'firebirdsql at commit fb3c181c; fbx at commit 6c517fd3'],
      ['Data', 'a new database; one table of 200,000 rows and four columns'],
      ['Runs', 'a warm-up and seven runs for each driver in turn; then again in reverse order']], { size: 17, pad: 12, marks: [D.grey, D.grey, D.fb, D.fb, D.grey, D.grey, D.grey] })],
    [340, s => s.cap('Six cautions').dots(24, 86, ['Run by this book, whose publisher has commits in firebirdsql', 'One machine, with the server on the same host: no network', 'The machine was not quiet, and the runs vary widely', 'One connection at a time: nothing about pools or load', 'Default options of each driver; nothing was tuned', 'Firebird 5 on Windows only; four column types only'], 36, 18, 560, D.open)
      .t(24, 316, 'The program and every timing: source/go-bench in this site’s repository.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('numbers2', 'The numbers, over time',
  'Two drawings. First, two bar charts side by side: commits per year in firebirdsql from 2013 to 2026, with 177 in 2013, 7 in 2022, 15 in 2025 and 166 in 2026; and commits per month in fbx from August 2025 to December 2026, from 5 in the first month to a peak of 134 in June 2026. Second, a table of how each project tests: test, fuzz and benchmark functions, the Go versions and the servers in the test matrix, and what else the workflow checks.',
  'Time shows what the totals hide. The left chart is firebirdsql’s whole life. It was written fast, 177 commits in the last four months of 2013, and then settled into the rhythm of a finished tool with one keeper: fifty or sixty commits in a normal year, a new protocol or login plugin when Firebird brought one. Two years stand out as low, 2022 with 7 commits and 2025 with 15, and each was followed by a recovery; 2026 is the busiest since the beginning, and unlike 2013 most of it was written by people other than the author. The right chart is fbx month by month, and it has no quiet month at all since its second: between 21 and 134 commits in each of the last sixteen, by four people. June 2026, with 134, is the month of version 0.5.0 and its events. The two charts are on different scales in every sense, a year against a month, a history that squashes against one that does not, and they are side by side only to show two kinds of project: one that has lasted, one that is being built. The second panel is about what stands behind a commit. firebirdsql has 510 test functions and 13 fuzz tests, the latter new this year for the code that parses what a server sends; every push runs them on three Go versions against five server images, with the race detector. fbx has 1,556 test functions, 44 examples that double as documentation, and a matrix of nine servers; it adds a linter and a merged coverage report. fbx carries 94 benchmark functions, most generated from a template inherited from pgx, and firebirdsql five; neither runs them in its workflow and neither publishes their results. The only timings the book found are in pull request texts, for single functions, without the machine or the settings, and it does not repeat them as measurements.',
  ['nkCommits', 'fxCommits', 'nkCi', 'fxCi', 'nkFuzz', 'p279', 'fp86', 'nkTests'], [
    [500, s => {
      s.cap('Commits: firebirdsql by year, fbx by month');
      s.t(24, 70, 'firebirdsql, 2013 to 2026', 18, { c: '#1f5a60' }).t(324, 70, 'fbx, August 2025 to December 2026', 18, { c: '#4a3f7a', max: 280 });
      s.bars(24, 86, count([['2013', 177], ['2014', 91], ['2015', 72], ['2016', 50], ['2017', 65], ['2018', 48], ['2019', 52], ['2020', 42], ['2021', 61], ['2022', 7], ['2023', 76], ['2024', 67], ['2025', 15], ['2026', 166]]), { lw: 56, bw: 170, step: 23.5, size: 16.5, bh: 14, c: D.nk, max: 177 });
      s.bars(324, 86, count([['2025-08', 5], ['2025-09', 79], ['2025-10', 88], ['2025-11', 67], ['2025-12', 95], ['2026-01', 21], ['2026-02', 63], ['2026-03', 63], ['2026-04', 47], ['2026-05', 61], ['2026-06', 134], ['2026-07', 68], ['2026-08', 81], ['2026-09', 106], ['2026-10', 73], ['2026-11', 100], ['2026-12', 27]]), { lw: 76, bw: 150, step: 23.5, size: 16.5, bh: 14, c: D.fbx, max: 177 });
    }],
    [322, s => s.cap('How each is tested').grid(15, 56, 600, [0, 170, 372], ['', 'firebirdsql', 'fbx'], [
      ['Test functions', '510', '1,556'],
      ['Fuzz; benchmarks', '13; 5', '1; 94'],
      ['Go in the matrix', '1.22, 1.23, 1.27', '1.26, 1.27'],
      ['Servers', '5 images: Firebird 2.5 to 5', '9: Firebird and Red Database'],
      ['Also checked', 'gofmt, go vet, the race detector', 'go vet, a linter, coverage']], { size: 16.5, pad: 9.5, marks: [D.grey, D.grey, D.grey, D.fb, D.grey], cc: { 1: '#1f5a60', 2: '#4a3f7a' } }), 1],
  ]);

/* ---------- unknown ---------- */
sheet('unknown', 'What this book could not confirm',
  'Two lists with amber rings. The first, about the drivers: only the benchmark was run; which driver is faster in general; why firebirdsql had quiet periods; whether firebirdsql works fully with Firebird 6; how much of firebirdsql’s code remains in fbx; whether fbx can refuse an unencrypted connection; how stable fbx’s interfaces are; who employs three of fbx’s authors; and whether the security fixes have CVE numbers. The second, about the surroundings: what status fbx has in the Firebird Project; whether the layers work; the second module that imports fbx; the activity on GitFlic; ODBC from Go; and the licence note of the gopher file. The Firebird logo and the Go gopher stand beside the second list.',
  'This page is the list of what the book looked for and did not find, or found and could not check. First and largest: almost nothing was run. The one exception is the benchmark of pages 25 and 26, for which both drivers were built and five small tests were timed. No test of either project was executed, and the three programs on page 18 were not compiled. Every statement about behaviour comes from source code, READMEs, a changelog and the texts of issues and pull requests, and a pull request’s own account of a bug is still only its author’s account. It follows that the book cannot say which driver is faster in general. Neither project publishes a comparison, and the book’s own is five tests on one machine. About firebirdsql: no source says why it had no tag between April 2025 and March 2026, or between May and September 2026. Whether it works as a whole against Firebird 6 is not established: it is not in the tests, and two open pull requests say two kinds of text column fail. Whether any of the year’s security fixes has a CVE number or a published advisory was not looked up. About fbx: how much of the wire code taken from firebirdsql in August 2025 survives in today’s files was not measured. Whether a program can make fbx refuse a connection that the server leaves unencrypted was not traced; no documented option does it. No statement of stability or of a minimum server version was found. That its authors work at Red Soft is stated by the licence and by one profile, and is an inference for the other three. About the surroundings: the book found no statement by the Firebird Project on what fbx’s place in its GitHub organization means; an earlier book on this site marked fbx as official for its address alone, and this one does not repeat that. The pages of firebirdsql.org that were checked name firebirdsql, on the list of third-party tools, and do not name fbx. Whether the GORM dialects, the migration driver and the tools of pages 21 and 22 work as their READMEs say was not tried. pkg.go.dev counts two importers of fbx and shows one. The repositories on GitFlic were read only through the Go module proxy. And the gopher’s file carries no licence note inside it: the book relies on what go.dev says about all its gopher images.',
  ['nk', 'fx', 'nkTags', 'p317', 'p318', 'fxC2', 'fxConfig', 'fxLicense', 'fxPkg', 'fbThird', 'book1', 'gormRed', 'gitflic', 'gopherReadme', 'gopherBlog', 'goBrand', 'site'], [
    [452, s => s.cap('About the drivers').dots(24, 86, ['Only the benchmark was run: no test; page 18 was not compiled', 'Which driver is faster in general: pages 25 and 26 are one machine', 'Why firebirdsql had no tag for eleven months, then for three', 'Whether firebirdsql works fully with Firebird 6', 'How much of firebirdsql’s wire code remains in fbx', 'Whether fbx can refuse an unencrypted connection', 'How stable fbx’s interfaces are meant to be', 'Who employs three of the four authors of fbx', 'Whether any security fix of the year has a CVE number'], 40, 18, 560, D.open)],
    [370, s => s.cap('About the surroundings').dots(24, 86, ['What status the Firebird Project gives fbx', 'Whether the GORM dialects and tools work as described', 'The second module that imports fbx', 'What happens in the repositories on GitFlic', 'ODBC from Go, and a goose store for Firebird', 'A licence note inside the gopher’s own file'], 40, 18, 440, D.open)
      .logo('fb', 508, 96, 90).logo('go', 520, 204, 96)
      .t(24, 348, 'Read on 24 December 2026. An independent page, written with AI help.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
