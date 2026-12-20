// FlameRobin in 2026, pages 1 to 8: how to read, what it is, its history, the year, the numbers, the versions, the engine layer, Firebird 4 and 5.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo, IMG }) => {

page('about', 'How to read this book',
  'The two logos side by side: FlameRobin’s red bird with a black head and a yellow flame, and Firebird’s orange phoenix in a ring. Under them a legend of four coloured marks: red for FlameRobin, orange for Firebird, green for released or done, amber for open.',
  'FlameRobin is a desktop program for looking after Firebird databases: it shows the tables, views, procedures and users of a database as a tree, runs SQL, edits data in a grid and starts backups. Its source is one repository, mariuz/flamerobin on GitHub. This book covers what happened there in 2026. Every date, version and number was read on 20 December 2026 from the GitHub API and from a clone of the repository, with master at commit c67beded, the commit of release 26.12.14; nothing is from memory. “Released” means a release on GitHub. “Open” means an issue or pull request that was still open that day, which is not a promise. Descriptions of features come from the project’s own What’s New file and README; this book did not install and test each of them. The two logos are the projects’ own files, shown unchanged: FlameRobin’s from its repository, under the same Expat (MIT) licence as the program, and Firebird’s from firebirdsql.org. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo. This is an independent page published by the maintainer of the repository on a personal site; it is not an official publication of the FlameRobin project or of the Firebird Project, and the summaries were written with the help of an AI model (Claude) and checked against the sources linked under each page.',
  ['repo', 'readme', 'whatsnew', 'site', 'frlogo', 'rescopy', 'fblogos', 'fbbrand', 'logosrc', 'fbsql'], () => {
    const L = [['FlameRobin', 'the program, its releases and its repository', D.fr], ['Firebird', 'the database it administers, versions 2.5 to 6', D.fb], ['Released or done', 'in a release on GitHub, or merged on master', D.ok], ['Open', 'an issue or pull request not yet decided', D.open]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 330, 280, 150, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 560 + i * 84, 24, 4) + el(112, 530 + i * 84, 25, 25, c) + el(112, 530 + i * 84, 19, 19, tone(c, .22)) + (i === 2 ? at(101, 532 + i * 84, .8, check('#fff')) : '')).join('') + '</g>' +
      logo('fr', 150, 190, 200) + logo('fb', 370, 205, 180) +
      T(350, 120, 'How to read this book', 40, A) + T(227, 426, 'FlameRobin', 26, A) + T(227, 452, 'the administration tool', 18, { ...A, c: MUT }) + T(460, 426, 'Firebird', 26, A) + T(460, 452, 'the database', 18, { ...A, c: MUT }) +
      L.map(([t, d], i) => T(158, 527 + i * 84, t, 28, { max: 470 }) + T(158, 552 + i * 84, d, 19, { c: MUT, max: 505 })).join('') +
      T(70, 868, 'Read on 20 December 2026, master at commit c67beded.', 20) + T(70, 896, 'Both logos are the projects’ own files, shown unchanged.', 18, { c: MUT }) + T(70, 920, 'An independent page; summaries made with AI help.', 18, { c: MUT });
  });

