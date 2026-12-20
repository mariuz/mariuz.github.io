// Firebird and PHP in 2026, pages 1 to 12: how to read, who is who, the road to the server, PHP's releases, and pdo_firebird.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, el, R, wash, shadow, tone } = K;
module.exports = ({ page, sheet, D, logo, M }) => {
const code = (s, x, y, lines, step = 23, size = 15, max = 272) => lines.forEach((l, i) => l && s.t(x, y + i * step, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), size, { c: CODE, max }));

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, and the official PHP logo, the letters php in a violet oval, at the top. Under them a legend of six coloured marks: indigo for pdo_firebird, teal for php-firebird, violet for PHP, orange for Firebird, plum for the layers on top, and amber for open.',
  'A PHP program reaches a Firebird database through one of two extensions. This book covers what happened to both in 2026, to the PHP releases that carry one of them, and to the libraries built on top. Every date, version and number was read on 20 December 2026 from the repositories on GitHub, from the GitHub API, from php.net and from Packagist; nothing is from memory. A PHP release date is the one php.net gives. “Released” means published; “merged” means in the source of a branch; “open” means an issue or pull request still open that day, which is not a promise. Descriptions of fixes come from the projects’ own NEWS files, release notes and source code. This book did not run or test anything: no extension was built, no query was sent. Where two sources disagree, the book says so, and the last page lists what could not be confirmed. The book is an independent page, not a publication of the Firebird Project, of the PHP Group or of any maintainer named in it. It was researched and written with AI help (Claude), and the pictures are drawn by code. The publisher of this site has commits in both drivers from earlier years; where that matters, the page says so. The Firebird logo is the Firebird Foundation’s file. The PHP logo is by Colin Viebrock, under the Creative Commons Attribution-ShareAlike 4.0 licence; it is shown unchanged, and its use here does not mean that its author or the PHP project endorses this book.',
  ['src', 'pfb', 'phpnet', 'phplogo', 'ccbysa', 'fblogos', 'fbbrand', 'logosrc', 'fbphp'], () => {
    const L = [['pdo_firebird', 'the PDO driver that ships inside PHP', D.pdo], ['php-firebird', 'the ibase extension, kept at FirebirdSQL', D.ib], ['PHP', 'the language and its releases, 8.2 to 8.6', D.php], ['Firebird', 'the database, versions 2.5 to 5', D.fb], ['Layers', 'Laravel, Doctrine, ADOdb and the others', D.lay], ['Open', 'an issue or a pull request not yet decided', D.open]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 260, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22))).join('') + '</g>' +
      logo('fb', 150, 160, 170) + logo('php', 360, 200, 92) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 378, 'The Firebird logo and the PHP logo, each shown unchanged', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 20 December 2026 from GitHub, php.net and Packagist.', 20, { max: 580 }) + T(70, 898, 'PHP logo: Colin Viebrock, CC BY-SA 4.0.', 18, { c: MUT }) + T(70, 922, 'An independent page; written with AI help; nothing was run.', 18, { c: MUT });
  });

/* ---------- who is who ---------- */
sheet('who', 'Who is who',
  'Two tables. The first lists the two drivers: pdo_firebird, in php-src, latest in PHP 8.6.1 of 17 December 2026; and php-firebird, at FirebirdSQL, latest 6.1.1 of 1 December 2026. The second lists four related projects: firebird-php, the satwareAG fork of php-firebird, its pdo-fbird, and the old PECL copy of interbase.',
  'Two extensions carry nearly all PHP traffic to Firebird, and they have opposite homes. pdo_firebird lives inside PHP: it is the folder ext/pdo_firebird of php/php-src, it is built and released with PHP itself, and it speaks PDO, the interface PHP uses for every database. It has no version of its own; its version is the PHP version. php-firebird is the older one. It is the extension called interbase, with the functions whose names begin with ibase_, which was part of PHP from 1999 until PHP 7.3, was taken out of PHP 7.4, and has had its own repository at FirebirdSQL since 29 October 2019. Its releases have their own numbers, and in 2026 that number reached 6.1.1. Around the two stand a few relatives. Mārtiņš Lazdāns, who wrote almost all of this year’s php-firebird, also keeps firebird-php, an object-oriented extension that its README calls still in progress. The organisation satwareAG keeps a fork of php-firebird rewritten around functions named fbird_, with a PDO driver of its own split from it; that fork counted its versions from 7.0.0 to 13.4.0 within the year. And the copy of interbase that PHP left on its PECL site in 2019 has had no commit since. firebirdsql.org links to php-firebird’s releases and, as an alternative, to firebird-php.',
  ['src', 'pdoDir', 'phpRel', 'pfb', 'pfbRel', 'fbphp', 'fbphpDev', 'fphp', 'sat', 'satPdo', 'satPack', 'pecldb', 'ibInstall'], [
    [330, s => s.cap('The two drivers').grid(15, 60, 600, [0, 130, 290, 440], ['Driver', 'Lives in', 'Latest', 'What it is'], [
      ['pdo_firebird', 'php/php-src, ext/pdo_firebird', 'in PHP 8.6.1, 17 December 2026', 'the PDO driver, part of PHP'],
      ['php-firebird', 'FirebirdSQL/ php-firebird', '6.1.1, 1 December 2026', 'the interbase extension']], { size: 17, pad: 10, marks: [D.pdo, D.ib] })
      .t(24, 256, 'Both need Firebird’s client library, fbclient, on the machine.', 18, { c: MUT, max: 580 })
      .t(24, 282, 'pdo_firebird is in PHP since 5.1; interbase left PHP with 7.4.', 18, { c: MUT, max: 580 })
      .t(24, 308, 'Neither is a product of the other project: PHP keeps one, Firebird the other.', 18, { c: MUT, max: 580 })],
    [492, s => s.cap('Relatives').grid(15, 60, 600, [0, 206, 330], ['Project', 'State', 'What it is'], [
      ['mlazdans/firebird-php', 'in progress', 'an object-oriented extension; README: PHP 8.4, 8.5, 8.6; API not yet stable'],
      ['satwareAG/php-firebird', 'v13.4.0, 31 October', 'a fork of php-firebird rewritten around fbird_ functions; PHP 8.2 or newer'],
      ['satwareAG/pdo-fbird', 'pushed 12 November', 'a PDO driver split from that fork, as a PIE package'],
      ['php/pecl-database-interbase', 'last push 2019', 'the copy PHP left behind when interbase was unbundled'],
      ['mariuz/firebirdwebadmin', '3.4.2 of 2023', 'a web admin tool in PHP, by the publisher of this site; 47 commits in 2026']], { size: 17, pad: 13, marks: [D.ib, D.grey, D.grey, D.grey, D.lay] }), 1],
  ]);

