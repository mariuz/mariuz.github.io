// Firebird and PHP in 2026, pages 13 to 19: php-firebird (the ibase extension) and the comparison of the two drivers.
const { MUT } = require('./rust-kit.js');
module.exports = ({ sheet, D, M }) => {

/* ---------- php-firebird ---------- */
sheet('ibase', 'php-firebird: the ibase extension',
  'Two drawings. First, a table of facts about php-firebird: its repository, the name of the extension, its latest release, the one before, its licence, the PHP versions it has binaries for, the Firebird versions seen in its tests, and its history. Second, a list with green ticks of what it offers beyond queries: services, user management, a blob interface, generators, several transactions and parameter information; and two rings: events, whose test is switched off, and arrays, removed in 6.1.1.',
  'php-firebird is old code with a second life. Its first commit is dated 22 April 1999, by Stig Bakken, from the years when it was the folder ext/interbase of PHP. PHP unbundled it with version 7.4, and since 29 October 2019 it has a repository in the FirebirdSQL organisation; firebirdsql.org calls that the “Revival 2019” and names Martin Köditz as the maintainer who took it on. He published every release up to 5.0.2. Since 2025 nearly all the work is by Mārtiņš Lazdāns: 171 commits that year, 144 of the 146 of 2026, and all four releases of 2026. The extension is still called interbase and still exports functions named ibase_, 52 of them, each with a twin named fbird_. They follow Firebird’s API more closely than PDO can. A program can attach to the services manager and run a backup, a restore or a maintenance task, read server and database information, and add, change or delete users. It can hold several transactions at once, across more than one database, and commit one while keeping its context. It can create a blob and write it piece by piece, or read one the same way. It can ask a prepared statement about its parameters and fields. Two things on the old list are weaker than they look. Events have their three functions, but their test was switched off again in November “until event feature is fixed”, and two issues about it are open. Array columns were supported until this year; 6.1.1 removed them after a vote in the issue tracker. The README does not say which PHP and Firebird versions are supported; an open issue asks for exactly that.',
  ['pfb', 'pfbRel', 'pfbFirst', 'pfbLicense', 'pfbStub', 'pfbReadme', 'pfbCommits', 'pfbGraph', 'fbphpDev', 'pfb85', 'pfb105', 'pfbEvt', 'pfb45', 'pfb66', 'pfbTests'], [
    [432, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'FirebirdSQL/php-firebird'], [
      ['Extension', 'interbase: 52 ibase_ functions, 52 fbird_ twins'],
      ['Latest release', '6.1.1 of 1 December 2026'],
      ['The one before', '3.0.1 of 31 December 2022; then pre-releases'],
      ['Licence', 'the PHP License 3.01'],
      ['PHP', 'binaries for 7.4 to 8.6'],
      ['Firebird', 'no list published; tests for 2.5, 3 and 4'],
      ['History', 'in PHP 1999 to 7.3; own repository since 2019'],
      ['Size', '1,100 commits; 133 test files']], { size: 18, pad: 10 })],
    [390, s => {
      s.cap('What it offers that PDO does not');
      s.list(24, 84, ['Services: backup, restore, maintenance, server info', 'Users: add, modify, delete', 'Blobs opened, read and written in pieces', 'Several transactions at once; commit retaining', 'Parameter and field information; ibase_gen_id()'], 34, 18.5, 560, D.ok);
      s.dots(24, 260, ['Events: three functions, but the test is switched off', 'ARRAY columns: removed in 6.1.1'], 34, 18.5, 560, D.open);
      s.t(24, 348, 'The list was read from the extension’s stub file, at commit 6c2c374.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('ibase-year', 'php-firebird in 2026',
  'Two drawings. First, a dated list: on 29 March the first commits of the year, four leak fixes; on 4 May release candidate 4; on 10 November candidate 5; on 21 November candidate 6; on 1 December the final 6.1.1; on 15 December one more fix; on 19 December the first report after the release. Second, a bar chart of commits on master in each month of 2026: 17 in March, 2 in April, 39 in May, 82 in November, 6 in December, and none in the other seven months.',
  'The year of php-firebird is three bursts and long silences. Nothing was committed in January and February, though two reports came in from a user on Linux. On 28 and 29 March Mārtiņš Lazdāns opened and closed three issues of his own about objects that were never released, and fixed the two user reports with them; that is the 17 commits of March. April brought a question that shaped the rest: on the 5th he proposed a vote to remove array support, and filed four more faults he had found in the code. May holds 39 commits, most of them before release candidate 4 on the 4th: dates parsed and formatted by PHP’s own machinery, arrays gone, four leaks and two overflows closed. Its notes said: “Do not use in production.” Then five months without a commit. November is the largest month by far, 82 commits. Candidate 5 on the 10th added the legacy flags and the first files for PHP 8.6, nine days before PHP 8.6.0 itself; candidate 6 on the 21st added the binding of DateTime objects and a new function; reports from users of the candidates were answered within a day or two. On 1 December version 6.1.1 was published, the first release of the project not marked as a pre-release since 3.0.1 of 31 December 2022. There is no release candidate 3: the tags go from 2 to 4. One commit followed on 15 December, a fix for the scale of floating point values bound to NUMERIC columns; it is not in any release yet.',
  ['pfbRel', 'pfbRc4', 'pfbRc5', 'pfbRc6', 'pfb611', 'pfbCommits', 'pfbHead', 'pfb100', 'pfb101', 'pfb105', 'pfb116', 'pfb120', 'pfb70', 'pfbTags'], [
    [470, s => s.cap('The year in dates').tl(20, 56, [
      ['29 Mar', 'The first commits of the year: four leaks and a lost buffer fixed', '#101', D.grey],
      ['4 May', '6.1.1-RC.4: dates rewritten, arrays removed. “Do not use in production”', 'release', D.open],
      ['10 Nov', '6.1.1-RC.5: legacy flags, connection reuse, the first PHP 8.6 files', 'release', D.open],
      ['21 Nov', '6.1.1-RC.6: DateTime parameters, ibase_query_affected_rows()', 'release', D.open],
      ['1 Dec', '6.1.1, the first final release since December 2022', 'release', D.ok],
      ['15 Dec', 'One fix after the release: the scale of floats bound to NUMERIC', '6c2c374', D.grey],
      ['19 Dec', 'The first report after the release turns out to be ADOdb’s date formats', '#120', D.grey]], { tw: 78, max: 400, c: D.ib, gap: 9, size: 17 })],
    [352, s => s.cap('Commits on master, month by month').bars(24, 60, M.ib, { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.ib }), 1],
  ]);

sheet('ibase-new', 'What is new in 6.1.1',
  'Two drawings. First, four plaques: Firebird 4 and 5 types, dates in PHP’s own formats, DateTime objects as parameters and results, and the new function ibase_query_affected_rows(). Second, a list of seven more items with green ticks: long object names, client version functions, a lock timeout, five new settings, fixed leaks, fixed crashes and more tests.',
  'The release notes of 6.1.1 cover the whole line, including what the candidates of late 2025 already carried, so this page says which is which. The Firebird 4 and 5 data types came first: INT128, DECFLOAT, and TIME and TIMESTAMP WITH TIME ZONE were added by a pull request merged in March 2025, and reworked in 2026 with 128-bit arithmetic and a string of time zone fixes, among them an hour lost in the autumn change of clocks on PHP 7.4. Long object names are in the same line. What 2026 itself added starts with dates. The extension used to format dates with strftime patterns such as %Y-%m-%d; 6.1.1 uses PHP’s date patterns instead, with Y-m-d H:i:s as the default, fractions of a second in both directions, and two new settings for values that carry a zone. A DateTime or DateTimeImmutable object can be bound to a date or time parameter, and the flag IBASE_PHPDATE asks for such objects back. There is one new function in the year, ibase_query_affected_rows(), written after a user found that ibase_affected_rows() answered 0 after an UPDATE … RETURNING on Firebird 5. Five settings are new in 2026, bringing the total to 17. The quiet part of the list may matter most to people with long-running programs: four memory leaks closed, and crashes fixed when binding a string longer than 32,765 bytes, when binding NULL to a NOT NULL column, and in the service functions. The tests grew from 83 files to 133.',
  ['pfb611', 'pfbRc4', 'pfbRc5', 'pfbRc6', 'pfbPr64', 'pfb79', 'pfb98', 'pfb116', 'pfbQar', 'pfb52', 'pfbIni', 'pfb101', 'pfb112', 'pfb115', 'pfbTests'], [
    [372, s => {
      s.cap('Four headlines');
      s.box(20, 60, 290, 132, D.fb, 'Firebird 4 and 5 types', 'INT128, DECFLOAT and the time zone types: added in 2025, reworked in 2026', { size: 21, ss: 16 });
      s.box(320, 60, 290, 132, D.ib, 'Dates in PHP’s formats', 'Y-m-d H:i:s instead of strftime patterns; fractions of a second', { size: 21, ss: 16 });
      s.box(20, 206, 290, 132, D.ib, 'DateTime objects', 'bound as parameters; fetched with the flag IBASE_PHPDATE', { size: 21, ss: 16 });
      s.box(320, 206, 290, 132, D.ib, 'ibase_query_affected_rows()', 'the one new function of 2026; counts rows after RETURNING', { size: 18.5, ss: 16 });
    }],
    [450, s => s.cap('Also in the release').list(24, 86, ['Long object names of Firebird 4', 'Three functions that tell the client library’s version', 'A lock timeout: IBASE_LOCK_TIMEOUT and a setting', 'Five new settings in 2026; 17 in all', 'Four memory leaks closed (#101 to #104)', 'Crashes fixed: long strings, NULL into NOT NULL, services', 'Tests: from 83 files to 133'], 44, 19.5, 560, D.ok)
      .t(24, 416, 'Read from the release notes of 6.1.1 and its three candidates of 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('ibase-break', 'What 6.1.1 changes under old code',
  'Two drawings. First, a table of seven behaviours with before and now: date formats, ibase_close(), the result resource, array columns, NULL into a NOT NULL column, a string too long for its column, and an integer out of range. Second, a list of what softens the change: the setting ibase.legacy_flags, the setting ibase.warnings, and the case of ADOdb, whose Firebird driver still sends strftime patterns.',
  'Much PHP code that uses ibase_ functions is old, and 6.1.1 is the release in which the extension stopped protecting some old habits. Five changes are marked as breaking in its notes. Date and time formats are PHP date patterns now, so a setting that still holds a strftime pattern no longer means what it did; an issue of June is titled “Strange % in date fields”. ibase_close() closes the connection at once instead of lowering a counter. The separate result resource is gone: ibase_query() and ibase_execute() return the statement, and a result is that statement’s open cursor, as in Firebird’s own API. Array columns are no longer read or written. And the names of the resource types were unified. Three more changes turn silent damage into errors, which can also surprise old code: binding NULL to a NOT NULL column and binding a string longer than 32,765 bytes to a non-blob parameter both used to crash and are now refused, and an integer too large for its column is refused instead of being cut. The maintainer left a way back for some of this. The setting ibase.legacy_flags defaults to IBASE_LEGACY_ALL, which keeps old behaviours on, with separate flags for query results and for Unix time values; ibase.warnings can report where a cursor is closed implicitly. The first bug report after the release shows the cost anyway. On 19 December a user reported that ibase.timestampformat was “not correctly applied”; within a day the cause was found outside the extension, in ADOdb 5.22.12, whose Firebird driver still passes strftime patterns.',
  ['pfb611', 'pfb98', 'pfb22', 'pfb80', 'pfb93', 'pfb105', 'pfb92', 'pfb112', 'pfb113', 'pfb115', 'pfbIni', 'pfb118', 'pfb120', 'adodbFb', 'pfb114', 'ibManual'], [
    [492, s => s.cap('Before and now').grid(15, 60, 600, [0, 212, 410], ['What', 'Before', 'In 6.1.1'], [
      ['Date formats', 'strftime: %Y-%m-%d', 'PHP patterns: Y-m-d'],
      ['ibase_close()', 'lowered a reference count', 'closes at once'],
      ['Query results', 'a resource of their own', 'the statement itself'],
      ['ARRAY columns', 'read and written', 'removed'],
      ['NULL into NOT NULL', 'a crash', 'an error'],
      ['String over 32,765 bytes', 'a crash', 'an error'],
      ['Integer out of range', 'cut silently', 'an error']], { size: 17, pad: 12, marks: [D.red, D.red, D.red, D.red, D.ok, D.ok, D.ok] })
      .t(24, 428, 'Red: marked as breaking in the release notes. Green: a fault that is now refused.', 17, { c: MUT, max: 580 })
      .t(24, 456, 'Read the notes of 6.1.1 before replacing 3.0.1 or 5.0.2.', 17, { c: MUT, max: 580 })],
    [330, s => s.cap('What softens it, and what does not').list(24, 86, ['ibase.legacy_flags: IBASE_LEGACY_ALL by default', 'ibase.warnings: a notice when a cursor closes implicitly'], 38, 18.5, 560, D.ok)
      .dots(24, 170, ['Old strftime patterns are no longer understood', 'ADOdb 5.22.12 still sends strftime patterns (#120)', 'php.net lists the classic functions only'], 38, 18.5, 560, D.open)
      .t(24, 300, 'Nothing here was tested by this book.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('ibase-bin', 'Binaries, and the way to Linux',
  'Two drawings. First, a table of the Windows files of release 6.1.1 by PHP version, from 7.4 to 8.6, with the compiler each is built with and the number of downloads: 184 in all. Second, a table of six channels and what each holds: GitHub releases, Linux binaries, PECL, Packagist, the Debian and Remi packages, and the project’s automatic builds.',
  'Where pdo_firebird arrives with PHP, php-firebird has to be fetched, and in 2026 there is one place to fetch it: the releases page on GitHub. Release 6.1.1 carries 32 files, all Windows DLLs: for each of eight PHP versions from 7.4 to 8.6, one for 64 bits and one for 32, each thread-safe and not. They are built on the maintainer’s machine by scripts in the repository, not by an automatic service; the one workflow file in the repository is switched off and has never run. By 20 December the 32 files had been downloaded 184 times, the candidate of May 515 times; the old 3.0.1 stands at 8,946. For Linux there is nothing to download. The last Linux binaries are the six files of 5.0.2 from April 2025; a maintainer wrote in 2025 that Linux binaries are needed, and none is attached to any 6.1.1 release. A Linux user builds it: phpize, configure, make, as the README describes, with the Firebird development package installed. No distribution was found to package it. Debian’s php-interbase packages hold pdo_firebird, not this extension; Remi’s lookup knows no php-interbase; the community Docker installer offers interbase for PHP 5.5 to 7.3 only. PECL has a package called interbase that says it is not maintained and has no release, and the issue asking for a PECL package has been open since 2020. It is not on Packagist, so PHP’s newer installer, PIE, cannot fetch it either. The php.net manual still lists the extension, and its two pages disagree: one calls it “unmaintained and dead”, the other sends readers to FirebirdSQL/php-firebird.',
  ['pfb611', 'pfbRel', 'pfbBuild', 'pfbCi', 'pfbActions', 'pfb502', 'pfb70', 'pfbReadme', 'pfb12', 'pecl', 'packFb', 'mlocati', 'debSearch', 'remiLookup', 'ibManual', 'ibInstall'], [
    [470, s => s.cap('Release 6.1.1: the files, all for Windows').grid(15, 60, 600, [0, 90, 200, 450], ['PHP', 'Compiler', 'Files', 'Downloads'], [
      ['7.4', 'vc15', 'x64 and x86, TS and NTS', '24'],
      ['8.0', 'vs16', 'four, the same', '18'],
      ['8.1', 'vs16', 'four', '19'],
      ['8.2', 'vs16', 'four', '20'],
      ['8.3', 'vs16', 'four', '16'],
      ['8.4', 'vs17', 'four', '24'],
      ['8.5', 'vs17', 'four', '30'],
      ['8.6', 'vs18', 'four', '33']], { size: 17, pad: 9.5, marks: [D.ib, D.ib, D.ib, D.ib, D.ib, D.ib, D.ib, D.ib] })
      .t(24, 446, '32 files, 184 downloads by 20 December 2026.', 17, { c: MUT, max: 580 })],
    [352, s => s.cap('Channels').grid(15, 56, 600, [0, 190], ['Channel', 'What is there'], [
      ['GitHub releases', 'the Windows files; the only channel found'],
      ['Linux binaries', 'none for 6.1.1; build from source'],
      ['PECL', 'package interbase: no release, “not maintained”'],
      ['Packagist, PIE', 'not published'],
      ['Debian, Remi, Docker', 'no package of this extension found'],
      ['Automatic builds', 'one workflow, switched off, never run']], { size: 16.5, pad: 9, marks: [D.ok, D.open, D.grey, D.grey, D.grey, D.open] }), 1],
  ]);

sheet('ibase-open', 'php-firebird: open, and what comes next',
  'Two drawings. First, a table of eight of the twelve open issues: a PECL package, the event test, a local services connection, the names IBASE and FBIRD, a benchmark, the README, automatic builds and tests, and inconsistent arguments. Second, three plaques about the future: the closed question of moving to the object-oriented API, the separate extension firebird-php, and the fork by satwareAG.',
  'Twelve issues were open on 20 December 2026 and no pull request. All twenty issues opened during the year are closed, eleven of them opened by the maintainer himself as notes of what he was about to fix. The twelve that remain are older and mostly about the project rather than the code: publish on PECL, asked in 2020 by the publisher of this site; write a README that says what is supported and how the extension differs from pdo_firebird; set up automatic builds and tests across seven PHP versions and four Firebird versions; make a benchmark. Two are about events, one about attaching to the services manager locally, one about arguments that differ between ibase_query() and ibase_prepare(). The project has no milestones and no written roadmap, so the nearest thing to a plan is one discussion. In April Martin Köditz asked whether it was time to move to Firebird’s object-oriented API by merging the rewrite made at satwareAG, where the extension is called firebird and the functions fbird_. Mārtiņš Lazdāns answered that such code could take over as a new extension, but that the existing code should be kept as legacy, perhaps in a repository of its own, because old programs gain little from a new and mostly incompatible version. Another participant noted that AI was involved in that rewrite and that everything should be double-checked. The issue was closed on 7 November with no decision written down. The renaming of IBASE to FBIRD is postponed in a similar tone: “We can do renaming later, OK?”. Firebird 2.5 is still looked after: the maintainer wrote in 2025 that he has servers on it, and a test container for 2.5.9 was added in November. Nothing was found about PHP 9.',
  ['pfbIssues', 'pfb12', 'pfb45', 'pfb66', 'pfb53', 'pfb82', 'pfb83', 'pfb85', 'pfb86', 'pfb90', 'pfb111', 'pfb70', 'fphp', 'sat', 'satPack', 'fbphp', 'pfbPulls', 'pfbFb25'], [
    [470, s => s.cap('Eight of the twelve open issues').grid(15, 60, 600, [0, 76, 474], ['Issue', 'What', 'Opened'], [
      ['#12', 'add a PECL package', '2020'],
      ['#45, #66', 'fix and switch on the event test again', '2022, 2025'],
      ['#53', 'a local connection to the services manager', '2023'],
      ['#82', 'move from IBASE names to FBIRD names', '2025'],
      ['#83', 'a benchmark suite', '2025'],
      ['#85', 'a README that says what is supported', '2025'],
      ['#86', 'automatic builds and tests', '2025'],
      ['#90', 'ibase_query() and ibase_prepare() take different arguments', '2025']], { size: 17, pad: 10, marks: [D.open, D.open, D.open, D.open, D.open, D.open, D.open, D.open] })],
    [352, s => {
      s.cap('Three directions, none decided');
      s.box(20, 60, 590, 82, D.open, '“Move to OOP API?”', 'issue #111, April to November 2026: closed with no decision recorded', { size: 20, ss: 16 });
      s.box(20, 154, 290, 126, D.ib, 'mlazdans/firebird-php', 'a new object-oriented extension; in progress; PHP 8.4 to 8.6', { size: 19, ss: 15.5 });
      s.box(320, 154, 290, 126, D.grey, 'satwareAG/php-firebird', 'a fork rewritten on the new API; v13.4.0 on 31 October', { size: 19, ss: 15.5 });
      s.t(24, 314, 'No milestones, no roadmap file, no discussion in 2026.', 17, { c: MUT, max: 580 });
      s.t(24, 338, 'Open pull requests: none. Merged in 2026: none; all code was pushed directly.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- compare ---------- */
sheet('compare', 'PDO or ibase: side by side',
  'Two drawings. First, a table comparing pdo_firebird and php-firebird in eleven rows: where each comes from, its interface, Linux packages, Windows files, Firebird 4 types, dates, services and users, events, arrays, frameworks and what 2026 brought. Second, two lists: reasons to choose pdo_firebird and reasons to choose php-firebird.',
  'Neither driver is the better one; they are good at different things, and the table tries to be fair to both. pdo_firebird wins on reach. It is already in the PHP a server has, or one package away; it is covered by PHP’s security process, which published two advisories for it this year; and it is what the frameworks speak. Every Laravel package for Firebird this book looked at connects through it. Its weakness is depth: no services, no events, no arrays, most values as strings, and a year without a single new feature. php-firebird wins on depth. It can back up a database, manage users, hold several transactions, feed a blob in pieces, and since 6.1.1 it returns Firebird 4 numbers and zoned times with care and takes DateTime objects. Its weakness is reach and bus factor: Windows files only, a build from source everywhere else, no distribution package, no automatic tests, and one person writing nearly all of it. The year’s work points in opposite directions too. PHP’s side spent 2026 closing memory faults in a driver nobody is extending. The FirebirdSQL side spent it rewriting dates and parameter binding, at the cost of breaking changes. For a new program on a framework, the choice is made by the framework, and it is almost always PDO. For an old program full of ibase_ calls, 6.1.1 is the way to newer PHP and Firebird versions, after a careful reading of its notes. For administration from PHP, backups or users, only php-firebird has the calls.',
  ['pdoDir', 'pfb', 'winZips', 'debTrixie', 'remi84', 'pfbRel', 'pdoStmt', 'pfb611', 'pfbStub', 'pfbEvt', 'lvHarry', 'adodbFb', 'dibi', 'ghsa1', 'ghsa2', 'pfbCommits', 'pdoLog'], [
    [530, s => s.cap('Read from the two repositories').grid(15, 56, 600, [0, 150, 372], ['', 'pdo_firebird', 'php-firebird'], [
      ['Comes with', 'PHP itself', 'a separate download'],
      ['Interface', 'PDO, as for other databases', 'ibase_ functions'],
      ['On Linux', 'Debian, Ubuntu, Remi packages', 'build from source'],
      ['On Windows', 'in the php.net zip', 'DLLs on GitHub'],
      ['Firebird 4 types', 'as strings', 'INT128, DECFLOAT, zones'],
      ['Dates', 'strings', 'strings, or DateTime objects'],
      ['Services, users', 'no', 'yes'],
      ['Events', 'no', 'functions; test switched off'],
      ['ARRAY columns', 'no', 'removed in 6.1.1'],
      ['Used by', 'Laravel packages, Adminer', 'ADOdb, dibi'],
      ['In 2026', '7 fixes, no feature', '146 commits, release 6.1.1']], { size: 16.5, pad: 9, marks: [], cc: { 1: '#3a4478', 2: '#1f5f66' } })],
    [292, s => {
      s.cap('Which, when');
      s.box(20, 58, 290, 216, D.pdo, 'pdo_firebird when', 'the program uses a framework; the server’s PHP comes from a distribution; the code should also run on another database; security fixes should arrive with PHP', { size: 20, ss: 16 });
      s.box(320, 58, 290, 216, D.ib, 'php-firebird when', 'the program already uses ibase_ calls; it needs backups, users or blobs in pieces; it wants Firebird 4 numbers and DateTime values handled for it', { size: 20, ss: 16 });
    }, 1],
  ]);
};
