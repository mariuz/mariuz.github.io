// The page logic of the SQL lab: opens both engines, runs the checks of tests.js on each, and runs
// a small transaction benchmark. Everything happens in this browser tab; nothing is sent anywhere.
import { openFirebird, openPostgres } from './engines.js';
import { tests as first, common } from './tests.js';
import { more } from './tests-more.js';
import { chart, setupQuery } from './extras.js';

// All checks, grouped by area in this order.
const AREAS = ['Core SQL', 'Data types', 'Tables and schemas', 'Queries', 'Grouping and aggregates', 'Changing data', 'Stored code', 'SQL/JSON', 'Newest parts'];
const tests = AREAS.flatMap(a => [...first, ...more].filter(t => t.area === a));

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const OPEN = { firebird: openFirebird, postgres: openPostgres }, KINDS = ['firebird', 'postgres'];
const engines = {};

async function engine(kind) {
  if (!engines[kind]) {
    const cell = $('eng-' + kind); cell.textContent = 'loading…';
    const t = performance.now();
    engines[kind] = OPEN[kind]().then(async e => { for (const s of common) await e.run(s); cell.innerHTML = `<strong>${esc(e.label)} ${esc(e.version)}</strong><br><span class="dim">${esc(e.pkg)} · ready in ${Math.round(performance.now() - t)} ms</span>`; return e; },
      x => { cell.innerHTML = `<span class="bad">could not start: ${esc(x.message || x)}</span>`; delete engines[kind]; throw x; });
  }
  return engines[kind];
}

/* ---------- the checks ---------- */
const num = v => typeof v === 'number' || typeof v === 'bigint' || (typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v)));
function same(got, want) {
  if (want === null) return got === null || got === undefined;
  if (typeof want === 'boolean') return got === want || got === (want ? 't' : 'f') || got === (want ? 1 : 0);
  if (typeof want === 'number') return num(got) && Number(got) === want;
  return got !== null && got !== undefined && String(got).trim() === want;
}
const matches = (rows, expect) => rows.length === expect.length && rows.every((r, i) => { const v = Object.values(r); return v.length === expect[i].length && v.every((x, j) => same(x, expect[i][j])); });
const show = rows => rows.length ? rows.slice(0, 6).map(r => Object.values(r).map(v => v === null ? 'NULL' : String(v).trim()).join(' | ')).join('\n') + (rows.length > 6 ? '\n…' : '') : '(no rows)';
const short = x => { const m = String((x && x.message) || x).replace(/\s+/g, ' '), i = Math.max(m.indexOf('Dynamic SQL Error'), m.indexOf('unsuccessful metadata update')); return (i > 0 ? m.slice(i) : m).slice(0, 400); };

async function check(e, t) {
  const t0 = performance.now(), done = (status, note) => ({ status, note, ms: performance.now() - t0 });
  const setup = Array.isArray(t.setup) ? t.setup : (t.setup || {})[e.kind] || [];
  // A check with its own setup in one syntax counts the setup as part of what is checked.
  try { for (const s of setup) await e.run(s); } catch (x) { return done(Array.isArray(t.setup) ? 'no' : 'broken', short(x)); }
  let rows;
  try {
    if (t.tx) await e.tx(async run => { for (const s of t.sql) rows = (await run(s)).rows; });
    else rows = (await e.run(t.sql)).rows;
  } catch (x) { return t.mustFail ? done('yes', 'refused, as it should be: ' + short(x)) : done('no', short(x)); }
  if (t.mustFail) return done('diff', 'the statement was accepted, but the rule should have refused it');
  if (!t.expect) return done('yes', 'accepted');
  return matches(rows, t.expect) ? done('yes', show(rows)) : done('diff', 'returned\n' + show(rows) + '\nexpected\n' + t.expect.map(r => r.map(v => v === null ? 'NULL' : v).join(' | ')).join('\n'));
}

