// Jaybird in 2026, pages 1 to 7: how to read, what it is, how the parts fit, its history, the three branches, the year in dates, the numbers.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

page('about', 'How to read this book',
  'The official Firebird logo, an orange phoenix in a ring, at the top. Under it a legend of six coloured marks: purple for Jaybird 5, blue for Jaybird 6, teal for Jaybird 7, orange for Firebird, green for released or done, amber for open.',
  'Jaybird is the JDBC driver for Firebird: the library a Java program uses to connect to a Firebird database, run SQL and read the results. Its source is one repository, FirebirdSQL/jaybird on GitHub, with three branches alive at once, and this book covers what happened on them in 2026. Every date, version and number was read on 20 December 2026 from the GitHub API, from a clone of the repository with master at commit 15b9dfd6, and from Maven Central; nothing is from memory. “Released” means a release on GitHub that is also on Maven Central. “Merged” means in the source of a branch, not in a release. “Open” means an issue that was still open that day, which is not a promise. Descriptions of features and fixes come from the project’s own release notes and design proposals; this book did not run or test the driver. Jaybird has no logo of its own: its repository holds no image at all, and its manual carries the Firebird logo. So does this book, with the file from firebirdsql.org shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo. This is an independent page on a personal site. It is not an official publication of the Firebird Project or of the Jaybird developers, and its summaries were written with the help of an AI model (Claude) and checked against the sources linked under each page. Jaybird itself has a strict “No AI” rule for contributions; nothing in this book is a contribution to Jaybird, and nothing here should be sent to the project as one.',
  ['repo', 'readme', 'rn7', 'rn6', 'rn5', 'mvn', 'site', 'manual', 'contributing', 'pdfLogo', 'fblogos', 'fbbrand', 'logosrc', 'fbsql'], () => {
    const L = [['Jaybird 5', 'branch Branch_5_0: Java 8 and 11', D.v5], ['Jaybird 6', 'branch Branch_6_0: Java 17 and higher', D.v6], ['Jaybird 7', 'branch master: in development, not released', D.v7], ['Firebird', 'the database, versions 2.5 to 6', D.fb], ['Released or done', 'on GitHub and on Maven Central', D.ok], ['Open', 'an issue or a draft not yet decided', D.open]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 250, 240, 120, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 486 + i * 68, 22, 4) + el(112, 460 + i * 68, 22, 22, c) + el(112, 460 + i * 68, 16, 16, tone(c, .22)) + (i === 4 ? at(102, 462 + i * 68, .7, check('#fff')) : '')).join('') + '</g>' +
      logo('fb', 265, 150, 170) +
      T(350, 120, 'How to read this book', 40, A) + T(350, 352, 'Firebird', 26, A) + T(350, 378, 'Jaybird has no logo of its own; its manual uses this one', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(154, 458 + i * 68, t, 26, { max: 470 }) + T(154, 482 + i * 68, d, 18, { c: MUT, max: 505 })).join('') +
      T(70, 872, 'Read on 20 December 2026, master at commit 15b9dfd6.', 20) + T(70, 898, 'The logo is the Firebird Project’s own file, shown unchanged.', 18, { c: MUT }) + T(70, 922, 'An independent page; summaries made with AI help.', 18, { c: MUT });
  });

