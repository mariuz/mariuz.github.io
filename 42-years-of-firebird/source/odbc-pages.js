// Firebird ODBC in 2026, pages 1 to 6: how to read, what it is, its history, the year in dates, the release candidate, the new workshop.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, at the top. Under it a legend of six coloured marks: green for released, teal for merged on master, amber for an open proposal, blue for a stated plan, grey for this book’s own reading, and orange for Firebird.',
  'ODBC is the oldest common way for a program to talk to a database, and the Firebird ODBC driver is what lets such a program talk to Firebird. Its source is one repository, FirebirdSQL/firebird-odbc-driver on GitHub, and this book covers what happened there in 2026 and what is planned. Every date, version and number was read from the GitHub API and from a clone of the repository; nothing is from memory. The book was read first on 22 December 2026, and again on the 23rd, after twenty-nine pull requests were merged in one day. Two days later the second release candidate, 3.5.0-rc2, was published, so it was read a third time on the evening of 25 December. Eight hours after that a third candidate, 3.5.0-rc3, followed, and the book was read a fourth time on 26 December, with master at commit 2f38b4a0, the commit that carries the new tag. Its numbers are those of that day, with two exceptions: the counts of tests are those of 25 December, and the source files are linked as they were read then, at commit 74f5e701. The words are used strictly. “Released” means a release on the repository’s Releases page. “Merged” means in the source of master, not in a release. For the future there are three marks, and the difference matters: a “stated plan” is something a maintainer or a project document says will be done; an “open proposal” is a pull request, an issue or a comment that nobody with the right to merge has accepted; and “this book’s reading” is an inference, marked as one. Nothing here is a prediction. This book built nothing and ran nothing: no driver was installed, no connection opened, no test executed. What it says about behaviour comes from the source, from the project’s own tests and from what its people wrote. One test with real programs was run on the publisher’s computer on 25 December, with the help of the same AI model that helped to write this book; it is not part of the book, which tells of it only what the six issues that came from it say in the tracker. One thing the reader should know: the publisher of this site, Popa Marius Adrian, is mariuz on GitHub, who merged sixty-six of the seventy-nine pull requests that reached the driver in 2026, all sixty-six between 22 and 26 December, opened thirty-nine of them himself and pushed the tags of the second and third release candidates. So in its last pages the book describes its publisher’s own work, and the reader should weigh it with that in mind. The driver has no logo of its own, and ODBC has none to use; the book shows the Firebird logo, the file from firebirdsql.org unchanged. Firebird is a registered trademark of the Firebird Foundation. This is an independent page on a personal site, not a publication of the Firebird Project or of the driver’s developers; its summaries were written with the help of an AI model (Claude) and checked against the sources linked under each page.',
  ['repo', 'readme', 'releases', 'commits26', 'pulls26', 'p322', 'p331', 'p332', 'rc2', 'rc3', 'i386', 'fbodbc', 'fblogos', 'fbbrand', 'logosrc', 'fbsql'], () => {
    const L = [['Released', 'on the Releases page of the repository', D.ok], ['Merged', 'in the source of master, not in a release', D.drv], ['Open proposal', 'a pull request, issue or comment, not accepted', D.open], ['Stated plan', 'a maintainer or a project document says so', D.plan], ['This book’s reading', 'an inference, marked as one', D.read], ['Firebird', 'the database, versions 3 to 6', D.fb]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 240, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22)) + (i === 0 ? at(102, 462 + i * 68, .7, check('#fff')) : '')).join('') + '</g>' +
      logo('fb', 265, 150, 170) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 352, 'Firebird', 26, A) + T(350, 378, 'The driver has no logo of its own, and ODBC has none to use', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 26 December 2026, master at commit 2f38b4a0.', 20) + T(70, 898, 'Nothing was built or run for this book.', 18, { c: MUT }) + T(70, 922, 'An independent page; summaries made with AI help.', 18, { c: MUT });
  });

