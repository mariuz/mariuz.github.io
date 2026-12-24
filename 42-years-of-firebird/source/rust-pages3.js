// Firebird in Rust, pages 24 to 35: other ports and rewrites, and the future (QA, speed, OLTP-EMUL, TPC).
const { K, A, MUT, CODE, C } = require('./rust-kit.js');
module.exports = ({ page, sheet }) => {
const KIND = { port: C.rust, rewrite: C.slice, fresh: C.other, ext: C.cpp, bind: C.plan };

/* ---------- other ports ---------- */
sheet('cmp-kinds', 'Five things called “in Rust”',
  'Two drawings. First, a table of five kinds of project with a description and examples: port, rewrite, new engine, extension, bindings. Second, a short text on where fire-crab sits among them, beside the crab.',
  '“Written in Rust” covers five different things, and the pages that follow keep them apart. A port takes the original source and carries it across, so that the new code descends from the old; the fish shell did that with its own C++, and pgrust does it with PostgreSQL’s C. A rewrite is new code that promises the old behaviour, file format or interface, without descending from the old source; Turso does that for SQLite. A new engine shares at most a protocol or a dialect with an older one. An extension leaves the original engine in C or C++ and adds Rust beside it, which is what pgrx is for. Bindings only call the original from Rust. Where fire-crab sits is this book’s reading, not the project’s word; the project calls itself a conversion. Its method is a port’s: every piece is read from Firebird’s C++ source, and the real engine judges every answer. Its code is a rewrite’s: nothing is translated mechanically, and the tool most ports of C begin with, c2rust, reads C99 and not C++. The examples were all read on their own repositories on 19 December 2026.',
  ['method', 'pgrust', 'turso', 'pgrx', 'fish', 'c2rust'], [
    [470, s => s.cap('What a project may mean by “in Rust”').grid(15, 62, 600, [0, 130, 410], ['Kind', 'What it is', 'Examples'], [
      ['Port', 'the original source, carried across; the new code descends from the old', 'fish shell; pgrust'],
      ['Rewrite', 'new code that keeps the old behaviour, files or interface', 'Turso for SQLite; zlib-rs'],
      ['New engine', 'a new design; at most a protocol or a dialect is shared', 'RisingWave; TiKV'],
      ['Extension', 'the original engine stays; Rust is added beside it', 'pgrx; Neon'],
      ['Bindings', 'the original, called from Rust', 'rusqlite; pg_query.rs']], { size: 18, pad: 12, marks: [KIND.port, KIND.rewrite, KIND.fresh, KIND.ext, KIND.bind] })],
    [352, s => s.cap('Where fire-crab sits: this book’s reading')
      .para(24, 90, 'The method is a port’s: each piece is read from the C++ source, and the real engine judges the answer.', 400, 20)
      .para(24, 178, 'The code is a rewrite’s: no transpiler is used, and c2rust reads C, not C++.', 400, 20)
      .t(24, 262, 'The project’s own word is conversion.', 19, { c: MUT, max: 400 }).crab(440, 110, .86), 1],
  ]);

sheet('cmp-pg', 'PostgreSQL and Rust',
  'Two drawings. First, a table of six PostgreSQL-related projects in Rust with their kind and their state in December 2026. Second, a quotation from Tom Lane in 2022 on mixing languages in the PostgreSQL core.',
  'The task asked how the Firebird work compares with “PostgreSQL to Rust”, and the honest answer has two halves. Inside the PostgreSQL project nothing of the kind is happening: the only position found is a message by Tom Lane to pgsql-hackers on 12 September 2022, which says that mixing languages would mean rewriting memory management and error handling, and calls that “pretty much a non-starter”. No later statement by the project was found. What the project’s world does have is Rust beside the C engine: pgrx, a framework for writing extensions in Rust, at version 0.20.1 on 22 November 2026 and listing PostgreSQL 15 to 19; PL/Rust, a procedural language, whose last release was 1.2.8 on 7 March 2024; and pg_query.rs, which wraps the real parser. Neon wrote new storage services in Rust around an unchanged C Postgres; its public repository has been nearly quiet since August 2026. RisingWave and Materialize are new engines in Rust, not ports. Outside the project there is now one real port of the PostgreSQL source to Rust: pgrust, a single vendor’s work, public since 2026, with its own page next.',
  ['tomlane', 'pgrx', 'plrust', 'pgquery', 'neon', 'risingwave', 'materialize', 'pgrust', 'pgParser'], [
    [510, s => s.cap('Read on their repositories, 19 December 2026').grid(15, 62, 600, [0, 150, 372], ['Project', 'Kind', 'State'], [
      ['pgrust', 'port of PostgreSQL 18.6 to Rust, by one vendor', 'v0.4-beta, 22 Oct 2026; “still experimental”'],
      ['pgrx', 'extensions for the C engine, in Rust', 'v0.20.1, 22 Nov 2026; PostgreSQL 15 to 19'],
      ['PL/Rust', 'a procedural language, on pgrx', 'v1.2.8, 7 March 2024'],
      ['pg_query.rs', 'bindings to the real C parser', 'v18.1.0'],
      ['Neon', 'new storage services around C Postgres', 'public repository nearly quiet'],
      ['RisingWave, Materialize', 'new engines in Rust; not ports', 'active']], { size: 17, pad: 11, marks: [KIND.port, KIND.ext, KIND.ext, KIND.bind, KIND.ext, KIND.fresh] })],
    [312, s => s.cap('The PostgreSQL project itself')
      .para(24, 96, '“That’s pretty much a non-starter.”', 420, 26)
      .para(24, 138, 'Tom Lane, pgsql-hackers, 12 September 2022, on mixing a second language into the core.', 400, 18, { c: MUT })
      .para(24, 212, 'No later position of the project was found.', 400, 19), 1],
  ]);

sheet('cmp-pgrust', 'pgrust: four attempts',
  'Two drawings. First, a numbered list of the four attempts the author of pgrust describes: from scratch, a whole transpile, crate by crate, and crate by crate with the seams first. Second, two lists: how pgrust tests itself, and what to keep in mind about it.',
  'pgrust matters to this book because it is the nearest thing anywhere to what fire-crab attempts, and because its author wrote down what failed. The account is in the project’s own post of 16 July 2026. The first attempt wrote Postgres again from nothing, feature by feature, and was abandoned because its internals drifted from the original. The second ran c2rust over the whole of PostgreSQL: about 5.3 million lines of unsafe Rust that passed the regression suite and could not be refactored, since one change touched hundreds of functions. The third rewrote that output crate by crate and died of about ten thousand places where the crates no longer agreed on a type. The fourth did the same with those seams settled first, and is the published code; it was about eight times slower than Postgres at that point, and a faster version followed. The repository pins PostgreSQL 18.6, is licensed AGPL-3.0, does not load C extensions, and aims at production in the first quarter of 2027. Its speed figures are its own and were not checked here. Two differences from fire-crab are plain: pgrust is translated with AI agents from C, which c2rust can read; and its judge is a regression suite plus proofs, where fire-crab’s is the live engine, statement by statement.',
  ['pgrust', 'pgrustBlog', 'pgrustPost', 'pgrustCrit', 'c2rust'], [
    [430, s => s.cap('From the author’s post of 16 July 2026').tl(16, 66, [
      ['1', 'Written again from nothing; abandoned: its internals drifted from Postgres', '', C.plan],
      ['2', 'All of Postgres through c2rust: 5.3 million unsafe lines that pass the tests and cannot be refactored', '', C.plan],
      ['3', 'That output rewritten crate by crate; died of some 10,000 type mismatches between crates', '', C.plan],
      ['4', 'The same, with the seams settled first: passes the regression suite; this is the public code', '', C.ship]], { tw: 44, max: 520, size: 19, gap: 22 })],
    [392, s => s.cap('How it checks itself, and what to keep in mind')
      .list(24, 86, ['Model-checked proofs against the C originals', 'Differential fuzzing against PostgreSQL', 'PostgreSQL’s own regression suite'], 38, 20, 560)
      .dots(24, 218, ['v0.4-beta: “still experimental”', 'One vendor; not part of the PostgreSQL project', 'Speed claims are its own; not checked here', 'C extensions do not load'], 38, 20, 560, C.red), 1],
  ]);

sheet('cmp-sqlite', 'SQLite, MySQL and MariaDB',
  'Three drawings. First, a table of three SQLite projects: Turso Database, libSQL and rusqlite. Second, a list of how Turso tests itself. Third, a list of what was found for MySQL and MariaDB: no port, no Rust in the MariaDB tree, an early idea for plugins in other languages.',
  'SQLite has the best-known Rust effort of any database, and it is a rewrite, not a port. Turso Database, once called Limbo, is a new implementation in Rust that keeps SQLite’s dialect, file format and C interface; its README says it runs in production at several organisations and also that it has “not yet reached 1.0”. Its release on 20 November 2026 was 0.8.4. The same company’s older libSQL is a fork of the C code with Rust around it, and its README now points to Turso. rusqlite is bindings: SQLite stays in C. What Turso shares with fire-crab is the way it is tested. It has a deterministic simulator with a mode that compares it with SQLite, statement for statement, and it adds fuzzing and outside testing by Antithesis. For MySQL and MariaDB a search on 19 December 2026 found no port and no rewrite of either server. MariaDB’s tree has no Rust in it; a MariaDB Foundation post of 3 July 2026 describes plugins written in other languages, task MDEV-40189, as an idea at an early stage. Rust reaches both servers today only from outside, for instance as user-defined functions through the sql-udf crate.',
  ['turso', 'libsql', 'rusqlite', 'mariadb', 'mdev', 'sqludf'], [
    [296, s => s.cap('SQLite: one rewrite, one fork, one set of bindings').grid(15, 62, 600, [0, 150, 372], ['Project', 'Kind', 'State'], [
      ['Turso Database', 'rewrite of SQLite in Rust; same dialect, files and C interface', 'v0.8.4, 20 Nov 2026; “not yet reached 1.0”'],
      ['libSQL', 'fork of the C code, with Rust around it', 'focus has moved to Turso'],
      ['rusqlite', 'bindings; SQLite stays in C', 'in use']], { size: 17, pad: 11, marks: [KIND.rewrite, KIND.ext, KIND.bind] })],
    [224, s => s.cap('How Turso tests a rewrite').list(24, 86, ['A deterministic simulator of the whole database', 'A differential mode: the same statements to SQLite', 'Fuzzing, and outside testing by Antithesis'], 42, 20, 420).crab(508, 122, .5), 1],
    [290, s => s.cap('MySQL and MariaDB, searched on 19 December 2026').dots(24, 88, ['No port and no rewrite of either server was found', 'MariaDB 13.1.2: no Rust in the source tree', 'MDEV-40189, plugins in other languages: an early idea', 'Today: user functions in Rust, from outside'], 44, 20, 570, C.red)],
  ]);

sheet('cmp-ports', 'Ports that finished, and the tools',
  'Two tables. First, four projects that moved to Rust, with what they came from, how they did it and where they stand: fish shell, rav1d, zlib-rs and Bun. Second, four tools for crossing between C or C++ and Rust: c2rust, cxx, bindgen with cbindgen, and the TRACTOR programme.',
  'No database has yet finished a port to Rust, so the finished examples come from elsewhere. The fish shell is the closest in kind to fire-crab: a C++ program moved to Rust piece by piece over almost two years, with C++ and Rust in one build joined by autocxx until the last C++ file was gone. Its post of 28 December 2024 says about 57 thousand lines of C++ became about 75 thousand of Rust, and that the existing end-to-end tests carried the port; version 4.0.0 shipped on 27 February 2025. rav1d took the other road: the C decoder dav1d was run through c2rust and then refactored by hand into safe Rust, with dav1d’s tests on every commit; it is about 5 percent slower than the original, and a bounty for closing the gap ran in 2025. zlib-rs is a rewrite that keeps zlib’s C interface. Bun announced on 8 July 2026 a translation from Zig to Rust, file by file, by AI agents, which is the model pgrust cites. The tools matter for one reason: c2rust and DARPA’s TRACTOR programme read C only, so neither can be pointed at Firebird’s C++. fire-crab’s own bridges use none of these: plain extern "C" functions and a small C++ file.',
  ['fish', 'fishRepo', 'rav1d', 'rav1dRepo', 'rav1dPerf', 'zlibrs', 'bun', 'c2rust', 'cxxcrate', 'autocxx', 'bindgen', 'cbindgen', 'tractor', 'tractorLL'], [
    [430, s => s.cap('Four that moved').grid(15, 62, 600, [0, 110, 210, 400], ['Project', 'From', 'How', 'State'], [
      ['fish shell', 'its own C++', 'piece by piece, C++ and Rust in one build', 'finished: 4.0.0, 27 Feb 2025'],
      ['rav1d', 'dav1d, C', 'c2rust first, then refactored by hand', 'v1.1.0, 6 May 2025; about 5% slower'],
      ['zlib-rs', 'zlib, C', 'rewrite; keeps the C interface', 'v0.6.10, 15 Dec 2026'],
      ['Bun', 'its own Zig', 'file by file, by AI agents', 'announced 8 July 2026']], { size: 17, pad: 11, marks: [KIND.port, KIND.port, KIND.rewrite, KIND.port] })],
    [392, s => s.cap('The tools, and what they read').grid(15, 62, 600, [0, 150, 390], ['Tool', 'What it does', 'Reads'], [
      ['c2rust', 'transpiles to unsafe Rust: “merely the first step”', 'C99 only'],
      ['cxx', 'safe calls between Rust and C++', 'both'],
      ['bindgen, cbindgen', 'generate declarations, each way', 'C; some C++'],
      ['TRACTOR', 'DARPA research: translate C to Rust', 'C only']], { size: 17, pad: 11 })
      .t(315, 366, 'Neither translator can be pointed at Firebird’s C++.', 19, { ...A, c: MUT, max: 600 }), 1],
  ]);

sheet('cmp-table', 'fire-crab beside the others',
  'Two drawings. First, a table of five projects side by side: fire-crab, pgrust, Turso, fish shell and rav1d, with the original, the kind of work, the judge and the state. Second, a list of three earlier Rust projects around Firebird: two clients and a reader of database files.',
  'Side by side, the five have one thing in common and it is not the language: each keeps the original as its judge. The fish shell had its own end-to-end tests; rav1d ran dav1d’s; pgrust runs PostgreSQL’s regression suite and adds proofs against the C functions; Turso replays statements to SQLite; fire-crab sends every statement to a real Firebird 6 and compares. They differ in what they promise. Only fish is finished. rav1d is released and still chasing the original’s speed. Turso and pgrust both say in their own words that they are not ready: “not yet reached 1.0” and “still experimental”. fire-crab says less than either: version 0.5.50 of 24 December 2026 passes 44 percent of the firebird-qa tests that ran, against 85.7 percent for the C++ engine, and the project publishes no percentage of the engine converted. It is also by far the smallest in people: one author, four stars on GitHub and no issues or pull requests on 24 December 2026. Around Firebird, Rust had until now meant clients: rsfbclient and firebirust are drivers, and rfirebird reads database files for study. No other conversion of the engine was found.',
  ['repo', 'rel041', 'runUp', 'pgrust', 'turso', 'fish', 'rav1d', 'rsfbclient', 'firebirust', 'rfirebird'], [
    [520, s => s.cap('Original, kind, judge and state, December 2026').grid(15, 62, 600, [0, 100, 208, 330, 462], ['Project', 'Original', 'Kind', 'Judge', 'State'], [
      ['fire-crab', 'Firebird, C++', 'conversion, slice by slice', 'the live engine: 659 gates', 'v0.5.50; 44% of firebird-qa'],
      ['pgrust', 'PostgreSQL, C', 'port, by AI agents', 'regression suite; proofs', 'v0.4-beta, experimental'],
      ['Turso', 'SQLite, C', 'rewrite', 'simulator; SQLite itself', 'v0.8.4; not yet 1.0'],
      ['fish shell', 'its own C++', 'port, piece by piece', 'its own tests', 'finished in 2025'],
      ['rav1d', 'dav1d, C', 'transpile, then refactor', 'dav1d’s tests', 'released; 5% slower']], { size: 16, pad: 11, marks: [C.rust, KIND.port, KIND.rewrite, KIND.port, KIND.port] })],
    [302, s => s.cap('Rust around Firebird before fire-crab').list(24, 88, ['rsfbclient: a client, v0.30.0', 'firebirust: a pure-Rust driver, v0.6.4', 'rfirebird: reads database files; last commit 2023'], 42, 20, 420)
      .t(24, 236, 'No other conversion of the engine was found.', 19, { c: MUT, max: 420 }).bird(470, 70, .54, 'hold'), 1],
  ]);

/* ---------- the future: QA, speed, OLTP, TPC ---------- */
sheet('qa-sweep', 'QA today: the sweep',
  'Three drawings. First, three large numbers: 659 gates, 31,369 checks the same, 961 unit tests. Second, a table of the nightly run on tag v0.5.50. Third, a list explaining the eleven gates recorded as red.',
  'The future of fire-crab is mostly a question of testing, so this chapter starts with what is tested today. A gate is a shell script that sends the same statements to the real Firebird 6 and to fire-crab and compares the answers; the repository has 659 of them, and running them all is the sweep. The newest sweep recorded in the changelog, for version 0.5.50, says 659 gates and 31,369 checks the same. In CI the reference engine is built from Firebird’s source, build 6.0.0.2182, and the whole sweep runs every night and on every tag. The newest nightly run that had finished well when this book was read, on tag v0.5.50 of 24 December 2026, ran 659 gates in 1,319 seconds and reported 31,355 lines OK and 94 lines different or failed, every one of them on a list. That list, qa/known-red.txt, names 11 gates: six pin behaviour of a newer engine build, 2196, than the reference, and five are measured divergences left open, among them a digit in INT128 and a drift in RDB$CONFIG. The sweep goes red only for news: a gate that fails and is not listed, or a listed count that moved. Not everything was green: the nightly run on tag v0.5.18 went red for one unlisted line, in battery-svc-stats, a gate for the statistics service, and the changelog of 0.5.50 traces it to a fault in the project’s own service client, since fixed; the nightly run on tag v0.5.5 failed, and this book could not establish why; the firebird-qa run on tag v0.5.6 failed as well.',
  ['sweep', 'knownred', 'runNightly', 'engineAction', 'workflows', 'actions', 'cHead'], [
    [226, s => {
      s.cap('Counted at commit 74206224, 24 December 2026');
      [['659', 'gates', C.ship], ['31,369', 'checks the same', C.ship], ['961', 'unit tests', C.slice]].forEach(([n, u, c], i) => s.box(14 + i * 204, 70, 194, 96, c, n, u, { size: 36, ss: 17, mid: 1 }));
      s.t(315, 202, 'A gate asks the real engine and fire-crab the same thing.', 18, { ...A, c: MUT, max: 606 });
    }],
    [286, s => s.cap('The nightly run on tag v0.5.50').grid(15, 62, 600, [0, 280], ['Line in the log', 'Value'], [
      ['Gates run', '659'], ['Lines OK', '31,355'], ['Lines different or failed', '94, all recorded beforehand'], ['Gates recorded red', '11'], ['Time', '1,319 seconds']], { size: 18, pad: 8 }), 1],
    [298, s => s.cap('Known red: eleven gates, each with a reason').list(24, 88, ['6 pin laws of engine build 2196; the reference is 2182'], 40, 20, 570, C.prog)
      .dots(24, 130, ['5 are open divergences, measured and written down', 'Red means news: an unlisted failure or a moved count', 'The run on tag v0.5.18: red for one new line'], 42, 20, 570, C.red)],
  ]);

sheet('qa-upstream', 'firebird-qa: the engine’s own suite',
  'Two drawings. First, a bar chart of how many firebird-qa tests fire-crab passed from 15 to 24 December 2026, rising from 870 to 1,273, with a much longer blue bar for the C++ engine at 2,485. Second, two large numbers: 44.0 percent for fire-crab and 85.7 percent for the engine.',
  'firebird-qa is the Firebird project’s own test suite, written in Python, and it is the nearest thing to an outside examiner that fire-crab has. A runner in the repository starts one fire-crab server per slice of the suite and runs each test file through pytest with the Python driver, at a pinned commit of the suite. The count is of tests that ran: skipped tests are left out, which is why the total moves between 2,893 and 2,899. The first whole-suite figure that stands is 870 of 2,897 on 15 December 2026. From there nearly every tagged version added some: 927 the next day, 971 for v0.2.0, 987 for v0.3.0, 1,004 for v0.4.0, 1,041 for v0.4.1 and 1,273 of 2,893, 44.0 percent, in the CI run on v0.5.50 on 24 December. That run is green. From v0.5.34 of 23 December the runs had been red: 41 tests in the baseline stopped at a Python error in the test code, a missing helper named replace_leading, because the CI installed firebird-qa 0.22.2 from PyPI while the project’s own runs used the plugin from the suite’s repository, which has it. On 24 December the CI was changed to install that plugin too. The changelog counts 1,267 of 2,893. The C++ engine on the same suite passed 2,485 of 2,899, 85.7 percent, when it was measured on 15 December; it has not been measured again, so the two bars are nine days apart. The engine does not pass everything either, which is worth knowing before reading 44 percent as a share of 100. A baseline file lists the tests that pass, and the weekly workflow goes red only when one of those fails twice. What comes next here is in the project’s notes: the runner ranks the first statement fire-crab refused in each failing test, as a list of what to convert.',
  ['fbqa', 'upqa', 'uppass', 'runUp', 'cQaFix', 'todo', 'rel041'], [
    [500, s => s.cap('Tests passed, of those that ran, December 2026').bars(26, 78, [
      ['15 Dec', 870, '870'], ['16 Dec, in CI', 927, '927'], ['v0.2.0, 17 Dec', 971, '971'], ['v0.3.0, 18 Dec', 987, '987'], ['v0.4.1, 19 Dec', 1041, '1,041'], ['v0.5.50, 24 Dec', 1273, '1,273'],
      ['C++ engine, 15 Dec', 2485, '2,485', C.cpp]], { lw: 180, bw: 340, step: 52, size: 19, bh: 24, max: 2899 })
      .t(26, 464, 'The full width of the chart is 2,899 tests.', 18, { c: MUT, max: 580 })],
    [322, s => {
      s.cap('The same suite, two engines');
      s.box(14, 72, 296, 120, C.rust, '44.0%', 'fire-crab: 1,273 of 2,893, 24 December 2026', { size: 44, ss: 17, mid: 1 });
      s.box(320, 72, 296, 120, C.cpp, '85.7%', 'C++ engine: 2,485 of 2,899, 15 December 2026', { size: 44, ss: 17, mid: 1 });
      s.para(24, 238, 'Skipped tests are not counted. The engine was measured once and not again.', 580, 19, { c: MUT });
    }, 1],
  ]);

sheet('qa-lessons', 'When the tests were wrong',
  'Three drawings. First, a short timeline of 15 December 2026: a score of 73.7 percent published, found wrong, and corrected to 30.0 percent. Second, a text about the gate that checks the gates. Third, a list of two other numbers the project took back.',
  'A differential test is only as good as its two sides, and fire-crab’s history has three places where one side was not what it seemed. They are in this book because the project wrote them down itself, and because they say more about its future than a green badge does. On 15 December 2026 the first whole run of firebird-qa came out at 2,133 of 2,894, 73.7 percent, and was committed. The same day it was found that the suite’s plugin had sent isql, gbak and gfix to the port of the real engine, so a large part of that score was Firebird testing Firebird. The corrected figure was 870 of 2,897, 30.0 percent, and the changelog keeps both. Another time a sweep went green while measuring nothing, for a similar reason: the gates found the real engine on port 3050 and compared it with itself. The answer was a gate for the gates, qa/gate-selfcheck.sh, which later also caught gates sharing one log file and reporting 44 differences that were not there. Two speed figures were withdrawn the same way: a page census quoted in terabytes a second, and a forced-writes timing that turned out to measure a network delay. The changelog’s phrase for the habit is “named here rather than left as a good number”.',
  ['cQaWrong', 'cQaFix', 'selfcheck', 'changelog', 'qadoc', 'todo'], [
    [278, s => s.cap('15 December 2026: a score published and taken back').tl(16, 66, [
      ['15 Dec', '2,133 of 2,894 pass: 73.7 percent', '466d3f4c', C.red],
      ['15 Dec', 'Found: isql, gbak and gfix had gone to the real engine’s port', '', C.prog],
      ['15 Dec', 'Corrected: 870 of 2,897, 30.0 percent', '165fe258', C.ship]], { max: 400, size: 19, gap: 18 })],
    [278, s => s.cap('The gate that checks the gates')
      .para(24, 90, 'A sweep once went green while measuring nothing: the gates had found the real engine on port 3050 and compared it with itself.', 410, 20)
      .para(24, 196, 'gate-selfcheck.sh now tests the gates. It later caught 44 false differences.', 410, 19, { c: MUT }).crab(462, 96, .7), 1],
    [254, s => s.cap('Other numbers the project withdrew').dots(24, 88, ['A page census quoted as 2 terabytes a second', 'A forced-writes timing that measured a network delay'], 42, 20, 570, C.red)
      .para(24, 184, '“Named here rather than left as a good number.”', 580, 21).t(24, 216, 'CHANGELOG.md', 16, { c: MUT })],
  ]);

const B = [['attach and detach', .88], ['SELECT 1', 1.35], ['primary key lookup', 1.59], ['index lookup', 1.44], ['index range, about 1%', 1.83], ['COUNT(*) scan', 2.41], ['scan, unindexed filter', 1.98], ['LIKE scan', 2.02], ['SUM of an expression', 1.69], ['GROUP BY', 1.45], ['ORDER BY, FIRST 10', 2.33], ['fetch 2,000 rows', 2.18], ['join on primary key', 1.99], ['IN subquery', 2.40], ['correlated EXISTS', 3.84], ['DISTINCT', 1.62], ['window ROW_NUMBER', .70], ['INSERT and COMMIT', 1.71], ['UPDATE by key, COMMIT', 1.03], ['UPDATE 1%, ROLLBACK', .20], ['PSQL loop, 10,000 steps', 8.33], ['PSQL, 200 lookups', 7.07]];
sheet('perf', 'Speed today, statement by statement',
  'Two drawings. First, a bar chart of 22 kinds of statement, each bar the time fire-crab took divided by the time the C++ engine took: three bars are green and below one, nineteen are above, the longest at 8.33 and 7.07 for two PSQL loops. Second, the script’s own warning that this is a comparison and not a benchmark.',
  'The repository does hold performance numbers against the C++ engine, of one modest kind. A script, qa/bench.sh, builds a table of 20,000 rows and times 22 kinds of statement on the real engine and on fire-crab, in milliseconds per statement with the cost of the isql session taken out; CI runs it three times and keeps the median. The bars are the ratios from the run on tag v0.5.50 on 24 December 2026, on a GitHub runner; they are in that run’s log and not in a file of the repository. Below one, fire-crab was the faster: attach, a window function and an UPDATE of one row in a hundred that is rolled back, at 0.20. Everything that reads many rows is slower, between 1.4 and 3.9 times, and the project’s notes name the cause: the executor materialises every field of every row. The two loops in procedural SQL are the far end, 8.33 and 7.07 times; twelve days earlier, on 12 December, the first of them took 8.5 seconds. The geometric mean of the 22 ratios, worked out for this book, is 1.76. The script’s header says what this is: “a comparison on one box at one moment, not a benchmark”. It is one session, one small table, no concurrency. Nothing was found that compares backup, bulk loading or forced writes with the engine.',
  ['bench', 'runNightly', 'todo', 'qadoc', 'changelog'], [
    [612, s => { s.cap('fire-crab’s time over the engine’s: below 1 is faster').bars(26, 62, B.map(([l, v]) => [l, v, v.toFixed(2), v < 1 ? C.ship : C.rust]), { lw: 236, bw: 290, step: 24.6, size: 17, bh: 15, max: 8.33 });
      const x1 = 26 + 236 + 290 / 8.33; s.a(`<path d="M${x1.toFixed(1)} 58V${(62 + 22 * 24.6).toFixed(0)}" stroke="#4a3a34" stroke-width="1.2" stroke-dasharray="4 4" opacity=".6"/>`); }],
    [210, s => s.cap('What the numbers are')
      .para(24, 88, '“A comparison on one box at one moment, not a benchmark.”', 580, 21)
      .para(24, 126, 'qa/bench.sh: 20,000 rows, one session, the median of three runs in CI on tag v0.5.50, 24 December 2026. The engine is build 6.0.0.2182.', 580, 18, { c: MUT }), 1],
  ]);

sheet('oltp-tpc', 'OLTP-EMUL and TPC',
  'Three drawings. First, a table of how many tables, views, procedures and functions of the OLTP-EMUL workload the engine and fire-crab each build. Second, the five steps of the OLTP-EMUL plan, the first done and the rest planned. Third, a list saying that no TPC benchmark exists or is planned in the repository.',
  'A statement timed alone says little about a database under load, and here the book has to report mostly what does not exist yet. OLTP-EMUL is the Firebird project’s own workload: a warehouse application in SQL whose score is business actions per minute. fire-crab’s plan for it has five steps, and only the first is done: building the workload’s database, five scripts through isql, on the engine and on fire-crab, every week in CI. That step is itself a test of DDL. In the run on tag v0.5.50 on 24 December 2026 the engine built all of it, and fire-crab built 39 of 57 tables, 27 of 99 views, 29 of 117 procedures and 7 of 32 functions, refusing 334 statements; that sum was made for this book from the log. Eight days earlier it had built 5 views. The remaining steps are planned and not started: one session of the workload, many sessions at once, which needs the lock manager and the versioning to hold between connections, then a score beside the engine’s. As for TPC, a search of the whole repository on 24 December 2026 found no mention of TPC-C, TPC-H, TPC-B, HammerDB, sysbench or pgbench. No TPC-style benchmark has been run, and none is in the project’s plans. This book therefore prints no such number, and anyone who quotes one for fire-crab did not get it from the repository.',
  ['oltp', 'oltpsh', 'runOltp', 'todo', 'tpc', 'workflows'], [
    [276, s => s.cap('OLTP-EMUL, step 1: objects built on tag v0.5.50').grid(15, 62, 600, [0, 220, 400], ['Object', 'C++ engine', 'fire-crab'], [
      ['Tables', '57', '39'], ['Views', '99', '27'], ['Procedures', '117', '29'], ['Functions', '32', '7']], { size: 18, pad: 8, cc: { 1: C.cpp, 2: C.rust } })
      .t(315, 256, 'fire-crab refused 334 statements; the engine none.', 18, { ...A, c: MUT, max: 600 })],
    [274, s => s.cap('The plan for OLTP-EMUL').list(24, 88, ['1. Build the workload’s database: done, weekly in CI'], 38, 20, 570)
      .dots(24, 128, ['2. One session of the workload: planned', '3. Many sessions at once: planned', '4. A score beside the engine’s: planned'], 40, 20, 570), 1],
    [260, s => s.cap('TPC-style benchmarks').dots(24, 88, ['No TPC-C, TPC-H or TPC-B run exists', 'None is mentioned in the project’s plans', 'No backup, bulk-load or fsync timings'], 42, 20, 400, C.red)
      .t(24, 226, 'Searched in the whole repository, 24 December 2026.', 17, { c: MUT, max: 420 }).bird(476, 60, .5, 'down')],
  ]);

sheet('next', 'What comes next',
  'Two drawings. First, a table of five lines of work with what is open in each: architecture, depth, speed, workload and missing subsystems. Second, the official Firebird logo and the crab side by side with a list of where to follow the project.',
  'Nothing on this page is a promise; it is the project’s own list of what is open, read on 24 December 2026. The architecture comes first: moving SQL out of the wire server and onto the route the engine itself has, compiler, optimizer and executor, which served 39 percent of traced SELECTs on 12 December. Then depth: the roadmap ranks wrong answers above refusals, and the firebird-qa runner already prints which refused statement blocks the most tests. Speed has its own list in TODO.md, led by scans that decode every field. The workload is OLTP-EMUL’s steps two to four. And whole subsystems are still absent by the project’s own account: replication, encryption, external data sources, UDR and plugins that run, Windows, a client library and tools of its own. Two things would change how the numbers in this book read, and both are this book’s suggestion, not the project’s plan: measuring the C++ engine on firebird-qa again beside each fire-crab run, and a benchmark with many sessions. The places to follow are few: the repository, the status page that CI updates, the releases, and crates.io. The four earlier books on this site cover Firebird’s history, its drivers, the engine from version 3 to 6, and Firebird against PostgreSQL and the SQL standard.',
  ['roadmap', 'plan', 'todo', 'repo', 'site', 'rel', 'cratesio', 'book1', 'book2', 'book3', 'book4'], [
    [440, s => s.cap('Open, by the project’s own lists').grid(15, 62, 600, [0, 150], ['Line of work', 'What is open'], [
      ['Architecture', 'SQL out of the wire server; typed locks; cache eviction; garbage collection in the background'],
      ['Depth', 'wrong answers first, then refusals; the firebird-qa list of refused statements'],
      ['Speed', 'scans that decode every field; correlated subqueries; PSQL loops'],
      ['Workload', 'OLTP-EMUL: one session, many sessions, a score'],
      ['Not there yet', 'replication, encryption, UDR, Windows, a Rust client and tools']], { size: 18, pad: 11, marks: [C.prog, C.prog, C.prog, C.plan, C.plan] })],
    [382, s => s.cap('Where to follow it').list(24, 92, ['github.com/mariuz/fire-crab', 'mariuz.github.io/fire-crab: status, from CI', 'Releases: v0.1.0 to v0.5.50 so far', 'crates.io: 14 crates at 0.5.50'], 44, 20, 380)
      .bird(384, 150, .5, 'hold').crab(480, 240, .56)
      .t(24, 300, 'Read at commit 74206224, 24 December 2026.', 18, { c: MUT, max: 380 }), 1],
  ]);
};
