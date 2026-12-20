// FlameRobin in 2026, pages 9 to 15: Firebird 6, the SQL editor, the data grid, the look, the tools, the MCP server, the packages.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo, IMG }) => {

sheet('fb6', 'Firebird 6: ahead of the engine',
  'Two drawings. First, a table of eleven Firebird 6 features with two columns: what FlameRobin offers, and the state of that feature on the Firebird roadmap of October 2026. Eight rows are completed in the engine, two are in review, one waits for a pull request, and the last row, temporal tables and vectors, is not on the roadmap. Second, three notes beside the official Firebird logo.',
  'Firebird 6 is not released; the engine’s roadmap, last updated in October 2026, expects an alpha at the end of 2026. FlameRobin’s own roadmap nevertheless has a Firebird 6 phase, and release 26.7.7 of 24 July declares it complete. This page sets the two lists side by side. Where the engine has finished a feature, FlameRobin’s support can be tried against a snapshot build: schemas appear as a level of the tree, with dialogs to create, alter and drop them; tables and indexes show their tablespace; named arguments, GREATEST, LEAST, UNLIST and ANY_VALUE are highlighted and completed; SQL SECURITY can be changed from a dialog. For JSON functions and the ROW type the engine’s work is still in review, and CSV external tables wait for a pull request, so FlameRobin’s support there was written against a design, not a release. Two items go further than the roadmap: release 26.7.8 adds a dialog for system-versioned temporal tables, and 26.7.11 adds a viewer for a VECTOR type together with an installer for fbvector, an extension package by the same maintainer. Neither is among the 44 items of the Firebird 6 roadmap. This book did not test any of these features against a server; it reports what the release notes and the roadmap say.',
  ['done', 'fbroad', 'fb6docs', 'r2652', 'r2677', 'r2678', 'r26711', 'fbvector', 'wfCi', 'book3'], [
    [500, s => s.cap('FlameRobin’s list against the Firebird roadmap').grid(15, 62, 600, [0, 210, 420], ['Firebird 6 feature', 'In FlameRobin', 'Engine roadmap'], [
      ['SQL schemas', 'tree level, dialogs (26.7.7)', 'completed'],
      ['Tablespaces', 'shown; in create dialogs', 'completed'],
      ['EXPLAIN statement', 'plans as a tree', 'completed'],
      ['Named arguments', 'editor (26.5)', 'completed'],
      ['GREATEST, LEAST, UNLIST, ANY_VALUE', 'highlighting, completion', 'completed'],
      ['SQL SECURITY changes', 'a dialog (26.5)', 'completed'],
      ['Underscores in numbers', 'editor (26.7.7)', 'completed'],
      ['Collation in the data type', 'column SQL (26.7.7)', 'completed'],
      ['JSON functions', 'completion; a JSON editor', 'in review'],
      ['ROW data type', 'type handling (26.7.7)', 'in review'],
      ['CSV external tables', 'described in the docs', 'pending pull request'],
      ['Temporal tables; VECTOR', 'dialogs (26.7.8, 26.7.11)', 'not on the roadmap']], { size: 16, pad: 8, marks: [D.ok, D.ok, D.ok, D.ok, D.ok, D.ok, D.ok, D.ok, D.open, D.open, D.open, D.grey] })],
    [322, s => s.cap('How far this can be checked').dots(24, 92, ['Tests also run against a Firebird 6 snapshot server;', 'that job is allowed to fail.', 'No released Firebird has these features yet.', 'This book tested none of them itself.'], 36, 19, 400, D.open)
      .logo('fb', 486, 76, 120), 1],
  ]);

