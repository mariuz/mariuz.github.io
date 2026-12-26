// Firebird ODBC in 2026, pages 16 to 19, the future: from the second candidate to a final release, what is still open,
// the long plan, and Firebird 6. Every item is marked: stated plan, open proposal, or this book's reading.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

sheet('queue', 'The future, 1: from rc3 to a final 3.5.0',
  'Two drawings. First, a table of the seven changes that the notes of the second release candidate say can affect a program: reused connection handles, SQLSetPos, asynchronous execution, octet lengths, cancelled statements, a relative client library path, and characters outside the character set. Second, a dated list of five statements about the final release, from April to December 2026, none of them a date.',
  'On 23 December the nearest future was a tag and someone to push it; this book said so. Two days later the tag exists. 3.5.0-rc2 carries the thirteen pull requests that had waited since September, the fixes of December, and much that nobody had queued: macOS, batches, cancelling, the rewrite of the Unicode code. So the nearest future is now the step from a candidate to a final 3.5.0, and the repository says three things about it. First, the release notes ask for testing, “Please test it with your programs”, and list seven changes that can affect a program; trying those is what a candidate is for. Second, the work that was put off is written down. On 24 and 25 December mariuz opened seventeen issues, fourteen of them still open, among them one for tests against a real server over TCP, because the CI opens its databases by path with the embedded engine (#363); one for tests with real programs, pyodbc, .NET, Excel and Access (#367); and one for tests with several threads (#364). None of them says that it must be done before 3.5.0 is final. The testing itself began at once. Two and a half hours after the second candidate, six issues reported what a run with pyodbc, LibreOffice, Excel, Access and the tool odbc-crusher had found in it, on Windows, against a Firebird 5 server over TCP (#386 to #391); they say of themselves that a machine ran the test. Less than six hours later 3.5.0-rc3 carried the fixes, and its notes ask for the same again. One of the six is still open, with one point of four left: the driver accepts a connection attribute that it does not know (#391). The two issues about tests stay open as well, because what they ask for is tests that run in the CI and a checklist for each release. Third, one decision is left open on purpose: a draft pull request makes UTF8 the character set of a connection that names none, and says of itself, “This changes behaviour, so it is a draft for the maintainers to decide on” (#359). What is not there is a date. Nobody has written when 3.5.0 will be final, how long the candidate should be tested, or who decides. The issue with the merge order for a second candidate was closed on 24 December with the words “All merges are done”. The user who had reported three of the September bugs wrote on the 23rd that his own tool still turns parameter arrays off for this driver: “That comes off when a release carries these fixes”; a prerelease now does. The account that published the three releases before these two, irodushka, took no part in them that the repository shows. This book’s reading is only this: what was missing on the 23rd was a tag; what was missing on the 25th was testing, and one test has since found six things, which a third candidate repairs; what is missing on the 26th is testing by someone other than the person who merges, and a decision about the default character set.',
  ['rc2', 'rc3', 'i386', 'i391', 'i312', 'i312done', 'i299thanks', 'p359', 'i363', 'i364', 'i367', 'p361', 'p327', 'p382', 'p360', 'p348', 'p330', 'p358', 'i287', 'p283bye', 'issuesOpen', 'pullsOpen'], [
    [440, s => s.cap('In the notes of rc2: seven changes that can affect a program').grid(15, 62, 600, [0, 196, 520], ['What', 'Before', 'No.'], [
      ['Reused connection handles', 'kept the user, password and database of the last connection', '#361'],
      ['SQLSetPos', 'reported success and did nothing', '#327'],
      ['Asynchronous execution', 'was accepted without any effect', '#382'],
      ['Octet lengths', 'were in characters, not in bytes', '#360'],
      ['Cancelled statements', 'gave S1008; now HY008, and HYT00 for a timeout', '#348'],
      ['A relative path in CLIENT', 'was not looked for beside the program', '#330'],
      ['Characters the character set lacks', 'were replaced; now refused with 22018', '#358']], { size: 16, pad: 9, marks: [D.ok, D.ok, D.ok, D.ok, D.ok, D.ok, D.ok] })],
    [382, s => s.cap('What was said about a final 3.5.0').tl(20, 60, [
      ['9 Apr', 'fdcastel: “v3.5: Release containing the new infrastructure and installers”', 'proposal', D.open],
      ['29 Jul', 'fdcastel: the priority is “to stabilize the currently open PRs for the final v3.5 release”', 'proposal', D.open],
      ['24 Dec', 'mariuz closes the merge order for “rc2”: “All merges are done”', 'comment', D.grey],
      ['24 Dec', 'fdcastel: “I don’t intend to continue working on this project”', 'comment', D.grey],
      ['26 Dec', 'The notes of rc3, like those of rc2: “Please test it with your programs”', 'release', D.ok]], { tw: 80, max: 372, size: 17, gap: 8, hmax: 104 })
      .t(24, 356, 'No stated plan and no date were found.', 18, { c: MUT, max: 590 }), 1],
  ]);

