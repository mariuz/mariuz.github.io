// Firebird and .NET in 2026, pages 1 to 13: how to read, the three packages, the year, and the Entity Framework Core provider.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, wash, bird, db, shadow, check, tone } = K;
module.exports = ({ page, sheet, D, logo }) => {

page('about', 'How to read this book',
  'A legend of five coloured marks: blue for the ADO.NET provider, purple for the Entity Framework Core provider, green for released or merged, amber for open, grey for maintenance only. The official Firebird logo stands beside them.',
  'The Firebird .NET provider is one repository, FirebirdSQL/NETProvider, that publishes three NuGet packages: the ADO.NET provider FirebirdSql.Data.FirebirdClient, the Entity Framework Core provider FirebirdSql.EntityFrameworkCore.Firebird, and the older Entity Framework 6 provider EntityFramework.Firebird. This book covers what happened to them in 2026. Every date, version and number was read on 19 December 2026 from the GitHub API of the repository, with master at commit 7d395739, and from NuGet’s own data; nothing is from memory. “Released” means a package on NuGet. “Merged” means on master and not yet in a stable package. “Open” means an issue or pull request that was still open that day, which is not a promise that it will be accepted. This is an independent page, not a publication of the Firebird Project or of the provider’s maintainers, and the summaries were written with the help of an AI model (Claude) and checked against the sources linked under each page. The Firebird logo is the Firebird Project’s own file from firebirdsql.org, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo.',
  ['repo', 'readme', 'home', 'ngAdo', 'ngEf', 'ngEf6', 'book2', 'fbsql', 'fblogos', 'fbbrand', 'logosrc'], () => {
    const L = [['ADO.NET provider', 'FirebirdSql.Data.FirebirdClient: connections, commands, readers', D.ado], ['Entity Framework Core provider', 'FirebirdSql.EntityFrameworkCore.Firebird: LINQ, migrations', D.ef], ['Released or merged', 'on NuGet, or on master waiting for a release', D.ok], ['Open', 'an issue or pull request not yet decided', D.open], ['Maintenance only', 'the Entity Framework 6 provider', D.grey]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 470, 260, 230, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 330 + i * 92, 24, 4) + el(112, 300 + i * 92, 25, 25, c) + el(112, 300 + i * 92, 19, 19, tone(c, .22)) + (i === 2 ? at(101, 302 + i * 92, .8, check('#fff')) : '')).join('') + '</g>' + logo(462, 756, 140) +
      T(350, 200, 'How to read this book', 40, A) + L.map(([t, d], i) => T(158, 297 + i * 92, t, 28, { max: 470 }) + T(158, 322 + i * 92, d, 19, { c: MUT, max: 505 })).join('') +
      T(70, 800, 'Read on 19 December 2026,', 22) + T(70, 830, 'master at commit 7d395739.', 19, { c: MUT }) + T(70, 870, 'An independent page;', 19, { c: MUT }) + T(70, 894, 'summaries made with AI help.', 19, { c: MUT });
  });

/* ---------- the three packages ---------- */
sheet('packages', 'Three packages, one repository',
  'Two drawings. First, three plaques, one for each NuGet package, with its newest version and date. Second, a small table of the repository: on GitHub since August 2017, its licence, its maintainer and its test matrix.',
  'All three packages are built from the same source tree and released by the same person, Jiří Činčura, who has published every release since the project moved to GitHub; the repository was created there on 24 August 2017. The ADO.NET provider is the base: it speaks to the server and has been downloaded about 23.2 million times from NuGet. Its newest stable version is 10.3.4 of 15 November 2025, and a prerelease, 11.0.0-alpha1, followed on 17 December 2025. The Entity Framework Core provider sits on top of it and has its own version numbers, one major version for each major version of EF Core; 14.0.0 came out on 19 November 2026. The Entity Framework 6 provider is at 10.1.0 since 10 December 2024. The download counts are totals over all versions, read from NuGet’s search service on 19 December 2026.',
  ['repo', 'readme', 'ngAdo', 'ngEf', 'ngEf6', 'apiAdo', 'apiEf', 'apiEf6', 'releases', 'contrib'], [
    [452, s => {
      s.cap('What is on NuGet, 19 December 2026');
      s.box(20, 62, 590, 112, D.ado, 'FirebirdSql.Data.FirebirdClient', 'the ADO.NET provider · stable 10.3.4, 15 November 2025 · prerelease 11.0.0-alpha1, 17 December 2025 · about 23.2 million downloads', { size: 24, ss: 17 });
      s.box(20, 190, 590, 112, D.ef, 'FirebirdSql.EntityFrameworkCore.Firebird', 'the Entity Framework Core provider · 14.0.0, 19 November 2026, for EF Core 11 · about 1.2 million downloads', { size: 24, ss: 17 });
      s.box(20, 318, 590, 112, D.ef6, 'EntityFramework.Firebird', 'the Entity Framework 6 provider · 10.1.0, 10 December 2024 · in maintenance mode · about 570 thousand downloads', { size: 24, ss: 17 });
    }],
    [370, s => s.cap('The repository').grid(15, 62, 600, [0, 170], ['', 'FirebirdSQL/NETProvider'], [
      ['On GitHub since', '24 August 2017'],
      ['Licence', 'Initial Developer’s Public License'],
      ['Releases by', 'Jiří Činčura (cincuranet), every one'],
      ['Tested against', 'Firebird 3.0.14, 4.0.7 and 5.0.4, on every push'],
      ['Stars and forks', '185 and 86'],
      ['Discussion', 'the firebird-net-provider mailing list']], { size: 18, pad: 11 }), 1],
  ]);