/* ---------- the road ---------- */
sheet('roads', 'One road, two doors',
  'Two drawings. First, a diagram with a PHP program at the top and two paths down: on the left PDO and pdo_firebird, on the right the ibase functions of php-firebird. Both arrive at fbclient, Firebird’s client library, which reaches the Firebird server over the network. The official PHP logo marks the program and the official Firebird logo marks the server. Second, the same query written twice, once for each driver.',
  'In some languages a Firebird driver can take one of two roads: call Firebird’s client library, or speak the network protocol itself. The two PHP extensions in this book take the same road. Both are C code that calls fbclient, and fbclient talks to the server. So the client library must be on the machine in both cases: the official Windows builds of PHP contain php_pdo_firebird.dll but no fbclient, and php-firebird’s README asks for fbclient.dll in the PATH. What differs is the door. pdo_firebird is entered through PDO: one class, prepared statements, the same calls a program would use for MySQL or PostgreSQL, and since PHP 8.4 a subclass Pdo\\Firebird for what only Firebird has. php-firebird is entered through 52 functions that mirror Firebird’s own API closely: transactions as handles, blobs opened and read in pieces, the services manager for backups and users. Inside, the two are less different than they look. pdo_firebird is written against the old ISC interface of the client and, since PHP 8.4, uses the newer object-oriented interface in one C++ file for version and date helpers; it must be built against fbclient 3.0 or newer. php-firebird is a mix too: old interface for most things, the object-oriented one looked up at run time so that older clients still load. The code below shows one query through each door. It was written for this page and not run.',
  ['pdoDir', 'pdoUtils', 'pdoM4', 'up84', 'pdoClass', 'pdoDsn', 'winZips', 'pfbReadme', 'pfbStub', 'pfbUtils', 'ibManual'], [
    [432, s => {
      s.cap('Who calls whom');
      s.box(150, 56, 330, 52, D.php, 'Your PHP program', 'or a framework on your behalf', { size: 21, ss: 16 }).logo('php', 494, 62, 40);
      s.arr(210, 110, 150, 130).arr(420, 110, 480, 130);
      s.box(20, 134, 280, 86, D.pdo, 'PDO + pdo_firebird', 'inside PHP; new PDO("firebird:…") or Pdo\\Firebird', { size: 21, ss: 16 });
      s.box(330, 134, 280, 86, D.ib, 'php-firebird', 'the interbase extension: ibase_connect(), ibase_query() …', { size: 21, ss: 16 });
      s.arr(160, 222, 250, 248).arr(470, 222, 380, 248);
      s.box(130, 252, 370, 64, D.fb, 'fbclient', 'Firebird’s client library; 3.0 or newer for PDO', { size: 21, ss: 16, mid: 1 });
      s.arr(315, 318, 315, 340, D.fb);
      s.box(115, 344, 400, 70, D.fb, 'Firebird server', 'over the network', { size: 21, ss: 16 }).logo('fb', 440, 348, 62);
    }],
    [390, s => {
      s.cap('The same query through each door (not run)');
      s.a(shadow(160, 368, 140, 5) + R(20, 60, 290, 306, '#fffdf4', 4) + R(20, 60, 290, 28, D.pdo, 4) + shadow(465, 368, 140, 5) + R(320, 60, 290, 306, '#fffdf4', 4) + R(320, 60, 290, 28, D.ib, 4));
      s.t(32, 80, 'pdo_firebird', 16, { c: '#fff' }).t(332, 80, 'php-firebird', 16, { c: '#fff' });
      code(s, 32, 112, ['$db = new PDO(', '    "firebird:dbname=localhost:employee"', '    . ";charset=utf8",', '    "sysdba", "...");', '$st = $db->prepare(', '    "select * from country"', '    . " where currency = ?");', '$st->execute(["Euro"]);', 'print_r($st->fetchAll());', '$db = null;']);
      code(s, 332, 112, ['$db = ibase_connect(', '    "localhost:employee",', '    "sysdba", "...", "utf8");', '$q = ibase_query($db,', '    "select * from country"', '    . " where currency = ?",', '    "Euro");', 'while ($r = ibase_fetch_assoc($q))', '    print_r($r);', 'ibase_close($db);']);
    }, 1],
  ]);

