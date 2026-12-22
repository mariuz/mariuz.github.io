// Firebird ODBC in 2026, pages 7 to 15: platforms, setting it up, ODBC level and Unicode, Firebird versions and data types,
// authentication and the wire, the bugs fixed, who did the work, the numbers on GitHub.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

sheet('platforms', 'Platforms and installers',
  'Two drawings. First, a table of six targets: Windows x64, x86 and ARM64, Linux x64 and ARM64, and macOS, each with what the CI builds and tests and which files a release carries; macOS has neither. Second, two plaques: Windows, with the file FirebirdODBC.dll and an MSI installer, and Linux, with the file libOdbcFb.so, unixODBC and a tar.gz archive.',
  'The driver is built, tested and shipped for five targets: Windows on x64, x86 and ARM64, and Linux on x64 and ARM64. On Windows the driver is one file, FirebirdODBC.dll, which is also its own setup library with the data source dialog inside. Until April 2026 it came in an Inno Setup program; pull request #286 replaced that with an MSI package built with the WiX toolset in CI. The MSI is per machine, copies the DLL into the Windows system folder and writes the driver’s registry entry; the x64 package also installs the 32-bit driver, so that 32-bit programs on 64-bit Windows find it, as the old installer did. The release workflow installs the x64 and x86 packages on a runner, checks the registration and removes them again; the ARM64 package cannot be installed on that runner and is not tested this way. Each Windows target also has a ZIP archive. On Linux the driver is libOdbcFb.so, built against unixODBC, and it ships as a tar.gz with a sample odbcinst.ini section: installing it means copying the file and adding the section by hand. There is no deb or rpm package. There is no macOS build: the build script says “Only Windows and Linux are supported”, and what is left for macOS in the source are a few old conditional lines. The README’s download table is narrower than the release: it names Windows x64 and Linux x64 only. This book did not download or install any of the files; what they contain is read from the workflow that makes them.',
  ['releaseYml', 'buildYml', 'wxs', 'p286', 'c9ed9444', 'c738233c', 'cmake', 'buildPs1', 'readme', 'rc1', 'i321', 'attachCpp', 'linuxReadme'], [
    [440, s => s.cap('What is built, tested and shipped').grid(15, 62, 600, [0, 138, 384], ['Target', 'CI builds and tests with', 'Release files'], [
      ['Windows x64', 'Firebird 5.0.3 and the master snapshot', 'MSI, with the 32-bit driver too; ZIP'],
      ['Windows x86', 'Firebird 5.0.3 and the master snapshot', 'MSI; ZIP'],
      ['Windows ARM64', 'the master snapshot only', 'MSI, not install-tested; ZIP'],
      ['Linux x64', 'Firebird 5.0.3 and the master snapshot', 'tar.gz'],
      ['Linux ARM64', 'Firebird 5.0.3 and the master snapshot', 'tar.gz'],
      ['macOS', 'not built', 'none']], { size: 17, pad: 10, marks: [D.ok, D.ok, D.ok, D.ok, D.ok, D.grey] })],
    [382, s => {
      s.cap('Two families of files');
      s.box(20, 66, 286, 150, D.drv, 'Windows', 'FirebirdODBC.dll: the driver and its setup dialog in one file. WiX MSI since April 2026; Inno Setup before.', { size: 26, ss: 17 });
      s.box(324, 66, 286, 150, D.drv, 'Linux', 'libOdbcFb.so, for unixODBC. A tar.gz with a sample odbcinst.ini; no deb, no rpm.', { size: 26, ss: 17 });
      s.t(24, 262, 'The Firebird client library is not in any of the packages:', 19, { max: 590 });
      s.t(24, 288, 'the driver loads fbclient at run time, so it must be installed too.', 19, { max: 590 });
      s.t(24, 336, 'Read from the release workflow; no file was downloaded or installed.', 17, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('setup', 'Setting it up',
  'Two drawings. First, two cards of text: a connection string that names the driver Firebird ODBC Driver, a database, a user, a character set and a client library; and the five lines of the sample odbcinst.ini section for Linux. Second, a table of nine connection keywords with their meaning and default.',
  'An ODBC program finds a driver by its registered name. For version 3 that name is “Firebird ODBC Driver”; the old version 2 driver is registered as “Firebird/InterBase(r) driver”, and both can be installed side by side, so the name in the connection string decides which one answers. In a 2025 issue the maintainer told a user that naming the old driver “forces the use of 2.0.5”. On Windows the MSI registers the name; on Linux it is the name of the section in odbcinst.ini, and the sample that ships in the tar.gz uses the same words. The README, rewritten in March 2026, lists the keywords: DRIVER and DBNAME are required; UID, PWD and ROLE identify the user; CHARSET sets the connection character set and defaults to NONE, with UTF8 recommended; CLIENT gives the full path of the Firebird client library when it should not be found automatically; DIALECT, READONLY, NOWAIT, LOCKTIMEOUT and TIMEOUT shape the transaction and the connection; QUOTED, SENSITIVE and AUTOQUOTED decide how identifiers are treated; USESCHEMA is an old option about the owner of a table and has nothing to do with the schemas of Firebird 6; ENABLEWIRECOMPRESSION asks for a compressed connection. The source accepts a few more that the README does not list, among them CREATE_DB and DROP_DB. On Windows a data source can also be made in the ODBC administrator, where the driver’s own dialog has tabs for backup, restore, repair, statistics and users. The password of a saved data source is stored in an encoded form that can be reversed; an open pull request says so and does not change it.',
  ['readme', 'p278', 'setupAttr', 'connCpp', 'i243', 'releaseYml', 'wxs', 'setupCpp', 'p329', 'buildPs1'], [
    [372, s => {
      s.cap('A connection string, and the Linux registration');
      s.a(shadow(315, 180, 280, 6) + R(20, 60, 590, 116, '#fffdf4', 4) + R(20, 60, 590, 26, '#d8cdb4', 4));
      s.t(34, 79, 'connection string', 15, { c: '#4a3a34' });
      ['Driver={Firebird ODBC Driver};', 'Dbname=localhost:/data/employee.fdb;UID=SYSDBA;PWD=…;', 'CHARSET=UTF8;CLIENT=/usr/lib/libfbclient.so'].forEach((l, i) => s.t(34, 108 + i * 23, l, 17, { c: CODE, max: 565 }));
      s.a(shadow(315, 352, 280, 6) + R(20, 196, 590, 152, '#fffdf4', 4) + R(20, 196, 590, 26, '#d8cdb4', 4));
      s.t(34, 215, 'odbcinst.ini.sample, from the Linux tar.gz', 15, { c: '#4a3a34' });
      ['[Firebird ODBC Driver]', 'Description = Firebird ODBC Driver', 'Driver = /usr/local/lib/odbc/libOdbcFb.so', 'Setup = /usr/local/lib/odbc/libOdbcFb.so', 'FileUsage = 1'].forEach((l, i) => s.t(34, 244 + i * 23, l, 17, { c: CODE, max: 565 }));
    }],
    [450, s => s.cap('Connection keywords, from the README').grid(15, 62, 600, [0, 240, 474], ['Keyword', 'What it sets', 'Default'], [
      ['DRIVER', 'the registered driver name', 'required'],
      ['DBNAME or DATABASE', 'server, path or alias', 'required'],
      ['UID, PWD, ROLE', 'user, password, role', 'none'],
      ['CHARSET', 'connection character set', 'NONE'],
      ['CLIENT', 'path of the client library', 'found by name'],
      ['DIALECT', 'SQL dialect, 1 or 3', '3'],
      ['READONLY, NOWAIT', 'transaction mode', 'N, N'],
      ['QUOTED, SENSITIVE', 'identifier handling', 'Y, N'],
      ['ENABLEWIRECOMPRESSION', 'compressed wire', 'N']], { size: 17, pad: 8 }), 1],
  ]);

sheet('level', 'ODBC level and Unicode',
  'Two drawings. First, a table of what the driver reports about itself: ODBC version 03.51, interface conformance level 1, static and forward-only cursors, 37 wide functions, and ODBC 3.8 only in unmerged proposals. Second, a diagram of a wide call: the program calls a W function, the driver converts to the connection character set, runs the plain function and converts back; a note says that on Linux the conversion assumes 32-bit characters where unixODBC uses 16-bit ones, and that the fix is an open draft.',
  'Asked which ODBC version it implements, the driver answers “03.51.0000”, and the installer registers the same number. Its interface conformance is level 1; cursors are forward-only or static; statements can run asynchronously; it does not return several result sets from one call. ODBC 3.8, the version Microsoft shipped with Windows 7, is not there: the test file for it holds twelve tests and all twelve are skipped, and the code that would report “03.80” exists only in two proposals that were not merged. For Unicode the driver exports 37 functions with names ending in W. They are thin: each converts its wide strings to the character set of the connection, calls the ordinary function, and converts the answer back. On Windows that conversion uses the system’s own routines. On Linux it is the weak point of the year. unixODBC passes 16-bit characters; the driver treats them as the 32-bit wchar_t of Linux. An issue from 2025 says this “makes the driver non-working with unixODBC” for programs that use the wide functions, and gives the example that unixODBC’s own iusql tool cannot connect. In April 2026 tests for the wide calls were added, the memory checker found a heap overflow in one of them, and a draft pull request (#291) was opened that fixes the plain cases and says itself that the conversion through the connection character set and non-ASCII text “remain open”. The memory checker’s job in CI is switched off until that work is done. The issue was closed by its author on 29 October without a linked fix; on master the code is unchanged. An earlier attempt by the same author (#247) was closed unmerged in February.',
  ['infoItems', 'connCpp', 'wxs', 'testOdbc38', 'testsReadme', 'p275', 'p283', 'def', 'mainUnicode', 'i244', 'p247', 'p290', 'p291', 'c98115a1', 'buildYml', 'p289'], [
    [400, s => s.cap('What the driver says about itself').grid(15, 62, 600, [0, 250], ['Asked', 'Answer on master'], [
      ['ODBC version of the driver', '03.51.0000'],
      ['Interface conformance', 'level 1'],
      ['Cursors', 'forward-only and static'],
      ['Asynchronous execution', 'per statement'],
      ['Several result sets from one call', 'no'],
      ['Wide (W) functions exported', '37'],
      ['ODBC 3.8', 'not on master: 12 tests, all skipped']], { size: 18, pad: 10, marks: [D.drv, D.drv, D.drv, D.drv, D.grey, D.drv, D.open] })],
    [422, s => {
      s.cap('A wide call: W to plain and back');
      s.box(20, 66, 170, 84, D.app, 'Program', 'calls SQLPrepareW', { size: 21, ss: 16 });
      s.arr(194, 108, 216, 108).box(220, 66, 190, 84, D.drv, 'Driver', 'converts to the connection character set', { size: 21, ss: 15 });
      s.arr(414, 108, 436, 108).box(440, 66, 170, 84, D.drv, 'SQLPrepare', 'the plain function', { size: 21, ss: 16 });
      s.tag(20, 176, 286, 'Windows: 16-bit characters, as expected', D.ok, { h: 34, size: 16 });
      s.tag(324, 176, 286, 'Linux: read as 32-bit; unixODBC sends 16', D.red, { h: 34, size: 16 });
      s.tl(20, 236, [
        ['20 Apr', 'Tests for the wide calls are merged', '#290', D.ok],
        ['20 Apr', 'A draft fix for Linux is opened, and is still open', '#291', D.open],
        ['20 Apr', 'The memory checker’s CI job is switched off until then', '98115a17', D.grey],
        ['29 Oct', 'The Unicode issue is closed by its author, with no fix linked', '#244', D.grey]], { tw: 80, max: 400, size: 17, gap: 10 });
    }, 1],
  ]);

sheet('types', 'Firebird versions and data types',
  'Two drawings. First, a table of four newer Firebird data types and what the driver does with each: BOOLEAN is handled natively as an ODBC bit; INT128 arrives as text; DECFLOAT arrives as a double precision number; time and timestamp with time zone arrive without the zone. Second, four plaques for Firebird 3, 4, 5 and 6: 3 and 4 claimed but not in the CI, 5 tested in the CI, 6 tested as a snapshot with 19 tests skipped; the official Firebird logo stands beside them.',
  'The README’s first line is “Firebird ODBC driver for Firebird 3.0 and later”. Version 3 of the driver was rebuilt on Firebird’s object-oriented client interface, and that interface begins with Firebird 3: the driver loads the client library at run time and needs one from 3.0 or newer. Whoever still runs Firebird 2.5 stays on the old driver, 2.0.5.156. What the project tests is narrower than what it claims: the CI runs against Firebird 5.0.3 and against a snapshot of Firebird’s master branch, which is the future Firebird 6; Firebird 3 and 4 are not in the matrix, though the December pull requests say their author ran the tests on 3.0.14, 4.0.7 and 5.0.4. Of the newer data types only BOOLEAN, which came with Firebird 3, is handled as itself: it is an ODBC bit. For the types of Firebird 4 the driver asks the server to convert before sending. By default it sets the bind rule “int128 to varchar;decfloat to legacy;time zone to legacy”, so an INT128 arrives as text, a DECFLOAT as a double precision number, with the loss of precision that implies, and a time or timestamp with time zone as a plain one. A comment in the source gives the reason in the author’s words: there are “NO appropriate ODBC SQL types in ODBC spec”, so this is used for now. The keyword SETCOMPATBIND replaces the rule and ENABLECOMPATBIND=N removes it, but no code was found that would then read those types. The type list the driver gives to programs has no row for them, and the tests written for them are all skipped.',
  ['readme', 'rn30', 'attachCpp', 'loadFb', 'colsRs', 'sqlType', 'typesRs', 'testGuid', 'testHelpers', 'buildYml', 'fetchHeaders', 'p322', 'p324', 'i320', 'c021440f'], [
    [392, s => s.cap('The newer types, as the driver hands them to a program').grid(15, 62, 600, [0, 196, 330], ['Firebird type', 'Since', 'On master, by default'], [
      ['BOOLEAN', 'Firebird 3', 'itself: an ODBC bit'],
      ['INT128', 'Firebird 4', 'text: the server converts it to VARCHAR'],
      ['DECFLOAT(16), (34)', 'Firebird 4', 'a DOUBLE PRECISION number'],
      ['TIME WITH TIME ZONE', 'Firebird 4', 'TIME, without the zone'],
      ['TIMESTAMP WITH TIME ZONE', 'Firebird 4', 'TIMESTAMP, without the zone']], { size: 17, pad: 11, marks: [D.ok, D.open, D.open, D.open, D.open] })
      .t(24, 362, 'SETCOMPATBIND replaces the rule; ENABLECOMPATBIND=N removes it.', 16, { c: MUT, max: 590 })],
    [430, s => {
      s.cap('Which Firebird');
      [['3', 'claimed', 'not in the CI', D.grey], ['4', 'claimed', 'not in the CI', D.grey], ['5', '5.0.3', 'tested in the CI', D.ok], ['6', 'snapshot', '19 tests skipped', D.open]].forEach(([v, a, b, c], i) => {
        const x = 20 + i * 112;
        s.a(shadow(x + 50, 232, 44, 4) + R(x, 66, 100, 162, '#fbf4e3', 5) + R(x, 66, 100, 12, c, 3));
        s.t(x + 50, 132, v, 54, A).t(x + 50, 172, a, 18, { ...A, max: 94 }).t(x + 50, 198, b, 15, { ...A, c: MUT, max: 96 });
      });
      s.logo('fb', 482, 82, 120);
      s.list(24, 286, ['Needs a Firebird client library, 3.0 or newer, loaded at run time', 'Built against the headers of Firebird 5.0.2'], 34, 18, 560, D.drv);
      s.dots(24, 354, ['Firebird 2.5: only the old driver, 2.0.5.156'], 34, 18, 560);
      s.t(24, 402, 'Counted in the source on 22 December 2026; nothing was run.', 17, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('wire', 'Authentication and the wire',
  'Two drawings. First, a diagram: a program, then the driver, which passes on seven items: user, password, role, character set, connect timeout, bind rule and a configuration line; then the Firebird client library, which carries out authentication and wire encryption; then the server, shown with the official Firebird logo. Second, a table of five subjects: Srp and Srp256, wire encryption, wire compression, Windows trusted authentication and saved passwords, with what the driver does about each.',
  'A reader who knows the other Firebird drivers will look for the keywords that choose an authentication plugin or require wire encryption. This driver has none, and the reason is its design: it does not speak Firebird’s network protocol. It loads fbclient and hands it a short parameter block: user name, password, role, connection character set, connect timeout, the bind rule of the previous page and, when asked, one configuration line. Everything else is the client library’s business. Which authentication plugins are tried, Srp256 or Srp or the legacy one, and whether the wire is encrypted and with which cipher, is decided between that library and the server from their own configuration files, exactly as for any other program that uses fbclient. Searching the driver’s source for the words Srp, WireCrypt and ChaCha finds nothing. The one setting the driver does expose is wire compression: the keyword ENABLEWIRECOMPRESSION, also a checkbox in the Windows dialog, added after a request in issue #204 and passed to the client as the line “WireCompression=true”. There is no general keyword to pass other configuration lines. There is no keyword for Windows trusted authentication either; the user name and the password are always sent, empty when not given. The README says nothing on these subjects. So the honest summary is short: the driver is as secure on the wire as the fbclient next to it and the firebird.conf that client reads, and a recent fbclient gets Srp256 and encryption by Firebird’s defaults. This book did not test a connection of any kind. Four pull requests opened in the last days of December deal with the driver’s own safety, and a later page lists them.',
  ['attachCpp', 'loadFb', 'readme', 'i204', 'setupAttr', 'dsnDialog', 'testConnOpt', 'p329', 'p330', 'p328', 'p326', 'fbconf'], [
    [392, s => {
      s.cap('Who does what when a connection opens');
      s.box(20, 70, 130, 90, D.app, 'Program', 'an ODBC call', { size: 20, ss: 16 });
      s.arr(154, 114, 172, 114).box(176, 70, 130, 90, D.drv, 'Driver', 'passes seven items on', { size: 20, ss: 16 });
      s.arr(310, 114, 328, 114).box(332, 70, 150, 90, D.fb, 'fbclient', 'authenticates, encrypts', { size: 20, ss: 16 });
      s.arr(486, 114, 504, 114, D.fb).logo('fb', 510, 64, 100);
      s.t(560, 186, 'Firebird', 18, A);
      s.t(24, 214, 'What the driver passes to the client library:', 18, { max: 590 });
      ['user name', 'password', 'role', 'character set', 'connect timeout', 'bind rule', 'WireCompression'].forEach((t, i) => s.tag(20 + (i % 4) * 150, 232 + (i / 4 | 0) * 44, 140, t, i === 6 ? D.open : D.drv, { h: 34, size: 16 }));
      s.t(24, 352, 'Plugins and ciphers are settled by fbclient and the server.', 18, { c: MUT, max: 590 });
    }],
    [430, s => s.cap('Five subjects, and what the driver does').grid(15, 62, 600, [0, 196], ['Subject', 'In the driver on master'], [
      ['Srp, Srp256, legacy', 'no keyword and no code: the client library and its configuration decide'],
      ['Wire encryption', 'no keyword and no code: the same'],
      ['Wire compression', 'ENABLEWIRECOMPRESSION, default N; a checkbox on Windows'],
      ['Windows trusted login', 'no keyword; user and password are always sent'],
      ['Saved passwords', 'encoded in a form that can be reversed']], { size: 17, pad: 11, marks: [D.grey, D.grey, D.ok, D.grey, D.open] }), 1],
  ]);

sheet('fixes', 'Bugs fixed in 2026',
  'One dated list of nine fixes that reached master in 2026, from 16 January to 22 December, each with its pull request number: the dead-connection attribute, the parameter array stride, the heap overflow found by the memory checker, the crash in SQLCopyDesc, the server version, the garbled diagnostic record, rollback to a savepoint, the binding lists, and the percent sign in server messages. Under it a short table of where each fix can be had.',
  'Nine corrections to the driver’s behaviour reached master in 2026. In January the maintainer fixed a connection attribute that always answered “alive” (#274). In March a one-line change corrected the step between the null indicators of a parameter array, which had been counted in 32-bit units where 64-bit ones were meant (#279); six months later a segfault reported on 64-bit Linux turned out to be this same bug, and the answer was that users of 3.0.1 “should move to the rc”. In April the memory checker, on its first runs, found a heap overflow in the string conversion helper, fixed inside the pull request that introduced the checker (#289). In May came three fixes by F.D.Castel: a crash when copying an empty descriptor (#297); the server version, which on Firebird 5.0.3 had been reported with an internal number and now is the product version (#294); and the error record after a failed connection, which had an empty state and a one-letter message (#298). Then nothing for seven months. On 22 December three pull requests by jabrugger were merged: ROLLBACK TO SAVEPOINT had rolled back the whole transaction, an issue open since 2012 (#322, closing #145); the lists that hold parameter and column bindings were moved from hand-managed memory to standard containers (#324); and server messages containing a percent sign had been used as format strings, which could corrupt the message or crash the program (#325). Where to get them: the fixes up to 11 April are in 3.5.0-rc1; those of 20 April, May and December are on master only, in no release. The latest release that is not marked as a prerelease, 3.0.1 of July 2025, has none of them.',
  ['p274', 'i270', 'p279', 'i318', 'p289', 'c832d8e7', 'p297', 'p294', 'testServerVer', 'p298', 'p322', 'i145', 'p324', 'p325', 'i320', 'rc1', 'commits26'], [
    [584, s => s.cap('What was fixed, and when it reached master').tl(20, 60, [
      ['16 Jan', 'The dead-connection attribute always said the connection was alive', '#274', D.ok],
      ['13 Mar', 'Parameter arrays: null indicators stepped by 32 bits instead of 64', '#279', D.ok],
      ['20 Apr', 'A heap overflow in string conversion, found by the memory checker', '#289', D.drv],
      ['14 May', 'A crash in SQLCopyDesc when the source descriptor is empty', '#297', D.drv],
      ['14 May', 'The server version is now the Firebird product version', '#294', D.drv],
      ['15 May', 'A garbled error record after a failed connection', '#298', D.drv],
      ['22 Dec', 'ROLLBACK TO SAVEPOINT no longer rolls back everything: open since 2012', '#322', D.drv],
      ['22 Dec', 'Binding lists use standard containers instead of hand-managed memory', '#324', D.drv],
      ['22 Dec', 'A percent sign in a server message is no longer read as a format', '#325', D.drv]], { tw: 80, max: 400, size: 18, gap: 11 })],
    [238, s => s.cap('Where each fix can be had').grid(15, 62, 600, [0, 250], ['Reached master', 'Is in'], [
      ['by 11 April (green above)', '3.5.0-rc1, a prerelease'],
      ['20 April to 22 December (teal)', 'master only: no release'],
      ['any of the nine', 'not in 3.0.1, the latest full release']], { size: 18, pad: 10, marks: [D.ok, D.drv, D.grey] }), 1],
  ]);

sheet('people', 'Who did the work',
  'Two bar charts. First, commits on master in 2026 by GitHub account: fdcastel 46, irodushka 21, mariuz 6 and jabrugger 3. Second, commits over the whole history by author name: Vladimir Tsvigun 260, Alexander Potapchenko 109, irodushka 89, F.D.Castel 46, Paul Reeves 42, Ann W. Harrison 15, Paul Beach 13 and Nikolay Samofatov 12.',
  'Four accounts have commits on master in 2026. F.D.Castel (fdcastel) wrote most of the year’s code: 46 commits, eleven merged pull requests, 28 opened, with the test suite, the CMake build, the CI, the MSI installer, the release workflow and the plan for what comes next. The release notes of 3.5.0-rc1 list him as a new contributor. The account irodushka, which also commits as Yuri Nikolaev, is the maintainer in practice: it published all three releases the repository has on GitHub, keeps the wiki’s download page, wrote the port to the object-oriented API that became version 3, and merged thirteen of the sixteen pull requests of 2026, all between January and May; 21 commits, 13 of them merges. After 15 May that account merged nothing, and the repository does not say why. In December jabrugger appears with nine pull requests in two days, three of them merged; the same account had reported an issue about Microsoft Access in 2023. Those three were merged by mariuz, Popa Marius Adrian, who also added one commit to each before merging: six commits. The reader should know that mariuz is the publisher of this site and of this book. Others took part without commits on master: NickNevzorov has a pull request open, aafemt had one closed, Mark Rotteveel closed a duplicate issue, and three users reported the bugs that the September pull requests answer. Over the whole history the list is led by the people who wrote versions 1 and 2: Vladimir Tsvigun with 260 commits and Alexander Potapchenko with 109, counted by the names on the commits; GitHub’s own contributor list shows 13 accounts, because older commits are not linked to one.',
  ['commits26', 'contributors', 'graph', 'rc1', 'releases', 'wiki', 'p209', 'i210', 'p322', 'p324', 'p325', 'p319', 'p247', 'i321', 'i287', 'cFirst'], [
    [330, s => s.cap('Commits on master in 2026, by account').bars(24, 70, [['fdcastel', 46, '46: tests, build, CI, installer, fixes', D.drv], ['irodushka', 21, '21, of them 13 merges', D.who], ['mariuz', 6, '6, of them 3 merges', D.fb], ['jabrugger', 3, '3', D.other]], { lw: 110, bw: 230, step: 44, size: 19, bh: 22 })
      .t(24, 268, '76 commits; 16 pull requests merged: 13 by irodushka, 3 by mariuz.', 18, { max: 590 })
      .t(24, 296, 'mariuz is the publisher of this book.', 17, { c: MUT, max: 590 })],
    [492, s => s.cap('Commits in the whole history, by name on the commit').bars(24, 68, [['Vladimir Tsvigun', 260, '260'], ['Alexander Potapchenko', 109, '109'], ['irodushka', 89, '89', D.who], ['F.D.Castel', 46, '46', D.drv], ['Paul Reeves', 42, '42'], ['Ann W. Harrison', 15, '15'], ['Paul Beach', 13, '13'], ['Nikolay Samofatov', 12, '12'], ['Popa Marius Adrian', 10, '10', D.fb], ['Pavel Cisar', 9, '9']], { lw: 220, bw: 290, step: 34, size: 18, bh: 18, c: D.grey })
      .t(24, 428, '627 commits by 23 names since 10 May 2001; two spellings of a name are added up.', 17, { c: MUT, max: 590 })
      .t(24, 454, 'GitHub lists 13 contributor accounts.', 17, { c: MUT, max: 590 }), 1],
  ]);

sheet('numbers', 'The numbers on GitHub',
  'Two drawings. First, a table of counts read on 22 December 2026: 95 stars, 22 forks, 13 watchers, 627 commits, 254 issues of which 21 open, 77 pull requests of which 23 open, 3 releases, 26,613 downloads of release files and 141 workflow runs, with the official Firebird logo beside it. Second, a bar chart of downloads by release: 2,451 for 3.0.0, 13,095 for 3.0.1 and 11,067 for 3.5.0-rc1.',
  'All numbers on this spread were read from the GitHub API and from a clone of the repository on 22 December 2026, with master at commit f627d265. The repository was created on GitHub on 21 October 2017; its history goes back to 10 May 2001 and holds 627 commits. It has 95 stars, 22 forks and 13 watchers. There have been 254 issues, many of them imported from the project’s earlier tracker, and 21 are open; 77 pull requests, of which 43 were merged, 11 closed without merging and 23 are open. GitHub’s single figure of 44 open items is the sum of the two. In 2026, 17 issues were opened and 14 closed; 41 pull requests were opened, 16 of them merged, 2 closed and 23 still open, which means every open pull request is from this year. The repository has three releases on GitHub and eight tags. The files attached to the three releases were downloaded 26,613 times as counted that day: 2,451 for 3.0.0, 13,095 for 3.0.1 and 11,067 for the release candidate, whose eight files have been up since April. The numbered builds that were offered on the wiki between releases are not counted anywhere. GitHub Actions has run 141 workflows. By size the code is four fifths C++, and most of the rest is the HTML of the old help files. The API shows no licence because the repository has no licence file at its top; the source files and Install/IDPLicense.txt name the Initial Developer’s Public License, version 1.0. GitHub counts contributors by the addresses on commits, so 13 accounts stand beside 23 names in the history.',
  ['repo', 'apiRepo', 'issuesAll', 'pullsAll', 'releases', 'tags', 'actions', 'contributors', 'langs', 'idpl', 'wiki', 'commits26'], [
    [470, s => s.cap('Read on 22 December 2026').grid(15, 62, 420, [0, 236], ['On GitHub', 'Count'], [
      ['Stars, forks, watchers', '95, 22, 13'],
      ['Commits on master', '627'],
      ['Issues ever; open', '254; 21'],
      ['Pull requests ever; open', '77; 23'],
      ['Releases; tags', '3; 8'],
      ['Downloads of release files', '26,613'],
      ['Workflow runs', '141'],
      ['Contributor accounts', '13'],
      ['Created on GitHub', '21 October 2017']], { size: 18, pad: 10 }).logo('fb', 458, 170, 146)],
    [352, s => s.cap('Downloads of release files, by release').bars(24, 76, [['3.0.0, September 2024', 2451, '2,451', D.grey], ['3.0.1, July 2025', 13095, '13,095', D.ok], ['3.5.0-rc1, April 2026', 11067, '11,067', D.open]], { lw: 210, bw: 250, step: 46, size: 19, bh: 22 })
      .t(24, 236, 'The release candidate: 8 files, from 1,104 to 1,878 downloads each.', 18, { max: 590 })
      .t(24, 264, 'Most downloaded: the Windows x64 MSI, 1,878.', 18, { max: 590 })
      .t(24, 306, 'Builds offered on the wiki are not counted by GitHub.', 17, { c: MUT, max: 590 }), 1],
  ]);

sheet('months', 'The year, month by month',
  'Two bar charts. First, commits on master in each month of 2026: 3 in January, 3 in February, 12 in March, 40 in April, 9 in May, none from June to November, and 9 in December. Second, what happened to the 41 pull requests opened in 2026: 16 merged, 2 closed and 23 open; and the 17 issues opened, of which 6 were closed.',
  'The shape of the year is one hill and a long flat. Master received 76 commits: three in January, three in February, twelve in March, forty in April, nine in May, then none at all from June to November, and nine in December. April is the month of the installer, the release candidate and the memory checker; more than half the year’s commits are dated in it. The last merge of the spring is on 15 May at 17:05 UTC and the next one on 22 December at 20:27 UTC: a little over seven months in which nothing reached master. The project was not silent in that time, and that is what the second chart shows. In the last days of August a user reported three bugs in parameter arrays; on 6 and 7 September F.D.Castel opened eleven pull requests in answer, with an issue that proposes the order to merge them in; on 12 September another contributor opened one more. None of these twelve was merged or refused by 22 December; they wait. So the pull requests of 2026 divide into 16 merged, 2 closed and 23 open, and the open ones are more than the merged. Issues are steadier: 17 opened in the year, against 20 in 2025 and 9 in 2024. Why the merging stopped in May the repository does not say, and this book does not guess. On 29 July, asked about the status of the plan, its author answered that the maintainer “can provide more details on the current status”; no answer from the maintainer follows in that thread.',
  ['commits26', 'pulls26', 'issues26', 'i312', 'i287', 'p298', 'p322', 'i299', 'p319', 'graph'], [
    [400, s => s.cap('Commits on master in 2026').bars(24, 62, [['January', 3, '3'], ['February', 3, '3'], ['March', 12, '12'], ['April', 40, '40: installer, rc1, memory checker'], ['May', 9, '9'], ['June', 0, '0'], ['July', 0, '0'], ['August', 0, '0'], ['September', 0, '0'], ['October', 0, '0'], ['November', 0, '0'], ['December', 9, '9, all on the 20th to the 22nd']], { lw: 120, bw: 200, step: 27, size: 17, bh: 15, c: D.drv })],
    [422, s => s.cap('Pull requests and issues opened in 2026').bars(24, 72, [['Pull requests merged', 16, '16', D.ok], ['closed, not merged', 2, '2', D.grey], ['still open', 23, '23', D.open]], { lw: 200, bw: 280, step: 40, size: 19, bh: 20 })
      .bars(24, 222, [['Issues closed', 6, '6', D.ok], ['still open', 11, '11', D.open]], { lw: 200, bw: 280, max: 23, step: 40, size: 19, bh: 20 })
      .t(24, 330, 'No merge between 15 May and 22 December 2026.', 19, { max: 590 })
      .t(24, 360, 'Of the 14 issues closed in 2026, eight were opened in earlier years.', 17, { c: MUT, max: 590 }), 1],
  ]);
};