sheet('stack', 'Who calls whom',
  'One tall drawing of the layers, top to bottom: your application, Entity Framework Core, the Firebird provider for it, the ADO.NET provider, then two ways to reach the server, the managed client that speaks the wire protocol in C# and the native client that loads fbclient, and at the bottom the Firebird database with the official Firebird logo beside it. A side panel lists what each provider is responsible for.',
  'It helps to know which layer a change belongs to. An application that uses Entity Framework Core writes LINQ against a DbContext. EF Core, which is Microsoft’s, turns that into a query tree, and the Firebird provider for EF Core turns the tree into Firebird SQL: it owns the translations of .NET methods to SQL functions, the type mappings, the migrations and the reverse engineering of an existing database. The SQL then goes to the ADO.NET provider, the classes FbConnection, FbCommand and FbDataReader, which can also be used directly, with no Entity Framework at all. The ADO.NET provider has two clients inside it. The managed client implements Firebird’s wire protocol in C#, including compression and wire encryption, and needs nothing installed. The native client loads the fbclient library, which is how the embedded engine is used. So a wrong SQL statement is an EF Core provider matter, and a broken connection, a slow fetch or a wrong value is an ADO.NET provider matter.',
  ['client', 'managed', 'docAdo', 'docEf', 'efProj', 'adoProj'], [
    [560, s => {
      s.cap('The layers, top to bottom');
      s.box(60, 58, 330, 50, D.grey, 'Your application', 'LINQ on a DbContext', { size: 21, ss: 16 });
      s.arr(225, 110, 225, 124).box(60, 126, 330, 50, D.net, 'Entity Framework Core', 'Microsoft · query tree, change tracking', { size: 21, ss: 16 });
      s.arr(225, 178, 225, 192).box(60, 194, 330, 66, D.ef, 'EF Core provider for Firebird', 'SQL generation, type mappings, migrations, scaffolding', { size: 21, ss: 16 });
      s.arr(225, 262, 225, 276).box(60, 278, 330, 66, D.ado, 'ADO.NET provider', 'FbConnection, FbCommand, FbDataReader, pool, events, services', { size: 21, ss: 16 });
      s.arr(150, 346, 120, 366).arr(300, 346, 330, 366);
      s.box(20, 368, 200, 66, D.ado, 'Managed client', 'the wire protocol, in C#', { size: 20, ss: 16 }).box(240, 368, 200, 66, D.ado, 'Native client', 'loads fbclient; embedded', { size: 20, ss: 16 });
      s.arr(120, 436, 190, 462).arr(330, 436, 262, 462);
      s.a(at(160, 456, 1, db(130, 92, D.fb, 'Firebird', 24, '#fff'))).bird(452, 372, .68, 'down');
      s.t(412, 80, 'ADO.NET can be used', 18, { c: MUT, max: 200 }).t(412, 102, 'on its own, with no', 18, { c: MUT }).t(412, 124, 'Entity Framework.', 18, { c: MUT });
      s.arr(540, 140, 400, 300, D.ado, 3);
    }],
    [262, s => s.cap('Where to look when something is wrong').grid(15, 62, 600, [0, 400], ['Symptom', 'Layer'], [
      ['A LINQ query gives wrong or refused SQL', 'EF Core provider'],
      ['A migration or a scaffold fails', 'EF Core provider'],
      ['A connection hangs, a value is wrong, a fetch is slow', 'ADO.NET provider']], { size: 18, pad: 10, marks: [D.ef, D.ef, D.ado] }), 1],
  ]);