/* ---------- PHP in 2026 ---------- */
sheet('php-year', 'PHP in 2026: thirteen release days',
  'A table of the thirteen days in 2026 on which PHP published stable releases, from 15 January to 17 December, with the versions of each day and, in a third column, the pdo_firebird fix that arrived with them: a security fix on 7 May, one fix on 30 July, one on 21 October, one on 19 November with PHP 8.6.0, and two on 17 December. Under it, the dates of PHP 8.6: Alpha 1 on 2 July, Beta 1 on 13 August, the second release candidate on 24 September, the final release on 19 November and 8.6.1 on 17 December.',
  'Because pdo_firebird ships inside PHP, its calendar is PHP’s calendar. PHP published stable releases on thirteen days in 2026, about one every four weeks, 43 versions in all: seven of 8.2, eight of 8.3, thirteen each of 8.4 and 8.5, and two of 8.6. PHP 8.6.0 came out on 19 November, after three alphas from 2 July, three betas from 13 August and a run of release candidates; php.net announced the second candidate on 24 September and carries no announcement for the first, though its tag exists. Seven of the thirteen days were also security releases, and that is the only reason 8.2 and 8.3 appear: both were in their security-only years. The right column shows the five days that brought something for Firebird. Nothing on that list is a feature. The UPGRADING file of PHP 8.6 has no Firebird entry, and the NEWS of 8.6.0 has one Firebird line, a bounds check. One oddity for the record: a git tag php-8.3.34 exists, dated the same day as 8.3.35, but php.net lists no such release and the NEWS file goes from 8.3.33 to 8.3.35. And a few NEWS headings carry a different date from php.net’s release date; this book uses php.net’s.',
  ['phpRel', 'phpArchive', 'phpTags', 'news86', 'up86', 'news85', 'news84', 'news83', 'news82'], [
    [560, s => s.cap('Stable releases of 2026').grid(15, 56, 600, [0, 82, 360], ['Day', 'Versions', 'For pdo_firebird'], [
      ['15 Jan', '8.3.30, 8.4.17, 8.5.2', ''],
      ['12 Feb', '8.4.18, 8.5.3', ''],
      ['12 Mar', '8.4.19, 8.5.4', ''],
      ['9 Apr', '8.4.20, 8.5.5', ''],
      ['7 May', '8.2.31, 8.3.31, 8.4.21, 8.5.6', 'security: quote()'],
      ['4 Jun', '8.4.22, 8.5.7', ''],
      ['2 Jul', '8.2.32, 8.3.32, 8.4.23, 8.5.8', ''],
      ['30 Jul', '8.2.33, 8.3.33, 8.4.24, 8.5.9', 'isolation level check'],
      ['27 Aug', '8.4.25, 8.5.10', ''],
      ['24 Sep', '8.2.34, 8.3.35, 8.4.26, 8.5.11', ''],
      ['21 Oct', '8.2.35, 8.3.36, 8.4.27, 8.5.12', 'empty BLOBs'],
      ['19 Nov', '8.6.0; 8.2.36, 8.3.37, 8.4.28, 8.5.13', 'getColumnMeta()'],
      ['17 Dec', '8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1', 'security: BLOBs; long names']], { size: 16.5, pad: 9.5, marks: [, , , , D.red, , , D.ok, , , D.ok, D.ok, D.red], cc: { 2: '#7a2a20' } })],
    [262, s => s.cap('The road to PHP 8.6').tl(20, 56, [
      ['2 Jul', 'Alpha 1; two more alphas in July', 'php.net', D.grey],
      ['13 Aug', 'Beta 1; two more betas, to 10 September', 'php.net', D.grey],
      ['24 Sep', 'Release candidate 2, the first one announced', 'php.net', D.open],
      ['19 Nov', 'PHP 8.6.0', 'php.net', D.php],
      ['17 Dec', 'PHP 8.6.1, with two Firebird fixes', 'NEWS', D.php]], { tw: 84, max: 392, c: D.php, gap: 9 }), 1],
  ]);