/* ---------- what it is ---------- */
sheet('what', 'What the driver is',
  'Two drawings. First, a chain of five plaques: a program such as a spreadsheet, the ODBC driver manager, the Firebird ODBC driver, the Firebird client library, and the server, shown with the official Firebird logo. Second, a small table of facts: the language, the licence, the latest release and prerelease, the driver’s registered name and files, the Firebird versions and the first commit.',
  'ODBC, Open Database Connectivity, is a C programming interface from the early 1990s that most desktop tools still speak: a spreadsheet, a reporting tool or a script asks a driver manager for a connection by name, and the manager loads the driver registered under that name. The driver translates the calls for one database. The Firebird ODBC driver is that translator for Firebird. On Windows the manager is part of the system; on Linux and macOS it is unixODBC. The driver itself is one library written in C++: FirebirdODBC.dll, libOdbcFb.so or, since December, libOdbcFb.dylib. It does not speak Firebird’s network protocol: it loads Firebird’s own client library, fbclient, at run time and calls it through the object-oriented interface that came with Firebird 3. That is why version 3 of the driver needs a client library of Firebird 3.0 or newer and why the client is not in the driver’s packages. Inside, the code still has the two floors of its first design, an ODBC layer on top of a layer called IscDbc with classes shaped like those of JDBC; the project’s old name, OdbcJdbc, comes from that. The licence is the Initial Developer’s Public License, version 1.0, the same family of licence as Firebird’s own new code. The latest release that is not a prerelease is 3.0.1 of 21 July 2025. 2026 brought three release candidates and no final release: 3.5.0-rc1 on 11 April, 3.5.0-rc2 on 25 December and 3.5.0-rc3 on 26 December. The repository’s first commit is dated 10 May 2001.',
  ['repo', 'readme', 'rn30', 'idpl', 'loadFb', 'attachCpp', 'cmake', 'releases', 'rc1', 'rc2', 'rc3', 'r301', 'p347', 'cFirst', 'msodbc', 'unixodbc', 'fbodbc'], [
    [330, s => {
      s.cap('From a program to the database');
      [['Program', 'Excel, Python, PHP…', D.app], ['Manager', 'Windows’ own, or unixODBC', D.grey], ['The driver', 'one library, in C++', D.drv], ['fbclient', 'Firebird’s client library', D.fb]].forEach(([t, d, c], i) => {
        s.box(20 + i * 152, 70, 136, 104, c, t, d, { size: 20, ss: 15 });
        if (i < 3) s.arr(158 + i * 152, 122, 166 + i * 152, 122);
      });
      s.arr(544, 178, 544, 196, D.fb).logo('fb', 500, 200, 88);
      s.t(544, 310, 'Firebird', 18, A);
      s.t(24, 236, 'The driver calls fbclient;', 19, { max: 440 });
      s.t(24, 262, 'fbclient speaks to the server.', 19, { max: 440 });
      s.t(24, 298, 'The client library is installed separately.', 17, { c: MUT, max: 440 });
    }],
    [492, s => s.cap('In short').grid(15, 62, 600, [0, 180], ['', 'FirebirdSQL/firebird-odbc-driver'], [
      ['Written in', 'C++; built with CMake since March 2026'],
      ['Licence', 'Initial Developer’s Public License 1.0'],
      ['Latest release', '3.0.1 of 21 July 2025'],
      ['Prerelease', '3.5.0-rc3 of 26 December 2026'],
      ['Registered name', 'Firebird ODBC Driver'],
      ['Files', 'FirebirdODBC.dll; libOdbcFb.so; libOdbcFb.dylib'],
      ['Platforms', 'Windows and Linux; macOS since December 2026'],
      ['Firebird', '3.0 and later, through fbclient'],
      ['First commit', '10 May 2001'],
      ['On GitHub since', '21 October 2017']], { size: 18, pad: 9 }), 1],
  ]);