/* ---------- the year ---------- */
sheet('year', 'The year in dates',
  'Two dated lists. The first runs from 17 December 2025 to May 2026: two prereleases, then EF Core provider 13.0.0 on 8 February, then scaffolding fixes. The second runs from October to December 2026: fixes in the ADO.NET types, stored procedure mapping, the move to .NET 11, EF Core provider 14.0.0 on 19 November, and a burst of 21 commits in three days in December.',
  'The year has a quiet middle and two busy ends. It really begins on 17 December 2025, when prereleases of both providers appeared on NuGet within half an hour: FirebirdClient 11.0.0-alpha1 and the EF Core provider 13.0.0-alpha1. The final 13.0.0, for EF Core 10, followed on 8 February 2026. Spring brought three changes to scaffolding, the reading of an existing database into a model. Then master was still from 13 May to 8 October. In October and November the pace picked up: equality and time zone fixes in the ADO.NET types, stored procedure mapping, the fix for table-valued functions, the move of the build to .NET 11, a release candidate on 12 November and EF Core provider 14.0.0 on 19 November, nine days after EF Core 11 itself. The last entry is the largest: between 16 and 18 December, 21 commits landed on master, almost half of the year’s 44.',
  ['commits', 'apiAdo', 'apiEf', 'rel13', 'rel14', 'p1250', 'p1262', 'cmScaf', 'p1263', 'p1185', 'p1279', 'cmNet11', 'cmEf11'], [
    [370, s => s.cap('December 2025 to May 2026').tl(20, 60, [
      ['17 Dec 2025', 'FirebirdClient 11.0.0-alpha1 and EF Core provider 13.0.0-alpha1 appear on NuGet', '', D.open],
      ['8 Jan', 'Scaffolding: global temporary tables are no longer read as views', '#1250'],
      ['8 Feb', 'EF Core provider 13.0.0, for EF Core 10', 'release', D.ok],
      ['24 Mar', 'Scaffolding no longer fails on an expression index', '#1262'],
      ['7 May', 'Scaffolding reads precision, scale, collation, identity and computed columns', 'a61996cb'],
      ['13 May', 'Tests for the quoting of a column named Value', '#1263']], { tw: 108, max: 380, c: D.ef, gap: 11 })],
    [452, s => s.cap('October to December 2026').tl(20, 60, [
      ['8–9 Oct', 'Equality fixed in FbDecFloat, FbZonedDateTime and FbZonedTime; time zones given as a plain offset are read', 'commits', D.ado],
      ['9 Oct', 'Insert, update and delete through stored procedures', '#1185'],
      ['3 Nov', 'Table-valued functions are emitted without LATERAL', '#1279'],
      ['11 Nov', 'The ADO.NET provider on master targets .NET 10 and .NET 11', '4385c0fd', D.ado],
      ['12 Nov', 'EF Core provider 14.0.0-rc1', 'NuGet', D.open],
      ['19 Nov', 'EF Core provider 14.0.0, for EF Core 11', 'release', D.ok],
      ['16–18 Dec', '21 commits: blob segment size, identifier length, new translations, a rebuilt CI', 'master']], { tw: 108, max: 380, c: D.ef, gap: 11 }), 1],
  ]);

sheet('numbers', 'The year in numbers',
  'Two drawings. First, a bar chart of commits on master for each month of 2026: one in January, three in February, one in March, three in May, none from June to September, seven in October, eight in November and twenty-one in December. Second, a table of counts: commits, pull requests, issues and releases.',
  'Counted on 20 December 2026 with the GitHub API. Master received 44 commits dated in 2026, from six authors: 33 by Jiří Činčura, 4 by F.D.Castel, 3 by Niek Schoemaker, 2 by alaricd and one each by azabluda and Camel-RD. During the year 47 pull requests were opened and 26 were merged; 22 pull requests are open today, the oldest from October 2022. On the issue side 33 were opened and 19 closed, and 139 are open in total, many of them carried over from the old tracker. The year produced two releases on GitHub, both of the Entity Framework Core provider, and three packages on NuGet: 13.0.0, 14.0.0-rc1 and 14.0.0. There was no release of the ADO.NET provider and none of the Entity Framework 6 provider. The bar chart shows why December matters: half the year’s commits are days old, and not yet in any package.',
  ['commits', 'pulls26', 'issues26', 'openpr', 'releases', 'apiEf'], [
    [352, s => s.cap('Commits on master, month by month').bars(24, 60, [['January', 1, '1'], ['February', 3, '3'], ['March', 1, '1'], ['April', 0, '0'], ['May', 3, '3'], ['June', 0, '0'], ['July', 0, '0'], ['August', 0, '0'], ['September', 0, '0'], ['October', 7, '7'], ['November', 8, '8'], ['December', 21, '21, to the 20th']], { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.ef })],
    [470, s => s.cap('Counted on 20 December 2026').grid(15, 62, 400, [0, 250], ['In 2026', 'Count'], [
      ['Commits on master', '44, by 6 authors'],
      ['Pull requests opened', '47'],
      ['Pull requests merged', '26'],
      ['Pull requests open today', '22'],
      ['Issues opened', '33'],
      ['Issues closed', '19'],
      ['Issues open today', '139'],
      ['Releases on GitHub', '2, both EF Core'],
      ['ADO.NET releases', 'none']], { size: 18, pad: 10 }).bird(440, 150, .7, 'hold'), 1],
  ]);