/* ---------- what it is ---------- */
sheet('what', 'What FlameRobin is',
  'Two drawings. First, a sketch of the program’s window: on the left a tree with a server, a database and its tables, views, procedures, triggers and sequences; on the right an SQL editor with a line of SQL, and under it a data grid. Second, a small table of facts: the language and toolkit, the licence, the platforms, the Firebird versions and the two dates the repository starts with.',
  'FlameRobin describes itself in one sentence: a database administration tool for Firebird, meant to be lightweight, cross-platform and dependent only on other open-source software. It is a native desktop program written in C++ on the wxWidgets toolkit, so the same source builds for Windows, Linux and macOS. Its main window is a tree: registered servers, their databases, and under each database its tables, views, procedures, functions, packages, triggers, sequences, domains, roles and users. From the tree one opens property pages, which show an object and its SQL, an SQL editor with highlighting and completion, and a data grid in which the result of a query can be read, edited and exported. Backup, restore, user management and server maintenance go through Firebird’s Services API. The README names six developers over the years, Milan Babuskov, Nando Dessena, Michael Hieke, Gregory Sapunkov, Bart Bakker and Marius Popa, and two non-coding contributors, Alex Stanciu and Barbara Del Vecchio. The licence is MIT. The README says the program supports Firebird 2.5, 3.0, 4.0, 5.0 and 6.0; a fix in October 2026 also restored connecting to Firebird 1.5 and 2.0 databases.',
  ['repo', 'readme', 'license', 'site', 'build', 'r26100'], [
    [440, s => {
      s.cap('The window, in a sketch');
      s.a(shadow(315, 424, 280, 6) + R(20, 60, 590, 362, '#fffdf4', 4) + R(20, 60, 590, 30, '#d8cdb4', 4) + line('M208 90V422', 1.6, '#b9ad94') + line('M208 262H610', 1.6, '#b9ad94'));
      s.t(34, 81, 'FlameRobin', 17, { c: '#4a3a34' }).logo('fr', 578, 63, 24);
      [['Server', 0, D.grey], ['Database', 1, D.fb], ['Tables', 2, D.eng], ['Views', 2, D.eng], ['Procedures', 2, D.eng], ['Triggers', 2, D.eng], ['Sequences', 2, D.eng], ['Domains', 2, D.eng], ['Roles and users', 2, D.eng]].forEach(([t, d, c], i) => {
        s.a(R(32 + d * 16, 104 + i * 34, 12, 12, c, 2)).t(52 + d * 16, 116 + i * 34, t, 18, { max: 150 - d * 16 });
      });
      s.t(222, 116, 'SQL editor', 19, { c: MUT }).t(222, 152, 'select first 10 * from employee', 20, { c: CODE }).t(222, 180, 'order by hire_date desc;', 20, { c: CODE });
      s.tag(222, 208, 104, 'Execute', D.ok, { h: 30, size: 17 }).tag(336, 208, 104, 'Commit', D.eng, { h: 30, size: 17 }).tag(450, 208, 104, 'Cancel', D.red, { h: 30, size: 17 });
      s.t(222, 288, 'Data grid', 19, { c: MUT });
      s.a(R(222, 300, 374, 108, '#fbf4e3', 2) + R(222, 300, 374, 26, '#e9dcc0', 2) + [0, 1, 2].map(i => line(`M224 ${352 + i * 27}H594`, 1, '#cfc3a8')).join('') + line('M316 302V406M446 302V406', 1, '#cfc3a8'));
      s.t(232, 319, 'EMP_NO', 15, { c: '#8a4a2a' }).t(326, 319, 'FULL_NAME', 15, { c: '#8a4a2a' }).t(456, 319, 'HIRE_DATE', 15, { c: '#8a4a2a' });
    }],
    [382, s => s.cap('In short').grid(15, 62, 600, [0, 190], ['', 'mariuz/flamerobin'], [
      ['Written in', 'C++20, on the wxWidgets toolkit'],
      ['Licence', 'MIT'],
      ['Runs on', 'Windows, Linux and macOS'],
      ['Works with', 'Firebird 2.5, 3, 4, 5 and 6, by the README'],
      ['First commit', '22 November 2004'],
      ['On GitHub since', '18 November 2015'],
      ['Home page', 'flamerobin.org']], { size: 18, pad: 10 }), 1],
  ]);

