// Firebird 3 to 6: a third book, drawn with the same kit. Build with: node build.js engine
const K = require('./kit.js');
const { mark, SRC: LOGOSRC } = require('./logo.js');
const { T, cap, at, p, line, el, R, wash, bird, db, doc, table, gear, lock, check, arrow, P, tone, shadow, tower } = K;
const X = 35, W = 630, A = { a: 'middle' }, MUT = '#6b5a50', CODE = '#5a2a1a';
const meta = {
  dir: 'firebird-3-to-6', title: 'Firebird 3 to 6: What Changed, What Is Merged, What Is Next', short: 'Firebird 3 to 6',
  h1: 'Firebird 3 to 6: what changed, what is merged, what is next',
  desc: 'An illustrated tour of the Firebird database engine: the major changes in Firebird 3, 4 and 5, what is already merged for Firebird 6, what the roadmap still plans, and the discussions on the firebird-devel list during 2026.',
  social: [0, 5, 13], last: 0,
};
const FB = 'https://github.com/FirebirdSQL/firebird/', GG = 'https://groups.google.com/g/firebird-devel/c/', RN = 'https://firebirdsql.org/file/documentation/release_notes/html/en/';
const SRC = {
  rn3: ['Firebird 3.0 release notes', RN + '3_0/rlsnotes30.html'],
  rn4: ['Firebird 4.0 release notes', RN + '4_0/rlsnotes40.html'],
  rn5: ['Firebird 5.0 release notes', RN + '5_0/rlsnotes50.html'],
  road: ['Firebird roadmap (firebirdsql.org)', 'https://firebirdsql.org/en/roadmap/'],
  rel: ['Firebird releases (GitHub)', FB + 'releases'],
  repo: ['FirebirdSQL/firebird, the master branch (GitHub)', FB + 'tree/master/doc'],
  sqlx: ['doc/sql.extensions in master (GitHub)', FB + 'tree/master/doc/sql.extensions'],
  schemas: ['README.schemas.md in master (GitHub)', FB + 'blob/master/doc/sql.extensions/README.schemas.md'],
  i1113: ['Issue #1113: support for SQL schemas', FB + 'issues/1113'],
  ts: ['README.tablespaces in master (GitHub)', FB + 'blob/master/doc/README.tablespaces'],
  p8314: ['Pull request #8314: support for tablespaces', FB + 'pull/8314'],
  p8819: ['Pull request #8819: shared metadata cache', FB + 'pull/8819'],
  idx: ['README.index_concurrently.md in master (GitHub)', FB + 'blob/master/doc/sql.extensions/README.index_concurrently.md'],
  fast: ['README.gbak_fast_path.md in master (GitHub)', FB + 'blob/master/doc/README.gbak_fast_path.md'],
  p9155: ['Pull request #9155: gbak FAST_PATH mode', FB + 'pull/9155'],
  p7332: ['Pull request #7332: remove or increase the record size limit', FB + 'pull/7332'],
  ltt: ['README.created_local_temporary_tables.md in master (GitHub)', FB + 'blob/master/doc/sql.extensions/README.created_local_temporary_tables.md'],
  p8916: ['Pull request #8916: package constants', FB + 'pull/8916'],
  i1158: ['Issue #1158: external data management', FB + 'issues/1158'],
  i5431: ['Issue #5431: JSON', FB + 'issues/5431'],
  p9442: ['Pull request #9442: TLS for the wire protocol', FB + 'pull/9442'],
  i9227: ['Issue #9227: shared snapshot sees later commits', FB + 'issues/9227'],
  list: ['firebird-devel (Google Groups)', 'https://groups.google.com/g/firebird-devel'],
  tTls: ['Thread: TLS (FIPS 140-3) for the wire protocol', GG + 'rrDovbWTcQ8'],
  tTls2: ['TLS thread, side branch of 6 December', GG + 'UGi_ZavMSyk'],
  tTls3: ['TLS thread, side branch of 7 December', GG + '4pVgDsvJRts'],
  t55: ['Thread: Firebird 5.5 with selected completed v6 features?', GG + 'TApZ3QoQusc'],
  tGbak: ['Thread: New approach for gbak', GG + 'TCjsmix0eTg'],
  t3015: ['Thread: Planned timeframe for Firebird 3.0.15', GG + '5llSr1zXnLI'],
  tSnap: ['Thread: Shared snapshot, issue #9227', GG + 'fttHpxPVVJ0'],
  tInfo: ['Thread: Standard INFORMATION_SCHEMA', GG + '5eI1KwGr8mA'],
  tShow: ['Thread: ISQL SHOW command and schemas', GG + 'HSLFXCgdlHY'],
  tOds: ['Thread: Determining of ODS from header page', GG + 'NP_HWz3Awrw'],
  tMon: ['Thread: monitoring tables for local temporary tables', GG + 'YQsXdM2uzeI'],
  tAdv: ['Thread: Fields in security advisories', GG + 'Nhg1wFvJLqk'],
  tOss: ['Thread: OSS Scanner, an opt-in vulnerability scanner', GG + 'i0RNK6XXArs'],
  tLtt: ['Thread: Created Local Temporary Tables', GG + 'rXR42z0blV4'],
  tCtas: ['Thread: CTAS, recursive query as source', GG + 'QgkYzbMVgow'],
  tCtasNull: ['Thread: CTAS, columns NULL-inheritance', GG + 'XE4MuMCKTC0'],
  tCtasPrec: ['Thread: CTAS, scale and precision of decimal columns', GG + 'tp2UhWmljHU'],
  tCtasType: ['Thread: CTAS, RDB$FIELD_PRECISION for numerical datatypes', GG + 'DQ8fCFerQXk'],
  tCtasRepl: ['Thread: CTAS, replication stops when WITH DATA is used', GG + 'pk63tZbeSeg'],
  tOutdated: ['Thread: Package constants, “Statement format outdated”', GG + 'xIxhL_QAjEg'],
  tPlace: ['Thread: Package with constants, placement of items in the body', GG + 'kCFeM5-tmSQ'],
  tPriv: ['Thread: Private packaged temporary table and EXECUTE STATEMENT', GG + 'reLukwY2ylY'],
  tGroups: ['Thread: GROUPS became a reserved word', GG + 'DOl4wrEprug'],
  tEmpty: ['Thread: new error message with a Firebird 6 snapshot', GG + 'b-JeAyWfxYs'],
  tFlag: ['Thread: Setting RDB$PRIVATE_FLAG to 0 for normal tables', GG + 'vGAR9totpDY'],
  tFunc: ['Thread: Purpose of RDB$FUNCTION_NAME', GG + 'fjEfsRdknwo'],
  tQaCrash: ['Thread: Packaged temp tables, crash on ALTER PACKAGE', GG + 'azqX6VgM59k'],
  tQaRestart: ['Thread: Firebird 6 bug? ALTER TABLE … RESTART WITH', GG + 'iCJ8NHTD_E8'],
  tQaPriv: ['Thread: private packaged procedure callable from outside', GG + '8Cu7J8pD_M4'],
  tQaDep: ['Thread: Shared metacache, refreshing TYPE OF COLUMN parameters', GG + 'JdxhFXrbPGM'],
  tQaGtt: ['Thread: GTT behavior changed in master', GG + 'DfxVxtU3Iuk'],
  tTom: ['Thread: Libtommath error code -3', GG + 'pXdNlZeLMHA'],
  tRpath: ['Thread: rpath flags in Mac Firebird.framework', GG + 'h33ifVfpreY'],
  i9004: ['Issue #9004: Firebird 5.0.4 missing LC_RPATH on macOS', FB + 'issues/9004'],
  tGstat: ['Thread: FBSVCMGR, DB header when the database is in full shutdown', GG + 'PP7rxLrdsLE'],
  tAuo: ['Thread: Scope of AllowUpdateOverwrite', GG + 'q2HMSunTqpI'],
  tPk: ['Thread: Indexless primary key', GG + 'm0pMlbFZXnE'],
  tPad: ['Thread: Garbage stored when writing timestamp with time zone', GG + 'NKWyo-mLNoI'],
  i8890: ['Issue #8890: WITH TIME ZONE types store garbage for padding', FB + 'issues/8890'],
  tPip: ['Thread: Value of pip_used in Firebird 5', GG + 'VSSqE9D1bNw'],
  tDltt: ['Thread: Declared Local Temporary Tables', GG + 'IOffGQQfP9Q'],
  tBlr: ['Thread: BLR versions', GG + '5WIx9g8nW8g'],
  tVar: ['Thread: Introducing a default VARCHAR length', GG + '4ewVpoWqA4I'],
  p8909: ['Pull request #8909: VARCHAR and VARBINARY without explicit length', FB + 'pull/8909'],
  tUnl: ['Thread: UNLIST default data-type', GG + '4SBYJNwFEmE'],
  tId: ['Thread: Allowed characters in regular identifiers', GG + 'jY9LCY2w3T0'],
  i8998: ['Issue #8998: remove support for braces in regular identifiers', FB + 'issues/8998'],
  tCmake: ['Thread: CMake files, built and run on Windows, Linux and macOS', GG + 'IjVpqdGQtF4'],
  p9111: ['Pull request #9111: build with CMake and Clang', FB + 'pull/9111'],
  tRhel: ['Thread: RHEL 10 prevents starting services from non-standard folders', GG + '-7DmsSesg3E'],
  p9084: ['Pull request #9084: adjust SELinux context for fbguard', FB + 'pull/9084'],
  tWix: ['Thread: Port Windows installer to WIX?', GG + 'bqO7fIgrpyY'],
  tRel6: ['Thread: Publish Firebird 6 in GitHub Releases?', GG + '0teNSTJVn-g'],
  tAgg: ['Thread: Custom Aggregate Functions (PSQL)', GG + 'ahe2tQVbBhI'],
  agg: ['README.custom_aggregate_functions.md in master (GitHub)', FB + 'blob/master/doc/sql.extensions/README.custom_aggregate_functions.md'],
  tFold: ['Thread: Constant folding', GG + 'ph-We_fNhrI'],
  tEq: ['Thread: Constants and equivalence', GG + '7YJRojt4ALw'],
  tFetch: ['Thread: Add trace_fetch events', GG + 'U8ODf4xIEe0'],
  tTabs: ['Thread: tables affected by a transaction in a trace plugin', GG + 'Azr-YhZ4jEQ'],
  tRemote: ['Thread: RemoteAccess parameter', GG + 'ZHwqYUDlwd0'],
  i9056: ['Issue #9056: RemoteAccess option and EXECUTE STATEMENT ON EXTERNAL', FB + 'issues/9056'],
  tReset: ['Thread: Problem with ALTER SESSION RESET on Firebird 6', GG + 'sVgnL_-yZNA'],
  tStl: ['Thread: STL usage and exception', GG + 'UvVgQL6DLts'],
  tLinux: ['Thread: Firebird affected by this Linux 7.0 change?', GG + 'SUWgaxXUdH8'],
  tFields: ['Thread: Getting list of fields for a table in v6', GG + 'gaiEoBz_1ds'],
  tTz: ['Thread: Comparison of TIME WITH TIME ZONE values', GG + 'Iqr3xMclthY'],
  tGc: ['Thread: Schema search paths in garbage collection attachment', GG + 'ITvSPc8TTmw'],
  tNul: ['Thread: embedded NUL characters between tokens', GG + 'CwtnQBW3HPQ'],
  book1: ['42 Years of Firebird, the illustrated history', 'https://mariuz.github.io/42-years-of-firebird/'],
  book2: ['Firebird Drivers 2026', 'https://mariuz.github.io/firebird-drivers-2026/'],
  ...LOGOSRC,
};
const pages = [];
const page = (slug, title, alt, text, src, art) => pages.push({ slug, title, alt, text, src: src.map(k => SRC[k]), art: art() });