/* ---------- the EF Core provider ---------- */
sheet('matrix', 'Which provider for which EF Core',
  'Two drawings. First, a table of the four newest major versions of the EF Core provider, 11 to 14, each with its date, the EF Core version it is built for, the .NET it targets and the FirebirdClient it needs. Second, a bar chart of how many days after each EF Core release the Firebird provider followed: 86 days for EF Core 9, 89 for EF Core 10, 9 for EF Core 11.',
  'The EF Core provider has a simple rule: one major version for each major version of EF Core, and its number is three ahead, so provider 14 is for EF Core 11. The table is read from the dependency lists NuGet publishes for each package. Two details are easy to miss. Each provider targets exactly one .NET: 13.0.0 is built for net10.0 and 14.0.0 for net11.0, so the provider cannot be newer than the runtime of the application. And both 2026 releases depend on the stable FirebirdClient 10.3.4 or later, not on the 11.0 prerelease. The bars measure the wait. EF Core 10.0.0 reached NuGet on 11 November 2025 and the Firebird provider for it on 8 February 2026, 89 days later, with an alpha after 36 days. A year on, EF Core 11.0.0 came on 10 November 2026, a release candidate of the provider two days later and the final nine days later.',
  ['apiEf', 'apiMs', 'ngEf', 'efProj', 'versions', 'rel13', 'rel14'], [
    [330, s => s.cap('Read from NuGet’s dependency lists').grid(15, 62, 600, [0, 100, 222, 310, 396], ['Provider', 'Released', 'EF Core', 'Targets', 'Needs FirebirdClient'], [
      ['11.0.0', '23 May 2024', '8', 'net8.0', '10.1.0 or later'],
      ['12.0.0', '6 Feb 2025', '9', 'net8.0', '10.3.2 or later'],
      ['13.0.0', '8 Feb 2026', '10', 'net10.0', '10.3.4 or later'],
      ['14.0.0', '19 Nov 2026', '11', 'net11.0', '10.3.4 or later']], { size: 18, pad: 12, marks: [D.grey, D.grey, D.ok, D.ok] })
      .t(24, 300, 'Each provider works with one major version of EF Core only.', 18, { c: MUT, max: 580 })],
    [492, s => s.cap('Days from EF Core on NuGet to the Firebird provider').bars(24, 76, [['EF Core 9 → 12.0.0', 86, '86 days'], ['EF Core 10 → 13.0.0', 89, '89 days'], ['EF Core 11 → 14.0.0', 9, '9 days']], { lw: 190, bw: 300, step: 44, size: 19, bh: 22, max: 100, c: D.ef })
      .list(24, 250, ['13.0.0-alpha1: 36 days after EF Core 10', '14.0.0-rc1: 2 days after EF Core 11'], 40, 20, 380, D.ok).bird(420, 250, .75, 'up'), 1],
  ]);

sheet('ef13', 'February: provider 13.0.0 for EF Core 10',
  'Three drawings. First, three dated tags in a row joined by arrows: EF Core 10.0.0 on 11 November 2025, the alpha on 17 December 2025 and 13.0.0 on 8 February 2026. Second, a list of what went in. Third, the small print: which FirebirdClient it needs and what stays unsupported.',
  'The first release of the year, on 8 February 2026, moved the provider to EF Core 10 and .NET 10. In his announcement the maintainer gives the credit away: Niek Schoemaker “did most of the work”. His pull request #1245 changed 72 files, and notes that many of EF Core’s tests for JSON columns and for collections stored in a column were switched off, because the provider does not support those features. The release also carries his #1238, which teaches the SQL generator to write EF Core’s CROSS APPLY and OUTER APPLY as lateral joins, and #1250, which stops scaffolding from reading global temporary tables and external tables as views. One version detail tells a story. The alpha of December 2025 required the prerelease FirebirdClient 11.0.0-alpha1; on the day of the final release a commit titled “Downgrade version. New provider is not needed” set the requirement back to the stable 10.3.4.',
  ['rel13', 'post13', 'ms105', 'p1245', 'p1238', 'p1250', 'i1237', 'cmDown', 'cmFinal', 'apiEf'], [
    [220, s => {
      s.cap('From EF Core 10 to the provider');
      s.tag(20, 80, 170, 'EF Core 10.0.0', D.net, { h: 44, size: 19 }).arr(194, 102, 222, 102).tag(226, 80, 180, '13.0.0-alpha1', D.open, { h: 44, size: 19 }).arr(410, 102, 438, 102).tag(442, 80, 168, '13.0.0', D.ok, { h: 44, size: 21 });
      s.t(105, 152, '11 November 2025', 18, { ...A, c: MUT }).t(316, 152, '17 December 2025', 18, { ...A, c: MUT }).t(526, 152, '8 February 2026', 18, { ...A, c: MUT });
      s.t(315, 192, '89 days in all', 19, { ...A });
    }],
    [310, s => {
      s.cap('What went in');
      s.box(20, 60, 590, 70, D.ef, 'EF Core 10 and .NET 10', '#1245 by Niek Schoemaker · 72 files changed · merged 9 December 2025', { size: 21, ss: 17 });
      s.box(20, 140, 590, 70, D.ef, 'CROSS APPLY and OUTER APPLY as lateral joins', '#1238 by Niek Schoemaker · adapted from the Npgsql provider', { size: 21, ss: 17 });
      s.box(20, 220, 590, 70, D.ef, 'Temporary and external tables stay tables', '#1250 by Niek Schoemaker · scaffolding used to read them as views', { size: 21, ss: 17 });
    }],
    [280, s => s.cap('The small print').list(24, 84, ['Built for net10.0 only', 'Needs FirebirdClient 10.3.4 or later, not the 11.0 alpha'], 44, 20, 440, D.ok)
      .dots(24, 172, ['JSON columns: not supported', 'Collections stored in a column: not supported'], 44, 20, 388, D.red).bird(482, 96, .6, 'down'), 1],
  ]);