sheet('history', 'Twenty-one years before 1.0',
  'Two drawings. First, a dated list from November 2004 to April 2025: the first commit, the oldest tag, tags 0.9.0 and 0.9.2, the move to GitHub, the first snapshot published as a GitHub release, and the only release of 2025. Second, a bar chart of commits in seven periods, with 2026 as long as the first five years together.',
  'The history is read from the repository itself, which carries the old history with it. The first commit is dated 22 November 2004, an “Initial revision” by Michael Hieke. The oldest tag that survives is 0.2.5 of 1 June 2005; the What’s New file also describes a 0.2.0, whose date this book could not confirm. The busiest early years were 2005 and 2006, with 718 and 485 commits. Tags 0.9.0 and 0.9.2 follow in September 2008 and April 2009, and then the tags stop for seven years, although commits continue. The project lived on SourceForge; the repository on GitHub was created on 18 November 2015, and the old home page still links to SourceForge. From 2016 the versions are snapshots, 0.9.3.1 and upwards, and the first one published as a GitHub release is 0.9.3.2 of 10 August 2020. Between 2020 and 2025 there were 23 such releases, all marked as prereleases, the last of them 0.9.14 on 15 April 2025. The whole of 2024 and 2025 saw 62 commits. That is the quiet project this year starts from.',
  ['cmFirst', 'tags', 'releases', 'whatsnew', 'site', 'graph'], [
    [446, s => s.cap('From the first commit to the last snapshot').tl(20, 60, [
      ['Nov 2004', 'The first commit in the repository: “Initial revision”, by Michael Hieke', '8153b493'],
      ['Jun 2005', 'Tag 0.2.5, the oldest tag that survives', 'tag'],
      ['Sep 2008', 'Tag 0.9.0', 'tag'],
      ['Apr 2009', 'Tag 0.9.2, the last before a gap of seven years in the tags', 'tag'],
      ['Nov 2015', 'The repository is created on GitHub; the project had lived on SourceForge', 'GitHub', D.eng],
      ['Aug 2020', 'Snapshot 0.9.3.2, the first published as a GitHub release', 'release', D.ok],
      ['Apr 2025', 'Snapshot 0.9.14, the only release of 2025', 'release', D.ok]], { tw: 100, max: 388, c: D.fr, gap: 12 })],
    [376, s => s.cap('Commits in the repository, by period').bars(24, 64, [['2004 to 2008', 1754, '1,754'], ['2009 to 2015', 609, '609'], ['2016 to 2019', 54, '54'], ['2020 to 2023', 638, '638'], ['2024', 22, '22'], ['2025', 40, '40'], ['2026, to 20 December', 1317, '1,317', D.fr]], { lw: 190, bw: 300, step: 34, size: 18, bh: 18, c: D.grey })
      .t(24, 334, '4,434 commits in all, counted by author date on 20 December 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the year ---------- */
sheet('year', '2026 in dates',
  'Two dated lists. The first runs from 16 January to 26 July 2026: a snapshot, macOS in the CI, version 1.0.0, the first calendar version, dark mode and the new engine layer, an MCP server, and the release that closes the roadmap. The second runs from 10 August to 20 December: the old library removed, a background data grid, a Linux installer, the benchmark, background queries, the return of an original developer, tabs and dockable panes.',
  'The year begins slowly: nine commits in January, none in February. On 12 March comes snapshot 0.9.15, and within days the build is moved to newer systems and macOS joins the automated builds. On 23 and 24 April two releases follow each other: 0.9.16, and then FlameRobin 1.0.0, the first version without a leading zero. Two days later the numbering changes again, to year.month.number, with 26.4.0. From there the pace is a release every few days. Late April and May replace the database library underneath the program; June rebuilds the property pages on a web view and adds an MCP server; July brings the Firebird 6 objects and a release, 26.7.7, that declares the roadmap complete. August removes the old library for good. The autumn is about what users notice: a data grid that fetches in the background, an installer for any Linux, a benchmark written by a contributor, queries that run on their own thread and can be cancelled. In November Michael Hieke, who made the first commit in 2004, starts sending pull requests again. December ends with tabs, dockable panes and release 26.12.14.',
  ['releases', 'whatsnew', 'p441', 'r0915', 'p464', 'r100', 'r2640', 'r2642', 'p543', 'p554', 'r2652', 'r2660', 'cmMcp', 'r2677', 'cmIbpp', 'r2684', 'r2697', 'r26100', 'p734', 'r26111', 'p765', 'r261211', 'r261213', 'r261214'], [
    [404, s => s.cap('January to July').tl(20, 60, [
      ['16 Jan', 'Parameters for EXECUTE BLOCK in the SQL editor', '#441'],
      ['12 Mar', 'Snapshot 0.9.15; two days later macOS joins the CI', '#464', D.ok],
      ['24 Apr', 'FlameRobin 1.0.0', 'release', D.ok],
      ['26 Apr', '26.4.0: versions become year.month.number', 'release', D.ok],
      ['29 Apr', '26.4.2: dark mode, C++20, the fb-cpp library begins', '#543 #554'],
      ['2 May', '26.5.2: fb-cpp becomes the default engine', 'release', D.eng],
      ['18 Jun', 'An MCP server is built in', '6bfbb0d0'],
      ['24 Jul', '26.7.7: schemas, tablespaces; “roadmap complete”', 'release', D.ok]], { tw: 84, max: 392, c: D.fr, gap: 10 })],
    [418, s => s.cap('August to December').tl(20, 60, [
      ['10 Aug', 'The old IBPP library is removed from the source', 'cd63486e', D.eng],
      ['21 Aug', '26.8.4: the data grid fetches in the background', 'release', D.ok],
      ['23 Sep', '26.9.7: a tarball and install.sh for any Linux', 'release', D.ok],
      ['13 Oct', '26.10.0: Performance Benchmark & Diagnosis', '#734', D.ok],
      ['3 Nov', '26.11.1: SQL runs on a background thread; Cancel', 'release', D.ok],
      ['20 Nov', 'Michael Hieke’s first contribution since 2013 is merged', '#765', D.who],
      ['14 Dec', '26.12.11: SQL editors as tabs, dockable panes', '#851 #853', D.ok],
      ['20 Dec', '26.12.13 and 26.12.14: portable settings; a faster tree', 'release', D.ok]], { tw: 84, max: 392, c: D.fr, gap: 10 }), 1],
  ]);

sheet('numbers', 'The year in numbers',
  'Two drawings. First, a bar chart of commits on master for each month of 2026: nine in January, none in February, 59 in March, 324 in April, 271 in May, 178 in June, 118 in July, 48 in August, 30 in September, 59 in October, 79 in November and 142 in December. Second, a table of counts with the FlameRobin logo beside it.',
  'Counted on 20 December 2026. Master holds 4,434 commits, and 1,317 of them are dated in 2026: more than in any earlier year; the record until now was 718, in 2005. April alone has 324. The commits carry 15 author names, several of them the same person: the maintainer appears under three names with 1,034 commits, GitHub’s Copilot coding agent has 134, Michael Hieke 52, Andre van Zuydam 44 and nLeonardt95 36. During the year 171 pull requests were opened and 161 merged, and 5 are open today. On the issue side 181 were opened and 250 closed, because old reports were closed too; 15 are open, of 438 ever filed. There were 115 releases on GitHub, of 138 in the repository’s history. The repository has 269 stars, 77 forks and 31 watchers, GitHub lists 28 contributors, and the discussion board holds 91 threads. The files attached to the releases of 2026 were downloaded 37,507 times, as GitHub counted them that day. Two things the numbers do not show: most commits from May to September went straight to master without a pull request, and many were written with AI tools, which the people page comes back to.',
  ['commits26', 'graph', 'pulls26', 'issues26', 'closed26', 'openis', 'openpr', 'releases', 'discussions', 'repo'], [
    [352, s => s.cap('Commits on master, month by month').bars(24, 60, [['January', 9, '9'], ['February', 0, '0'], ['March', 59, '59'], ['April', 324, '324'], ['May', 271, '271'], ['June', 178, '178'], ['July', 118, '118'], ['August', 48, '48'], ['September', 30, '30'], ['October', 59, '59'], ['November', 79, '79'], ['December', 142, '142, to the 20th']], { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.fr })],
    [470, s => s.cap('Counted on 20 December 2026').grid(15, 62, 410, [0, 228], ['In 2026', 'Count'], [
      ['Commits on master', '1,317, of 4,434'],
      ['Releases on GitHub', '115, of 138'],
      ['Pull requests merged', '161, of 171 opened'],
      ['Pull requests open today', '5'],
      ['Issues opened', '181'],
      ['Issues closed', '250'],
      ['Issues open today', '15'],
      ['Stars, forks, watchers', '269, 77, 31'],
      ['Release downloads', '37,507']], { size: 18, pad: 10 }).logo('fr', 458, 150, 170), 1],
  ]);

sheet('versions', 'From 0.9 to 1.0 to 26.12',
  'Two drawings. First, three plaques joined by arrows, 0.9.15, 1.0.0 and 26.4.0, and under them the number 26.12.14 taken apart into year, month and release of the month. Second, a bar chart of releases for each month of 2026, from one in March to 26 in June.',
  'For most of its life FlameRobin was version 0.something. The year opens with two more snapshots in that line, 0.9.15 on 12 March and 0.9.16 on 23 April, both marked as prereleases on GitHub. The next day, 24 April 2026, comes FlameRobin 1.0.0: the first release with a one in front, 21 years and five months after the first commit. Its notes list Firebird 5 support with partial indexes, a better SQL editor and fixes for high-resolution screens. The 1.x line lasted two days. On 26 April the release is called 26.4.0, and its notes explain why: the project follows LibreOffice to year.month numbers, because they are easier to track. So 26.12.14 reads as 2026, December, release number 14 of that month, counted from zero or one as it happened; from 26.4.2 the tags carry a v in front. What follows is a release train rather than a release plan. June had 26 releases, and on some days three or four appeared, each with one or two fixes and a full set of installers. Four releases of the year are marked as prereleases: the two snapshots, 26.5.19 and 26.5.21. A few numbers were skipped, and the What’s New file describes a 26.5.0 for which there is no release on GitHub; the first May release is 26.5.2.',
  ['releases', 'tags', 'r0915', 'r0916', 'r100', 'r2640', 'r2652', 'r261214', 'frversion', 'whatsnew'], [
    [400, s => {
      s.cap('Three numbering schemes in six weeks');
      s.box(20, 66, 170, 92, D.grey, '0.9.15', '12 March: a snapshot, like every release since 2016', { size: 26, ss: 15 });
      s.arr(194, 112, 222, 112).box(226, 66, 170, 92, D.fr, '1.0.0', '24 April: the first version without a zero', { size: 26, ss: 15 });
      s.arr(400, 112, 428, 112).box(432, 66, 178, 92, D.ok, '26.4.0', '26 April: year, month, number', { size: 26, ss: 15 });
      s.t(315, 222, '26 . 12 . 14', 54, { ...A, c: '#7d1f1a' });
      s.arr(215, 236, 150, 276, D.grey, 3).arr(315, 236, 315, 276, D.grey, 3).arr(415, 236, 480, 276, D.grey, 3);
      s.tag(60, 280, 160, 'the year 2026', D.fr).tag(235, 280, 160, 'December', D.fr).tag(410, 280, 160, 'release 14', D.fr);
      s.t(315, 352, 'The latest release on 20 December 2026.', 19, { ...A, c: MUT }).t(315, 378, 'The idea is borrowed from LibreOffice, the release notes say.', 18, { ...A, c: MUT, max: 590 });
    }],
    [422, s => s.cap('Releases on GitHub, month by month').bars(24, 62, [['January', 0, '0'], ['February', 0, '0'], ['March', 1, '1: 0.9.15'], ['April', 7, '7: 0.9.16, 1.0.0, then 26.4.x'], ['May', 18, '18'], ['June', 26, '26'], ['July', 16, '16'], ['August', 10, '10'], ['September', 9, '9'], ['October', 2, '2'], ['November', 12, '12'], ['December', 14, '14, to the 20th']], { lw: 120, bw: 230, step: 25, size: 17, bh: 15, c: D.ok })
      .t(24, 388, '115 releases in 2026; 23 in the six years before.', 18, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- the engine layer ---------- */
sheet('engine', 'A new library underneath',
  'Two drawings. First, the layers from top to bottom: the FlameRobin windows, the database abstraction layer, the fb-cpp library, the Firebird client library, and at the bottom the Firebird server with the official Firebird logo beside it; a plaque to the side marks the old IBPP library, with the label removed, 10 August. Second, a dated list of the change from 27 April to 23 September 2026.',
  'The largest change of the year is one no screenshot shows. Since its first days FlameRobin talked to Firebird through IBPP, a C++ library kept inside the source tree and written for the Firebird of the 2000s. Newer data types, time zones, DECFLOAT and 128-bit integers among them, had to be squeezed through it. In 2026 it was replaced in three steps. First the code was moved to C++20 and given a database abstraction layer, a set of interfaces such as IDatabase between the windows and whatever library talks to the server; the first commit of that work is dated 27 April. Then a second implementation of those interfaces was written on fb-cpp, a modern C++ wrapper of Firebird’s own object-oriented API by Adriano dos Santos Fernandes, who is also a Firebird core developer; fb-cpp is included as a git submodule. In the notes for 26.5.0 fb-cpp becomes the default and IBPP is offered as “Legacy”. On 10 August IBPP is deleted from the tree, and release 26.8.1 two days later calls the migration complete. In September the submodule moves to fb-cpp 1.0.0. The price was paid in the summer: many of the fixes in the June to August releases are regressions of this change, found by users and closed within days.',
  ['dal', 'done', 'fbcpp', 'cmFbcpp', 'p543', 'p560', 'p565', 'p569', 'r2652', 'cmIbpp', 'r2681', 'r2696', 'vcpkg'], [
    [470, s => {
      s.cap('Who calls whom, since August 2026');
      s.box(60, 60, 340, 58, D.fr, 'FlameRobin', 'tree, SQL editor, data grid, property pages', { size: 22, ss: 16 }).logo('fr', 414, 66, 46);
      s.arr(230, 120, 230, 136).box(60, 138, 340, 58, D.eng, 'Database abstraction layer', 'interfaces such as IDatabase; new in April', { size: 21, ss: 16 });
      s.arr(230, 198, 230, 214).box(60, 216, 340, 58, D.eng, 'fb-cpp 1.0.0', 'a C++20 wrapper, a git submodule', { size: 21, ss: 16 });
      s.arr(230, 276, 230, 292).box(60, 294, 340, 58, D.fb, 'fbclient', 'Firebird’s client library, 5.0.4 in the build', { size: 21, ss: 16 });
      s.arr(230, 354, 230, 370).box(60, 372, 340, 72, D.fb, 'Firebird server', 'over the network, or the embedded engine in the same process', { size: 21, ss: 16 }).logo('fb', 420, 366, 84);
      s.box(430, 138, 180, 136, D.grey, 'IBPP', 'the library used since 2004; “Legacy” from May', { size: 22, ss: 16 });
      s.tag(430, 286, 180, 'removed, 10 August', D.red, { h: 32, size: 16 });
    }],
    [352, s => s.cap('The change, step by step').tl(20, 60, [
      ['27 Apr', 'First commit of the migration; fb-cpp added as a submodule', 'c411beae', D.eng],
      ['29 Apr', '26.4.2: C++20, vcpkg and the abstraction layer', '#543', D.eng],
      ['1–2 May', 'DECFLOAT, INT128, time zones, SQL execution, backup', '#560 #565 #569', D.eng],
      ['2 May', 'fb-cpp is the default; IBPP is “Legacy”', '26.5.2', D.ok],
      ['10 Aug', 'IBPP is deleted from the source tree', 'cd63486e', D.red],
      ['23 Sep', 'The submodule moves to fb-cpp 1.0.0', '26.9.6', D.ok]], { tw: 84, max: 372, c: D.eng, gap: 10 }), 1],
  ]);

sheet('fb45', 'Firebird 4 and 5, caught up',
  'Two tables with the official Firebird logo beside the first. The first lists seven Firebird 4 features and what FlameRobin does with each: long names, DECFLOAT and INT128, time zones, replication, encryption, read consistency and scrollable cursors. The second lists seven Firebird 5 features: partial indexes, parallel workers, the profiler, SKIP LOCKED, RETURNING with many rows, the inline upgrade and the statement cache.',
  'Firebird 4 came out in 2021 and Firebird 5 in early 2024, and for years FlameRobin could connect to them without knowing their new objects. The project’s roadmap file made that a list, and in 2026 the list was worked off; the items are now in ROADMAP_DONE.md, each with a short note in the docs folder. For Firebird 4: names up to 63 characters, the DECFLOAT and INT128 types in the grid and in generated SQL, time zones shown by name, the replication publications in the tree with a status window and a command to set the replica mode, and the encryption state among the database properties. For Firebird 5: the WHERE clause of a partial index is kept when the SQL of a schema is extracted, which had silently been lost before (#483); backup, restore and sweep can use parallel workers; the built-in profiler has a tab in the SQL editor; a maintenance dialog can upgrade the on-disk structure in place. The keyword lists for highlighting and completion now depend on the version of the connected database, from 2.5 to 6.0 (#494). The automated tests run against Firebird 3, 4 and 5 servers on every push.',
  ['done', 'fb4docs', 'fb5docs', 'p483', 'p494', 'p498', 'p560', 'p565', 'r2642', 'r2652', 'r26512', 'wfCi'], [
    [404, s => s.cap('Firebird 4').grid(15, 62, 480, [0, 170], ['Feature', 'In FlameRobin'], [
      ['Long names', 'identifiers up to 63 characters'],
      ['DECFLOAT, INT128', 'shown, edited and written in SQL'],
      ['Time zones', 'shown by name, offsets too'],
      ['Replication', 'publications in the tree; a monitor'],
      ['Encryption', 'state shown; key callback (#498)'],
      ['Read consistency', 'isolation level shown'],
      ['Scrollable cursors', 'kept in procedure SQL']], { size: 17, pad: 9 }).logo('fb', 506, 150, 100), 1],
    [418, s => s.cap('Firebird 5').grid(15, 62, 600, [0, 190], ['Feature', 'In FlameRobin'], [
      ['Partial indexes', 'the WHERE clause survives extraction (#483)'],
      ['Parallel workers', 'in backup, restore, sweep and validation'],
      ['Profiler', 'a tab in the SQL editor'],
      ['SKIP LOCKED, LATERAL', 'highlighted; statements split correctly'],
      ['RETURNING many rows', 'shown in the data grid'],
      ['Inline upgrade', 'an option in the maintenance dialog'],
      ['Statement cache', 'hits and misses in the session monitor']], { size: 17, pad: 9 })],
  ]);
};