sheet('branches', 'Five branches, one driver',
  'Two tables. The first lists the five supported PHP branches with first release, end of active support, end of security support and latest version: 8.2 ends on 31 December 2026, 8.3 in 2027, 8.4 in 2028, 8.5 in 2029 and 8.6 in 2030. The second says what pdo_firebird is in each branch: 8.2 and 8.3 without the class Pdo\\Firebird, 8.4 with it and with the Firebird 4 types, 8.5 with the old constants deprecated, 8.6 with nothing new.',
  'Five branches of PHP were supported in 2026, and so there were five copies of pdo_firebird in use, in three generations. PHP 8.2 and 8.3 carry the old driver: plain C against the old client interface, no class of its own, and no handling of the Firebird 4 types. Both branches took security fixes only this year, so they received the two security fixes and nothing else; 8.2 reaches its end of life on 31 December 2026. PHP 8.4, of November 2024, is where the driver changed most in a decade. Its UPGRADING file lists the class Pdo\\Firebird, attributes for the transaction isolation level and for read-only transactions, the static method getApiVersion(), a liveness check for persistent connections, and five data types of Firebird 4: INT128, the two DECFLOAT sizes, and time and timestamp with time zone. The price is in the same file: the driver now needs a C++ compiler to build and fbclient 3.0 or newer. PHP 8.5, of November 2025, added an error for a cursor name longer than 31 bytes and deprecated the three constants PDO::FB_ATTR_DATE_FORMAT, TIME_FORMAT and TIMESTAMP_FORMAT in favour of the ones on Pdo\\Firebird. PHP 8.6 added nothing to the driver. A program that wants the current pdo_firebird needs PHP 8.4 or newer; one that stays on 8.3 has security fixes until the end of 2027 and the old behaviour.',
  ['phpSupported', 'phpRel', 'up84', 'up85', 'up86', 'news84', 'pdoClass', 'pdoStub'], [
    [372, s => s.cap('Supported in 2026 (php.net)').grid(15, 60, 600, [0, 82, 220, 352, 496], ['Branch', 'First release', 'Fixes until', 'Security until', 'Latest'], [
      ['8.2', '8 Dec 2022', '31 Dec 2024', '31 Dec 2026', '8.2.37'],
      ['8.3', '23 Nov 2023', '31 Dec 2025', '31 Dec 2027', '8.3.38'],
      ['8.4', '21 Nov 2024', '31 Dec 2026', '31 Dec 2028', '8.4.29'],
      ['8.5', '20 Nov 2025', '31 Dec 2027', '31 Dec 2029', '8.5.14'],
      ['8.6', '19 Nov 2026', '31 Dec 2028', '31 Dec 2030', '8.6.1']], { size: 17.5, pad: 12, marks: [D.grey, D.grey, D.php, D.php, D.php] })
      .t(24, 344, 'The latest version of every branch is of 17 December 2026.', 18, { c: MUT, max: 580 })],
    [450, s => s.cap('What pdo_firebird is in each').grid(15, 60, 600, [0, 82], ['Branch', 'The driver'], [
      ['8.2, 8.3', 'the old driver, in C only; in 2026 the two security fixes and no others'],
      ['8.4', 'class Pdo\\Firebird; isolation levels; getApiVersion(); INT128, DECFLOAT and time zones; needs C++ and fbclient 3.0'],
      ['8.5', 'as 8.4; the PDO::FB_ATTR_ constants deprecated; a cursor name over 31 bytes is an error'],
      ['8.6', 'as 8.5: no Firebird entry in UPGRADING; source headers now under the Modified BSD licence'],
      ['master', '8.7 in development: tree-wide clean-ups only, so far']], { size: 18, pad: 17, marks: [D.grey, D.pdo, D.pdo, D.pdo, D.open] }), 1],
  ]);

/* ---------- pdo_firebird ---------- */
sheet('pdo', 'pdo_firebird: the driver inside PHP',
  'Two drawings. First, a table of facts about pdo_firebird: where it lives, since when, its class, its connection string, what it needs, which client interface it uses and which Firebird its tests run against. Second, a list with green ticks of what it offers, and four rings for what it does not have: lastInsertId, events, arrays and the services manager.',
  'pdo_firebird began on 11 June 2004 with a commit by Ard Biesheuvel titled “Initial revision (incomplete)”, and has shipped since PHP 5.1. Twenty-two years and 453 commits later it is a small driver: two C files of about 1,500 and 1,000 lines, one C++ helper of 89 lines, and 66 test files. A program opens it with a PDO connection string that begins firebird: and may name the database, the character set, a role and the SQL dialect; the code also reads user and password from the string, which the manual does not mention. It supports prepared statements with question marks, and it accepts named parameters by rewriting each :name to a question mark itself, because Firebird has none. It has persistent connections, checked with a ping before reuse since PHP 8.4. What it lacks is as plain in the source. The slot for lastInsertId is empty, with the comment “last_id not supported”; a program reads a new key with INSERT … RETURNING instead. There is no call to Firebird’s event interface and none to its services interface anywhere in the folder, so no POST_EVENT listening, no backup, no user management. An array column cannot be bound and has no case in the fetch code. PHP’s own test machines run the driver against Firebird 4.0 only: a Docker image on Linux whose latest build is Firebird 4.0.2, and Firebird 4.0.4 on Windows. Firebird 3 and 5 are not in those files.',
  ['pdoDir', 'pdoFirst', 'pdoDriver', 'pdoStmt', 'pdoUtils', 'pdoM4', 'pdoDsn', 'pdoManual', 'phpCi', 'phpCiWin', 'jacob', 'ext'], [
    [432, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'php/php-src, ext/pdo_firebird'], [
      ['In PHP since', '5.1; first commit 11 June 2004'],
      ['Classes', 'PDO; Pdo\\Firebird since PHP 8.4'],
      ['Connection', 'firebird:dbname=…;charset=…;role=…;dialect=3'],
      ['Needs', 'fbclient 3.0 or newer; C++11 to build'],
      ['Client interface', 'the old ISC API; one C++ file on the new one'],
      ['Tested by PHP with', 'Firebird 4.0 only: 4.0.2 and 4.0.4'],
      ['Size', '453 commits since 2004; 66 test files'],
      ['Licence', 'as PHP: Modified BSD from PHP 8.6']], { size: 18, pad: 10 })],
    [390, s => {
      s.cap('What it has, and what it does not');
      s.list(24, 84, ['Prepared statements; :name rewritten to ?', 'Three isolation levels; read-only transactions', 'BOOLEAN as a PHP bool', 'Firebird 4 types, as strings', 'Persistent connections, pinged before reuse'], 34, 18.5, 420, D.ok);
      s.dots(24, 260, ['No lastInsertId: use INSERT … RETURNING', 'No events, no services: no backup, no users', 'No ARRAY columns'], 34, 18.5, 420, D.open);
      s.logo('fb', 486, 120, 116);
    }, 1],
  ]);