sheet('ef14', 'November: provider 14.0.0 for EF Core 11',
  'Three drawings. First, three dated tags joined by arrows: EF Core 11.0.0 on 10 November 2026, the release candidate on 12 November and 14.0.0 on 19 November. Second, a table of the six changes since 13.0.0 with their numbers and authors. Third, the small print.',
  'The second release took nine days where the first had taken eighty-nine. When a user opened issue #1280 in October to ask what EF Core 11 would need, the maintainer answered: “Just updating packages and fixing/completing tests.” On 11 November he wrote that he was working on it, the same day the build moved to .NET 11; on 12 November the commit “EF Core 11” touched 125 files, almost all of them tests, and 14.0.0-rc1 went to NuGet; 14.0.0 followed on 19 November. Its content is everything merged since February. Camel-RD’s stored procedure mapping had waited since July 2024. azabluda’s fix made correlated table-valued functions work. F.D.Castel contributed two scaffolding changes and a set of tests. The release is built for net11.0 only and needs EF Core 11.0.0 and FirebirdClient 10.3.4 or later. The release notes are a link to the milestone; this book did not find a list of EF Core 11 features that the provider does or does not support.',
  ['rel14', 'post14', 'ms108', 'i1280', 'cmEf11', 'cmNet11', 'p1185', 'p1279', 'p1262', 'p1263', 'cmScaf', 'efNew', 'apiEf'], [
    [200, s => {
      s.cap('From EF Core 11 to the provider');
      s.tag(20, 76, 170, 'EF Core 11.0.0', D.net, { h: 44, size: 19 }).arr(194, 98, 222, 98).tag(226, 76, 180, '14.0.0-rc1', D.open, { h: 44, size: 19 }).arr(410, 98, 438, 98).tag(442, 76, 168, '14.0.0', D.ok, { h: 44, size: 21 });
      s.t(105, 148, '10 November 2026', 18, { ...A, c: MUT }).t(316, 148, '12 November 2026', 18, { ...A, c: MUT }).t(526, 148, '19 November 2026', 18, { ...A, c: MUT });
      s.t(315, 182, '9 days in all', 19, { ...A });
    }],
    [370, s => s.cap('New since 13.0.0').grid(15, 62, 600, [0, 96, 446], ['Number', 'Change', 'By'], [
      ['#1185', 'Insert, update and delete through stored procedures', 'Camel-RD'],
      ['#1279', 'Table-valued functions emitted without LATERAL', 'azabluda'],
      ['a61996cb', 'Scaffolding reads precision, scale, collation, identity, computed columns', 'F.D.Castel'],
      ['#1262', 'Scaffolding skips expression indexes', 'F.D.Castel'],
      ['#1263', 'Tests: quoting of a column named Value', 'F.D.Castel'],
      ['991c70df', 'EF Core 11: packages and tests, 125 files', 'J. Činčura']], { size: 17, pad: 9 }), 1],
    [240, s => s.cap('The small print').list(24, 84, ['Built for net11.0 only', 'Needs EF Core 11.0.0 or later', 'Needs FirebirdClient 10.3.4 or later'], 42, 20, 420, D.ok).bird(470, 62, .62, 'hold')],
  ]);

