// Two additions to the lab page: the chart of the check results, and the box for your own SQL.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- the chart ---------- */
// One stacked bar for each area and database: how many checks worked, were refused, or gave a
// different result. The counts are written on the bars, so colour is never the only signal.
// The three colours were checked to stay apart for colour-blind readers.
export const STATES = [['yes', 'works', '#2f74b5'], ['no', 'refused', '#c2452d'], ['diff', 'different result', '#b8860b'], ['broken', 'could not prepare', '#8a8278']];

export function chart(tally, kinds, areas) {
  kinds = kinds.filter(k => tally[k]); if (!kinds.length) return;
  const rows = [['All checks', k => tally[k]], ...areas.map(a => [a, k => tally[k].areas[a]])];
  const W = 1040, x0 = 330, bw = W - x0 - 20, bh = 20, gap = 4, block = kinds.length * (bh + gap) + 18;
  let y = 8, svg = '';
  for (const [name, get] of rows) {
    const total = STATES.reduce((s, [st]) => s + get(kinds[0])[st], 0); if (!total) continue;
    svg += `<text x="0" y="${y + 15}" class="c-area">${esc(name)}</text><text x="0" y="${y + 34}" class="c-dim">${total} check${total > 1 ? 's' : ''}</text>`;
    kinds.forEach((k, j) => {
      const yy = y + j * (bh + gap); let x = x0;
      svg += `<text x="${x0 - 10}" y="${yy + 15}" text-anchor="end" class="c-eng">${esc(tally[k].label)}</text>`;
      for (const [st, word, col] of STATES) {
        const n = get(k)[st]; if (!n) continue;
        const w = n / total * bw;
        svg += `<g class="seg"><title>${esc(name)} · ${esc(tally[k].label)}: ${n} of ${total} ${word}</title><rect x="${x + 1}" y="${yy}" width="${Math.max(1, w - 2)}" height="${bh}" rx="3" fill="${col}"/>` +
          (w > 22 ? `<text x="${x + w / 2}" y="${yy + 15}" text-anchor="middle" class="c-num">${n}</text>` : '') + '</g>';
        x += w;
      }
    });
    y += block;
  }
  $('chart').innerHTML = '<div class="legend">' + STATES.filter(([st]) => kinds.some(k => tally[k][st])).map(([, word, col]) => `<span><i style="background:${col}"></i>${word}</span>`).join('') + '</div>' +
    `<svg viewBox="0 0 ${W} ${y}" role="img" aria-label="Results of the checks by area, for each database. The same numbers are in the table below.">${svg}</svg>`;
}

/* ---------- the query box ---------- */
const SAMPLES = {
  'Rows of the test table': 'SELECT n, grp FROM nums ORDER BY n, grp',
  'Window function': 'SELECT grp, n, SUM(n) OVER (PARTITION BY grp ORDER BY n) AS running FROM nums ORDER BY grp, n',
  'Recursive query': 'WITH RECURSIVE r (i) AS (SELECT 1 FROM one UNION ALL SELECT i + 1 FROM r WHERE i < 10) SELECT i, i * i AS square FROM r',
  'LISTAGG, the standard’s way': "SELECT grp, LISTAGG(CAST(n AS VARCHAR(5)), ', ') WITHIN GROUP (ORDER BY n) AS members FROM nums GROUP BY grp",
  'INTERSECT': "SELECT n FROM nums WHERE grp = 'a' INTERSECT SELECT n FROM nums WHERE grp = 'b'",
  'Create a table': 'CREATE TABLE scratch (id INTEGER NOT NULL PRIMARY KEY, note VARCHAR(40))',
  'Insert and return': "INSERT INTO scratch VALUES (1, 'hello') RETURNING id, note",
  'Read it back': 'SELECT id, note FROM scratch',
};
function grid(rows) {
  if (!rows.length) return '<p class="dim">done, no rows returned</p>';
  const cols = Object.keys(rows[0]), val = v => v === null || v === undefined ? '<span class="dim">NULL</span>' : esc(v instanceof Date ? v.toISOString() : typeof v === 'object' ? JSON.stringify(v) : v);
  return '<table class="out"><thead><tr>' + cols.map(c => `<th>${esc(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(0, 200).map(r => '<tr>' + cols.map(c => `<td>${val(r[c])}</td>`).join('') + '</tr>').join('') + '</tbody></table>' +
    (rows.length > 200 ? `<p class="dim">first 200 of ${rows.length} rows</p>` : '');
}
export function setupQuery(kinds, engine, short) {
  const run = async () => {
    const sql = $('sql').value.trim().replace(/;\s*$/, ''); if (!sql) return;
    $('run-sql').disabled = true;
    await Promise.all(kinds.map(async k => {
      const out = $('out-' + k); out.innerHTML = '<span class="dim">running…</span>';
      try { const e = await engine(k), t = performance.now(), r = await e.direct(sql); out.innerHTML = `<p class="dim">${r.rows.length} row${r.rows.length === 1 ? '' : 's'} · ${(performance.now() - t).toFixed(1)} ms</p>` + grid(r.rows); }
      catch (x) { out.innerHTML = `<p class="bad">${esc(short(x))}</p>`; }
    }));
    $('run-sql').disabled = false;
  };
  $('samples').innerHTML = '<option value="">examples…</option>' + Object.keys(SAMPLES).map(n => `<option>${esc(n)}</option>`).join('');
  $('samples').onchange = ev => { if (SAMPLES[ev.target.value]) $('sql').value = SAMPLES[ev.target.value]; ev.target.value = ''; };
  $('run-sql').onclick = run;
  $('sql').addEventListener('keydown', ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) run(); });
}
