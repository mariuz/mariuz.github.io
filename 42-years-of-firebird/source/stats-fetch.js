// Reads the GitHub numbers used by stats-pages.js and writes stats-data.json. Needs the gh command, signed in.
// Run: node stats-fetch.js   (about five minutes: the search API allows 30 requests a minute)
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const gh = a => { try { return execFileSync('gh', ['api', ...a], { encoding: 'utf8', maxBuffer: 1e8 }); } catch (e) { throw new Error((e.stderr || e.message).slice(0, 200)); } };
// the number of items a list has: one per page, so the last page number is the count
const count = p => { const h = gh(['-i', p]), m = h.match(/[?&]page=(\d+)>; rel="last"/); return m ? +m[1] : JSON.parse(h.slice(h.indexOf('\n[')).trim()).length; };
const search = q => +gh(['-X', 'GET', 'search/issues', '-f', 'q=' + q, '-f', 'per_page=1', '--jq', '.total_count']);
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const YEAR = 2026, REPOS = ['FirebirdSQL/firebird', 'postgres/postgres', 'FirebirdSQL/jaybird', 'FirebirdSQL/NETProvider', 'FirebirdSQL/python3-driver', 'FirebirdSQL/php-firebird', 'FirebirdSQL/firebird-odbc-driver', 'FirebirdSQL/fbx', 'hgourvest/node-firebird', 'asfernandes/node-firebird-drivers', 'fernandobatels/rsfbclient', 'mariuz/perl-dbd-firebird', 'nakagami/firebirdsql', 'asfernandes/fb-cpp', 'MrSpockDe/laravel-firebird', 'madorin/fibplus', 'MWASoftware/ibx4lazarus', 'rowland/fb', 'nakagami/firebirdex', 'mariuz/cl-firebird', 'mariuz/fire-crab', 'nakagami/pyfirebirdsql'];
// commits month by month: a repository, or repository@branch
const MONTHLY = ['FirebirdSQL/firebird', 'postgres/postgres', 'mariuz/fire-crab', 'FirebirdSQL/firebird@v5.0-release', 'FirebirdSQL/firebird@v4.0-release', 'FirebirdSQL/firebird@B3_0_Release'];
// all the years of one repository: commits year by year, and counts over its whole life
const HISTORY = ['FirebirdSQL/NETProvider'];
const repos = {}, monthly = {}, history = {};
for (const r of REPOS) {
  const j = JSON.parse(gh(['repos/' + r]));
  repos[r] = { stars: j.stargazers_count, forks: j.forks_count, watchers: j.subscribers_count, commits: count(`repos/${r}/commits?per_page=1`),
    commits2026: count(`repos/${r}/commits?per_page=1&since=${YEAR}-01-01T00:00:00Z&until=${YEAR + 1}-01-01T00:00:00Z`), contributors: count(`repos/${r}/contributors?per_page=1&anon=1`),
    releases2026: +gh([`repos/${r}/releases?per_page=100`, '--jq', `[.[]|select(.published_at>="${YEAR}-01-01")]|length`]) };
  for (const [k, q] of [['openIssues', 'is:issue is:open'], ['openPRs', 'is:pr is:open'], ['issues2026', `is:issue created:${YEAR}-01-01..${YEAR}-12-31`], ['merged2026', `is:pr is:merged merged:${YEAR}-01-01..${YEAR}-12-31`]]) { repos[r][k] = search(`repo:${r} ${q}`); sleep(2200); }
  repos[r].branch = j.default_branch; repos[r].created = j.created_at.slice(0, 10); console.log(r, JSON.stringify(repos[r]));
}
for (const spec of MONTHLY) {
  const [r, sha] = spec.split('@'), b = sha ? '&sha=' + sha : '', mm = i => String(i).padStart(2, '0');
  monthly[spec] = { months: Array.from({ length: 12 }, (_, i) => count(`repos/${r}/commits?per_page=1&since=${YEAR}-${mm(i + 1)}-01T00:00:00Z&until=${i === 11 ? YEAR + 1 : YEAR}-${mm(i === 11 ? 1 : i + 2)}-01T00:00:00Z${b}`)),
    total: count(`repos/${r}/commits?per_page=1${b}`), head: gh([`repos/${r}/commits/${sha || 'HEAD'}`, '--jq', '.sha[0:8]']).trim() };
  console.log(spec, JSON.stringify(monthly[spec]));
}
for (const r of HISTORY) {
  const first = gh([`repos/${r}/commits?per_page=1&page=${repos[r].commits}`, '--jq', '.[0].commit.author.date']).slice(0, 10), from = +first.slice(0, 4);
  history[r] = { from, years: Array.from({ length: YEAR - from + 1 }, (_, i) => count(`repos/${r}/commits?per_page=1&since=${from + i}-01-01T00:00:00Z&until=${from + i + 1}-01-01T00:00:00Z`)), first,
    issuesAll: search(`repo:${r} is:issue`), prsAll: search(`repo:${r} is:pr`), mergedAll: search(`repo:${r} is:pr is:merged`), releasesAll: count(`repos/${r}/releases?per_page=1`), tags: count(`repos/${r}/tags?per_page=1`) };
  console.log(r, JSON.stringify(history[r]));
}
fs.writeFileSync(path.join(__dirname, 'stats-data.json'), JSON.stringify({ read: new Date().toISOString().slice(0, 10), repos, monthly, history }, null, 1) + '\n');
