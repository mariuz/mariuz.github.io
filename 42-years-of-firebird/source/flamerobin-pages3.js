// FlameRobin in 2026, pages 16 to 23: the build, the CI, the pull requests, the people, the quiet corners, what is open, how to contribute.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line, db } = K;
module.exports = ({ page, sheet, D, logo, IMG }) => {

sheet('build', 'How it is built and released',
  'Two drawings. First, a table of what the build needs: the language standard, CMake, vcpkg, wxWidgets, the Firebird client, fb-cpp and a few other libraries. Second, a flow from left to right: a git tag, the release workflow, five build jobs for Linux, Flatpak, Windows, macOS and Snap, and a GitHub release with ten files.',
  'The build changed as much as the program. At the start of 2026 the repository still carried the remains of older build systems, Bakefile inputs and autotools files; pull requests #488 and #491 removed them in April, and CMake is now the only way to build. The code is compiled as C++20, which needs Visual Studio 2022, GCC 11, Clang 13 or Apple’s Clang. Dependencies come from vcpkg in manifest mode: the file vcpkg.json names them, a baseline commit pins their versions, and vcpkg itself is a git submodule, so a recursive clone brings everything. wxWidgets 3.2 is enough to build; dark mode needs 3.3. The Firebird client is pinned at 5.0.4, Boost at 1.92.0 and ICU at 79.1. A release is made by pushing a tag. The version is three numbers in src/frversion.h, bumped by a commit; the workflow release.yml then builds on GitHub’s machines, Ubuntu 24.04, Windows Server 2022 and macOS, and attaches the packages to the release. The Windows installer is made with WiX. In November Michael Hieke added precompiled headers and parallel compilation for Visual Studio (#765), and in December a pull request cut the time of the CI builds (#823). An openSUSE build that uses the distribution’s own libraries instead of vcpkg was contributed in the last week (#858).',
  ['build', 'cmake', 'vcpkg', 'frversion', 'wfRel', 'workflows', 'p488', 'p491', 'p765', 'p823', 'p858', 'cmHead'], [
    [418, s => s.cap('What the build needs').grid(15, 62, 600, [0, 170], ['', 'At commit c67beded'], [
      ['Language', 'C++20'],
      ['Build system', 'CMake 3.18 or later'],
      ['Dependencies', 'vcpkg in manifest mode, as a git submodule'],
      ['Toolkit', 'wxWidgets 3.2 or later; 3.3 for dark mode'],
      ['Firebird client', '5.0.4, pinned in vcpkg.json'],
      ['fb-cpp', '1.0.0, a git submodule'],
      ['Also', 'Boost 1.92.0, ICU 79.1, PCRE2; Crashpad on Windows']], { size: 18, pad: 10 })],
    [404, s => {
      s.cap('From a tag to a release');
      s.box(20, 150, 130, 84, D.grey, 'git tag', 'v26.12.14', { size: 21, ss: 17 });
      s.arr(154, 192, 178, 192).box(182, 150, 130, 84, D.ci, 'release.yml', 'GitHub Actions', { size: 20, ss: 16 });
      [['Linux', '.deb, tar.gz'], ['Flatpak', 'one file'], ['Windows', 'MSI, ZIP; 64, 32'], ['macOS', 'a zip'], ['Snap', 'one file']].forEach(([t, d], i) => { s.arr(316, 192, 340, 88 + i * 58, D.grey, 3).box(344, 64 + i * 58, 150, 48, [D.ok, D.ok, D.eng, D.ci, D.ok][i], t, d, { size: 18, ss: 14 }); s.arr(498, 88 + i * 58, 520, 192, D.grey, 3); });
      s.box(524, 150, 90, 84, D.fr, '10 files', 'a release', { size: 19, ss: 15 });
      s.t(24, 384, 'The version is read from src/frversion.h.', 18, { c: MUT, max: 580 });
    }, 1],
  ]);

sheet('ci', 'What every push goes through',
  'Two drawings. First, a table of the eight kinds of workflow in the repository and what each does. Second, four database cylinders numbered 3, 4, 5 and 6 with the official Firebird logo beside them: three carry a tick, the fourth is marked as a snapshot that may fail.',
  'In January 2026 the automated checks were a Linux build and a Windows build. By December there are nine workflow files. The main one, called C/C++ CI, builds on Ubuntu 24.04 and then runs the tests four times, each against a Firebird server in a container: versions 3, 4 and 5, which must pass, and a snapshot of 6, which is allowed to fail. That matrix came with pull request #508 on 23 April, at first for a single regression test; the repository now holds 61 test source files, for the SQL tokenizer, statement splitting, type conversion, index SQL, the completion list and more. Since 12 December the tests also run on Windows and macOS (#847). Separate workflows build the Windows installers, the .deb, the macOS application, the Flatpak and the Snap on every push, so a packaging break shows before a release, not during one. CodeQL scans the code on pushes and once a week. One workflow exists only to prepare the machine of GitHub’s Copilot coding agent. The build also has two switches for hunting memory errors, AddressSanitizer and the Visual C++ leak checker, described in a developer note; making the first a required check is still an open box on the roadmap.',
  ['workflows', 'wfCi', 'wfMac', 'wfQl', 'wfRel', 'p464', 'p508', 'p847', 'p750', 'leaks', 'roadmap'], [
    [452, s => s.cap('The workflows').grid(15, 62, 600, [0, 196], ['Workflow', 'What it does'], [
      ['C/C++ CI', 'builds on Ubuntu 24.04; tests on Firebird 3, 4, 5 and a 6 snapshot'],
      ['Windows build', 'MSI and portable ZIP, 64-bit and 32-bit'],
      ['Debian build', 'the .deb, with the embedded engine'],
      ['macOS build', 'the application; tests, also on a 6 snapshot'],
      ['Flatpak, Snap', 'one workflow each'],
      ['CodeQL', 'code scanning, on pushes and weekly'],
      ['Release', 'all packages, when a tag is pushed'],
      ['Copilot setup', 'prepares the coding agent’s machine']], { size: 17, pad: 9 })],
    [370, s => {
      s.cap('The test matrix');
      [['3', 1], ['4', 1], ['5', 1], ['6', 0]].forEach(([v, ok], i) => {
        s.a(at(34 + i * 112, 86, 1, db(84, 104, ok ? D.fb : D.grey, v, 38, '#fff')));
        if (ok) s.a(at(64 + i * 112, 222, .9, check(D.ok))); else s.t(76 + i * 112, 226, 'snapshot;', 16, { ...A, c: MUT }).t(76 + i * 112, 246, 'may fail', 16, { ...A, c: MUT });
      });
      s.logo('fb', 494, 84, 110);
      s.t(24, 300, 'Each run starts a Firebird server in a container.', 19, { max: 580 }).t(24, 330, '61 test source files on 20 December 2026.', 18, { c: MUT, max: 580 });
    }, 1],
  ]);

/* ---------- pull requests ---------- */
sheet('prs1', 'Pull requests: the spring',
  'Two drawings. First, a table of nine pull requests merged between January and May 2026, each with its number, its author and what it did. Second, a bar chart of pull requests merged in each month of the year, from two in January to 62 in April and 40 in December.',
  'Of the 161 pull requests merged in 2026, 62 landed in April. The spring has three kinds of author. The first is GitHub’s Copilot coding agent: from March to June the maintainer assigned it issues, and it answered with 65 pull requests that were merged, among them the macOS build (#464), the Flatpak repair (#474), partial indexes (#483), keywords by Firebird version (#494) and the test matrix (#508); a handful of its attempts were closed unmerged. The second is Andre van Zuydam, who in two days, 25 and 26 April, sent 14 pull requests: a pipeline that builds, signs and notarizes the macOS application (#524), and a run through old wishes from the tracker, such as a responsive window during long scripts (#527), column widths that fit (#532), default values for registration (#531) and moving a database to another server (#534). The third is the maintainer, whose pull requests from 27 April carry the large changes: keyboard shortcuts (#541), the fb-cpp migration (#543), encrypted passwords by default (#551), dark mode (#554) and the new types (#560, #565). The year’s first merged pull request came from arvanus, on 16 January: parameters for EXECUTE BLOCK (#441). After 2 May the maintainer mostly stopped using pull requests for a while, which is why the chart falls while the commits do not.',
  ['pulls26', 'pullsCopilot', 'p441', 'p464', 'p474', 'p483', 'p494', 'p508', 'p524', 'p527', 'p532', 'p541', 'p543', 'p551', 'p554', 'p560', 'p565'], [
    [480, s => s.cap('Nine from January to May').grid(15, 62, 600, [0, 74, 236], ['No.', 'Author', 'What it did'], [
      ['#441', 'arvanus', 'EXECUTE BLOCK parameters'],
      ['#464', 'Copilot', 'macOS joins the CI'],
      ['#483', 'Copilot', 'partial indexes keep their WHERE'],
      ['#494', 'Copilot', 'keywords by Firebird version'],
      ['#508', 'Copilot', 'tests on Firebird 3, 4, 5 and 6'],
      ['#524', 'andrevanzuydam', 'signed, notarized macOS app'],
      ['#527', 'andrevanzuydam', 'window stays usable in long scripts'],
      ['#543', 'mariuz', 'the fb-cpp migration begins'],
      ['#554', 'mariuz', 'dark mode']], { size: 17, pad: 9, marks: [D.who, D.ci, D.ci, D.ci, D.ci, D.who, D.who, D.fr, D.fr] })],
    [342, s => s.cap('Pull requests merged, month by month').bars(24, 60, [['January', 2, '2'], ['February', 0, '0'], ['March', 18, '18'], ['April', 62, '62'], ['May', 13, '13'], ['June', 3, '3'], ['July', 2, '2'], ['August', 0, '0'], ['September', 1, '1'], ['October', 7, '7'], ['November', 13, '13'], ['December', 40, '40, to the 20th']], { lw: 120, bw: 330, step: 22, size: 16, bh: 13, c: D.ci }), 1],
  ]);

sheet('prs2', 'Pull requests: the autumn',
  'Two drawings. First, a table of eleven pull requests merged between September and December 2026, each with its number, its author and what it did. Second, a bar chart of merged pull requests by author: Copilot 65, mariuz 43, mghie 23, andrevanzuydam 14, nLeonardt95 5 and six others with 10 together.',
  'From June to September almost nothing came by pull request: six in four months. The autumn brought them back, and with new names. arbsis added a font setting for the tree on 29 September (#728). nLeonardt95, until then one of the year’s most active bug reporters, wrote Performance Benchmark & Diagnosis and its redesign in October (#734, #745). On 20 November came a pull request titled “CMake improvements” from mghie: Michael Hieke, author of the repository’s first commit in 2004, whose last commit before it was dated October 2013. In one month he had 23 merged: faster builds, fewer round trips to remote servers when metadata is loaded (#767, #793), memory leak fixes, a better connection switcher in the editor (#803), counts of connected databases on server nodes (#808), a command to hide servers (#818) and a faster SQL tokenizer (#832). From 10 December the maintainer also returned to pull requests, 25 in ten days, most of them tied to an issue: the completion list (#842), tabs and dockable panes (#851, #853), reconnect (#863), the portable settings (#844). And Lester Caine, lsces, sent Linux work in the last week: a build without the web view (#855), icons that scale on GTK3 (#857) and an openSUSE build script (#858); three more of his are open.',
  ['pulls26', 'p728', 'p734', 'p745', 'p765', 'p767', 'p793', 'p803', 'p808', 'p818', 'p832', 'p842', 'p844', 'p851', 'p853', 'p855', 'p857', 'p858', 'p863'], [
    [560, s => s.cap('Eleven from September to December').grid(15, 62, 600, [0, 74, 236], ['No.', 'Author', 'What it did'], [
      ['#728', 'arbsis', 'a font for the tree'],
      ['#734', 'nLeonardt95', 'Performance Benchmark & Diagnosis'],
      ['#765', 'mghie', 'CMake: faster builds'],
      ['#793', 'mghie', 'cached statements for metadata'],
      ['#803', 'mghie', 'connection switcher in the editor'],
      ['#818', 'mghie', 'hide servers in the tree'],
      ['#842', 'mariuz', 'completion list: up to 50 rows'],
      ['#853', 'mariuz', 'dockable panes'],
      ['#857', 'lsces', 'icons scale on GTK3 HiDPI'],
      ['#863', 'mariuz', 'reconnect keeps windows open'],
      ['#844', 'mariuz', 'portable settings folder']], { size: 17, pad: 9, marks: [D.who, D.who, D.who, D.who, D.who, D.who, D.fr, D.fr, D.who, D.fr, D.fr] })],
    [262, s => s.cap('Merged in 2026, by author').bars(24, 62, [['Copilot agent', 65, '65'], ['mariuz', 43, '43', D.fr], ['mghie', 23, '23', D.who], ['andrevanzuydam', 14, '14', D.who], ['nLeonardt95', 5, '5', D.who], ['six others', 10, '10', D.who]], { lw: 170, bw: 320, step: 31, size: 18, bh: 17, c: D.ci }), 1],
  ]);

/* ---------- people ---------- */
sheet('people', 'The people of 2026',
  'Two drawings. First, a table of ten rows: the maintainer, the Copilot agent, Michael Hieke, Andre van Zuydam, nLeonardt95, Lester Caine, arvanus, baldeuniversel, three authors of one pull request each, and the people who reported most issues. Second, three lines about tools and libraries in the commit log beside the FlameRobin logo.',
  'FlameRobin in 2026 is mostly one person and his tools, and then, as the year goes on, more people. Popa Marius Adrian, mariuz, maintains the repository, publishes the releases and wrote 1,034 of the year’s 1,317 commits, under three spellings of his name. He did not write them alone, and the log says so: 134 commits are by GitHub’s Copilot coding agent, and 143 more name a Claude model as co-author. Michael Hieke came back in November after thirteen years, with 52 commits in a month. Andre van Zuydam’s 44 commits are all from the last week of April. nLeonardt95 filed 18 issues and then wrote the benchmark. Lester Caine works on Linux desktops, GTK3 and openSUSE. arvanus contributed in January and March and has filed nine issues, several of them behind December’s fixes. baldeuniversel fixed number formatting and file dialogs and is the publisher of the snap in the Snap Store. Much of the year’s direction came from people who write no code here: luronumen with 20 reports, PizzaProgram with 16, isfce and Sant-devX with 13 each, Fakiridis with 10. One person is on this page without a commit in this repository: Adriano dos Santos Fernandes, whose fb-cpp library the program now stands on.',
  ['commits26', 'graph', 'pulls26', 'pullsCopilot', 'issues26', 'p765', 'p524', 'p734', 'p855', 'p441', 'p728', 'fbcpp', 'snapstore', 'copilot'], [
    [612, s => s.cap('From the commits, pull requests and issues of 2026').grid(15, 60, 600, [0, 206], ['Who', 'What, in 2026'], [
      ['Popa Marius Adrian (mariuz)', 'maintainer; the releases; 1,034 commits'],
      ['Copilot coding agent', '65 merged pull requests, March to June'],
      ['Michael Hieke (mghie)', 'back after 13 years; 23 pull requests since 20 November'],
      ['Andre van Zuydam', 'macOS release pipeline; 14 pull requests in two days'],
      ['nLeonardt95', 'the benchmark; 18 issues'],
      ['Lester Caine (lsces)', 'GTK3, openSUSE; three merged, three open'],
      ['arvanus', 'EXECUTE BLOCK parameters; nine issues'],
      ['baldeuniversel', 'number formats, file dialogs; the snap'],
      ['arbsis, lz1nwm, HottuDoku', 'one merged pull request each'],
      ['Reporters', 'luronumen 20, PizzaProgram 16, isfce 13, Sant-devX 13']], { size: 17, pad: 9 })],
    [210, s => s.cap('Tools in the log').dots(24, 88, ['134 commits by the Copilot coding agent', '143 commits name a Claude model as co-author', 'fb-cpp is by Adriano dos Santos Fernandes'], 38, 19, 430, D.ci).logo('fr', 520, 56, 124), 1],
  ]);

/* ---------- quiet corners ---------- */
sheet('quiet', 'Where it is quiet',
  'Two drawings. First, a table of seven places outside the repository and what each offered on 20 December 2026: the home page, the Snap Store, Flathub, Debian and Ubuntu, Fedora and nixpkgs, Windows code signing and updates. Second, three plain points about the security list and about work that went in without review.',
  'A fast repository leaves things behind, and a status report should name them. The home page flamerobin.org still announces snapshot 0.9.15 of 12 March as its newest item; it mentions neither 1.0.0 nor any 26.x release, and it answered this book over plain http only. The Snap Store offers 0.9.15 in its stable channel, published on 13 March by a contributor; the snap files attached to each release are not there. Flathub has no FlameRobin; the Flatpak is a file to download, and publishing it is an open roadmap item (#438). Distributions lag as they do: Repology shows 26.4.1 in Debian unstable and testing, 0.9.13 in Debian 13, 0.9.10 in Ubuntu 24.04, 0.9.9 in Fedora 40 to 42 and 0.9.15 in nixpkgs. The Windows installers are not code-signed, by the open request for it (#746), and the program cannot tell a user that a newer release exists (#805), which matters more with a release every few days. The security roadmap written in May after a user asked about supply-chain risks (discussion #591) has 32 boxes and none is ticked, although one of them, checksums, is done for one file, the Linux tarball. And from May to September 645 commits reached master while 19 pull requests were merged: most of that work was reviewed by nobody but its author and his tools.',
  ['site', 'snapstore', 'flathub', 'repology', 'i438', 'i746', 'i805', 'secroad', 'd591', 'p592', 'roadmap', 'commits26', 'pulls26'], [
    [500, s => s.cap('Outside the repository, on 20 December 2026').grid(15, 62, 600, [0, 164], ['Place', 'What is there'], [
      ['flamerobin.org', 'newest news: snapshot 0.9.15, 12 March; nothing on 1.0.0 or 26.x'],
      ['Snap Store', '0.9.15 in the stable channel, since 13 March'],
      ['Flathub', 'not listed; the Flatpak is a file in each release'],
      ['Debian, Ubuntu', '26.4.1 in Debian unstable; 0.9.13 in Debian 13; 0.9.10 in Ubuntu 24.04'],
      ['Fedora, nixpkgs', '0.9.9 in Fedora 40 to 42; 0.9.15 in nixpkgs'],
      ['Windows signing', 'installers are not code-signed (#746)'],
      ['Updates', 'no update check in the program (#805)']], { size: 17, pad: 9, marks: [D.open, D.open, D.grey, D.open, D.open, D.grey, D.grey] })],
    [322, s => s.cap('Inside the repository').dots(24, 92, ['Security roadmap: 32 boxes, none ticked', 'May to September: 645 commits, 19 pull requests', 'One checksum file per release, for the Linux tarball'], 44, 19, 560, D.open)
      .t(24, 250, 'The latest release is always at', 18, { c: MUT }).t(24, 276, 'github.com/mariuz/flamerobin/releases', 20, { c: CODE, max: 580 }), 1],
  ]);

/* ---------- open ---------- */
sheet('open', 'What is open',
  'Two drawings. First, a table of the fifteen open issues sorted into five lines of work: look, the tree, the editor, settings and distribution. Second, a table of the four parts of the roadmap with how many of their boxes are ticked.',
  'Nothing on this page is a promise. It is what was open on 20 December 2026, sorted by this book. The tracker is nearly empty for a project of this age: 15 open issues of 438, and five open pull requests. One of the open issues is a bug from the last days, property pages that stay blank when the web view uses the graphics card (#868, for which 26.12.13 added a switch). A second bug of those days, a tree that opened slowly when a node had many children (#874), was closed on 20 December itself: pull request #875 was merged and released as 26.12.14. The rest are wishes, eight of them from one user, PizzaProgram, including the oldest, a filter for the list of servers and databases, open since 2021 (#239). The roadmap file sorts the future differently. Its ten feature phases are archived as done. Phase 11 is about speed: loading metadata in batches instead of object by object, connecting in the background, formatting grid cells only when they are painted; one of its nine boxes is ticked, the cancel button. Phase 12 collects community wishes and larger editor work, such as extracting a schema in dependency order and editing the result of a join; two of seven are ticked. The security and distribution list, with code signing, Flathub and a signed apt repository, has 32 boxes and none ticked. Not confirmed here: any date for any of it.',
  ['openis', 'openpr', 'roadmap', 'done', 'secroad', 'i874', 'p875', 'r261214', 'i868', 'i239', 'i748', 'i833', 'i846', 'i746', 'i805', 'i438', 'p839', 'p860', 'p865'], [
    [470, s => s.cap('The fifteen open issues').grid(15, 62, 600, [0, 130], ['Line of work', 'Open on 20 December 2026'], [
      ['Look', 'environment colour in tabs (#864); blank property pages with GPU acceleration (#868)'],
      ['Tree', 'a filter (#239, since 2021); row counts (#748); expand all (#806); double-click (#836)'],
      ['Editor', 'history filter (#776); SET TERM (#775); search keys (#807); code generation (#749)'],
      ['Settings', 'portable settings (#833); central defaults (#846)'],
      ['Distribution', 'code signing (#746); auto-update (#805); Flathub (#438)']], { size: 17, pad: 10, marks: [D.open, D.open, D.open, D.open, D.grey] })],
    [352, s => s.cap('The roadmap file, in boxes').grid(15, 62, 600, [0, 330], ['Part', 'Ticked'], [
      ['Phases 1 to 10: the features', 'all, archived as done'],
      ['Phase 11: speed', '1 of 9'],
      ['Phase 12: community wishes, editor', '2 of 7'],
      ['Security and distribution', '0 of 32']], { size: 18, pad: 11, marks: [D.ok, D.open, D.open, D.grey] })
      .t(24, 318, 'Five pull requests were open that day: #839, #856, #859, #860, #865.', 17, { c: MUT, max: 590 }), 1],
  ]);

sheet('contribute', 'How to follow and contribute',
  'Two drawings. First, four numbered steps with commands: clone the repository with its submodules, configure with CMake, build and run the tests, then open a pull request. Second, a list of five places to follow the project, with the FlameRobin logo and the official Firebird logo beside it.',
  'The way in is short. Clone the repository with --recursive, because vcpkg and fb-cpp are submodules; configure and build with CMake, as BUILD.md describes for Windows, Linux, macOS and now openSUSE; the first build takes long, since vcpkg compiles wxWidgets and the other libraries. Tests run with ctest and need a Firebird server for the part that talks to one. Changes go to master by pull request, and the CI builds every platform for each. The repository has no CONTRIBUTING file; the conventions are written down in two places meant for AI agents and useful to people too, .github/copilot-instructions.md and .agents/AGENTS.md, and there is a code of conduct. Bugs and wishes go to the issue tracker, questions to the discussions. The December pattern is worth copying: an issue, a pull request that names it, a release a day or two later with the number in the What’s New file. To follow the project, watch the releases on GitHub, which is where every version appears first, read docs/fr_whatsnew.html, or the maintainer’s blog, which summarised 26.11 and 26.12 on 6 December. The earlier books on this site cover Firebird’s history, its drivers, the engine from version 3 to 6, Firebird against PostgreSQL, Firebird in Rust, and Firebird and .NET.',
  ['repo', 'build', 'readme', 'copilot', 'agents', 'conduct', 'openis', 'discussions', 'releases', 'whatsnew', 'blog', 'site', 'wiki', 'fbsql', 'book1', 'book2', 'book3', 'book4', 'book5', 'book6'], [
    [440, s => {
      s.cap('From a clone to a pull request');
      [['1', 'git clone --recursive', 'https://github.com/mariuz/flamerobin'], ['2', 'cmake -S . -B build', 'vcpkg fetches and builds the libraries'], ['3', 'cmake --build build --config Release', 'then: ctest --test-dir build'], ['4', 'Open a pull request against master', 'name the issue it answers']].forEach(([n, t, d], i) => {
        s.a(shadow(315, 150 + i * 92, 280, 4) + R(20, 70 + i * 92, 590, 78, '#fbf4e3', 4) + R(20, 70 + i * 92, 52, 78, i === 3 ? D.ok : D.fr, 4));
        s.t(46, 120 + i * 92, n, 34, { ...A, c: '#fff' }).t(88, 104 + i * 92, t, 21, { c: i === 3 ? K.INK : CODE, max: 510 }).t(88, 132 + i * 92, d, 17, { c: MUT, max: 510 });
      });
    }],
    [382, s => s.cap('Where to follow it').list(24, 92, ['Releases on GitHub: every version, first', 'docs/fr_whatsnew.html, release by release', 'Issues and discussions', 'mapopa.blogspot.com, the maintainer’s blog', 'flamerobin.org, for the older history'], 44, 20, 400)
      .logo('fr', 470, 70, 150).logo('fb', 508, 236, 90).t(24, 340, 'Read on 20 December 2026; master at commit c67beded.', 18, { c: MUT, max: 420 }), 1],
  ]);
};