/* ---------- what it is ---------- */
sheet('what', 'What Jaybird is',
  'Two drawings. First, a few lines of Java that open a connection with a jdbc:firebird address and run a query, with an arrow from the code through a plaque marked Jaybird to the official Firebird logo. Second, a small table of facts: the language, the licence, the latest versions, the Java and Firebird versions, the first commit and the maintainer.',
  'JDBC is Java’s standard way of talking to a relational database: a program asks for a Connection, makes a Statement, and reads a ResultSet, and a driver translates those calls for one particular database. Jaybird is that driver for Firebird. Its README calls it “a JDBC driver suite to connect to Firebird database servers”, and the release notes add: from Java and other languages on the Java Virtual Machine. It is written in Java and built with Gradle. It can reach a server in two ways: by speaking Firebird’s wire protocol itself, in pure Java over a network socket, or by loading Firebird’s own client library, which also allows Firebird Embedded inside the same process. Besides JDBC it offers Java classes for the things Firebird does through its Services API: backup and restore, user management, statistics, maintenance, trace. It does not work on Android and does not support InterBase, by its own release notes. The licence is LGPL 2.1 or later, with the extension interfaces also under the BSD 3-clause licence. The oldest commit in the repository is dated 9 May 2001; the project came to GitHub in April 2015. Nearly every commit since then is by one person, Mark Rotteveel.',
  ['repo', 'readme', 'rn6', 'site', 'manual', 'faq', 'cmFirst', 'graph'], [
    [400, s => {
      s.cap('A Java program, the driver, the database');
      s.a(shadow(215, 256, 190, 6) + R(20, 62, 390, 190, '#fffdf4', 4) + R(20, 62, 390, 28, '#d8cdb4', 4));
      s.t(34, 82, 'Example.java', 16, { c: '#4a3a34' });
      ['var url =', '  "jdbc:firebird://localhost:3050/employee";', 'try (var con = DriverManager', '       .getConnection(url, props);', '     var rs = con.createStatement()', '       .executeQuery("select * from country")) {'].forEach((l, i) => s.t(34, 116 + i * 24, l, 17, { c: CODE, max: 370 }));
      s.arr(414, 150, 446, 150).box(450, 110, 160, 80, D.v6, 'Jaybird', 'the JDBC driver', { size: 24, ss: 16 });
      s.arr(530, 194, 530, 222, D.fb).logo('fb', 482, 226, 96);
      s.t(530, 344, 'Firebird', 20, A);
      s.tag(20, 276, 186, 'pure Java: a socket', D.v6, { h: 32, size: 17 }).tag(216, 276, 194, 'native: the client library', D.java, { h: 32, size: 17 });
      s.t(20, 344, 'Two ways to the server; the next page shows both.', 18, { c: MUT, max: 400 });
    }],
    [422, s => s.cap('In short').grid(15, 62, 600, [0, 170], ['', 'FirebirdSQL/jaybird'], [
      ['Written in', 'Java; built with Gradle'],
      ['Licence', 'LGPL 2.1 or later; extension interfaces also BSD 3-clause'],
      ['Latest releases', '6.0.7 of 11 October 2026; 5.0.13 of 21 August 2026'],
      ['Java', '17 and higher for Jaybird 6; 8 and 11 for Jaybird 5'],
      ['Firebird', '3.0, 4.0 and 5.0; Jaybird 5 also 2.5'],
      ['First commit', '9 May 2001'],
      ['On GitHub since', '25 April 2015'],
      ['Maintainer', 'Mark Rotteveel']], { size: 18, pad: 9 }), 1],
  ]);