const WORD = { yes: 'works', no: 'refused', diff: 'different result', broken: 'could not prepare' };
function drawChecks() {
  let area = '', html = '';
  tests.forEach((t, i) => {
    if (t.area !== area) { area = t.area; html += `<tr class="area"><th colspan="4">${esc(area)}</th></tr>`; }
    const sql = [].concat(Array.isArray(t.setup) ? t.setup : [], t.setup && !Array.isArray(t.setup) ? ['-- prepared in each database’s own syntax'] : [], t.sql).join(';\n');
    html += `<tr><td class="code">${esc(t.id)}</td><td><strong>${esc(t.title)}</strong><p>${esc(t.desc)}</p><details><summary>the SQL</summary><pre>${esc(sql)}</pre></details></td>` +
      KINDS.map(k => `<td class="res" id="r-${k}-${i}"><span class="dim">not run</span></td>`).join('') + '</tr>';
  });
  $('checks').innerHTML = html;
}
function cell(kind, i, r) {
  $(`r-${kind}-${i}`).innerHTML = `<span class="mark ${r.status}">${WORD[r.status]}</span><details><summary>${r.status === 'yes' ? 'result' : 'message'}</summary><pre>${esc(r.note)}</pre></details>`;
}

async function runChecks() {
  $('run-checks').disabled = true; $('summary').innerHTML = '';
  const tally = {};
  for (const kind of KINDS) {
    let e; try { e = await engine(kind); } catch { continue; }
    // A fresh database for each run, so the checks can create their tables again.
    await e.close(); delete engines[kind]; e = await engine(kind);
    tally[kind] = { yes: 0, no: 0, diff: 0, broken: 0, label: `${e.label} ${e.version}`, areas: Object.fromEntries(AREAS.map(a => [a, { yes: 0, no: 0, diff: 0, broken: 0 }])) };
    for (let i = 0; i < tests.length; i++) {
      $(`r-${kind}-${i}`).innerHTML = '<span class="dim">running…</span>';
      const r = await check(e, tests[i]); tally[kind][r.status]++; tally[kind].areas[tests[i].area][r.status]++; cell(kind, i, r);
    }
  }
  $('summary').innerHTML = '<table class="plain"><tr><th></th><th>works</th><th>refused</th><th>different result</th><th>could not prepare</th></tr>' +
    Object.values(tally).map(t => `<tr><th>${esc(t.label)}</th><td>${t.yes}</td><td>${t.no}</td><td>${t.diff}</td><td>${t.broken}</td></tr>`).join('') + `</table><p class="dim">${tests.length} checks. A count is not a score: the checks are not equally important, and a refused statement often has a non-standard equivalent.</p>`;
  chart(tally, KINDS, AREAS);
  $('run-checks').disabled = false;
}

