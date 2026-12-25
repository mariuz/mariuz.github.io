// Firebird ODBC in 2026, pages 20 to 23: the tools that use the driver, the other ODBC drivers for Firebird,
// what could not be confirmed, and how to follow and take part.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

sheet('tools', 'The tools on top',
  'Two drawings. First, a table of eight tools and the kind of evidence that each works with the driver: DuckDB’s ODBC scanner tests against it in its own CI; Excel, Power BI, Access, SQL Server, PHP, .NET and pyodbc appear in reports by users in the driver’s issue tracker. Second, a list of four tools that reach Firebird another way or for which nothing was found: DBeaver uses JDBC, LibreOffice has its own Firebird driver, Tableau has a connector of its own, and Qlik has no report.',
  'ODBC exists so that a tool need not know the database, and so the tools’ manuals rarely name Firebird. Microsoft’s pages for Excel and Power Query, for Power BI, Access, SQL Server linked servers, Integration Services and .NET describe ODBC in general: pick a data source name or give a connection string. So do the PHP manual for PDO_ODBC, the R package odbc and the pyodbc wiki, which has no Firebird page. That these tools are used with the Firebird driver is known from the other side, from the driver’s issue tracker, where their users arrive with problems: Excel (#228, #242), Power BI (#216), Access (#210), SQL Server linked servers and OPENROWSET (#235, #260), PHP on IIS (#243), .NET’s System.Data.Odbc (#236), all closed. One report about Azure Data Factory, from 2020, is still open (#200). For pyodbc the evidence is in the pull requests of 2026: its fast_executemany stored one row of five until #308 was merged on 23 December. The strongest evidence is DuckDB’s ODBC scanner, an extension that reads other databases through their ODBC drivers. It has code and tests written for Firebird, and its CI runs them on Windows with “Driver={Firebird ODBC Driver}”, build 3.0.1.21 and Firebird 5.0.3; a comment there, read on 22 December, says that the driver “on Linux is broken”, with a link to the Unicode pull request; that pull request was closed on 24 December, after another had replaced the code (#358). Two of the driver’s issues of 2026 came from that work; both were closed on 23 December. The project itself now says what is missing. An issue opened on 24 December notes that the test suite “calls ODBC functions itself”, that real programs call them “in other orders and with other options, and many reported bugs came from there”, and asks for scripts with pyodbc and .NET in the CI and for a checklist that a person goes through before each release, with Excel, Access and a linked server in SQL Server (#367). None of its steps is ticked. Some tools go another way. DBeaver’s Firebird support uses the JDBC driver, Jaybird. LibreOffice Base can use ODBC, but also has an internal Firebird driver; its help advises JDBC over ODBC on Linux. Tableau has a connector of its own called “Firebird 3”. Power BI Desktop needs no gateway for ODBC; refreshing in the Power BI service from a database on your own network does. This book tried none of these tools.',
  ['duckdbDocs', 'duckdbRepo', 'duckdbFb', 'i295', 'i300', 'msPq', 'msGeneric', 'msRefresh', 'i228', 'i242', 'i216', 'i210', 'i235', 'i260', 'i243', 'i236', 'i200', 'p308', 'p298', 'p358', 'i367', 'pyodbcWiki', 'phpOdbc', 'rOdbc', 'dbeaverDrivers', 'dbeaverPlugin', 'loOdbc', 'loFirebird', 'tableauFb', 'qlikOdbc'], [
    [470, s => s.cap('Used with the driver: what the evidence is').grid(15, 62, 600, [0, 180], ['Tool', 'Evidence, and where'], [
      ['DuckDB ODBC scanner', 'its own CI tests Firebird with this driver, on Windows; issues #295, #300'],
      ['Excel, Power Query', 'reports by users: #228, #242'],
      ['Power BI', 'a report by a user: #216'],
      ['Microsoft Access', 'linked tables fixed in 2023: #210'],
      ['SQL Server', 'linked server and OPENROWSET: #235, #260'],
      ['PHP', 'a crash report with PHP 8.3 on IIS: #243'],
      ['.NET System.Data.Odbc', 'a report with 1,000 connections: #236'],
      ['Python pyodbc', 'named in #298 and #308; tests asked for in #367']], { size: 17, pad: 9, marks: [D.ok, D.who, D.who, D.who, D.who, D.who, D.who, D.who] })],
    [352, s => {
      s.cap('Another way in, or nothing found');
      s.dots(24, 88, ['DBeaver: its Firebird support is JDBC, with Jaybird', 'LibreOffice Base: ODBC, JDBC or its internal Firebird driver', 'Tableau: its own “Firebird 3” connector, which needs a driver', 'Qlik, R: general ODBC manuals; no report in the tracker'], 42, 19, 560, D.other);
      s.t(24, 268, 'The vendors’ manuals describe ODBC in general and do not name Firebird.', 17, { c: MUT, max: 590 });
      s.t(24, 294, 'None of these tools was tried for this book.', 17, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('others', 'Other ODBC drivers for Firebird',
  'Two drawings. First, a table comparing three drivers line by line: the official driver, Devart’s ODBC Driver for Firebird and Easysoft’s ODBC-Firebird Driver, by licence, latest version, platforms, whether the Firebird client library is needed, and the Firebird versions named. Second, a list of names checked and not found alive: CData, Progress DataDirect, Simba, OpenLink, ZappySys, IBProvider, Gemini and XTG.',
  'Two other ODBC drivers for Firebird are on sale in 2026. Everything this page says about them is what their vendors say on their own sites, read on 22 December; neither was installed or tried. Devart’s ODBC Driver for Firebird is the active one: its revision history lists version 4.3.0 with the date 22 December 2026, after 4.2.0 in October and 4.1.0 in April. It is commercial, with a 30-day trial and a price “from $139.95 per year”. Its main difference in design is that it can speak Firebird’s network protocol itself, so no client library is needed unless its client mode is chosen. Devart names Firebird 1.x to 5.x; its release notes mention INT128 and DECFLOAT by name, and no page read mentions time zone types, ARM builds or Firebird 6. It offers packages for Windows, macOS and Linux; its pages disagree with each other about 32-bit Linux, which the 4.3.0 notes say is discontinued. Easysoft’s ODBC-Firebird Driver is listed at version 1.9 for Windows and Linux on x86, for “Firebird 1.5 - 5.0”, with a 14-day trial; its manual says the Firebird client must be installed beside it. Its page shows no release date and its price list no price. The other names a search turns up lead nowhere today: CData’s Firebird pages return “not found”; Progress DataDirect, Simba, OpenLink and ZappySys list no Firebird driver; IBProvider is an OLE DB and ADO.NET provider, not ODBC; the site of the old Gemini driver no longer resolves, and no product page for XTG’s was found. No independent open-source ODBC driver for Firebird was found on GitHub, and no ADBC driver or Flight SQL server; what exists are forks and repackagings of the official driver. Fairness also means saying this: the official driver is the only one of the three whose source, tests and bug list anyone can read, and this whole book is made of that openness.',
  ['devart', 'devartHist', 'devartCompat', 'devartDocs', 'devartTypes', 'easysoft', 'easysoftManual', 'easysoftPrices', 'cdataSitemap', 'progress', 'simba', 'openlink', 'zappysys', 'ibprovider', 'ibpArticle', 'gemini2002', 'ghSearch', 'forkNick2', 'repack', 'ibarrow', 'releases'], [
    [492, s => s.cap('Three drivers, by what their makers publish').grid(15, 62, 600, [0, 124, 290, 452], ['', 'Official', 'Devart', 'Easysoft'], [
      ['Licence', 'open source, IDPL', 'commercial; trial', 'commercial; trial'],
      ['Latest', '3.0.1, July 2025; 3.5.0-rc2', '4.3.0, 22 Dec 2026', '1.9, no date shown'],
      ['Windows', 'x64, x86, ARM64', '32 and 64 bit', '32 and 64 bit'],
      ['Linux', 'x64, ARM64', '64 bit', 'x86, 32 and 64 bit'],
      ['macOS', 'built since December', 'yes', 'an old PowerPC build'],
      ['fbclient', 'needed', 'not needed', 'needed'],
      ['Firebird', '3.0 and later', '1.x to 5.x', '1.5 to 5.0'],
      ['Evidence', 'its repository', 'vendor’s pages', 'vendor’s pages']], { size: 16, pad: 9, cc: { 1: K.INK } })],
    [330, s => {
      s.cap('Checked, and not found alive as ODBC drivers for Firebird');
      s.dots(24, 88, ['CData: its Firebird pages return “not found”', 'Progress DataDirect, Simba, OpenLink, ZappySys: none listed', 'IBProvider: OLE DB and ADO.NET, not ODBC', 'Gemini: last announcement found, January 2002', 'XTG: no product page found'], 38, 18, 560, D.grey);
      s.t(24, 296, 'No independent open-source ODBC driver for Firebird was found on GitHub.', 16, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('unconfirmed', 'What could not be confirmed',
  'One long list of twelve things this book could not confirm, each with a small ring instead of a tick: when 3.5.0 will be final; whether the default character set will become UTF8; why merging stopped from May to December; how Firebird 6 schemas will be handled; behaviour with Srp256 and wire encryption; Windows trusted login; a real server over TCP, which the CI does not test; real test results; the contents of the release files; anything the vendors of other drivers say; whether the tools work; and the early history.',
  'Nothing was built, installed or run for this book, so every statement about what the driver does is a statement about what its source, its tests and its people say. Beyond that general limit, these particular things were looked for and not found, or found only in part. When 3.5.0 will be final: no date and no commitment by a maintainer. Whether a connection that names no character set will use UTF8: an open draft, waiting for a decision. Why nothing was merged from 15 May to 22 December: the repository does not say. Why the Unicode issue was closed on 29 October: no comment and no linked fix. How the driver will handle the schemas of Firebird 6: no issue, pull request or line of source. How it behaves against a server that requires Srp256 or wire encryption, and whether a login with an empty user name uses Windows trusted authentication: left to fbclient, stated nowhere, not tested here; and the project’s CI does not test a server over TCP either, as its own issue says. What a test run on today’s master reports: the figures given are quoted from the project, and the workflow runs on the tagged commit had not all finished. What exactly is inside each release file: read from the workflow, not from the files. Whether the two packages for macOS were attached to 3.5.0-rc2: not yet when this was read. Every statement about Devart’s and Easysoft’s drivers: their vendors’ own, read on 22 December, with Easysoft’s release date and price not shown. Whether Excel, Power BI and the other tools work: known only from users’ reports, many of them bug reports. Which driver Tableau’s Firebird connector asks for: that page refused the request. The early history: the dates of versions 1.0 and 1.1, and the year Jim Starkey began the code. Whether the account irodushka and the commit name Yuri Nikolaev are one person, and whether the commit name jorge is jabrugger: each pair signs the same work; no source says so. How much of December’s work was written with AI help: two branch names suggest it, the thirty-one pull requests by mariuz say it of themselves, the rest say nothing. Whether anyone but the person who merged them reviewed the fifty-eight pull requests of 22 to 25 December: GitHub shows no approving review. The Firebird 6 roadmap was not read again after 22 December. And the list posts on Google Groups were read through a summarising tool, so this book quotes none of them.',
  ['i287', 'p359', 'i244', 'i363', 'fbschemas', 'attachCpp', 'buildYml', 'testsReadme', 'lastRun', 'rc2', 'releaseYml', 'devart', 'easysoft', 'tableauFb', 'cFirst', 'fbodbc', 'p322', 'p324', 'commits26'], [
    [834, s => {
      s.cap('Looked for, and not found');
      s.dots(24, 90, [
        'A date for a final 3.5.0, or a maintainer’s commitment to one',
        'Whether the default character set will become UTF8',
        'Why nothing was merged from 15 May to 22 December',
        'Any plan for the schemas of Firebird 6',
        'Behaviour with Srp256 or required wire encryption',
        'Windows trusted login with an empty user name',
        'A real server over TCP: not in the CI',
        'Test results on today’s master: figures are the project’s',
        'The exact contents of the release files',
        'Devart and Easysoft: every statement is the vendor’s',
        'The tools: known from users’ reports only',
        'The dates of versions 1.0 and 1.1'], 50, 21, 550, D.open);
      s.a(shadow(315, 786, 270, 5) + R(40, 700, 550, 82, '#fbf4e3', 5) + R(40, 700, 10, 82, D.grey, 3));
      s.t(66, 734, 'Nothing was built, installed or run for this book.', 21, { max: 510 });
      s.t(66, 762, 'It reads the source, the tests and what people wrote.', 18, { c: MUT, max: 510 });
    }],
  ]);

sheet('follow', 'How to follow and take part',
  'Two drawings. First, four numbered steps: get the driver from the Releases page, report a bug in the issue tracker with a small program, read the open pull requests, and send a pull request with tests. Second, a list of five places to follow the project, with the official Firebird logo beside it.',
  'To use the driver, take it from the Releases page of the repository and install a Firebird client library, 3.0 or newer, beside it. Which file to take is a real choice at the end of 2026: 3.0.1 is the latest full release and has none of this year’s fixes; 3.5.0-rc2 of 25 December is a release candidate that has all of them, and its notes ask users to test it with their programs and list seven changes that can affect a program. On Windows its installer replaces 3.5.0-rc1. In the connection string, name the driver “Firebird ODBC Driver”. To report a bug, use the issue tracker on GitHub. The reports that were answered within days this year look alike: the driver version, the Firebird version, the operating system and the driver manager, and a small C or Python program that shows the fault. To see what is coming, read the open issues and pull requests rather than wait for an announcement: on 22 December firebirdsql.org’s news had not mentioned 3.0.1 or 3.5.0-rc1, and its page for the driver still described 3.0. The issues opened on 24 and 25 December are written as lists of steps and end with a line that says when they are done. To contribute, send a pull request against master. There is no contributing guide; what the maintainer asked for in reviews this year was small changes and tests first: “Please cover the given code with test cases first and only then fix”, and “Do not touch the code that doesn’t need to be touched”. The repository has no written rule about AI-assisted contributions; several of this year’s say openly that they had such help. The other books on this site cover Firebird’s history, its drivers in general, the engine from version 3 to 6, and the drivers for .NET, Java, Python and PHP. This one was read from the sources on 22 December 2026 and was out of date the next morning; it was read again on the 23rd, and a third time on the 25th, when the second release candidate came out. It will be out of date again with the next merge.',
  ['repo', 'releases', 'rc1', 'rc2', 'r301', 'readme', 'issuesOpen', 'pullsOpen', 'fbodbc', 'fbnews', 'p296iro', 'p275', 'p278', 'community', 'wiki', 'fbsql', 'book1', 'book2', 'book3', 'book6', 'book8', 'book9', 'book10'], [
    [440, s => {
      s.cap('Four ways in');
      [['1', 'Use it: github.com/FirebirdSQL/firebird-odbc-driver/releases', 'and install a Firebird client library, 3.0 or newer'], ['2', 'Report a bug: the issue tracker on GitHub', 'versions, the driver manager, a small program'], ['3', 'Look ahead: the open issues and pull requests', '26 and 1 on 25 December 2026'], ['4', 'Contribute: a pull request against master', 'small changes, with tests first']].forEach(([n, t, d], i) => {
        s.a(shadow(315, 150 + i * 92, 280, 4) + R(20, 70 + i * 92, 590, 78, '#fbf4e3', 4) + R(20, 70 + i * 92, 52, 78, i === 3 ? D.ok : D.drv, 4));
        s.t(46, 120 + i * 92, n, 34, { ...A, c: '#fff' }).t(88, 104 + i * 92, t, 19, { max: 510 }).t(88, 132 + i * 92, d, 17, { c: MUT, max: 510 });
      });
    }],
    [382, s => s.cap('Where to follow it').list(24, 92, ['Releases on GitHub', 'The open pull requests', 'Issue #287, the long plan', 'The wiki, for older builds', 'firebirdsql.org/en/odbc-driver'], 44, 20, 400, D.drv)
      .logo('fb', 470, 110, 140).t(24, 340, 'Read on 25 December 2026; master at commit 74f5e701.', 18, { c: MUT, max: 420 }), 1],
  ]);
};