sheet('history', 'Twenty-five years, briefly',
  'Two drawings. First, a dated list from May 2001 to July 2025: the first commit, version 1.2, the new coordinator, versions 2.0 and 2.0.5, the repository on GitHub, and versions 3.0.0 and 3.0.1. Second, a bar chart of commits on master by year from 2017 to 2026: 4, 3, 3, none for three years, then 6, 23, 50 and 305.',
  'The first commit is dated 10 May 2001 and its message reads “Finally the source of the Starkey ODBC/JDBC driver is released”. It was made by Ann W. Harrison; the file headers still say the original code “was created by James A. Starkey for IBPhoenix”, with copyright years from 1997 to 2001. In its first years the driver was carried by community patches and then by Vladimir Tsvigun, who has more commits than anyone, 260 between 2003 and 2006. Version 1.2 is dated August and September 2004 on firebirdsql.org; it brought the choice of client library, embedded connections and passwords stored encoded in data sources. Then the project stalled: the development page says in October 2008 that it “has been in the doldrums for a couple of years”, and announces Alexander Potapchenko as the new coordinator. Under him version 2.0, with Unicode and 64-bit builds, was released on 4 April 2011, and five maintenance releases followed, the last, 2.0.5, in May 2017. The repository was created on GitHub on 21 October 2017, converted from CVS. Three years then pass without a single commit. In November 2023 the account irodushka opened a pull request that rebuilt the driver on Firebird’s object-oriented client interface; that became version 3.0.0 on 10 September 2024, with a new file name and a new registered name so that it can live beside version 2, and 3.0.1 on 21 July 2025, with fixes and builds for ARM64. Seen from there, 2026 is the busiest year the repository has had: 326 commits carry its date, against 90 in 2004, the highest before. Not confirmed here: the dates of versions 1.0 and 1.1, and whether the code passed through Subversion on its way from CVS.',
  ['cFirst', 'graph', 'tags', 'fbodbc', 'fbdevel', 'changes21', 'rn12', 'rn30', 'changelog30', 'p209', 'p217', 'r300', 'r301', 'news2023', 'news2024', 'apiRepo', 'connCpp'], [
    [470, s => s.cap('From the first commit to version 3').tl(20, 60, [
      ['May 2001', 'The first commit: the source of the “Starkey ODBC/JDBC driver”', 'beebc51'],
      ['Aug 2004', 'Version 1.2: choice of client library, embedded connections', 'site', D.grey],
      ['Oct 2008', 'After quiet years, Alexander Potapchenko becomes coordinator', 'site', D.who],
      ['Apr 2011', 'Version 2.0: Unicode, 64-bit builds', 'site', D.ok],
      ['May 2017', 'Version 2.0.5, the last of the old line', 'site', D.ok],
      ['Oct 2017', 'The repository is created on GitHub', 'GitHub', D.grey],
      ['Sep 2024', 'Version 3.0.0: rebuilt on the object-oriented client interface', 'release', D.ok],
      ['Jul 2025', 'Version 3.0.1: fixes, and builds for ARM64', 'release', D.ok]], { tw: 100, max: 388, c: D.app, gap: 10, hmax: 78 })],
    [352, s => s.cap('Commits on master, by year').bars(24, 62, [['2017', 4, '4'], ['2018', 3, '3'], ['2019', 3, '3'], ['2020 to 2022', 0, '0'], ['2023', 6, '6'], ['2024', 23, '23'], ['2025', 50, '50'], ['2026, to 26 December', 326, '326', D.drv]], { lw: 190, bw: 300, step: 30, size: 18, bh: 17, c: D.grey })
      .t(24, 322, '877 commits in all since 10 May 2001.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the year ---------- */
sheet('year', '2026 in dates',
  'Two dated lists. The first runs from 16 January to 15 May 2026: a fix and the last numbered build on the wiki, a large modernization proposal opened and later closed, the test suite, the CMake build, the CI, the installer and release candidate 3.5.0-rc1, the memory checkers, and three fixes. The second runs from 28 August to 26 December: three bug reports, eleven pull requests in two days, nine pull requests by a new contributor, three merges on 22 December, twenty-nine on the 23rd, sixteen on the 24th, fifteen on the 25th with the release of 3.5.0-rc2, and three on the 26th with the release of 3.5.0-rc3.',
  'The year has three parts. From January to May the driver gets a new workshop. In February F.D.Castel opens a very large pull request called “V4 - Firebird ODBC Driver Modernization”; the reviewers object that it removes things users depend on, the ODBC escape sequences and the Windows setup dialog among them, and it is closed in April without merging. Its useful parts come back as three smaller pull requests that are merged one after another: a test suite on 13 March, a CMake build on 31 March that replaces fourteen older build setups, and CI on GitHub Actions on 6 April. On 11 April the MSI installer and tag-based version numbers are merged, and the same evening 3.5.0-rc1 is published as a prerelease. Memory checkers and tests for the wide-character calls follow on 20 April, three fixes in mid-May. Then the second part: from 15 May to 22 December nothing is merged. Work goes on outside master: bug reports at the end of August from a user building a bridge to Apache Arrow, eleven pull requests in answer on 6 and 7 September, a proposed order for a second release candidate. The third part is seven days long. On 20 December Jorge Andrés Brugger, jabrugger, forks the repository; on the 21st and 22nd he sends nine pull requests; on the evening of the 22nd mariuz merges three of them and writes a review of the thirteen that had waited since September. On the 23rd he merges twenty-nine: those thirteen, seven by jabrugger and nine of his own. On the 24th sixteen more, among them the first build for macOS, parameter arrays sent to the server as one batch, cancelling and query timeouts that work, and wide text as UTF-16 on every platform; the two old drafts are closed, and F.D.Castel writes that he does not intend to continue working on the project. On the 25th ten more are merged, and at 17:55 UTC 3.5.0-rc2 is published as a prerelease, eight months after the first candidate. Two and a half hours later six issues arrive from a test of the new candidate with real programs; eight more pull requests are merged before morning, five that evening and three after midnight, most of them answers to those issues, and on the 26th at 02:06 UTC 3.5.0-rc3 is published. Sixty-six pull requests were merged in five days, all by one account. There was no final 3.5.0 in 2026.',
  ['commits26', 'p274', 'wiki', 'p275', 'p276', 'p281', 'p282', 'p286', 'rc1', 'p289', 'p290', 'p297', 'p294', 'p298', 'i287', 'i299', 'i312', 'p322', 'p324', 'p325', 'p331', 'i312review', 'p329', 'p332', 'p340', 'p347', 'p351', 'p348', 'p358', 'p283bye', 'rc2', 'i386', 'p392', 'p399', 'rc3', 'lastRun', 'forkJab'], [
    [440, s => s.cap('January to May').tl(20, 60, [
      ['16 Jan', 'A fix; build 3.0.1.21, the last on the wiki', '#274', D.drv],
      ['10 Feb', 'A large “V4” modernization is proposed', '#275', D.grey],
      ['13 Mar', 'A test suite with Google Test is merged', '#276', D.drv],
      ['31 Mar', 'A CMake build replaces fourteen build setups', '#281', D.drv],
      ['6 Apr', 'CI on GitHub Actions is merged', '#282', D.drv],
      ['11 Apr', 'MSI installer; 3.5.0-rc1 is published', 'release', D.ok],
      ['20 Apr', 'Memory checkers; tests for wide calls', '#289', D.drv],
      ['15 May', 'The last merge until December', '#298', D.drv]], { tw: 84, max: 392, gap: 10 })],
    [382, s => s.cap('August to December').tl(20, 60, [
      ['28 Aug', 'A user reports three bugs in parameter arrays', '#299', D.open],
      ['7 Sep', 'Eleven pull requests; a merge order for “rc2”', '#312', D.open],
      ['21 Dec', 'jabrugger sends nine pull requests in two days', '#322', D.open],
      ['22 Dec', 'Three are merged by mariuz, the first since May', '#325', D.drv],
      ['23 Dec', 'Twenty-nine pull requests are merged in one day', '#329', D.drv],
      ['24 Dec', 'Sixteen more: macOS, batches, cancelling, UTF-16', '#347', D.drv],
      ['25 Dec', 'Fifteen more; 3.5.0-rc2 is published', 'release', D.ok],
      ['26 Dec', 'Three more; 3.5.0-rc3 is published', 'release', D.ok]], { tw: 84, max: 392, gap: 7 }), 1],
  ]);

sheet('rc1', 'The release candidates: rc1, rc2 and rc3',
  'Two drawings. First, a table of eight of the kinds of file a candidate carries, with the size of each in 3.5.0-rc3 and the downloads of each in 3.5.0-rc1: an MSI and a ZIP for each of Windows x64, x86 and ARM64, and a tar.gz for each of Linux x64 and ARM64; a line under it says that the second and third candidates also have two files for macOS. Second, a list of what the second and third candidates add and what is still missing, and a line of five releases: 3.0.1, 3.5.0-rc1, 3.5.0-rc2, 3.5.0-rc3 and a dotted place for a final 3.5.0 that does not exist.',
  '2026 has three releases, and all three are release candidates. The first, 3.5.0-rc1, was published on 11 April at 19:40 UTC by irodushka, forty-eight minutes after the pull request with the installer was merged and tagged. It was the first release of the driver made by a machine: pushing a tag that looks like a version number starts a workflow that builds and tests the targets, makes the packages and attaches them. It was also the first with version numbers of the usual three-part kind, proposed in issue #277; before, the project counted builds, 3.0.1.21 being the last. Measured against 3.0.1 it held the fixes of late 2025, the fix for the dead-connection attribute, one fix for parameter arrays, and everything about how the driver is built, tested and packaged; little that changes what the driver does. By 26 December its eight files had been downloaded 11,344 times. The second, 3.5.0-rc2, was published on 25 December at 17:55 UTC by the same workflow, from a tag that mariuz pushed. It is a different kind of release: 270 commits and sixty-three merged pull requests lie between the two candidates. Its notes are written out by hand and begin with a request: “Please test it with your programs”. They list packages for macOS, parameter arrays that go to the server as one batch, SQLCancel and query timeouts that work, wide text as UTF-16 on Linux and macOS, a LOCKTIMEOUT keyword and the reported ODBC version 3.80; then seven cases of wrong or lost data that are fixed, and seven changes that can affect a program. They say it was tested with Firebird 3.0, 4.0, 5.0 and the development version of Firebird 6, on Windows, Linux and macOS. It has ten files: eight for Windows and Linux, and two for macOS that were added later, as its notes had said. The x64 installer for Windows replaces 3.5.0-rc1 without an uninstall. The third, 3.5.0-rc3, came eight hours and eleven minutes after the second, on 26 December at 02:06 UTC; twenty-one commits and eight merged pull requests lie between the two. Its notes say why: “It fixes problems that were found by testing rc2 with pyodbc, Access and odbc-crusher.” They list six changes that can affect a program, the first of them that BINARY and VARBINARY columns are now reported as binary and no longer as text, and they ask again for testing, above all from those who use such columns or calls with a return value. The notes say that its installer replaces the earlier candidates. GitHub still shows 3.0.1 as the latest release, because a prerelease does not count. No final 3.5.0 followed in 2026, and no date for one is written anywhere this book looked.',
  ['rc1', 'rc2', 'rc3', 'releases', 'releaseYml', 'lastRun', 'lastRun3', 'p399', 'p286', 'i277', 'getVersion', 'r301', 'wiki', 'p347', 'p351', 'p348', 'p358', 'p319', 'p369', 'p383', 'p384', 'readme', 'c6083a1c'], [
    [430, s => s.cap('Eight files of a candidate, on 26 December 2026').grid(15, 62, 600, [0, 300, 430], ['File', 'Size in rc3', 'Downloads of rc1'], [
      ['…-win-x64.msi', '724 KB', '1,969'],
      ['…-win-x64.zip', '881 KB', '1,453'],
      ['…-win-x86.msi', '356 KB', '1,468'],
      ['…-win-x86.zip', '412 KB', '1,278'],
      ['…-win-arm64.msi', '376 KB', '1,304'],
      ['…-win-arm64.zip', '433 KB', '1,211'],
      ['…-linux-x64.tar.gz', '499 KB', '1,542'],
      ['…-linux-arm64.tar.gz', '456 KB', '1,119']], { size: 17, pad: 8 })
      .t(24, 404, 'Each name begins firebird-odbc-driver-3.5.0-. rc2 and rc3 also have two files for macOS.', 15, { c: MUT, max: 560 })],
    [392, s => {
      s.cap('What rc2 and rc3 add, and what is still missing');
      s.list(24, 84, ['macOS; batches for parameter arrays; cancelling and timeouts', 'Wide text as UTF-16 on Linux and macOS; ODBC 3.80', 'Many fixes for crashes and wrong data; rc3 adds eight more'], 36, 19, 560, D.ok);
      s.dots(24, 196, ['A prerelease: GitHub still shows 3.0.1 as the latest', 'No final 3.5.0 in 2026, and no date for one'], 36, 19, 560, D.open);
      [['3.0.1', '21 Jul 2025', D.ok], ['3.5.0-rc1', '11 Apr 2026', D.open], ['3.5.0-rc2', '25 Dec 2026', D.open], ['3.5.0-rc3', '26 Dec 2026', D.open], ['3.5.0', 'no date', D.grey]].forEach(([v, d, c], i) => {
        s.tag(18 + i * 121, 286, 112, v, c, { h: 38, size: 17 }).t(74 + i * 121, 346, d, 15, { ...A, c: MUT, max: 112 });
        if (i < 4) s.arr(131 + i * 121, 305, 137 + i * 121, 305);
      });
    }, 1],
  ]);

sheet('workshop', 'A new workshop: tests, build, CI',
  'Two drawings. First, three plaques in a row for the three pull requests of the spring: tests with Google Test, the CMake build, and CI on GitHub Actions, each with its date and number. Second, a table of the test suite in numbers: 51 files, 838 tests defined, 795 compiled, 176 places where a test is skipped, the Firebird versions and the five character set configurations of the CI, and the two memory checkers, both running.',
  'Before 2026 the driver had no automated tests in its repository and was built from Visual Studio solutions and makefiles kept by hand. Three pull requests changed that. The first (#276) added a test suite written with Google Test that talks to a real Firebird database through the driver manager, as a program would. The second (#281) added one CMake build for Windows and Linux and removed 62,477 lines of older build files. The third (#282) added a workflow on GitHub Actions that builds and tests on every push and pull request. On 23 December it had twelve jobs; two days later it has twenty, over Windows x64, x86 and ARM64, Linux x64 and ARM64 and macOS on Apple silicon and Intel, against Firebird 3.0.14, 4.0.7 and 5.0.4 and against a snapshot of Firebird’s master branch. The build is driven by a PowerShell script for Invoke-Build, which also downloads Firebird and creates the test databases. The numbers need care. On 25 December master held 838 test definitions in 51 files; 795 were compiled into the test program, and the word that skips a test appeared 176 times in those files. Two days earlier there were 611 definitions in 38 files and 213 skips. The tests’ own README explains the method: tests that would fail on the present driver are skipped in advance, so that “zero failures” is the baseline and each later fix can switch its tests on. In September a pull request reported a run as 390 tests, 235 passed, 155 skipped. In December the skips began to come off: one pull request removed the 88 that had been set for Firebird 6 (#349), another switched on 47 tests that had waited for changes long since merged, and counts 104 still skipped on Linux with Firebird 5 (#368). The memory checkers of April (#289) both run now. The job for AddressSanitizer had been switched off until the wide-character code was repaired, and came back on 24 December; the job named Valgrind had “ran plain ctest, so nothing was checked” until a pull request of the 23rd made it real (#331). Three things are new in kind: the full suite runs with the character sets ISO8859_1, WIN1252 and NONE as well as UTF8 (#371); one function, the one that rewrites every statement before it goes to the server, is fed random SQL text, which found buffer overflows on its first runs (#374); and a benchmark that checks its results is built with the tests (#352). What the CI does not do is said in open issues: it opens its databases by path, with the embedded engine, so nothing tests a server over TCP (#363), and no real program is part of it (#367). This book ran none of the tests.',
  ['p276', 'p281', 'p282', 'p285', 'p289', 'p331', 'p349', 'p368', 'p370', 'p371', 'p374', 'p352', 'i363', 'i367', 'buildYml', 'cmake', 'presets', 'buildPs1', 'prereq', 'testsDir', 'testsReadme', 'testsCmake', 'p308', 'i288', 'lastRun'], [
    [330, s => {
      s.cap('Three pull requests by F.D.Castel, merged by irodushka');
      [['1', 'Tests', 'Google Test, against a real database', '13 March · #276'], ['2', 'Build', 'CMake, for Windows and Linux', '31 March · #281'], ['3', 'CI', 'GitHub Actions; twenty jobs today', '6 April · #282']].forEach(([n, t, d, w], i) => {
        const x = 20 + i * 200;
        s.a(shadow(x + 95, 262, 86, 5) + R(x, 66, 190, 192, '#fbf4e3', 5) + R(x, 66, 190, 46, D.drv, 5));
        s.t(x + 95, 98, n + ' · ' + t, 24, { ...A, c: '#fff', max: 180 });
        K.wrap(d, 18, 166).forEach((l, k) => s.t(x + 95, 150 + k * 23, l, 18, { ...A, max: 178 }));
        s.t(x + 95, 232, w, 17, { ...A, c: MUT, max: 180 });
      });
      s.t(24, 302, 'Before them: no tests in the repository, and fourteen build setups.', 18, { c: MUT, max: 590 });
    }],
    [492, s => s.cap('The test suite in numbers, counted in the source').grid(15, 62, 600, [0, 290], ['On master, 25 December 2026', 'Count'], [
      ['Test files', '51'],
      ['Tests defined', '838'],
      ['Compiled into the test program', '795'],
      ['Places where a test is skipped', '176'],
      ['Skipped on Firebird 6 snapshots', 'the 88 skips are gone (#349)'],
      ['Firebird versions in CI', '3.0.14, 4.0.7, 5.0.4, 6 snapshot'],
      ['Character set configurations in CI', '5'],
      ['AddressSanitizer job', 'on again since #368'],
      ['Valgrind job', 'runs for real since #331']], { size: 17, pad: 9, marks: [0, 0, 0, D.open, D.drv, D.drv, 0, D.drv, D.drv] }), 1],
  ]);
};