sheet('apply', 'The LATERAL story',
  'Three drawings that follow one feature. First, a plaque: in November 2025 APPLY becomes LATERAL. Second, two lines of SQL: the first, with JOIN LATERAL in front of a procedure call, is marked refused; the second, without LATERAL, is marked as working. Third, a test count: 84 passed and 12 failed before the fix, 96 passed and none failed after it.',
  'One feature shows how the provider grows: a contribution, a report against it, and a better fix than the first one offered. In November 2025 pull request #1238 made the SQL generator write EF Core’s CROSS APPLY and OUTER APPLY as LATERAL joins, which Firebird has had since version 4. It was released in 13.0.0. In September 2026 azabluda reported in issue #1277 that every correlated queryable function failed: the generator put LATERAL in front of a call to a selectable procedure, and in Firebird’s grammar LATERAL may only stand before a derived table. His first pull request wrapped the call in a derived table. Then Mark Rotteveel, who maintains the Java driver, pointed out on the issue that a join with a selectable procedure is already lateral by nature, so the word was not needed at all. The second pull request, #1279, simply leaves it out. It was merged on 3 November, and twelve tests that had been skipped as “not supported on Firebird” now run on every supported server version, Firebird 3 included.',
  ['p1238', 'i1277', 'p1278', 'p1279', 'ms108'], [
    [190, s => s.cap('November 2025').box(20, 62, 590, 100, D.ef, 'APPLY becomes LATERAL', '#1238 by Niek Schoemaker: EF Core’s CROSS APPLY and OUTER APPLY are written as lateral joins. Released in 13.0.0.', { size: 23, ss: 18 })],
    [330, s => {
      s.cap('September 2026: issue #1277 by azabluda');
      s.a(K.R(20, 64, 590, 92, '#fbf4e3', 4) + K.R(20, 64, 9, 92, D.red, 2)).t(40, 94, 'JOIN LATERAL "GetOrderCount"("c"."Id") AS "g" ON TRUE', 18, { c: CODE, max: 560 }).t(40, 126, 'refused: Token unknown. LATERAL needs a derived table.', 18, { c: D.red, max: 560 });
      s.arr(315, 160, 315, 186);
      s.a(K.R(20, 190, 590, 92, '#fbf4e3', 4) + K.R(20, 190, 9, 92, D.ok, 2)).t(40, 220, 'JOIN "GetOrderCount"("c"."Id") AS "g" ON TRUE', 18, { c: CODE, max: 560 }).t(40, 252, 'works, on Firebird 3 as well: such a join is lateral already.', 18, { c: D.ok, max: 560 });
      s.t(24, 310, 'The procedure name is shortened here to fit the page.', 16, { c: MUT });
    }, 1],
    [290, s => s.cap('3 November 2026: #1279, the same test class').bars(24, 80, [['Before: passed', 84, '84', D.ok], ['Before: failed', 12, '12', D.red], ['After: passed', 96, '96', D.ok], ['After: failed', 0, '0', D.red]], { lw: 150, bw: 210, step: 36, size: 19, bh: 20, max: 100 })
      .t(24, 250, 'Ten more tests stay skipped in both runs.', 18, { c: MUT }).bird(474, 92, .54, 'up')],
  ]);

sheet('scaffold', 'Scaffolding learns the details',
  'Two drawings. First, a database cylinder with an arrow to a page of C# classes, and a list of what scaffolding reads since May 2026: NUMERIC apart from DECIMAL, precision and scale, collation, computed column expressions, identity, the Firebird 4 types. Second, two fixes as plaques: temporary tables are no longer views, and expression indexes no longer stop the run.',
  'Scaffolding is the database-first road: the command dotnet ef dbcontext scaffold reads an existing database and writes the entity classes for it. Three changes in 2026 made it more exact, and all three are in 14.0.0. In January, #1250 fixed a test that treated every relation other than an ordinary table as a view, so global temporary tables and external tables came out wrong. In March, #1262 fixed a crash, “Sequence contains no matching element”, on any table with an expression index; such indexes are now left out, since EF Core’s model has no place for them. The largest is F.D.Castel’s “Scaffolding improvements”, merged on 7 May: the factory now tells NUMERIC from DECIMAL, reads precision and scale, the collation of text columns and the expression of COMPUTED BY columns, recognises identity columns with their start and increment, and knows the data types added in Firebird 4. Issue #1104, “Decimal truncation on Database First Approach”, open since 2023, was closed the same day.',
  ['cmScaf', 'p1250', 'p1262', 'i1188', 'i1104', 'ms108'], [
    [470, s => {
      s.cap('What scaffolding reads since 7 May 2026 (a61996cb)');
      s.a(at(30, 96, 1, db(96, 110, D.fb, '', 20))).arr(136, 150, 176, 150).a(at(184, 102, 1, K.doc(80, 100, '#fff')));
      s.t(78, 236, 'a database', 17, { ...A, c: MUT, max: 130 }).t(224, 236, 'C# classes', 17, { ...A, c: MUT });
      s.list(292, 92, ['NUMERIC apart from DECIMAL', 'Precision and scale', 'Collation of text columns', 'COMPUTED BY expressions', 'Identity: start and increment'], 38, 19, 290, D.ok);
      s.list(24, 300, ['Character set, domain name and blob segment size', 'The data types added in Firebird 4, DECFLOAT among them', 'Queries with parameters instead of string.Format'], 40, 19, 560, D.ok);
      s.t(24, 432, 'By F.D.Castel; five files, 423 lines added and 189 removed.', 17, { c: MUT });
    }],
    [352, s => {
      s.cap('Two fixes');
      s.box(20, 62, 590, 80, D.ef, 'Temporary tables are tables', '#1250, Niek Schoemaker, 8 January: global temporary tables and external tables were scaffolded as views', { size: 22, ss: 17 });
      s.box(20, 154, 590, 80, D.ef, 'Expression indexes do not stop the run', '#1262, F.D.Castel, 24 March: fixes issue #1188; an index on an expression is skipped', { size: 22, ss: 17 });
      s.bird(500, 240, .4, 'down').t(24, 300, 'Both are in provider 13.0.0 or 14.0.0.', 18, { c: MUT });
    }, 1],
  ]);

