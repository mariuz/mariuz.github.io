// Firebird ODBC in 2026, pages 16 to 19, the future: the queue for a second candidate, the December pull requests,
// the long plan, and Firebird 6. Every item is marked: stated plan, open proposal, or this book's reading.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo }) => {

sheet('queue', 'The future, 1: the queue is merged',
  'Two drawings. First, a table of the thirteen pull requests that were proposed for a second release candidate and merged on 23 December, sorted into six subjects: parameter arrays, block cursors, descriptors and attributes, parameter rebinding, GUID parameters, and numbers bound to text; the whole table is marked as merged. Second, a dated list of five statements about the final release, from April to December 2026, none of them a date.',
  'On 22 December the nearest future was a queue. Thirteen pull requests by F.D.Castel had waited since September; they fix bugs in the corners of ODBC that bulk tools use: arrays of parameters, fetching many rows at once, the descriptors that say what a column is. Several of the bugs were of the worst kind, where the driver reports success and stores wrong data: with a column-wise parameter array every row received the first value (#299); a number bound after a null was written as null (#300); of 500 rows sent through a stored procedure, 11 were stored (#292, found through DuckDB’s ODBC scanner). On 7 September their author had opened an issue titled “Suggested merge order for rc2”, with the sentence “All thirteen are green on the full matrix”. On the evening of 22 December mariuz answered in it: “I reviewed all thirteen PRs and commented on each”; he had merged them in the listed order on his own machine and run the tests on Firebird 5.0.4, also under Valgrind, and reported a regression in one and smaller points in others. On 23 December, between 05:41 and 06:30 UTC, he merged all thirteen, after adding changes to some of the branches. The user who had reported three of the bugs wrote the same morning that all three reports are closed, and that his own tool still turns parameter arrays off for this driver: “That comes off when a release carries these fixes”. That is where the future begins now. The fixes are on master; the latest candidate is still 3.5.0-rc1 of April, which has none of them; the issue about the merge order is still open; and nobody has written when a second candidate or a final 3.5.0 will be made. The account that published every release so far, irodushka, last commented on any of these pull requests on 29 May. This book’s reading is only this: what was missing for a release on the 22nd was a merge, and what is missing on the 23rd is a tag and someone to push it.',
  ['i312', 'i312review', 'i299thanks', 'i312build', 'i287', 'p296', 'p296iro', 'p292', 'p302', 'p303', 'p304', 'p305', 'p308', 'p310', 'p311', 'p313', 'p314', 'p315', 'p317', 'i299', 'i300', 'i301', 'duckdb161', 'forkFd', 'pullsOpen'], [
    [440, s => s.cap('Merged on 23 December: the thirteen pull requests of issue #312').grid(15, 62, 600, [0, 180, 400], ['Subject', 'What was wrong', 'Pull requests'], [
      ['Parameter arrays', 'every row gets the first value; ignored rows; row counts; a crash after an error', '#308, #310, #311, #313'],
      ['Block cursors', 'rows-fetched pointers lost; bind offset; keyset size', '#303, #305, #315, #314'],
      ['Descriptors', 'attributes cannot be read back; empty records', '#304, #317'],
      ['Rebinding', 'a number sent as NULL after a text bind', '#302'],
      ['GUID parameters', 'corrupted on the wire', '#296'],
      ['Numbers to text', 'rows silently lost through a procedure', '#292']], { size: 16, pad: 9, marks: [D.drv, D.drv, D.drv, D.drv, D.drv, D.drv] })],
    [382, s => s.cap('What was said about a final 3.5.0').tl(20, 60, [
      ['9 Apr', 'fdcastel: “v3.5: Release containing the new infrastructure and installers”', 'proposal', D.open],
      ['29 Jul', 'fdcastel: the priority is “to stabilize the currently open PRs for the final v3.5 release”', 'proposal', D.open],
      ['7 Sep', 'fdcastel: a merge order for “rc2”; an unofficial build in his fork', 'proposal', D.open],
      ['22 Dec', 'mariuz: “I reviewed all thirteen PRs and commented on each”', 'review', D.grey],
      ['23 Dec', 'A user: his tool waits until “a release carries these fixes”', 'comment', D.grey]], { tw: 80, max: 372, size: 17, gap: 8, hmax: 104 })
      .t(24, 356, 'No stated plan and no date were found.', 18, { c: MUT, max: 590 }), 1],
  ]);