/* ---------- the SQL editor ---------- */
sheet('editor', 'The SQL editor stops freezing',
  'Two drawings. First, a diagram: the SQL editor window on the left, with a timer reading executing and a Cancel button; an arrow to a worker thread in the middle; an arrow on to the Firebird server, marked with the official Firebird logo. A second arrow under them shows Cancel going to the server as a raise and then as an abort. Second, a dated list of eight editor changes from April to December.',
  'Until November a long query froze the window that ran it. FlameRobin executed SQL on the same thread that draws the user interface, so while the server worked, nothing could be clicked, not even Cancel. Issue #752 changed that, and release 26.11.1 of 3 November carries it: SELECT, INSERT, UPDATE, DELETE, MERGE, EXECUTE BLOCK and EXECUTE PROCEDURE now run on a worker thread, the status bar shows the elapsed time, and the statement can be cancelled through Firebird’s own cancel call. Two days later a Cancel button joined the timer; pressing it asks the server to raise an error in the statement, and if that does not help, a second step aborts the connection’s operation. The rest of the list is smaller and adds up. Keyboard shortcuts can be changed (#541). Completion knows the members of packages. The statistics of a run are folded into sections, plan, page reads, record counts, memory, with earlier runs kept in a history tab (#780). Opening a new editor on a remote database became faster through three fixes in two days, after a user measured it (#822). And since 26.12.12 a lost connection can be re-established without closing the editors or losing unsaved SQL.',
  ['i752', 'r26111', 'r26113', 'p541', 'i780', 'r261110', 'p803', 'p842', 'r261210', 'p863', 'r261212', 'blog', 'whatsnew'], [
    [404, s => {
      s.cap('A statement, since 26.11.1');
      s.box(20, 70, 190, 100, D.fr, 'SQL editor', 'the thread that draws the window stays free', { size: 22, ss: 16 });
      s.tag(40, 184, 150, 'Executing... 00:12', D.grey, { h: 30, size: 16 });
      s.arr(214, 120, 246, 120).box(250, 70, 170, 100, D.eng, 'Worker thread', 'runs the statement and waits', { size: 21, ss: 16 });
      s.arr(424, 120, 456, 120).logo('fb', 470, 62, 116).t(528, 204, 'Firebird server', 18, { ...A, c: MUT });
      s.tag(40, 262, 150, 'Cancel', D.red, { h: 36, size: 19 });
      s.arr(194, 280, 246, 280, D.red).box(250, 250, 170, 60, D.red, 'raise', 'stop this statement', { size: 20, ss: 15 });
      s.arr(424, 280, 446, 280, D.red).box(450, 250, 160, 60, D.red, 'abort', 'if raise is ignored', { size: 20, ss: 15 });
      s.t(24, 352, 'Before, the same thread did everything,', 19, { c: MUT }).t(24, 376, 'and a long query froze the whole window.', 19, { c: MUT });
    }],
    [418, s => s.cap('The editor through the year').tl(20, 60, [
      ['27 Apr', 'Keyboard shortcuts can be changed', '#541'],
      ['3 Nov', 'Statements run on a worker thread; a live timer', '#752', D.ok],
      ['5 Nov', 'A Cancel button that can escalate to an abort', '26.11.3'],
      ['6 Nov', 'Completion of package members', '26.11.4'],
      ['28 Nov', 'Statistics in folded sections; a history tab', '#780'],
      ['11 Dec', 'Opening an editor is faster: three fixes', '#822'],
      ['13 Dec', 'Completion list: up to 50 rows, resizable', '#842 #843'],
      ['15 Dec', 'Reconnect keeps editors and unsaved SQL', '#863']], { tw: 84, max: 392, c: D.fr, gap: 10 }), 1],
  ]);