sheet('parts', 'How the parts fit',
  'Two drawings. First, the layers from top to bottom: a Java program; the jaybird artifact with its JDBC layer and the layer called GDS-ng; then two paths, on the left the pure Java wire protocol going over the network to the Firebird server, with the optional ChaCha64 plugin beside it, and on the right jaybird-native, which loads the Firebird client library through JNA and reaches the server or the embedded engine. Second, a table of the four artifacts on Maven Central.',
  'Since Jaybird 6 the driver is several artifacts, each a Java module. The main one, jaybird, holds the JDBC classes that programs see, the management classes for Firebird’s services, and under them a layer the developers call GDS-ng, which hides how the server is reached. One implementation of that layer is built in: the pure Java wire protocol, which opens a socket and speaks Firebird’s network protocol itself, including authentication and wire encryption, so nothing from Firebird has to be installed on the client. The second implementation is the artifact jaybird-native. It uses JNA, a library for calling native code from Java, to load fbclient, Firebird’s own client library, and so gets everything that library does: the native protocol, and Firebird Embedded, which runs the engine inside the Java process. A third artifact, chacha64-plugin, adds the ChaCha64 wire encryption to pure Java connections with the help of Bouncy Castle; it is separate so that programs which do not need it do not carry that dependency. A fourth, fbclient, comes from another repository and packs the Firebird client libraries for Windows, Linux and macOS so that a build tool can fetch them; it does not include Embedded. The address in the JDBC URL picks the path: jdbc:firebird://host/db for pure Java, jdbc:firebird:native: or jdbc:firebird:embedded: for the other.',
  ['readme', 'rn6', 'faq', 'jdp2313', 'jdp2307', 'wire', 'native', 'chacha', 'libs', 'mvn', 'mvnNative', 'mvnChacha', 'mvnFbclient', 'fbclientRepo', 'manual'], [
    [470, s => {
      s.cap('Who calls whom');
      s.box(130, 58, 370, 52, D.java, 'Your Java program', 'java.sql: Connection, Statement, ResultSet', { size: 21, ss: 16 });
      s.arr(315, 112, 315, 128).box(60, 130, 510, 74, D.v6, 'jaybird', 'the JDBC layer, the management classes, and GDS-ng, which hides the path to the server', { size: 22, ss: 16 });
      s.arr(170, 206, 170, 226).box(20, 228, 290, 70, D.v6, 'Pure Java wire protocol', 'built in; a socket, no native code', { size: 20, ss: 16 });
      s.arr(460, 206, 460, 226).box(330, 228, 280, 70, D.java, 'jaybird-native', 'loads fbclient through JNA', { size: 20, ss: 16 });
      s.tag(20, 308, 290, 'optional: chacha64-plugin', D.grey, { h: 30, size: 16 });
      s.arr(460, 300, 460, 320).box(330, 322, 280, 56, D.fb, 'fbclient', 'Firebird’s client library', { size: 20, ss: 16 });
      s.arr(170, 340, 170, 392, D.fb).arr(400, 380, 318, 420, D.fb).arr(530, 380, 530, 398, D.fb);
      s.box(20, 396, 290, 58, D.fb, 'Firebird server', 'over the network', { size: 20, ss: 16 }).logo('fb', 244, 398, 54);
      s.box(430, 400, 180, 54, D.fb, 'Embedded', 'in the same process', { size: 19, ss: 15 });
    }],
    [352, s => s.cap('Four artifacts on Maven Central, group org.firebirdsql.jdbc').grid(15, 62, 600, [0, 132, 376], ['Artifact', 'Module', 'What it is'], [
      ['jaybird', 'org.firebirdsql.jaybird', 'the driver and the pure Java protocol'],
      ['jaybird-native', 'org.firebirdsql.jna', 'native and embedded, with JNA 5.19.1'],
      ['chacha64-plugin', 'org.firebirdsql.jaybird.chacha64', 'ChaCha64, with Bouncy Castle 1.86'],
      ['fbclient', 'none', 'client libraries of Firebird 5.0.4']], { size: 16, pad: 9 }), 1],
  ]);