sheet('december', 'The future, 2: what is still open',
  'Two drawings. First, a table of seven things open on 26 December 2026: the draft pull request about UTF8 as the default character set, four of the new issues, about a real server over TCP, real programs, the skipped compliance tests and fb-cpp, and two older issues. Second, three plaques: sixty-six pull requests merged from 22 to 26 December, one pull request still open, and twenty-five issues open.',
  'One pull request was open when this book was read the fourth time; four days earlier there had been twenty-three. It is the draft about the default character set (#359). Of the four that were open on the 23rd, two were merged: the relative client library path by jabrugger (#330) and the wait timeout by NickNevzorov, which became the LOCKTIMEOUT keyword (#319). Two were closed on the 24th, both drafts by F.D.Castel from April: the repair of the wide-character code on Linux (#291), closed as done because #358 covers it, and the driver rebuilt on the fb-cpp library (#283), closed with the note that what can be done next was moved to the roadmap. Twenty-five issues are open, about twice as many as three days before, and that is not a sign of trouble: fourteen of them were written on 24 and 25 December by mariuz as lists of steps, each ending with a line that begins “Done when”. Five take over the tiers of the long plan: modern C++ (#353), smaller files (#354), fb-cpp as the database layer (#355), the skipped compliance tests (#356) and performance after batches (#357). Four are about tests: a real server over TCP (#363), several threads (#364), exported functions that no test calls (#366) and real programs (#367). Five are about ODBC 3.8 and asynchronous execution (#376 to #380). One more is what is left of the test of the second candidate (#391). The other ten are older: the long plan itself (#287), a crash report about the old driver 2.0.5 (#320), and eight from 2011 to 2025, six of them imported from the project’s earlier tracker, such as bulk inserts that store only the first row, of 2015 (#175). Two old ones were closed on 26 December, among them the report about Azure Data Factory, of 2020 (#200). Jorge Andrés Brugger’s fork, which its README calls a “community fork”, is where his thirteen pull requests came from; what else is in it, an Inno Setup installer in place of the MSI among it, is not a proposal to the project and this book does not treat it as one. About how December’s work was made: two of the merged branches have names beginning with “codex/”, and the thirty-nine pull requests by mariuz and his new issues end with the line “Generated with Claude Code”; the repository has no written policy on contributions made with AI help.',
  ['pullsOpen', 'issuesOpen', 'p359', 'p330', 'p319', 'p291', 'p291close', 'p283', 'p283close', 'i353', 'i354', 'i355', 'i356', 'i357', 'i363', 'i364', 'i366', 'i367', 'i376', 'i380', 'i391', 'i287', 'i320', 'i175', 'i200', 'forkJab', 'forkJabReadme', 'community'], [
    [410, s => s.cap('Open on 26 December 2026').grid(15, 62, 600, [0, 76, 190], ['No.', 'By', 'What it is'], [
      ['#359', 'mariuz', 'a draft: UTF8 when no CHARSET is given'],
      ['#363', 'mariuz', 'an issue: tests against a real server over TCP'],
      ['#367', 'mariuz', 'an issue: tests with pyodbc, .NET, Excel and Access'],
      ['#356', 'mariuz', 'an issue: the skipped compliance tests, about 200'],
      ['#355', 'mariuz', 'an issue: fb-cpp as the database layer'],
      ['#287', 'fdcastel', 'an issue: the long plan, in thirteen tiers'],
      ['#320', 'a user', 'an issue: a crash in the old driver, 2.0.5']], { size: 16, pad: 9, marks: [D.open, D.plan, D.plan, D.plan, D.plan, D.grey, D.grey] })],
    [412, s => {
      s.cap('Five days in numbers');
      [['66', 'pull requests merged', '22 to 26 December, all by mariuz', D.drv], ['1', 'pull request still open', 'a draft; 23 were open on 22 December', D.open], ['25', 'issues open', '14 of them written on 24 and 25 December', D.plan]].forEach(([n, t, d, c], i) => {
        const x = 20 + i * 200;
        s.a(shadow(x + 95, 262, 86, 5) + R(x, 66, 190, 192, '#fbf4e3', 5) + R(x, 66, 190, 12, c, 3));
        s.t(x + 95, 142, n, 58, A);
        K.wrap(t, 18, 170).forEach((l, k) => s.t(x + 95, 176 + k * 21, l, 18, { ...A, max: 180 }));
        K.wrap(d, 15, 170).forEach((l, k) => s.t(x + 95, 226 + k * 18, l, 15, { ...A, c: MUT, max: 180 }));
      });
      s.t(24, 306, 'GitHub records no approving review on any of the sixty-six.', 18, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('plan', 'The future, 3: the long plan',
  'Two drawings. First, four plaques in a row for the releases suggested in April 2026: 3.5 for infrastructure and installers, 3.6 for high priority fixes, 4.x for the rest of the plan, and 5.x built on the fb-cpp library; all four marked as an open proposal. Second, a table of seven items of the plan and where each stood on 25 December: the wide-character code and batches for parameter arrays merged, ODBC 3.8 reported, UTF8 as the default an open draft, and the SQL states, the newer data types and fb-cpp in open issues.',
  'There is a long plan, and in December it changed hands. Issue #287, “[EPIC] vNext Migration Plan”, was opened by F.D.Castel on 6 April and last edited on 18 April. It sorts everything he would change into thirteen tiers and marks every task “OPEN”. The first tiers are safety and conformance: guards against null handles, the wide-character code on Linux, a proper mapping from Firebird errors to SQL states. Then features: INT128, DECFLOAT and time zone types in the type list; ODBC 3.8; query timeout and cancel; UTF8 as the default character set; Firebird’s batch interface for parameter arrays. Then cleaning, and as the last tier the replacement of the driver’s lower layer with fb-cpp, a C++ library by Adriano dos Santos Fernandes. On 9 April the author suggested release names for the stages: 3.5, 3.6, 4.x and 5.x; no maintainer answered in the thread. Four days of December did part of it, out of order. The wide-character code: merged (#358). Query timeout and cancel: merged (#348). The batch interface for parameter arrays: merged (#351). The version “03.80”: reported, with most of ODBC 3.8 still to do (#369). UTF8 as the default: an open draft (#359). The newer data types: an open issue (#378). Then, on 24 December, the author of the plan wrote that he does not intend to continue working on the project, that the fb-cpp version “was always meant to be an aspirational goal” and “never intended to be merged as-is”, and that others should “cherry-pick anything you find useful and discard the rest”. mariuz closed that draft the same day, and his five new issues name the tiers they take over: #356 for tiers 1 to 5 and 7, #353 for 6 and 11, #357 for 8, #354 for 9 to 12 and #355 for 13. The one about fb-cpp begins with what must be decided first, among it that fb-cpp needs C++20 where the driver uses C++17, and whether distributed transactions on Windows are kept. So the plan is no longer one person’s proposal waiting for an answer: it is a set of open issues written by the person who now merges, and this book marks those as a stated plan. It has no dates, no milestones and no release names of its own; the repository’s Discussions are switched off; and nobody else with the right to merge has commented on it. Here too the reader should remember that its author is the publisher of this book.',
  ['i287', 'i287plan', 'i287jul', 'p283', 'p283bye', 'p283close', 'p358', 'p348', 'p351', 'p369', 'p359', 'i378', 'i353', 'i354', 'i355', 'i356', 'i357', 'i380', 'fbcpp', 'milestones', 'apiRepo'], [
    [330, s => {
      s.cap('Open proposal: release names suggested on 9 April 2026');
      [['3.5', 'the new infrastructure and installers'], ['3.6', 'tiers 1 and 2: high priority fixes'], ['4.x', 'the rest, up to tier 12'], ['5.x', 'tier 13 on: built on fb-cpp']].forEach(([v, d], i) => {
        const x = 20 + i * 150;
        s.a(shadow(x + 70, 246, 62, 5) + R(x, 66, 140, 176, '#fbf4e3', 5) + R(x, 66, 140, 12, D.open, 3));
        s.t(x + 70, 136, v, 46, A);
        K.wrap(d, 17, 124).forEach((l, k) => s.t(x + 70, 172 + k * 21, l, 17, { ...A, c: MUT, max: 134 }));
        if (i < 3) s.arr(x + 142, 154, x + 148, 154);
      });
      s.t(24, 290, 'Suggested by the plan’s author, who has since written that he will not continue.', 17, { c: MUT, max: 590 });
    }],
    [492, s => s.cap('Seven items of issue #287, and where they stand').grid(15, 62, 600, [0, 210], ['Item', 'On 25 December 2026'], [
      ['Wide characters on Linux', 'merged: one converter, UTF-16 on every platform (#358)'],
      ['SQL states', 'open: part of the issue about compliance (#356)'],
      ['Newer data types', 'open: an issue about C types of the driver’s own (#378)'],
      ['ODBC 3.8', '“03.80” is reported (#369); four issues are open'],
      ['Character set', 'UTF8 as the default: an open draft (#359)'],
      ['Parameter arrays', 'merged: one batch, with Firebird 4 and later (#351)'],
      ['fb-cpp', 'draft #283 closed; an issue lists what to decide first (#355)']], { size: 17, pad: 10, marks: [D.ok, D.plan, D.plan, D.ok, D.open, D.ok, D.plan] })
      .t(24, 458, 'No dates and no milestones. Asynchronous execution has an issue of its own (#380).', 16, { c: MUT, max: 590 }), 1],
  ]);

sheet('fb6', 'The future, 4: Firebird 6',
  'Two drawings. First, three plaques for the Firebird 6 roadmap as updated in October 2026: alpha in the fourth quarter of 2026, in progress; beta in the second quarter of 2027; final in the fourth quarter of 2027; marked as a stated plan of the Firebird Project, with the official Firebird logo beside them. Second, a table of five Firebird 6 changes and what the driver has for each today: schemas, the search path, protocol 20, the larger minimum page size, and statements with parameters, fixed on 24 December.',
  'One part of the driver’s future has dates, and they are not the driver’s. The Firebird Project’s roadmap, last updated in October 2026, plans Firebird 6.0 as: alpha in the fourth quarter of 2026, “in progress”; beta in the second quarter of 2027; final release in the fourth quarter of 2027. That is a stated plan, for the server. On 22 December there was no Firebird 6 tag or release on GitHub; the master branch called itself 6.0.0.2611, “Firebird 6.0 Initial”. The change in Firebird 6 that an ODBC driver cannot ignore is SQL schemas, marked completed on the roadmap. Their documentation says that schemas “are not an optional feature”: every Firebird 6 database has at least a SYSTEM schema, names are found through a search path that is “PUBLIC, SYSTEM” by default and can be set at connection time, and tools that read metadata should use the new schema columns. ODBC has a place for all of this: the schema argument and column of SQLTables, SQLColumns and the other catalog functions, and the SQL_SCHEMA_USAGE item. What the driver has there today is from an older idea. It reports no schema support; when it fills the schema column, it puts the owner of the table in it; the USESCHEMA keyword governs that. A search of the issues and pull requests finds no mention of Firebird 6 schemas. What December did for Firebird 6 is practical. The CI runs the tests against snapshots of Firebird 6 on six of its targets, and until 24 December tests were skipped there with the note “Broken on Firebird 6 (parameterized query incompatibility - TODO: fix)”, 88 of them at the end. Pull request #349 found the cause: when the driver had to change the type or length of a parameter it set a bit of the old API that means “can be NULL”; Firebird 3 to 5 ignore that bit and Firebird 6 refuses the type. The bit was removed, and the note and its 88 uses with it. The notes of 3.5.0-rc2 say that it was tested with “the development version of Firebird 6”. The new protocol version 20 is fbclient’s business, not the driver’s. This book’s reading, and no more than that: the driver now passes its own tests on Firebird 6, and the owner-as-schema convention will still meet real schemas when Firebird 6 arrives; nothing in the repository yet says how.',
  ['fbroadmap', 'fbbuildno', 'fbreleases', 'fbschemas', 'fbprotocol', 'tablesRs', 'metaData', 'connCpp', 'infoItems', 'readme', 'p349', 'rc2', 'buildYml', 'i287', 'searchFb6'], [
    [330, s => {
      s.cap('Stated plan of the Firebird Project, for the server (October 2026)');
      [['Alpha', 'Q4 2026', 'in progress'], ['Beta', 'Q2 2027', 'planned'], ['Final', 'Q4 2027', 'planned']].forEach(([t, q, d], i) => {
        const x = 20 + i * 150;
        s.a(shadow(x + 70, 236, 62, 5) + R(x, 66, 140, 166, '#fbf4e3', 5) + R(x, 66, 140, 12, D.plan, 3));
        s.t(x + 70, 116, t, 24, A).t(x + 70, 160, q, 30, A).t(x + 70, 196, d, 17, { ...A, c: MUT });
        if (i < 2) s.arr(x + 142, 150, x + 148, 150);
      });
      s.logo('fb', 482, 82, 126);
      s.t(24, 282, 'No Firebird 6 release or tag on 22 December 2026; master is 6.0.0.2611.', 17, { c: MUT, max: 590 });
      s.t(24, 306, 'The driver has no plan of its own tied to these dates.', 17, { c: MUT, max: 590 });
    }],
    [492, s => s.cap('Firebird 6 changes, and the driver on 25 December 2026').grid(15, 62, 600, [0, 180], ['In Firebird 6', 'In the driver today'], [
      ['SQL schemas, not optional', 'no mention in issues or pull requests; the schema column holds the owner'],
      ['Search path', 'no connection keyword for it'],
      ['Protocol version 20', 'handled by fbclient, not by the driver'],
      ['Minimum page size 8192', 'the README still lists 4096 for PAGESIZE'],
      ['Parameterized queries', 'fixed on 24 December (#349); the 88 skips are gone']], { size: 17, pad: 11, marks: [D.read, D.read, D.fb, D.read, D.ok] })
      .t(24, 414, 'Grey marks: this book’s reading of two sources side by side, not a plan.', 16, { c: MUT, max: 590 })
      .t(24, 440, 'The CI tests against Firebird 6 snapshots on six of its targets.', 16, { c: MUT, max: 590 }), 1],
  ]);
};
