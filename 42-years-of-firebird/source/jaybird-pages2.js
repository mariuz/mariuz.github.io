// Jaybird in 2026, pages 8 to 15: the four release days, the compatibility matrix, the wire protocol and blobs, what is merged for Jaybird 7, schemas.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { R, shadow, line } = K;
module.exports = ({ sheet, D }) => {

sheet('cancel', '22 January: a cancel that is safe',
  'Two drawings. First, two threads, one executing a statement and one cancelling it, both writing to one socket; a plaque marked transmit lock stands between them and the socket, and two labels say where the fix landed: the whole wire protocol in Jaybird 7, statements and transactions in 6.0.4 and 5.0.11. Second, a table of the other fixes in Jaybird 6.0.4 and 5.0.11.',
  'Statement.cancel() exists to be called from a second thread while the first is waiting for the server. Since Jaybird 3 the pure Java protocol sent the cancel message without taking the lock that guards the connection, because that lock is held by the very call one wants to interrupt. The design note of January 2026 says plainly that this was a risk taken on purpose: the cancel message could be written into the middle of another message, and the server would then read nonsense. Reports of lockups under rapid cancellation (#892) showed it could really happen. The answer, jdp-2026-01, is a second lock that covers only sending: every message to the server is written whole under a “transmit lock”, and receiving stays outside it. On master the change runs through the entire wire protocol and alters protected methods that forks of Jaybird may rely on. For the release lines a smaller version was written, jdp-2026-02, which protects statements, transactions and the cancel itself and avoids changing method signatures. It shipped in Jaybird 6.0.4 and 5.0.11 on 22 January. The same releases make a statement that was leaked and later closed by the cleaner notice a dead connection, correct the JDBC version reported on Java 24, and update JNA and Bouncy Castle. Both carry a warning: they are not yet complete for JDBC 4.5.',
  ['r604', 'r5011', 'm604', 'm5011', 'jdp2601', 'jdp2602', 'i903', 'i892', 'i879', 'i895', 'i901', 'i913', 'rn6', 'rn5'], [
    [400, s => {
      s.cap('Two threads, one socket');
      s.box(20, 66, 220, 64, D.v6, 'Thread A', 'executes a statement', { size: 21, ss: 16 }).box(20, 150, 220, 64, D.red, 'Thread B', 'calls Statement.cancel()', { size: 21, ss: 16 });
      s.arr(244, 98, 290, 128).arr(244, 182, 290, 152, D.red);
      s.box(294, 100, 150, 80, D.open, 'Transmit lock', 'one whole message at a time', { size: 19, ss: 15 });
      s.arr(448, 140, 478, 140).box(482, 108, 128, 64, D.fb, 'Socket', 'to the server', { size: 20, ss: 16 });
      s.t(20, 256, 'Before: the cancel message could land inside another message.', 19, { max: 590 });
      s.tag(20, 282, 590, 'Jaybird 7: the whole wire protocol (jdp-2026-01, #903)', D.v7, { h: 34, size: 18 });
      s.tag(20, 326, 590, 'Jaybird 6.0.4 and 5.0.11: statements and transactions (jdp-2026-02)', D.v6, { h: 34, size: 18 });
    }],
    [422, s => s.cap('Also in Jaybird 6.0.4 and 5.0.11').grid(15, 62, 600, [0, 110], ['Issue', 'What changed'], [
      ['#879', 'a leaked statement closed by the cleaner now detects a broken connection (Jaybird 5: #905)'],
      ['#895', 'a negative buffer size with Firebird 2.5 and very many columns; 6.0.4, from 5.0.10'],
      ['#901', 'getAuthPlugins() of the service manager returned another property’s value'],
      ['#913', 'JDBC 4.4 is reported on Java 24 and higher'],
      ['#910, #912', 'JNA 5.18.1; Bouncy Castle 1.83 in Jaybird 6'],
      ['#899', 'Jaybird 5 only: fatal errors detected better in pooled connections']], { size: 17, pad: 9, marks: [D.v6, D.v6, D.v6, D.v6, D.grey, D.v5] }), 1],
  ]);

sheet('jdbc45', '27 March: JDBC 4.5 and Java 26',
  'Two drawings. First, a table of the four JDBC 4.5 changes: the DECFLOAT type code, the enquote methods on Connection, the escape that disables escape processing, and the reported JDBC version; under it three tags showing which JDBC version Jaybird reports on which Java. Second, a table of four other fixes in Jaybird 6.0.5 and 5.0.12.',
  'JDBC, the standard, moves with Java itself: Java 24 brought JDBC 4.4 and Java 26 brings JDBC 4.5. In January the maintainer opened an issue to read the new version line by line (#907) and four more for what it would need. All were done by 10 March and shipped on 27 March in Jaybird 6.0.5 and 5.0.12, so that even the line for Java 8 knows the new rules. First, DECFLOAT now has a standard type number, 2015, and Jaybird’s own constant changed from −6001 to match; programs compiled against the old constant may need recompiling. Second, the methods that quote identifiers and literals safely, enquoteIdentifier, enquoteLiteral and two more, moved to Connection, and Jaybird added them to its FirebirdConnection interface so that older Java versions can call them; as a side effect reserved words are now always quoted. Third, a new escape, written {\\ … \\}, tells the driver to leave everything inside it alone. Design note jdp-2026-03 records that the proposed syntax is ambiguous about backslashes inside comments and literals, that discussion with the specification lead did not settle it, and how Jaybird chose to read it. Fourth, the driver reports JDBC 4.5 when it runs on Java 26 or higher. The same releases fix four bugs, one of them reported by Adriano dos Santos Fernandes (asfernandes): with the native client a password could not be longer than 255 bytes (#925).',
  ['r605', 'r5012', 'm605', 'm5012', 'jdp2603', 'jdbc45', 'i906', 'i907', 'i908', 'i909', 'i915', 'i921', 'i923', 'i925', 'i927', 'rn6', 'rn5'], [
    [410, s => {
      s.cap('What JDBC 4.5 asked of the driver').grid(15, 62, 600, [0, 180], ['JDBC 4.5', 'In Jaybird 6.0.5 and 5.0.12'], [
        ['DECFLOAT', 'type code 2015 instead of Jaybird’s own −6001 (#906)'],
        ['enquote methods', 'on Connection, and on FirebirdConnection for older Java (#908)'],
        ['The escape {\\ … \\}', 'other escapes inside it are left alone (#909, jdp-2026-03)'],
        ['Version reported', '4.5 on Java 26 and higher (#915)']], { size: 17, pad: 9 });
      s.t(20, 296, 'The JDBC version Jaybird reports depends on the Java it runs on:', 18, { c: MUT, max: 590 });
      s.tag(20, 312, 186, 'Java 17 to 23: JDBC 4.3', D.grey, { h: 34, size: 17 }).tag(216, 312, 186, 'Java 24, 25: JDBC 4.4', D.java, { h: 34, size: 17 }).tag(412, 312, 198, 'Java 26 and up: JDBC 4.5', D.ok, { h: 34, size: 17 });
      s.t(20, 378, 'Jaybird 5 on Java 8 reports JDBC 4.2.', 17, { c: MUT, max: 590 });
    }],
    [412, s => s.cap('Also fixed in Jaybird 6.0.5 and 5.0.12').grid(15, 62, 600, [0, 110], ['Issue', 'What was wrong'], [
      ['#921', 'escapes were parsed inside quoted identifiers, and inside dialect 1 strings'],
      ['#923', 'an IndexOutOfBoundsException when reading past the end of a cached blob'],
      ['#925', 'with the native client, a password was limited to 255 bytes; reported by asfernandes'],
      ['#927', 'an endless loop in a pooled connection when two chained errors were both not fatal']], { size: 17, pad: 9, marks: [D.v6, D.v6, D.who, D.v6] }), 1],
  ]);

sheet('aug', '21 August: passwords, pools and a new key',
  'Two drawings. First, a table of seven changes in Jaybird 6.0.6 and 5.0.13: legacy authentication with non-ASCII passwords, two system properties, the default inline blob size, an error on authentication failure, service request customization, a new transaction state and two library updates. Second, the two system properties written out, and a plaque for the new signing key.',
  'The third release day, 21 August, is the largest of the year: nine issues in the milestone of 6.0.6 and six in that of 5.0.13. The oldest fix is for passwords. With the Legacy_Auth plugin, or a Firebird 2.5 server, the client sends a hash instead of the password, and Jaybird had computed it from Java’s 16-bit characters; a password with a letter outside ASCII therefore never matched. It now hashes the UTF-8 bytes (#858). The most discussed change is a switch. When Jaybird sees an error it considers fatal, it closes the connection by force; people who run connection pools asked for a way to leave that decision to the pool. Design note jdp-2026-04 keeps the old behaviour as the right default and adds two system properties, read each time an error occurs, “for debugging or workarounds”. A third change, jdp-2026-06, lets a program edit the request that a backup, restore or other service call sends to the server, so that a new Firebird option can be used before Jaybird knows it; the note calls it a feature of last resort. One fix came from outside: the default for the largest inline blob was one byte too high, found and corrected by Artyom Abakumov (#937, pull request #938). Jaybird 5.0.13 also reworks what happens when objects are finalized in the wrong order (#953). Finally the releases are signed with a new key of 4096 bits instead of 2048.',
  ['r606', 'r5013', 'm606', 'm5013', 'jdp2604', 'jdp2606', 'i858', 'i893', 'i937', 'p938', 'i940', 'i945', 'i953', 'i955', 'i958', 'rn6', 'rn5'], [
    [486, s => s.cap('In Jaybird 6.0.6 and 5.0.13').grid(15, 62, 600, [0, 110], ['Issue', 'What changed'], [
      ['#858', 'Legacy_Auth: a password with non-ASCII letters now works; UTF-8 bytes are hashed'],
      ['#893', 'two system properties switch off the forced close after a fatal error'],
      ['#937', 'the default of maxInlineBlobSize was one too high; fixed by Artyom Abakumov'],
      ['#940', 'no NullPointerException when the user does not exist and one plugin is set'],
      ['#946', 'a ServiceRequestCustomizer can edit service requests before they are sent'],
      ['#955', 'a new transaction state, ABORTED_UNKNOWN, for failed commits on a broken connection'],
      ['#951, #957', 'JNA 5.19.1; Bouncy Castle 1.85.2']], { size: 17, pad: 9, marks: [D.v6, D.v6, D.who, D.v6, D.v6, D.v6, D.grey] }), 0],
    [336, s => {
      s.cap('The two switches, and the new key');
      s.a(shadow(315, 150, 280, 5) + R(20, 62, 590, 84, '#fffdf4', 4));
      s.t(34, 94, 'org.firebirdsql.jdbc.connection.forceCloseOnFatal', 19, { c: CODE, max: 570 }).t(34, 128, 'org.firebirdsql.ds.xa.connection.forceCloseOnFatal', 19, { c: CODE, max: 570 });
      s.t(24, 182, 'Both default to true. Set to false, Jaybird leaves a broken connection open', 18, { max: 590 }).t(24, 206, 'for the pool or the program to close. No promise that it still works.', 18, { c: MUT, max: 590 });
      s.box(20, 232, 590, 76, D.ok, 'New signing key: 373F 65A9 F373 1D5C', '4096 bits; the key before it had 2048. Used for Maven Central and GitHub.', { size: 21, ss: 16 });
    }, 1],
  ]);

sheet('oct', '11 October: 6.0.7, and the wait for 6.0.8',
  'Two drawings. First, four numbered steps of the bug behind Jaybird 6.0.7: a forward-only query, reading part of its rows, closing the statement while a background fetch is pending, and the broken connection that follows; a tag says it was reported and fixed on 4 September. Second, a table of what is merged on the Jaybird 6 branch for 6.0.8: a library update, two GraalVM changes and the macOS blob fix.',
  'Jaybird 6 fetches rows ahead of the program: while the application works through one batch, the driver has already asked the server for the next. On 4 September a user, Stephan-Perktold, reported that this could break a connection. A program ran a forward-only query, read only part of the result, closed the result set and the statement and rolled back; the next command failed with “Unsupported or unexpected operation code”. The report came with a small test program, noted that Jaybird 5.0.13 was not affected and that the connection property asyncFetch=false made the problem go away. The issue (#961) has eleven comments and was closed the same day; the fix was released on 11 October as Jaybird 6.0.7, together with an update of Bouncy Castle. Since then four more changes have been merged for 6.0.8, which is not released. A user, r1gm, found that Jaybird could not be compiled into a GraalVM native image because of one constant (#965); it was fixed, and the driver now ships the reachability metadata such a build needs (#966, corrected in #968), with the warning that this was not tested extensively. And on 6 December another user, hfrahmann, reported that on macOS on Apple processors the native and embedded paths lost or crashed on blob segments of 32,768 bytes or more (#970); the fix was merged the next day. The Jaybird 5 backport (#971) was still open on 20 December.',
  ['r607', 'm607', 'm608', 'm5014', 'i961', 'i962', 'i964', 'i965', 'i966', 'i968', 'i970', 'i971', 'rn607', 'rn6', 'commits6'], [
    [424, s => {
      s.cap('The bug behind 6.0.7 (#961)');
      [['1', 'A forward-only query is executed', 'pure Java, Firebird 4 or 5, Jaybird 6.0.5 or 6.0.6'], ['2', 'The program reads some of the rows', 'the driver has already asked for the next batch'], ['3', 'The result set and the statement are closed', 'the fetch in the background is still pending'], ['4', 'The next command fails', '“Unsupported or unexpected operation code”']].forEach(([n, t, d], i) => {
        s.a(shadow(315, 126 + i * 76, 280, 4) + R(20, 60 + i * 76, 590, 64, '#fbf4e3', 4) + R(20, 60 + i * 76, 48, 64, i === 3 ? D.red : D.v6, 4));
        s.t(44, 102 + i * 76, n, 30, { ...A, c: '#fff' }).t(84, 87 + i * 76, t, 20, { max: 515 }).t(84, 111 + i * 76, d, 16, { c: MUT, max: 515 });
      });
      s.tag(20, 372, 590, 'Reported and fixed on 4 September; released on 11 October', D.ok, { h: 34, size: 18 });
    }],
    [398, s => s.cap('Merged for 6.0.8, not yet released').grid(15, 62, 600, [0, 120], ['Issue', 'On Branch_6_0 on 20 December 2026'], [
      ['#964', 'JSpecify, the nullability annotations, updated to 1.0.1'],
      ['#965', 'a constant that stopped GraalVM native image builds; reported by r1gm'],
      ['#966, #968', 'reachability metadata for GraalVM, “not extensively tested”'],
      ['#970', 'macOS on Apple processors: blob segments of 32,768 bytes or more; reported by hfrahmann'],
      ['#971', 'the same fix for Jaybird 5.0.14: open']], { size: 17, pad: 9, marks: [D.grey, D.who, D.v6, D.who, D.open] }), 1],
  ]);

/* ---------- the matrix ---------- */
sheet('matrix', 'Which Jaybird for which Java and Firebird',
  'Two drawings. First, a table with a row for each of Jaybird 7, 6.0.7, 5.0.13 and 4.0.10, giving the Java versions, the Firebird versions and the status of each. Second, a table of what each line was tested against, with the official Firebird logo beside it.',
  'The table on this page is copied from three sets of release notes and the FAQ, as they stood on 20 December 2026. Jaybird 6 is the version to use on Java 17 or higher. The project supports the long-term support releases of Java from 17 onwards and the newest Java release: for 6.0.7 that is 17, 21, 25 and 27. It supports Firebird 3.0, 4.0 and 5.0, and by default its pure Java protocol refuses to connect to Firebird 2.5 or older. Jaybird 5 is the version for Java 8 and Java 11, published in two builds, 5.0.13.java8 and 5.0.13.java11; it lists Java 8, 11, 17, 21, 25 and 26 and still supports Firebird 2.5. Its notes warn that it may stop following new Java versions, and that it is kept alive “at least until the release of Jaybird 7”. Jaybird 4 is end-of-life, in the words of the FAQ. No released version supports Firebird 6: the notes of both lines say Firebird 6.0 is “not considered supported”, and those of Jaybird 7 make “no promises”. Two things on master are openly unfinished. The Java and Firebird requirements of Jaybird 7 are marked tentative; today they are Java 17 and Firebird 3.0. And one paragraph of its notes still names Java 17, 21 and 23 as the supported versions, text older than this year, while its tests run on 17, 21, 25 and 27. Not confirmed here: any version this book did not find in those documents, such as Java 22 or Firebird 2.1.',
  ['rn7', 'rn607', 'rn6', 'rn5', 'faq', 'site', 'jdp2203', 'jdp2304', 'wfTests', 'mvn'], [
    [430, s => s.cap('From the release notes and the FAQ').grid(15, 62, 600, [0, 104, 284, 458], ['Jaybird', 'Java', 'Firebird', 'Status'], [
      ['7, on master', '17 and higher; “tentative”', '3.0, 4.0, 5.0; no promises on 6.0', 'in development, no release'],
      ['6.0.7', '17, 21, 25 and 27', '3.0, 4.0, 5.0', 'the current line'],
      ['5.0.13', '8, 11, 17, 21, 25 and 26', '2.5, 3.0, 4.0, 5.0', 'long-term support for Java 8 and 11'],
      ['4.0.10', 'builds for Java 7, 8 and 11', 'not read for this book', 'end-of-life; last release November 2023']], { size: 17, pad: 10, marks: [D.v7, D.v6, D.v5, D.grey] })
      .t(20, 394, 'Firebird 6.0: “not considered supported” by Jaybird 5 and 6.', 18, { c: MUT, max: 590 })],
    [392, s => s.cap('Tested against, by each line’s release notes').grid(15, 62, 440, [0, 130], ['Jaybird', 'Firebird versions tested'], [
      ['7, on master', '3.0.12, 4.0.5, 5.0.1 and “a recent snapshot of Firebird 6.0”'],
      ['6.0.7', '3.0.14, 4.0.7 and 5.0.4'],
      ['5.0.13', '2.5.9, 3.0.14, 4.0.7 and 5.0.4']], { size: 17, pad: 10, marks: [D.v7, D.v6, D.v5] }).logo('fb', 478, 120, 130), 1],
  ]);

sheet('protocol', 'The wire protocol and the blobs',
  'Two drawings. First, a row of eight tags for the protocol versions in the source, 10, 11, 12, 13, 15, 16, 18 and 19, the first three grey and marked as tried only on request; under it two rows of boxes comparing how a small blob is read: three steps before, one with protocol 19. Second, a table of the two connection properties for inline blobs and what touched them in 2026.',
  'The pure Java side of Jaybird is its own implementation of Firebird’s network protocol, one package per protocol version. On master there are eight: versions 10, 11, 12, 13, 15, 16, 18 and 19. By default only 13, which is Firebird 3.0, to 19, which is Firebird 5.0.3 and higher, are offered to a server; the older ones are tried only when the connection property enableProtocol asks for them, which is how Jaybird 6 can still be pointed at a Firebird 2.5 it does not support. Protocol 19 is the newest and the one with the largest effect. Before it, reading a blob column meant extra conversations with the server for every blob: open it, ask for its data. Firebird 5.0.3 can send small blobs inline, together with the row, and Jaybird implemented that in May 2025 for all three lines, 5.0.8, 6.0.2 and master. The release notes report an increase in throughput of 30,000 to 45,000 per cent for 200-byte blobs over local WiFi against 6.0.0, and call the test artificial; those are the developers’ own numbers, not measured for this book. Two properties control it: maxInlineBlobSize and maxBlobCacheSize. In 2026 the feature needed only care: the default size was corrected by one in 6.0.6, and the macOS fix of December is about blob segments on the native path. One protocol item is new and open: Firebird is changing how the keys for wire encryption are derived, one per direction, and issue #973 of 18 December tracks it.',
  ['wire', 'rn6', 'rn7', 'jdp2503', 'jdp2304', 'i839', 'i838', 'i937', 'i970', 'i973', 'fb9466', 'faq'], [
    [424, s => {
      s.cap('Protocol versions in the source, and reading a small blob');
      [10, 11, 12, 13, 15, 16, 18, 19].forEach((v, i) => s.tag(20 + i * 74, 62, 66, String(v), i < 3 ? D.grey : D.v6, { h: 38, size: 21 }));
      s.t(20, 124, '10 to 12: only with enableProtocol', 17, { c: MUT, max: 280 }).t(610, 124, '13: Firebird 3.0 · 19: Firebird 5.0.3 and higher', 17, { a: 'end', c: MUT, max: 330 });
      s.t(20, 176, 'Before protocol 19', 19);
      s.box(20, 188, 180, 56, D.grey, 'Fetch the row', '', { size: 19 }).arr(204, 216, 222, 216).box(226, 188, 180, 56, D.grey, 'Open the blob', '', { size: 19 }).arr(410, 216, 428, 216).box(432, 188, 178, 56, D.grey, 'Read its data', '', { size: 19 });
      s.t(20, 296, 'With protocol 19, for blobs up to 65,535 bytes', 19);
      s.box(20, 308, 386, 62, D.ok, 'Fetch the row, the blob comes with it', 'kept in a cache of 10 MiB per connection', { size: 19, ss: 16 });
      s.t(432, 334, 'no extra round trip', 19, { c: MUT, max: 180 }).t(432, 358, 'for the blob', 19, { c: MUT, max: 180 });
    }],
    [398, s => s.cap('Inline blobs: the properties, and 2026').grid(15, 62, 600, [0, 180], ['', 'From the release notes'], [
      ['maxInlineBlobSize', 'default 65,535 bytes; 0 switches inline blobs off'],
      ['maxBlobCacheSize', 'default 10 MiB for each connection'],
      ['Needs', 'Firebird 5.0.3 or higher; for native, a 5.0.3 client too'],
      ['In Jaybird since', '5.0.8 and 6.0.2, of 31 May 2025'],
      ['2026', 'the default corrected by one (#937); the macOS fix (#970)'],
      ['Open', 'new key handling for wire encryption (#973)']], { size: 17, pad: 9, marks: [D.v6, D.v6, D.fb, D.ok, D.ok, D.open] }), 1],
  ]);

/* ---------- Jaybird 7 ---------- */
sheet('seven', 'Jaybird 7: what is merged',
  'Two lists with green ticks. The first, merged in 2025: licence headers and REUSE compliance, the blob improvements, schema support for Firebird 6, the maximum field size of statements, authentication plugins in FBManager and scope specifiers in the parser. The second, merged in 2026: the transmit lock, the escapeProcessing property, the USING clause and parenthesized queries, backup options, the service request customizer, new getters, warnings cleared on close and a removed system property. Under them a bar of the milestone: 28 issues closed, 9 open.',
  'Jaybird 7 is the name of whatever is on master, and it has been in the making since early 2025. Its milestone, v7-initial, held 28 closed issues and 9 open ones on 20 December 2026; 17 of the closed ones date from 2025 and 11 from 2026. The 2025 work is the heavier part. All source files got SPDX licence headers and the repository complies with the REUSE specification, so that a bill of materials can be generated. The blob improvements of the last page were written for 7 first and then backported. Schema support for Firebird 6, the next page, was closed on 6 November 2025. A week later an old gap in the standard was filled: Statement.setMaxFieldSize, which Jaybird had accepted and ignored, an issue filed in 2014, now truncates values (#392). The 2026 additions are smaller and practical. The transmit lock makes the whole protocol safe against a concurrent cancel. A connection property escapeProcessing=false switches JDBC escapes off for every statement of a connection. The parser that detects what kind of statement it is looking at learned newer syntax: the USING statement of Firebird 6, parenthesized queries and the named-argument operator. BackupManager can include or skip the data of tables, and on Firebird 6 of schemas. The release notes still contain the placeholders of a work in progress, such as a list of major changes that reads “...”, and say that undocumented changes in behaviour should be reported as bugs.',
  ['m7', 'rn7', 'buildprops', 'jdp2501', 'jdp2506', 'jdp2507', 'jdp2601', 'i882', 'i392', 'i903', 'i930', 'i932', 'i933', 'i944', 'i945', 'i948', 'p943', 'i959', 'commits26'], [
    [362, s => s.cap('Merged in 2025').list(24, 92, ['SPDX licence headers and REUSE compliance (#746)', 'Blobs: deferred open, protocol 19, inline blobs (#838, #839)', 'Schema support for Firebird 6 (#882)', 'Statement.setMaxFieldSize now truncates values (#392)', 'FBManager can choose authentication plugins (#834)', 'Scope specifiers in the generated keys parser (#885)'], 44, 19, 560, D.ok)],
    [460, s => s.cap('Merged in 2026').list(24, 92, ['A transmit lock: cancel is thread-safe (#903)', 'Connection property escapeProcessing (#930)', 'USING clause and parenthesized queries recognized (#932, #933)', 'BackupManager can include or skip table data (#944)', 'Service requests can be customized (#945)', 'Getters on BackupManager and NBackupManager (#948, #950)', 'Warnings are cleared when a connection closes (#943)', 'System property requireConnectionEncoding removed (#959)'], 38, 19, 560, D.ok)
      .bars(24, 396, [['Milestone v7-initial', 28, '28 closed', D.ok], ['', 9, '9 open', D.open]], { lw: 190, bw: 250, step: 26, size: 17, bh: 16 }), 1],
  ]);

sheet('schemas', 'Schemas, for Firebird 6',
  'Two drawings. First, a connection address with the property searchPath set to SALES,HR, and under it three plaques in a row, SALES, HR and SYSTEM, joined by arrows: the order in which unqualified names are looked up, with a note that the server adds SYSTEM at the end. Second, a table of five places in the driver that changed: the connection, the database metadata, the privilege and procedure listings, the result set metadata, and backup and statistics.',
  'Firebird 6 puts tables, procedures and the other objects of a database into schemas, and a name that is not qualified is looked up along a search path. For a JDBC driver that touches a surprising amount: JDBC has had getSchema, setSchema and a schema argument on every metadata method for decades, and against Firebird they had nothing to report. Jaybird 7 gives them meaning, as design note jdp-2025-06 and the release notes describe. A connection property, searchPath, sets the initial search path as a comma-separated list; names of schemas that do not exist are ignored, and the server adds SYSTEM at the end if it is not listed. getSchema returns the current schema, which is the first one on the path that exists. setSchema puts a schema in front of the path without checking that it exists. Jaybird adds its own getSearchPath and setSearchPath. In DatabaseMetaData, getSchemas returns real rows, the schema patterns are honoured, and an empty string now matches nothing on Firebird 6, where a program should pass null to mean any schema; the notes list this among the possible compatibility problems. Three listings get extra columns with names that begin with JB_. All of this is merged on master and in no release. The notes repeat that Firebird 6 is not finished and that Jaybird makes “no promises” for it; the automated tests run against a Firebird 6 snapshot, in a job that is allowed to fail. Not confirmed here: how any of it behaves, since this book ran nothing.',
  ['rn7', 'jdp2506', 'i882', 'i944', 'i960', 'i967', 'wfTests', 'm7'], [
    [400, s => {
      s.cap('The search path of a connection');
      s.a(shadow(315, 122, 280, 5) + R(20, 62, 590, 56, '#fffdf4', 4));
      s.t(34, 97, 'jdbc:firebird://localhost/shop?searchPath=SALES,HR', 20, { c: CODE, max: 570 });
      s.box(20, 168, 170, 84, D.ok, 'SALES', 'the first that exists is the current schema', { size: 22, ss: 15 });
      s.arr(194, 210, 218, 210).box(222, 168, 170, 84, D.v7, 'HR', 'searched second', { size: 22, ss: 15 });
      s.arr(396, 210, 420, 210).box(424, 168, 186, 84, D.fb, 'SYSTEM', 'added last by the server', { size: 22, ss: 15 });
      s.t(20, 300, 'A name without a schema is looked up from left to right.', 19, { max: 590 });
      s.t(20, 328, 'Schemas that do not exist are skipped, without an error.', 19, { c: MUT, max: 590 });
      s.tag(20, 346, 590, 'Merged on master in November 2025; in no release', D.open, { h: 34, size: 18 });
    }],
    [422, s => s.cap('Where the driver changed').grid(15, 62, 600, [0, 170], ['Where', 'What Jaybird 7 does'], [
      ['Connection', 'getSchema and setSchema work; new getSearchPath and setSearchPath'],
      ['DatabaseMetaData', 'getSchemas returns rows; schema patterns are honoured; "" matches nothing on Firebird 6'],
      ['Privileges, procedures', 'new columns JB_GRANTEE_SCHEMA, JB_PROCEDURE_TYPE, JB_PROCEDURE_SOURCE'],
      ['ResultSetMetaData', 'getSchemaName gives the schema of a column’s table'],
      ['Backup, statistics', 'skip or include the data of schemas; statistics by schema']], { size: 17, pad: 9 }), 1],
  ]);
};