sheet('sproc', 'Saving through stored procedures',
  'Two drawings. First, an entity on the left and a stored procedure on the right, with three arrows marked insert, update and delete. Second, the two shapes of SQL the provider writes: EXECUTE PROCEDURE when nothing comes back, and SELECT from the procedure when it returns values.',
  'EF Core 7 added a way to map the saving of an entity to stored procedures instead of INSERT, UPDATE and DELETE statements: InsertUsingStoredProcedure, UpdateUsingStoredProcedure and DeleteUsingStoredProcedure in the model builder. The Firebird provider did not implement the piece that writes the call. Camel-RD asked about it in issue #1158 in February 2024, posted the code in July, and was asked for a pull request, which became #1185 the next day. It was merged on 9 October 2026, after nine comments and nineteen review remarks, and shipped in 14.0.0. The method it adds, AppendStoredProcedureCall, writes one of two statements. When the procedure returns nothing, it is called with EXECUTE PROCEDURE. When it returns columns, such as a generated key or a row count, it is read as a selectable procedure with SELECT … FROM. Legacy databases that only allow writes through procedures are common in the Firebird world, which makes this one of the more practical additions of the year.',
  ['p1185', 'i1158', 'ms108', 'rel14'], [
    [400, s => {
      s.cap('Three mappings in the model builder');
      s.box(20, 110, 190, 80, D.ef, 'An entity', 'saved by SaveChanges', { size: 22, ss: 17 }).box(410, 110, 200, 80, D.fb, 'Procedures', 'in the database', { size: 22, ss: 17 });
      s.arr(214, 124, 404, 124, D.ef).arr(214, 150, 404, 150, D.ef).arr(214, 176, 404, 176, D.ef);
      s.t(310, 116, 'insert', 17, { ...A, c: MUT }).t(310, 142, 'update', 17, { ...A, c: MUT }).t(310, 168, 'delete', 17, { ...A, c: MUT });
      s.list(24, 250, ['InsertUsingStoredProcedure', 'UpdateUsingStoredProcedure', 'DeleteUsingStoredProcedure'], 40, 20, 330, D.ok).bird(430, 208, .68, 'hold');
    }],
    [422, s => {
      s.cap('What the provider writes (#1185, Camel-RD)');
      s.box(20, 62, 590, 84, D.ado, 'Nothing comes back', 'EXECUTE PROCEDURE "Customer_Update"(…)', { size: 22, ss: 19 });
      s.box(20, 158, 590, 84, D.ado, 'Values come back', 'SELECT "Id" FROM "Customer_Insert"(…)', { size: 22, ss: 19 });
      s.tl(20, 262, [['Feb 2024', 'the question, issue #1158'], ['Jul 2024', 'the pull request'], ['9 Oct 2026', 'merged; released in 14.0.0', '', D.ok]], { tw: 108, max: 420, c: D.ef, gap: 10 });
      s.t(24, 404, 'The procedure names are examples.', 16, { c: MUT });
    }, 1],
  ]);

