// The pages of "Firebird vs PostgreSQL vs the SQL standard", second part: procedural SQL, transactions,
// SQL/JSON, SQL/MED, graphs and patterns, the wire protocols. Loaded by standard.js.
module.exports = ({ K, page, sheet, scene, mark, C, MUT, CODE, A, wrap, dash, pages }) => {
  const { T, at, p, line, el, R, wash, bird, db, doc, check, arrow, tone, shadow } = K;

  /* ---------- procedural SQL ---------- */
  sheet('psm', 'Procedural SQL: three dialects',
    'Three drawings, each the same small function that adds tax to an amount: first in SQL/PSM as the standard writes it, then in Firebird’s PSQL, then in PostgreSQL’s PL/pgSQL, with PostgreSQL’s one-line standard form under it.',
    'Part 4 of the standard, SQL/PSM, defines a procedural language for stored routines: variables, IF and loops, cursors, and handlers for errors. It was first published in 1996. By then the databases had their own languages, and neither of these two implements it. Firebird’s PSQL descends from InterBase; its manual says PSQL corresponds to part 4, without claiming conformance. PostgreSQL’s PL/pgSQL was modelled on Oracle’s PL/SQL, and the manual says there is no implementation of part 4. As the three versions of one function show, the differences in simple code are small: where the declarations go, SET or = or := for assignment, and how the body is delimited. They grow with error handling and cursors. PostgreSQL 14 added one piece of the standard here: a function written in plain SQL may have a body in the standard’s form, RETURN or BEGIN ATOMIC … END, which is checked when the function is created.',
    ['fbflav', 'fbpsql', 'fbsf', 'pgfeat', 'pgplover', 'pgfunc', 'pgport', 'wpsm', 'z11'], [
      [252, s => s.cap('SQL/PSM, the standard · neither database runs this').code(20, 60, 590, ['CREATE FUNCTION gross(net DECIMAL(12,2)) RETURNS DECIMAL(12,2)', 'BEGIN', '  DECLARE r DECIMAL(12,2);', '  SET r = net * 1.19;', '  RETURN r;', 'END'], 16.5).t(20, 228, 'Declarations inside BEGIN; assignment with SET.', 16, { c: MUT })],
      [262, s => s.cap('Firebird: PSQL').code(20, 60, 590, ['CREATE FUNCTION gross(net DECIMAL(12,2)) RETURNS DECIMAL(12,2)', 'AS', '  DECLARE r DECIMAL(12,2);', 'BEGIN', '  r = net * 1.19;', '  RETURN r;', 'END'], 16.5).t(20, 244, 'Declarations before BEGIN; assignment with =.', 16, { c: MUT })],
      [296, s => s.cap('PostgreSQL: PL/pgSQL, and the standard’s short form').code(20, 60, 590, ['CREATE FUNCTION gross(net numeric) RETURNS numeric', 'LANGUAGE plpgsql AS $$', 'DECLARE r numeric;', 'BEGIN', '  r := net * 1.19;', '  RETURN r;', 'END $$'], 15).code(20, 248, 590, ['CREATE FUNCTION gross(net numeric) RETURNS numeric RETURN net * 1.19'], 15.5).t(20, 236, 'Since 14, the standard’s form for a function in plain SQL:', 15, { c: MUT })],
    ]);

  sheet('routines', 'Procedures, functions, packages',
    'Two drawings. First, a comparison table of procedures and CALL, functions, procedures that return rows, modules and packages, blocks without a name, error handlers and commit inside a routine. Second, a routine that returns two rows, written for Firebird with SUSPEND and for PostgreSQL with RETURN NEXT.',
    'Both databases have stored procedures and functions, and both have invented more than the standard asks for. Firebird calls a procedure with EXECUTE PROCEDURE; the standard’s CALL is merged for Firebird 6. PostgreSQL has had CREATE PROCEDURE and CALL since version 11. A Firebird procedure can also be selectable: each SUSPEND sends one row to the caller, and the procedure is used in FROM like a table. PostgreSQL does the same with functions that return a set. For grouping routines the standard has modules; Firebird has packages since 3.0, with a header and a body, and PostgreSQL has neither, pointing to schemas instead. Both can run a block of procedural code without storing it: EXECUTE BLOCK in Firebird, DO in PostgreSQL. A PostgreSQL procedure may commit; Firebird’s PSQL may not, but it can run a statement in an autonomous transaction, which PostgreSQL cannot.',
    ['fbsp', 'fbsf', 'fbpkg', 'fbblock', 'fbwhen', 'fbauton', 'fbexecproc', 'fbtx', 'mCall', 'pgproc', 'pgcall', 'pgfunc', 'pgdo', 'pgplctl', 'pgpltx', 'pgport'], [
      [570, s => s.cap('Stored code').grid(58, [
        ['Procedures and CALL', 'part 4, 1996 · T321', 'six', 'EXECUTE PROCEDURE in 5.0; CALL merged for 6', 'yes', 'Since 11; output parameters differ'],
        ['Functions', 'T321', 'yes', 'In PSQL since 3.0', 'yes', 'Yes, in SQL or another language'],
        ['Routines that return rows', 'table functions', 'ext', 'Selectable procedures: SUSPEND sends a row', 'ext', 'RETURNS TABLE or SETOF'],
        ['Modules', 'part 4', 'ext', 'Packages, since 3.0', 'no', 'None; schemas are used instead'],
        ['A block without a name', 'not in the standard', 'ext', 'EXECUTE BLOCK', 'ext', 'DO'],
        ['Error handlers', 'part 4', 'ext', 'WHEN … DO', 'ext', 'EXCEPTION WHEN … THEN'],
        ['Commit inside a routine', 'not compared', 'ext', 'No; but IN AUTONOMOUS TRANSACTION DO …', 'ext', 'Yes in procedures, since 11; no autonomous transactions'],
      ], { pad: 15 })],
      [252, s => s.cap('A routine that returns two rows')
        .code(20, 60, 285, ['CREATE PROCEDURE two', '  RETURNS (n INTEGER)', 'AS BEGIN', '  n = 1; SUSPEND;', '  n = 2; SUSPEND;', 'END'], 15.5).t(20, 232, 'Firebird:  SELECT n FROM two', 16, { c: CODE })
        .code(325, 60, 285, ['CREATE FUNCTION two()', '  RETURNS SETOF int', 'LANGUAGE plpgsql AS $$ BEGIN', '  RETURN NEXT 1;', '  RETURN NEXT 2;', 'END $$'], 15.5).t(325, 232, 'PostgreSQL:  SELECT * FROM two()', 16, { c: CODE })],
    ]);

  sheet('triggers', 'Triggers',
    'Two drawings. First, the moments at which triggers can fire while one UPDATE changes three rows: before the statement, before and after each row, and after the statement. Firebird fires at the row moments only; PostgreSQL at all of them. Second, a comparison table.',
    'Triggers entered the standard in SQL:1999. In Firebird a trigger holds its own code and always fires once per row; one trigger can serve INSERT, UPDATE and DELETE together, and POSITION sets the order in which several fire. In PostgreSQL a trigger does not hold code: it names a function written separately, which the manual lists as a deviation from the standard. PostgreSQL triggers fire per row or per statement, and statement triggers can see all changed rows at once through transition tables; when several triggers apply they fire in order of their names, where the standard says in order of creation. Both go beyond the standard in the same directions: Firebird has triggers on DDL statements and on connecting, disconnecting and the start and end of transactions; PostgreSQL has event triggers for DDL and, since 17, for login.',
    ['fbtrig', 'fbdmltrig', 'fbdbtrig', 'fbddltrig', 'rn3', 'pgtrig', 'pgevt', 'pgsup', 'pguns'], [
      [300, s => {
        s.cap('When triggers can fire: one UPDATE, three rows');
        const seg = (x, w, t, c) => s.tag(x, 96, w, t, c, { size: 14, h: 40 });
        seg(20, 110, 'before statement', C.pg);
        [0, 1, 2].forEach(i => { seg(140 + i * 114, 50, 'before', C.fb); s.a(R(192 + i * 114, 100, 8, 32, '#fffdf4', 1)); seg(202 + i * 114, 44, 'after', C.fb); s.t(196 + i * 114, 88, 'row ' + (i + 1), 15, { ...A, c: MUT }); });
        seg(490, 120, 'after statement', C.pg);
        s.a(line('M140 156V168H476V156', 3.4, C.fb) + line('M20 196V208H610V196', 3.4, C.pg));
        s.t(308, 186, 'Firebird: at the rows', 17, { ...A, c: tone(C.fb, -.08) }).t(315, 230, 'PostgreSQL: at the rows, and around the statement', 17, { ...A, c: tone(C.pg, -.08) });
        s.t(315, 272, 'In PostgreSQL a trigger names a function; in Firebird it holds the code.', 16, { ...A, c: MUT });
      }],
      [522, s => s.cap('Trigger features').grid(58, [
        ['Row triggers', 'SQL:1999 · T211', 'yes', 'Yes; the code is in the trigger', 'part', 'Yes; the code is in a separate function'],
        ['Statement triggers', 'FOR EACH STATEMENT', 'no', 'Row level only', 'yes', 'Yes'],
        ['Transition tables', 'REFERENCING NEW TABLE', 'no', 'None', 'yes', 'Since 10, in AFTER triggers'],
        ['Firing order', 'by time of creation', 'ext', 'POSITION n', 'ext', 'By trigger name'],
        ['Triggers on DDL', 'not in the standard', 'ext', 'DDL triggers, since 3.0', 'ext', 'Event triggers, since 9.3'],
        ['Triggers on connecting', 'not in the standard', 'ext', 'ON CONNECT and four more, since 2.1', 'ext', 'A login event trigger, since 17'],
      ], { pad: 18 })],
    ]);

  /* ---------- transactions ---------- */
  sheet('mvcc', 'Many versions of a row',
    'Three drawings. First, a Firebird record: the newest version points back to two older versions in a chain. Second, a PostgreSQL table page holding three separate versions of one row, each stamped with the transactions that created and ended it, and VACUUM removing the dead ones. Third, a note that the standard does not say how isolation is implemented.',
    'Both databases keep several versions of a row so that a reader never has to wait for a writer: each transaction is shown the version that fits its view of the data. The standard says nothing about this; it only defines what a transaction may see. The two engines store the versions differently. In Firebird the newest version of a record sits in its place and leads back to the older ones; a reader walks this chain of back versions until it finds one it may see. Versions nobody can see any more are garbage, removed as records are visited and by a sweep of the whole database. In PostgreSQL every version is a full row in the table, stamped with the transaction that created it and the one that replaced or deleted it. Dead versions are removed by VACUUM, usually started by the autovacuum process, which also has to freeze old rows because transaction numbers are 32 bits wide.',
    ['fbiso', 'fbsettx', 'gfix', 'rn4', 'pgmvcc', 'pgpage', 'pgvac'], [
      [280, s => {
        s.cap('Firebird: the newest version leads back to the older ones');
        s.box(20, 86, 180, 76, C.fb, 'price = 12', 'newest, by transaction 120', { size: 21, ss: 15 }).arr(204, 124, 232, 124).box(236, 86, 170, 76, '#8a5a40', 'price = 11', 'back version, by 105', { size: 21, ss: 15 }).arr(410, 124, 438, 124).box(442, 86, 168, 76, C.std, 'price = 10', 'back version, by 90', { size: 21, ss: 15 });
        s.para(20, 200, 'A reader walks the chain until it meets a version it is allowed to see. Old versions are removed as records are visited, and by a sweep.', 590, 18);
      }],
      [300, s => {
        s.cap('PostgreSQL: every version is a row of its own');
        s.a(shadow(210, 232, 190, 5) + R(20, 66, 380, 162, '#fffdf4', 2) + line('M20 120H400M20 174H400', 1.4, '#b8a888'));
        [['price = 10', 'created by 90, ended by 105', 1], ['price = 11', 'created by 105, ended by 120', 1], ['price = 12', 'created by 120', 0]].forEach(([v, d, dead], i) => s.t(36, 100 + i * 54, v, 20, { c: dead ? '#9a8f84' : undefined }).t(150, 100 + i * 54, d, 16, { c: MUT }));
        s.a(line('M410 92H436V146H410', 4, C.no)).box(446, 82, 164, 76, C.pg, 'VACUUM', 'removes the dead versions', { size: 21, ss: 15 });
        s.t(20, 264, 'Autovacuum starts it; it also freezes old rows, because', 17, { c: MUT }).t(20, 285, 'transaction numbers are 32 bits wide.', 17, { c: MUT });
      }],
      [230, s => s.cap('The standard: what, not how').para(20, 84, 'The standard defines what each isolation level may see. Keeping old versions, as both of these do, or locking rows, as other databases do, is left to the product.', 400, 18).bird(470, 50, .58, 'down')],
    ]);

  sheet('isolation', 'Isolation levels',
    'Two drawings. First, a table of the standard’s four isolation levels, whether dirty reads, non-repeatable reads and phantoms may happen in each, and what Firebird and PostgreSQL offer under each name. Second, a comparison table of level names and defaults.',
    'The standard has defined four isolation levels since SQL-92, by what must not happen in each: a dirty read of uncommitted data, a non-repeatable read, where a row read twice has changed, and a phantom, where a repeated query finds new rows. Its default is SERIALIZABLE. PostgreSQL accepts all four names but has three behaviours: READ UNCOMMITTED runs as READ COMMITTED, which is the default; REPEATABLE READ is snapshot isolation and allows no phantoms, more than the standard asks; SERIALIZABLE, since 9.1, also detects the anomalies snapshots still allow. Firebird has three levels with names of its own. READ COMMITTED is there, and READ UNCOMMITTED is accepted as another name for it; since 4.0 each statement in it sees one consistent state. SNAPSHOT, the default, gives the transaction one stable view from start to end. SNAPSHOT TABLE STABILITY also locks the tables it uses. The names REPEATABLE READ and SERIALIZABLE are not in Firebird’s grammar, and its manual does not map its levels to them.',
    ['fbiso', 'fbsettx', 'rn4', 'parse', 'pgiso', 'pgsettx', 'pgsup'], [
      [420, s => {
        s.cap('The standard’s four levels, and what each database runs');
        const cx = [20, 172, 228, 284, 344, 480], rows = [
          ['READ UNCOMMITTED', 1, 1, 1, 'Name accepted; runs as READ COMMITTED', 'Name accepted; runs as READ COMMITTED'],
          ['READ COMMITTED', 0, 1, 1, 'READ COMMITTED', 'READ COMMITTED, the default'],
          ['REPEATABLE READ', 0, 0, 1, 'No such name. SNAPSHOT, the default', 'A snapshot; no phantoms either'],
          ['SERIALIZABLE', 0, 0, 0, 'None. SNAPSHOT TABLE STABILITY locks tables', 'Since 9.1; the standard’s default']];
        s.a(shadow(315, 398, 280, 5) + R(10, 60, 610, 334, '#fffdf4', 2) + `<rect x="11" y="61" width="608" height="52" fill="${tone('#e6cf9f', .06)}"/>` + line('M162 60V394M332 60V394M468 60V394', 1.6, '#b8a888') + rows.map((_, i) => line(`M10 ${113 + i * 70}H620`, 1.4, '#b8a888')).join(''));
        s.t(20, 92, 'Level', 17, { c: C.std }).t(191, 84, 'dirty', 14.5, { ...A, c: C.std }).t(191, 101, 'read', 14.5, { ...A, c: C.std }).t(247, 84, 'changed', 13, { ...A, c: C.std }).t(247, 101, 'row', 13, { ...A, c: C.std }).t(303, 92, 'phantom', 13, { ...A, c: C.std }).t(344, 92, 'Firebird', 17, { c: tone(C.fb, -.08) }).t(480, 92, 'PostgreSQL', 17, { c: tone(C.pg, -.08) });
        rows.forEach((r, i) => {
          const y = 113 + i * 70;
          wrap(r[0], 16.5, 136).forEach((l, j) => s.t(20, y + 30 + j * 19, l, 16.5));
          [1, 2, 3].forEach(k => s.a(r[k] ? el(191 + (k - 1) * 56, y + 34, 9, 9, C.part) : el(191 + (k - 1) * 56, y + 34, 9, 9, C.yes) + at(191 + (k - 1) * 56 - 4, y + 34.7, .29, check('#fff'))));
          wrap(r[4], 15, 120).forEach((l, j) => s.t(344, y + 22 + j * 17.5, l, 15, { max: 124 }));
          wrap(r[5], 15, 128).forEach((l, j) => s.t(480, y + 22 + j * 17.5, l, 15, { max: 132 }));
        });
      }],
      [402, s => {
        s.a(el(34, 372, 9, 9, C.part) + el(214, 372, 9, 9, C.yes) + at(210, 372.7, .29, check('#fff'))).t(50, 377, 'may happen', 15, { c: MUT }).t(230, 377, 'cannot happen, by the standard’s definition', 15, { c: MUT });
        s.cap('Names and defaults').grid(58, [
          ['The four level names', 'SQL-92 · F111', 'part', 'Two of the four; plus SNAPSHOT and SNAPSHOT TABLE STABILITY', 'yes', 'All four, with three behaviours'],
          ['The default level', 'SERIALIZABLE', 'ext', 'SNAPSHOT', 'ext', 'READ COMMITTED'],
          ['Snapshot isolation', 'not a standard level', 'ext', 'SNAPSHOT', 'ext', 'Under the name REPEATABLE READ'],
          ['Checked serializability', 'SERIALIZABLE', 'part', 'By locking whole tables', 'yes', 'SERIALIZABLE, since 9.1'],
        ]);
      }],
    ]);

  sheet('locks', 'Savepoints and locks',
    'Two drawings. First, a comparison table of savepoints, starting a transaction, locking rows while reading, SKIP LOCKED, waiting for locks and two-phase commit. Second, a queue of five job rows: worker A has locked the first two, and worker B, using SKIP LOCKED, takes the next two without waiting.',
    'Savepoints are standard and both databases have them; PostgreSQL differs in one detail, keeping an older savepoint when its name is reused. Explicit row locks are another matter. The standard knows FOR UPDATE only as part of a cursor declaration. PostgreSQL made SELECT … FOR UPDATE a statement of its own and added weaker locks, NOWAIT and, in 9.5, SKIP LOCKED. Firebird writes SELECT … WITH LOCK, and added SKIP LOCKED in 5.0; in Firebird the words FOR UPDATE are accepted but do not lock. SKIP LOCKED is what a job queue needs: several workers can each take the next free row without waiting for one another. Whether to wait for a lock is set per transaction in Firebird, with WAIT, NO WAIT or LOCK TIMEOUT. Two-phase commit is a statement in PostgreSQL and part of the programming interface in Firebird.',
    ['fbsave', 'fblock', 'fbsettx', 'rn5', 'mSkip', 'pgsave', 'pgselect', 'pgprep', 'pgsup'], [
      [492, s => s.cap('Inside a transaction').grid(58, [
        ['SAVEPOINT, ROLLBACK TO', 'T271', 'yes', 'Yes', 'yes', 'Since 8.0; a reused name keeps the old savepoint'],
        ['START TRANSACTION', 'T241', 'ext', 'SET TRANSACTION starts one', 'yes', 'Yes; also BEGIN'],
        ['Locking rows while reading', 'FOR UPDATE, in cursors only', 'ext', 'SELECT … WITH LOCK', 'ext', 'SELECT … FOR UPDATE or FOR SHARE'],
        ['SKIP LOCKED', 'not in the standard', 'ext', 'Since 5.0', 'ext', 'Since 9.5'],
        ['Not waiting for a lock', 'not in the standard', 'ext', 'NO WAIT or LOCK TIMEOUT, per transaction', 'ext', 'NOWAIT, per statement'],
        ['Two-phase commit', 'not compared', 'ext', 'In the API, not in SQL', 'ext', 'PREPARE TRANSACTION'],
      ], { pad: 11 })],
      [330, s => {
        s.cap('SKIP LOCKED: two workers, one queue');
        [0, 1, 2, 3, 4].forEach(i => s.a(shadow(72 + i * 116, 148, 44, 3) + R(24 + i * 116, 96, 96, 48, i < 2 ? tone(C.fb, .28) : i < 4 ? tone(C.pg, .3) : '#fffdf4', 3)).t(72 + i * 116, 126, 'job ' + (i + 1), 18, A));
        s.a(line('M24 164V176H236V164', 3.4, C.fb) + line('M256 164V176H468V164', 3.4, C.pg));
        s.t(130, 198, 'locked by worker A', 16, { ...A, c: tone(C.fb, -.08) }).t(362, 198, 'worker B skips them, takes these', 16, { ...A, c: tone(C.pg, -.08) }).t(536, 84, 'still free', 15, { ...A, c: MUT });
        s.t(20, 252, 'Firebird:', 17, { c: MUT }).t(120, 252, 'SELECT … FROM job WITH LOCK SKIP LOCKED', 17, { c: CODE }).t(20, 282, 'PostgreSQL:', 17, { c: MUT }).t(120, 282, 'SELECT … FROM job FOR UPDATE SKIP LOCKED', 17, { c: CODE });
      }],
    ]);

  /* ---------- JSON, MED, graphs, patterns ---------- */
  sheet('json', 'SQL/JSON',
    'Two drawings. First, a JSON document with an order and two items goes through JSON_TABLE and comes out as a table of two rows. Second, a comparison table of the JSON type, the constructor functions, the query functions, JSON_TABLE, the path language and dot access: Firebird has none of them, PostgreSQL most.',
    'SQL:2016 added JSON to the standard as functions over text: constructors such as JSON_OBJECT, query functions such as JSON_VALUE, a path language to address parts of a document, and JSON_TABLE, which turns a document into rows. SQL:2023 added a JSON data type and a short dot notation. PostgreSQL had JSON long before: its json type dates from 9.2 and the binary jsonb from 9.4, with operators such as -> and @> that are its own. It then caught up with the standard: the path language in 12, the constructors and IS JSON in 16, the query functions and JSON_TABLE in 17. Still missing in 19 are JSON_TABLE’s PLAN clause, which is committed for version 20, and the dot notation; the standard’s JSON type is listed as unsupported, since json and jsonb are not quite it. Firebird has no JSON support in 5.0, and none is in the master branch yet. SQL-compliant JSON functions are on the Firebird 6 roadmap with the state “in review”, and a pull request for the path language is open; a JSON data type is not on the roadmap.',
    ['i5431', 'p9062', 'fbroad', 'fbkw', 'parse', 'pgjsont', 'pgjsonf', 'pgsup', 'pguns', 'planCommit', 'm2016', 'pe2023'], [
      [300, s => {
        s.cap('JSON_TABLE: a document becomes rows');
        s.code(20, 62, 250, ['{ "order": 7,', '  "items": [', '    { "sku": "A1", "qty": 2 },', '    { "sku": "B4", "qty": 1 }', '  ] }'], 16).arr(278, 124, 330, 124, '#4a3a34', 5);
        s.a(shadow(474, 198, 130, 4) + R(340, 70, 270, 124, '#fffdf4', 2) + `<rect x="341.5" y="71.5" width="267" height="30" fill="${tone('#f9a11b', .1)}"/>` + line('M340 102H610M340 148H610M430 70V194M520 70V194', 1.6, '#8a7a60'));
        ['order', 'sku', 'qty'].forEach((h, i) => s.t(385 + i * 90, 92, h, 17, A));
        [['7', 'A1', '2'], ['7', 'B4', '1']].forEach((r, j) => r.forEach((v, i) => s.t(385 + i * 90, 132 + j * 46, v, 19, A)));
        s.t(20, 232, 'JSON_TABLE(doc, \'$.items[*]\' COLUMNS (sku VARCHAR(10) PATH \'$.sku\', …))', 16, { c: CODE, max: 592 });
        s.t(20, 266, 'In PostgreSQL since 17. For Firebird 6, JSON functions are in review.', 17, { c: MUT });
      }],
      [522, s => s.cap('SQL/JSON, feature by feature').grid(58, [
        ['A JSON data type', 'SQL:2023 · T801', 'no', 'None, and not on the roadmap', 'ext', 'json and jsonb, its own types'],
        ['JSON_OBJECT, JSON_ARRAY, IS JSON', 'SQL:2016 · T811, T821', 'no', 'None; in review for 6', 'yes', 'Since 16'],
        ['JSON_VALUE, JSON_QUERY, JSON_EXISTS', 'SQL:2016 · T821, T828', 'no', 'None', 'yes', 'Since 17'],
        ['JSON_TABLE', 'SQL:2016 · T821', 'no', 'None', 'part', 'Since 17; the PLAN clause is committed for 20'],
        ['The path language', 'SQL:2016 · T831', 'no', 'None; a pull request is open', 'yes', 'jsonpath, since 12'],
        ['Dot access: t.doc.name', 'SQL:2023 · T860', 'no', 'None', 'ext', 'Unsupported; the -> and ->> operators instead'],
      ], { pad: 16 })],
    ]);

  sheet('med', 'SQL/MED: data that lives elsewhere',
    'Two drawings. First, PostgreSQL reaches another database and a file through foreign tables and wrappers, while Firebird reaches another database through EXECUTE STATEMENT in procedural code and a file through an external table. Second, a comparison table.',
    'Part 9 of the standard, Management of External Data, describes how one database can present data that lives in another system: a foreign-data wrapper knows how to talk to it, a foreign server names one such system, a user mapping holds the login, and a foreign table looks like a local table. PostgreSQL implements much of this, with the catalogue objects since 8.4 and foreign tables since 9.1; the manual says the feature as a whole is not yet conforming, and the wrapper programming interface is its own. Wrappers exist for other PostgreSQL servers, for files and, outside the project, for many other systems. Firebird has none of part 9. Its tools are older and narrower: EXECUTE STATEMENT … ON EXTERNAL DATA SOURCE runs one statement on another database from procedural code, and an external table maps a file of fixed-length records. External data management after SQL/MED is on the Firebird 6 roadmap with the state “in review”, and its pull request is open. Neither database has the standard’s DATALINK type.',
    ['fbexecstmt', 'fbext', 'i1158', 'p8759', 'fbroad', 'pgfdw', 'pgcfdw', 'pgpfdw', 'pgffdw', 'pgdblink', 'pguns'], [
      [330, s => {
        s.cap('Reaching outside the database');
        s.tag(20, 60, 285, 'PostgreSQL', C.pg, { h: 28, size: 16 }).tag(325, 60, 285, 'Firebird', C.fb, { h: 28, size: 16 });
        s.box(20, 98, 285, 54, C.pg, 'Foreign table', 'looks like a local table', { size: 18, ss: 15 }).arr(85, 156, 85, 172, '#4a3a34', 3).arr(240, 156, 240, 172, '#4a3a34', 3);
        s.tag(20, 176, 130, 'file_fdw', '#5f8a6a', { size: 15, h: 30 }).tag(175, 176, 130, 'postgres_fdw', '#5f8a6a', { size: 15, h: 30 });
        s.a(at(214, 228, 1, db(52, 48, '#8a8278')) + at(62, 226, 1, doc(42, 50, '#fffdf4'))).arr(85, 208, 85, 222, '#4a3a34', 3).arr(240, 208, 240, 222, '#4a3a34', 3);
        s.t(240, 296, 'another server', 15, { ...A, c: MUT }).t(85, 296, 'a file', 15, { ...A, c: MUT });
        s.box(325, 100, 285, 62, C.fb, 'EXECUTE STATEMENT … ON EXTERNAL', 'one statement, from procedural code', { size: 14, ss: 15 }).box(325, 176, 285, 62, C.fb, 'CREATE TABLE … EXTERNAL FILE', 'a file of fixed-length records', { size: 14, ss: 15 });
        s.a(line('M315 60V300', 1.6, '#b8a888')).t(467, 272, 'no wrappers, servers or foreign tables', 15, { ...A, c: MUT });
        s.t(315, 318, 'The standard’s model is the left-hand one.', 16, { ...A, c: MUT });
      }],
      [492, s => s.cap('SQL/MED, feature by feature').grid(58, [
        ['Wrappers, servers, user mappings', 'part 9 · M004', 'no', 'None; in review for 6', 'part', 'Since 8.4; “not yet conforming” as a whole'],
        ['Foreign tables', 'part 9 · M004', 'no', 'None; in review for 6', 'yes', 'Since 9.1; IMPORT FOREIGN SCHEMA since 9.5'],
        ['A query on another database', 'through a foreign table', 'ext', 'EXECUTE STATEMENT … ON EXTERNAL, in PSQL', 'ext', 'postgres_fdw; the older dblink'],
        ['A file as a table', 'through a foreign table', 'ext', 'An external table: fixed-length records', 'ext', 'file_fdw, read-only'],
        ['DATALINK', 'part 9 · M001', 'no', 'None', 'no', 'Unsupported'],
      ], { pad: 19 })],
    ]);

  sheet('graphs', 'Property graphs and row patterns',
    'Two drawings. First, a small graph of four people joined by arrows labelled knows, with a GRAPH_TABLE query that reads pairs out of it; neither database supports it, and PostgreSQL added and removed it during 2026. Second, a line chart of a price that falls and rises in a V shape, with a MATCH_RECOGNIZE pattern that finds it; neither database supports that either.',
    'Two of the largest additions to the standard are in neither database. Property graph queries are part 16, new in SQL:2023: tables are declared to be the nodes and edges of a graph, and GRAPH_TABLE matches paths through it with a pattern drawn in ASCII art, the same pattern syntax as the separate graph language GQL. PostgreSQL came close. The feature was committed on 16 March 2026 for version 19 and reverted on 7 September, before the release; PostgreSQL 19 does not have it and its manual lists part 16 as not implemented. Row pattern recognition is from SQL:2016: MATCH_RECOGNIZE searches the rows of an ordered table for a sequence described by a regular expression, such as a price that falls and then rises. For PostgreSQL it exists as a patch that has been under review for several years and now targets version 20. Firebird has neither feature, in 5.0 or in the master branch, and neither is on its roadmap.',
    ['pgqCommit', 'pgqRevert', 'cfPgq', 'cfRpr', 'pgfeat', 'pguns', 'pg19', 'parse', 'fbroad', 'pe2023', 'mMatch', 'gql'], [
      [410, s => {
        s.cap('SQL/PGQ: tables read as a graph · SQL:2023, part 16');
        const N = [[70, 110, 'Ana'], [200, 84, 'Ben'], [200, 180, 'Chloe'], [70, 210, 'Dan']];
        s.arr(102, 104, 166, 90, '#4a3a34', 3).arr(102, 122, 164, 170, '#4a3a34', 3).arr(200, 106, 200, 156, '#4a3a34', 3).arr(104, 206, 164, 188, '#4a3a34', 3);
        s.a(N.map(([x, y]) => shadow(x, y + 22, 30, 3) + el(x, y, 32, 22, '#fbf4e3')).join(''));
        N.forEach(([x, y, n]) => s.t(x, y + 6, n, 17, A));
        s.t(128, 82, 'knows', 14, { ...A, c: MUT });
        s.code(262, 62, 348, ['SELECT a, b FROM GRAPH_TABLE (people', '  MATCH (x IS person)', '    -[IS knows]->(y IS person)', '  COLUMNS (x.name AS a, y.name AS b))'], 15.5);
        s.v('no', 262, 186, 'Firebird: not in grammar or roadmap', 320, 16).v('no', 262, 222, 'PostgreSQL 19: not included', 320, 16);
        s.a(line('M40 290H590', 3, '#8a7a60') + el(150, 290, 8, 8, C.yes) + el(440, 290, 8, 8, C.no) + el(560, 290, 8, 8, C.pg));
        s.t(150, 276, '16 March 2026', 15, A).t(150, 316, 'committed for 19', 15, { ...A, c: MUT }).t(440, 276, '7 September 2026', 15, A).t(440, 316, 'reverted', 15, { ...A, c: MUT }).t(560, 276, '19 Nov', 15, A).t(560, 316, '19 released', 15, { ...A, c: MUT });
        s.t(315, 352, 'PostgreSQL’s year with property graphs', 16, { ...A, c: MUT });
        s.t(315, 384, 'The pattern syntax is shared with GQL, a separate ISO standard of 2024.', 15, { ...A, c: MUT });
      }],
      [412, s => {
        s.cap('Row pattern recognition: MATCH_RECOGNIZE · SQL:2016');
        const P = [30, 34, 31, 24, 18, 14, 19, 25, 30, 28], x = i => 40 + i * 28, y = v => 196 - v * 3.2;
        s.a(R(24, 66, 286, 150, '#fffdf4', 2) + `<rect x="${x(2) - 8}" y="70" width="${x(8) - x(2) + 16}" height="142" fill="${tone('#f9a11b', .22)}"/>` + line('M' + P.map((v, i) => `${x(i)} ${y(v).toFixed(1)}`).join('L'), 4, '#4a3a34') + P.map((v, i) => el(x(i), y(v), 4, 4, i > 2 && i < 6 ? C.no : i > 5 && i < 9 ? C.yes : '#8a8278')).join(''));
        s.t(110, 204, 'down', 15, { ...A, c: tone(C.no, -.1) }).t(236, 204, 'up', 15, { ...A, c: tone(C.yes, -.1) }).t(167, 236, 'a price, day by day', 15, { ...A, c: MUT });
        s.code(326, 66, 284, ['MATCH_RECOGNIZE (', '  ORDER BY day', '  PATTERN (down+ up+)', '  DEFINE', '    down AS price < PREV(price),', '    up AS price > PREV(price))'], 15);
        s.v('no', 20, 276, 'Firebird: not in the grammar, not on the roadmap', 560, 16).v('no', 20, 308, 'PostgreSQL 19: listed as unsupported (R010, R020). A patch is under review, aimed at version 20.', 560, 16);
        s.t(20, 380, 'A pattern over rows, written like a regular expression.', 16, { c: MUT });
      }],
    ]);

  /* ---------- the wire ---------- */
  const seq = (s, xa, xb, y0, steps, c) => {
    s.a(line(`M${xa} ${y0 - 14}V${y0 + steps.length * 44 - 8}M${xb} ${y0 - 14}V${y0 + steps.length * 44 - 8}`, 3, '#8a7a60'));
    steps.forEach(([d, t], i) => {
      const y = y0 + 22 + i * 44;
      if (d === 2) s.arr(xa + 8, y, xb - 8, y, '#6a5a9a', 3).arr(xb - 30, y, xa + 8, y, '#6a5a9a', 3); else s.arr(d ? xa + 8 : xb - 8, y, d ? xb - 8 : xa + 8, y, d ? '#6a5a9a' : c, 3);
      s.t((xa + xb) / 2, y - 8, t, 14.5, { ...A, max: xb - xa - 10 });
    });
  };
  sheet('wire-connect', 'On the wire: connecting',
    'Two drawings. First, two message sequences side by side. Firebird: the client offers protocol versions and login plugins, the server accepts, proofs are exchanged, the cipher is switched on and the database is attached. PostgreSQL: the client asks for TLS, sends a startup message, exchanges SCRAM messages and receives ready for query. Second, a table comparing ports, login, encryption and compression.',
    'The standard stops at the edge of the database. Its part 3 defines a programming interface, the one ODBC is built on, but no part says what travels over the network, so each database has a protocol of its own and a driver for one cannot talk to the other. Firebird listens on TCP port 3050 and PostgreSQL on 5432. A Firebird client opens with op_connect, offering several protocol versions and its login plugins; the server picks, and the two exchange SRP proofs, so the password itself is never sent. The key that login produces then encrypts the connection, with the ChaCha or Arc4 cipher. Firebird has no TLS; a proposal to add it has been an open pull request since 10 December 2026. A PostgreSQL client first asks for TLS, then sends a startup message with the protocol version, 3.0 or, since version 18, 3.2. Login is by SCRAM-SHA-256 by default; MD5 passwords are deprecated, and OAuth was added in 18. Firebird can compress the stream with zlib; PostgreSQL’s protocol has no compression.',
    ['fbwire', 'fbproto', 'fbconfm', 'rn3', 'rn4', 'rn5', 'p9442', 'pgproto', 'pgprotoflow', 'pgprotover', 'pgsasl', 'pgauthpw', 'pgfeat', 'book2'], [
      [420, s => {
        s.cap('Opening a connection');
        s.tag(20, 58, 96, 'client', '#6a5a9a', { h: 26, size: 15 }).tag(210, 58, 96, 'Firebird', C.fb, { h: 26, size: 15 }).tag(324, 58, 96, 'client', '#6a5a9a', { h: 26, size: 15 }).tag(514, 58, 96, 'PostgreSQL', C.pg, { h: 26, size: 15 });
        seq(s, 34, 292, 100, [[1, 'op_connect: versions, login plugins'], [0, 'op_cond_accept: version chosen'], [2, 'op_cont_auth: SRP proofs'], [1, 'op_crypt: switch the cipher on'], [1, 'op_attach: open the database'], [0, 'op_response: a database handle']], C.fb);
        seq(s, 338, 596, 100, [[1, 'SSLRequest'], [0, 'S, then the TLS handshake'], [1, 'StartupMessage: version, user'], [2, 'SASL: SCRAM-SHA-256 proofs'], [0, 'AuthenticationOk, BackendKeyData'], [0, 'ReadyForQuery']], C.pg);
        s.a(line('M315 58V380', 1.6, '#b8a888')).t(315, 404, 'Neither protocol comes from the SQL standard.', 16, { ...A, c: MUT });
      }],
      [402, s => s.cap('Ports, login, encryption').grid(58, [
        ['Port and transport', '', '', 'TCP 3050; on Windows also named pipes and shared memory', '', 'TCP 5432, or a Unix-domain socket'],
        ['Login', '', '', 'Plugins; by default Srp256, which never sends the password', '', 'SCRAM-SHA-256 by default; MD5 is deprecated; OAuth since 18'],
        ['Encryption', '', '', 'A cipher keyed by the login: ChaCha64, ChaCha or Arc4. No TLS', '', 'TLS, requested before the startup message; or GSSAPI'],
        ['Compression', '', '', 'zlib, when the client asks', '', 'None in the protocol'],
      ], { h0: 'Topic', pad: 12 })],
    ]);

  sheet('wire-queries', 'On the wire: queries and results',
    'Two drawings. First, the steps of running one prepared query. Firebird: allocate a statement, prepare, execute with a transaction handle, fetch rows in batches, free. PostgreSQL: Parse, Bind, Execute, Sync, and ReadyForQuery from the server. Second, a table comparing framing, row values, transactions, BLOBs, notifications and cancelling.',
    'After login the two protocols keep differing in ways that shape their drivers. Firebird encodes messages in XDR: an operation code, then fields padded to four bytes, with no overall length, so a reader must parse a message to find its end. A PostgreSQL message is one type byte and a four-byte length. Firebird sends row values in binary only; PostgreSQL lets each column be text or binary, and text is the usual choice. In Firebird a transaction is an object with a handle: starting and committing are messages, and each statement is executed with the handle of the transaction it belongs to. In PostgreSQL the transaction is the state of the connection, and BEGIN and COMMIT are SQL. Firebird fetches BLOBs separately, by id, though small ones travel with the row since 5.0.3. Firebird’s events arrive on a second connection and carry a name and a count; PostgreSQL’s NOTIFY arrives on the same connection and carries a text. To cancel a query, Firebird sends a message on the same connection and PostgreSQL opens a new one. Firebird 5.0.3 and later speak protocol version 19, and the master branch defines 20.',
    ['fbwire', 'fbproto', 'rn4', 'rn5', 'pgprotoflow', 'pgprotover', 'pgprotomsg', 'pgnotify', 'book2'], [
      [352, s => {
        s.cap('Running one prepared query');
        s.t(162, 76, 'Firebird', 18, { ...A, c: tone(C.fb, -.08) }).t(468, 76, 'PostgreSQL, extended query', 18, { ...A, c: tone(C.pg, -.08) }).a(line('M315 58V340', 1.6, '#b8a888'));
        ['allocate a statement', 'prepare: SQL in, description out', 'execute, with a transaction handle', 'fetch: rows, a batch at a time', 'free the statement'].forEach((t, i) => { s.tag(22, 88 + i * 50, 280, t, i === 2 ? C.fb : '#8a5a40', { size: 16, h: 32 }); if (i) s.arr(162, 74 + i * 50, 162, 86 + i * 50, '#4a3a34', 3); });
        ['Parse: the SQL text', 'Bind: values into a portal', 'Execute: rows come back', 'Sync', 'ReadyForQuery: the transaction state'].forEach((t, i) => { s.tag(328, 88 + i * 50, 280, t, i === 4 ? C.pg : '#4a7a9a', { size: 16, h: 32 }); if (i) s.arr(468, 74 + i * 50, 468, 86 + i * 50, '#4a3a34', 3); });
      }],
      [470, s => s.cap('Message by message').grid(58, [
        ['Framing', '', '', 'XDR: an operation code, fields padded to 4 bytes, no total length', '', 'One type byte, then a 4-byte length'],
        ['Row values', '', '', 'Binary only', '', 'Text or binary, per column'],
        ['Transactions', '', '', 'Objects with handles; start and commit are messages', '', 'The state of the connection; BEGIN and COMMIT are SQL'],
        ['BLOBs', '', '', 'Fetched by id; small ones inline since 5.0.3', '', 'Inside the row; COPY for bulk data'],
        ['Notifications', '', '', 'Events on a second connection: a name and a count', '', 'NOTIFY on the same connection, with a text'],
        ['Cancelling', '', '', 'A message on the same connection', '', 'A request on a new connection'],
      ], { h0: 'Topic', pad: 14, fs: 15.5 })],
    ]);
};