// state colours: released, merged, in review, in progress, planned
const C = { ship: '#4f8a5f', merged: '#3f8a8a', review: '#c9962c', prog: '#4a7a9a', plan: '#9a9288', red: '#b5413a', fb: '#c9502c' };
const lintW = (t, size, max) => { const w = K.width(t, size); if (w > max) K.warnings.push(`too wide "${t}" ${Math.round(w)} > ${Math.round(max)}`); };
const wrap = K.wrap, wrapOld = (t, size, max) => { const out = []; let l = ''; for (const w of t.split(' ')) { const n = l ? l + ' ' + w : w; if (l && K.width(n, size) > max) { out.push(l); l = w; } else l = n; } out.push(l); return out; };
const dash = (d, c = '#4a3a34', w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="7 6" stroke-linecap="round"/>`;

// A scene collects drawings (inked) and words (crisp) for one panel, and checks that words fit.
function scene(h) {
  const a = [], w = [];
  const s = {
    a: x => (a.push(x), s), w: x => (w.push(x), s),
    t(x, y, t, size = 20, o = {}) { if (o.max) lintW(t, size, o.max); if (y > h - 6) K.warnings.push(`too low "${t}" ${y} in ${h}`); w.push(T(x, y, t, size, o)); return s; },
    // wrapped text; returns the scene, last baseline in s.y
    para(x, y, t, max, size = 19, o = {}) { const L = wrap(t, size, max), lh = size * 1.2; L.forEach((l, i) => s.t(x, y + i * lh, l, size, o)); s.y = y + (L.length - 1) * lh; return s; },
    // cream plaque with a coloured spine: title, and a sub line or wrapped sub text
    box(x, y, bw, bh, c, title, sub, o = {}) {
      a.push(shadow(x + bw / 2, y + bh + 2, bw * .47, 4) + R(x, y, bw, bh, o.fill || '#fbf4e3', 4) + R(x, y, 9, bh, c, 2));
      const size = o.size || 22, ss = o.ss || 16, tx = o.mid ? x + bw / 2 + 4 : x + 20, to = o.mid ? A : {};
      if (!sub) return s.t(tx, y + bh / 2 + size * .33, title, size, { ...to, max: bw - 28 });
      const L = wrap(sub, ss, bw - 30), lh = ss * 1.22, top = y + (bh - (size + L.length * lh)) / 2 + size * .82;
      s.t(tx, top, title, size, { ...to, max: bw - 28 });
      L.forEach((l, i) => s.t(tx, top + (i + 1) * lh + 1, l, ss, { ...to, c: MUT }));
      if (top + L.length * lh + 6 > y + bh) K.warnings.push(`box too small for "${title}"`);
      return s;
    },
    // small filled label
    tag(x, y, bw, t, c, o = {}) { const bh = o.h || 34, size = o.size || 18; a.push(R(x, y, bw, bh, c, 5)); return s.t(x + bw / 2, y + bh / 2 + size * .33, t, size, { ...A, c: o.tc || '#fff', max: bw - 10 }); },
    // status pill, right edge at xr
    pill(xr, y, t, c) { const pw = K.width(t, 16) + 24; a.push(R(xr - pw, y, pw, 28, c, 6)); return s.t(xr - pw / 2, y + 19.5, t, 16, { ...A, c: '#fff' }); },
    arr(x1, y1, x2, y2, c = '#4a3a34', wd = 4) { a.push(arrow(x1, y1, x2, y2, c, wd)); return s; },
    list(x, y, items, step = 38, size = 20, max = 540) { items.forEach((t, i) => { a.push(at(x, y - 10 + i * step, .7, check(C.ship))); s.t(x + 30, y + i * step, t, size, { max }); }); return s; },
    cap(t, max = 590) { w.push(cap(12, 12, t, max)); return s; },
    meta(t) { return s.t(14, 74, t, 17, { c: MUT, max: 600 }); },
    // the official logo, in the place the drawn phoenix used to take
    bird(x, y, sc = .5, wing, flip) { w.push(mark(x, y, sc, flip)); return s; },
    out: () => [a.join(''), w.join('')],
  };
  return s;
}
const tints = [['#e3e6ea', '#c9d3dc'], ['#efe4cf', '#e6cf9f'], ['#e6ebe0', '#c8d8c0'], ['#f3e0cc', '#eac49c'], ['#e9e2f0', '#d5c9e6']];
// a page of stacked panels: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheet = (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});
const clock = (x, y, r, hr) => { const an = (hr % 12) / 12 * 6.2832 - 1.5708; return shadow(x, y + r + 4, r * .8, 4) + el(x, y, r, r, '#fffdf4') + Array.from({ length: 12 }, (_, i) => { const q = i / 12 * 6.2832; return line(`M${(x + Math.cos(q) * r * .82).toFixed(1)} ${(y + Math.sin(q) * r * .82).toFixed(1)}L${(x + Math.cos(q) * r * .93).toFixed(1)} ${(y + Math.sin(q) * r * .93).toFixed(1)}`, 2); }).join('') + line(`M${x} ${y}L${(x + Math.cos(an) * r * .5).toFixed(1)} ${(y + Math.sin(an) * r * .5).toFixed(1)}`, 6) + line(`M${x} ${y}V${y - r * .74}`, 3.4) + el(x, y, 3, 3, '#3d2b27'); };
const month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* ---------- cover ---------- */
page('cover', 'Firebird 3 to 6',
  'Cover: four database cylinders in a rising row, numbered 3, 4, 5 and 6, with the years 2016, 2021 and 2024 under the first three and the word alpha under the fourth. The official Firebird logo stands on the tallest one.',
  'The major changes in Firebird 3, 4 and 5, what is already merged for Firebird 6, what is still planned, and what the developers discussed on their mailing list during 2026. About twenty minutes to read.', [],
  () => {
    const V = [['3', '2016', '#4a7a9a', 190], ['4', '2021', '#5f8a6a', 270], ['5', '2024', '#c9962c', 350], ['6', 'alpha', C.fb, 430]];
    const x = i => 72 + i * 148;
    return `<rect x="0" y="0" width="700" height="980" fill="#f7ecd2"/><g filter="url(#ink)">` + wash(350, 600, 420, 300, '#ffc46b', .6) + el(350, 640, 250, 250, '#ffe09a', '') +
      V.map(([n, , c, h], i) => at(x(i), 890 - h, 1, db(112, h, c, n, 64, '#fff'))).join('') + '</g>' + mark(x(3) - 22, 890 - 430 - 150, .82) +
      `<g class="brush" text-anchor="middle"><text x="350" y="132" font-size="${(580 / K.width('Firebird 3 to 6', 1, K.brush)).toFixed(1)}" fill="#7d1f1a">Firebird 3 to 6</text></g>` +
      T(350, 186, 'what changed, what is merged, what is next', 30, { ...A, c: '#4a3a34' }) + T(350, 222, 'with the talk of the developers’ list · December 2026', 22, { ...A, c: MUT }) +
      V.map(([, yr], i) => T(x(i) + 56, 934, yr, 25, { ...A, c: '#4a3a34' })).join('');
  });

page('about', 'How to read this book',
  'A legend of five coloured marks: green for released, teal for merged into the master branch, amber for in review, blue for in progress and grey for planned. The official Firebird logo stands beside them.',
  'Firebird 3, 4 and 5 are released, so their pages describe what you can use today. Firebird 6 is not released: its pages say “merged” for work that is in the master branch of the source code, and “in review”, “in progress” or “planned” for the rest, using the words of the project’s roadmap. Every merged claim was checked against the repository on 18 December 2026. The last pages retell threads from the firebird-devel mailing list; they are summaries, so follow the links for the exact words. The Firebird logo is the Firebird Project’s own file from firebirdsql.org, shown unchanged. Firebird is a registered trademark of the Firebird Foundation, which owns the Firebird logo.',
  ['road', 'repo', 'list', 'book1', 'book2', 'fbsql', 'fblogos', 'fbbrand', 'logosrc'], () => {
    const L = [['Released', 'in a version you can download', C.ship], ['Merged', 'in the master branch, waiting for Firebird 6', C.merged], ['In review', 'a pull request exists and is being read', C.review], ['In progress', 'being written, or waiting for its pull request', C.prog], ['Planned', 'on the roadmap, no code yet', C.plan]];
    return `<rect x="0" y="0" width="700" height="980" fill="#fffdf7"/><g filter="url(#plain)">` + wash(350, 470, 260, 230, '#ffe09a', .5) +
      L.map(([, , c], i) => shadow(112, 330 + i * 92, 24, 4) + el(112, 300 + i * 92, 25, 25, c) + el(112, 300 + i * 92, 19, 19, tone(c, .22)) + (i < 2 ? at(101, 302 + i * 92, .8, check('#fff')) : '')).join('') + '</g>' + mark(500, 720, .7) +
      T(350, 200, 'How to read this book', 40, A) + L.map(([t, d], i) => T(158, 297 + i * 92, t, 28) + T(158, 322 + i * 92, d, 19, { c: MUT })).join('') +
      T(70, 800, 'Checked on 18 December 2026.', 22) + T(70, 830, 'Roadmap page last updated October 2026.', 19, { c: MUT });
  });

/* ---------- Firebird 3 ---------- */
sheet('fb3', 'Firebird 3: one engine',
  'Three drawings. First, three old server programs merge into one program called firebird with a ServerMode setting. Second, a program talks to fbclient, which hands the work to one of three providers: Remote, Engine12 or Loopback. Third, a list of other engine changes.',
  'Firebird 3.0, released on 19 April 2016, rebuilt the server. Before it there were separate server programs for Superserver, Classic and SuperClassic; now one program runs in any of the three modes, chosen by ServerMode in firebird.conf. Superserver finally used every processor core while sharing one page cache. Access to a database became a chain of providers: Remote for the network, Engine12 for opening the file directly, Loopback for a local server. Login methods, encryption and tracing became plugins, and a new object-oriented API replaced the old function calls for new code.',
  ['rn3', 'book1'], [
    [290, s => {
      s.cap('Firebird 3.0 · released 19 April 2016').t(26, 82, 'Firebird 2.5: three server programs', 18, { c: MUT });
      [['Superserver', 'fbserver'], ['SuperClassic', 'fb_smp_server'], ['Classic', 'fb_inet_server']].forEach(([t, u], i) => s.box(26, 94 + i * 60, 200, 50, C.plan, t, u, { size: 20 }));
      s.arr(240, 180, 296, 180).box(310, 94, 296, 78, C.fb, 'One program: firebird', 'the same engine in every mode').t(310, 204, 'ServerMode in firebird.conf', 18, { c: MUT });
      s.tag(310, 216, 84, 'Super', '#4a7a9a').tag(402, 216, 120, 'SuperClassic', '#5f8a6a').tag(530, 216, 76, 'Classic', '#8a5a40');
    }],
    [300, s => {
      s.cap('Providers: each way to reach a database is a plugin');
      s.box(10, 120, 144, 58, '#6a5a9a', 'Your program', '', { size: 19 }).arr(156, 149, 178, 149).box(182, 120, 126, 58, C.fb, 'fbclient', 'the dispatcher', { size: 20 });
      [['Remote', 'over the network'], ['Engine12', 'opens the file itself'], ['Loopback', 'via a local server']].forEach(([t, u], i) => s.box(344, 62 + i * 68, 168, 56, '#4a7a9a', t, u, { size: 20 }).arr(310, 149, 340, 90 + i * 68, '#4a3a34', 3).arr(514, 90 + i * 68, 546, 90 + i * 68, '#4a3a34', 3));
      s.a(at(552, 60, .4, tower()) + at(552, 130, 1, db(54, 56, C.fb)) + at(552, 198, .4, tower()));
      s.t(315, 284, 'firebird.conf: Providers = Remote, Engine12, Loopback', 18, { ...A, c: CODE, max: 600 });
    }],
    [220, s => s.cap('Also new in the engine').list(24, 76, ['Superserver uses every processor core', 'An object-oriented API for new programs', 'Plugins for login, encryption and trace', 'Database encryption, through a plugin'], 38, 20, 430).bird(488, 82, .54, 'up')],
  ]);

sheet('fb3-wire', 'Firebird 3: login and the wire',
  'Three drawings. First, a sequence of four messages between client and server for an SRP login, ending with both holding the same session key. Second, data flowing from client through compression and encryption to the server, with a padlock. Third, a list about users and security databases.',
  'Firebird 3 changed what travels between client and server. Login uses SRP, the Secure Remote Password protocol: the two sides exchange public values and proofs, and the password itself is never sent. Both ends derive the same session key, and that key encrypts everything after the login; Firebird 3 shipped the Arc4 cipher, and Firebird 4 added ChaCha. The wire can also be compressed with zlib. Users moved into a security database, security3.fdb by default, and a database can name its own. The old Legacy_Auth method remains for old clients but is switched off by default.',
  ['rn3', 'book2'], [
    [330, s => {
      s.cap('SRP login: the password never crosses the wire');
      s.a(line('M120 98V282M510 98V282', 3, '#8a7a60')).tag(60, 62, 120, 'Client', '#6a5a9a').tag(450, 62, 120, 'Server', C.fb);
      [['user name, client key A', 1], ['salt, server key B', 0], ['proof that the client knows the password', 1], ['proof from the server: you are in', 0]].forEach(([t, r], i) => { const y = 132 + i * 42; s.arr(r ? 128 : 502, y, r ? 502 : 128, y, r ? '#6a5a9a' : C.fb, 3.4).t(315, y - 8, t, 18, { ...A, max: 350 }); });
      s.t(315, 312, 'Both sides now hold the same session key. It was never sent.', 19, { ...A, max: 600 });
    }],
    [270, s => {
      s.cap('Protocol 13: compression and encryption on the wire');
      s.box(18, 98, 104, 56, '#6a5a9a', 'Client', '', { size: 20 }).arr(124, 126, 150, 126).box(154, 98, 150, 56, '#5f8a6a', 'compress', 'zlib, optional', { size: 20 }).arr(306, 126, 332, 126).box(336, 98, 150, 56, C.review, 'encrypt', 'Arc4 in 3.0', { size: 20 }).arr(488, 126, 514, 126).box(518, 98, 94, 56, C.fb, 'Server', '', { size: 20 });
      s.a(at(398, 60, .5, lock()));
      s.t(24, 198, 'WireCrypt = Required, Enabled or Disabled', 19, { c: CODE, max: 590 }).t(24, 224, 'WireCompression = true, asked for by the client', 19, { c: CODE, max: 590 }).t(24, 250, 'The encryption key is the SRP session key.', 19, { max: 590 });
    }],
    [210, s => s.cap('Users and logins').list(24, 76, ['Users live in a security database: security3.fdb', 'A database can name its own security database', 'CREATE MAPPING ties outside logins to users and roles', 'Legacy_Auth remains for old clients, off by default'], 38, 20, 560)],
  ]);

sheet('fb3-sql', 'Firebird 3: SQL and PSQL',
  'Three drawings. First, six plaques naming new language features: BOOLEAN, identity columns, packages, stored functions, window functions and DDL triggers. Second, a small table of four days with amounts and a running total column, the first three rows bracketed as a window. Third, a short list of other additions.',
  'Firebird 3 was also a large SQL release. It added a real BOOLEAN type, identity columns, and packages that group procedures and functions under one name. Functions could be written in PSQL, not only in external libraries. Window functions compute a value for each row from the rows around it, such as a running total. DDL triggers run code when objects are created, altered or dropped. Paging got the standard OFFSET and FETCH clauses, MERGE learned to delete and to return values, and PSQL gained scrollable cursors.',
  ['rn3'], [
    [330, s => {
      s.cap('New in SQL and PSQL');
      [['BOOLEAN', 'TRUE, FALSE and UNKNOWN'], ['Identity columns', 'GENERATED … AS IDENTITY'], ['Packages', 'procedures and functions, grouped'], ['Stored functions', 'CREATE FUNCTION, written in PSQL'], ['Window functions', 'SUM(x) OVER (ORDER BY …)'], ['DDL triggers', 'run code on CREATE, ALTER, DROP']]
        .forEach(([t, u], i) => s.box(20 + (i % 2) * 300, 62 + (i >> 1) * 86, 290, 74, ['#4a7a9a', '#5f8a6a', '#c9962c', '#6a5a9a', C.fb, '#8a5a40'][i], t, u));
    }],
    [280, s => {
      s.cap('A window function: a running total');
      s.a(shadow(330, 240, 190, 5) + R(140, 60, 380, 178, '#fffdf4', 2) + `<rect x="141.500" y="61.500" width="377" height="34" fill="${tone('#f9a11b', .1)}"/>` + line('M140 96H520M140 131H520M140 166H520M140 201H520M250 60V238M370 60V238', 1.8, '#8a7a60') + line('M124 102H112V196H124', 4, C.fb));
      s.t(195, 84, 'day', 19, A).t(310, 84, 'amount', 19, A).t(445, 84, 'running total', 19, A);
      [['Mon', '10', '10'], ['Tue', '20', '30'], ['Wed', '30', '60'], ['Thu', '40', '100']].forEach(([d, v, r], i) => s.t(195, 121 + i * 35, d, 20, A).t(310, 121 + i * 35, v, 20, A).t(445, 121 + i * 35, r, 20, { ...A, c: i === 2 ? C.fb : undefined }));
      s.t(100, 144, 'the window', 17, { a: 'end', c: MUT }).t(100, 164, 'for Wed', 17, { a: 'end', c: MUT }).t(330, 264, 'SUM(amount) OVER (ORDER BY day)', 19, { ...A, c: CODE });
    }],
    [200, s => s.cap('Also').list(24, 76, ['OFFSET and FETCH: the standard way to page', 'MERGE can delete rows and return values', 'Scrollable cursors in PSQL'], 38, 20, 420).bird(596, 74, .54, 'down', 1)],
  ]);

/* ---------- Firebird 4 ---------- */
sheet('fb4-replication', 'Firebird 4: replication',
  'Three drawings. First, a primary database sends changes two ways: straight to one replica as they happen, and as journal files that are archived and applied later to a second replica. Second, a list of set-up steps. Third, two plaques comparing a read-only and a read-write replica.',
  'Firebird 4.0, released on 1 June 2021, built replication into the engine. It is logical replication: the primary ships changes to records, not copies of disk pages. In synchronous mode the primary sends each change to the replica as it happens. In asynchronous mode the changes are written to journal segments, which are archived, copied to the replica’s machine and applied there later. Replication is configured in replication.conf on both sides and switched on for a database with ALTER DATABASE … PUBLICATION statements. A replica is either read-only, written only by replication, or read-write.',
  ['rn4', 'book1'], [
    [400, s => {
      s.cap('Firebird 4.0 · released 1 June 2021');
      s.a(at(28, 150, 1, db(112, 124, C.fb, 'Primary', 21, '#fff')) + line('M142 190C200 190 190 116 250 116H452', 5, '#4a3a34') + line('M142 232C200 232 190 304 240 304', 5, '#4a3a34') + [0, 1, 2].map(i => at(252 + i * 52, 276, 1, doc(40, 54, '#fffdf4'))).join('') + at(478, 64, 1, db(104, 104, '#4a7a9a', 'Replica', 20, '#fff')) + at(478, 252, 1, db(104, 104, '#5f8a6a', 'Replica', 20, '#fff')));
      s.arr(440, 116, 470, 116, '#4a3a34', 5).arr(412, 304, 470, 304, '#4a3a34', 5);
      s.t(330, 96, 'Synchronous: sent as it happens', 19, { ...A, max: 290 }).t(330, 262, 'Asynchronous: journal files', 19, { ...A, max: 290 }).t(330, 352, 'archived, copied, applied later', 18, { ...A, c: MUT });
      s.t(315, 384, 'Logical replication: it ships changed records, not disk pages.', 18, { ...A, c: MUT, max: 600 });
    }],
    [222, s => s.cap('Setting it up').list(24, 76, ['replication.conf, on the primary and on the replica', 'ALTER DATABASE ENABLE PUBLICATION', 'ALTER DATABASE INCLUDE ALL TO PUBLICATION', 'Each replicated table needs a primary or unique key'], 38, 20, 560)],
    [188, s => s.cap('Two kinds of replica').box(20, 62, 290, 104, '#4a7a9a', 'Read-only', 'Only replication writes to it. Queries are welcome.', { ss: 17 }).box(320, 62, 290, 104, '#5f8a6a', 'Read-write', 'Programs may write too. Avoiding conflicts is up to you.', { ss: 17 })],
  ]);

sheet('fb4-types', 'Firebird 4: new data types',
  'Three drawings. First, three clocks showing the same instant as 14:00 in Bucharest, 12:00 UTC and 09:00 in São Paulo. Second, four bars of growing length for SMALLINT, INTEGER, BIGINT and INT128, above two plaques for NUMERIC with 38 digits and DECFLOAT. Third, a list of related changes.',
  'Firebird 4 added time zones. TIME WITH TIME ZONE and TIMESTAMP WITH TIME ZONE store an instant together with its zone, so the same value reads correctly in Bucharest, in UTC or in São Paulo. Numbers grew: INT128 is a 128-bit integer, NUMERIC and DECIMAL reach 38 digits, and DECFLOAT is a decimal floating-point type with 16 or 34 digits that adds 0.1 and 0.2 without the usual binary error. Object names can be 63 characters long instead of 31. For old programs, SET BIND presents the new types as ones they already understand.',
  ['rn4'], [
    [300, s => {
      s.cap('Time zones: one instant, read in any zone');
      s.a(clock(120, 132, 46, 14) + clock(315, 132, 46, 12) + clock(510, 132, 46, 9)).arr(178, 132, 256, 132, '#8a7a60', 3).arr(373, 132, 452, 132, '#8a7a60', 3);
      [['14:00', 'Europe/Bucharest', 120], ['12:00', 'UTC', 315], ['09:00', 'America/Sao_Paulo', 510]].forEach(([t, z, x]) => s.t(x, 212, t, 25, A).t(x, 236, z, 17, { ...A, c: MUT }));
      s.t(315, 278, 'TIME WITH TIME ZONE · TIMESTAMP WITH TIME ZONE', 18, { ...A, c: CODE, max: 600 });
    }],
    [300, s => {
      s.cap('Bigger and more exact numbers');
      [['SMALLINT', 16], ['INTEGER', 32], ['BIGINT', 64], ['INT128', 128]].forEach(([t, b], i) => { const y = 66 + i * 34, bw = b * 3.4; s.a(R(160, y, bw, 22, i === 3 ? C.fb : '#4a7a9a', 3)).t(150, y + 17, t, 18, { a: 'end' }); i === 3 ? s.t(160 + bw - 10, y + 17, '128 bits', 17, { a: 'end', c: '#fff' }) : s.t(160 + bw + 10, y + 17, b + ' bits', 17, { c: MUT }); });
      s.box(20, 208, 290, 70, '#5f8a6a', 'NUMERIC and DECIMAL', 'up to 38 digits', { size: 21 }).box(320, 208, 290, 70, '#6a5a9a', 'DECFLOAT(16) and (34)', 'decimal floats: 0.1 + 0.2 = 0.3', { size: 21 });
    }],
    [210, s => s.cap('Also').list(24, 76, ['Names can be 63 characters long; the limit was 31', 'BINARY and VARBINARY as type names', 'SET BIND shows new types to old programs as old ones', 'Time zone rules can be updated without a new server'], 38, 20, 560)],
  ]);

sheet('fb4-ops', 'Firebird 4: timeouts and pools',
  'Three drawings. First, a bar showing a statement running until it reaches a time limit and is cancelled. Second, an EXECUTE STATEMENT call drawing a connection from a pool of idle connections that lead to two other databases. Third, a list of other changes.',
  'Firebird 4 gave administrators more control over running work. A statement timeout cancels a query that runs too long; it can be set for the whole server, for one connection or for a single statement. An idle timeout closes connections that have done nothing for a while. Connections opened by EXECUTE STATEMENT … ON EXTERNAL are now kept in a pool and reused. Read-committed transactions can use read consistency, where each statement sees one stable snapshot. A batch API sends many rows in one round trip, and the wire gained the ChaCha cipher.',
  ['rn4'], [
    [300, s => {
      s.cap('Statement timeouts: a slow query is stopped');
      s.a(R(60, 110, 380, 18, '#5f8a6a', 3) + line('M60 119H580', 3, '#8a7a60') + line('M440 86V152', 5, C.red) + line('M494 104l30 30M524 104l-30 30', 6, C.red) + el(60, 119, 8, 8, '#4a3a34'));
      s.t(60, 156, 'the statement starts', 18, { c: MUT }).t(440, 78, 'the limit', 18, { ...A, c: C.red }).t(509, 162, 'cancelled', 19, { ...A, c: C.red });
      s.t(24, 208, 'Server: StatementTimeout in firebird.conf', 19, { c: CODE }).t(24, 236, 'Connection: SET STATEMENT TIMEOUT 30 SECOND', 19, { c: CODE }).t(24, 264, 'One statement: through the API', 19, { c: CODE, max: 590 });
    }],
    [290, s => {
      s.cap('A pool for external connections');
      s.box(12, 112, 228, 64, '#6a5a9a', 'EXECUTE STATEMENT', 'ON EXTERNAL …', { size: 19 }).arr(242, 144, 264, 144);
      s.a(R(268, 66, 160, 156, '#efe4cf', 4) + [0, 1, 2].map(i => R(281, 104 + i * 36, 134, 26, i === 1 ? '#5f8a6a' : '#fffdf4', 4)).join('') + at(500, 58, 1, db(76, 80, '#4a7a9a')) + at(500, 152, 1, db(76, 80, '#c9962c')));
      s.t(348, 90, 'the pool', 18, A).t(348, 159, 'in use', 16, { ...A, c: '#fff' }).t(348, 123, 'idle', 16, { ...A, c: MUT }).t(348, 195, 'idle', 16, { ...A, c: MUT }).arr(432, 122, 494, 100, '#4a3a34', 3).arr(432, 166, 494, 190, '#4a3a34', 3);
      s.t(315, 262, 'Idle connections are kept and reused, not opened again.', 19, { ...A, max: 600 });
    }],
    [220, s => s.cap('Also').list(24, 76, ['Idle connections can be closed: ConnectionIdleTimeout', 'Read consistency: one snapshot for each statement', 'Batch API: many rows in one round trip', 'ChaCha wire encryption; SQL SECURITY for routines'], 38, 20, 560)],
  ]);

/* ---------- Firebird 5 ---------- */
sheet('fb5-parallel', 'Firebird 5: parallel work',
  'Three drawings. First, one big table feeds four workers, drawn as gears, whose results are merged into one index. Second, four plaques for the jobs that can run in parallel: backup, restore, sweep and index creation. Third, a list of the two settings.',
  'Firebird 5.0, released on 11 January 2024, lets one job use several processor cores. Backup and restore with gbak, sweep with gfix, and index creation can each split their work among parallel workers and merge the results. Two settings control it: MaxParallelWorkers limits the whole server, and ParallelWorkers sets the default for each connection. Both default to 1, so nothing runs in parallel until an administrator raises them or a tool asks with its -parallel switch.',
  ['rn5', 'book1'], [
    [380, s => {
      s.cap('Firebird 5.0 · released 11 January 2024');
      s.a(at(26, 152, 1, table(140, 104)) + [0, 1, 2, 3].map(i => at(300, 88 + i * 72, 1, gear('#b9c3c9', 21))).join('') + at(516, 150, 1, doc(84, 104, '#fffdf4')));
      [0, 1, 2, 3].forEach(i => s.arr(170, 204, 266, 88 + i * 72, '#4a3a34', 3).arr(410, 88 + i * 72, 510, 204, '#4a3a34', 3).t(334, 94 + i * 72, 'worker ' + (i + 1), 18));
      s.t(96, 282, 'one big table', 18, { ...A, c: MUT }).t(558, 282, 'one index', 18, { ...A, c: MUT }).t(315, 358, 'Each worker takes a share of the pages; the results are merged.', 18, { ...A, max: 600 });
    }],
    [224, s => {
      s.cap('What can run in parallel');
      [['Backup', 'gbak -parallel N'], ['Restore', 'gbak -parallel N'], ['Sweep', 'gfix -sweep -parallel N'], ['Index creation', 'CREATE INDEX; indexes on restore']].forEach(([t, u], i) => s.box(20 + (i % 2) * 300, 62 + (i >> 1) * 74, 290, 64, ['#4a7a9a', '#5f8a6a', '#c9962c', C.fb][i], t, u, { size: 21 }));
    }],
    [206, s => s.cap('Two settings').list(24, 76, ['MaxParallelWorkers: the limit for the server', 'ParallelWorkers: the default for a connection', 'Both default to 1: you have to ask for it'], 38, 20, 420).bird(488, 66, .54, 'up')],
  ]);

sheet('fb5-tools', 'Firebird 5: indexes and the profiler',
  'Three drawings. First, a table of six orders where only the two rows marked OPEN point into a small index. Second, three steps: start a profiler session, run your SQL, finish the session; below, a bar chart of time spent per line of code. Third, a list of five other changes.',
  'Firebird 5 added partial indexes: an index with a WHERE clause holds only the rows that match, so it stays small and cheap to keep. A profiler, driven by the RDB$PROFILER package, measures where SQL and PSQL spend their time, down to each line of a procedure, and stores the results in PLG$PROF tables and views. SKIP LOCKED lets a query pass over rows that another transaction has locked, which suits job queues. A Firebird 4 database can be upgraded in place with gfix -upgrade. Version 5.0.3, in July 2025, began sending small BLOBs together with their rows.',
  ['rn5', 'book2'], [
    [270, s => {
      s.cap('Partial index: only the rows that match');
      s.a(shadow(140, 256, 120, 4) + R(26, 62, 228, 190, '#fffdf4', 2) + `<rect x="27.500" y="63.500" width="225" height="26" fill="${tone('#f9a11b', .1)}"/>` + [1, 4].map(i => `<rect x="27.500" y="${90.5 + i * 27}" width="225" height="26" fill="${tone('#ffd76a', .12)}"/>`).join('') + Array.from({ length: 6 }, (_, i) => line(`M26 ${90 + i * 27}H254`, 1.4, '#8a7a60')).join('') + line('M92 62V252', 1.4, '#8a7a60'));
      s.t(59, 82, 'id', 18, A).t(173, 82, 'status', 18, A);
      ['CLOSED', 'OPEN', 'CLOSED', 'CLOSED', 'OPEN', 'CLOSED'].forEach((v, i) => s.t(59, 109 + i * 27, String(i + 1), 18, A).t(173, 109 + i * 27, v, 17, { ...A, c: v === 'OPEN' ? C.fb : MUT }));
      s.arr(258, 130, 388, 106, C.fb, 3).arr(258, 211, 388, 132, C.fb, 3).box(394, 82, 214, 66, C.fb, 'The index', 'two entries, not six', { size: 21 });
      s.t(348, 208, 'CREATE INDEX open_orders', 18, { c: CODE, max: 270 }).t(348, 231, 'ON orders (id)', 18, { c: CODE }).t(348, 254, 'WHERE status = \'OPEN\'', 18, { c: CODE });
    }],
    [290, s => {
      s.cap('Profiler: where the time goes');
      s.box(18, 62, 184, 60, '#6a5a9a', 'START_SESSION', 'RDB$PROFILER', { size: 19 }).arr(204, 92, 226, 92).box(230, 62, 170, 60, '#5f8a6a', 'run your SQL', 'and PSQL', { size: 19 }).arr(402, 92, 424, 92).box(428, 62, 184, 60, '#6a5a9a', 'FINISH_SESSION', 'RDB$PROFILER', { size: 19 });
      s.t(24, 156, 'Time per line of a procedure', 18, { c: MUT });
      [50, 400, 130, 26].forEach((bw, i) => s.a(R(100, 168 + i * 24, bw, 16, i === 1 ? C.fb : '#4a7a9a', 3)).t(90, 182 + i * 24, 'line ' + (i + 1), 16, { a: 'end' }));
      s.t(315, 276, 'Results are kept in PLG$PROF tables and views.', 18, { ...A, max: 600 });
    }],
    [250, s => s.cap('Also').list(24, 76, ['SKIP LOCKED: pass over rows another transaction holds', 'Upgrade a Firebird 4 database in place: gfix -upgrade', 'A cache of compiled statements', 'Scrollable cursors over the network (protocol 18)', '5.0.3: small BLOBs travel with their rows (protocol 19)'], 38, 20, 560)],
  ]);

/* ---------- Firebird 6 ---------- */
sheet('fb6-schemas', 'Firebird 6: schemas',
  'Three drawings. First, a query for the table ORDERS is resolved through a search path into one database that holds three schemas: SYSTEM with the system tables, PUBLIC and FINANCE, the last two each with their own ORDERS table. Second, three lines of SQL. Third, a list of facts about schemas.',
  'Schemas are the largest Firebird 6 change already merged into the master branch: the tracker issue was closed on 10 June 2025. A schema is a named group of tables, views, procedures and other objects inside one database, so two schemas can each have a table called ORDERS. Every Firebird 6 database has a SYSTEM schema for the RDB$ and MON$ objects, and new databases get a PUBLIC schema for yours. Unqualified names are looked up along a search path, PUBLIC then SYSTEM by default, changed with SET SEARCH_PATH TO. A database from an older version must be restored from a backup with the Firebird 6 gbak; its objects land in PUBLIC. Firebird 6 is not released yet.',
  ['schemas', 'i1113', 'road'], [
    [400, s => {
      s.cap('Merged in master for Firebird 6. Not released yet.');
      s.tag(20, 62, 236, 'select * from ORDERS', '#fffdf4', { tc: CODE, size: 19 }).arr(260, 79, 300, 79).tag(306, 62, 304, 'search path: PUBLIC, SYSTEM', '#fffdf4', { tc: CODE, size: 19 });
      s.a(R(20, 122, 590, 232, '#efe4cf', 4)).t(34, 146, 'one database', 18, { c: MUT });
      [['SYSTEM', 'RDB$ and MON$', C.plan], ['PUBLIC', 'made for you', C.merged], ['FINANCE', 'one you create', '#6a5a9a']].forEach(([t, u, c], i) => {
        const x = 34 + i * 190;
        s.a(shadow(x + 91, 346, 84, 4) + R(x, 158, 182, 184, '#fffdf4', 4) + `<rect x="${x + 1.5}" y="159.500" width="179" height="34" fill="${tone(c, .08)}"/>` + at(x + 20, 244, 1, table(64, 46)) + at(x + 98, 244, 1, table(64, 46)));
        s.t(x + 91, 183, t, 20, { ...A, c: '#fff' }).t(x + 91, 220, u, 17, { ...A, c: MUT }).t(x + 52, 310, i ? 'ORDERS' : 'RDB$…', 15, A).t(x + 130, 310, i ? (i === 1 ? 'ITEMS' : 'INVOICES') : 'MON$…', 15, A);
      });
      s.arr(400, 98, 330, 154, C.merged, 3.4).t(315, 384, 'The same table name can live in two schemas.', 18, { ...A, c: MUT });
    }],
    [214, s => {
      s.cap('In SQL').a(shadow(315, 198, 280, 5) + R(20, 58, 590, 138, '#fffdf4', 2));
      ['CREATE SCHEMA FINANCE;', 'SET SEARCH_PATH TO FINANCE, PUBLIC;', 'select * from FINANCE.ORDERS;'].forEach((t, i) => s.t(44, 96 + i * 38, t, 21, { c: CODE }));
    }],
    [196, s => s.cap('Good to know').list(24, 76, ['Every Firebird 6 database has a SYSTEM schema', 'Users, roles and tablespaces stay outside schemas', 'Old databases: restore a backup; objects go to PUBLIC'], 38, 20, 440).bird(520, 66, .5, 'hold')],
  ]);

sheet('fb6-storage', 'Firebird 6: storage and the engine',
  'Three drawings. First, one database spread over three files: the primary file, a tablespace for indexes and a tablespace for old tables. Second, before and after: three connections each with their own metadata cache, then three connections sharing one. Third, a list of three more merged changes.',
  'Three engine changes for Firebird 6 are merged. Tablespaces, merged on 15 October 2026, let a database place tables and indexes in separate files, for example indexes on a fast disk and old data on a large slow one. The shared metadata cache, merged on 24 February 2026, keeps one copy of the definitions of tables and procedures for all connections instead of one per connection. CREATE INDEX … CONCURRENTLY, closed on 18 August 2026, builds an index while blocking writers for a much shorter time. Also merged: an optional FAST_PATH mode for gbak, on 28 September 2026, and a higher record size limit, in October 2025. None of this is in a released version yet.',
  ['ts', 'p8314', 'p8819', 'idx', 'fast', 'p7332'], [
    [320, s => {
      s.cap('Tablespaces: one database, several files');
      s.a(at(30, 104, 1, db(116, 136, C.fb, 'database', 20, '#fff')));
      [['PRIMARY', 'the main database file', C.fb], ['TS_INDEX', 'indexes, on a fast disk', C.merged], ['TS_ARCHIVE', 'old tables, on a big slow disk', '#8a5a40']].forEach(([t, u, c], i) => s.box(316, 62 + i * 72, 294, 60, c, t, u, { size: 20 }).arr(150, 172, 310, 92 + i * 72, '#4a3a34', 3));
      s.t(315, 300, 'CREATE TABLESPACE TS_INDEX FILE \'/fast/idx.fts\'', 18, { ...A, c: CODE, max: 600 });
    }],
    [290, s => {
      s.cap('Shared metadata cache').a(line('M315 60V226', 2, '#b8aa90'));
      s.t(160, 84, 'Before: one cache per connection', 18, { ...A, max: 290 }).t(470, 84, 'Now: one cache for all', 18, { ...A, max: 290 });
      [0, 1, 2].forEach(i => { const x = 40 + i * 86, x2 = 350 + i * 86; s.tag(x, 100, 68, 'conn', '#6a5a9a', { h: 30, size: 16 }).arr(x + 34, 132, x + 34, 162, '#4a3a34', 3).a(R(x, 166, 68, 48, '#e8c35c', 4)).tag(x2, 100, 68, 'conn', '#6a5a9a', { h: 30, size: 16 }).arr(x2 + 34, 132, x2 + 34, 162, '#4a3a34', 3); });
      s.a(R(350, 166, 240, 48, '#e8c35c', 4)).t(470, 196, 'one cache', 18, A);
      s.t(315, 252, 'The definitions of tables and procedures are loaded once', 18, { ...A, max: 600 }).t(315, 274, 'and shared. Merged on 24 February 2026.', 18, { ...A, max: 600 });
    }],
    [200, s => s.cap('Also merged').list(24, 76, ['CREATE INDEX … CONCURRENTLY: writers wait far less', 'gbak FAST_PATH: an optional faster backup and restore', 'The record size limit is raised'], 38, 20, 560)],
  ]);

sheet('fb6-sql', 'Firebird 6: new SQL, merged',
  'A table of nineteen SQL features merged into the master branch for Firebird 6, each with the month it was merged, from the CALL statement in September 2023 to numeric literals with underscores in September 2026.',
  'Nineteen SQL additions that are in the master branch today, with the month each was merged or its issue closed. Local temporary tables exist only inside the connection that creates them and work even in a read-only database. Custom aggregate functions and package constants extend PSQL. LISTAGG, GENERATE_SERIES, UNLIST, GREATEST, LEAST and the percentile functions fill gaps against the SQL standard. All of it waits for the Firebird 6 release.',
  ['sqlx', 'ltt', 'p8916', 'road'], [
    [834, s => {
      const rows = [['CALL statement and named arguments', '2023-09'], ['DROP … IF EXISTS', '2024-01'], ['SQL schemas', '2025-06'], ['UNLIST', '2025-03'], ['Range-based FOR in PSQL', '2025-04'], ['GREATEST and LEAST', '2025-04'], ['LISTAGG', '2025-11'], ['GENERATE_SERIES', '2025-11'], ['Created local temporary tables', '2026-01'], ['VARCHAR without a length', '2026-02'], ['PERCENTILE_CONT and _DISC', '2026-03'], ['Package constants', '2026-05'], ['Temporary tables in packages', '2026-05'], ['CAST … FORMAT for dates and times', '2026-05'], ['Custom aggregate functions', '2026-06'], ['CREATE TABLE AS a query', '2026-06'], ['Hypothetical-set aggregate functions', '2026-07'], ['Declared local temporary tables in PSQL', '2026-07'], ['0x, 0o, 0b literals, and 1_000_000', '2026-09']]
        .sort((a, b) => a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0);
      s.cap('In the master branch on 18 December 2026').a(shadow(315, 814, 280, 6) + R(20, 58, 590, 754, '#fffdf4', 2) + line('M38 104H592', 2, '#8a7a60') + rows.map((_, i) => line(`M38 ${148 + i * 36}H592`, 1.2, '#cfc3a8') + el(52, 129 + i * 36, 7, 7, C.merged)).join(''));
      s.t(72, 94, 'Feature', 19, { c: '#8a4a2a' }).t(446, 94, 'Merged', 19, { c: '#8a4a2a' });
      rows.forEach(([t, d], i) => s.t(72, 136 + i * 36, t, 21, { max: 380 }).t(462, 136 + i * 36, month[+d.slice(5) - 1] + ' ' + d.slice(0, 4), 20, { c: MUT, max: 140 }));
    }, 1],
  ]);

sheet('board', 'The Firebird 6 board',
  'A board with four columns of cards. Completed, 26 items, including schemas, tablespaces and the shared metadata cache. In review, 4 items: JSON functions, the ROW data type, external data and recursive plan output. In progress, 4 items, and waiting for a pull request, 5 items. Planning, 5 items, including multi-source replication. Below, a line with three points: alpha in the fourth quarter of 2026, beta in the second quarter of 2027, final in the fourth quarter of 2027.',
  'The project’s roadmap page, last updated in October 2026, lists 44 items for Firebird 6. This board sorts them by the state the roadmap gives: 26 completed, 4 in review, 4 in progress, 5 waiting for a pull request and 5 in planning. The roadmap’s schedule puts the alpha release in the fourth quarter of 2026, marked in progress, the beta in the second quarter of 2027 and the final release in the fourth quarter of 2027; only work finished before the beta goes into 6.0. Checked against GitHub on 18 December 2026: the completed items have merged pull requests or closed issues. Two of them, the shared metadata cache and package constants, are merged although their tracker issues are still open.',
  ['road', 'repo', 'p8819', 'p8916'], [
    [600, s => {
      const col = (i, head, c, cards, y0 = 14) => {
        const x = 11 + i * 153; s.tag(x, y0, 146, head, c, { h: 32, size: 17 });
        cards.forEach((L, k) => { const y = y0 + 42 + k * 50; s.a(shadow(x + 73, y + 44, 62, 3, .2) + R(x, y, 146, 42, '#fffdf4', 4) + R(x, y, 7, 42, c, 2)); L.forEach((l, j) => s.t(x + 16, y + (L.length === 1 ? 27 : 18 + j * 17), l, 15.5, { max: 126 })); });
      };
      col(0, 'Completed · 26', C.merged, [['SQL schemas'], ['Tablespaces'], ['Shared', 'metadata cache'], ['Local temporary', 'tables'], ['Concurrent', 'index build'], ['Package constants'], ['CAST … FORMAT'], ['Larger records'], ['UNLIST function'], ['and 17 more']]);
      col(1, 'In review · 4', C.review, [['JSON functions'], ['ROW data type'], ['External data', '(SQL:MED)'], ['Recursive plan', 'output']]);
      col(2, 'In progress · 4', C.prog, [['Hash and merge', 'outer joins'], ['Foreign keys', 'without an index'], ['No context limit', 'in queries'], ['Trace failed', 'attaches']]);
      col(2, 'Pending PR · 5', '#6a5a9a', [['TRUNCATE'], ['Job scheduler'], ['CSV external tables'], ['Parallel gstat'], ['Trace messages']], 264);
      col(3, 'Planning · 5', C.plan, [['Multi-source', 'replication'], ['Histograms'], ['Stored optimizer', 'statistics'], ['Foreign keys on', 'any suitable index'], ['iOS embedded', 'build']]);
      s.bird(506, 396, .46, 'up');
    }, 1],
    [222, s => {
      s.cap('The Firebird 6 schedule on the roadmap').a(line('M90 124H540', 4, '#6b5a50') + el(90, 124, 9, 9, C.review) + el(315, 124, 9, 9, C.plan) + el(540, 124, 9, 9, C.plan));
      [['Alpha', 'Q4 2026', 90], ['Beta', 'Q2 2027', 315], ['Final', 'Q4 2027', 540]].forEach(([t, q, x]) => s.t(x, 100, t, 24, A).t(x, 156, q, 20, { ...A, c: MUT }));
      s.t(90, 180, 'in progress', 17, { ...A, c: '#8a6a10' }).t(315, 206, 'Only what is finished before the beta goes into 6.0.', 17, { ...A, c: MUT, max: 600 });
    }],
  ]);

sheet('todo', 'Firebird 6: still to do',
  'Three drawings, all with dashed lines to show they are not finished. First, a Firebird database linked through a foreign server to another database. Second, three primary databases feeding one replica. Third, a list of five more items with their state: three waiting for a pull request, one in progress and one in planning.',
  'What the roadmap still lists as open for Firebird 6. Three major features are in review: SQL-standard JSON functions, the ROW data type, and external data management in the style of SQL:MED, which lets a database query tables that live in another database through a named foreign server. Multi-source replication, where one replica takes changes from several primaries, is in planning with no pull request. TRUNCATE, a job scheduler and CSV files as external tables wait for their pull requests. Hash and merge algorithms for outer joins are in progress on their own branch. Histograms and stored optimizer statistics are in planning. Any of these may miss 6.0 if it is not finished before the beta.',
  ['road', 'i1158', 'i5431'], [
    [290, s => {
      s.cap('In review: reaching other databases (SQL:MED)');
      s.a(at(30, 84, 1, db(104, 116, C.fb, 'Firebird', 20, '#fff')) + at(498, 84, 1, db(104, 116, C.plan, 'other', 20, '#fff')) + dash('M140 142H236M400 142H490'));
      s.box(240, 110, 160, 64, C.review, 'foreign server', 'a named link', { size: 20, mid: 1 });
      s.t(315, 232, 'Query tables that live in another database.', 19, { ...A, max: 600 }).t(315, 260, 'Also in review: JSON functions and the ROW data type.', 19, { ...A, c: MUT, max: 600 });
    }],
    [290, s => {
      s.cap('Planning: multi-source replication');
      s.a([0, 1, 2].map(i => at(40, 58 + i * 66, 1, db(70, 56, C.fb)) + dash(`M116 ${88 + i * 66}C260 ${88 + i * 66} 300 154 462 154`)).join('') + at(470, 96, 1, db(108, 118, C.plan, 'Replica', 20, '#fff')));
      s.t(75, 268, 'three primaries', 17, { ...A, c: MUT }).t(376, 262, 'One replica, several sources. No pull request yet.', 18, { ...A, max: 420 });
    }],
    [230, s => {
      s.cap('Also waiting');
      [['TRUNCATE statement', 'pending PR', '#6a5a9a'], ['Job and task scheduler', 'pending PR', '#6a5a9a'], ['CSV files as external tables', 'pending PR', '#6a5a9a'], ['Hash and merge joins for outer joins', 'in progress', C.prog], ['Histograms, stored optimizer statistics', 'planning', C.plan]].forEach(([t, st, c], i) => s.t(24, 82 + i * 34, t, 20, { max: 440 }).pill(606, 62 + i * 34, st, c));
    }],
  ]);

/* ---------- the developers' list, January to August ---------- */
sheet('list-temp', 'On the list: temporary tables',
  'Three drawings. First, three plaques for three kinds of temporary table: one tied to a connection, one to a package and one to a routine, each with the month it was merged. Second, a note on how long the rows of a declared table live. Third, a note on BLR versions.',
  'The year opened with temporary tables. On 6 January 2026 Adriano dos Santos Fernandes posted the design for created local temporary tables: the definition lives only in the memory of one connection, so such a table can be made even in a read-only database. The thread, 21 messages long, also argued over which internal relation numbers these tables should get, without settling it there. In February he asked how declared tables inside routines should behave. Dmitry Yemanov found it odd that rows might survive from one call to the next; Vlad Khorsun proposed a split, and it was accepted: inside a routine the table acts like a local variable, at package level it keeps its rows. All three kinds were merged during 2026. A third thread, started by Dmitry Yemanov on 31 December 2025, asked whether lifting the limit of 256 contexts in a query needs a new version of BLR, the compiled form of a statement; no decision was recorded.',
  ['tLtt', 'tDltt', 'tBlr', 'ltt'], [
    [330, s => {
      s.cap('Three homes for a temporary table').meta('Created Local Temporary Tables · from 6 January 2026 · 21 messages');
      [['A connection', 'created local temporary table', 'merged January 2026', '#4a7a9a'], ['A package', 'packaged temporary table', 'merged May 2026', '#5f8a6a'], ['A routine', 'declared local temporary table', 'merged July 2026', '#6a5a9a']].forEach(([t, u, m, c], i) => { const x = 20 + i * 200; s.box(x, 94, 190, 86, c, t, u, { size: 21 }).t(x + 95, 204, m, 16, { ...A, c: '#1f5a5a' }); });
      s.para(24, 244, 'A created table is defined only in the connection’s memory, so it works in a read-only database. Left open in the thread: which relation numbers such tables get.', 580, 18);
    }],
    [270, s => s.cap('Declared tables: how long do the rows live?').meta('Started 23 February 2026 by Adriano dos Santos Fernandes · 8 messages').para(24, 108, 'By the standard, rows kept with PRESERVE ROWS would survive from one call of a routine to the next. Dmitry Yemanov found that odd. Vlad Khorsun proposed a split: inside a routine the table acts like a local variable; at package level it keeps its rows. Adriano agreed.', 580, 19).pill(606, 226, 'agreed, later merged', C.merged)],
    [210, s => s.cap('BLR versions').meta('Started 31 December 2025 by Dmitry Yemanov · 16 messages, to 6 January 2026').para(24, 106, 'To allow more than 256 contexts in one query, does the compiled form of a statement need a new version? One plan: a version 6 used only by queries that need it.', 580, 18).pill(606, 168, 'no decision', C.plan)],
  ]);

sheet('list-sql', 'On the list: SQL details',
  'Three drawings. First, a column declared as VARCHAR with no length becomes VARCHAR(255). Second, a note about the type UNLIST returns. Third, a table name written inside braces, with a note that braces in names are to be deprecated.',
  'Mark Rotteveel, who maintains the Java driver and much of the documentation, started three threads about details of SQL. On 14 February 2026 he proposed that VARCHAR without a length should mean VARCHAR(255), as the SQL standard allows; 255 won over 1024 because it stays indexable with UTF8 and uses less memory, and the change was merged on 18 February. A day earlier he had shown that UNLIST returned CHAR(32) where the documentation said VARCHAR(32), and failed on longer items; the list agreed to make it variable-length, but not to derive the type from the input. On 12 March he found that unquoted names may contain braces, against the documented grammar, and have done so since Firebird 1.5. He proposed deprecating that in Firebird 6 and removing it in 7; nobody objected, and issue #8998 is open.',
  ['tVar', 'p8909', 'tUnl', 'tId', 'i8998'], [
    [290, s => {
      s.cap('A default length for VARCHAR').meta('Started 14 February 2026 by Mark Rotteveel · 14 messages');
      s.tag(60, 98, 200, 'name VARCHAR', '#fffdf4', { tc: CODE, size: 20, h: 40 }).arr(270, 118, 340, 118).tag(350, 98, 230, 'name VARCHAR(255)', '#fffdf4', { tc: CODE, size: 20, h: 40 });
      s.para(24, 184, 'The SQL standard lets you leave the length out. 255 was chosen over 1024: it can still be indexed with UTF8, and it costs less memory.', 580, 19).pill(606, 244, 'merged 18 February 2026', C.merged);
    }],
    [250, s => s.cap('What UNLIST returns').meta('Started 13 February 2026 by Mark Rotteveel · 7 messages').para(24, 108, 'The documentation said VARCHAR(32); the function returned CHAR(32) and failed on longer items. Agreed: make it variable-length. Not adopted: working the type out from the input, which Dmitry Yemanov thought too costly.', 580, 19).pill(606, 206, 'partly agreed', C.review)],
    [270, s => {
      s.cap('Braces in names').meta('Started 12 March 2026 by Mark Rotteveel · 8 messages');
      s.tag(150, 94, 330, 'create table {orders} (id int)', '#fffdf4', { tc: CODE, size: 20, h: 40 });
      s.para(24, 174, 'Unquoted names may contain { and }, against the documented grammar, and have since Firebird 1.5. Proposal: deprecate it in Firebird 6, remove it in 7. Nobody objected.', 580, 19).pill(606, 228, 'issue #8998 open', C.review);
    }],
  ]);

sheet('list-build', 'On the list: builds and installers',
  'Three drawings. First, a plaque reading CMake and Clang with arrows to three labels: Windows, Linux and macOS. Second, a note on a service that would not start on RHEL 10. Third, two plaques about a WiX installer and about Firebird 6 pre-releases.',
  'Four threads were about building and shipping Firebird. Sergey Khalyutin announced reworked CMake files on 13 February 2026 that build the server with CMake and Clang on Windows, Linux and macOS; the complete pull request, #9111, was merged on 21 October 2026. In July he reported that on RHEL 10, with SELinux enforcing, systemd would not start fbguard from /opt. After 18 messages the cause was pinned to the file’s SELinux context, and the installer was changed in pull request #9084, merged on 2 August. A thread begun in November 2025 by F. D. Castel proposed a WiX-based installer for Windows, later narrowed to adding MSI packages beside the existing one; others saw no clear gain, and nothing was decided. On 17 February he asked for a Firebird 6 pre-release on GitHub; the answer was to use the snapshot builds until alpha 1 is ready.',
  ['tCmake', 'p9111', 'tRhel', 'p9084', 'tWix', 'tRel6'], [
    [250, s => {
      s.cap('One CMake build for three systems').meta('Started 13 February 2026 by Sergey Khalyutin · 2 messages');
      s.box(24, 98, 190, 60, '#4a7a9a', 'CMake + Clang', '', { size: 21 });
      ['Windows', 'Linux', 'macOS'].forEach((t, i) => s.arr(218, 128, 268, 104 + i * 26, '#4a3a34', 2.6).tag(274, 92 + i * 26, 110, t, ['#6a5a9a', '#5f8a6a', '#8a5a40'][i], { h: 22, size: 16 }));
      s.para(400, 108, 'The complete pull request, #9111, was merged on 21 October 2026.', 206, 18).pill(606, 204, 'merged', C.merged);
    }],
    [260, s => s.cap('RHEL 10: the service would not start').meta('Started 5 July 2026 by Sergey Khalyutin · 18 messages').para(24, 108, 'With SELinux enforcing, systemd refused to start fbguard from /opt. The cause was the SELinux context of the file. The installer now sets it: pull request #9084, merged on 2 August 2026.', 580, 19).pill(606, 212, 'fixed', C.ship)],
    [300, s => s.cap('Installers and early builds').box(20, 62, 590, 104, '#8a5a40', 'A WiX installer for Windows?', 'November 2025 to February 2026, F. D. Castel: add MSI packages beside the present installer. Others saw no clear gain over Inno Setup. No decision.', { size: 20, ss: 17 }).box(20, 178, 590, 104, '#4a7a9a', 'Firebird 6 on GitHub Releases?', '17 February 2026, F. D. Castel. Mark Rotteveel: use the snapshot builds for now; alpha 1 waits for unfinished work and its release notes.', { size: 20, ss: 17 })],
  ]);

sheet('list-agg', 'On the list: aggregates and constants',
  'Three drawings. First, four plaques in a row for the sections of a custom aggregate function: on start, on accumulate, on group and on finish, joined by arrows. Second, a note on two open questions about package constants. Third, a note on two questions about trace plugins.',
  'On 29 April 2026 Adriano dos Santos Fernandes proposed aggregate functions written in PSQL: your own SUM or LIST, usable with GROUP BY, FILTER and OVER. The first draft had sections named START, STEP and FINISH. Over 33 messages the list argued about names, about packages and about sliding window frames, and on 7 May the sections became ON START, ON ACCUMULATE, ON GROUP and ON FINISH. That is the form merged on 10 June 2026. Package constants, merged in May, raised two questions at the end of that month: why a constant defined as 1 + 2 is stored as an addition and not as 3, and whether a constant should be replaced by its value when a query is compiled, so that it can match a computed index. Neither was decided. Two questions from Maxim Kryukov about trace plugins were answered: an event for every fetch was judged too noisy and withdrawn, and the tables a transaction changed can be found by adding up per-statement counters.',
  ['tAgg', 'agg', 'tFold', 'tEq', 'tFetch', 'tTabs'], [
    [360, s => {
      s.cap('Aggregate functions written in PSQL').meta('Started 29 April 2026 by Adriano dos Santos Fernandes · 33 messages');
      [['START', 'optional', C.plan], ['ACCUMULATE', 'for each row', C.fb], ['GROUP', 'gives the result', '#5f8a6a'], ['FINISH', 'optional', C.plan]].forEach(([t, u, c], i) => { const x = 14 + i * 153; s.box(x, 102, 130, 66, c, t, u, { size: 15, ss: 16 }); if (i) s.arr(x - 21, 135, x - 3, 135, '#4a3a34', 3); });
      s.t(315, 206, 'CREATE AGGREGATE FUNCTION, with four ON … DO sections', 18, { ...A, c: CODE, max: 600 });
      s.para(24, 246, 'The first draft said START, STEP and FINISH. The list argued over names, packages and sliding window frames; on 7 May the sections became the four above.', 580, 19).pill(606, 316, 'merged 10 June 2026', C.merged);
    }],
    [230, s => s.cap('Package constants: two open questions').meta('27 to 29 May 2026 · both started by Adriano dos Santos Fernandes').para(24, 106, 'Why is a constant defined as 1 + 2 stored as an addition, not as 3? The original form is needed to track dependencies, said Artyom Abakumov. And should a constant be swapped for its value at compile time, so that it can match a computed index?', 580, 18).pill(606, 190, 'open', C.review)],
    [220, s => s.cap('Trace plugins: two questions').meta('May and June 2026 · both started by Maxim Kryukov').para(24, 106, 'An event for every fetch? It would flood the log and still not show what the client sees, said Vlad Khorsun; the idea was withdrawn. Which tables did a transaction change? Add up the counters from each statement’s event.', 580, 18).pill(606, 180, 'answered', C.ship)],
  ]);

sheet('list-remote', 'On the list: local or remote?',
  'Three drawings. First, four kinds of connection lead to a database, each with a verdict: embedded is local, XNET shared memory is local, TCP from the same machine is disputed, TCP from another machine is remote. Second, three plaques with three developers’ positions. Third, a note that the issue is still open.',
  'The longest thread of 2026, 39 messages in three days from 27 June, asked a simple-looking question: what is a remote connection? The setting RemoteAccess = false keeps remote clients out of a database, typically the security database. A fix for issue #9056 had tightened the check, and Alex Peshkoff wanted it discussed before it went to the stable branches. Vlad Khorsun objected that the fix now blocked XNET, the shared-memory protocol on Windows, which never leaves the machine; he would treat any connection from the same host as local. Mark Rotteveel agreed about XNET but wanted TCP from localhost to stay remote, because of SSH tunnels. Alex Peshkoff conceded the XNET point and summed up that the list had no common idea of where local ends. Issue #9056 is still open.',
  ['tRemote', 'i9056'], [
    [380, s => {
      s.cap('What counts as a remote connection?').meta('RemoteAccess parameter · started 27 June 2026 by Alex Peshkoff · 39 messages');
      [['Embedded: the engine in your program', 'local', C.ship], ['XNET: shared memory on Windows', 'local', C.ship], ['TCP from the same machine', 'disputed', C.review], ['TCP from another machine', 'remote', C.red]].forEach(([t, v, c], i) => { const y = 96 + i * 52; s.box(16, y, 318, 42, c, t, '', { size: 17 }).arr(338, y + 21, 368, y + 21, '#4a3a34', 3).tag(374, y + 5, 100, v, c, { h: 32, size: 17 }); });
      s.a(at(504, 130, 1, db(100, 116, C.fb, 'database', 18, '#fff')));
      s.para(24, 330, 'RemoteAccess = false keeps remote clients out of a database, such as the security database.', 580, 18);
    }],
    [272, s => s.cap('Three positions').box(20, 62, 590, 62, '#4a7a9a', 'Vlad Khorsun', 'Any connection from the same host is local, TCP included.', { size: 20, ss: 17 }).box(20, 132, 590, 62, '#5f8a6a', 'Mark Rotteveel', 'XNET is local; TCP from localhost is remote, because of SSH tunnels.', { size: 20, ss: 17 }).box(20, 202, 590, 62, '#8a5a40', 'Alex Peshkoff', 'Blocking XNET may have been a mistake; no shared idea of where local ends.', { size: 20, ss: 17 })],
    [158, s => s.cap('Where it stands').para(24, 84, 'A fix is in master; its move to the stable branches waited for this talk. Issue #9056 is still open.', 420, 19).pill(606, 108, 'open', C.review)],
  ]);

sheet('list-short', 'On the list: short answers',
  'A table of seven shorter threads from March to August 2026, each with a one-line outcome: a confirmed bug in ALTER SESSION RESET, an open question on standard-library exceptions, Linux 7.0 not affecting Firebird, how to list a table’s fields in Firebird 6, time comparison working as the standard says, no change for the garbage collector’s search path, and a planned error for NUL characters in SQL text.',
  'Seven shorter threads, each with its outcome. Several come from Firebird 6 testing: schemas and the shared metadata cache changed things that drivers and tools relied on, such as how to find a table by name. Others are checks against the outside world: a scheduler change in Linux 7.0 that hurt another database turned out not to matter for Firebird, and a surprising comparison of TIME WITH TIME ZONE values turned out to be what the SQL standard prescribes.',
  ['tReset', 'tStl', 'tLinux', 'tFields', 'tTz', 'tGc', 'tNul'], [
    [834, s => {
      const rows = [['ALTER SESSION RESET fails on Firebird 6', '20 March, Mark Rotteveel. The metadata cache’s own transaction was counted as open. Alex Peshkoff confirmed the bug and took it.', 'bug confirmed', C.review],
        ['Exceptions from the standard library', '31 March, Dimitry Sibiryakov. Old code catches only Firebird’s own exceptions, so others slip through. Several remedies, none chosen.', 'open', C.review],
        ['Does the Linux 7.0 scheduler change hurt?', '30 April, Attila Molnár. Firebird hardly uses spinlocks on Linux, said Alex Peshkoff.', 'not affected', C.ship],
        ['Listing a table’s fields in Firebird 6', '25 July, Dimitry Sibiryakov. Resolve the name through the search path first; Mark Rotteveel posted the query Jaybird uses.', 'answered', C.ship],
        ['Comparing TIME WITH TIME ZONE values', '12 August, Pavel Zotov. They are compared as UTC times, which surprises around midnight. It is what the SQL standard says.', 'as designed', C.plan],
        ['The garbage collector’s search path', '12 August, Artyom Abakumov. It has none; system queries must name the SYSTEM schema themselves, and they do.', 'no change', C.plan],
        ['A NUL character inside SQL text', '27 August, Alexey Mochalov. Today the rest of the statement is silently dropped. It will become a syntax error.', 'fix planned', C.prog]];
      s.cap('Seven threads, March to August 2026').a(shadow(315, 814, 280, 6) + R(20, 58, 590, 754, '#fffdf4', 2) + rows.map((_, i) => i ? line(`M38 ${66 + i * 106}H592`, 1.2, '#cfc3a8') : '').join(''));
      rows.forEach(([t, d, st, c], i) => { const y = 100 + i * 106; s.t(40, y, t, 21, { max: 400 }).pill(594, y - 20, st, c).para(40, y + 28, d, 550, 17, { c: MUT }); });
    }, 1],
  ]);

const rowTable = (s, cap, rows) => {
  s.cap(cap).a(shadow(315, 814, 280, 6) + R(20, 58, 590, 754, '#fffdf4', 2) + rows.map((_, i) => i ? line(`M38 ${66 + i * 106}H592`, 1.2, '#cfc3a8') : '').join(''));
  rows.forEach(([t, d, st, c], i) => { const y = 100 + i * 106; s.t(40, y, t, 21, { max: 400 }).pill(594, y - 20, st, c).para(40, y + 28, d, 550, 17, { c: MUT }); });
};

sheet('list-ctas', 'On the list: CREATE TABLE AS SELECT',
  'Three drawings. First, a table named orders, an arrow labelled with a CREATE TABLE AS SELECT statement, and a new table that copies its column types. Second, a note on whether the query needs parentheses. Third, a note on replication.',
  'CREATE TABLE AS SELECT, a table made from a query, arrived in the Firebird 6 snapshots in the summer of 2026, and July brought a run of threads that settled how it behaves. Pavel Zotov tested it and asked; Adriano dos Santos Fernandes answered and changed the code. The rule that came out: a column taken straight from a table keeps that column’s exact type, its declared precision and its NOT NULL flag, while any other expression gets the type the query computes. The longest of these threads, 17 messages from 2 July, was about syntax. The SQL standard wants the query in parentheses; other databases accept it bare; a recursive query worked in neither form. The fix accepts both forms. One question is open: such a table has no unique key, so replicating it fails, and the list has not agreed where a clause to switch publication on or off should go.',
  ['tCtas', 'tCtasNull', 'tCtasPrec', 'tCtasType', 'tCtasRepl'], [
    [330, s => {
      s.cap('A table made from a query').meta('Five threads, 2 to 27 July 2026 · started by Pavel Zotov');
      s.box(20, 100, 150, 70, '#4a7a9a', 'orders', 'the source table', { size: 21 }).arr(176, 135, 436, 135, '#4a3a34', 3).t(306, 122, 'CREATE TABLE copy AS (SELECT …)', 16, { ...A, c: CODE }).box(444, 100, 166, 70, '#5f8a6a', 'copy', 'the new table', { size: 21 });
      s.list(30, 212, ['A plain column keeps its exact type and precision', 'NOT NULL is kept', 'Any other expression gets the type the query computes'], 34, 19, 570);
    }],
    [264, s => s.cap('With or without parentheses?').meta('Started 2 July 2026 by Pavel Zotov · 17 messages').para(24, 108, 'The standard wants the query in parentheses; other databases accept it bare. A recursive query failed either way. Vlad Khorsun and Mark Rotteveel leaned to the standard form; the fix accepts both.', 580, 19).pill(606, 216, 'fixed, both forms accepted', C.ship)],
    [216, s => s.cap('And replication?').meta('Started 18 July 2026 by Pavel Zotov · 6 messages').para(24, 106, 'A table made this way has no unique key, so a replica stops on its first delete. A publication clause is wanted; where it goes in the syntax is not agreed.', 580, 18).pill(606, 174, 'open', C.review)],
  ]);

sheet('list-names', 'On the list: packages and names',
  'A table of seven threads from March to August 2026 about packages, reserved words and system tables, each with a one-line outcome.',
  'Seven threads about packages, names and the system tables. Package constants, new in Firebird 6, caused the longest: 25 messages on an error that asked for a statement to be prepared again, traced to a checksum that included a memory address. Two answers define behaviour users will meet: constants must come first in a package body, and a private packaged table cannot be reached through EXECUTE STATEMENT. The word GROUPS became reserved in the snapshots, as in the SQL standard; whether to relax that was left with opinions split. Dmitry Yemanov stated a principle in passing: the existing system tables are a contract with users and drivers, and columns are not removed for tidiness.',
  ['tOutdated', 'tPlace', 'tPriv', 'tGroups', 'tEmpty', 'tFlag', 'tFunc'], [
    [834, s => rowTable(s, 'Seven threads, March to August 2026', [
      ['“Statement format outdated”', '27 May, Pavel Zotov, 25 messages. A package constant’s checksum included a memory address. Fixed; one later report was left open.', 'fixed', C.ship],
      ['Where constants go in a package body', '2 June, Pavel Zotov. Before the first routine, because of a parser limit. Adriano and Alex Peshkoff: fine as it is.', 'kept', C.plan],
      ['Private tables and EXECUTE STATEMENT', '1 June, Pavel Zotov. A dynamic statement cannot reach a table private to the package. Adriano: intended.', 'as designed', C.plan],
      ['GROUPS becomes a reserved word', '4 June. Reserved in the SQL standard, but a common column name. Alex Peshkoff: keep it; Vlad Khorsun: listen to users.', 'open', C.review],
      ['Empty names are now rejected', '5 May to 6 June, Marius Popa. Firebird 6 refuses an empty character set or role name at connect. Fixed in the client.', 'answered', C.ship],
      ['RDB$PRIVATE_FLAG for ordinary tables', '25 August, Mark Rotteveel: store 0, not NULL. Adriano agreed it makes sense.', 'agreed', C.merged],
      ['Is RDB$FUNCTION_NAME still needed?', '16 March to 24 May, Mark Rotteveel. Dmitry Yemanov: system tables are a contract; the column stays.', 'stays', C.plan]]), 1],
  ]);

sheet('list-qa', 'On the list: the testing stream',
  'Three drawings. First, four plaques joined by arrows: a snapshot build, a report on the list, a fix, and a test added. Second, two plaques about reporting on the list and about recreating Firebird 6 databases. Third, a note on work still in progress.',
  'A third of the year’s threads follow one pattern. Pavel Zotov, who runs Firebird’s quality tests, takes the latest Firebird 6 snapshot, finds a crash or a wrong answer in a new feature, and posts a small script that shows it. A developer, most often Adriano dos Santos Fernandes or Alex Peshkoff, replies that it is fixed, usually within days, and Zotov adds a test. By this book’s count 47 of the 141 threads were started by him: on declared and packaged temporary tables, package constants, CREATE TABLE AS SELECT, custom aggregates and the shared metadata cache. Asked why these are not filed as issues, he said Alex Peshkoff had asked for problems in unreleased code to be reported on the list. One answer is worth knowing if you try the snapshots: Firebird 6 is not yet an alpha and its on-disk format still changes, so a database made by an older snapshot may have to be created again. Not everything was closed in its thread: Alex Peshkoff is working on a general way to refresh dependent objects when a column changes, on a branch named depend_update.',
  ['tQaCrash', 'tQaRestart', 'tQaPriv', 'tQaDep', 'tQaGtt'], [
    [300, s => {
      s.cap('From snapshot to test').meta('47 of the year’s 141 threads were started by Pavel Zotov');
      [['Snapshot', 'a new build', C.plan], ['Report', 'a small script', C.fb], ['Fix', 'often in days', '#4a7a9a'], ['Test', 'kept for good', '#5f8a6a']].forEach(([t, u, c], i) => { const x = 14 + i * 153; s.box(x, 102, 130, 66, c, t, u, { size: 20, ss: 16 }); if (i) s.arr(x - 21, 135, x - 3, 135, '#4a3a34', 3); });
      s.para(24, 212, 'Most reports concern features new in Firebird 6: temporary tables, package constants, CREATE TABLE AS SELECT, aggregates, the metadata cache.', 580, 18);
    }],
    [300, s => s.cap('Two things worth knowing').box(20, 62, 590, 104, '#8a5a40', 'Why the list and not the tracker', 'July 2026: asked why crashes are not filed as issues, Pavel Zotov said Alex Peshkoff wants problems in unreleased code reported on the list.', { size: 20, ss: 17 }).box(20, 178, 590, 104, '#4a7a9a', 'Old Firebird 6 databases', 'June 2026, Alex Peshkoff: Firebird 6 is not yet an alpha and its on-disk format still changes, so recreate databases after updating a snapshot.', { size: 20, ss: 17 })],
    [210, s => s.cap('Still in progress').meta('Shared metadata cache · 25 September 2026, Alexey Mochalov').para(24, 106, 'A function declared with TYPE OF COLUMN kept the old type after the column changed. Alex Peshkoff is working on a general answer, on the branch depend_update.', 580, 18).pill(606, 168, 'in progress', C.prog)],
  ]);

sheet('list-misc', 'On the list: seven more answers',
  'A table of seven threads from February to December 2026 about the bundled maths library, the macOS framework, gstat, a configuration setting, keys without an index, padding bytes and file growth, each with a one-line outcome.',
  'Seven more threads with something to take away. Sergey Khalyutin, building with Clang on Windows, chased a login failure into the old copy of the libtommath library that ships inside Firebird’s source; replacing it cured the fault, and Alex Peshkoff asked him for a pull request. Hamish Moffatt could not ship Firebird 5.0.4 inside a macOS application because of a linker setting; that issue, #9004, was closed on 21 August 2026. Two answers describe intended behaviour: in Firebird 6 a remote gstat checks your rights first, so it cannot read a database that is fully shut down, and the AllowUpdateOverwrite setting covers every kind of update but not DELETE. And one corrects a rumour: only foreign keys without an index are planned, not primary keys.',
  ['tTom', 'tRpath', 'i9004', 'tGstat', 'tAuo', 'tPk', 'tPad', 'i8890', 'tPip'], [
    [834, s => rowTable(s, 'Seven threads, February to December 2026', [
      ['A login failure traced to libtommath', '19 February, Sergey Khalyutin, 21 messages. The bundled copy misbehaved under Clang on Windows; the current upstream version works.', 'PR invited', C.prog],
      ['Firebird.framework on macOS', '4 August, Hamish Moffatt. A linker setting in 5.0.4 broke embedding the framework in applications. Issue #9004.', 'issue closed', C.ship],
      ['gstat and a database in full shutdown', '18 July, Pavel Zotov. Remote gstat now checks your rights first, so it must attach. Run it locally instead.', 'as designed', C.plan],
      ['What AllowUpdateOverwrite covers', '7 June, Mark Rotteveel. Vlad Khorsun: every kind of update, MERGE included, but not DELETE.', 'answered', C.ship],
      ['A primary key without an index?', '20 March, Dimitry Sibiryakov. Vlad Khorsun: not planned; the plan is only for foreign keys without an index.', 'not planned', C.plan],
      ['Stray bytes in time zone timestamps', '8 February, Mark Rotteveel. Two padding bytes were stored uninitialised. Issue #8890, closed 10 February.', 'issue closed', C.ship],
      ['How a database file grows', '1 December, Dimitry Sibiryakov, 12 messages. Space is reserved, then filled with zeroes a whole extent at a time.', 'explained', C.ship]]), 1],
  ]);

/* ---------- the developers' list, autumn ---------- */
sheet('list-tls', 'On the list: TLS for the wire',
  'Three drawings. First, two designs: in design A a TLS tunnel with a padlock runs between the remote layers of client and server; in design B a dashed line stands for a login plugin with a new encryption interface. Second, three plaques with what three developers answered. Third, the current state: a pull request that is open.',
  'On 3 December 2026 David Keith proposed standard TLS for the wire protocol, reopening a request that was closed in 2013 as not to be done. His reason: United States government projects require TLS, and rules such as FIPS 140-3 cannot be met with keys derived from an SRP login. He offered two designs. Design A puts TLS inside the remote layer, using OpenSSL 3; he had it working on Firebird 5.0.4. Design B is a login plugin plus a new, framed wire-encryption interface. Mark Rotteveel and Alex Peshkoff both leaned to A, on condition that the TLS library is loaded at run time and not linked in, and with questions about its licence. Adriano dos Santos Fernandes would rather make the remote layer itself a plugin. Jim Starkey preferred SRP for its single round trip; David Keith answered that TLS 1.3 also needs one, that he measured about 25 milliseconds per connection, and that SRP stays the default. Dimitry Sibiryakov held that the present encryption plugins with an approved cipher would do. On 11 December David Keith announced pull request #9442 for design A against master: a setting named Tls, disabled by default, XNET left as it is. No reply followed in the main thread’s 21 messages, and nothing was decided.',
  ['tTls', 'tTls2', 'tTls3', 'p9442'], [
    [330, s => {
      s.cap('Proposal: TLS for the wire protocol').meta('Started 3 December 2026 by David Keith · 21 messages in the main thread');
      s.t(24, 136, 'Design A', 22).box(130, 106, 120, 50, '#6a5a9a', 'client', '', { size: 19, mid: 1 }).box(490, 106, 120, 50, C.fb, 'server', '', { size: 19, mid: 1 });
      s.a(line('M252 131H488', 14, '#5f8a6a') + at(354, 100, .5, lock())).t(370, 180, 'TLS inside the remote layer', 18, { ...A, c: MUT });
      s.t(24, 240, 'Design B', 22).box(130, 210, 120, 50, '#6a5a9a', 'client', '', { size: 19, mid: 1 }).box(490, 210, 120, 50, C.fb, 'server', '', { size: 19, mid: 1 }).a(dash('M252 235H488', '#4a3a34', 4));
      s.t(370, 284, 'a login plugin and a new encryption interface', 18, { ...A, c: MUT, max: 470 }).t(315, 314, 'Why: United States government projects require TLS.', 18, { ...A, max: 600 });
    }],
    [280, s => {
      s.cap('What three developers answered');
      s.box(20, 62, 590, 62, '#4a7a9a', 'Mark Rotteveel', 'Prefers design A; asks about the OpenSSL licence; wants XNET kept.', { size: 20, ss: 17 }).box(20, 134, 590, 62, '#5f8a6a', 'Alex Peshkoff', 'Accepts A if the TLS libraries are loaded at run time, not linked in.', { size: 20, ss: 17 }).box(20, 206, 590, 62, '#8a5a40', 'Adriano dos Santos Fernandes', 'Would rather make the whole remote layer a plugin.', { size: 20, ss: 17 });
    }],
    [200, s => s.cap('Where it stands').para(24, 84, 'Pull request #9442 for design A was announced on 11 December 2026: a setting named Tls, off by default. No reply followed. It is not merged.', 440, 19).pill(606, 150, 'open pull request', C.review).bird(606, 28, .44, 'down', 1)],
  ]);

sheet('list-gbak', 'On the list: gbak and a 5.5',
  'Three drawings. First, two routes from gbak to the records: the normal one through the API and compiled statements, and a fast one that goes straight to the records. Second, two branch lines, master and 5.0, with dashed arrows carrying features down to a dashed circle marked 5.5 with a question mark. Third, a note on the next point releases.',
  'On 22 August 2026 Adriano dos Santos Fernandes described an experiment: when gbak runs through the Services Manager, let it read and store records through the engine’s inner layer, in batches of 1,000 records or one megabyte, and skip the statement machinery. On one table of 10 million rows without indexes, compared with master, backup took about 64 percent less time and restore about 37 percent less. Dimitry Sibiryakov and Roman Simakov drew another lesson: if skipping that machinery saves so much, its overhead burdens every application and deserves a look of its own. The work was merged on 28 September 2026 as the optional FAST_PATH mode. Asked on 21 November whether it would reach Firebird 5, its author said a backport is not in his plans. The same day F. D. Castel proposed a Firebird 5.5, cut from the 5.0 branch and carrying ten finished 6.0 features, among them DROP IF EXISTS, GREATEST and LEAST, records up to one megabyte and VARCHAR without a length. He had a trial build, and explained why it could not be a plain 5.0 update: a database that used the new features no longer works fully under 5.0. Mark Rotteveel, the only one to reply, saw no reason to release these before 6.0, and nothing was decided. On 2 November Gabriele Ciech asked when 3.0.15 would come, after a crash fix he needed was merged. Dmitry Yemanov answered that the plan said the second quarter of 2027, but that with security advisories waiting to be published it could be earlier, perhaps that same month, together with 4.0.8 and 5.0.5. On 18 December 2026 none of the three had been released.',
  ['tGbak', 'p9155', 'fast', 't55', 't3015', 'rel'], [
    [300, s => {
      s.cap('A faster path for gbak').meta('Started 22 August 2026 by Adriano dos Santos Fernandes · 9 messages');
      s.t(24, 126, 'normal', 19, { c: MUT }).t(24, 194, 'fast', 19, { c: MUT });
      [['gbak', 100, 100], ['API', 222, 84], ['statements', 328, 136], ['records', 486, 124]].forEach(([t, x, bw], i) => { s.box(x, 98, bw, 46, i === 3 ? C.fb : '#4a7a9a', t, '', { size: 19, mid: 1 }); if (i) s.arr(x - 20, 121, x - 3, 121, '#4a3a34', 3); });
      s.box(100, 166, 100, 46, '#5f8a6a', 'gbak', '', { size: 19, mid: 1 }).arr(204, 189, 482, 189, '#5f8a6a', 5).box(486, 166, 124, 46, C.fb, 'records', '', { size: 19, mid: 1 });
      s.para(24, 246, 'His test on 10 million rows: 64% less backup time, 37% less restore time. Services Manager only.', 380, 18).pill(606, 250, 'merged 28 September 2026', C.merged);
    }],
    [310, s => {
      s.cap('Proposal: a Firebird 5.5?').meta('Started 21 November 2026 by F. D. Castel · 2 messages');
      s.a(line('M150 116H590', 5, C.merged) + line('M150 190H470', 5, '#c9962c') + [0, 1, 2, 3, 4].map(i => el(200 + i * 62, 116, 7, 7, C.merged) + dash(`M${200 + i * 62} 126L${492} ${184}`, '#8a7a60', 1.8)).join('') + `<circle cx="508" cy="190" r="26" fill="#fffdf4" stroke="#8a4a2a" stroke-width="2.4" stroke-dasharray="6 5"/>`);
      s.t(24, 122, 'master (6.0)', 19).t(24, 196, '5.0 branch', 19).t(508, 197, '5.5?', 20, { ...A, c: '#8a4a2a' });
      s.para(24, 244, 'Ten finished 6.0 features, such as DROP IF EXISTS, in a 5.5; a trial build exists. The one reply saw no need for it before 6.0.', 430, 18).pill(606, 262, 'no decision', C.plan);
    }],
    [200, s => s.cap('When is 3.0.15 coming?').meta('Asked 2 November 2026 by Gabriele Ciech; answered by Dmitry Yemanov').para(24, 106, 'The plan said the second quarter of 2027. The answer: maybe sooner, perhaps that same month, with 4.0.8 and 5.0.5. On 18 December the latest were still 3.0.14, 4.0.7 and 5.0.4.', 580, 18).pill(606, 162, 'no firm date', C.plan)],
  ]);

sheet('list-engine', 'On the list: snapshots and schemas',
  'Three drawings. First, a time line with three marks: a snapshot is taken, another transaction commits later, and a reader joins the old snapshot but wrongly sees the later commit. Second, two plaques about schema follow-ups. Third, two plaques about smaller questions.',
  'Several threads dealt with the inside of the engine. On 21 October 2026 Vlad Khorsun opened a discussion of issue #9227. A transaction can join a snapshot that another transaction took earlier. Once the engine’s oldest-interesting-transaction mark had moved on, such a late joiner could see as committed a transaction that the snapshot’s owner still saw as active. His remedy: mark the first transaction when it starts, and have every transaction that shares its snapshot hold a lock that keeps the mark from moving. The cost is that applications must change. He also offered a blunter rule and asked for better ideas; Roman Simakov had one question, and the thread ended there. The issue itself was closed on 24 November 2026. Schemas raised two follow-ups from Dimitry Sibiryakov. He compiled what PostgreSQL and MS SQL offer as INFORMATION_SCHEMA and asked for a check against the SQL standard, which Mark Rotteveel offered to do. And he asked why isql’s SHOW commands list same-named objects from every schema, even outside the search path; nobody replied. He also found that Firebird 6 moved the flag in the header page that tells a file’s byte order, so a tool cannot read the format version of an unknown file. Alex Peshkoff suggested moving it back; Dmitry Yemanov doubted the header should become a permanent contract, and it was left open. Last, Mark Rotteveel asked whether the new monitoring tables for local temporary tables take a full monitoring snapshot. Adriano dos Santos Fernandes confirmed it: they cover such tables across all connections. The Java driver will therefore query them only on request.',
  ['tSnap', 'i9227', 'tInfo', 'tShow', 'tOds', 'tMon'], [
    [310, s => {
      s.cap('Shared snapshot, issue #9227').meta('Started 21 October 2026 by Vlad Khorsun · 4 messages');
      s.a(line('M40 150H590', 4, '#6b5a50') + line('M150 122V178', 5, C.merged) + el(340, 150, 9, 9, C.red) + el(500, 150, 9, 9, '#6a5a9a') + `<path d="M500 138C450 96 220 96 156 134" fill="none" stroke="${tone('#6a5a9a')}" stroke-width="2.4" stroke-dasharray="7 6"/>`);
      s.t(150, 200, 'snapshot taken', 18, A).t(340, 182, 'a later commit', 18, { ...A, c: C.red }).t(500, 182, 'reader joins', 18, A).t(500, 202, 'the old snapshot', 18, A).t(590, 132, 'time', 16, { a: 'end', c: MUT });
      s.para(24, 244, 'The reader should see the data as of the snapshot, but it also saw the later commit. Proposed: a lock that holds the engine’s oldest-transaction mark.', 400, 18).pill(606, 262, 'closed 24 November', C.ship);
    }],
    [270, s => s.cap('Schemas: two follow-ups').box(20, 62, 590, 92, '#4a7a9a', 'Standard INFORMATION_SCHEMA', '4 October, Dimitry Sibiryakov compared PostgreSQL and MS SQL. Mark Rotteveel offered to check it against the standard.', { size: 20, ss: 17 }).box(20, 164, 590, 92, '#6a5a9a', 'ISQL SHOW command and schemas', '15 October, Dimitry Sibiryakov: SHOW lists same-named objects from every schema, even outside the search path. No reply.', { size: 20, ss: 17 })],
    [230, s => s.cap('Two smaller questions').box(20, 62, 590, 72, '#8a5a40', 'Reading the format version from the header page', '8 November: Firebird 6 moved the byte-order flag. No decision.', { size: 20, ss: 17 }).box(20, 144, 590, 72, '#5f8a6a', 'Monitoring local temporary tables', '14 November: a full monitoring snapshot? Yes, said Adriano.', { size: 20, ss: 17 })],
  ]);

sheet('list-security', 'On the list: security',
  'Three drawings. First, a security advisory form with the fields Affected and Patched, and arrows to four branch labels: 3.0, 4.0, 5.0 and master. Second, a note about an opt-in vulnerability scanner. Third, a note on how many threads this book read, with the official Firebird logo beside it.',
  'Security shaped the end of the year. On 9 December 2026 Alex Peshkoff asked the authors of accepted security advisories to fill in two fields on the assumption that each fix will be in the next set of point releases: affected up to 3.0.14, 4.0.7 and 5.0.4, patched from 3.0.15, 4.0.8, 5.0.5 and 6.0.0. Dmitry Yemanov objected that authors do not decide which versions get a fix, and would list only 6.0.0 until a fix has been carried back. They agreed for fixes already merged; for accepted advisories not yet reviewed, his reservation stood. The exchange shows a batch of security fixes heading for all three maintained versions. On 13 October Marius Popa pointed the list to an opt-in vulnerability scanning service for open-source projects. Pavel Zotov asked whether Firebird had been scanned; it has not, because maintainers must sign up. Mark Rotteveel thought it a good idea, but only if the core developers agree, since it would at first produce many findings and much work, and one of them should make the request. No core developer replied. A note on coverage: the list had 141 threads active in 2026, up to 11 December. All of them were read for this book, and its fourteen list pages retell 77. The others are mostly single bug reports and questions about the source code.',
  ['tAdv', 'tOss', 't3015', 'list'], [
    [290, s => {
      s.cap('Fields in security advisories').meta('Started 9 December 2026 by Alex Peshkoff · 4 messages');
      s.a(shadow(120, 236, 90, 4) + R(30, 92, 180, 140, '#fffdf4', 3) + line('M46 150H194M46 196H194', 1.6, '#8a7a60'));
      s.t(46, 122, 'Advisory', 20).t(46, 172, 'Affected: ?', 18, { c: CODE }).t(46, 218, 'Patched: ?', 18, { c: CODE });
      ['3.0', '4.0', '5.0', 'master'].forEach((b, i) => s.arr(214, 162, 262, 106 + i * 36, '#4a3a34', 2.6).tag(268, 92 + i * 36, 84, b, i === 3 ? C.merged : '#c9962c', { h: 28, size: 17 }));
      s.para(372, 110, 'Asked of authors: patched from 3.0.15, 4.0.8, 5.0.5 and 6.0.0. Agreed for fixes already merged; open for the rest.', 236, 18);
      s.pill(606, 250, 'partly agreed', C.review);
    }],
    [240, s => s.cap('An opt-in vulnerability scanner').meta('Started 13 October 2026 by Marius Popa · 5 messages').para(24, 108, 'A pointer to a scanning service that open-source projects can sign up for. Firebird has not been scanned: the maintainers must opt in. The reply: a good idea if the core developers agree, and one of them should send the request.', 580, 19).pill(606, 196, 'open', C.review)],
    [280, s => s.cap('What this book read').para(24, 84, 'The list had 141 threads active in 2026, up to 11 December. All were read for this book, and 77 are retold. The rest are mostly single bug reports and questions about the source code.', 400, 19).bird(456, 64, .7, 'hold')],
  ]);

sheet('glance', 'At a glance',
  'A table of the four versions. Firebird 3.0: first released 19 April 2016, latest 3.0.14. Firebird 4.0: 1 June 2021, latest 4.0.7. Firebird 5.0: 11 January 2024, latest 5.0.4. Firebird 6.0: not released, alpha in progress. Each row names the version’s headline features. Below, a list of where to look next.',
  'Four versions on one page. The latest point releases of Firebird 3, 4 and 5 all date from 17 April 2026. The roadmap schedules 5.0.5 for the fourth quarter of 2026 and 3.0.15 and 4.0.8 for the second quarter of 2027, though the developers have said they may arrive sooner. Firebird 6.0 has no release yet: its alpha is in progress, with the beta planned for the second quarter of 2027 and the final release for the fourth.',
  ['rel', 'road', 'rn3', 'rn4', 'rn5', 'book1', 'book2'], [
    [560, s => {
      const rows = [['3.0', '19 April 2016', '3.0.14', 'One server program, SRP login, wire encryption, packages, window functions', '#4a7a9a'], ['4.0', '1 June 2021', '4.0.7', 'Replication, time zones, INT128 and DECFLOAT, timeouts, 63-character names', '#5f8a6a'], ['5.0', '11 January 2024', '5.0.4', 'Parallel backup, restore, sweep and indexing; partial indexes; the profiler', '#c9962c'], ['6.0', 'not released', 'alpha in progress', 'Merged so far: schemas, tablespaces, shared metadata cache, local temporary tables', C.fb]];
      s.cap('The four versions on 18 December 2026').a(shadow(315, 540, 280, 6) + R(20, 58, 590, 480, '#fffdf4', 2) + line('M38 104H592', 2, '#8a7a60') + rows.map((r, i) => line(`M38 ${208 + i * 104}H592`, 1.2, '#cfc3a8') + at(40, 120 + i * 104, 1, db(58, 62, r[4]))).join(''));
      s.t(120, 94, 'First release', 19, { c: '#8a4a2a' }).t(330, 94, 'Latest', 19, { c: '#8a4a2a' });
      rows.forEach(([v, d, l, hl], i) => { const y = 142 + i * 104; s.t(69, y + 26, v, 22, { ...A, c: '#fff' }).t(120, y, d, 22).t(330, y, l, 22); wrap(hl, 17, 460).forEach((ln, j) => s.t(120, y + 28 + j * 20, ln, 17, { c: MUT })); });
    }, 1],
    [262, s => s.cap('Where to look next').list(24, 80, ['The release notes: one book for each version', 'The roadmap: every Firebird 6 item and its state', 'firebird-devel: where designs are argued out'], 40, 20, 420).bird(496, 92, .52, 'up')],
  ]);

require('./stats-pages.js')('engine', { page, SRC, pages });
// page frame: paper, title, number
pages.forEach((pg, i) => {
  if (i < 2) return;
  pg.title = K.tr(pg.title); const n = i - 1; let s = K.titleMax(pg.title); while (K.width(pg.title, s, K.brush) > 610) s--;
  pg.art = `<rect width="700" height="980" fill="#fffdf7"/><text class="brush" x="350" y="64" font-size="${s}" text-anchor="middle" fill="#a32418">${K.esc(pg.title)}</text>` + pg.art +
    T(n % 2 ? 665 : 35, 958, String(n).padStart(2, '0'), 24, { a: n % 2 ? 'end' : 'start', c: '#c2410c' });
});
module.exports = { pages, warnings: K.warnings, meta };