sheet('december', 'The future, 2: what is still open',
  'Two drawings. First, a table of what was open on 23 December 2026: four pull requests, about the client library path, a wait timeout, the wide-character code on Linux and the rebuild on fb-cpp, and three issues of 2026. Second, three plaques: nine pull requests sent by jabrugger, thirty merged on 22 and 23 December, and four still open.',
  'Four pull requests were open when this book was read again; a day earlier there had been twenty-three. The December wave first. Jorge Andrés Brugger, jabrugger on GitHub, created a fork of the driver on 20 December. Its README calls it a “community fork” and says it “is not an official Firebird Foundation release”. Two days later that fork was 91 commits ahead of master, with an audit of how the driver keeps the promises of the ODBC interface, tests run on Firebird 3.0.14, 4.0.7 and 5.0.4, and many fixes to memory handling. Nine pieces of it were sent upstream as pull requests; eight are merged and are on an earlier page. The ninth is open (#330). It began as a refusal of relative paths in the CLIENT keyword, marked by its author in bold: “This is a behavior change”; on 23 December its title was changed, and it now proposes to look for a relative client library path next to the application and to load two Windows helper libraries by their full system path. The second open proposal is older: “Wait timeout for FB3+” by NickNevzorov, of 12 September (#319). The other two are drafts by F.D.Castel from April: the repair of the wide-character code on Linux (#291), and the driver rebuilt on the fb-cpp library, which says of itself “DOT NOT MERGE - RFC ONLY” (#283); the next page comes back to both. Three issues of 2026 are open too: the long plan (#287), the merge order for a second candidate (#312) and a crash report about the old driver, 2.0.5 (#320). What is in jabrugger’s fork and was not sent upstream, an Inno Setup installer in place of the MSI among it, is not a proposal to the project and this book does not treat it as one. About how December’s work was made: two of the merged branches have names beginning with “codex/”, and the nine pull requests by mariuz end with the line “Generated with Claude Code”; the repository has no written policy on contributions made with AI help.',
  ['pullsOpen', 'p330', 'p319', 'p291', 'p283', 'i287', 'i312', 'i320', 'issuesOpen', 'p322', 'p326', 'p331', 'p332', 'p340', 'forkJab', 'forkJabReadme', 'community'], [
    [410, s => s.cap('Open on 23 December 2026').grid(15, 62, 600, [0, 76, 190], ['No.', 'By', 'What it is'], [
      ['#330', 'jabrugger', 'a relative CLIENT path is looked for beside the program'],
      ['#319', 'NickNevzorov', 'a wait timeout for Firebird 3 and later'],
      ['#291', 'fdcastel', 'a draft: the wide-character code on Linux'],
      ['#283', 'fdcastel', 'a draft, “RFC only”: the driver rebuilt on fb-cpp'],
      ['#287', 'fdcastel', 'an issue: the long plan, in thirteen tiers'],
      ['#312', 'fdcastel', 'an issue: the merge order for “rc2”, all of it merged'],
      ['#320', 'a user', 'an issue: a crash in the old driver, 2.0.5']], { size: 16, pad: 9, marks: [D.open, D.open, D.open, D.open, D.grey, D.grey, D.grey] })],
    [412, s => {
      s.cap('Four days in numbers');
      [['9', 'pull requests sent upstream', 'by jabrugger, 21 and 22 December', D.open], ['30', 'merged on 22 and 23 December', 'by mariuz; nine were his own', D.drv], ['4', 'pull requests still open', 'on 23 December; 23 a day earlier', D.open]].forEach(([n, t, d, c], i) => {
        const x = 20 + i * 200;
        s.a(shadow(x + 95, 262, 86, 5) + R(x, 66, 190, 192, '#fbf4e3', 5) + R(x, 66, 190, 12, c, 3));
        s.t(x + 95, 142, n, 58, A);
        K.wrap(t, 18, 170).forEach((l, k) => s.t(x + 95, 176 + k * 21, l, 18, { ...A, max: 180 }));
        K.wrap(d, 15, 170).forEach((l, k) => s.t(x + 95, 226 + k * 18, l, 15, { ...A, c: MUT, max: 180 }));
      });
      s.t(24, 306, 'GitHub records no approving review on any of the thirty.', 18, { c: MUT, max: 590 });
    }, 1],
  ]);