sheet('grid', 'The data grid',
  'Two drawings. First, a diagram of fetching: the Firebird server, marked with its official logo, sends rows to a worker thread, which fills a row buffer, from which the grid paints only the rows on screen; under it a row of seven export formats. Second, a table of eight changes to the grid with their issue numbers.',
  'The grid is where a query’s answer is read, and in 2026 it changed in the same direction as the editor: work moved off the thread that draws. A user reported in August that SELECT * on a table of about 100,000 rows fetched slowly and froze the interface (#679); the same wish had been filed in 2020 (#125). Release 26.8.4 moved fetching to a background thread and made scrolling ask only for the rows that are visible, and later releases repaired what that broke: sorting on partly fetched results, the last row, blank rows. In November filtering got the same treatment; the filter is applied in the background a moment after typing stops. Other changes are about reading values. Text with line breaks can be shown on several lines. A CHAR(16) column of binary data, the usual home of a UUID, is shown in readable form. TIME and TIMESTAMP WITH TIME ZONE show the zone’s name. Results can be exported as CSV, TSV, JSON, XLSX, HTML and Markdown, by the README, and table data can be exported and imported as JSON and XML since 26.10.1. One December fix is worth naming because of what it prevented: deleting rows in a sorted or filtered grid could delete other rows than the ones shown (#838).',
  ['i679', 'r2684', 'r261110', 'p532', 'p838', 'r26101', 'readme', 'whatsnew'], [
    [392, s => {
      s.cap('Fetching, since 26.8.4');
      s.logo('fb', 28, 66, 96).t(76, 186, 'server cursor', 17, { ...A, c: MUT });
      s.arr(130, 114, 150, 114).box(154, 76, 160, 80, D.eng, 'Worker thread', 'fetches in batches', { size: 20, ss: 15 });
      s.arr(314, 114, 338, 114).box(342, 76, 134, 80, D.eng, 'Row buffer', 'all fetched rows', { size: 20, ss: 15 });
      s.arr(480, 114, 502, 114).box(506, 76, 104, 80, D.fr, 'Grid', 'visible rows', { size: 20, ss: 15 });
      s.t(24, 238, 'Export formats named in the README:', 19, { c: MUT });
      ['CSV', 'TSV', 'JSON', 'XML', 'XLSX', 'HTML', 'Markdown'].forEach((t, i) => s.tag(24 + i * 82, 254, i === 6 ? 94 : 74, t, i === 3 ? D.grey : D.ok, { h: 32, size: 16 }));
      s.t(24, 326, 'XML is for whole tables, with JSON, since 26.10.1 (#742).', 18, { c: MUT, max: 580 }).t(24, 356, 'The window can be used while rows arrive.', 19, { max: 580 });
    }],
    [430, s => s.cap('Eight changes').grid(15, 62, 600, [0, 440], ['What changed', 'Where'], [
      ['Rows are fetched in the background', '#679, 26.8.4'],
      ['A filter that waits until typing stops', '#773'],
      ['Text on several lines in a cell, on request', '#648'],
      ['UUIDs in CHAR(16) binary columns are readable', '#714'],
      ['Time zone names in TIME and TIMESTAMP columns', '#781'],
      ['Table data in and out as JSON and XML', '#742'],
      ['Column widths that fit the data', '#532'],
      ['The right rows deleted in a sorted grid', '#838']], { size: 17, pad: 9 }), 1],
  ]);

