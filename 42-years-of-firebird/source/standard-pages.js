// The pages of "Firebird vs PostgreSQL vs the SQL standard", first half. Loaded by standard.js.
module.exports = ({ K, page, sheet, scene, mark, C, MUT, CODE, A, wrap, dash, pages }) => {
  const { T, at, p, line, el, R, wash, bird, db, doc, check, arrow, tone, shadow } = K;

  /* ---------- cover ---------- */
  page('cover', 'Firebird vs PostgreSQL vs the SQL standard',
    'Cover: a tall sheet of paper labelled ISO/IEC 9075 with a column of ticks and crosses stands in the middle. On its left an orange database cylinder labelled Firebird with the official Firebird logo on top, on its right a blue cylinder labelled PostgreSQL. Both have arrows pointing at the sheet.',
    'Two open-source databases measured against the same yardstick: what the SQL standard asks for, what Firebird does, what PostgreSQL does, and where each goes its own way. Then the parts no standard covers: the wire protocols, the server architecture, embedded use and WebAssembly builds, and what the next versions will bring. About half an hour to read.', [],
    () => {
      const rows = ['yes', 'part', 'yes', 'no', 'yes', 'ext', 'yes', 'part'];
      return `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 620, 420, 300, '#ffc46b', .55) + el(350, 650, 240, 240, '#ffe09a', '') +
        shadow(350, 884, 120, 8) + R(240, 380, 220, 500, '#fffdf4', 3) + `<rect x="241.5" y="381.5" width="217" height="64" fill="${tone('#e6cf9f', .04)}"/>` +
        rows.map((k, i) => line(`M262 ${488 + i * 48}H372`, 2.4, '#9aa3a8') + line(`M262 ${500 + i * 48}H${330 + (i * 37) % 40}`, 2, '#b8bfc2') + mark(i % 2 ? 'yes' : k, 398, 494 + i * 48, 11) + mark(k === 'ext' ? 'yes' : i % 3 ? 'yes' : k === 'yes' ? 'part' : k, 432, 494 + i * 48, 11)).join('') +
        at(48, 620, 1, db(150, 260, C.fb, '', 30, '#fff')) + at(502, 620, 1, db(150, 260, C.pg, '', 30, '#fff')) +
        arrow(204, 700, 234, 700, '#4a3a34', 6) + arrow(496, 700, 466, 700, '#4a3a34', 6) + '</g>' + require('./logo.js').mark(60, 490, .66) +
        `<g class="brush" text-anchor="middle"><text x="350" y="118" font-size="${(600 / K.width('Firebird vs PostgreSQL', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">Firebird vs PostgreSQL</text><text x="350" y="186" font-size="46" fill="#4a3a34">vs the SQL standard</text></g>` +
        T(350, 236, 'who supports what, and where each goes its own way', 27, { ...A, c: '#4a3a34' }) + T(350, 270, 'Firebird 5 and 6 · PostgreSQL 19 and 20 · SQL:2016 and SQL:2023', 21, { ...A, c: MUT }) +
        T(350, 412, 'ISO/IEC 9075', 26, A) + T(350, 436, 'the SQL standard', 17, { ...A, c: MUT }) +
        T(123, 800, 'Firebird', 29, { ...A, c: '#fff' }) + T(577, 800, 'PostgreSQL', 27, { ...A, c: '#fff' }) + T(350, 944, 'December 2026', 22, { ...A, c: MUT });
    });

  page('about', 'How to read this book',
    'A legend of five marks: a green tick for supported as the standard writes it, a half-filled amber disc for partly, a red cross for not supported, a purple diamond for a non-standard way to do the same job, and a teal disc with a 6 for merged in Firebird 6 but not released.',
    'Most pages put three columns side by side: what the SQL standard defines, what Firebird does and what PostgreSQL does. Firebird means version 5.0, the current release; a teal 6 marks what is already merged into the master branch for Firebird 6, which has no release yet. PostgreSQL means version 19, released on 19 November 2026. The standard means ISO/IEC 9075 in its 2023 edition, with the edition that introduced each feature and its feature code where the sources give them. The ISO text is not free, so the standard is described from the feature lists in the PostgreSQL manual, from Modern SQL and from articles by members of the standards committee. A diamond is not a fault: it marks a different spelling for the same job. Every claim was checked on 18 December 2026 against the manuals, the release notes or the source code; the links under each page lead to them. The Firebird logo is the Firebird Project’s own file from firebirdsql.org, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo.',
    ['fbref', 'pgfeat', 'modern', 'sqlx', 'book1', 'book2', 'book3', 'fbsql', 'fblogos', 'fbbrand', 'logosrc'], () => {
      const L = [['yes', 'Supported', 'the standard’s syntax works'], ['part', 'Partly', 'works, with gaps or differences worth knowing'], ['no', 'Not supported', 'no built-in way'], ['ext', 'Its own way', 'the job can be done, with non-standard syntax'], ['six', 'Merged for Firebird 6', 'in the master branch; no release yet']];
      return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 470, 260, 230, '#ffe09a', .5) +
        L.map(([k], i) => shadow(112, 322 + i * 92, 24, 4) + mark(k, 112, 296 + i * 92, 24)).join('') + '</g>' +
        T(350, 200, 'How to read this book', 40, A) + L.map(([k, t, d], i) => (k === 'six' ? T(112, 308 + i * 92, '6', 34, { ...A, c: '#fff' }) : '') + T(158, 293 + i * 92, t, 28) + T(158, 318 + i * 92, d, 19, { c: MUT })).join('') +
        T(70, 790, 'Firebird 5.0.4, and the master branch for Firebird 6.', 21) + T(70, 820, 'PostgreSQL 19.0. The standard: ISO/IEC 9075:2023.', 21) + T(70, 850, 'Checked on 18 December 2026.', 19, { c: MUT });
    });

  /* ---------- the standard ---------- */
  sheet('standard', 'The yardstick: ISO/IEC 9075',
    'Two drawings. First, a timeline of seven editions of the SQL standard from SQL-92 to SQL:2023, each with its main additions. Second, the eleven parts of the 2023 edition as numbered plaques, from Framework to Property Graph Queries.',
    'SQL is defined by ISO/IEC 9075. Each edition replaces the one before it. SQL-92 gave the language joins, CASE, date and time types and isolation levels. SQL:1999 added WITH and recursion, BOOLEAN, arrays, triggers and grouping sets. SQL:2003 added MERGE, sequences, identity and generated columns, and took in the window functions that an amendment had introduced in 2000. SQL:2008 added FETCH FIRST and TRUNCATE TABLE; SQL:2011 added temporal tables and more window features; SQL:2016, published in December 2016, added the SQL/JSON functions, row pattern recognition, LISTAGG and DECFLOAT. The current edition, SQL:2023, was published in June 2023 and added property graph queries, a JSON data type and smaller items such as ANY_VALUE. It has eleven parts; most of this book is about part 2, the language itself. A seventh edition is at the committee draft stage.',
    ['modern', 'm2016', 'pe2023', 'z11', 'e03', 'isoc', 'pgfeat'], [
      [430, s => {
        s.cap('Seven editions, and what each added').a(line('M66 80V396', 3, '#8a7a60'));
        [['SQL-92', 'joins, CASE, date and time types, isolation levels, temporary tables'], ['SQL:1999', 'WITH and recursion, BOOLEAN, arrays, triggers, grouping sets; Core plus optional features'], ['SQL:2003', 'MERGE, sequences, identity and generated columns, window functions, SQL/XML'], ['SQL:2008', 'FETCH FIRST, TRUNCATE TABLE, conditions in MERGE'], ['SQL:2011', 'temporal tables, GROUPS frames, LEAD and LAG, FETCH … WITH TIES'], ['SQL:2016', 'SQL/JSON functions, row pattern recognition, LISTAGG, DECFLOAT'], ['SQL:2023', 'property graph queries, a JSON type, ANY_VALUE, GREATEST and LEAST']]
          .forEach(([e, t], i) => s.tag(18, 64 + i * 51, 96, e, i === 6 ? C.fb : i === 5 ? '#8a5a40' : C.std, { h: 30, size: 17 }).para(128, 84 + i * 51 - (K.width(t, 17) > 474 ? 9 : 0), t, 474, 17));
      }],
      [392, s => {
        s.cap('The eleven parts of the 2023 edition');
        [['1 Framework', 'concepts and terms'], ['2 Foundation', 'the language itself'], ['3 CLI', 'the call-level interface'], ['4 PSM', 'stored modules, procedural code'], ['9 MED', 'external data'], ['10 OLB', 'SQL embedded in Java'], ['11 Schemata', 'the catalogue views'], ['13 JRT', 'Java routines and types'], ['14 XML', 'the XML type and functions'], ['15 MDA', 'multidimensional arrays'], ['16 PGQ', 'property graph queries']]
          .forEach(([t, u], i) => s.box(14 + (i % 4) * 152, 62 + (i >> 2) * 72, 144, 62, [1, 3, 4, 10].includes(i) ? C.fb : C.std, t, u, { size: 19, ss: 14 }));
        s.para(20, 300, 'PostgreSQL’s core covers parts 1, 2, 9, 11 and 14, and has no implementation of parts 4, 10, 15 and 16. Firebird’s manual maps its SQL to part 2 and its procedural language to part 4.', 590, 18);
      }],
    ]);

  sheet('conformance', 'What conforming means',
    'Three drawings. First, a large plaque for Core SQL with 177 mandatory features, next to six small labels for optional features with their codes. Second, a bar filled to 170 out of 177 for PostgreSQL. Third, a note on Firebird, which publishes no overall figure.',
    'Since SQL:1999 the standard has no levels. There is Core SQL, the set of mandatory features, and several hundred optional features, each with a code such as T611 for basic window functions or F312 for MERGE. A product may claim Core and then name optional features one by one. The PostgreSQL manual counts 177 mandatory features in SQL:2023 and says PostgreSQL conforms to at least 170 of them; it adds that no current database claims full Core conformance, and it lists every optional feature as supported or not. Firebird publishes no overall figure. Its conformance page goes feature by feature against SQL:2003, gained columns for 4.0 and 5.0 in December 2026 and stops at Firebird 5.0; for newer features the release notes and the Language Reference say what was added, often citing the standard. So this book does not count: it compares one feature at a time.',
    ['pgfeat', 'pgsup', 'pguns', 'fbconf', 'fbflav', 'mlevels'], [
      [300, s => {
        s.cap('Core, and features with codes');
        s.a(shadow(135, 224, 108, 5) + R(20, 66, 230, 154, '#fbf4e3', 4) + R(20, 66, 10, 154, C.std, 2));
        s.t(140, 124, 'Core SQL', 34, A).t(140, 158, '177 mandatory features', 19, { ...A, c: MUT }).t(140, 182, 'in SQL:2023', 17, { ...A, c: MUT });
        s.t(290, 76, 'Optional features, each with a code', 17, { c: MUT });
        ['T611 windows', 'F312 MERGE', 'T625 LISTAGG', 'T801 JSON type', 'R010 row patterns', 'T076 DECFLOAT'].forEach((t, i) => s.tag(290 + (i % 2) * 162, 88 + (i >> 1) * 44, 152, t, ['#4a7a9a', '#5f8a6a', '#8a5a40'][i >> 1], { size: 17 }));
        s.para(20, 252, 'There are no levels above Core. A product conforms to Core, then names the optional features it supports.', 590, 18);
      }],
      [250, s => {
        s.cap('PostgreSQL: the manual gives a number');
        s.a(shadow(315, 114, 280, 5) + R(20, 68, 590, 42, '#fffdf4', 3) + R(20, 68, 567, 42, C.pg, 3));
        s.t(300, 96, 'at least 170 of 177 Core features', 20, { ...A, c: '#fff' });
        s.para(20, 148, 'The manual also says that no current database claims full Core conformance, and lists each optional feature as supported or unsupported. Parts 4, 10, 15 and 16 are not implemented at all.', 590, 18);
      }],
      [260, s => s.cap('Firebird: no overall number').para(20, 84, 'Firebird’s conformance page compares feature by feature against SQL:2003. Columns for versions 4.0 and 5.0 were added in December 2026. For newer features, the release notes and the Language Reference say what was added.', 410, 18).bird(470, 70, .62, 'down')],
    ]);

  /* ---------- data types ---------- */
  sheet('numbers', 'Numbers and truth values',
    'Two drawings. First, a comparison table of BOOLEAN, BIGINT, a 128-bit integer, NUMERIC and DECFLOAT. Second, a bar chart of how many decimal digits each large number type holds: BIGINT 19, DECFLOAT 34, Firebird NUMERIC 38, INT128 39, and PostgreSQL NUMERIC 1000 with a broken bar.',
    'Both databases have the standard’s BOOLEAN, with NULL standing for unknown, and the three integer sizes up to the 64-bit BIGINT. Above that they differ. Firebird 4.0 added INT128, a 128-bit integer the standard does not define, raised NUMERIC and DECIMAL to 38 digits, and added DECFLOAT, the decimal floating-point type of SQL:2016, with 16 or 34 digits. PostgreSQL has no 128-bit integer and lists DECFLOAT as unsupported, but its NUMERIC is far larger: up to 1000 digits when a precision is declared and more when it is not. PostgreSQL’s NUMERIC also departs from the standard in small ways, for example by accepting NaN and Infinity.',
    ['fbbool', 'fbint128', 'fbfixed', 'fbdecfloat', 'rn4', 'pgbool', 'pgnum', 'pguns'], [
      [392, s => s.cap('Exact numbers and BOOLEAN').grid(58, [
        ['BOOLEAN', 'SQL:1999 · T031', 'yes', 'Since 3.0. Unknown is NULL', 'yes', 'Yes. Unknown is NULL'],
        ['BIGINT', 'SQL:2003 · T071', 'yes', '64-bit', 'yes', '64-bit; also spelled int8'],
        ['A 128-bit integer', 'not a standard type', 'ext', 'INT128, since 4.0', 'no', 'None; NUMERIC is used instead'],
        ['NUMERIC, DECIMAL', 'the maximum precision is left to the product', 'yes', 'Up to 38 digits since 4.0', 'yes', 'Up to 1000 digits declared; also NaN and Infinity'],
        ['DECFLOAT', 'SQL:2016 · T076', 'yes', 'DECFLOAT(16) and DECFLOAT(34), since 4.0', 'no', 'Listed as unsupported'],
      ])],
      [430, s => {
        s.cap('How many decimal digits fit');
        const B = [['BIGINT', 'both', 19, '#8a8278'], ['DECFLOAT(34)', 'Firebird', 34, C.fb], ['NUMERIC(38)', 'Firebird', 38, C.fb], ['INT128', 'Firebird', 39, C.fb], ['NUMERIC', 'PostgreSQL', 1000, C.pg]];
        B.forEach(([n, who, d, c], i) => {
          const y = 78 + i * 58, w = d > 40 ? 384 : d * 9;
          s.a(R(196, y, w, 30, c, 2) + (d > 40 ? `<path d="M520 ${y - 4}l-12 38h10l12 -38Z" fill="#f4efe2"/>` : ''));
          s.t(20, y + 16, n, 19).t(20, y + 33, who, 14.5, { c: MUT });
          if (d > 40) s.t(196 + w - 10, y + 21, String(d), 19, { c: '#fff', a: 'end' }); else s.t(196 + w + 8, y + 21, String(d), 19);
        });
        s.t(196, 390, 'decimal digits in the largest value', 16, { c: MUT });
      }],
    ]);

  sheet('time', 'Dates, times and time zones',
    'Two drawings. First, one timestamp with the zone Europe/Bucharest is stored by both databases: Firebird keeps the UTC time and the zone, PostgreSQL keeps only the UTC time, so they read back differently. Second, a comparison table of the time types.',
    'The standard defines DATE, TIME and TIMESTAMP, the WITH TIME ZONE variants, and INTERVAL. Firebird added TIME and TIMESTAMP WITH TIME ZONE in 4.0. It stores the instant in UTC together with two bytes that name the zone or the offset, so the zone a value was entered with comes back when it is read. PostgreSQL converts the input to UTC and stores only that; the manual says the original zone is not retained, and values are shown in the session’s zone. Both compare and sort by the instant. PostgreSQL has the INTERVAL type, with the extension that its fields may have mixed signs; Firebird has no INTERVAL and uses DATEADD and DATEDIFF. Neither has the system-versioned tables of SQL:2011. PostgreSQL 18 added keys WITHOUT OVERLAPS on range columns, which is close to, but not the same as, the standard’s application-time periods; UPDATE … FOR PORTION OF was committed for 19 and reverted before the release.',
    ['fbdt', 'fbtz', 'fbdtops', 'rn4', 'pgdt', 'pgtemporal', 'pguns', 'fpoRevert'], [
      [370, s => {
        s.cap('One timestamp, stored two ways');
        s.code(20, 62, 590, ['TIMESTAMP \'2026-12-18 10:00 Europe/Bucharest\''], 19).arr(160, 104, 160, 132).arr(470, 104, 470, 132);
        s.box(20, 138, 285, 84, C.fb, 'Firebird stores', '08:00 UTC, and the zone Europe/Bucharest', { ss: 17 }).box(325, 138, 285, 84, C.pg, 'PostgreSQL stores', '08:00 UTC. The zone is not kept', { ss: 17 });
        s.arr(160, 228, 160, 256).arr(470, 228, 470, 256).t(315, 248, 'reads back', 17, { ...A, c: MUT });
        s.code(20, 262, 285, ['10:00 Europe/Bucharest'], 18).code(325, 262, 285, ['08:00+00, in a UTC session'], 18);
        s.t(315, 344, 'Both compare and sort by the instant, in UTC.', 18, { ...A, c: MUT });
      }],
      [452, s => s.cap('The time types').grid(58, [
        ['TIMESTAMP WITH TIME ZONE', 'SQL-92 · F411', 'yes', 'Since 4.0. Keeps the zone or the offset', 'part', 'Yes, but the zone is not kept'],
        ['TIME WITH TIME ZONE', 'SQL-92 · F411', 'yes', 'Since 4.0', 'yes', 'Yes; the manual advises against using it'],
        ['INTERVAL', 'SQL-92 · F052', 'no', 'No such type. DATEADD and DATEDIFF instead', 'yes', 'Yes; fields may have mixed signs'],
        ['System-versioned tables', 'SQL:2011 · T180', 'no', 'Not in the grammar', 'no', 'Listed as unsupported'],
        ['Application-time periods', 'SQL:2011 · T181', 'no', 'Not in the grammar', 'part', 'Unsupported as written; WITHOUT OVERLAPS keys on ranges since 18'],
      ])],
    ]);

  sheet('strings', 'Strings, binary data and arrays',
    'Two drawings. First, a comparison table of VARCHAR without a length, BINARY and VARBINARY, BLOB and CLOB, arrays and UUID. Second, two plaques with the longest VARCHAR each database accepts.',
    'For binary strings Firebird 4.0 added the standard’s BINARY and VARBINARY, and its BLOB type has always held both binary data and text, with a SUB_TYPE clause of its own in place of the standard’s separate BLOB and CLOB. PostgreSQL has none of these names: it uses bytea for binary data and the non-standard text type for long strings. Arrays are the reverse case. PostgreSQL has rich arrays, with rules of its own: any number of dimensions, and a declared size that is ignored. Firebird has only an old array column type that SQL statements can barely use; its own manual advises against it. Neither has a 128-bit UUID type from the standard, because there is none: PostgreSQL has a uuid type of its own, and Firebird generates UUIDs into BINARY(16). A VARCHAR with no length, optional since SQL:2023, works in PostgreSQL and is merged for Firebird 6.',
    ['fbbin', 'fbblob', 'fbarr', 'fbuuid', 'rn4', 'p8909', 'pgchar', 'pgbin', 'pgarr', 'pguuid', 'pguns'], [
      [450, s => s.cap('Strings, binary data, arrays').grid(58, [
        ['VARCHAR without a length', 'SQL:2023 · T081', 'six', 'A length is required in 5.0; merged for 6', 'yes', 'Yes: any length'],
        ['BINARY, VARBINARY', 'T021', 'yes', 'Since 4.0, up to 32,767 bytes', 'ext', 'bytea instead'],
        ['BLOB, CLOB', 'T041', 'part', 'BLOB SUB_TYPE BINARY or TEXT: one type, own syntax', 'ext', 'bytea and text instead; no BLOB or CLOB'],
        ['ARRAY', 'SQL:1999 · S091', 'part', 'An old array column type, hardly usable in SQL; the manual advises against it', 'part', 'Rich arrays with rules of their own: the declared size is ignored'],
        ['UUID', 'not a standard type', 'ext', 'GEN_UUID() into BINARY(16)', 'ext', 'A uuid type; uuidv7() since 18'],
      ])],
      [372, s => s.cap('The longest VARCHAR').box(20, 70, 285, 96, C.fb, 'Firebird', 'VARCHAR up to 32,765 bytes; longer text goes into a BLOB', { ss: 17 }).box(325, 70, 285, 96, C.pg, 'PostgreSQL', 'VARCHAR(n) up to n = 10,485,760; text has no declared limit', { ss: 17 }).para(20, 210, 'Both let each column choose a collation. Firebird also lets each column choose a character set.', 590, 18).code(20, 276, 590, ['PostgreSQL:  SELECT tags[1] FROM post WHERE \'sql\' = ANY (tags)'], 17).t(20, 348, 'An array query in PostgreSQL. Firebird has no counterpart in SQL.', 16, { c: MUT })],
    ]);

  /* ---------- DDL ---------- */
  sheet('identity', 'Identity, generated columns, sequences',
    'Two drawings. First, a CREATE TABLE statement with an identity column and a generated column, written as the standard has it. Second, a comparison table of identity columns, generated columns, sequences, NEXT VALUE FOR, CREATE TABLE AS and UNIQUE NULLS NOT DISTINCT.',
    'SQL:2003 standardised three things every database had invented separately: sequences, identity columns and generated columns. Both databases now accept the standard’s spelling, so the table on this page can be created unchanged in either. The details differ. Firebird’s generated columns are always computed when read and never stored; PostgreSQL has had stored ones since version 12 and virtual ones since 18, where virtual became the default. PostgreSQL allows several identity columns in one table where the standard allows one. Firebird’s sequences have no MINVALUE, MAXVALUE or CYCLE. And for the next value of a sequence Firebird has the standard’s NEXT VALUE FOR, while PostgreSQL uses its nextval() function. The older spellings still work: generators and GEN_ID in Firebird, serial columns in PostgreSQL.',
    ['fbident', 'fbcomp', 'fbseq', 'rn3', 'rn4', 'mCtas', 'pgident', 'pggen', 'pgseq', 'pgct', 'pguns'], [
      [226, s => s.cap('The standard’s spelling, accepted by both').code(20, 62, 590, ['CREATE TABLE invoice (', '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,', '  net NUMERIC(12,2),', '  gross NUMERIC(12,2) GENERATED ALWAYS AS (net * 1.19)', ')'], 18)],
      [484, s => s.cap('Columns that fill themselves in').grid(58, [
        ['Identity columns', 'SQL:2003 · T174', 'yes', 'BY DEFAULT since 3.0, ALWAYS since 4.0', 'yes', 'Since 10. Allows several per table; the standard allows one'],
        ['Generated columns', 'SQL:2003 · T175', 'yes', 'Also COMPUTED BY. Always computed on read, never stored', 'yes', 'STORED since 12; VIRTUAL since 18, now the default'],
        ['Sequences', 'SQL:2003 · T176', 'part', 'CREATE SEQUENCE, without MINVALUE, MAXVALUE or CYCLE', 'yes', 'CREATE SEQUENCE with all the options'],
        ['NEXT VALUE FOR', 'SQL:2003 · T176', 'yes', 'Yes; GEN_ID() is the older way', 'ext', 'nextval(\'name\') instead'],
        ['CREATE TABLE AS', 'SQL:2003 · T172', 'six', 'Not in 5.0; merged for 6', 'yes', 'Yes'],
        ['UNIQUE NULLS NOT DISTINCT', 'SQL:2023 · F292', 'no', 'Not in the grammar', 'yes', 'Since 15'],
      ])],
      [100, s => s.cap('The older spellings still work').t(20, 78, 'Firebird: CREATE GENERATOR g;  GEN_ID(g, 1)', 17, { c: CODE }).t(330, 78, 'PostgreSQL: id serial;  nextval(\'g\')', 17, { c: CODE, max: 280 })],
    ]);

  sheet('schemas', 'Schemas, domains, temporary tables',
    'Two drawings. First, a global temporary table as the standard and Firebird have it, one definition with private rows for each session, next to PostgreSQL, where every session creates its own temporary table. Second, a comparison table of schemas, domains, temporary tables and the information schema.',
    'Schemas are the largest gap in Firebird 5: a database has one namespace, and CREATE SCHEMA is only another name for CREATE DATABASE. Schemas were merged into the master branch in June 2025 and will arrive with Firebird 6, with a search path much like PostgreSQL’s. Domains exist in both. Temporary tables show the opposite picture. The standard’s global temporary table is defined once and seen by every session, each with its own rows; Firebird has had exactly that since 2.1. PostgreSQL’s temporary tables must be created by each session that uses them; it accepts the word GLOBAL and ignores it, and its default is to keep rows at commit where the standard deletes them. Firebird 6 adds local temporary tables as well. For reading the catalogue the standard defines INFORMATION_SCHEMA, which PostgreSQL has; Firebird has its RDB$ system tables only.',
    ['fbdb', 'fbdomain', 'fbgtt', 'fbsys', 'mSchemas', 'mLtt', 'mDltt', 'pgschema', 'pgdomain', 'pgct', 'pgis'], [
      [330, s => {
        s.cap('A temporary table, two meanings');
        const tbl = (x, y, c) => R(x, y, 76, 50, '#fffdf4', 2) + `<rect x="${x + 1.5}" y="${y + 1.5}" width="73" height="13" fill="${tone(c, .1)}"/>` + line(`M${x} ${y + 15}H${x + 76}M${x} ${y + 32}H${x + 76}M${x + 26} ${y}V${y + 50}M${x + 51} ${y}V${y + 50}`, 1.6, '#8a7a60');
        s.t(160, 78, 'The standard, and Firebird', 19, A).t(470, 78, 'PostgreSQL', 19, A).a(line('M315 62V316', 1.6, '#b8a888'));
        s.a(tbl(122, 92, C.fb)).t(160, 164, 'one definition, in the catalogue', 16, { ...A, c: MUT }).arr(140, 172, 92, 204, '#4a3a34', 3).arr(180, 172, 228, 204, '#4a3a34', 3);
        s.box(26, 210, 128, 62, C.fb, 'Session 1', 'its own rows', { size: 19, ss: 15 }).box(170, 210, 128, 62, C.fb, 'Session 2', 'its own rows', { size: 19, ss: 15 });
        s.box(336, 96, 128, 62, C.pg, 'Session 1', 'creates its table', { size: 19, ss: 15 }).box(480, 96, 128, 62, C.pg, 'Session 2', 'creates its table', { size: 19, ss: 15 });
        s.arr(400, 164, 400, 196, '#4a3a34', 3).arr(544, 164, 544, 196, '#4a3a34', 3).a(tbl(362, 202, C.pg) + tbl(506, 202, C.pg)).t(472, 276, 'two definitions, two sets of rows', 16, { ...A, c: MUT });
        s.t(160, 302, 'CREATE GLOBAL TEMPORARY TABLE', 16, { ...A, c: CODE }).t(472, 302, 'CREATE TEMPORARY TABLE', 16, { ...A, c: CODE });
      }],
      [492, s => s.cap('Namespaces and temporary tables').grid(58, [
        ['Schemas', 'F311', 'six', 'None in 5.0: one namespace per database. Merged for 6', 'yes', 'Yes, with a search_path'],
        ['Domains', 'F251', 'yes', 'CREATE DOMAIN', 'yes', 'CREATE DOMAIN'],
        ['Global temporary tables', 'SQL-92 · F531', 'yes', 'Since 2.1, as the standard has them', 'part', 'GLOBAL is accepted and ignored; each session creates its own'],
        ['Local temporary tables', 'SQL-92 · F531', 'six', 'Merged for 6: created ones, and ones declared in PSQL', 'ext', 'CREATE TEMPORARY TABLE is close to a created local one'],
        ['The information schema', 'part 11 · F021', 'no', 'RDB$ system tables instead', 'yes', 'Yes'],
      ])],
    ]);

  /* ---------- queries ---------- */
  sheet('windows', 'Window functions',
    'Two drawings. First, a column of seven ordered rows with the values 1, 2, 2, 3, 5, 5, 6 and the row with 3 marked as current; three brackets show which rows a frame of one preceding to one following covers when counted in ROWS, in RANGE and in GROUPS. Second, a comparison table of window features.',
    'Window functions compute a value for each row from the rows around it. An amendment added them to SQL:1999 in 2000, and they are part of every edition since SQL:2003. The frame decides which neighbouring rows count, and it can be measured three ways, as the drawing shows: in ROWS, in RANGE of the ordering value, or in GROUPS of rows that share a value. Firebird got window functions in 3.0 and frames and named windows in 4.0. GROUPS frames and the EXCLUDE clause are merged for Firebird 6. PostgreSQL has had all of that since version 11, and version 19 added IGNORE NULLS, which Firebird does not have. The one thing here that Firebird has and PostgreSQL lacks is NTH_VALUE … FROM LAST.',
    ['fbwin', 'fbframe', 'rn3', 'rn4', 'mWin', 'pgwin', 'pgexpr', 'pg19', 'pguns', 'z11'], [
      [340, s => {
        s.cap('One frame, measured three ways');
        const V = [1, 2, 2, 3, 5, 5, 6], y = i => 66 + i * 34;
        s.a(shadow(144, 310, 70, 4) + R(84, 62, 120, 242, '#fffdf4', 2) + `<rect x="85.5" y="${y(3) - 2}" width="117" height="34" fill="${tone('#f9a11b', .12)}"/>` + V.slice(1).map((_, i) => line(`M84 ${y(i + 1) - 2}H204`, 1.2, '#b8a888')).join(''));
        V.forEach((v, i) => s.t(144, y(i) + 22, String(v), 20, A));
        s.t(144, 326, 'ORDER BY this value', 15, { ...A, c: MUT }).t(76, y(3) + 21, 'current', 15, { a: 'end', c: MUT });
        [['ROWS', 2, 4, '3 rows: one before, one after', C.fb], ['RANGE', 1, 3, 'values 2 to 4: three rows', C.pg], ['GROUPS', 1, 5, 'the groups 2, 3 and 5: five rows', '#5f8a6a']].forEach(([n, a0, a1, d, c], i) => {
          const x = 226 + i * 130;
          s.a(line(`M${x + 14} ${y(a0) + 2}H${x}V${y(a1) + 28}H${x + 14}`, 5, c)).t(x + 22, y(a0) + (i === 2 ? 60 : 44), n, 20, { c: tone(c, -.1) });
          wrap(d, 15, 98).forEach((l, j) => s.t(x + 22, y(a0) + (i === 2 ? 80 : 64) + j * 17, l, 15, { c: MUT }));
        });
        s.t(416, 300, 'BETWEEN 1 PRECEDING AND 1 FOLLOWING', 16, { ...A, c: CODE });
      }],
      [482, s => s.cap('Window features').grid(58, [
        ['OVER, PARTITION BY, ranking functions', 'SQL:2003 · T611', 'yes', 'Since 3.0', 'yes', 'Since 8.4'],
        ['ROWS and RANGE frames, named windows', 'SQL:2003 · T612', 'yes', 'Since 4.0', 'yes', 'Yes'],
        ['GROUPS frames', 'SQL:2011 · T620', 'six', 'Merged for 6', 'yes', 'Since 11'],
        ['Frame EXCLUDE', 'SQL:2003 · T612', 'six', 'Merged for 6', 'yes', 'Since 11'],
        ['IGNORE NULLS', 'SQL:2011 · T616', 'no', 'Not in the grammar', 'yes', 'New in 19'],
        ['NTH_VALUE … FROM LAST', 'SQL:2011 · T618', 'yes', 'Yes', 'no', 'Not implemented'],
      ], { pad: 11 })],
    ]);

  sheet('cte', 'WITH, recursion and LATERAL',
    'Two drawings. First, a small tree of five employees in three levels next to a recursive query that walks it from the top. Second, a comparison table of WITH, WITH RECURSIVE, SEARCH and CYCLE, and LATERAL.',
    'Common table expressions name a subquery so that the rest of the statement can use it, and WITH RECURSIVE lets one refer to itself, which is how SQL walks trees and graphs. Both are in the standard since SQL:1999 and the query on this page runs unchanged on both databases. Firebird has had them since 2.1, with a limit of 1024 levels of recursion. PostgreSQL added them in 8.4 and extends them: a WITH query may contain INSERT, UPDATE or DELETE, and can be marked MATERIALIZED or not. The standard’s SEARCH and CYCLE clauses, which order the walk and stop it at loops, are in PostgreSQL since 14 and not in Firebird. LATERAL, which lets a subquery in FROM refer to the tables before it, is in Firebird since 4.0 and in PostgreSQL since 9.3.',
    ['fbcte', 'fbrec', 'fblat', 'rn4', 'pgwith', 'pgtable', 'pgsup', 'mwith'], [
      [352, s => {
        s.cap('Walking a tree, the same on both');
        const N = [[110, 84, 'Ana'], [58, 168, 'Ben'], [162, 168, 'Chloe'], [110, 252, 'Dan'], [214, 252, 'Eva']];
        s.a(line('M110 108L58 160M110 108L162 160M162 192L110 244M162 192L214 244', 3, '#8a7a60') + N.map(([x, y], i) => shadow(x, y + 22, 34, 3) + R(x - 36, y - 16, 72, 36, i ? '#fbf4e3' : tone('#f9a11b', .14), 6)).join(''));
        N.forEach(([x, y, n]) => s.t(x, y + 9, n, 18, A));
        ['level 0', 'level 1', 'level 2'].forEach((l, i) => s.t(20, 318, '', 1));
        s.code(270, 62, 340, ['WITH RECURSIVE r AS (', '  SELECT id, name, 0 AS lvl', '  FROM emp WHERE boss IS NULL', '  UNION ALL', '  SELECT e.id, e.name, r.lvl + 1', '  FROM emp e JOIN r', '    ON e.boss = r.id', ')', 'SELECT * FROM r'], 16.5);
        s.t(130, 310, 'three levels, found one at a time', 16, { ...A, c: MUT });
      }],
      [470, s => s.cap('Naming and repeating subqueries').grid(58, [
        ['WITH', 'SQL:1999 · T121', 'yes', 'Since 2.1', 'yes', 'Since 8.4; may also hold INSERT, UPDATE or DELETE'],
        ['WITH RECURSIVE', 'SQL:1999 · T131', 'yes', 'Since 2.1; at most 1024 levels deep', 'yes', 'Since 8.4'],
        ['SEARCH and CYCLE', 'part of T131', 'no', 'Not in the grammar', 'yes', 'Since 14'],
        ['LATERAL', 'T491', 'yes', 'Since 4.0', 'yes', 'Since 9.3'],
      ]).bird(470, 330, .5, 'down')],
    ]);

  sheet('merge', 'MERGE, upsert and RETURNING',
    'Two drawings. First, a flow chart of MERGE: each source row is matched against the target; a match leads to UPDATE or DELETE, no match leads to INSERT, and a target row that no source row matched can also be updated or deleted. Second, a comparison table.',
    'MERGE compares a source of rows with a target table and inserts, updates or deletes accordingly, in one statement. It entered the standard in SQL:2003; SQL:2008 added conditions on each branch and SQL:2011 the DELETE branch. Firebird has had MERGE since 2.1 and the later additions since 3.0. PostgreSQL added MERGE only in version 15, after years of offering its own INSERT … ON CONFLICT. Both have since added the same extension, WHEN NOT MATCHED BY SOURCE, for target rows that no source row matched: Firebird in 5.0, PostgreSQL in 17. RETURNING, which hands back the rows a statement changed, is in both and in neither edition of the standard, which has a different construct for it: SELECT … FROM FINAL TABLE around the statement. Neither database implements that.',
    ['fbmerge', 'fbuoi', 'fbret', 'rn3', 'rn5', 'pgmerge', 'pginsert', 'pgret', 'pguns', 'z11'], [
      [330, s => {
        s.cap('What MERGE decides for each row');
        s.box(20, 76, 150, 60, C.std, 'Source row', '', { size: 20 }).arr(174, 106, 206, 106).box(210, 66, 180, 80, '#8a5a40', 'Match in target?', 'the ON condition', { size: 20, ss: 16 });
        s.arr(394, 90, 436, 82).arr(394, 122, 436, 136).t(408, 72, 'yes', 16, { ...A, c: MUT }).t(408, 152, 'no', 16, { ...A, c: MUT });
        s.tag(442, 62, 168, 'UPDATE or DELETE', C.yes, { size: 17 }).tag(442, 122, 168, 'INSERT', C.yes, { size: 17 });
        s.a(dash('M20 186H610', '#b8a888', 1.6));
        s.box(20, 208, 250, 72, C.ext, 'Target row, never matched', 'no source row pointed at it', { size: 19, ss: 16 }).arr(274, 244, 318, 244).tag(324, 226, 286, 'UPDATE or DELETE · BY SOURCE', C.ext, { size: 17 });
        s.t(315, 308, 'Below the line: an extension, in Firebird 5.0 and PostgreSQL 17.', 16, { ...A, c: MUT });
      }],
      [492, s => s.cap('Changing rows').grid(58, [
        ['MERGE', 'SQL:2003 · F312', 'yes', 'Since 2.1', 'yes', 'Since 15'],
        ['Conditions and DELETE in MERGE', 'SQL:2008, SQL:2011 · F313, F314', 'yes', 'Since 3.0', 'yes', 'Since 15'],
        ['WHEN NOT MATCHED BY SOURCE', 'not in the standard', 'ext', 'Since 5.0', 'ext', 'Since 17'],
        ['Upsert in one statement', 'the standard’s answer is MERGE', 'ext', 'UPDATE OR INSERT … MATCHING', 'ext', 'INSERT … ON CONFLICT'],
        ['Rows back from a change', 'SQL:2011 · T495 FROM FINAL TABLE', 'ext', 'RETURNING; many rows since 5.0', 'ext', 'RETURNING; OLD and NEW since 18'],
      ], { pad: 9 })],
    ]);

  sheet('paging', 'Paging and set operations',
    'Two drawings. First, a comparison table of FETCH FIRST, OFFSET, WITH TIES, PERCENT and the older spellings. Second, three pairs of overlapping circles for UNION, INTERSECT and EXCEPT, with a mark for each database under each: both have UNION, only PostgreSQL has INTERSECT and EXCEPT.',
    'Before SQL:2008 there was no standard way to ask for the first ten rows, so every database invented one: FIRST and SKIP, then ROWS, in Firebird; LIMIT in PostgreSQL. The standard’s FETCH FIRST and OFFSET have worked in Firebird since 3.0 and in PostgreSQL since 8.4, and the old spellings remain. PostgreSQL also has FETCH … WITH TIES since 13; neither has the PERCENT form. The surprise on this page is in the set operations. UNION is in both, but INTERSECT and EXCEPT, part of the standard since SQL-92, are in neither Firebird 5 nor the master branch for Firebird 6, and the request for them is still open; such queries have to be rewritten with EXISTS or a join. PostgreSQL has all three, with ALL.',
    ['fbfetch', 'fbfirst', 'fbunion', 'rn3', 'parse', 'i1194', 'pgselect', 'pgunion', 'pgsup', 'pguns'], [
      [396, s => s.cap('The first rows of a result').grid(58, [
        ['FETCH FIRST n ROWS ONLY', 'SQL:2008 · F857', 'yes', 'Since 3.0', 'yes', 'Since 8.4'],
        ['OFFSET n ROWS', 'F861', 'yes', 'Since 3.0', 'yes', 'Since 8.4'],
        ['FETCH … WITH TIES', 'SQL:2011 · F867', 'no', 'Not supported', 'yes', 'Since 13'],
        ['FETCH … PERCENT', 'SQL:2011 · F866', 'no', 'Not supported', 'no', 'Not supported'],
        ['The older spellings', 'not in the standard', 'ext', 'FIRST … SKIP, and ROWS … TO', 'ext', 'LIMIT … OFFSET'],
      ])],
      [426, s => {
        s.cap('Set operations');
        const venn = (cx, cy, k, c) => {
          const lens = `M${cx} ${cy - 35.8}A42 42 0 0 1 ${cx} ${cy + 35.8}A42 42 0 0 1 ${cx} ${cy - 35.8}Z`, left = `M${cx} ${cy - 35.8}A42 42 0 1 0 ${cx} ${cy + 35.8}A42 42 0 0 1 ${cx} ${cy - 35.8}Z`, f = tone(c, .12);
          return `<circle cx="${cx - 22}" cy="${cy}" r="42" fill="${k === 0 ? f : '#fffdf4'}"/><circle cx="${cx + 22}" cy="${cy}" r="42" fill="${k === 0 ? f : '#fffdf4'}"/>` + (k === 1 ? `<path d="${lens}" fill="${f}"/>` : k === 2 ? `<path d="${left}" fill="${f}"/><path d="${lens}" fill="#fffdf4"/>` : '') +
            `<circle cx="${cx - 22}" cy="${cy}" r="42" fill="none" stroke="#3d2b27" stroke-width="1.6"/><circle cx="${cx + 22}" cy="${cy}" r="42" fill="none" stroke="#3d2b27" stroke-width="1.6"/>`;
        };
        [['UNION', 'yes', 'yes'], ['INTERSECT', 'no', 'yes'], ['EXCEPT', 'no', 'yes']].forEach(([n, f, g], i) => {
          const cx = 112 + i * 203;
          s.a(venn(cx, 144, i, '#f9a11b')).t(cx, 86, n, 21, A).v(f, cx - 62, 226, 'Firebird', 100, 17).v(g, cx - 62, 256, 'PostgreSQL', 100, 17);
        });
        s.para(20, 322, 'INTERSECT and EXCEPT are missing from the Firebird 5 manual and from the grammar in the master branch. Rewrite them with EXISTS or a join.', 590, 18);
      }],
    ]);

  sheet('aggregates', 'Grouping and aggregates',
    'Two drawings. First, four ways to join the names of a group into one string: the standard’s LISTAGG, Firebird 5’s LIST, Firebird 6’s LISTAGG and PostgreSQL’s string_agg. Second, a comparison table of FILTER, GROUPING SETS, LISTAGG, ANY_VALUE, ordered-set functions and GREATEST and LEAST.',
    'Joining the values of a group into one string is the best-known case of three spellings for one job. The standard has called it LISTAGG since SQL:2016. Firebird has had LIST() since 2.1, with no way to state the order; LISTAGG with WITHIN GROUP was merged for Firebird 6 in November 2025, and LIST stays as another name for it. PostgreSQL has string_agg() and lists LISTAGG as unsupported. Elsewhere the two take turns. The FILTER clause is in both. GROUPING SETS, ROLLUP and CUBE, standard since SQL:1999, are in PostgreSQL since 9.5 and absent from Firebird, including the master branch; a pull request for them has been open since May 2026. ANY_VALUE, the ordered-set functions such as PERCENTILE_CONT, and GREATEST and LEAST are in PostgreSQL and merged for Firebird 6. PostgreSQL’s GREATEST and LEAST ignore NULLs, where the standard returns NULL; the manual calls that a deviation.',
    ['fbfilter', 'fblist', 'fbgroup', 'fbcondf', 'mListagg', 'mAgg', 'mPct', 'mBuiltin', 'p9029', 'pgagg', 'pgcond', 'pgsup', 'pguns', 'mslistagg'], [
      [300, s => {
        s.cap('One job, three spellings');
        [['The standard', 'LISTAGG(name, \', \') WITHIN GROUP (ORDER BY name)', C.std], ['Firebird 5', 'LIST(name, \', \')', C.fb], ['Firebird 6', 'LISTAGG(name, \', \') WITHIN GROUP (ORDER BY name)', C.six], ['PostgreSQL', 'string_agg(name, \', \' ORDER BY name)', C.pg]]
          .forEach(([w, c, col], i) => s.tag(20, 64 + i * 46, 124, w, col, { size: 17, h: 32 }).t(158, 86 + i * 46, c, 18, { c: CODE, max: 450 }));
        s.t(374, 132, 'the order of the values is not defined', 15, { c: MUT }).t(20, 272, 'Firebird 6 keeps LIST as another name for LISTAGG.', 17, { c: MUT });
      }],
      [522, s => s.cap('Grouping and aggregate functions').grid(58, [
        ['FILTER (WHERE …)', 'SQL:2003 · T612', 'yes', 'Since 4.0', 'yes', 'Since 9.4'],
        ['GROUPING SETS, ROLLUP, CUBE', 'SQL:1999 · T431', 'no', 'Not in 5.0 or master; a pull request is open', 'yes', 'Since 9.5'],
        ['LISTAGG', 'SQL:2016 · T625', 'six', 'LIST() in 5.0; LISTAGG merged for 6', 'ext', 'string_agg() instead'],
        ['ANY_VALUE', 'SQL:2023 · T626', 'six', 'Merged for 6', 'yes', 'Since 16'],
        ['PERCENTILE_CONT … WITHIN GROUP', 'ordered-set functions', 'six', 'Merged for 6', 'yes', 'Since 9.4'],
        ['GREATEST, LEAST', 'SQL:2023 · T054', 'six', 'MAXVALUE, MINVALUE in 5.0; merged for 6', 'part', 'Yes, but NULLs are ignored'],
      ], { pad: 11 })],
    ]);
};
