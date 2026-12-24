// A "GitHub in numbers" spread for drivers, engine (3 to 6), standard (vs PostgreSQL), rust and dotnet (whose own numbers page counts only the year).
// The numbers are in stats-data.json, written by stats-fetch.js from the GitHub API on the date in its "read" field.
// Use: require('./stats-pages.js')('engine', { page, SRC, pages }) after the book's last page; the two pages are placed as a spread before the last two pages.
const { K, X, W, scene, tints } = require('./rust-kit.js'), { P, wash } = K;
// a page of stacked panels, as in rust.js: [[height, draw(scene, height), paper?], ...]; heights and gaps must fill 834
const sheetFor = (page, pages) => (slug, title, alt, text, src, panels) => page(slug, title, alt, text, src, () => {
  const sum = panels.reduce((n, q) => n + q[0], 0) + 12 * (panels.length - 1);
  if (sum !== 834) K.warnings.push(`${slug}: panels fill ${sum}, not 834`);
  const [bg, ws] = tints[pages.length % tints.length]; let y = 92;
  return panels.map(([h, f, paper], i) => {
    const out = P(X, y, W, h, paper || i % 2 ? '#f4efe2' : bg, () => { const s = scene(h); s.a(wash(315, h / 2, 290, h * .36, paper || i % 2 ? '#e6dcc0' : ws, .5)); f(s, h); return s.out(); });
    y += h + 12; return out;
  }).join('');
});
const D = require('./stats-data.json'), R = D.repos, M = D.monthly;
const n = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const sum = a => a.reduce((x, y) => x + y, 0);
const gh = r => 'https://github.com/' + r;
const months = (key, from = 0) => M[key].months.map((v, i) => [MONTHS[i], v, i === 11 ? `${n(v)}, to the 20th` : n(v)]).slice(from);
const DAY = '20 December 2026', C = { fb: '#c9502c', pg: '#4a6fa5', teal: '#3f8a8a', gold: '#c9962c', grey: '#8a8078', rust: '#b5522c' };