sheet('plan', 'The future, 3: the long plan',
  'Two drawings. First, four plaques in a row for the releases suggested in April 2026: 3.5 for infrastructure and installers, 3.6 for high priority fixes, 4.x for the rest of the plan, and 5.x built on the fb-cpp library; all four marked as an open proposal. Second, a table of seven items of the plan: the wide-character code on Linux, the SQL states, the newer data types in the type list, ODBC 3.8, UTF8 as the default character set, batches for parameter arrays, and the move to fb-cpp.',
  'There is a long plan, and it is one person’s proposal. Issue #287, “[EPIC] vNext Migration Plan”, was opened by F.D.Castel on 6 April and last edited on 18 April. It sorts everything he would change into thirteen tiers and marks every task “OPEN”. The first tiers are safety and conformance: guards against null handles, the wide-character code on Linux, a proper mapping from Firebird errors to SQL states, a corrected SQL_SCHEMA_USAGE. Then features: INT128, DECFLOAT and time zone types in the type list; ODBC 3.8, with the reported version changed from “03.51” to “03.80”; query timeout and cancel; UTF8 as the default character set; Firebird’s batch interface for parameter arrays. Then cleaning: dead code, a src folder, the removal of the translated dialogs. The last tier is “Future — fb-cpp Adoption”: replacing the driver’s lower layer with fb-cpp, a C++ library by Adriano dos Santos Fernandes. A draft pull request (#283) shows that end state in 115 commits and says in its title line “DOT NOT MERGE - RFC ONLY”; it admits that it still lacks the ODBC escape sequences and the Windows setup dialog, which it calls “acknowledged mistakes”. Those two were the objections when the first version of this work was reviewed in February: “support for escape sequences is required”, wrote Mark Rotteveel, and of the dialog, “it should remain in place”. On 9 April the author suggested release names for the stages: 3.5, 3.6, 4.x and 5.x. He asked the maintainer to review the suggestion; the thread holds no answer. On 29 July he wrote that the plan “is targeted for v4” and that it would “probably be a few months” before he could give it much time again. The repository has no milestones, and its Discussions are switched off. So: a detailed open proposal, no stated plan, no dates.',
  ['i287', 'i287plan', 'i287jul', 'p283', 'p275', 'p291', 'fbcpp', 'milestones', 'apiRepo', 'i271'], [
    [330, s => {
      s.cap('Open proposal: release names suggested on 9 April 2026');
      [['3.5', 'the new infrastructure and installers'], ['3.6', 'tiers 1 and 2: high priority fixes'], ['4.x', 'the rest, up to tier 12'], ['5.x', 'tier 13 on: built on fb-cpp']].forEach(([v, d], i) => {
        const x = 20 + i * 150;
        s.a(shadow(x + 70, 246, 62, 5) + R(x, 66, 140, 176, '#fbf4e3', 5) + R(x, 66, 140, 12, D.open, 3));
        s.t(x + 70, 136, v, 46, A);
        K.wrap(d, 17, 124).forEach((l, k) => s.t(x + 70, 172 + k * 21, l, 17, { ...A, c: MUT, max: 134 }));
        if (i < 3) s.arr(x + 142, 154, x + 148, 154);
      });
      s.t(24, 290, 'Suggested by the plan’s author; no answer from a maintainer in the thread.', 17, { c: MUT, max: 590 });
    }],
    [492, s => s.cap('Open proposal: seven items of issue #287').grid(15, 62, 600, [0, 210], ['Item', 'What the plan says'], [
      ['Wide characters on Linux', 'tier 1b; a draft exists, with changes requested (#291)'],
      ['SQL states', 'tier 2: map Firebird errors properly; fix SQL_SCHEMA_USAGE'],
      ['Newer data types', 'tier 3: INT128, DECFLOAT and time zones in the type list'],
      ['ODBC 3.8', 'tier 5: report “03.80” instead of “03.51”'],
      ['Character set', 'tier 9: UTF8 as the default'],
      ['Parameter arrays', 'tier 10: use Firebird’s batch interface'],
      ['fb-cpp', 'tier 13: a new lower layer; draft #283, “RFC only”']], { size: 17, pad: 10, marks: [D.open, D.open, D.open, D.open, D.open, D.open, D.open] })
      .t(24, 458, 'Left out by the plan: distributed transactions, true asynchronous execution.', 16, { c: MUT, max: 590 }), 1],
  ]);

