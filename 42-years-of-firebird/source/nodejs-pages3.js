// Firebird and Node.js in 2026, pages 21 to 28: firebird-wasm, the layers on top, the numbers, Firebird 6, and what could not be confirmed.
const { MUT } = require('./rust-kit.js');
module.exports = ({ sheet, D }) => {
const years = a => a.map(([y, n]) => [String(y), n, String(n)]);

/* ---------- firebird-wasm ---------- */
sheet('wasm', 'firebird-wasm: the engine in the process',
  'Two drawings. First, a table of facts about firebird-wasm: its repository, licence, latest version, the three packages, the Firebird source it is built from, its toolchain and its size, with the WebAssembly logo beside it. Second, a dated list of its versions on npm: 0.1.0 on 9 August, five versions on 10 October, 0.30.0 on 7 December, the engine packages on 13 December, a release candidate on 14 December, 1.0.0 on 18 December and 1.0.3 on 19 December.',
  'firebird-wasm is the third road, and the newest: the Firebird engine compiled to WebAssembly, so that a database runs inside a JavaScript process with no server beside it. Its repository, mariuz/electric-firebird, was created on 22 March 2026; the package first appeared on npm on 9 August as 0.1.0 and reached 1.0.0 on 18 December after 27 versions, five of them on one day in October. An older book on this site gave its version as 1.0.3 on 20 December; read again on 24 December it is still 1.0.3, published on the 19th, and nothing newer exists on npm or GitHub. The author is the publisher of this site, so this page, too, describes his own work, from the files. Three packages make it up. firebird-wasm is the TypeScript part and contains no engine. The engine comes in two builds, each a file of about ten megabytes: firebird-wasm-engine-st, single-threaded, installed by default, and firebird-wasm-engine-mt, threaded, which in a browser needs a page isolated from other origins. What is inside the engine deserves a plain sentence: it is not a released Firebird. The source is a commit of Firebird’s master branch from 7 August 2026, the binary names itself 6.0.0.2123, “Firebird 6.0 Initial”, and Firebird 6 has no alpha yet. It is built with Emscripten 6.0.6 and seven patches. The project also builds Firebird 5.0 to WebAssembly in its tests, but that is not what npm carries. The contributor list reads mariuz 279 commits, claude 66 and Copilot 59; the README does not mention AI. No issue has ever been filed in the repository, which says as much about how many people have tried it as about its quality. It had 788 downloads in the week to 23 December.',
  ['ef', 'efRel', 'efContrib', 'efReadme', 'efAnnounce', 'efModules', 'efFbCommit', 'efEmsdk', 'efPorting', 'efBuilds', 'npmWasm', 'npmWasmSt', 'npmWasmMt', 'dlWasm', 'wasmLogo', 'book1'], [
    [452, s => s.cap('In short').grid(15, 60, 600, [0, 150], ['', 'firebird-wasm'], [
      ['Repository', 'mariuz/electric-firebird, since 22 March 2026'],
      ['Latest', '1.0.3, 19 December 2026; 27 versions on npm'],
      ['Licence', 'Apache 2.0'],
      ['Packages', 'firebird-wasm, and two engine packages'],
      ['Engine', 'Firebird master of 7 August: 6.0.0.2123, unreleased'],
      ['Built with', 'Emscripten 6.0.6; seven patches'],
      ['Engine file', '10,341,013 bytes single-threaded; 10,406,456 threaded'],
      ['Needs', 'Node.js 18 or newer, or a browser']], { size: 17.5, pad: 10.5, marks: [D.wasm, D.wasm, D.grey, D.wasm, D.open, D.grey, D.grey, D.grey] })],
    [370, s => s.cap('Its versions on npm').tl(20, 56, [
      ['9 Aug', 'The first version on npm', '0.1.0', D.wasm],
      ['10 Oct', 'Five versions in one day', '0.6.1', D.grey],
      ['7 Dec', 'The version node-firebird’s backend asks for', '0.30.0', D.wasm],
      ['13 Dec', 'The two engine packages first published', 'engines', D.grey],
      ['18 Dec', 'Version 1.0.0, after a release candidate on the 14th', '1.0.0', D.wasm],
      ['19 Dec', 'Still the latest on 24 December', '1.0.3', D.wasm]], { tw: 78, max: 400, c: D.wasm, gap: 9, size: 17.5 })
      .logo('wasm', 500, 284, 56), 1],
  ]);

sheet('wasm-can', 'firebird-wasm: what it can and cannot do',
  'Two lists. The first, with green ticks, says what firebird-wasm can do by its own documentation: keep a database in memory, in IndexedDB or in the Origin Private File System; run SQL and PSQL; return exact numbers as strings; call JavaScript functions from SQL; deliver events and live queries; and run in Node.js and in browsers. The second, with amber rings, says what it cannot do: speak the Firebird wire protocol, run the Service Manager, authenticate users, load character sets or native plugins, share a file between processes, or stop a long query in the default build.',
  'Nothing on this page was tried; the left list is what the project’s documents state and the right list is what its source and documents rule out. What it can do starts with where the bytes go. A database is opened by a name with a scheme: memory:// keeps it in memory and discards it on close; idb:// stores pages in the browser’s IndexedDB and writes only the changed ones at commit; opfs:// uses the Origin Private File System and must run in a Web Worker. Inside, it is the Firebird engine, so the SQL is Firebird’s: recursive queries, window functions, RETURNING, stored procedures and triggers in PSQL. Large and decimal numbers come back as exact strings. Functions written in JavaScript can be registered and called from SQL, which stands in for the native plugins the engine cannot load. What it cannot do follows from what was left out of the build. The comment in its source is exact: “src/remote/ is not compiled for WASM”. There is no Firebird network protocol in it, in either direction: it cannot connect to a server, and no Firebird client or driver can connect to it. The tools gsec, gstat and nbackup are stubs that return an error; there is no Service Manager, no authentication and no users. Character sets and collations that Firebird loads from separate modules are missing, because WebAssembly has nothing to load them with. The default build has one thread, so a long query holds the event loop, and it has no statement timeout. In Node.js, the package’s own API sends a path to an .fdb file to the native driver and a real Firebird, not to WebAssembly; keeping a WebAssembly database in a local file is what node-firebird’s wasm: true backend adds, by loading the whole file into memory and writing it back after each commit.',
  ['efReadme', 'efStubs', 'efIntegration', 'efArch', 'efBuilds', 'efPorting', 'efRoadmap', 'efStability', 'nfWasmDoc', 'nfWasmSrc', 'r2230', 'efDemo'], [
    [392, s => {
      s.cap('What its documents say it can do');
      s.list(24, 86, ['A database in memory, in IndexedDB or in OPFS', 'Firebird’s SQL and PSQL: procedures, triggers, windows', 'INT128, NUMERIC and DECFLOAT as exact strings', 'JavaScript functions called from SQL', 'Events and live queries inside the process', 'Node.js 18 or newer, browsers and Web Workers', 'Adapters for Kysely and Drizzle, labelled stable'], 40, 18.5, 440, D.ok);
      s.logo('wasm', 486, 150, 60);
      s.t(24, 372, 'Stated by the project; not tested here.', 17, { c: MUT, max: 580 });
    }],
    [430, s => s.cap('What it cannot do').dots(24, 86, ['No Firebird wire protocol: no driver can connect to it', 'No Service Manager; gsec, gstat and nbackup are stubs', 'No authentication: user and password are ignored', 'No loadable character sets, no native plugins', 'One thread by default: a long query blocks the program', 'No statement timeout in the default build', 'One process per database file', 'A 32-bit address space'], 39, 18.5, 560, D.open)
      .t(24, 404, 'Read from fb_wasm_stubs.cpp, docs/builds.md and node-firebird’s docs/WASM.md.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- layers ---------- */
sheet('top', 'On top: ORMs and query builders',
  'Two tables. The first lists seven well-known ORMs and query builders, Knex, Sequelize, TypeORM, Prisma, Drizzle, Kysely and MikroORM, and says of each that it has no Firebird support of its own, with the state of any request. The second lists six third-party packages with their latest version, the driver each uses and its downloads in a week: knex-firebird-dialect, drizzle-firebird, @fast-firebird/drizzle, knex-firebird-adapter, kysely-firebird and sequelize-firebird.',
  'Most programs do not call a driver directly; a query builder or an ORM does. The first table is short to summarise: on 24 December 2026 none of the seven libraries looked at has Firebird among the databases it supports itself. For each, the list of dialects in its own repository was read, and none contains Firebird. Requests exist. Sequelize has an open pull request for a Firebird dialect since 11 March and an open issue asking for official support since 20 July. Drizzle has an open pull request since 8 April. Prisma closed two requests as not planned. Knex and TypeORM closed theirs years ago, and Knex’s list of community projects points to a third-party dialect. That dialect is the one clearly maintained piece on this page: knex-firebird-dialect, by Tomáš Dvořák, released 2.2.0 on 8 December and had 1,233 downloads in a week. It is worth noticing which driver it stands on: version 1 used node-firebird, and version 2 uses node-firebird-driver-native. The rest is young or quiet. drizzle-firebird, by the publisher of this site, published fifteen versions between 9 and 12 December and calls itself early; it runs on node-firebird. @fast-firebird/drizzle is as new and comes with a wire driver of its own. sequelize-firebird has one version, for the alpha of Sequelize 7, and says it was verified against Firebird 2.1. kysely-firebird is named in Kysely’s documentation and has had no commit since June 2025; it depends on node-firebird pinned to a commit rather than a version. Objection and Bookshelf sit on Knex and were not tried. firebird-wasm ships adapters of its own for several of these libraries; they are on the next page.',
  ['knex', 'knexEco', 'knexFb', 'npmKnexFb', 'knexAd', 'npmKnexAd', 'seq', 'seqPr', 'seqIssue', 'seqFb', 'npmSeqFb', 'typeorm', 'typeormIssue', 'prisma1', 'prisma2', 'drizzlePr', 'drizzleFb', 'npmDrizzleFb', 'fastDrizzle', 'kysely', 'kyselyFb', 'npmKyselyFb', 'mikro'], [
    [372, s => s.cap('Seven libraries, none with Firebird built in').grid(15, 56, 600, [0, 120], ['Library', 'Firebird, on 24 December 2026'], [
      ['Knex', 'no dialect; its ecosystem list names knex-firebird-dialect'],
      ['Sequelize', 'no dialect; pull request #18154 open since 11 March'],
      ['TypeORM', 'no driver; the request was closed'],
      ['Prisma', 'none; two requests closed as not planned'],
      ['Drizzle', 'none; pull request #5611 open since 8 April'],
      ['Kysely', 'none built in; its documentation lists kysely-firebird'],
      ['MikroORM', 'none; no issue mentions Firebird']], { size: 17, pad: 10, marks: [D.lay, D.open, D.grey, D.grey, D.open, D.lay, D.grey] })],
    [450, s => s.cap('Third-party packages on npm').grid(15, 56, 600, [0, 212, 330, 512], ['Package', 'Latest', 'Driver underneath', 'A week'], [
      ['knex-firebird-dialect', '2.2.0, 8 Dec', 'driver-native', '1,233'],
      ['drizzle-firebird', '0.14.0, 12 Dec', 'node-firebird', '121'],
      ['@fast-firebird/drizzle', '0.3.0, 21 Dec', 'its own wire driver', '220'],
      ['knex-firebird-adapter', '2.0.0, 7 Oct', 'driver-native', '12'],
      ['kysely-firebird', '1.1.2, Jun 2025', 'node-firebird', '14'],
      ['sequelize-firebird', '0.1.0, 21 Jul', 'node-firebird', '5']], { size: 16.5, pad: 13, marks: [D.nat, D.nf, D.grey, D.nat, D.nf, D.nf] })
      .t(24, 396, 'A week: npm downloads, 17 to 23 December. drizzle-firebird is by this site’s publisher.', 16, { c: MUT, max: 580 }), 1],
  ]);

sheet('others', 'On top, and beside: adapters, forks, other drivers',
  'Two tables. The first lists the adapters firebird-wasm ships with the label its documentation gives each: Kysely and Drizzle stable, Prisma and Knex beta, TypeORM, Sequelize and MikroORM experimental. The second lists eight other Firebird packages a search of npm finds, with their latest version and weekly downloads: limber-firebird-client, @jeronimonunes/firebirdsql, @fast-firebird/core, es-node-firebird, tonmat-node-firebird, firebird, node-firebird-dev and node-firebird2.',
  'Two more groups complete the picture. The first is inside firebird-wasm. Its package exports adapters for seven of the libraries on the previous page, and its stability document grades them: the Kysely and Drizzle adapters are labelled stable, the Prisma driver adapter and the Knex one beta, and the layers for TypeORM, Sequelize and MikroORM experimental, described as compatible layers rather than full dialects. They talk to the WebAssembly engine, not to a server, so they do not answer the question of the previous page for a program with a Firebird server; this book did not try them. The second group is what a search for “firebird” on npm returns besides the packages already met; the search lists 221 results. The surprise is in second place by downloads: limber-firebird-client, a fork of node-firebird published from a GitLab server of a Brazilian software company, unchanged since December 2022, with 18,622 downloads in the week, nine times those of the native driver. Popularity on npm measures installs, often by machines, and one company’s build system can produce a number like that. Two new wire drivers appeared late in the year. @fast-firebird/core, by Márcio Reis, whose name is also among the past contributors of node-firebird-drivers, published 0.3.0 on 21 December and says it speaks protocols 13 to 20. @jeronimonunes/firebirdsql published 0.5.1 on 20 December. The others are forks of node-firebird at various ages, and the package simply named firebird, the C++ binding by Denys Khanzhiyev that predates everything in this book, last published in 2021. Nothing was found for Deno or Bun as such, and the two main drivers make no claim about them, though node-firebird’s notes mention fixes for both.',
  ['efStability', 'efReadme', 'npmSearch', 'npmLimber', 'npmJero', 'fast', 'npmFast', 'npmEs', 'npmTonmat', 'xdenser', 'npmFirebird', 'npmDev', 'npmNf2', 'rnFb', 'r233', 'r2271', 'i320', 'i492'], [
    [352, s => s.cap('The adapters firebird-wasm ships, with its own labels').grid(15, 56, 600, [0, 240], ['Adapter', 'Label in docs/api-stability.md'], [
      ['Kysely, Drizzle', 'stable'],
      ['Prisma, Knex', 'beta'],
      ['TypeORM, Sequelize, MikroORM', 'experimental: compatible layers']], { size: 17.5, pad: 13, marks: [D.ok, D.open, D.grey] })
      .t(24, 280, 'They run on the WebAssembly engine, not against a server.', 17, { c: MUT, max: 580 })
      .t(24, 306, 'Stated by the project; not tried here.', 17, { c: MUT, max: 580 })],
    [470, s => s.cap('Also on npm').grid(15, 56, 600, [0, 232, 388, 512], ['Package', 'Latest', 'What', 'A week'], [
      ['limber-firebird-client', '3.0.17, Dec 2022', 'fork', '18,622'],
      ['@jeronimonunes/firebirdsql', '0.5.1, 20 Dec', 'wire driver', '990'],
      ['@fast-firebird/core', '0.3.0, 21 Dec', 'wire driver', '236'],
      ['es-node-firebird', '1.2.9, Mar 2025', 'fork', '189'],
      ['tonmat-node-firebird', '2.18.2-a, 29 Sep', 'fork', '147'],
      ['firebird', '0.1.5, Mar 2021', 'C++ binding', '97'],
      ['node-firebird-dev', '1.3.2', 'old fork', '66'],
      ['node-firebird2', '1.3.14, 6 Oct', 'fork', '40']], { size: 16.5, pad: 9.5, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey] })
      .t(24, 444, 'A week: npm downloads, 17 to 23 December 2026.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- numbers ---------- */
sheet('numbers', 'The numbers on GitHub',
  'Two drawings. First, a table of the three repositories with eleven rows: stars, forks, watchers, commits in all, commits in 2026, contributors, releases, issues ever and open, pull requests ever and merged in 2026. Second, two bar charts of commits per year from 2019 to 2026, one for node-firebird and one for node-firebird-drivers.',
  'Counted from the GitHub API and from clones on 24 December 2026. node-firebird is the largest by every public measure: 282 stars, 145 forks, 33 watchers, 39 contributors in GitHub’s list, 46 if those without an account are counted. Its 1,037 commits span fourteen years, and 560 of them, 54 percent, are from 2026. It has 64 GitHub releases and 67 tags; the three tags without a release are the versions page 4 names. Its issue numbers reach 497: 284 issues and 213 pull requests, none open. node-firebird-drivers has 64 stars, 19 forks and 10 watchers; 455 commits, 89 of them from 2026; eleven names in its contributor list; 88 tags and no release. It has had 78 issues and 90 pull requests in eight years, with 12 and 10 open. The third column is the youngest: electric-firebird, the repository of firebird-wasm, has 15 stars, no fork, 404 commits all made since March, three entries in its contributor list, two of which are AI tools, 31 releases, 67 pull requests of which 64 were merged in the year, and no issue ever. The charts put the two driver projects side by side by year, on the same scale. For both, 2026 breaks the pattern of the years before; for node-firebird the bar is five times its previous best, 2020. Read the left chart with page 8 in mind: more than half of that bar was written with AI tools and all of it merged by one person. A note on method: commits are counted on the default branch by the date written on them, merge commits included; stars and forks are the totals of the day; GitHub’s search gave the issue and pull request counts.',
  ['nf', 'nd', 'ef', 'nfCommits', 'ndCommits', 'nfContrib', 'ndContrib', 'efContrib', 'nfRel', 'nfTags', 'ndTags', 'efRel', 'nfMerged'], [
    [470, s => s.cap('Counted on 24 December 2026').grid(15, 56, 600, [0, 210, 340, 470], ['', 'node-firebird', 'drivers', 'firebird-wasm'], [
      ['Stars', '282', '64', '15'],
      ['Forks', '145', '19', '0'],
      ['Watchers', '33', '10', '0'],
      ['Commits, in all', '1,037', '455', '404'],
      ['Commits in 2026', '560', '89', '404'],
      ['Contributors', '39', '11', '3'],
      ['Releases; tags', '64; 67', '0; 88', '31; 32'],
      ['Issues: ever, open', '284, 0', '78, 12', '0, 0'],
      ['Pull requests: ever, open', '213, 0', '90, 10', '67, 0'],
      ['Merged in 2026', '109', '8', '64']], { size: 17, pad: 8.5, marks: [D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey, D.grey], cc: { 1: '#2f5a2c', 2: '#274a6a', 3: '#4a3ab0' } })
      .t(24, 448, 'drivers: asfernandes/node-firebird-drivers; firebird-wasm: mariuz/electric-firebird.', 16, { c: MUT, max: 580 })],
    [352, s => {
      s.cap('Commits per year');
      s.t(24, 70, 'node-firebird', 18, { c: '#2f5a2c' }).t(324, 70, 'node-firebird-drivers', 18, { c: '#274a6a' });
      s.bars(24, 86, years([[2019, 13], [2020, 113], [2021, 20], [2022, 37], [2023, 28], [2024, 16], [2025, 13], [2026, 560]]), { lw: 56, bw: 170, step: 30, size: 17, bh: 15, c: D.nf, max: 560 });
      s.bars(324, 86, years([[2019, 98], [2020, 32], [2021, 46], [2022, 23], [2023, 15], [2024, 24], [2025, 15], [2026, 89]]), { lw: 56, bw: 170, step: 30, size: 17, bh: 15, c: D.nat, max: 560 });
    }, 1],
  ]);

sheet('npm', 'The numbers on npm',
  'Two drawings. First, a table of eight packages with latest version, downloads in the week of 17 to 23 December and in the month to 23 December: node-firebird 92,606 and 476,762; limber-firebird-client 18,622 and 79,861; node-firebird-driver 2,116 and 10,596; node-firebird-driver-native 2,106 and 10,614; node-firebird-native-api 2,019 and 10,339; knex-firebird-dialect 1,233 and 4,828; firebird-wasm 788 and 2,843; node-firebird-driver-wire 49 and 187. Second, a bar chart of versions published in 2026: node-firebird 53, firebird-wasm 27, node-firebird-driver-native 6, node-firebird-driver-wire 4.',
  'npm counts downloads, and a download is not a user: build servers, mirrors and security scanners fetch packages too, and a new version is fetched by tools the moment it appears. With that said, the figures are the only public measure of use there is, and they are lopsided. node-firebird was downloaded 92,606 times in the week of 17 to 23 December and 476,762 times in the month to the 23rd; npm’s figure for the year from 1 January to 23 December is 2,087,115. The three packages of the native stack move together at about 2,100 a week, as they must, since installing one installs the others. The wire driver, four months after its last beta, is at 49 a week, about 2 percent of its native sibling: on this evidence the pure-protocol backend of node-firebird-drivers has been published, but not yet taken up. firebird-wasm had 788 in the week; its two engine packages, first published on 13 December, 737 and 680. The registry’s search lists 96 packages that depend on node-firebird; this book did not open that list. The second chart counts something the reader can verify line by line on each package’s npm page: versions published in 2026, by npm’s UTC dates. It is a measure of activity, not of quality, and page 7 is the reminder that a version can be published to repair the one before. The same registry data shows who published: one npm account each for node-firebird-drivers and firebird-wasm, and for node-firebird one account and, for the last four versions, a GitHub Actions workflow with a provenance record. firebird-wasm is published the same way.',
  ['npmNf', 'dlNf', 'npmNat', 'dlNat', 'npmNd', 'npmApi', 'npmWire', 'dlWire', 'npmWasm', 'dlWasm', 'npmWasmSt', 'npmWasmMt', 'npmKnexFb', 'npmLimber', 'nfRelWf'], [
    [470, s => s.cap('Downloads, as the npm API gave them on 24 December 2026').grid(15, 56, 600, [0, 240, 370, 478], ['Package', 'Latest', 'A week', 'A month'], [
      ['node-firebird', '2.28.0', '92,606', '476,762'],
      ['limber-firebird-client', '3.0.17', '18,622', '79,861'],
      ['node-firebird-driver', '3.7.1', '2,116', '10,596'],
      ['node-firebird-driver-native', '3.7.1', '2,106', '10,614'],
      ['node-firebird-native-api', '3.3.0', '2,019', '10,339'],
      ['knex-firebird-dialect', '2.2.0', '1,233', '4,828'],
      ['firebird-wasm', '1.0.3', '788', '2,843'],
      ['node-firebird-driver-wire', '0.0.1-beta.4', '49', '187']], { size: 17, pad: 10, marks: [D.nf, D.grey, D.nat, D.nat, D.nat, D.lay, D.wasm, D.wire] })
      .t(24, 444, 'A week: 17 to 23 December. A month: 24 November to 23 December.', 16.5, { c: MUT, max: 580 })],
    [352, s => s.cap('Versions published on npm in 2026').bars(24, 76, [['node-firebird', 53, '53'], ['firebird-wasm', 27, '27'], ['node-firebird-driver-native', 6, '6'], ['node-firebird-driver-wire', 4, '4, all betas']], { lw: 236, bw: 250, step: 50, size: 18, bh: 22, max: 53, c: D.nf })
      .t(24, 300, 'By npm’s dates, in UTC; 3.3.0 of the native driver was tagged on 31 December 2025.', 16.5, { c: MUT, max: 580 })
      .t(24, 326, 'node-firebird in 2026, to 23 December: 2,087,115 downloads.', 16.5, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- Firebird 6 ---------- */
sheet('fb6', 'Firebird 6: who is ready',
  'Two drawings. First, a table of what the Firebird project says about Firebird 6: no release of any kind yet, master at build 6.0.0.2619, the roadmap’s alpha in the fourth quarter of 2026, beta in the second quarter of 2027 and final in the fourth quarter of 2027, protocol 20, and the current stable versions 5.0.4, 4.0.7 and 3.0.14 of 17 April 2026. The official Firebird logo stands beside it. Second, a table of what six Node.js projects say about Firebird 6.',
  'Readiness for Firebird 6 is readiness for something not yet released, and the page has to begin there. On 24 December 2026 the Firebird repository has no tag for any 6.0 version, alpha included. Its master branch calls itself 6.0.0.2619, “Firebird 6.0 Initial”, and was last changed that day. The project’s roadmap, marked as updated in October 2026, gives an alpha in the fourth quarter of 2026 as in progress, a beta in the second quarter of 2027 and a final release in the fourth quarter of 2027. The stable servers are 5.0.4, 4.0.7 and 3.0.14, all of 17 April 2026. What Firebird 6 adds on the wire is protocol 20, described in protocol.h as passing flags when a statement is prepared; protocol 19, with inline BLOBs, is already in 5.0.4. That header was still being changed in December, so nothing a driver does for protocol 20 can be called final. With that understood, the sources say this. node-firebird tests every change against the Docker image of the Firebird 6 snapshot, offers protocol 20 by default since July, and has options and methods for schemas, tablespaces, the JSON type, the ROW type, named parameters sent to the server, and Unix domain sockets. node-firebird-drivers adjusted its tests for Firebird 6 in January and added a schema search path in August; its wire driver offers protocol 20 on master only, and no Firebird 6 server is in its test matrix, though through a Firebird 6 client library the native driver would speak whatever that library speaks. firebird-wasm is itself a build of that same development branch, from August. Two of the young packages state that they test against the snapshot; the Knex dialect does not mention any Firebird version.',
  ['fb', 'fbRel', 'fbRoadmap', 'fbProto', 'fbProto5', 'fbSnap', 'fbNews', 'nfCi', 'nfFaq', 'nfReadme', 'nfRoadmap', 'r2100', 'r2240', 'p382', 'p470', 'dc80a9', 'dp173', 'd172', 'dc0ddf', 'ndCi', 'efModules', 'efFbCommit', 'drizzleFb', 'fast', 'knexFb', 'book3'], [
    [392, s => s.cap('What the Firebird project says').grid(15, 56, 440, [0, 130], ['', 'On 24 December 2026'], [
      ['Released', 'nothing yet: no 6.0 tag'],
      ['master', 'build 6.0.0.2619, “Initial”'],
      ['Roadmap', 'alpha: fourth quarter of 2026, in progress'],
      ['', 'beta: second quarter of 2027'],
      ['', 'final: fourth quarter of 2027'],
      ['Protocol', '20: flags passed to prepare'],
      ['Stable', '5.0.4, 4.0.7, 3.0.14, of 17 April']], { size: 17, pad: 9.5, marks: [D.open, D.fb, D.fb, D.fb, D.fb, D.fb, D.ok] })
      .logo('fb', 474, 110, 132)
      .t(24, 368, 'The roadmap page says it was last updated in October 2026.', 16.5, { c: MUT, max: 580 })],
    [430, s => s.cap('What the Node.js projects say').grid(15, 56, 600, [0, 214], ['Project', 'About Firebird 6'], [
      ['node-firebird', 'tested on the 6 snapshot; protocol 20 by default; schemas, tablespaces, JSON, ROW, named parameters, Unix sockets'],
      ['node-firebird-driver-native', 'searchPath option since 3.7.0; no Firebird 6 server in its tests'],
      ['node-firebird-driver-wire', 'protocol 20 on master only, not on npm'],
      ['firebird-wasm', 'is a build of the Firebird 6 development branch'],
      ['drizzle-firebird, @fast-firebird/core', 'each says it is tested against the snapshot'],
      ['knex-firebird-dialect', 'names no Firebird version']], { size: 16.5, pad: 9.5, marks: [D.nf, D.nat, D.wire, D.wasm, D.grey, D.grey] }), 1],
  ]);

/* ---------- unknown ---------- */
sheet('unknown', 'What this book could not confirm',
  'Two lists with amber rings. The first, about the drivers: only the benchmark was run; the published figures were not reproduced; no declared minimum Node.js version; whether 2.0.0 broke the API; Firebird 2.5; failure rates in release notes; which Firebird versions the wire driver supports; compression in the wire driver; why the newest CI run shows a failure. The second, about the surroundings: firebird-wasm’s abilities; Deno and Bun; the ORMs; what the download counts are made of; how AI-written code was reviewed. The Firebird logo and the WebAssembly logo stand beside the second list.',
  'This page is the list of what the book looked for and did not find, or found and could not check. First and largest: almost nothing was run. The one exception is the benchmark of pages 19 and 20, which installed the three drivers and timed five workloads against Firebird 5 on one Windows machine; it says nothing about another machine, a network, Firebird 6 or many connections at once. Every other statement about behaviour comes from source code, READMEs, release notes and issue texts, and the three programs on page 16 were not executed. The benchmark figures on page 18 are one project’s own; the book’s run used another server version and another operating system, so it neither confirms nor contradicts them. About node-firebird: no minimum Node.js version is declared anywhere but in a sentence about its tests; whether 2.0.0 broke programs written for 1.1 is not stated in its notes and was not tested; support for Firebird 2.5 is claimed in a table and not tested by the project; the failure rates quoted on page 7 are the project’s; and the project’s table puts protocol 13 with Firebird 2.5, which this book repeats without having checked it against Firebird’s history. About node-firebird-drivers: the wire driver states no list of supported Firebird versions and no map from protocol numbers to them; whether compression works on master was read, not tried; why the newest CI run is marked failed was not looked into; and nothing says how the wire driver was written or what its author intends for it, because the issue and pull request are empty and the author has made no statement the book could find. About firebird-wasm: every ability on page 22 is its documentation’s word; whether gbak or isql are in the build was not established; “edge runtimes” are named in its README without saying which. Around them: the ORM packages were read, not installed; npm’s numbers cannot be broken into people and machines; and for the AI-assisted commits in two of the three projects, the repositories show who merged them but not how they were reviewed. That Adriano dos Santos Fernandes is a Firebird core developer is common knowledge, supported here only by his commit count in Firebird’s repository. Corrections are welcome in the repository of this site.',
  ['nf', 'nd', 'ef', 'nfPkg', 'nfDone', 'nfBench', 'ndWireReadme', 'dp168', 'd166', 'ndCi', 'efReadme', 'efStubs', 'fbAdriano', 'npmNf', 'site', 'book1', 'book9', 'book10'], [
    [452, s => s.cap('About the drivers').dots(24, 86, ['Only the benchmark was run; page 16’s code was not executed', 'Page 18’s figures were not reproduced; page 19 used Firebird 5', 'node-firebird: no declared minimum Node.js version', 'Whether node-firebird 2.0.0 broke programs written for 1.1', 'Firebird 2.5 with node-firebird: claimed, not in its tests', 'The login failure rates: the project’s own figures', 'Which Firebird versions the wire driver supports', 'Whether the wire driver’s compression works, on master', 'Why the newest CI run of node-firebird-drivers shows a failure'], 40, 18, 560, D.open)],
    [370, s => s.cap('About the surroundings').dots(24, 86, ['Every ability of firebird-wasm: its documents’ word', 'Whether gbak or isql are inside the WebAssembly build', 'Deno, Bun and edge runtimes, for any of the three', 'Whether the ORM packages work as their READMEs say', 'How many downloads are people and how many machines', 'How the AI-assisted commits were reviewed'], 40, 18, 440, D.open)
      .logo('fb', 508, 112, 90).logo('wasm', 504, 236, 50)
      .t(24, 348, 'Read on 24 December 2026. An independent page, written with AI help.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