sheet('efnext', 'After 14.0.0: merged, not yet released',
  'Two drawings. First, four plaques of what was merged for the next EF Core provider between 16 and 18 December 2026: a configurable identifier length, a fix for migrations with DateOnly and TimeOnly, a fix for TimeSpan literals, and EF Core 11.0.1. Second, a line of code that sets the identifier length to 63, with the official Firebird logo.',
  'Four weeks after 14.0.0 the milestone EFCore-vNext already holds four closed items, all merged on 16 to 18 December, and none of them released yet. The one with the longest history is #1318. Firebird 3 limits the names of tables, columns and constraints to 31 characters; Firebird 4 raised that to 63. The provider has always told EF Core that the limit is 31, on every server, so long names were shortened even where the server would have taken them; issue #931 about Firebird 4 support in EF Core has listed “identifiers length” since 2021. The new option WithMaxIdentifierLength lets the application say 63. The default stays 31, so nothing changes for existing models, whose shortened names are already in their migrations. #1321 fixes a crash reported in May, where adding a second migration failed once the model snapshot named DATE and TIME columns explicitly. #1296 fixes TimeSpan values written as SQL literals. #1333 moves to EF Core 11.0.1.',
  ['ms109', 'p1318', 'i931', 'p1321', 'i1269', 'p1296', 'p1333', 'p1313', 'i1190'], [
    [452, s => {
      s.cap('Merged 16 to 18 December 2026');
      s.box(20, 62, 590, 84, D.ok, 'The identifier length can be configured', '#1318, Jiří Činčura · the default stays 31; Firebird 4 and later allow 63', { size: 22, ss: 17 });
      s.box(20, 158, 590, 84, D.ok, 'Migrations with DateOnly and TimeOnly', '#1321, Jiří Činčura · fixes the NullReferenceException of issue #1269', { size: 22, ss: 17 });
      s.box(20, 254, 590, 84, D.ok, 'TimeSpan as an SQL literal', '#1296, Niek Schoemaker · it threw a FormatException before', { size: 22, ss: 17 });
      s.box(20, 350, 590, 84, D.ok, 'EF Core 11.0.1', '#1333, Jiří Činčura · the package of 8 December 2026', { size: 22, ss: 17 });
    }],
    [370, s => {
      s.cap('The new option');
      s.a(K.R(20, 70, 590, 88, '#fbf4e3', 4) + K.R(20, 70, 9, 88, D.ef, 2)).t(40, 104, 'optionsBuilder.UseFirebird(connectionString,', 19, { c: CODE, max: 560 }).t(40, 134, '    o => o.WithMaxIdentifierLength(63));', 19, { c: CODE, max: 560 });
      s.list(24, 204, ['31 characters: Firebird 3, and the default', '63 characters: Firebird 4 and later'], 40, 20, 400, D.ok);
      s.dots(24, 292, ['Still open: #1313, owned types in snapshots'], 40, 19, 372, D.open).bird(470, 176, .56, 'up');
    }, 1],
  ]);

sheet('translations', 'New words for LINQ',
  'One table of .NET expressions and the Firebird SQL they now become: hyperbolic functions, MathF, Log2, degrees and radians, methods that take a single character, the first byte or any byte of a byte array, DateOnly.DayNumber and ToDateTime, DateTime.TimeOfDay, and fractional AddDays. Below it a note that Guid.ToString now gives lower case.',
  'The last large change of the year is #1331, “More or better EFCore query translations”, merged on 18 December together with #1330, which switched on more of EF Core’s own tests. A translation is the provider’s knowledge that a .NET method has an SQL equivalent; without one, EF Core refuses the query or runs that part in memory. The diff, read for this book, adds the hyperbolic functions, the single-precision MathF family, base-two logarithms and the conversions between degrees and radians. The string methods Contains, EndsWith, IndexOf and Replace now accept a single character as well as a string. Byte arrays gain Any, First and ElementAt, built from OCTET_LENGTH, SUBSTRING and ASCII_VAL. DateOnly gains DayNumber and ToDateTime, and DateTime gains TimeOfDay. Adding a fractional number of days, hours, minutes or seconds is now converted to milliseconds, because Firebird’s DATEADD takes fractions only for that unit. One result changes: a Guid converted to text now comes back in lower case, as .NET writes it. None of this is in a released package yet.',
  ['p1331', 'p1330', 'ms109', 'docEf'], [
    [600, s => s.cap('#1331, Jiří Činčura, 18 December 2026').grid(15, 60, 600, [0, 290], ['In C#', 'In Firebird SQL'], [
      ['Math.Sinh, Cosh, Tanh, Asinh', 'SINH, COSH, TANH, ASINH'],
      ['MathF.Round, Truncate, Sign …', 'the same functions as for Math'],
      ['Math.Log2(x)', 'LOG(2, x)'],
      ['double.DegreesToRadians(x)', 'x multiplied by π / 180'],
      ['s.Contains(\'a\'), s.IndexOf(\'a\')', 'as for a one-letter string'],
      ['bytes.Any()', 'OCTET_LENGTH(b) > 0'],
      ['bytes.First(), ElementAt(i)', 'ASCII_VAL(SUBSTRING(b FROM … FOR 1))'],
      ['dateOnly.DayNumber', 'DATEDIFF(DAY, …)'],
      ['dateOnly.ToDateTime(time)', 'the date plus the time'],
      ['dateTime.TimeOfDay', 'a cast to TIME'],
      ['date.AddDays(1.5)', 'DATEADD(MILLISECOND, …)']], { size: 18, pad: 12, cc: [null, CODE] })],
    [222, s => s.cap('One answer changes').list(24, 84, ['guid.ToString() now gives lower case:'], 40, 20, 420, D.open)
      .t(54, 120, 'LOWER(UUID_TO_CHAR(…))', 19, { c: CODE }).t(24, 172, 'Merged on master; not in a released package yet.', 18, { c: MUT }).bird(480, 60, .56, 'down'), 1],
  ]);
};