sheet('fb6', 'The future, 4: Firebird 6',
  'Two drawings. First, three plaques for the Firebird 6 roadmap as updated in October 2026: alpha in the fourth quarter of 2026, in progress; beta in the second quarter of 2027; final in the fourth quarter of 2027; marked as a stated plan of the Firebird Project, with the official Firebird logo beside them. Second, a table of five Firebird 6 changes and what the driver has for each today: schemas, the search path, protocol 20, the larger minimum page size, and the tests skipped on Firebird 6.',
  'One part of the driver’s future has dates, and they are not the driver’s. The Firebird Project’s roadmap, last updated in October 2026, plans Firebird 6.0 as: alpha in the fourth quarter of 2026, “in progress”; beta in the second quarter of 2027; final release in the fourth quarter of 2027. That is a stated plan, for the server. On 22 December there was no Firebird 6 tag or release on GitHub; the master branch calls itself 6.0.0.2611, “Firebird 6.0 Initial”. The change in Firebird 6 that an ODBC driver cannot ignore is SQL schemas, marked completed on the roadmap. Their documentation says that schemas “are not an optional feature”: every Firebird 6 database has at least a SYSTEM schema, names are found through a search path that is “PUBLIC, SYSTEM” by default and can be set at connection time, and tools that read metadata should use the new schema columns. ODBC has a place for all of this: the schema argument and column of SQLTables, SQLColumns and the other catalog functions, and the SQL_SCHEMA_USAGE item. What the driver has there today is from an older idea. It reports no schema support; when it fills the schema column, it puts the owner of the table in it; the USESCHEMA keyword governs that. A search of the source, the issues and the pull requests finds no mention of Firebird 6 schemas and no issue about supporting Firebird 6. What it does find is practical: the CI already runs the tests against snapshots of Firebird 6, and tests are skipped there with the note “Broken on Firebird 6 (parameterized query incompatibility - TODO: fix)”: 19 of them on 22 December, 89 after the merges of the 23rd, most of the new ones about parameter conversions, parameter arrays and data sent at execution. The new protocol version 20 is fbclient’s business, not the driver’s. This book’s reading, and no more than that: the owner-as-schema convention will meet real schemas when Firebird 6 arrives, and nothing in the repository yet says how.',
  ['fbroadmap', 'fbbuildno', 'fbreleases', 'fbschemas', 'fbprotocol', 'tablesRs', 'metaData', 'connCpp', 'infoItems', 'readme', 'testHelpers', 'buildYml', 'i287', 'c021440f', 'searchFb6'], [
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
    [492, s => s.cap('Firebird 6 changes, and the driver on 23 December 2026').grid(15, 62, 600, [0, 180], ['In Firebird 6', 'In the driver today'], [
      ['SQL schemas, not optional', 'no mention in source, issues or pull requests; the schema column holds the owner'],
      ['Search path', 'no connection keyword for it'],
      ['Protocol version 20', 'handled by fbclient, not by the driver'],
      ['Minimum page size 8192', 'the README still lists 4096 for PAGESIZE'],
      ['Parameterized queries', '89 tests skipped on Firebird 6: “TODO: fix”']], { size: 17, pad: 11, marks: [D.read, D.read, D.fb, D.read, D.open] })
      .t(24, 414, 'Grey marks: this book’s reading of two sources side by side, not a plan.', 16, { c: MUT, max: 590 })
      .t(24, 440, 'The CI tests against Firebird 6 snapshots on all five of its targets.', 16, { c: MUT, max: 590 }), 1],
  ]);
};
