// Jaybird in 2026, pages 16 to 23: what is open for Jaybird 7, the design proposals, the people, the tests, the projects around it, getting it, what is open, how to follow.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { R, shadow } = K;
module.exports = ({ sheet, D }) => {

sheet('sevenopen', 'Jaybird 7: what is not there yet',
  'Two drawings. First, a table of the nine open issues of the Jaybird 7 milestone, from a review of CallableStatement opened in 2013 to wire encryption keys opened on 18 December 2026. Second, three plaques joined by arrows for the plan of the new CallableStatement: experimental in Jaybird 7, the default in Jaybird 8, the old one removed in Jaybird 9 at the earliest.',
  'Nothing on this page is a promise; it is what the milestone and two draft proposals said on 20 December 2026. Nine issues stand between master and a first release of Jaybird 7, if the milestone is taken literally. The largest is the oldest. CallableStatement, the JDBC class for calling stored procedures, has in Jaybird “a number of oddities and outright bugs”, in the words of draft jdp-2026-05, and earlier attempts to repair it had to be rolled back. The draft proposes a second implementation next to the old one, chosen with a connection property, callableImplementation: experimental in Jaybird 7, the default in Jaybird 8, and the old one removed in Jaybird 9 at the earliest. It would also be the place for the CALL statement and the named parameters of Firebird 6 (#833). The work lives on a branch, wip-callable-v2, 16 commits ahead of master, the last of them dated 17 August. The second draft, jdp-2026-07, answers a request from 2016 (#510): a way to ask the server for database information, such as counters, through the JDBC connection without parsing bytes by hand. The other open items are metadata for two new kinds of temporary table in Firebird 6, the new key handling for wire encryption, two investigations and one build question. The notes also say the minimum Java version may still change before the release. Not confirmed here: a date. No beta of Jaybird 7 exists on GitHub or on Maven Central.',
  ['m7', 'rn7', 'jdp2605', 'jdp2607', 'wip', 'i343', 'i833', 'i510', 'i832', 'i843', 'i878', 'i960', 'i967', 'i973', 'fbCall', 'mvn', 'releases'], [
    [440, s => s.cap('The nine open issues of milestone v7-initial').grid(15, 62, 600, [0, 110], ['Issue', 'Open on 20 December 2026'], [
      ['#343, 2013', 'review and revise the CallableStatement implementation'],
      ['#833', 'the CALL statement and named parameters of Firebird 6'],
      ['#510, 2016', 'request performance information: draft jdp-2026-07'],
      ['#960, #967', 'metadata for packaged and for created local temporary tables'],
      ['#973', 'wire encryption with a key for each direction'],
      ['#878, #843', 'statement close after connection close; fewer round trips with a handle'],
      ['#832', 'shade decimal-java instead of including its sources']], { size: 17, pad: 9, marks: [D.open, D.open, D.open, D.fb, D.fb, D.grey, D.grey] })],
    [382, s => {
      s.cap('The plan for a second CallableStatement (a draft)');
      s.box(20, 70, 180, 110, D.v7, 'Jaybird 7', 'the old one is the default; the new one is experimental', { size: 24, ss: 16 });
      s.arr(204, 125, 222, 125).box(226, 70, 180, 110, D.open, 'Jaybird 8', 'the new one becomes the default', { size: 24, ss: 16 });
      s.arr(410, 125, 428, 125).box(432, 70, 178, 110, D.grey, 'Jaybird 9', 'at the earliest: the old one is removed', { size: 24, ss: 16 });
      s.t(24, 228, 'callableImplementation=V2', 21, { c: CODE, max: 590 });
      s.t(24, 262, 'The connection property that would choose it, by jdp-2026-05.', 18, { c: MUT, max: 590 });
      s.t(24, 300, 'The draft is “proposed for Jaybird 7”; the work is on a branch, not on master.', 18, { max: 590 });
    }, 1],
  ]);

sheet('jdps', 'Seven design proposals',
  'Two drawings. First, a table of the seven Jaybird Design Proposals of 2026 with what each is about and where it was implemented; two of them are drafts. Second, a bar chart of the number of proposals per year from 2019 to 2026: 6, 10, 4, 4, 12, 10, 7 and 7.',
  'Jaybird writes its decisions down. A Jaybird Design Proposal, JDP for short, is a short document in the folder devdoc/jdp with a fixed shape: status, type, context, decision, consequences. The folder holds 60 of them, the first from 2019, and seven are dated 2026. Reading them is the quickest way to learn why the driver does what it does, because they record the alternatives that were turned down. jdp-2026-01 admits that the cancellation of 2017 was knowingly not thread-safe and explains why a lock for sending alone is enough. jdp-2026-02 explains why the release lines get a narrower version of the same fix. jdp-2026-03 sets down an ambiguity in the JDBC 4.5 text that its authors did not resolve. jdp-2026-04 argues that closing a broken connection by force is correct and then adds the switch people asked for anyway. jdp-2026-06 lists as a consequence that its escape hatch may keep users from reporting what is missing. Five of the seven are published and implemented, three of them in all three lines. Two are drafts, “proposed for Jaybird 7”: the second CallableStatement and the database information requests. The proposals of 2025 that shape Jaybird 7, on protocol 19, on schemas and on the maximum field size, were not changed in 2026. Since Jaybird 7’s licence clean-up the proposals are under the Public Documentation License.',
  ['jdpdir', 'jdp2601', 'jdp2602', 'jdp2603', 'jdp2604', 'jdp2605', 'jdp2606', 'jdp2607', 'jdp2503', 'jdp2506', 'jdp2507', 'jdp2501'], [
    [486, s => s.cap('The proposals dated 2026').grid(15, 62, 600, [0, 96, 420], ['JDP', 'What it decides', 'Implemented in'], [
      ['2026-01', 'a transmit lock for the whole wire protocol', '7'],
      ['2026-02', 'a reduced backport of that lock', '5.0.11, 6.0.4'],
      ['2026-03', 'how to read the new JDBC 4.5 escape', '5.0.12, 6.0.5, 7'],
      ['2026-04', 'a switch for the forced close of broken connections', '5.0.13, 6.0.6, 7'],
      ['2026-05', 'a second, experimental CallableStatement', 'draft'],
      ['2026-06', 'customizing service manager requests', '5.0.13, 6.0.6, 7'],
      ['2026-07', 'database information requests through JDBC', 'draft']], { size: 17, pad: 9, marks: [D.v7, D.v6, D.ok, D.ok, D.open, D.ok, D.open] })],
    [336, s => s.cap('Design proposals in the folder, by year').bars(24, 62, [['2019', 6, '6'], ['2020', 10, '10'], ['2021', 4, '4'], ['2022', 4, '4'], ['2023', 12, '12'], ['2024', 10, '10'], ['2025', 7, '7'], ['2026', 7, '7, two of them drafts', D.v7]], { lw: 90, bw: 300, step: 27, size: 17, bh: 16, c: D.grey })
      .t(24, 306, '60 proposals in devdoc/jdp on 20 December 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- people ---------- */
sheet('people', 'One maintainer, seven other names',
  'Two drawings. First, a bar chart of commits on the three living branches in 2026: 468 by Mark Rotteveel, one by Artyom Abakumov and one by FuriousFourier; under it a table of seven people from outside and what each reported or fixed. Second, a plaque for the project’s rule on AI, with two lines saying what it allows and what it refuses.',
  'Jaybird is maintained by one person. Of the 470 commits on the three living branches in 2026, 468 are by Mark Rotteveel, who also wrote the seven design proposals, cut the seven releases, keeps the manual and the related libraries, and opened 61 of the year’s 68 issues. GitHub’s list of contributors to the repository has 13 names over its whole history there, and the second, with 323 commits, has no commit this year. The other names of 2026 come through the issue tracker. Two people sent pull requests, each merged within a day: Noremos, whose commit is signed Artyom Abakumov, corrected the default inline blob size (#938), and FuriousFourier made a closing connection clear its warnings (#943). Five more reported problems that led to fixes or are still open: asfernandes, Stephan-Perktold, r1gm, hfrahmann and EPluribusUnum. The contributing guide has a section this book has to quote, since the book itself was made with an AI model: “Jaybird has a strict "No AI" policy.” Contributions generated by AI are not accepted, for reasons of copyright, licensing and attribution. The section was added on 23 March 2026. Since 14 November it also says that AI may be used to help write a bug report, if the report says briefly and first what the problem is; the macOS report of December (#970) says of itself that it was written with such help, and was fixed in a day. In December the mention of a Tidelift subscription was removed from the documentation and the funding file (#969).',
  ['graph', 'commits26', 'commits6', 'commits5', 'contributing', 'p938', 'p943', 'i937', 'i925', 'i961', 'i965', 'i968', 'i970', 'i956', 'i969', 'issues26'], [
    [520, s => {
      s.cap('Commits on the three branches in 2026, and the names from outside');
      s.bars(24, 62, [['Mark Rotteveel', 468, '468'], ['Artyom Abakumov', 1, '1', D.who], ['FuriousFourier', 1, '1', D.who]], { lw: 170, bw: 330, step: 26, size: 17, bh: 16, c: D.v6 });
      s.grid(15, 150, 600, [0, 170], ['Who', 'What, in 2026'], [
        ['Noremos', 'the inline blob default: issue #937 and its fix, pull request #938'],
        ['FuriousFourier', 'pull request #943: warnings cleared when a connection closes'],
        ['asfernandes', '#925: long passwords with the native client'],
        ['Stephan-Perktold', '#961: the broken connection behind 6.0.7'],
        ['r1gm', '#965 and #968: GraalVM native images'],
        ['hfrahmann', '#970: large blobs on macOS with Apple processors'],
        ['EPluribusUnum', '#956: statistics for a database with 1,367 tables; open']], { size: 17, pad: 8, cc: { 1: MUT } });
    }],
    [302, s => {
      s.cap('The rule on AI, from CONTRIBUTING.md');
      s.box(20, 64, 590, 74, D.red, 'A strict “No AI” policy', 'AI generated contributions will not be accepted', { size: 24, ss: 17 });
      s.dots(24, 180, ['Refused: contributions generated by AI', 'Allowed: AI help in writing a bug report or a request'], 36, 19, 560, D.grey);
      s.t(24, 262, 'This book is not a contribution to Jaybird, and was made with AI help.', 18, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('tests', 'How it is tested',
  'Two drawings. First, a table of the automated test runs of each branch: which Java versions build it, which run the tests, and which Firebird it runs against. Second, a list of six facts about the tests: Firebird runs in a container, every authentication plugin is configured, the native path is tested in one job, three other checks run, a macOS runner was tried, and the count of test classes.',
  'Every push to the repository starts the workflow run-tests on GitHub Actions. On master it is a matrix: the driver is built with Java 17 and with Java 25, and the tests are run on Java 17, 21, 25 and 27, six combinations in all, against a Firebird 5.0.4 server. A seventh job runs against a snapshot of Firebird 6 and is allowed to fail, since May 2026. The server is not installed on the runner; an action starts it as a container, configured with wire encryption enabled and with every authentication plugin Jaybird knows, Srp256, Srp, Legacy_Auth, Srp224, Srp384 and Srp512. Each job runs the whole suite through the pure Java protocol; the job with Java 25 then runs it again through the native client. Branch_6_0 has the same shape with one build, and Branch_5_0 builds with Java 8 and 11 and tests on 8, 11 and 17. Three more workflows guard the repository: a check of REUSE licence compliance, CodeQL, and a submission of the dependency graph. In 2026 the Actions tab counts 695 runs. The source tree holds 346 files whose names end in Test or Tests, among 1,118 Java files. What the CI does not show: the release notes say each release was tested against Firebird 3.0 and 4.0 as well, and Jaybird 5 against 2.5, and those runs are not in the workflow; and after the macOS report of December a macOS runner was tried on 9 December and taken out again the same day (#972, open). The numbers of tests run and passed were not read for this book.',
  ['wfTests', 'wfTests6', 'wfTests5', 'wfReuse', 'actions', 'fbaction', 'rn607', 'rn5', 'i972', 'i970', 'jdp2501'], [
    [440, s => s.cap('The test matrix of each branch').grid(15, 62, 600, [0, 126, 286, 446], ['Branch', 'Built with Java', 'Tested on Java', 'Firebird'], [
      ['master', '17 and 25', '17, 21, 25, 27', '5.0.4; a Firebird 6 snapshot, allowed to fail'],
      ['Branch_6_0', '17', '17, 21, 25, 27', '5.0.4'],
      ['Branch_5_0', '8 and 11', '8, 11, 17', '5.0.4']], { size: 17, pad: 10, marks: [D.v7, D.v6, D.v5] })
      .t(20, 300, 'Every job: the whole suite through the pure Java protocol.', 19, { max: 590 })
      .t(20, 328, 'One job on master, built and run with Java 25: again through the native client.', 18, { c: MUT, max: 590 })
      .tag(20, 352, 590, '695 workflow runs in 2026, counted on 20 December', D.ok, { h: 34, size: 18 })],
    [382, s => s.cap('Around the tests').list(24, 92, ['Firebird runs in a container, started by an action', 'Wire encryption on; six authentication plugins configured', 'Also: REUSE compliance, CodeQL, dependency submission', '346 test files among 1,118 Java files'], 42, 19, 560, D.ok)
      .dots(24, 260, ['Firebird 3.0, 4.0 and 2.5 are not in the workflow', 'A macOS runner: tried on 9 December, removed again (#972)'], 42, 19, 560, D.open), 1],
  ]);

sheet('family', 'The projects around it',
  'Two drawings. First, a table of six projects around Jaybird and what happened in each in 2026: the manual, the packaged client libraries, the Testcontainers module, the decimal library, Hibernate’s Firebird dialect and R2DBC. Second, a dated list of five releases of those projects from 21 February to 4 November 2026, with the official Firebird logo beside it.',
  'A driver does not live alone, and most of what surrounds Jaybird is kept by the same maintainer. The Programmer’s Manual has its own repository, FirebirdSQL/jaybird-manual, with 58 commits in 2026; it has no versions of its own and is updated on each release day, the last time for 6.0.7 and then on 14 November for a change in Jaybird 7. The repository mrotteveel/jaybird-fbclient packs Firebird’s client libraries as a Maven artifact; version 5.0.4.0, with the Firebird 5.0.4 clients, was published on 16 May. firebird-testcontainers-java lets a JUnit test start a throwaway Firebird in a container. On 22 February it made two releases at once: 2.0.0, which follows Testcontainers 2 and so drops JUnit 4 rules and the generic type parameter of FirebirdContainer, and 1.6.1 for those who stay on the old line. Release 2.0.1 of 4 November uses Firebird 5.0.4 as the default image. decimal-java, the small library that encodes Firebird’s DECFLOAT numbers, released 2.0.1 on 21 February with nullability annotations, and Jaybird 7 took it in. Further out the news is thin. Hibernate’s Firebird dialect lives among its community dialects; its file was touched by eight commits in 2026, all of them general changes across dialects by Hibernate’s own developers. An R2DBC driver for Firebird is an issue in Jaybird’s tracker titled “Investigate”, open since 2019 (#612). Not looked at for this book: Spring, jOOQ and other frameworks that use Jaybird.',
  ['manualRepo', 'manual', 'fbclientRepo', 'mvnFbclient', 'tcRepo', 'tcRel', 'decRepo', 'decRel', 'hib', 'i612', 'rn7'], [
    [440, s => s.cap('Six neighbours in 2026').grid(15, 62, 600, [0, 226], ['Project', 'In 2026'], [
      ['jaybird-manual', '58 commits; updated on each release day'],
      ['jaybird-fbclient', '5.0.4.0 on 16 May: the Firebird 5.0.4 client libraries'],
      ['firebird-testcontainers-java', '2.0.0 and 1.6.1 on 22 February; 2.0.1 on 4 November'],
      ['decimal-java', '2.0.1 on 21 February; 10 commits'],
      ['Hibernate’s Firebird dialect', '8 commits, none of them about Firebird alone'],
      ['R2DBC', 'an issue to investigate, open since 2019 (#612)']], { size: 17, pad: 10, marks: [D.v6, D.fb, D.ok, D.ok, D.grey, D.open] }).logo('fb', 267, 330, 96)],
    [382, s => s.cap('Their releases, in order').tl(20, 60, [
      ['21 Feb', 'decimal-java 2.0.1: nullability annotations', 'release', D.ok],
      ['22 Feb', 'firebird-testcontainers-java 2.0.0, for Testcontainers 2', 'release', D.ok],
      ['22 Feb', 'firebird-testcontainers-java 1.6.1, for those on JUnit 4', 'release', D.ok],
      ['16 May', 'fbclient 5.0.4.0 on Maven Central', 'Maven', D.fb],
      ['4 Nov', 'firebird-testcontainers-java 2.0.1: Firebird 5.0.4', 'release', D.ok]], { tw: 84, max: 400, c: D.v6, gap: 12 }), 1],
  ]);

sheet('get', 'Getting Jaybird',
  'Two drawings. First, a card with four lines of Maven coordinates: jaybird 6.0.7, jaybird-native 6.0.7, chacha64-plugin 6.0.7 and jaybird 5.0.13.java11, with a note on the distribution zip. Second, a dated list of the days in 2026 on which files appeared on Maven Central, from 22 January to 11 October.',
  'Most programs get Jaybird as a dependency from Maven Central, where it lives under the group org.firebirdsql.jdbc. Since Jaybird 6 the version is a plain number, 6.0.7, and one build serves every supported Java. Jaybird 5 still carries its Java target in the version: 5.0.13.java11 for Java 11 and higher, 5.0.13.java8 for Java 8. A program that wants the native client or Firebird Embedded adds jaybird-native with the same version, and may add fbclient to have the client libraries fetched as well; one that wants ChaCha64 wire encryption on a pure Java connection adds chacha64-plugin. For those who do not use a build tool, each release has a distribution zip on GitHub and on the Jaybird page of firebirdsql.org, which on 20 December offered 6.0.7 and 5.0.13. The dates are the same everywhere: the files of each 2026 release reached Maven Central on the day of its GitHub release. The first release of the year needed a repair on that point: the zip of 6.0.4 was not signed automatically, an issue was opened and closed the same day (#916), the question came back on the August release day (#958), and those releases also changed to a longer signing key. Programs still naming the old artifacts, jaybird-jdk18 and its siblings, get nothing newer than Jaybird 4.0.10 of 2023. Not confirmed here: download numbers from Maven Central, which this book could not read.',
  ['mvn', 'mvnNative', 'mvnChacha', 'mvnFbclient', 'mvnOld', 'site', 'readme', 'releases', 'jdp2301', 'i916', 'i958', 'rn6', 'faq'], [
    [400, s => {
      s.cap('The coordinates, on 20 December 2026');
      s.a(shadow(315, 276, 280, 6) + R(20, 62, 590, 210, '#fffdf4', 4) + R(20, 62, 590, 30, '#d8cdb4', 4));
      s.t(34, 83, 'group : artifact : version', 16, { c: '#4a3a34' });
      [['org.firebirdsql.jdbc:jaybird:6.0.7', 'the driver, for Java 17 and higher'], ['org.firebirdsql.jdbc:jaybird-native:6.0.7', 'add for native and embedded'], ['org.firebirdsql.jdbc:chacha64-plugin:6.0.7', 'add for ChaCha64 wire encryption'], ['org.firebirdsql.jdbc:jaybird:5.0.13.java11', 'for Java 11; .java8 for Java 8']].forEach(([c, d], i) => s.t(34, 122 + i * 44, c, 19, { c: CODE, max: 400 }).t(596, 122 + i * 44, d, 15, { a: 'end', c: MUT, max: 220 }));
      s.t(24, 326, 'Without a build tool: jaybird-6.0.7.zip, from GitHub or firebirdsql.org.', 18, { max: 590 });
      s.t(24, 356, 'Releases are signed; the key changed in August 2026.', 18, { c: MUT, max: 590 });
    }],
    [422, s => s.cap('Arrivals on Maven Central in 2026').tl(20, 60, [
      ['22 Jan', 'jaybird 6.0.4, with jaybird-native and chacha64-plugin; jaybird 5.0.11', '08:38', D.ok],
      ['27 Mar', 'jaybird 6.0.5 and its two companions; jaybird 5.0.12', '12:59', D.ok],
      ['16 May', 'fbclient 5.0.4.0', '12:45', D.fb],
      ['21 Aug', 'jaybird 6.0.6 and its two companions; jaybird 5.0.13', '11:25', D.ok],
      ['11 Oct', 'jaybird 6.0.7 and its two companions', '11:26', D.ok]], { tw: 84, max: 360, c: D.v6, gap: 14 })
      .t(24, 384, 'Times of day as listed by repo1.maven.org, read on 20 December 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- open ---------- */
sheet('open', 'What is open',
  'Two drawings. First, a table of the 36 open issues sorted into six lines of work: waiting for a release, Jaybird 7, pools and distributed transactions, reports from users, testing, and other wishes. Second, a bar chart of the open issues by the year they were opened: 21 imported from the old tracker, 6 from 2025 and 9 from 2026.',
  'Nothing on this page is a promise. It is what was open on 20 December 2026, sorted by this book. The tracker holds 36 open issues and one open pull request. Nine of the issues were opened in 2026 and six in 2025; the other 21 came over from the old tracker and are between seven and eighteen years old, the oldest a request for JDBC array support from 2008 (#149). The nearest to being done are the two about large blobs on macOS: fixed on the Jaybird 6 branch, waiting for 6.0.8, with the Jaybird 5 backport open. Nine belong to the Jaybird 7 milestone and were on an earlier page. Two from April concern connection pools and distributed transactions, where a connection that Jaybird closes by force does not tell its listeners (#935, #936). Two are reports from users without a milestone: table statistics fail on a database with 1,367 tables because the answer does not fit Firebird’s 64 KB buffer (#956), and a question whether Jaybird could support OpenTelemetry (#887). One asks for tests on a macOS runner (#972). The other wishes include support for a database encryption callback (#220, #562), an R2DBC driver (#612), and several plans to rework how statements are prepared and closed. The one open pull request is from October 2018, an implementation over Firebird’s object-oriented API by vasiliy-yashkov (#19). Not confirmed here: when Jaybird 6.0.8, 5.0.14 or 7 will be released; whether Jaybird 5 ends with Jaybird 7; and when Firebird 6 will be supported.',
  ['openis', 'm7', 'm608', 'm5014', 'i970', 'i971', 'i935', 'i956', 'i887', 'i972', 'i149', 'i220', 'i612', 'i863', 'p19', 'rn5'], [
    [430, s => s.cap('The 36 open issues').grid(15, 62, 600, [0, 150], ['Line of work', 'Open on 20 December 2026'], [
      ['Waiting for a release', 'large blobs on macOS: #970 for 6.0.8, #971 for 5.0.14'],
      ['Jaybird 7', 'nine issues, from #343 to #973'],
      ['Pools and XA', 'listeners not told of a forced close (#935, #936); #237, of 2011'],
      ['From users', 'statistics with 1,367 tables (#956); OpenTelemetry (#887)'],
      ['Testing', 'a macOS runner (#972); two old test tasks (#329, #399)'],
      ['Other wishes', 'arrays (#149); encryption callback (#220, #562); R2DBC (#612); 13 more']], { size: 17, pad: 10, marks: [D.ok, D.v7, D.open, D.who, D.grey, D.grey] })],
    [392, s => s.cap('Open issues, by the year they were opened').bars(24, 66, [['2008 to 2019, imported', 21, '21'], ['2025', 6, '6', D.v6], ['2026', 9, '9', D.v7]], { lw: 210, bw: 260, step: 36, size: 18, bh: 18, c: D.grey })
      .t(24, 206, 'One pull request is open: #19, since October 2018.', 19, { max: 590 })
      .t(24, 244, '931 issues in all; 65 were closed in 2026.', 18, { c: MUT, max: 590 })
      .t(24, 290, 'No date is announced for Jaybird 6.0.8, 5.0.14 or 7.', 18, { c: MUT, max: 590 }), 1],
  ]);

sheet('follow', 'How to follow and take part',
  'Two drawings. First, four numbered steps: add the dependency, report a bug in the issue tracker, ask on the firebird-java list, and send a pull request, with the note that AI-generated contributions are not accepted. Second, a list of five places to follow the project, with the official Firebird logo beside it.',
  'To use Jaybird, add the dependency and read the manual, which is long, current and written by the person who writes the driver. To report a bug, use the issue tracker on GitHub; the README sends security problems to a separate security policy instead. A good report here looks like the ones that were fixed within a day this year: versions of Jaybird, Java and Firebird, pure Java or native, and a small program that shows the problem. Questions go to the firebird-java list on Google Groups, which the developers follow, or to the places the FAQ lists under “Where to get help”. To contribute code, the contributing guide asks for patches against a recent master and accepts pull requests from forks; both outside pull requests of 2026 went to master, and the maintainer made the backports. It also sets the rule already quoted: contributions generated by AI are not accepted, so write what you send yourself. To follow the project, watch the releases on GitHub; read the release notes of the branch you use, which name every change with its issue number; and look into devdoc/jdp when you want to know why. The earlier books on this site cover Firebird’s history, its drivers in general, the engine from version 3 to 6, Firebird and .NET, and FlameRobin. This one was read from the sources on 20 December 2026 and will be out of date the day Jaybird 6.0.8 is released.',
  ['repo', 'readme', 'contributing', 'security', 'openis', 'list', 'faq', 'manual', 'site', 'releases', 'rn6', 'jdpdir', 'fbsql', 'book1', 'book2', 'book3', 'book6', 'book7'], [
    [440, s => {
      s.cap('Four ways in');
      [['1', 'Use it: org.firebirdsql.jdbc:jaybird:6.0.7', 'and read the Java Programmer’s Manual'], ['2', 'Report a bug: github.com/FirebirdSQL/jaybird/issues', 'versions, pure Java or native, a small program'], ['3', 'Ask: the firebird-java list on Google Groups', 'the developers follow it'], ['4', 'Contribute: a pull request against master', 'no AI-generated contributions']].forEach(([n, t, d], i) => {
        s.a(shadow(315, 150 + i * 92, 280, 4) + R(20, 70 + i * 92, 590, 78, '#fbf4e3', 4) + R(20, 70 + i * 92, 52, 78, i === 3 ? D.ok : D.v6, 4));
        s.t(46, 120 + i * 92, n, 34, { ...A, c: '#fff' }).t(88, 104 + i * 92, t, 20, { max: 510 }).t(88, 132 + i * 92, d, 17, { c: MUT, max: 510 });
      });
    }],
    [382, s => s.cap('Where to follow it').list(24, 92, ['Releases on GitHub', 'The release notes of your branch', 'devdoc/jdp, for the reasons', 'firebirdsql.org/en/jdbc-driver', 'The firebird-java list'], 44, 20, 400)
      .logo('fb', 470, 110, 140).t(24, 340, 'Read on 20 December 2026; master at commit 15b9dfd6.', 18, { c: MUT, max: 420 }), 1],
  ]);
};