sheet('look', 'Dark mode, sharp icons, three layouts',
  'Two drawings. First, three small sketches of window layouts side by side: separate windows, SQL editors as tabs beside a docked tree, and dockable panes around the tree. Second, a dated list of eight changes to the look of the program from April to December.',
  'A program from 2004 shows its age first in how it looks, and much of the visible work of 2026 went there. Dark mode arrived on 29 April with release 26.4.2: with wxWidgets 3.3 the menus and dialogs follow it too, and a preference chooses between the system’s setting, always light and always dark (#554). In May the icons were redrawn as SVG and handed to the toolkit in a way that lets it scale them, so the tree and the toolbars stay sharp on 4K screens. In June the property pages, which had been drawn by an old HTML widget, moved to a web view, with a fallback where none is available; the same release series turned the FlameRobin logo into an SVG, with a second file that adds a light ring for dark backgrounds. In July the colours of the default light theme were replaced after a user’s report with the title “Hex-rated Crisis” (#642). December brought the change long-time users will notice most: a preference for the window layout. The default is still separate windows, as it has always been; the other two put SQL editors in tabs of the main window, or make the tree and the property pages dockable panes. The idea came from a discussion opened on 12 December and was released two days later.',
  ['p554', 'r2642', 'r26512', 'r2660', 'r2664', 'r2671', 'p728', 'd841', 'p851', 'p853', 'r261211', 'p857', 'frlogo'], [
    [376, s => {
      s.cap('The window layout, a choice since 26.12.11');
      const win = (x, y, w, h, c) => shadow(x + w / 2, y + h + 2, w * .46, 4) + R(x, y, w, h, '#fffdf4', 3) + R(x, y, w, 12, c, 3);
      s.a(win(24, 96, 96, 70, D.fr) + win(70, 142, 104, 76, D.eng) + win(110, 196, 84, 64, D.eng));
      s.a(win(222, 96, 186, 164, D.fr) + R(228, 112, 46, 142, '#e9dcc0', 2) + R(280, 112, 40, 14, D.eng, 2) + R(324, 112, 40, 14, tone(D.eng, .3), 2) + R(280, 130, 122, 124, '#fbf4e3', 2));
      s.a(win(424, 96, 186, 164, D.fr) + R(430, 112, 46, 142, '#e9dcc0', 2) + R(482, 112, 122, 76, '#fbf4e3', 2) + R(482, 194, 58, 60, '#f1e6cc', 2) + R(546, 194, 58, 60, '#f1e6cc', 2));
      s.t(108, 290, 'Separate windows', 19, A).t(108, 314, 'the default', 16, { ...A, c: MUT });
      s.t(315, 290, 'Editors as tabs', 19, A).t(315, 314, 'tree docked on the left', 16, { ...A, c: MUT });
      s.t(517, 290, 'Dockable panes', 19, A).t(517, 314, 'like an IDE', 16, { ...A, c: MUT });
      s.t(315, 350, 'Chosen under Preferences; it takes effect after a restart.', 17, { ...A, c: MUT, max: 590 });
    }],
    [446, s => s.cap('The look through the year').tl(20, 60, [
      ['29 Apr', 'Dark mode: system, always light or always dark', '#554', D.ink],
      ['15 May', 'SVG icons that stay sharp on 4K screens', '26.5.12'],
      ['5 Jun', 'Property pages are drawn by a web view', '26.6.0'],
      ['8 Jun', 'The logo as SVG, with a variant for dark mode', '26.6.4'],
      ['1 Jul', 'New colours for the default light theme', '#642'],
      ['29 Sep', 'A font of your choice for the tree', '#728'],
      ['14 Dec', 'Three window layouts to choose from', '#851 #853', D.ok],
      ['19 Dec', 'Icons follow the screen scale on Linux', '#857']], { tw: 84, max: 392, c: D.fr, gap: 12 }), 1],
  ]);

sheet('tools', 'Monitors and tools',
  'Two drawings. First, a table of nine tools added in 2026 with what each shows or does and the release it came in: the session monitor, memory diagnostics, the benchmark, maintenance, the replication status, the security matrix, the backup scheduler, schema comparison and the routine executor. Second, a short list about the benchmark beside the FlameRobin logo.',
  'Besides the tree, the editor and the grid, FlameRobin gained a shelf of tools in 2026. Most read Firebird’s monitoring tables, the MON$ tables, and show them without SQL: who is connected, which statements run, which transactions are open, with buttons to cancel a statement or disconnect a session; how much memory the server uses; how often the statement cache is hit. A maintenance dialog starts a sweep or a validation and can use Firebird 5’s parallel workers. A security matrix shows the 27 system privileges of Firebird 4 and later for each user and role. A backup scheduler does not run backups itself: it writes scripts for gbak or nbackup with a schedule, compression, encryption and upload, by its release notes. The tool with the most history behind it is Performance Benchmark & Diagnosis, proposed in issue #641 and written by the contributor nLeonardt95 in five pull requests in October. It measures a Firebird system, processor, commit time, bulk writes, disk reads with a small cache, collects facts about the machine, and writes a report that scores each part out of 1000 and can be compared with another run. On Windows, crashes are caught by Crashpad and kept as dump files since June. How well each of these works in daily use is not something this book measured.',
  ['done', 'r2677', 'r26711', 'r26712', 'r26512', 'r2652', 'i641', 'p734', 'p745', 'r26100', 'r26101', 'benchdoc', 'crashpad'], [
    [600, s => s.cap('Added in 2026').grid(15, 62, 600, [0, 178, 516], ['Tool', 'What it shows or does', 'Since'], [
      ['Session monitor', 'connections, statements, transactions; cancel and disconnect', '26.7.7'],
      ['Memory diagnostics', 'memory use and pools; the compiled statement cache', '26.7.11'],
      ['Benchmark & Diagnosis', 'measures CPU, commits and disk; a scored report', '26.10.0'],
      ['Maintenance', 'sweep, validation, in-place upgrade, parallel workers', '26.5'],
      ['Replication status', 'replica mode and running replicators', '26.5.12'],
      ['Security matrix', 'the 27 system privileges, by user and role', '26.7.12'],
      ['Backup scheduler', 'writes backup scripts with schedule and upload', '26.7.12'],
      ['Schema comparison', 'two databases compared; a migration script', '26.7.7'],
      ['Routine executor', 'a form for the parameters of a procedure', '26.7.7']], { size: 17, pad: 9 })],
    [222, s => s.cap('The benchmark').list(24, 84, ['Asked for in issue #641, in July', 'Five pull requests by nLeonardt95, in October', 'Reports as HTML and Markdown; two runs compared'], 40, 19, 440, D.ok).logo('fr', 520, 62, 124), 1],
  ]);

