// Firebird and .NET in 2026, pages 14 to 25: the ADO.NET provider, what is open, the EF6 provider, tests, people and what comes next.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { at, db } = K;
module.exports = ({ sheet, D }) => {

/* ---------- the ADO.NET provider ---------- */
sheet('ado', 'ADO.NET: a year on master',
  'Two drawings. First, a dated list: FirebirdClient 10.3.4 on 15 November 2025, 11.0.0-alpha1 on 17 December 2025, and then a whole year, 2026, with work on master and no package. Second, the milestone for the next version: ten items closed and four open, drawn as a bar, with the four open ones listed.',
  'The plain fact about the ADO.NET provider in 2026 is that no version of it was published. The newest stable package, 10.3.4, dates from 15 November 2025; its milestone holds one item, a completed list of server error messages. A month later came 11.0.0-alpha1, the first package of a new major version: no .NET Framework any more, and the provider’s own logging interface replaced by the standard one. That alpha is still the newest prerelease, and master still carries its version number. What happened in 2026 happened on master: fixes to the Firebird 4 value types in October, the move to .NET 10 and 11 in November, and a group of merges in December. The milestone FirebirdClient-vNext shows the state: ten items closed, four open. So an application on NuGet’s stable channel runs the code of November 2025, and both EF Core providers of 2026 were deliberately built against it.',
  ['apiAdo', 'ngAdo', 'rel1034', 'ms104', 'versions', 'cmAlpha', 'p1201', 'i1271', 'i1232', 'i1152'], [
    [330, s => s.cap('The packages, and the year after them').tl(20, 62, [
      ['15 Nov 2025', '10.3.4, the newest stable version: the server’s error messages completed', 'NuGet', D.ok],
      ['17 Dec 2025', '11.0.0-alpha1: .NET 8, 9 and 10 only; logging through Microsoft.Extensions.Logging', 'NuGet', D.open],
      ['All of 2026', 'no package; the work is on master, which still says 11.0.0-alpha1', 'master', D.ado]], { tw: 112, max: 370, gap: 20 })
      .t(24, 300, 'Both 2026 releases of the EF Core provider need 10.3.4, not 11.', 18, { c: MUT, max: 460 })],
    [492, s => {
      s.cap('Milestone FirebirdClient-vNext');
      s.a(K.R(24, 70, 400, 30, D.ok, 3) + K.R(424, 70, 160, 30, D.open, 3)).t(224, 91, '10 closed', 18, { ...A, c: '#fff' }).t(504, 91, '4 open', 18, { ...A, c: '#fff' });
      s.t(24, 142, 'Still open in the milestone', 21);
      s.dots(24, 184, ['#1271 String conversions in the invariant culture only (breaking)', '#1232 “InitializeClientSecurity not called” on a wrong password', '#1152 Deprecate FbSecurity', '#1204 Update NUnit asserts to the new format'], 44, 19, 520, D.open);
      s.t(24, 380, 'No date has been announced for 11.0.0.', 19).t(24, 410, 'The alpha is one year old.', 18, { c: MUT }).bird(440, 300, .7, 'down');
    }, 1],
  ]);

sheet('tfm', 'Which .NET runs which provider',
  'Two drawings. First, a table of three lines of the ADO.NET provider and the frameworks each is built for: 10.3.4 for .NET Framework 4.8, .NET Standard 2.0 and 2.1 and .NET 5 to 8; 11.0.0-alpha1 for .NET 8, 9 and 10; master for .NET 10 and 11. Second, the policy of April 2025 as four plaques.',
  'The question of which .NET a provider supports was settled in a short issue on 11 April 2025, after a long discussion about dropping .NET Framework 4.8 that had 38 comments. The policy has four parts. The 10.x line is the last to support .NET Framework; it lives in a branch of its own, NET48, and gets no new features, only critical security fixes. From 11.0 on, FirebirdClient supports the .NET versions that Microsoft supports at the time of each release, and drops the others in the next minor version. The EF Core provider targets whatever its EF Core version targets. The EF6 provider stays in maintenance. 2026 shows the rule at work. The alpha of December 2025 was built for .NET 8, 9 and 10. On 11 November 2026 one commit changed master to .NET 10 and 11. The NET48 branch has not moved since 15 November 2025, the day of 10.3.4. In the discussion the maintainer had already said what the old line can expect from new Firebird versions: connecting, yes; their new features, no.',
  ['i1220', 'i1155', 'apiAdo', 'adoProj', 'cmNet11', 'cmTargets', 'net48', 'p1303'], [
    [330, s => s.cap('The ADO.NET provider, by line').grid(15, 62, 600, [0, 200], ['Line', 'Built for'], [
      ['10.3.4, stable', '.NET Framework 4.8, .NET Standard 2.0 and 2.1, .NET 5, 6, 7 and 8'],
      ['11.0.0-alpha1', '.NET 8, .NET 9 and .NET 10'],
      ['master, 18 December 2026', '.NET 10 and .NET 11'],
      ['EF6 provider 10.1.0', '.NET Framework 4.8 and .NET Standard 2.1']], { size: 18, pad: 12, marks: [D.ok, D.open, D.ado, D.grey] })],
    [492, s => {
      s.cap('The policy of 11 April 2025 (issue #1220)');
      s.box(20, 62, 590, 84, D.grey, 'The 10.x line is the last for .NET Framework', 'a separate branch, NET48 · no new features, critical security fixes only', { size: 21, ss: 17 });
      s.box(20, 158, 590, 84, D.ado, 'FirebirdClient follows Microsoft’s support', 'the .NET versions supported on the day of a release; others go in the next minor version', { size: 21, ss: 17 });
      s.box(20, 254, 590, 70, D.ef, 'The EF Core provider follows EF Core', 'it targets what its EF Core version targets', { size: 21, ss: 17 });
      s.box(20, 336, 590, 70, D.ef6, 'The EF6 provider is in maintenance', 'no change', { size: 21, ss: 17 });
      s.bird(520, 404, .34, 'down');
    }, 1],
  ]);

sheet('adofixes', 'What is merged for FirebirdClient 11',
  'One table of seven changes on master that no stable package contains yet, each with its number, its author and its date: structured logging, a blob segment size option, byte arrays for OCTETS columns, RemoveAt, time zones given as offsets, equality in the Firebird 4 types, and an offset calculation.',
  'These are the changes an application will meet when it moves from 10.3.4 to the next version. Structured logging, by F.D.Castel, removes the provider’s own IFbLogger and writes through Microsoft.Extensions.Logging, which is why the alpha depends on its abstractions package. His second change gives blobs their own setting: until now the size of a blob segment was taken from PacketSize; BlobSegmentSize is a new connection string key from 512 to 65535 bytes, default 8192, so nothing changes unless it is set, and values above 65533 need Firebird 3. Two changes by alaricd bring the provider closer to the ADO.NET contract, and one of them can be noticed: GetFieldType now reports byte[] for a CHAR or VARCHAR column in character set OCTETS, as GetValue always returned. The maintainer fixed the reading of TIMESTAMP WITH TIME ZONE values stored with a plain offset such as +01:00, which threw “Unknown time zone ID” (issue #1268), and repaired inequality and hash codes in FbDecFloat, FbZonedDateTime and FbZonedTime.',
  ['p1201', 'p1264', 'i1197', 'p1320', 'p1290', 'p1291', 'i1268', 'cmTz', 'cmEq1', 'cmEq2', 'cmEq3', 'p1246', 'ms104'], [
    [560, s => s.cap('On master, in no stable package yet').grid(15, 60, 600, [0, 96, 440], ['Number', 'Change', 'By, merged'], [
      ['#1201', 'Logging through Microsoft.Extensions.Logging; IFbLogger is gone', 'F.D.Castel, 9 Dec 2025'],
      ['#1264', 'BlobSegmentSize: a connection string key, 512 to 65535, default 8192', 'F.D.Castel, 16 Dec'],
      ['#1290', 'GetFieldType gives byte[] for OCTETS columns', 'alaricd, 18 Dec'],
      ['#1291', 'RemoveAt throws ArgumentOutOfRangeException for a bad index', 'alaricd, 3 Nov'],
      ['b141e0a6', 'Time zones stored as an offset, such as +01:00, are read', 'J. Činčura, 9 Oct'],
      ['8ae5d9ee', 'Inequality and hash codes of FbDecFloat, FbZonedDateTime, FbZonedTime', 'J. Činčura, 8–9 Oct'],
      ['#1246', 'An offset calculation in a buffer write', 'pl752, 17 Dec 2025']], { size: 17, pad: 10, marks: [D.ado, D.ado, D.open, D.ado, D.ado, D.ado, D.ado] })],
    [262, s => s.cap('The new connection string key').a(K.R(20, 66, 590, 56, '#fbf4e3', 4) + K.R(20, 66, 9, 56, D.ado, 2)).t(40, 101, 'database=localhost:demo.fdb;BlobSegmentSize=65535', 19, { c: CODE, max: 560 })
      .list(24, 162, ['PacketSize keeps its meaning: the socket buffers', 'One change can be noticed: byte[] for OCTETS'], 40, 19, 440, D.ok).bird(506, 140, .46, 'hold'), 1],
  ]);

sheet('wire', 'The wire: protocols, blobs and ciphers',
  'Two drawings. First, a row of six tags for the wire protocol versions the managed client implements, 10, 11, 12, 13, 15 and 16, followed by three amber tags for 17, 18 and 19, which are an open draft. Second, a table of five open items about the network: inline blobs, ChaCha encryption, a compression bug, socket buffers and long statements.',
  'The managed client is a C# implementation of Firebird’s wire protocol, and the source tree shows how far it goes: folders Version10 to Version16, with no 14. Protocol 19, which arrived with Firebird 5.0.3, can send small blobs inline with the row instead of one round trip per blob. A user who reaches remote databases over a VPN asked for it in issue #1294 on 3 November, and on 10 December Niek Schoemaker opened #1314, still a draft: it negotiates protocols 17 to 19, keeps inline blobs in a cache of at most 10 MB per transaction, and adds a connection string option, Max Inline Blob Size. Encryption is the other gap. The managed client implements only the Arc4 cipher; a Firebird server set to accept ChaCha alone refuses it. Issue #865 has asked for ChaCha since 2020, and #1315, opened on 11 December by dhf, adds ChaCha and ChaCha64. Three more reports concern the same layer: a compression bug that ends a read too early (#1293), fixed socket buffers that cap the speed of a fetch on slow links at about 100 KB/s (#1312), and statements over 64 KB in the native client (#1310).',
  ['managed', 'i1294', 'p1314', 'i865', 'p1315', 'i1293', 'i1312', 'i1310', 'i1265'], [
    [262, s => {
      s.cap('Wire protocol versions in the managed client');
      ['10', '11', '12', '13', '15', '16'].forEach((v, i) => s.tag(22 + i * 62, 78, 54, v, D.ado, { h: 54, size: 26 }));
      ['17', '18', '19'].forEach((v, i) => s.tag(408 + i * 66, 78, 58, v, D.open, { h: 54, size: 26 }));
      s.t(205, 162, 'on master', 18, { ...A, c: MUT }).t(503, 162, 'draft #1314', 18, { ...A, c: MUT });
      s.t(24, 212, 'Protocol 19, from Firebird 5.0.3, sends small blobs with the row.', 19, { max: 580 }).t(24, 240, 'There is no folder Version14.', 17, { c: MUT });
    }],
    [560, s => s.cap('Open on the network side').grid(15, 60, 600, [0, 84, 440], ['Number', 'What', 'By'], [
      ['#1314', 'Protocols 17 to 19 with inline blobs; a new option, Max Inline Blob Size, default 65535 (draft)', 'Niek Schoemaker'],
      ['#1315', 'ChaCha and ChaCha64 wire encryption; today only Arc4', 'dhf'],
      ['#1293', 'Compression: a chunk that inflates to nothing is taken for the end of the stream', 'vitalyashcheulov'],
      ['#1312', 'Fixed socket buffers cap a fetch at about 100 KB/s at 75 ms', 'vmzubov'],
      ['#1310', 'Native client: statements over 65,535 bytes are refused', 'NorpaNet'],
      ['#1265', 'A Windows user name with non-ASCII letters breaks the connect', 'samtrion']], { size: 17, pad: 10, marks: [D.open, D.open, D.red, D.red, D.red, D.red] })
      .bird(516, 452, .36, 'down').t(24, 524, 'Amber: a pull request exists. Red: a report only.', 17, { c: MUT }), 1],
  ]);

sheet('types', 'Firebird 4 numbers and dates',
  'Two drawings. First, a table of the three Firebird 4 type families and the .NET type the provider gives for each: FbZonedDateTime and FbZonedTime for time zones, FbDecFloat for DECFLOAT, BigInteger for INT128. Second, six open pull requests about DECFLOAT and large NUMERIC values, the last four building on one another, ending with the .NET 11 types Decimal64 and Decimal128.',
  'Firebird 4 added time zones, the decimal floating point type DECFLOAT and 128-bit integers, and the ADO.NET provider has had a type for each for years: FbZonedDateTime and FbZonedTime, FbDecFloat, and .NET’s own BigInteger for INT128. What 2026 added is scrutiny. On 7 November F.D.Castel opened five issues and a chain of pull requests after testing the edges. His findings, in his words: DECFLOAT values that do not fit the target format are “silently corrupted”, because only a debug assertion checked them (#1298); a NUMERIC with more than 28 digits that does not fit System.Decimal breaks the whole row and the connection (#1301); and DECFLOAT columns and parameters do not accept ordinary decimal, double or integer values (#1300). The fixes are #1304 to #1307. The last two go further and use something new in .NET 11, the IEEE decimal types Decimal32, Decimal64 and Decimal128, whose encoding is the same as DECFLOAT’s on the wire: #1308 accepts them, and #1309 adds an opt-in connection option, DecFloat Type=Ieee754, to return them. All six are open, with no review comments yet.',
  ['docTz', 'docDec', 'docInt', 'i1298', 'i1300', 'i1301', 'i1302', 'p1304', 'p1305', 'p1306', 'p1307', 'p1308', 'p1309', 'i1268'], [
    [290, s => s.cap('What the provider gives today').grid(15, 62, 600, [0, 290], ['Firebird 4 type', '.NET type'], [
      ['TIMESTAMP WITH TIME ZONE', 'FbZonedDateTime'],
      ['TIME WITH TIME ZONE', 'FbZonedTime'],
      ['DECFLOAT(16), DECFLOAT(34)', 'FbDecFloat'],
      ['INT128', 'System.Numerics.BigInteger']], { size: 18, pad: 11, cc: [null, CODE] })],
    [532, s => {
      s.cap('Six open pull requests by F.D.Castel, 7 November 2026');
      const L = [['#1304', 'DECFLOAT that does not fit: throw, do not corrupt'], ['#1305', 'Large NUMERIC and DECIMAL read exactly'], ['#1306', 'FbDecFloat conversions from decimal, double, float'], ['#1307', 'DECFLOAT accepts and returns ordinary .NET numbers'], ['#1308', '.NET 11: Decimal32, Decimal64, Decimal128 accepted'], ['#1309', 'Option DecFloat Type=Ieee754 returns them']];
      L.forEach(([n, t], i) => { s.tag(24, 62 + i * 62, 84, n, i > 3 ? D.net : D.open, { h: 40, size: 19 }).t(124, 88 + i * 62, t, 19, { max: 470 }); if (i > 1 && i < 5) s.arr(66, 104 + i * 62, 66, 120 + i * 62, '#4a3a34', 3); });
      s.t(24, 462, 'Amber: fixes. Purple: new, for .NET 11 only.', 17, { c: MUT }).t(24, 486, 'All six were open on 19 December 2026.', 17, { c: MUT }).bird(506, 404, .42, 'hold');
    }, 1],
  ]);

sheet('cancel', 'Cancelling, pooling and broken connections',
  'Two drawings. First, two arrows writing into one buffer at the same moment: a command from one thread and a cancel from another, with a red mark where they collide. Second, a table of five open reports and fixes about cancellation, the pool and events.',
  'The hardest reports of the year are about one thing: what happens to a connection when something interrupts it. The clearest account is issue #1316 of 15 December. Cancelling a command from another thread, with FbCommand.Cancel or with a cancellation token, writes the cancel request into the output buffer the command is still filling. The server then receives torn packets; the application sees errors such as “invalid transaction handle”, or hangs; and when the token is cancelled by a timer, as CancelAfter does, an exception on the timer thread ends the whole process. The same author’s pull request #1317 sends the cancel separately, under a lock shared with ordinary writes. Three older reports belong to the same family: a token that is already cancelled makes the next, unrelated call fail and can leave a damaged connection in the pool (#1281); cancelled input and output leave a connection out of step (#1292, a pull request); and pooled connections that “randomly appear corrupted” in production (#1270). A fifth, #1311, fixes a race when event notifications are registered again. None of these is merged.',
  ['i1316', 'p1317', 'i1281', 'p1292', 'i1270', 'p1311'], [
    [300, s => {
      s.cap('Issue #1316: two threads, one buffer');
      s.box(20, 76, 200, 64, D.ado, 'The command', 'filling the buffer', { size: 21, ss: 17 }).box(20, 180, 200, 64, D.red, 'The cancel', 'from another thread', { size: 21, ss: 17 });
      s.arr(224, 108, 330, 150, D.ado).arr(224, 212, 330, 170, D.red);
      s.a(K.R(336, 124, 130, 72, '#fbf4e3', 4) + K.R(336, 124, 130, 10, D.red, 2)).t(401, 170, 'output buffer', 18, { ...A });
      s.arr(470, 160, 510, 160).a(at(516, 112, 1, db(86, 96, D.fb, '', 20)));
      s.t(336, 232, 'torn packets reach the server', 18, { c: D.red }).t(336, 258, '#1317: the cancel goes out on its own', 17, { c: MUT, max: 280 });
    }],
    [522, s => s.cap('Open, 19 December 2026').grid(15, 60, 600, [0, 84, 452], ['Number', 'What', 'By'], [
      ['#1316', 'Cancelling from another thread corrupts the connection; with CancelAfter it ends the process', 'F.D.Castel'],
      ['#1317', 'The fix: the cancel is sent out of band, under the same lock as other writes', 'F.D.Castel'],
      ['#1281', 'An already cancelled token fails the next call and can poison the pool', 'igor-tkachev'],
      ['#1292', 'Cancelled input or output: mark the connection as broken', 'andrewjw1995'],
      ['#1270', 'Pooled connections randomly appear corrupted', 'jbmartinez'],
      ['#1311', 'Events: a race when a notification is registered again', 'anli-xsigns']], { size: 17, pad: 11, marks: [D.red, D.open, D.red, D.open, D.red, D.open] })
      .t(24, 496, 'Amber: a pull request exists. Red: a report only.', 17, { c: MUT }), 1],
  ]);

sheet('conform', 'Measured against the ADO.NET contract',
  'Two drawings. First, one report that splits into four: an umbrella issue on the left with four arrows to HasRows, RecordsAffected, OCTETS and RemoveAt. Second, a table of the four with their state: two merged, two open.',
  'ADO.NET is a contract as well as a set of classes: the documentation of DbDataReader and its relatives says what each member must return. In October 2026 alaricd ran an independent conformance suite, pengdows, against the provider and reported four departures in one issue, #1282. His first pull request fixed all four at once and was closed the same day; he split it into four issues and four pull requests, one per behaviour, and three of the four descriptions list what was run, what could not be run locally, and that the change was prepared with the help of an AI tool, which the project’s contributing rules have asked contributors to disclose since May. Two were merged. RemoveAt on a parameter collection now throws ArgumentOutOfRangeException for a bad index, as IList requires, and GetFieldType reports byte[] for OCTETS columns. Two are open and touch more: HasRows returns true for any query that has columns, even when it returns no rows, and the fix must fetch one row ahead; RecordsAffected is lost for statements with RETURNING, which Firebird classifies differently in versions 3, 4 and 5.',
  ['i1282', 'p1288', 'p1289', 'p1290', 'p1291', 'suite', 'contrib', 'cmContrib'], [
    [330, s => {
      s.cap('20 October 2026: one report becomes four');
      s.box(20, 124, 190, 90, D.ado, 'Issue #1282', 'four departures from the contract', { size: 21, ss: 17 });
      [['HasRows', D.open], ['RecordsAffected', D.open], ['GetFieldType, OCTETS', D.ok], ['RemoveAt', D.ok]].forEach(([t, c], i) => { s.arr(214, 168, 318, 86 + i * 60, '#4a3a34', 3).tag(324, 66 + i * 60, 280, t, c, { h: 42, size: 19 }); });
      s.t(24, 300, 'Green: merged. Amber: open.', 17, { c: MUT });
    }],
    [492, s => s.cap('The four, by alaricd').grid(15, 60, 600, [0, 84, 440], ['Number', 'Behaviour', 'State'], [
      ['#1291', 'RemoveAt throws ArgumentOutOfRangeException for an index out of range', 'merged 3 Nov'],
      ['#1290', 'GetFieldType reports byte[] for CHAR and VARCHAR in OCTETS', 'merged 18 Dec'],
      ['#1288', 'HasRows is true only when there are rows; needs to fetch one row ahead', 'open'],
      ['#1289', 'RecordsAffected counts rows for INSERT, UPDATE, DELETE … RETURNING', 'open']], { size: 18, pad: 12, marks: [D.ok, D.ok, D.open, D.open] })
      .list(24, 404, ['Three of the four say what was not tested', 'and disclose the use of an AI tool'], 40, 19, 420, D.ok).bird(500, 376, .44, 'down'), 1],
  ]);

sheet('perf', 'Speed, and seeing inside',
  'Two drawings. First, a bar chart from one issue: fetching UTF8 text took 1.0 second and 370 megabytes with 10.3.2, and 2.1 seconds and 4,339 megabytes with 10.3.3. Second, a table of open work on speed and on telemetry.',
  'Two lines of work make the provider faster or easier to observe, and both are mostly waiting. The speed story starts with a regression. In May 2026 pl752 showed in issue #1272, with BenchmarkDotNet, that fetching UTF8 CHAR columns became about twice as slow and allocated almost twelve times as much memory between 10.3.2 and 10.3.3, after a correctness fix in the code that trims strings by characters. His pull request #1252 rewrites those string operations, and #1253 replaces the network buffers of the managed client with ring buffers; both date from December 2025 and are open. The numbers are the author’s own measurements and were not repeated for this book. The second line is telemetry. Issue #1196 asked in 2024 for OpenTelemetry tracing and metrics, and has 28 comments. Structured logging, merged in December 2025, was its first piece. The main piece, #1200, adds spans and metrics that follow OpenTelemetry’s conventions for database clients, using only System.Diagnostics; it was rewritten after review and is still open, as is the request to list the provider in the OpenTelemetry contrib project.',
  ['i1272', 'p1252', 'p1253', 'p1203', 'i1235', 'i1196', 'p1200', 'p1201', 'i1260'], [
    [330, s => s.cap('Issue #1272: fetching UTF8 text, by pl752').bars(24, 76, [['10.3.2: time', 1.007, '1.0 s', D.ok], ['10.3.3: time', 2.131, '2.1 s', D.red]], { lw: 150, bw: 300, step: 38, size: 19, bh: 20, max: 2.4 })
      .bars(24, 176, [['10.3.2: memory', 370, '370 MB', D.ok], ['10.3.3: memory', 4339, '4,339 MB', D.red]], { lw: 150, bw: 300, step: 38, size: 19, bh: 20, max: 4800 })
      .t(24, 286, 'The author’s own benchmark; not repeated for this book.', 17, { c: MUT })],
    [492, s => s.cap('Open work').grid(15, 60, 600, [0, 84, 440], ['Number', 'What', 'By, since'], [
      ['#1252', 'String operations rewritten for speed', 'pl752, Dec 2025'],
      ['#1253', 'Ring buffers in the managed client; fewer allocations', 'pl752, Dec 2025'],
      ['#1203', 'Benchmarks reorganised', 'F.D.Castel, Oct 2024'],
      ['#1200', 'OpenTelemetry spans and metrics, no new dependency', 'F.D.Castel, Oct 2024'],
      ['#1260', 'List the provider in OpenTelemetry .NET Contrib', 'F.D.Castel, Mar 2026']], { size: 17, pad: 10, marks: [D.open, D.open, D.open, D.open, D.open] })
      .list(24, 372, ['Merged: structured logging, #1201'], 40, 19, 420, D.ok).bird(490, 350, .5, 'hold'), 1],
  ]);

/* ---------- EF6, tests, people, next ---------- */
sheet('ef6', 'The Entity Framework 6 provider',
  'Two drawings. First, a single plaque for EntityFramework.Firebird 10.1.0 of 10 December 2024, with what it targets and needs. Second, a short dated list: no release and no change to its source in 2026, one issue closed as not planned in March, and its tests still running on every push.',
  'Entity Framework 6 is the older, separate object-relational mapper that Microsoft keeps alive for existing applications, and the Firebird provider for it follows the same course. Its newest version is 10.1.0, published on 10 December 2024; it is built for .NET Framework 4.8 and .NET Standard 2.1, and needs EntityFramework 6.5.1 and FirebirdClient 10.3.2 or later. In 2026 it had no release, and the last commit that touched its source folder is from 22 November 2025, a change of build targets. Its status is stated plainly by the maintainer. When a user reported a NullReferenceException in March (#1257), the issue was closed the next day with the note that the EF6 provider is in “maintenance/legacy mode”, and that a good pull request would reopen it. That is the practical meaning of maintenance here: the package stays on NuGet, its tests still run against Firebird 3, 4 and 5 on every push, and fixes depend on someone other than the maintainer writing them. For new work the project’s direction is the EF Core provider.',
  ['ngEf6', 'apiEf6', 'relEf6', 'ef6Proj', 'docEf6', 'i1257', 'ef6list', 'i1220', 'ci'], [
    [330, s => s.cap('The package').box(20, 62, 590, 120, D.ef6, 'EntityFramework.Firebird 10.1.0', '10 December 2024 · for .NET Framework 4.8 and .NET Standard 2.1 · needs EntityFramework 6.5.1 and FirebirdClient 10.3.2 or later', { size: 24, ss: 18 })
      .list(24, 226, ['Firebird 2.5 and later, says its documentation', 'About 570 thousand downloads in all'], 40, 19, 430, D.grey).bird(500, 196, .5, 'down')],
    [492, s => s.cap('2026').tl(20, 62, [
      ['All year', 'no release; no change to the provider’s source', '', D.grey],
      ['4 Mar', 'issue #1257: a NullReferenceException in the migrations interceptor', '#1257', D.red],
      ['5 Mar', 'closed as not planned: the provider is in maintenance mode; a good pull request would reopen it', '', D.grey],
      ['Every push', 'its tests still run against Firebird 3, 4 and 5', 'CI', D.ok]], { tw: 108, max: 400, gap: 20 })
      .t(24, 400, 'For new work the direction is the EF Core provider.', 19), 1],
  ]);

sheet('ci', 'How it is tested',
  'Two drawings. First, a grid of three Firebird versions, 3.0.14, 4.0.7 and 5.0.4, against eight test suites, twenty-four cells in all, each with a tick. Second, a dated list of the December 2026 changes to the build: a new test platform, separate build and test jobs, Firebird downloaded from the official releases.',
  'Every push and every pull request runs the same matrix on GitHub Actions: three Firebird servers, 3.0.14, 4.0.7 and 5.0.4, against eight test suites, which makes twenty-four jobs on Windows runners. Five suites test the ADO.NET provider in its combinations: the managed client with and without wire compression, with encryption required and disabled, and the native client with the embedded engine. Two test the EF Core provider, the second being EF Core’s own large specification suite adapted for Firebird, and one tests EF6. Firebird 6, which has no release yet, is not in the matrix. On 17 and 18 December the maintainer rebuilt this in a dozen commits: the tests moved to the Microsoft Testing Platform, the build and the tests became separate jobs, a newer run of a pull request now cancels the older one, and the Firebird servers are downloaded from the official GitHub releases. In closing an older proposal for a faster CI he gave the result: all tests finish in about five minutes, except the EF Core functional tests.',
  ['ci', 'p1323', 'p1329', 'p1325', 'p1332', 'p1322', 'p1330', 'p1261', 'p1297'], [
    [440, s => {
      s.cap('Three servers, eight suites: 24 jobs');
      const S = ['Managed, compression, encryption required', 'Managed, encryption required', 'Managed, compression', 'Managed, plain', 'Native client, embedded', 'EF Core: provider tests', 'EF Core: functional tests', 'EF6'], V = ['3.0.14', '4.0.7', '5.0.4'];
      V.forEach((v, j) => s.tag(390 + j * 72, 58, 64, v, D.fb, { h: 32, size: 17 }));
      S.forEach((t, i) => { s.t(24, 122 + i * 38, t, 18, { max: 350 }); V.forEach((v, j) => s.a(at(410 + j * 72, 112 + i * 38, .62, K.check(i < 5 ? D.ado : i < 7 ? D.ef : D.grey)))); });
      s.t(24, 424, 'Blue: ADO.NET. Purple: EF Core. Grey: EF6.', 16, { c: MUT });
    }],
    [382, s => s.cap('The December rebuild').tl(20, 62, [
      ['17 Dec', 'Tests move to the Microsoft Testing Platform', '#1323'],
      ['17 Dec', 'Build and tests become separate jobs', '#1329'],
      ['17 Dec', 'A new run of a pull request cancels the old one', '#1325'],
      ['17 Dec', 'More of EF Core’s own tests switched on', '#1330'],
      ['18 Dec', 'Firebird is downloaded from the official releases', '#1332']], { tw: 96, max: 392, c: D.ado, gap: 12 })
      .bird(490, 258, .44, 'up').t(24, 340, 'Firebird 6 is not in the matrix.', 18, { c: MUT }), 1],
  ]);

sheet('people', 'The people of 2026',
  'One table of ten people and what each did in 2026, from the maintainer to first-time reporters, with the official Firebird logo below.',
  'A provider is kept alive by few hands, and 2026 names them. Jiří Činčura maintains the project, reviews and merges everything, and wrote 33 of the year’s 44 commits. Niek Schoemaker did most of the EF Core 10 work, by the maintainer’s own account, and ends the year with two large open pull requests: the new wire protocols and NativeAOT support for compiled models. F.D.Castel worked on both providers: scaffolding in the EF Core provider, logging and blobs in the ADO.NET one, and the long DECFLOAT and cancellation series that are still open. alaricd brought an external conformance suite. azabluda and Camel-RD each contributed one feature that users had been missing for years. pl752 measures and optimises. dhf wrote the ChaCha ciphers. Mark Rotteveel, maintainer of the Java driver Jaybird, appears as a reporter and as the reviewer whose remark simplified the LATERAL fix. The list is drawn from commits, pull requests and issues of 2026; reporters of single issues are named on the pages where their reports appear.',
  ['commits', 'pulls26', 'openpr', 'post13', 'p1245', 'p1314', 'p1295', 'cmScaf', 'p1264', 'p1317', 'p1290', 'p1279', 'p1185', 'p1252', 'p1315', 'i1197', 'contrib'], [
    [600, s => s.cap('From the commits, pull requests and issues of 2026').grid(15, 60, 600, [0, 200], ['Who', 'What, in 2026'], [
      ['Jiří Činčura (cincuranet)', 'maintainer; both releases; 33 commits; identifier length, translations, CI'],
      ['Niek Schoemaker', 'EF Core 10; APPLY; open: protocols 17 to 19, NativeAOT models'],
      ['F.D.Castel (fdcastel)', 'scaffolding, logging, blob segments; open: DECFLOAT, cancel, telemetry'],
      ['alaricd', 'the ADO.NET contract: two merged, two open'],
      ['azabluda', 'table-valued functions without LATERAL'],
      ['Camel-RD', 'stored procedure mapping'],
      ['pl752', 'performance: one fix merged, two pull requests open'],
      ['dhf', 'open: ChaCha wire encryption'],
      ['Mark Rotteveel', 'blob segment request; the remark behind #1279'],
      ['alansbraga, andrewjw1995, anli-xsigns', 'open pull requests: snapshots, cancelled I/O, events']], { size: 17, pad: 9 })],
    [222, s => s.cap('From the rules for contributors').list(24, 84, ['Complete pull requests only, no work in progress', 'Disclose AI usage (added on 4 May 2026)'], 40, 19, 392, D.ok).bird(490, 66, .5, 'down'), 1],
  ]);

sheet('next', 'What is open, and where to follow it',
  'Two drawings. First, a table of five lines of open work: the release of FirebirdClient 11, the wire, numbers, robustness and the EF Core provider. Second, the official Firebird logo beside a list of places to follow the project.',
  'Nothing on this page is a promise. It is what was open on 19 December 2026, sorted by this book, not by the project. The largest single item is a release: FirebirdClient 11 has been an alpha for a year, and master now holds a year of fixes on top of it; no date is announced. On the wire, protocols 17 to 19 with inline blobs and the ChaCha ciphers each have a pull request. For numbers, the DECFLOAT and large NUMERIC series waits for review. For robustness, the cancellation and pool reports are the ones production users feel most. In the EF Core provider, the next version already has an identifier length option, new translations and EF Core 11.0.1 merged; open are NativeAOT support for compiled models (#1295) and a migration snapshot fix for owned types (#1313); JSON columns and collections in a column remain unsupported. Some facts could not be confirmed here: no roadmap document exists in the repository, and whether Firebird 6 needs provider changes is not stated anywhere this book looked. The earlier books on this site cover Firebird’s history, all its drivers, the engine from version 3 to 6, Firebird against PostgreSQL, and Firebird in Rust.',
  ['ms104', 'ms109', 'openpr', 'p1314', 'p1315', 'p1304', 'p1317', 'p1295', 'p1313', 'repo', 'releases', 'list', 'home', 'ngAdo', 'ngEf', 'book1', 'book2', 'book3', 'book4', 'book5'], [
    [440, s => s.cap('Open on 19 December 2026').grid(15, 62, 600, [0, 150], ['Line of work', 'What is open'], [
      ['A release', 'FirebirdClient 11.0.0: an alpha since December 2025; no date announced'],
      ['The wire', 'protocols 17 to 19 and inline blobs (#1314); ChaCha (#1315)'],
      ['Numbers', 'DECFLOAT, large NUMERIC, the .NET 11 decimal types (#1304 to #1309)'],
      ['Robustness', 'cancellation (#1317), the pool (#1270, #1281), compression (#1293)'],
      ['EF Core provider', 'NativeAOT compiled models (#1295); owned types in snapshots (#1313)']], { size: 18, pad: 11, marks: [D.ado, D.open, D.open, D.red, D.ef] })],
    [382, s => s.cap('Where to follow it').list(24, 92, ['github.com/FirebirdSQL/NETProvider', 'Releases and milestones on GitHub', 'The three packages on NuGet', 'The firebird-net-provider mailing list', 'tabsoverspaces.com, the maintainer’s blog'], 44, 20, 380)
      .bird(448, 150, .6, 'up').t(24, 340, 'Read on 19 December 2026; master at commit 7d395739.', 18, { c: MUT, max: 420 }), 1],
  ]);
};