sheet('history', 'Twenty-five years of commits',
  'Two drawings. First, a dated list from May 2001 to December 2024: the first commit, Jaybird 2.2.0, the repository on GitHub, and Jaybird 3.0.0, 4.0.0, 5.0.0 and 6.0.0. Second, a bar chart of commits on master in eight periods, from 1,484 in 2001 to 2005 down to 109 in 2025 and 258 in 2026.',
  'The repository carries its whole history. The first commit is dated 9 May 2001: “jdbc-jca driver initial checkin”, by d_jencks. The five years that follow are the busiest the project has had, with between 328 and 378 commits a year from 2002 to 2005; then it goes quiet, down to 27 commits in 2009. The dates of the major versions on this page are the dates their files appeared on Maven Central or GitHub: 2.2.0 on 14 July 2012, 3.0.0 on 7 May 2017, 4.0.0 on 14 March 2020, 5.0.0 on 9 January 2023 and 6.0.0 on 27 December 2024. The repository on GitHub was created on 25 April 2015; 633 of its issues, with numbers up to 669, were filed by an account called firebird-automations and carry a second number such as JDBC530: they were imported from an earlier tracker. Each major version dropped something: Jaybird 5 removed Java 7 and the Java Connector Architecture classes, Jaybird 6 moved the minimum to Java 17, split off the native code and stopped connecting to Firebird 2.5 by default. In numbers, 2026 is an ordinary year for the main branch, 258 commits against 270 in 2024 and 109 in 2025; the maintenance branches add 212 more, which the next page shows. Not confirmed here: the dates of Jaybird 1.0 to 2.1, which are older than the files on Maven Central.',
  ['cmFirst', 'graph', 'tags', 'releases', 'mvn', 'mvnOld', 'site', 'rn6', 'rn5', 'jdp2203'], [
    [430, s => s.cap('From the first commit to Jaybird 6').tl(20, 60, [
      ['May 2001', 'The first commit: “jdbc-jca driver initial checkin”, by d_jencks', '5e215213'],
      ['Jul 2012', 'Jaybird 2.2.0 reaches Maven Central', 'Maven', D.grey],
      ['Apr 2015', 'The repository is created on GitHub', 'GitHub', D.grey],
      ['May 2017', 'Jaybird 3.0.0', 'Maven', D.ok],
      ['Mar 2020', 'Jaybird 4.0.0', 'release', D.ok],
      ['Jan 2023', 'Jaybird 5.0.0: Java 7 dropped; the last line for Java 8 and 11', 'release', D.v5],
      ['Dec 2024', 'Jaybird 6.0.0: Java 17, modules, jaybird-native split off', 'release', D.v6]], { tw: 100, max: 388, c: D.java, gap: 11 })],
    [392, s => s.cap('Commits on master, by period').bars(24, 64, [['2001 to 2005', 1484, '1,484'], ['2006 to 2010', 309, '309'], ['2011 to 2015', 828, '828'], ['2016 to 2020', 717, '717'], ['2021 to 2023', 581, '581'], ['2024', 270, '270'], ['2025', 109, '109'], ['2026, to 20 December', 258, '258', D.v7]], { lw: 190, bw: 300, step: 33, size: 18, bh: 18, c: D.grey })
      .t(24, 352, '4,556 commits in all, counted by author date on 20 December 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the branches ---------- */
sheet('branches', 'Three branches at once',
  'Two drawings. First, three plaques side by side: Branch_5_0 with version 5.0.14-SNAPSHOT and 95 commits, Branch_6_0 with version 6.0.8-SNAPSHOT and 117 commits, and master with version 7.0.0-SNAPSHOT and 258 commits; under each its Java versions and its releases in 2026. Second, a diagram of how one fix travels: an issue fixed on master, then a backport issue for Jaybird 6, then one for Jaybird 5.',
  'To follow Jaybird one has to look at three branches. The branch master is where new work goes; its build file says 7.0.0-SNAPSHOT, and it has never produced a release. Branch_6_0 is the current release line: Jaybird 6, for Java 17 and higher, which made four releases in 2026 and now says 6.0.8-SNAPSHOT. Branch_5_0 is Jaybird 5, kept alive for programs still on Java 8 or Java 11; the release notes call it a “long-term support” version with maintenance releases “at least until the release of Jaybird 7”. It made three releases in 2026 and says 5.0.14-SNAPSHOT. Branch_4_0 has not moved since Jaybird 4.0.10 of 24 November 2023. The way work flows is strict and easy to read: a change is made on master under an issue number; if it should reach users before Jaybird 7, a second issue is opened titled “Backport to Jaybird 6”, and often a third, “Backport to Jaybird 5”, each with its own number, its own milestone and its own line in that branch’s release notes. Of the 68 issues opened in 2026, 18 are such backports or frontports. This is why the commit counts of the three branches add up: 258 on master, 117 on Branch_6_0 and 95 on Branch_5_0 in 2026, 470 different commits. One more branch, wip-callable-v2, holds 16 commits of an experiment the Jaybird 7 pages come back to.',
  ['branches', 'buildprops', 'buildprops6', 'buildprops5', 'rn6', 'rn5', 'commits26', 'commits6', 'commits5', 'wip', 'milestones', 'issues26', 'releases'], [
    [440, s => {
      s.cap('The three living branches on 20 December 2026');
      [['Branch_5_0', '5.0.14-SNAPSHOT', D.v5, 'Jaybird 5', 'Java 8 and 11', '95 commits in 2026', '3 releases: 5.0.11,', '5.0.12, 5.0.13'], ['Branch_6_0', '6.0.8-SNAPSHOT', D.v6, 'Jaybird 6', 'Java 17 and higher', '117 commits in 2026', '4 releases: 6.0.4,', '6.0.5, 6.0.6, 6.0.7'], ['master', '7.0.0-SNAPSHOT', D.v7, 'Jaybird 7', 'Java 17 and higher', '258 commits in 2026', 'no release yet', 'no date announced']].forEach(([b, v, c, n, j, k, r1, r2], i) => {
        const x = 20 + i * 200;
        s.a(shadow(x + 95, 424, 86, 5) + R(x, 60, 190, 360, '#fbf4e3', 5) + R(x, 60, 190, 44, c, 5));
        s.t(x + 95, 90, b, 22, { ...A, c: '#fff', max: 180 }).t(x + 95, 146, n, 30, { ...A, max: 180 }).t(x + 95, 178, v, 18, { ...A, c: CODE, max: 180 });
        s.a(line(`M${x + 20} 196H${x + 170}`, 1.4, '#cfc3a8') + line(`M${x + 20} 300H${x + 170}`, 1.4, '#cfc3a8'));
        s.t(x + 95, 232, j, 19, { ...A, max: 180 }).t(x + 95, 270, k, 19, { ...A, c: MUT, max: 180 }).t(x + 95, 338, r1, 18, { ...A, max: 180 }).t(x + 95, 364, r2, 18, { ...A, c: i === 2 ? MUT : K.INK, max: 180 });
      });
    }],
    [382, s => {
      s.cap('How one fix travels: cancellation, January 2026');
      s.box(20, 66, 180, 96, D.v7, '#903', 'fixed on master for Jaybird 7, 10 January', { size: 26, ss: 16 });
      s.arr(204, 114, 222, 114).box(226, 66, 180, 96, D.v6, '#892', 'a reduced fix for Jaybird 6.0.4', { size: 26, ss: 16 });
      s.arr(410, 114, 428, 114).box(432, 66, 178, 96, D.v5, '#904', 'backport to Jaybird 5.0.11', { size: 26, ss: 16 });
      s.t(24, 206, 'Each has its own issue, milestone and line in the release notes.', 19, { max: 590 });
      s.bars(24, 236, [['Issues opened in 2026', 68, '68'], ['of them back- or frontports', 18, '18', D.v5]], { lw: 250, bw: 240, step: 34, size: 18, bh: 18, c: D.v6 });
      s.t(24, 336, 'Branch_4_0 last moved on 24 November 2023, with Jaybird 4.0.10.', 18, { c: MUT, max: 590 });
    }, 1],
  ]);

/* ---------- the year ---------- */
sheet('year', '2026 in dates',
  'Two dated lists. The first runs from 10 January to 4 June 2026: two design proposals on cancellation, releases 6.0.4 and 5.0.11, the JDBC 4.5 escape, releases 6.0.5 and 5.0.12, the switch for forced closing, a pull request by Noremos, the first test run against a Firebird 6 snapshot and a pull request by FuriousFourier. The second runs from 30 June to 7 December: service request customization, backup options, releases 6.0.6 and 5.0.13, a broken connection reported and fixed in a day, release 6.0.7, two draft proposals, GraalVM fixes and a macOS fix.',
  'The year has a rhythm of four release days. On 22 January come Jaybird 6.0.4 and 5.0.11, built around one fix: cancelling a statement from another thread could corrupt the connection. On 27 March come 6.0.5 and 5.0.12, which bring both lines up to JDBC 4.5, the version of the standard that arrives with Java 26. On 21 August come 6.0.6 and 5.0.13, with a fix for passwords with non-ASCII letters, two switches asked for by users of connection pools, and a new key for signing the releases. On 11 October comes 6.0.7 alone, a two-line release for a bug in asynchronous fetching that a user reported on 4 September and that was fixed the same day. Between the release days the main branch moves on: the escapeProcessing property in March, a new parser rule or two in April, tests against a Firebird 6 snapshot in May, backup options in July, the removal of an old system property in November. Two pull requests from outside were merged, in April and in June. Seven design proposals were written, two of them still drafts. December ends with a fix for writing large blobs on macOS, merged on the Jaybird 6 branch on 7 December and waiting for release 6.0.8. There was no release of Jaybird 7, no beta, and no date for one.',
  ['releases', 'r604', 'r5011', 'r605', 'r5012', 'r606', 'r5013', 'r607', 'jdp2601', 'jdp2602', 'jdp2603', 'jdp2604', 'jdp2605', 'jdp2606', 'jdp2607', 'p938', 'p943', 'i903', 'i909', 'i893', 'i944', 'i945', 'i961', 'i965', 'i970', 'commits26', 'commits6'], [
    [430, s => s.cap('January to June').tl(20, 60, [
      ['10 Jan', 'jdp-2026-01 and -02: a lock makes cancel thread-safe', '#903', D.v7],
      ['22 Jan', 'Jaybird 6.0.4 and 5.0.11', 'releases', D.ok],
      ['10 Mar', 'jdp-2026-03: the new JDBC 4.5 escape', '#909', D.v7],
      ['27 Mar', 'Jaybird 6.0.5 and 5.0.12: JDBC 4.5, Java 26', 'releases', D.ok],
      ['23 Mar', 'A “No AI” policy is added to the contributing guide', '977add25', D.red],
      ['7 Apr', 'jdp-2026-04: forced close can be switched off', '#893', D.v7],
      ['21 Apr', 'A fix by Noremos for the inline blob size is merged', '#938', D.who],
      ['9 May', 'The CI starts testing against a Firebird 6 snapshot', '37a3adf7', D.fb],
      ['4 Jun', 'A change by FuriousFourier is merged', '#943', D.who]], { tw: 84, max: 392, c: D.v6, gap: 10 })],
    [392, s => s.cap('July to December').tl(20, 60, [
      ['30 Jun', 'jdp-2026-06: service requests can be customized', '#945', D.v7],
      ['2 Jul', 'BackupManager can include or skip table data', '#944', D.v7],
      ['21 Aug', 'Jaybird 6.0.6 and 5.0.13; a new signing key', 'releases', D.ok],
      ['4 Sep', 'A broken connection is reported and fixed in a day', '#961', D.v6],
      ['11 Oct', 'Jaybird 6.0.7', 'release', D.ok],
      ['17 Oct', 'jdp-2026-05, a draft: a second CallableStatement', 'draft', D.open],
      ['11 Nov', 'A fix for GraalVM native images', '#965', D.v6],
      ['7 Dec', 'A fix for large blobs on macOS, not yet released', '#970', D.open]], { tw: 84, max: 392, c: D.v6, gap: 10 }), 1],
  ]);

sheet('numbers', 'The year in numbers',
  'Two drawings. First, a bar chart of commits on master for each month of 2026: 38 in January, 61 in February, 41 in March, 24 in April, 16 in May, 9 in June, 18 in July, 13 in August, one in September, 13 in October, 15 in November and 9 in December. Second, a table of counts with the official Firebird logo beside it.',
  'Counted on 20 December 2026. Master holds 4,556 commits, 258 of them dated in 2026; February was the busiest month with 61, September the quietest with one. The two maintenance branches add 117 and 95. Of the 258 commits on master, 256 are by Mark Rotteveel; the other two are the merged pull requests. During the year 68 issues were opened and 65 closed, and 36 are open today. The issue tracker here works as the project’s to-do list more than as a complaints desk: 61 of the 68 were opened by the maintainer himself, as the record of a change he was about to make, and seven by six other people. Two pull requests were opened and both were merged within a day; one older pull request, from 2018, is still open. There were seven releases, all maintenance releases. The repository has 114 stars, 27 forks and 16 watchers, and GitHub lists 13 contributors over its history there. GitHub Actions started 695 workflow runs in the year. The files attached to the seven releases of 2026 were downloaded from GitHub 11,019 times as counted that day; that number says little, because most users get Jaybird from Maven Central, which publishes no download counts that this book could read.',
  ['commits26', 'commits6', 'commits5', 'graph', 'issues26', 'closed26', 'openis', 'pulls26', 'p19', 'releases', 'actions', 'repo', 'mvn'], [
    [352, s => s.cap('Commits on master, month by month').bars(24, 60, [['January', 38, '38'], ['February', 61, '61'], ['March', 41, '41'], ['April', 24, '24'], ['May', 16, '16'], ['June', 9, '9'], ['July', 18, '18'], ['August', 13, '13'], ['September', 1, '1'], ['October', 13, '13'], ['November', 15, '15'], ['December', 9, '9, to the 20th']], { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.v7 })],
    [470, s => s.cap('Counted on 20 December 2026').grid(15, 62, 430, [0, 226], ['In 2026', 'Count'], [
      ['Commits on master', '258, of 4,556'],
      ['On Branch_6_0, Branch_5_0', '117 and 95'],
      ['Releases', '7: four of 6, three of 5'],
      ['Issues opened', '68'],
      ['Issues closed', '65'],
      ['Issues open today', '36'],
      ['Pull requests merged', '2, of 2 opened'],
      ['Stars, forks, watchers', '114, 27, 16'],
      ['Workflow runs', '695']], { size: 18, pad: 10 }).logo('fb', 468, 170, 140), 1],
  ]);
};