/* ---------- MCP ---------- */
sheet('mcp', 'An MCP server inside',
  'Two drawings. First, a diagram: an AI assistant on the left, FlameRobin started with the option mcp in the middle, marked with its logo, and the Firebird server on the right, marked with the official Firebird logo; the first arrow is labelled JSON-RPC over standard input and output. Second, the eleven tools the server offers, as two columns of names.',
  'On 18 June 2026 a commit added a server for the Model Context Protocol, the convention by which AI assistants call outside tools. Started as flamerobin --mcp, the program opens no window; it reads requests on standard input and answers on standard output, and an assistant such as Claude Desktop, Gemini CLI or Cursor can be configured to start it. The assistant then sees FlameRobin’s registered databases and can ask for their structure, the SQL of an object or a query plan. The README lists eleven tools. Seven only read: the list of databases, the schema, the SQL of an object, performance and memory figures, the active sessions, a query plan. One compares two schemas and writes a migration script. Three act: execute_query runs SQL, and by the README that includes statements that change data; cancel_statement stops a running statement; recalculate_index_stats recomputes index statistics. So an assistant connected this way works with the rights of the registered database user, and the how-to in the docs folder is the place to read before trying it on a database that matters. The server is written in C++ inside the program, in src/mcp; this book read its documentation and did not run it.',
  ['cmMcp', 'mcpdoc', 'readme', 'agents', 'r2677', 'r26711'], [
    [404, s => {
      s.cap('flamerobin --mcp');
      s.box(20, 96, 170, 110, D.ci, 'AI assistant', 'an MCP client: it starts the program and sends requests', { size: 21, ss: 15 });
      s.arr(194, 136, 240, 136).arr(240, 166, 194, 166);
      s.box(244, 96, 180, 110, D.fr, 'FlameRobin', 'no window; its registered databases', { size: 21, ss: 15 }).logo('fr', 300, 214, 84);
      s.arr(428, 136, 474, 136).arr(474, 166, 428, 166).logo('fb', 482, 90, 116).t(540, 232, 'Firebird', 19, { ...A, c: MUT });
      s.t(106, 240, 'JSON-RPC over', 17, { ...A, c: MUT }).t(106, 262, 'standard input and output', 17, { ...A, c: MUT });
      s.t(24, 340, 'In the source since 18 June 2026; eleven tools by December.', 19, { max: 580 }).t(24, 368, 'It acts with the rights of the registered database user.', 18, { c: MUT, max: 580 });
    }],
    [418, s => {
      s.cap('The eleven tools');
      const L = [['list_databases', 0], ['get_schema', 0], ['get_metadata_ddl', 0], ['explain_query', 0], ['get_performance_stats', 0], ['get_memory_diagnostics', 0], ['list_active_sessions', 0], ['compare_schemas', 1], ['execute_query', 2], ['cancel_statement', 2], ['recalculate_index_stats', 2]];
      L.forEach(([t, k], i) => { const x = i < 6 ? 24 : 324, y = 82 + (i < 6 ? i : i - 6) * 44; s.a(R(x, y - 20, 10, 28, [D.ok, D.eng, D.open][k], 2)).t(x + 20, y, t, 20, { c: CODE, max: 270 }); });
      s.a(R(24, 344, 10, 22, D.ok, 2) + R(164, 344, 10, 22, D.eng, 2) + R(364, 344, 10, 22, D.open, 2));
      s.t(42, 361, 'reads', 17, { c: MUT }).t(182, 361, 'compares, writes a script', 17, { c: MUT }).t(382, 361, 'acts on the database', 17, { c: MUT });
    }, 1],
  ]);