/* ---------- the speed test ---------- */
// A small copy of the TPC-B idea: a bank with branches, tellers and accounts. One transaction
// changes an account, reads it back, changes a teller and a branch, and writes a history row.
const SIZES = { small: [1000, 200, 1000], medium: [5000, 1000, 5000], large: [20000, 3000, 20000] };
const rng = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const BANK = [
  'CREATE TABLE branches (bid INTEGER NOT NULL PRIMARY KEY, bbalance INTEGER)',
  'CREATE TABLE tellers (tid INTEGER NOT NULL PRIMARY KEY, bid INTEGER, tbalance INTEGER)',
  'CREATE TABLE accounts (aid INTEGER NOT NULL PRIMARY KEY, bid INTEGER, abalance INTEGER)',
  'CREATE TABLE history (tid INTEGER, bid INTEGER, aid INTEGER, delta INTEGER)',
  'INSERT INTO branches VALUES (1, 0)',
];
async function bench(e, [accounts, txs, reads], say) {
  for (const s of ['history', 'accounts', 'tellers', 'branches']) { try { await e.run('DROP TABLE ' + s); } catch { /* first run */ } }
  for (const s of BANK) await e.run(s);
  for (let t = 1; t <= 10; t++) await e.run('INSERT INTO tellers VALUES (?, 1, 0)', [t]);
  const out = {}, rnd = rng(42), time = async (name, n, fn) => { say(name); const t = performance.now(); await fn(); const ms = performance.now() - t; out[name] = { n, ms, rate: n / ms * 1000 }; };
  await time('Load accounts, one transaction', accounts, () => e.tx(async run => { for (let a = 1; a <= accounts; a++) await run('INSERT INTO accounts VALUES (?, 1, 0)', [a]); }));
  await time('Bank transactions, five statements each', txs, async () => {
    for (let i = 0; i < txs; i++) {
      const aid = 1 + Math.floor(rnd() * accounts), tid = 1 + Math.floor(rnd() * 10), delta = Math.floor(rnd() * 200) - 100;
      await e.tx(async run => {
        await run('UPDATE accounts SET abalance = abalance + ? WHERE aid = ?', [delta, aid]);
        await run('SELECT abalance FROM accounts WHERE aid = ?', [aid]);
        await run('UPDATE tellers SET tbalance = tbalance + ? WHERE tid = ?', [delta, tid]);
        await run('UPDATE branches SET bbalance = bbalance + ? WHERE bid = 1', [delta]);
        await run('INSERT INTO history VALUES (?, 1, ?, ?)', [tid, aid, delta]);
      });
    }
  });
  await time('Reads by primary key', reads, async () => { for (let i = 0; i < reads; i++) await e.run('SELECT abalance FROM accounts WHERE aid = ?', [1 + Math.floor(rnd() * accounts)]); });
  await time('Full scans with SUM', 20, async () => { for (let i = 0; i < 20; i++) await e.run('SELECT COUNT(*) AS c, SUM(abalance) AS s FROM accounts'); });
  const sum = (await e.run('SELECT (SELECT SUM(abalance) FROM accounts) AS a, (SELECT bbalance FROM branches) AS b, (SELECT COUNT(*) FROM history) AS h FROM branches')).rows[0];
  out.check = Number(sum.a) === Number(sum.b) && Number(sum.h) === txs;
  return out;
}
async function runBench() {
  $('run-bench').disabled = true;
  const size = SIZES[$('size').value], res = {};
  for (const kind of KINDS) { try { const e = await engine(kind); res[kind] = { label: `${e.label} ${e.version}`, r: await bench(e, size, step => $('bench-status').textContent = `${e.label}: ${step}…`) }; } catch (x) { res[kind] = { label: kind, error: short(x) }; } }
  $('bench-status').textContent = '';
  const ok = KINDS.filter(k => res[k] && res[k].r), names = ok.length ? Object.keys(res[ok[0]].r).filter(n => n !== 'check') : [];
  const unit = n => n.startsWith('Load') ? 'rows' : n.startsWith('Bank') ? 'transactions' : n.startsWith('Reads') ? 'reads' : 'scans';
  $('bench').innerHTML = '<table class="plain bench"><tr><th>Step</th>' + KINDS.map(k => `<th>${esc(res[k].label)}</th>`).join('') + '</tr>' +
    names.map(n => { const max = Math.max(...ok.map(k => res[k].r[n].rate)); return `<tr><th>${esc(n)}<br><span class="dim">${res[ok[0]].r[n].n.toLocaleString('en')} ${unit(n)}</span></th>` +
      KINDS.map(k => res[k].r ? `<td><div class="bar ${k}" style="width:${Math.max(2, res[k].r[n].rate / max * 100)}%"></div>${Math.round(res[k].r[n].rate).toLocaleString('en')} per second<br><span class="dim">${Math.round(res[k].r[n].ms).toLocaleString('en')} ms</span></td>` : `<td class="bad">${esc(res[k].error)}</td>`).join('') + '</tr>'; }).join('') +
    '<tr><th>Books balance afterwards</th>' + KINDS.map(k => `<td>${res[k].r ? (res[k].r.check ? 'yes' : '<span class="bad">no</span>') : ''}</td>`).join('') + '</tr></table>';
  $('run-bench').disabled = false;
}

setupQuery(KINDS, engine, short);
drawChecks();
$('run-checks').onclick = runChecks;
$('run-bench').onclick = runBench;
$('count').textContent = tests.length;
KINDS.forEach(k => engine(k).catch(() => {}));