sheet('pdo-types', 'pdo_firebird: types and transactions',
  'Two drawings. First, a table of Firebird data types and the PHP value pdo_firebird returns for each: bool for BOOLEAN, int for whole numbers, and strings for scaled numbers, floats, INT128, DECFLOAT, dates, times with zone and blobs; ARRAY is not supported. Second, four plaques for the transaction constants of Pdo\\Firebird: READ_COMMITTED, REPEATABLE_READ, SERIALIZABLE and WRITABLE_TRANSACTION, with a note that the manual and the code disagree about the default.',
  'The manual pages for pdo_firebird say nothing about data types, so this table was read from the source of the master branch. Only two kinds of column come back as something other than text. BOOLEAN is a PHP bool, in both directions. SMALLINT, INTEGER and BIGINT without a scale are PHP integers, with BIGINT falling back to a string on 32-bit PHP. Everything else is a string. NUMERIC and DECIMAL with a scale are formatted as decimal strings, which keeps them exact. FLOAT and DOUBLE PRECISION are strings too, and the source carries its own question about that: “TODO: Why is this not returned as the native type?”. The Firebird 4 types are handled by asking the server to send them as text: INT128 and both DECFLOAT sizes always arrive as strings. Times and timestamps with a time zone are decoded through the client and printed with the zone’s name, as in “2024-05-04 12:59:34 Europe/Moscow”, when PHP was built against a Firebird 4 client; with an older client they are text from the server. A BLOB is fetched whole into one string; to write one, PDO::PARAM_LOB wants a stream. Transactions have three levels on Pdo\\Firebird, which map to Firebird’s read committed with record versions, snapshot, and snapshot table stability. Here two sources disagree. The manual says of READ_COMMITTED “This is the default behavior”; the code sets REPEATABLE_READ as the default for explicit transactions, and uses read committed only in autocommit mode.',
  ['pdoStmt', 'pdoDriver', 'pdoStub', 'pdoClass', 'pdoFb4Test', 'pdoInt', 'up84', 'pdoManual'], [
    [470, s => s.cap('What a column becomes in PHP (read from the source)').grid(15, 60, 600, [0, 290], ['Firebird type', 'PHP value'], [
      ['BOOLEAN', 'bool'],
      ['SMALLINT, INTEGER, BIGINT', 'int; BIGINT a string on 32-bit PHP'],
      ['NUMERIC, DECIMAL with a scale', 'string, exact'],
      ['FLOAT, DOUBLE PRECISION', 'string'],
      ['INT128, DECFLOAT(16), DECFLOAT(34)', 'string, always'],
      ['DATE, TIME, TIMESTAMP', 'string, by three format attributes'],
      ['TIME, TIMESTAMP WITH TIME ZONE', 'string with the zone name'],
      ['BLOB', 'string, fetched whole'],
      ['ARRAY', 'not supported']], { size: 17, pad: 10, marks: [D.ok, D.ok, D.pdo, D.pdo, D.pdo, D.pdo, D.pdo, D.pdo, D.open] })],
    [352, s => {
      s.cap('Transactions on Pdo\\Firebird');
      s.box(20, 60, 290, 84, D.pdo, 'READ_COMMITTED', 'read committed, record version; always used in autocommit', { size: 19, ss: 15.5 });
      s.box(320, 60, 290, 84, D.pdo, 'REPEATABLE_READ', 'Firebird’s snapshot; the default in the code', { size: 19, ss: 15.5 });
      s.box(20, 156, 290, 84, D.pdo, 'SERIALIZABLE', 'Firebird’s snapshot table stability', { size: 19, ss: 15.5 });
      s.box(320, 156, 290, 84, D.pdo, 'WRITABLE_TRANSACTION', 'true by default; false for read only', { size: 19, ss: 15.5 });
      s.t(24, 276, 'The manual calls READ_COMMITTED the default; the code, REPEATABLE_READ.', 16.5, { c: '#7a2a20', max: 580 });
      s.t(24, 302, 'No lock timeout yet: “wait” is not supported, says a comment in the source.', 17, { c: MUT, max: 580 });
      s.t(24, 328, 'Set them with setAttribute() before a transaction starts.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('pdo-year', 'pdo_firebird in 2026: seven fixes',
  'Two drawings. First, a dated list of the seven changes to pdo_firebird that shipped in 2026: a test fix on 7 May, the security fix for quote() on 7 May, the isolation level fix on 30 July, the empty BLOB fix on 21 October, the getColumnMeta fix on 19 November, and on 17 December the buffer overflow fix and the security fix for BLOB reads. Second, a bar chart of commits that touch the driver in each month of 2026, merges left out: one in January, three each in March and April, one each in May, June and September, two in October, four in November and two in December.',
  'Seven changes to pdo_firebird reached users in 2026, and every one is a repair. On 7 May came the first security fix: a string containing a NUL byte, passed to PDO::quote(), could end the quoted text early and let SQL through; it is fixed in all four branches of the day. On 30 July, PHP 8.4.24 and 8.5.9 stopped a quiet fault: an invalid isolation level in the constructor raised an error but still opened the connection. This fix has no line in any NEWS file; its releases were found from the tags. On 21 October, 8.4.27 and 8.5.12 corrected a BLOB that was empty but not NULL, which had come back as null; the report came from the author of a Laravel Firebird package, the patch from Lazizbek Ergashev. On 19 November, PDOStatement::getColumnMeta() stopped reading past the end of its array when asked for a column that does not exist. On 17 December two more arrived together. A user name, password, character set or role long enough to pass the end of a 256-byte buffer by one byte now raises an exception. And the second security fix: fetching a BLOB could hand back bytes of memory that had never been written. Of the 18 commits that touched the folder during the year, merges aside, these seven account for seven; the other eleven are tree-wide changes that pass through every extension, the largest being the new licence headers.',
  ['news86', 'news85', 'news84', 'ghsa1', 'ghsa2', 'c3f40', 'c0603', 'c48c0', 'c5577', 'cffe7', 'c4604', 'i23758', 'i25006', 'pr21789', 'pdoLog'], [
    [470, s => s.cap('What shipped, by release day').tl(20, 56, [
      ['7 May', 'Security: NUL bytes in quote() allowed SQL injection. In 8.2.31, 8.3.31, 8.4.21 and 8.5.6', 'advisory', D.red],
      ['7 May', 'Tests only: the autocommit test accepts SQLSTATE HY000', '#21789', D.grey],
      ['30 Jul', 'An invalid isolation level no longer leaves a connection open. In 8.4.24 and 8.5.9', '#22430', D.ok],
      ['21 Oct', 'An empty BLOB is no longer returned as null. In 8.4.27 and 8.5.12', '#23758', D.ok],
      ['19 Nov', 'getColumnMeta() no longer reads out of bounds. In 8.4.28, 8.5.13 and 8.6.0', '#25006', D.ok],
      ['17 Dec', 'Long user, password, charset or role: an exception, not an overflow. In 8.4.29, 8.5.14, 8.6.1', '#25292', D.ok],
      ['17 Dec', 'Security: a BLOB fetch could return uninitialised memory. In all five branches', 'advisory', D.red]], { tw: 78, max: 400, c: D.pdo, gap: 8, size: 17 })],
    [352, s => s.cap('Commits touching ext/pdo_firebird on master, merges left out').bars(24, 60, M.pdo, { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.pdo, max: 5 }), 1],
  ]);

sheet('pdo-security', 'Two security fixes, branch by branch',
  'Two drawings. First, two plaques for the security advisories of the year: SQL injection through NUL bytes in quote(), published 7 May, high severity; and uninitialised memory in BLOB fetches, published 17 December, medium severity. Second, a table of the six fixes against the five PHP branches, showing the first version of each branch that contains each fix; PHP 8.2 and 8.3 have only the two security fixes.',
  'PHP published two security advisories for pdo_firebird in 2026; the one before them dates from November 2024. The first, GHSA-w476-322c-wpvm, carries the number CVE-2025-14179 and is rated high. A NUL byte inside a string given to PDO::quote() cut the quoted value short, so text after it could be read by the server as SQL. The fix is by Saki Takamachi; the advisory credits Ilija Tovilo and Arnaud Le Blanc. The second, GHSA-jh9v-8282-q3w8, is rated medium. When the client returned fewer bytes of a BLOB than the driver had reserved, the string handed to PHP kept its full length, and the rest was whatever lay in memory. The fix, by Alexandre Daubois, cuts the string to the bytes actually read. Its number is written CVE-2026-151112 in both the NEWS file and the advisory; this book repeats it as written and did not look it up in the CVE list. The table shows where each fix of the year first appears. The security fixes went to every supported branch. The four ordinary fixes went to 8.4 and newer only, because 8.2 and 8.3 no longer take ordinary fixes: on those branches an empty BLOB still comes back as null. Anyone running pdo_firebird on a version older than the ones in the last row is missing at least the December fix.',
  ['ghsa1', 'ghsa2', 'news82', 'news83', 'news84', 'news85', 'news86', 'c3f40', 'c4604', 'phpSupported', 'ghsa2024'], [
    [330, s => {
      s.cap('The two advisories');
      s.box(20, 60, 290, 150, D.red, '7 May: quote()', 'a NUL byte in a string could let SQL through. High severity. CVE-2025-14179. Fixed by Saki Takamachi.', { size: 21, ss: 16 });
      s.box(320, 60, 290, 150, D.red, '17 December: BLOBs', 'a fetch could return memory never written. Medium severity. Fixed by Alexandre Daubois.', { size: 21, ss: 16 });
      s.t(24, 252, 'Both were fixed in every branch supported on the day.', 18, { c: MUT, max: 580 });
      s.t(24, 280, 'The advisory before these two is of November 2024.', 18, { c: MUT, max: 580 });
      s.t(24, 308, 'This book describes the fixes; it tested nothing.', 18, { c: MUT, max: 580 });
    }],
    [492, s => s.cap('First version with each fix').grid(15, 60, 600, [0, 226, 302, 378, 454, 528], ['Fix', '8.2', '8.3', '8.4', '8.5', '8.6'], [
      ['quote() and NUL bytes', '8.2.31', '8.3.31', '8.4.21', '8.5.6', '8.6.0'],
      ['Invalid isolation level', '–', '–', '8.4.24', '8.5.9', '8.6.0'],
      ['Empty BLOB as null', '–', '–', '8.4.27', '8.5.12', '8.6.0'],
      ['getColumnMeta() bounds', '–', '–', '8.4.28', '8.5.13', '8.6.0'],
      ['Long connection values', '–', '–', '8.4.29', '8.5.14', '8.6.1'],
      ['BLOB memory', '8.2.37', '8.3.38', '8.4.29', '8.5.14', '8.6.1']], { size: 17.5, pad: 12, marks: [D.red, D.ok, D.ok, D.ok, D.ok, D.red] })
      .t(24, 380, 'A dash: the fix was not applied to that branch.', 18, { c: MUT, max: 580 })
      .t(24, 408, 'Up to date on 20 December 2026: 8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1.', 18, { c: MUT, max: 580 })
      .t(24, 436, 'PHP 8.2 gets no more releases after 31 December 2026.', 18, { c: MUT, max: 580 }), 1],
  ]);

sheet('pdo-get', 'Getting pdo_firebird, and its manual',
  'Two drawings. First, a table of where pdo_firebird can be had: in the official Windows zips of PHP 8.3 to 8.6, in the Debian and Ubuntu packages named php-interbase, at deb.sury.org, in Remi’s RPM php-pdo-firebird, through a community Docker installer, and from source. Second, a list of what the PHP manual says about the driver, with three green ticks and three amber rings.',
  'Being part of PHP makes pdo_firebird easy to get, which is its strongest practical point. On Windows the official zip of every current branch contains ext/php_pdo_firebird.dll, and php.ini has the line to switch it on, commented out; fbclient is not in the zip and comes from a Firebird installation. On Debian and Ubuntu the package has a name from another age: php8.4-interbase in Debian 13 holds pdo_firebird.so and depends on libfbclient2. Debian testing has php8.6-interbase, Ubuntu 24.04 has php8.3-interbase and 26.04 has php8.5-interbase; Ondřej Surý’s repository carries every branch from 8.0 to 8.6. Remi’s repository for Red Hat style systems calls it php-pdo-firebird and has 8.4.29, 8.5.14 and 8.6.1. For Docker, the community installer script mlocati/docker-php-extension-installer lists pdo_firebird for PHP 5.5 to 8.6; the official image’s documentation does not name the driver. The manual is thinner than the packaging. In 2026 its Firebird pages took seven commits, of which two matter: on 25 June the deprecation of the old constants was documented, and on 3 August the sentence about the C++ compiler and fbclient 3.0 was added, twenty months after PHP 8.4. The class page lists the eight constants and getApiVersion(). There is nothing on data types, BLOBs, arrays or events, and the connection examples still point at /var/lib/firebird/2.5.',
  ['winZips', 'phpIni', 'debTrixie', 'debSid', 'debSearch', 'ubuntu', 'sury', 'remi84', 'remi86', 'mlocati', 'dockerDocs', 'pdoManual', 'pdoDsn', 'pdoClass', 'docLog'], [
    [470, s => s.cap('Where it comes from (read on 20 December 2026)').grid(15, 60, 600, [0, 200], ['Where', 'What is there'], [
      ['Windows, php.net zips', 'php_pdo_firebird.dll in 8.3 to 8.6; no fbclient'],
      ['Debian 13', 'php8.4-interbase 8.4.29: holds pdo_firebird.so'],
      ['Debian testing, sid', 'php8.6-interbase'],
      ['Ubuntu 24.04, 26.04', 'php8.3-interbase, php8.5-interbase'],
      ['deb.sury.org', 'php8.0-interbase to php8.6-interbase'],
      ['Remi (RPM)', 'php-pdo-firebird 8.4.29, 8.5.14, 8.6.1'],
      ['Docker, mlocati installer', 'pdo_firebird for PHP 5.5 to 8.6'],
      ['From source', './configure --with-pdo-firebird']], { size: 17.5, pad: 13, marks: [D.pdo, D.pdo, D.pdo, D.pdo, D.pdo, D.pdo, D.grey, D.grey] })],
    [352, s => {
      s.cap('What the manual says');
      s.list(24, 84, ['Needs a C++ compiler and fbclient 3.0, as of PHP 8.4', 'PDO::FB_ATTR_ constants deprecated as of PHP 8.5', 'Pdo\\Firebird: eight constants and getApiVersion()'], 36, 18.5, 560, D.ok);
      s.dots(24, 204, ['Nothing on data types, BLOBs, arrays or events', 'Examples still show Firebird 2.5 paths', 'Calls READ_COMMITTED the default; the code differs'], 36, 18.5, 560, D.open);
      s.t(24, 326, 'Seven commits to the Firebird pages of the manual in 2026.', 17, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('pdo-people', 'Who keeps pdo_firebird',
  'Two tables. The first lists who wrote the 18 commits of 2026 that touch the driver, merges left out: Gina Peter Banyard four, Ilia Alshanetsky three, Alexandre Daubois two, and nine people one each. The second lists what three files in PHP’s source say about who maintains the driver: EXTENSIONS names Lars Westermann for 2007, CODEOWNERS names Saki Takamachi, CREDITS names Ard Biesheuvel.',
  'Nobody works on pdo_firebird alone, and in 2026 nobody worked on it much. Counting commits on PHP’s master branch that touch the folder gives 39 for the year, but 21 of those are merges from the release branches. The 18 real ones have twelve authors. Ilia Alshanetsky wrote three of the driver fixes. Alexandre Daubois wrote the December security fix. Saki Takamachi wrote the May one and committed the empty BLOB patch of Lazizbek Ergashev. Gina Peter Banyard’s four commits, and those of six others, are changes across the whole tree that happen to pass through this folder. Who is the maintainer depends on which file is asked. EXTENSIONS, PHP’s own list, still names Lars Westermann with the years 2007 to 2007, and calls the driver maintained and working. CODEOWNERS, which decides who is asked to review a pull request, names Saki Takamachi, who is also named for PDO itself and five other PDO drivers, alone or with others. CREDITS names the original author. The burst of 2024, 55 commits, was Saki Takamachi’s refactoring and the Firebird 4 work of Denis Simonov; there was no such burst in 2026. A disclosure belongs here: the name with the most commits in this folder since 2004 is Popa Adrian Marius, with 42, the publisher of this site. None of them is from 2026.',
  ['pdoLog', 'ext', 'codeowners', 'credits', 'c3f40', 'c0603', 'c48c0', 'c5577', 'cffe7', 'c4604', 'prLicence', 'pdoFirst'], [
    [452, s => s.cap('Commit authors in 2026, merges left out').grid(15, 60, 600, [0, 220, 300], ['Author', 'Commits', 'What'], [
      ['Gina Peter Banyard', '4', 'tree-wide clean-ups, on master'],
      ['Ilia Alshanetsky', '3', 'three fixes: isolation level, bounds, overflow'],
      ['Alexandre Daubois', '2', 'the December security fix; one tree-wide'],
      ['Saki Takamachi', '1', 'the May security fix'],
      ['Lazizbek Ergashev', '1', 'empty BLOBs'],
      ['Shivam Mathur', '1', 'a test'],
      ['six others', '1 each', 'licence headers, build, tree-wide changes']], { size: 17, pad: 10.5, marks: [D.grey, D.pdo, D.pdo, D.pdo, D.pdo, D.pdo, D.grey] })
      .t(24, 434, '18 commits by 12 people; with merges, 39.', 17, { c: MUT, max: 580 })],
    [370, s => s.cap('Who is named as its keeper').grid(15, 60, 600, [0, 170], ['File in php-src', 'What it says'], [
      ['EXTENSIONS', 'Lars Westermann (2007 - 2007); “Maintained”, “Working”'],
      ['CODEOWNERS', '@SakiTakamachi, who is asked to review changes'],
      ['CREDITS', 'Ard Biesheuvel, the original author'],
      ['All time', 'Popa Adrian Marius 42, Christoph M. Becker 33, Peter Kokot 26, Niels Dossche 26, Saki Takamachi 24']], { size: 17, pad: 11, marks: [D.grey, D.pdo, D.grey, D.grey] })
      .t(24, 340, 'Commits per year: 55 in 2024, 30 in 2025, 39 in 2026, merges included.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('pdo-open', 'pdo_firebird: what is open',
  'Two drawings. First, a table of seven open items in php-src about the driver: a request and a pull request for a lock timeout, a double free and its fix, a build without optimisation and its fix, a pull request of 2021 for native types in getColumnMeta, and two older ones. Second, a list of six gaps read from the source.',
  'On 20 December 2026 no issue carrying the label of the driver was open in php-src; thirteen have ever carried it, and the one of this year was closed in two days. That figure flatters, because newer reports often go unlabelled. Three open issues are about pdo_firebird. The freshest, of 18 December, asks for control over lock resolution: today a transaction can neither say NO WAIT nor set a LOCK TIMEOUT, and a pull request by the same author, opened the same day, adds an attribute Pdo\\Firebird::LOCK_TIMEOUT. If it is accepted it would be the first new feature of the driver since PHP 8.4. The second, of 8 December, reports a double free of the driver’s handle when the first automatic transaction fails right after connecting; a fix by Ilia Alshanetsky has been open since the next day. The third, of 24 November, found that the C++ files of two extensions, this one among them, are compiled without optimisation unless the builder sets CXXFLAGS. Older pull requests wait too: one from February 2021 would make getColumnMeta() report the native type of a column, which today it does not, and one of 2023 is a clean-up. None of this is scheduled; PHP 8.7 has no release date in the files read. The second panel lists gaps that are not reported anywhere as issues but are plain in the code.',
  ['i26360', 'pr26359', 'i26179', 'pr26196', 'i25688', 'pr25690', 'pr6682', 'pr11049', 'pr23872', 'pdoLabel', 'pdoDriver', 'pdoStmt', 'phpCi'], [
    [470, s => s.cap('Open in php-src on 20 December 2026').grid(15, 60, 600, [0, 92, 474], ['Number', 'What', 'Opened'], [
      ['#26360', 'lock resolution: NO WAIT or LOCK TIMEOUT, a request', '18 Dec'],
      ['#26359', 'a pull request: Pdo\\Firebird::LOCK_TIMEOUT', '18 Dec'],
      ['#26179', 'double free when the autocommit transaction fails', '8 Dec'],
      ['#26196', 'a pull request that fixes it', '9 Dec'],
      ['#25688', 'the C++ file is built without optimisation', '24 Nov'],
      ['#23872', 'make ATTR_FETCH_TABLE_NAMES generic in PDO', '23 Sep'],
      ['#6682', 'native_type in getColumnMeta(), a pull request', 'Feb 2021']], { size: 17.5, pad: 13, marks: [D.open, D.open, D.red, D.red, D.open, D.grey, D.grey] })],
    [352, s => s.cap('Gaps read from the source').dots(24, 84, ['FLOAT and DOUBLE PRECISION come back as strings', 'getColumnMeta() gives a PDO type only, no native type', 'No lastInsertId, no events, no arrays, no services', 'No WAIT or LOCK TIMEOUT for transactions', 'Dates are formatted with strftime patterns', 'PHP’s tests run on Firebird 4.0 only, not 3 or 5'], 39, 18.5, 560, D.open)
      .t(24, 330, 'Labelled issues: 13 ever, none open. Labelled pull requests open: 10.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