/* ---------- packages ---------- */
sheet('platforms', 'Ten files in every release',
  'Two drawings. First, a table of four platforms and the files a release carries for each: Windows, Linux, macOS, and FreeBSD with none. Second, a bar chart of downloads of the 2026 release files by kind, from 13,120 for the installer of the early releases down to 457 for the Linux tarball.',
  'A release of FlameRobin in December 2026 has ten files attached, all built by GitHub Actions from the tag. For Windows there are four: an MSI installer and a portable ZIP, each for 64-bit and 32-bit; the MSI replaced the older setup program on 19 June, and the portable ZIP, which needs no installation and since 26.12.13 keeps its settings in its own folder, appeared on 10 June. Since November the Windows packages include Firebird’s embedded engine, so a database file can be opened without a server. For Linux there are four ways in: a .deb for Ubuntu 24.04 and Debian 13 or later; a tarball with an install.sh that installs for one user without root on any distribution with glibc 2.39 or later, with a checksum file beside it; a Flatpak file; and a Snap file. For macOS there is a zip with the application, built on Apple silicon; a script in the repository signs and notarizes it. FreeBSD is named among the project’s goals, but no release carries a file for it. GitHub counted 37,507 downloads of the 2026 release files by 20 December; more than four in five are for Windows. Not every release is complete: 26.12.12, for one, has no macOS file.',
  ['releases', 'r261214', 'r261213', 'r261212', 'wfRel', 'linux', 'installsh', 'portable', 'embedded', 'macos', 'flatpak', 'snapyaml', 'r26116', 'r2697', 'p844'], [
    [430, s => s.cap('What release 26.12.14 carries').grid(15, 62, 600, [0, 120], ['Platform', 'Files'], [
      ['Windows', 'MSI installer, 64-bit and 32-bit; portable ZIP, 64-bit and 32-bit; the embedded Firebird engine inside'],
      ['Linux', '.deb for Ubuntu 24.04+ and Debian 13+; tar.gz with install.sh for glibc 2.39+, and its SHA-256; a Flatpak file; a Snap file'],
      ['macOS', 'a zip with FlameRobin.app, built on Apple silicon'],
      ['FreeBSD', 'named in the goals; no file in the releases']], { size: 18, pad: 12, marks: [D.eng, D.ok, D.ci, D.grey] }).logo('fr', 520, 318, 100)],
    [392, s => s.cap('Downloads of the 2026 release files, by kind').bars(24, 64, [['Setup .exe, to June', 13120, '13,120'], ['MSI, 64-bit', 10072, '10,072'], ['Portable ZIP', 5567, '5,567'], ['MSI, 32-bit', 2329, '2,329'], ['macOS zip', 1927, '1,927'], ['.deb', 1783, '1,783'], ['Flatpak', 1190, '1,190'], ['Snap', 708, '708'], ['Linux tar.gz', 457, '457']], { lw: 180, bw: 290, step: 30, size: 18, bh: 17, c: D.eng })
      .t(24, 362, '37,507 in all, as GitHub counted them on 20 December 2026.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