const books = {
  engine({ sheet, SRC }) {
    const f = R['FirebirdSQL/firebird'], br = [['master, Firebird 6', 'FirebirdSQL/firebird', C.fb], ['v5.0-release', 'FirebirdSQL/firebird@v5.0-release', C.gold], ['v4.0-release', 'FirebirdSQL/firebird@v4.0-release', C.teal], ['B3_0_Release', 'FirebirdSQL/firebird@B3_0_Release', C.grey]].map(([l, k, c]) => [l, sum(M[k].months), n(sum(M[k].months)), c]);
    Object.assign(SRC, {
      ghrepo: ['FirebirdSQL/firebird (GitHub)', gh('FirebirdSQL/firebird')], ghcommits: ['Commits on master (GitHub)', gh('FirebirdSQL/firebird/commits/master')],
      ghpulse: ['Contributors graph (GitHub)', gh('FirebirdSQL/firebird/graphs/contributors')], ghissues: ['Issues (GitHub)', gh('FirebirdSQL/firebird/issues')], ghpulls: ['Pull requests (GitHub)', gh('FirebirdSQL/firebird/pulls')],
      ghbranches: ['Branches (GitHub)', gh('FirebirdSQL/firebird/branches')], ghreleases: ['Releases (GitHub)', gh('FirebirdSQL/firebird/releases')],
    });
    sheet('gh-numbers', 'On GitHub: the numbers',
      `Two drawings. First, a table of counts for the repository FirebirdSQL/firebird on ${DAY}: ${n(f.stars)} stars, ${n(f.forks)} forks, ${n(f.watchers)} watchers, ${n(f.commits)} commits on master, ${n(f.contributors)} contributors, ${n(f.openIssues)} open issues and ${n(f.openPRs)} open pull requests. Second, a bar chart of commits dated in 2026 on four branches: ${br.map(b => `${b[0]} ${b[2]}`).join(', ')}.`,
      `The four versions in this book live as four branches of one repository, FirebirdSQL/firebird. Counted through the GitHub API on ${DAY}: master, which will become Firebird 6, holds ${n(f.commits)} commits, and ${n(f.commits2026)} of them are dated in 2026. The maintenance branches kept moving too: ${br[1][2]} commits for Firebird 5, ${br[2][2]} for Firebird 4 and ${br[3][2]} for Firebird 3. During the year ${n(f.issues2026)} issues were opened and ${n(f.merged2026)} pull requests merged. The open-issue count is large because the tracker carries the history moved over from JIRA in 2021. GitHub counts contributors by the e-mail addresses on commits, so the number is approximate.`,
      ['ghrepo', 'ghcommits', 'ghpulse', 'ghissues', 'ghpulls', 'ghbranches', 'ghreleases'], [
        [506, s => s.cap(`FirebirdSQL/firebird, counted on ${DAY}`).grid(15, 62, 600, [0, 330], ['What', 'Count'], [
          ['Stars, forks, watchers', `${n(f.stars)}, ${n(f.forks)}, ${n(f.watchers)}`],
          ['Commits on master', n(f.commits)],
          ['Of them dated in 2026', n(f.commits2026)],
          ['Contributors, as GitHub counts them', n(f.contributors)],
          ['Issues open today', n(f.openIssues)],
          ['Issues opened in 2026', n(f.issues2026)],
          ['Pull requests open today', n(f.openPRs)],
          ['Pull requests merged in 2026', n(f.merged2026)],
          ['Releases published in 2026', n(f.releases2026)]], { size: 19, pad: 11 })],
        [316, s => s.cap('Commits dated in 2026, branch by branch').bars(24, 76, br, { lw: 200, bw: 300, step: 50, size: 20, bh: 22 }).t(24, 290, 'Each branch is counted on its own; a fix often lands on several.', 17, { c: '#6b5a50', max: 580 }), 1],
      ]);
    sheet('gh-year', 'On GitHub: 2026, month by month',
      `Two bar charts of commits for each month of 2026. On master: ${M['FirebirdSQL/firebird'].months.join(', ')}. On the Firebird 5 branch, v5.0-release: ${M['FirebirdSQL/firebird@v5.0-release'].months.join(', ')}. December is counted to the 20th.`,
      `The same year, month by month. Master had its busiest month in February and never fell below fifty commits. The Firebird 5 branch, v5.0-release, grew busier towards the end of the year. Both charts use the same scale, so the bars can be compared. A commit is placed in the month of its date as GitHub reports it; December runs to the 20th.`,
      ['ghcommits', 'ghbranches'], [
        [411, s => s.cap('Commits on master').bars(24, 62, months('FirebirdSQL/firebird'), { lw: 120, bw: 360, max: 130, step: 28, size: 18, bh: 16, c: C.fb })],
        [411, s => s.cap('Commits on v5.0-release').bars(24, 62, months('FirebirdSQL/firebird@v5.0-release'), { lw: 120, bw: 360, max: 130, step: 28, size: 18, bh: 16, c: C.gold }), 1],
      ]);
  },

  standard({ sheet, SRC }) {
    const f = R['FirebirdSQL/firebird'], p = R['postgres/postgres'];
    Object.assign(SRC, {
      ghfb: ['FirebirdSQL/firebird (GitHub)', gh('FirebirdSQL/firebird')], ghpg: ['postgres/postgres, a mirror (GitHub)', gh('postgres/postgres')],
      ghfbc: ['Firebird: commits on master (GitHub)', gh('FirebirdSQL/firebird/commits/master')], ghpgc: ['PostgreSQL: commits on master (GitHub)', gh('postgres/postgres/commits/master')],
      ghfbi: ['Firebird: issues (GitHub)', gh('FirebirdSQL/firebird/issues')], ghfbp: ['Firebird: pull requests (GitHub)', gh('FirebirdSQL/firebird/pulls')],
      pgpatch: ['PostgreSQL wiki: Submitting a Patch', 'https://wiki.postgresql.org/wiki/Submitting_a_Patch'],
    });
    sheet('gh-numbers', 'On GitHub: the numbers',
      `A table with two columns, Firebird and PostgreSQL, counted on ${DAY}. Stars: ${n(f.stars)} and ${n(p.stars)}. Forks: ${n(f.forks)} and ${n(p.forks)}. Watchers: ${n(f.watchers)} and ${n(p.watchers)}. Commits on master: ${n(f.commits)} and ${n(p.commits)}. Commits dated in 2026: ${n(f.commits2026)} and ${n(p.commits2026)}. Firebird has ${n(f.openIssues)} open issues and ${n(f.openPRs)} open pull requests on GitHub; PostgreSQL uses neither.`,
      `Both engines can be read on GitHub, but they use it differently. Firebird develops there: issues, pull requests and releases are all in FirebirdSQL/firebird. For PostgreSQL the GitHub repository is only a mirror of the project’s own Git server; its description says pull requests are not used, and patches go through the mailing lists. So stars and forks can be compared, and so can commits, but issue and pull request counts exist for Firebird only. Counted through the GitHub API on ${DAY}. PostgreSQL made about three times as many commits in 2026, and has about fifteen times the stars.`,
      ['ghfb', 'ghpg', 'ghfbc', 'ghpgc', 'ghfbi', 'ghfbp', 'pgpatch'], [
        [598, s => s.cap(`Two repositories, counted on ${DAY}`).grid(15, 62, 600, [0, 196, 398], ['', 'Firebird', 'PostgreSQL'], [
          ['Repository', 'FirebirdSQL/firebird', 'postgres/postgres'],
          ['What it is', 'where the work happens', 'a mirror of git.postgresql.org'],
          ['On GitHub since', '16 March 2016', '21 September 2010'],
          ['Stars', n(f.stars), n(p.stars)],
          ['Forks', n(f.forks), n(p.forks)],
          ['Watchers', n(f.watchers), n(p.watchers)],
          ['Commits on master', n(f.commits), n(p.commits)],
          ['Dated in 2026', n(f.commits2026), n(p.commits2026)],
          ['Issues', `${n(f.openIssues)} open; ${n(f.issues2026)} opened in 2026`, 'not used: mailing lists'],
          ['Pull requests', `${n(f.openPRs)} open; ${n(f.merged2026)} merged in 2026`, 'not used: patches by e-mail']], { size: 18, pad: 10 })],
        [224, s => s.cap('Commits dated in 2026').bars(24, 80, [['Firebird', f.commits2026, n(f.commits2026), C.fb], ['PostgreSQL', p.commits2026, n(p.commits2026), C.pg]], { lw: 130, bw: 380, step: 56, size: 21, bh: 24 }), 1],
      ]);
    sheet('gh-year', 'On GitHub: 2026, month by month',
      `Two bar charts of commits on master for each month of 2026, drawn to the same scale. Firebird: ${M['FirebirdSQL/firebird'].months.join(', ')}. PostgreSQL: ${M['postgres/postgres'].months.join(', ')}. December is counted to the 20th.`,
      `Month by month, on one scale. PostgreSQL is busiest in March and April, and again in November. Firebird moves more evenly, at around ninety commits a month. A commit is placed in the month of its date as GitHub reports it; December runs to the 20th.`,
      ['ghfbc', 'ghpgc'], [
        [411, s => s.cap('Firebird: commits on master').bars(24, 62, months('FirebirdSQL/firebird'), { lw: 120, bw: 360, max: 416, step: 28, size: 18, bh: 16, c: C.fb })],
        [411, s => s.cap('PostgreSQL: commits on master').bars(24, 62, months('postgres/postgres'), { lw: 120, bw: 360, max: 416, step: 28, size: 18, bh: 16, c: C.pg }), 1],
      ]);
  },

  rust({ sheet, SRC }) {
    // This book is re-read more often than the others, so it has its own day.
    const DAY = '24 December 2026', upTo = rows => rows.map(([m, v, t]) => [m, v, t.replace('to the 20th', 'to the 24th')]);
    const c = R['mariuz/fire-crab'];
    // Firebird recounted for this book on 24 December 2026; the shared figures of the other books stay as they are.
    const f = { ...R['FirebirdSQL/firebird'], commits: 60296, commits2026: 1092, stars: 1493, contributors: 126 };
    const fbMonths = () => upTo(months('FirebirdSQL/firebird')).map((row, i, a) => i === a.length - 1 ? [row[0], 106, '106, to the 24th'] : row);
    Object.assign(SRC, {
      ghfc: ['mariuz/fire-crab (GitHub)', gh('mariuz/fire-crab')], ghfcc: ['fire-crab: commits on master (GitHub)', gh('mariuz/fire-crab/commits/master')], ghfcr: ['fire-crab: releases (GitHub)', gh('mariuz/fire-crab/releases')],
      ghfb: ['FirebirdSQL/firebird (GitHub)', gh('FirebirdSQL/firebird')], ghfbc: ['Firebird: commits on master (GitHub)', gh('FirebirdSQL/firebird/commits/master')],
    });
    sheet('gh-numbers', 'On GitHub: the numbers',
      `Two drawings. First, a table of counts for the repository mariuz/fire-crab on ${DAY}: created on 21 July 2026, ${n(c.commits)} commits on master, ${n(c.releases2026)} releases, ${n(c.contributors)} contributor, ${n(c.stars)} stars, no forks, no open issues. Second, a bar chart of commits per month from July to December 2026: ${M['mariuz/fire-crab'].months.slice(6).join(', ')}.`,
      `fire-crab is five months old, and its numbers show it. The repository was created on 21 July 2026 and holds ${n(c.commits)} commits, all of them from this year and all from one contributor account. The first three months carry most of them; October and November are quiet, and December picks up again. It has ${n(c.stars)} stars and no forks, no issue has been opened and no pull request merged: so far this is one person’s project, not yet a community. Counted through the GitHub API on ${DAY}.`,
      ['ghfc', 'ghfcc', 'ghfcr'], [
        [470, s => s.cap(`mariuz/fire-crab, counted on ${DAY}`).grid(15, 62, 600, [0, 330], ['What', 'Count'], [
          ['Repository created', '21 July 2026'],
          ['Commits on master', n(c.commits)],
          ['Contributors, as GitHub counts them', n(c.contributors)],
          ['Releases published', n(c.releases2026)],
          ['Stars, forks, watchers', `${n(c.stars)}, ${n(c.forks)}, ${n(c.watchers)}`],
          ['Issues opened', n(c.issues2026)],
          ['Pull requests merged', n(c.merged2026)]], { size: 19, pad: 12 })],
        [352, s => s.cap('Commits on master, month by month').bars(24, 78, upTo(months('mariuz/fire-crab', 6)), { lw: 130, bw: 360, step: 42, size: 20, bh: 22, c: C.rust }), 1],
      ]);
    sheet('gh-engine', 'On GitHub: beside the engine',
      `Two drawings. First, a table comparing fire-crab with FirebirdSQL/firebird: commits dated in 2026, ${n(c.commits2026)} and ${n(f.commits2026)}; all commits, ${n(c.commits)} and ${n(f.commits)}; contributors, ${n(c.contributors)} and ${n(f.contributors)}; stars, ${n(c.stars)} and ${n(f.stars)}. Second, a bar chart of commits on Firebird’s master for each month of 2026: ${M['FirebirdSQL/firebird'].months.join(', ')}.`,
      `The engine that fire-crab follows did not stand still. FirebirdSQL/firebird received ${n(f.commits2026)} commits on master in 2026, from a repository with ${n(f.contributors)} contributors and ten years on GitHub. fire-crab made more commits in five months than the engine did in twelve, but the two counts measure different work: many small converted pieces checked one at a time, against changes to a mature engine. Every commit on Firebird’s master is also something the conversion has to follow. Counted through the GitHub API on ${DAY}.`,
      ['ghfc', 'ghfb', 'ghfbc'], [
        [352, s => s.cap(`Side by side, counted on ${DAY}`).grid(15, 62, 600, [0, 226, 390], ['', 'fire-crab', 'Firebird'], [
          ['Repository', 'mariuz/fire-crab', 'FirebirdSQL/firebird'],
          ['On GitHub since', '21 July 2026', '16 March 2016'],
          ['Commits dated in 2026', n(c.commits2026), n(f.commits2026)],
          ['All commits on master', n(c.commits), n(f.commits)],
          ['Contributors', n(c.contributors), n(f.contributors)],
          ['Stars', n(c.stars), n(f.stars)]], { size: 18, pad: 10 })],
        [470, s => s.cap('Firebird: commits on master in 2026').bars(24, 66, fbMonths(), { lw: 120, bw: 360, step: 32, size: 19, bh: 18, c: C.fb }), 1],
      ]);
  },

  dotnet({ sheet, SRC }) {
    const r = 'FirebirdSQL/NETProvider', d = R[r], h = D.history[r], last = h.from + h.years.length - 1;
    const off = [['NETProvider', r, C.fb], ['jaybird', 'FirebirdSQL/jaybird', C.gold], ['firebird-odbc-driver', 'FirebirdSQL/firebird-odbc-driver', C.gold], ['php-firebird', 'FirebirdSQL/php-firebird', C.gold], ['python3-driver', 'FirebirdSQL/python3-driver', C.gold], ['fbx', 'FirebirdSQL/fbx', C.gold]];
    Object.assign(SRC, {
      ghnet: ['FirebirdSQL/NETProvider (GitHub)', gh(r)], ghnetc: ['Commits on master (GitHub)', gh(r + '/commits/master')], ghnetg: ['Contributors graph (GitHub)', gh(r + '/graphs/contributors')],
      ghneti: ['Issues, open and closed (GitHub)', gh(r + '/issues?q=is%3Aissue')], ghnetp: ['Pull requests, open and closed (GitHub)', gh(r + '/pulls?q=is%3Apr')], ghnetr: ['Releases (GitHub)', gh(r + '/releases')], ghnett: ['Tags (GitHub)', gh(r + '/tags')],
      ghnet1: ['The first commit, 18 December 2006 (GitHub)', gh(r + '/commit/42793a98')],
    });
    off.slice(1).forEach(([l, k], i) => { SRC['ghoff' + i] = [k + ' (GitHub)', gh(k)]; });
    sheet('gh-numbers', 'On GitHub: the numbers',
      `Two drawings. First, a table of counts for the repository FirebirdSQL/NETProvider on ${DAY}: on GitHub since 24 August 2017, first commit dated 18 December 2006, ${n(d.commits)} commits on master, ${n(d.contributors)} contributors, ${n(d.stars)} stars, ${n(d.forks)} forks, ${n(d.watchers)} watchers, ${n(h.issuesAll)} issues of which ${n(d.openIssues)} are open, ${n(h.prsAll)} pull requests of which ${n(h.mergedAll)} were merged, ${n(h.releasesAll)} releases and ${n(h.tags)} tags. Second, a bar chart of stars for the six drivers kept by the Firebird project: ${off.map(([l, k]) => `${l} ${n(R[k].stars)}`).join(', ')}.`,
      `An earlier page counted the year; this one counts the whole repository, through the GitHub API on ${DAY}. FirebirdSQL/NETProvider holds ${n(d.commits)} commits on master, and GitHub finds ${n(d.contributors)} contributors among them, going by the e-mail addresses on commits, so the number is approximate. Over the years ${n(h.issuesAll)} issues were filed and ${n(d.openIssues)} are open. Pull requests are far fewer: ${n(h.prsAll)} in all, ${n(h.mergedAll)} of them merged. More than half of those merges, ${n(d.merged2026)}, happened in 2026. There are ${n(h.releasesAll)} releases on GitHub and ${n(h.tags)} tags. Among the six drivers kept by the Firebird project this one has the most stars. Stars are a rough sign of how many people have noticed a project, not of how many use it: a package installed from NuGet is rarely starred.`,
      ['ghnet', 'ghnetc', 'ghnetg', 'ghneti', 'ghnetp', 'ghnetr', 'ghnett', 'ghnet1', ...off.slice(1).map((_, i) => 'ghoff' + i)], [
        [470, s => s.cap(`FirebirdSQL/NETProvider, counted on ${DAY}`).grid(15, 62, 600, [0, 330], ['What', 'Count'], [
          ['On GitHub since', '24 August 2017'],
          ['First commit in its history', '18 December 2006'],
          ['Commits on master', n(d.commits)],
          ['Contributors, as GitHub counts them', n(d.contributors)],
          ['Stars, forks, watchers', `${n(d.stars)}, ${n(d.forks)}, ${n(d.watchers)}`],
          ['Issues: all, and open today', `${n(h.issuesAll)} and ${n(d.openIssues)}`],
          ['Pull requests: all, and merged', `${n(h.prsAll)} and ${n(h.mergedAll)}`],
          ['Releases and tags', `${n(h.releasesAll)} and ${n(h.tags)}`]], { size: 19, pad: 11 })],
        [352, s => s.cap('Stars: the six official Firebird drivers').bars(24, 78, off.map(([l, k, c]) => [l, R[k].stars, n(R[k].stars), c]), { lw: 210, bw: 300, step: 42, size: 20, bh: 22 }), 1],
      ]);
    sheet('gh-years', 'On GitHub: twenty years of commits',
      `A bar chart of commits on master for each year from ${h.from} to ${last}: ` + h.years.map((v, i) => `${h.from + i}, ${n(v)}`).join('; ') + `. ${last} is counted to 20 December.`,
      `The repository came to GitHub in August 2017, and it brought its history along. The oldest commit is dated 18 December 2006 and records the import of the sources into a Subversion repository; what came before that date is not in this history. Twenty-one calendar years are drawn here. The busiest were 2015 and 2016, with ${n(h.years[9])} and ${n(h.years[10])} commits. Since 2023 no year has reached fifty, and 2026, with ${n(h.years[20])}, is the busiest of the last four. A commit is placed in the year of its date as GitHub reports it; 2026 runs to 20 December.`,
      ['ghnetc', 'ghnet1', 'ghnetg'], [
        [834, s => s.cap('Commits on master, year by year').bars(24, 60, h.years.map((v, i) => [String(h.from + i), v, i === h.years.length - 1 ? `${n(v)}, to 20 December` : n(v), i === h.years.length - 1 ? C.fb : h.from + i < 2017 ? C.grey : C.teal]), { lw: 70, bw: 380, step: 34.5, size: 18, bh: 18 }).t(24, 812, 'grey: before the repository was on GitHub · teal: on GitHub · red: 2026', 16, { c: '#6b5a50', max: 580 })],
      ]);
  },

  drivers({ sheet, SRC }) {
    const list = [['Java', 'FirebirdSQL/jaybird', 1], ['.NET', 'FirebirdSQL/NETProvider', 1], ['Python', 'FirebirdSQL/python3-driver', 1], ['PHP', 'FirebirdSQL/php-firebird', 1], ['ODBC', 'FirebirdSQL/firebird-odbc-driver', 1], ['Go', 'FirebirdSQL/fbx', 1],
      ['Node.js', 'hgourvest/node-firebird'], ['Node.js', 'asfernandes/node-firebird-drivers'], ['Rust', 'fernandobatels/rsfbclient'], ['Perl', 'mariuz/perl-dbd-firebird'], ['Go', 'nakagami/firebirdsql'], ['Python', 'nakagami/pyfirebirdsql'], ['C++', 'asfernandes/fb-cpp'], ['Laravel', 'MrSpockDe/laravel-firebird'], ['Delphi', 'madorin/fibplus'], ['Pascal', 'MWASoftware/ibx4lazarus'], ['Ruby', 'rowland/fb'], ['Elixir', 'nakagami/firebirdex'], ['Lisp', 'mariuz/cl-firebird']];
    list.forEach(([, r], i) => { SRC['gh' + i] = [r + ' (GitHub)', gh(r)]; });
    const keys = list.map((_, i) => 'gh' + i), short = r => r.split('/')[1], tot = k => sum(list.map(([, r]) => R[r][k]));
    const top = [...list].sort((a, b) => R[b[1]].commits2026 - R[a[1]].commits2026);
    sheet('gh-numbers', 'On GitHub: the numbers',
      `A table of nineteen driver repositories on GitHub, counted on ${DAY}, with stars, forks, open issues and open pull requests for each. ` + list.map(([, r]) => `${r}: ${n(R[r].stars)} stars, ${n(R[r].forks)} forks, ${n(R[r].openIssues)} open issues, ${n(R[r].openPRs)} open pull requests`).join('. ') + '.',
      `Nineteen of the driver repositories in this book are on GitHub, and this is how each one stood on ${DAY}, counted through the GitHub API. The six kept by the Firebird project carry a gold mark. Stars are a rough sign of how many people have noticed a project, not of how many use it: a driver installed through Maven, NuGet or npm is rarely starred. The most starred are ${short(list.slice().sort((a, b) => R[b[1]].stars - R[a[1]].stars)[0][1])} and ${short(list.slice().sort((a, b) => R[b[1]].stars - R[a[1]].stars)[1][1])}. Together the nineteen have ${n(tot('stars'))} stars and ${n(tot('openIssues'))} open issues. fbx and the continued laravel-firebird are only months old, so their counts are small.`,
      keys, [
        [834, s => s.cap(`Nineteen repositories, counted on ${DAY}`).grid(15, 60, 600, [0, 86, 344, 412, 478, 542], ['', 'Repository', 'Stars', 'Forks', 'Issues', 'PRs'],
          list.map(([l, r]) => [l, short(r), n(R[r].stars), n(R[r].forks), n(R[r].openIssues), n(R[r].openPRs)]), { size: 17, pad: 9.6, marks: list.map(x => x[2] ? C.gold : C.teal) }).t(24, 818, 'gold: official · teal: community · issues and PRs: open today', 16, { c: '#6b5a50', max: 580 })],
      ]);
    sheet('gh-year', 'On GitHub: commits in 2026',
      `A bar chart of commits dated in 2026 on the default branch of nineteen driver repositories, longest first: ` + top.map(([, r]) => `${short(r)} ${n(R[r].commits2026)}`).join(', ') + `. Below, three totals: ${n(tot('commits2026'))} commits, ${n(tot('merged2026'))} merged pull requests and ${n(tot('issues2026'))} issues opened.`,
      `The same nineteen repositories, by the work that went into them this year. A bar is the number of commits dated in 2026 on the default branch, counted on ${DAY}. fbx leads, although it was only created in October: it arrived with its history. node-firebird and FIBPlus follow. The Ruby driver had no commit in 2026. Commit counts say how busy a repository was, not how much changed for the user; Jaybird’s year, for one, fills a book of its own. In all, the nineteen received ${n(tot('commits2026'))} commits, merged ${n(tot('merged2026'))} pull requests and had ${n(tot('issues2026'))} issues opened.`,
      keys, [
        [650, s => s.cap('Commits dated in 2026, on the default branch').bars(24, 58, top.map(([, r, o]) => [short(r), R[r].commits2026, n(R[r].commits2026), o ? C.gold : C.teal]), { lw: 210, bw: 310, step: 30.6, size: 17, bh: 16 })],
        [172, s => s.cap('The nineteen together, in 2026').grid(15, 60, 600, [0, 150, 396], ['Commits', 'Pull requests merged', 'Issues opened'], [[n(tot('commits2026')), n(tot('merged2026')), n(tot('issues2026'))]], { size: 22, pad: 14, cc: { 1: '#2a1a22', 2: '#2a1a22' } }), 1],
      ]);
  },
};

module.exports = (book, env) => { const before = env.pages.length; books[book]({ sheet: sheetFor(env.page, env.pages), SRC: env.SRC }); const added = env.pages.splice(before); env.pages.splice(env.pages.length - 2, 0, ...added); };
