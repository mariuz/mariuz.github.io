// Replication between the two engines in one browser tab.
//
// The Firebird side uses the replication feature of firebird-wasm itself:
//   createPublication()   installs change-capture triggers on NOTES and keeps a journal (FB_REPL_JOURNAL$)
//   createSubscription()  pulls changes from a source and applies them, with a watermark and conflict rule
// PostgreSQL (PGlite) has no such feature in the browser, so this file gives it the same two parts by
// hand: a trigger that writes a journal table, and a small function that hands the journal out in the
// form firebird-wasm expects. Firebird then subscribes to PostgreSQL as if it were another Firebird.
import { openFirebird, openPostgres, createPublication, createSubscription } from './engines.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KINDS = ['firebird', 'postgres'];
const db = {};
let pub, sub;   // Firebird's publication, and its subscription to PostgreSQL

const NOTES = 'CREATE TABLE notes (id INTEGER NOT NULL PRIMARY KEY, title VARCHAR(100), qty INTEGER)';
// PostgreSQL's half, written by hand: a journal, a watermark for what it has taken from Firebird,
// and a trigger that stays quiet while replicated changes are being applied.
const PG_SETUP = [
  'CREATE TABLE repl_journal (lsn INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, op VARCHAR(6), id INTEGER, after_row JSONB, before_row JSONB)',
  'CREATE TABLE repl_watermark (lsn INTEGER)',
  'INSERT INTO repl_watermark VALUES (0)',
  `CREATE FUNCTION notes_journal() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF current_setting('lab.role', true) = 'replica' THEN RETURN NULL; END IF;
  INSERT INTO repl_journal (op, id, after_row, before_row) VALUES (TG_OP, COALESCE(NEW.id, OLD.id),
    CASE WHEN TG_OP = 'DELETE' THEN NULL ELSE to_jsonb(NEW) END, CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE to_jsonb(OLD) END);
  RETURN NULL;
END $$`,
  'CREATE TRIGGER notes_journal AFTER INSERT OR UPDATE OR DELETE ON notes FOR EACH ROW EXECUTE FUNCTION notes_journal()',
];
const upper = o => o && Object.fromEntries(Object.entries(typeof o === 'string' ? JSON.parse(o) : o).map(([k, v]) => [k.toUpperCase(), v]));

// PostgreSQL's journal, handed out as firebird-wasm's ReplicationLogEntry records.
const pgSource = {
  name: 'pg_notes',
  async fetchChangesSince(since, opt = {}) {
    const rows = (await db.postgres.run('SELECT lsn, op, id, after_row, before_row FROM repl_journal WHERE lsn > ? ORDER BY lsn FETCH FIRST ' + (opt.limit || 500) + ' ROWS ONLY', [since])).rows;
    return rows.map(r => ({ lsn: Number(r.lsn), txid: 'pg-' + r.lsn, origin: 'postgres', publication: 'pg_notes', table: 'NOTES', operation: r.op,
      key: { ID: r.id }, after: upper(r.after_row), before: upper(r.before_row), timestamp: Date.now() }));
  },
};
// MERGE is the standard's upsert; PostgreSQL applies Firebird's journal entries with it.
const PG_MERGE = 'MERGE INTO notes t USING (SELECT CAST(? AS INTEGER) AS id, CAST(? AS VARCHAR(100)) AS title, CAST(? AS INTEGER) AS qty) s ON t.id = s.id ' +
  'WHEN MATCHED THEN UPDATE SET title = s.title, qty = s.qty WHEN NOT MATCHED THEN INSERT (id, title, qty) VALUES (s.id, s.title, s.qty)';

const log = t => { const l = $('log'); l.textContent += t + '\n'; l.scrollTop = l.scrollHeight; };
const pgMark = async () => Number((await db.postgres.run('SELECT lsn FROM repl_watermark')).rows[0].lsn);
const fbPending = async () => pub.fetchChangesSince(await pgMark(), { excludeOrigin: 'postgres', limit: 5000 });
const pgPending = async () => pgSource.fetchChangesSince(await sub.getWatermark(), { limit: 5000 });

// A row as two comparable values, whichever engine or journal it came from.
const shape = (title, qty) => JSON.stringify([String(title ?? ''), qty === null || qty === undefined ? null : Number(qty)]);
// Firebird -> PostgreSQL: read Firebird's journal from the publication, apply it in PostgreSQL.
// Conflict rule, the same one Firebird's subscription uses ('remote-wins', and PostgreSQL is the remote
// side there): PostgreSQL's row wins. A Firebird change is applied only if PostgreSQL's row still looks
// the way it looked in Firebird before that change (the journal entry's "before" row). Otherwise the row
// was changed in PostgreSQL too, the Firebird change is dropped, and the next PostgreSQL -> Firebird
// sync puts PostgreSQL's row into Firebird.
async function toPostgres(quiet) {
  const entries = await fbPending();
  if (!entries.length) { if (!quiet) log('Firebird → PostgreSQL: nothing new in the journal'); return 0; }
  let conflicts = 0;
  await db.postgres.tx(async run => {
    await run("SET LOCAL lab.role = 'replica'");
    for (const e of entries) {
      const now = (await run('SELECT title, qty FROM notes WHERE id = ?', [Number(e.key.ID)])).rows[0];
      const have = now ? shape(now.title, now.qty) : null;
      const was = e.operation === 'INSERT' || !e.before ? null : shape(e.before.TITLE, e.before.QTY);
      const goal = e.operation === 'DELETE' ? null : shape(e.after.TITLE, e.after.QTY);
      if (have !== was && have !== goal) { conflicts++; continue; }
      if (e.operation === 'DELETE') await run('DELETE FROM notes WHERE id = ?', [Number(e.key.ID)]);
      else await run(PG_MERGE, [Number(e.after.ID), e.after.TITLE, e.after.QTY === null ? null : Number(e.after.QTY)]);
    }
    await run('UPDATE repl_watermark SET lsn = ?', [entries[entries.length - 1].lsn]);
  });
  log(`Firebird → PostgreSQL: ${entries.length} journal entr${entries.length > 1 ? 'ies' : 'y'} read, ${entries.length - conflicts} applied, conflicts ${conflicts}${conflicts ? ' (PostgreSQL’s row kept)' : ''}, up to LSN ${entries[entries.length - 1].lsn}`);
  return entries.length;
}
// PostgreSQL -> Firebird: firebird-wasm's subscription pulls from pgSource and applies.
async function toFirebird(quiet) {
  const r = await sub.pull();
  if (r.fetchedCount || !quiet) log(r.fetchedCount ? `PostgreSQL → Firebird: subscription pulled ${r.fetchedCount}, applied ${r.appliedCount}, conflicts ${r.conflictCount}, watermark ${r.previousLsn} → ${r.currentLsn}` : 'PostgreSQL → Firebird: nothing new in the journal');
  return r.fetchedCount;
}

// Every action waits for the one before it, so a button pressed while a sync is running is done
// afterwards instead of being lost.
let queue = Promise.resolve(), waiting = 0, timer = null;
const guard = fn => (...a) => { waiting++; return queue = queue.then(async () => { try { await fn(...a); } catch (x) { log('error: ' + ((x && x.message) || x)); } waiting--; await draw(); }); };
// Firebird numbers its new rows with odd ids and PostgreSQL with even ones, so two rows made at the
// same time on both sides never get the same key.
async function nextId(k) {
  const m = Number((await db[k].run('SELECT COALESCE(MAX(id), 0) AS m FROM notes')).rows[0].m), odd = k === 'firebird' ? 1 : 0;
  let n = m + 1; if (n % 2 !== odd) n++; return n;
}

const words = e => `${e.operation.toLowerCase()} id ${e.key.ID}` + (e.after ? `: ${e.after.TITLE}, ${e.after.QTY}` : '');
const drawn = {};
async function draw() {
  if (!sub) return;
  for (const k of KINDS) {
    const notes = (await db[k].run('SELECT id, title, qty FROM notes ORDER BY id')).rows, shown = notes.slice(0, 12);
    const html = shown.map(n => `<tr data-id="${n.id}"><td>${n.id}</td><td><input type="text" value="${esc(n.title)}"></td><td><input type="number" value="${esc(n.qty)}"></td><td><button class="small" data-act="save">save</button> <button class="small" data-act="del">delete</button></td></tr>`).join('') +
      (notes.length > shown.length ? `<tr><td colspan="4" class="dim">and ${notes.length - shown.length} more rows</td></tr>` : '') || '<tr><td colspan="4" class="dim">no rows</td></tr>';
    // Redraw the table only when its rows changed, so typing in a row is not wiped by every sync tick.
    if (drawn[k] !== html) $('rows-' + k).innerHTML = drawn[k] = html;
    const p = k === 'firebird' ? await fbPending() : await pgPending();
    $('pending-' + k).textContent = p.length ? p.slice(0, 8).map(e => `LSN ${e.lsn}  ${words(e)}`).join('\n') + (p.length > 8 ? `\n… ${p.length - 8} more` : '') : 'journal is fully copied';
  }
  $('marks').textContent = `Firebird journal at LSN ${await pub.currentLsn()}, PostgreSQL has taken up to ${await pgMark()}.  PostgreSQL journal at LSN ${Number((await db.postgres.run('SELECT COALESCE(MAX(lsn), 0) AS m FROM repl_journal')).rows[0].m)}, Firebird has taken up to ${await sub.getWatermark()}.`;
  const dump = async k => JSON.stringify((await db[k].run('SELECT id, title, qty FROM notes ORDER BY id')).rows.map(r => [Number(r.id), String(r.title ?? ''), Number(r.qty)]));
  $('state').innerHTML = await dump('firebird') === await dump('postgres') ? '<span class="mark yes">the two tables are equal</span>' : '<span class="mark diff">the two tables differ</span>';
}

async function start() {
  for (const [k, open] of [['firebird', openFirebird], ['postgres', openPostgres]]) {
    $('eng-' + k).textContent = 'loading…';
    const e = await open('replica'); db[k] = e;
    await e.run(NOTES);
    $('eng-' + k).innerHTML = `<strong>${esc(e.label)} ${esc(e.version)}</strong> <span class="dim">${esc(e.pkg)}</span>`;
  }
  for (const s of PG_SETUP) await db.postgres.run(s);
  pub = await createPublication(db.firebird.raw, { name: 'notes_pub', nodeId: 'firebird', tables: [{ table: 'NOTES', primaryKey: ['ID'], columns: ['ID', 'TITLE', 'QTY'] }], installTriggers: true });
  sub = await createSubscription(db.firebird.raw, { name: 'from_postgres', nodeId: 'firebird', publication: pgSource, localPublication: pub, onConflict: 'remote-wins' });
  await db.firebird.run("INSERT INTO notes VALUES (1, 'written in Firebird', 3)");
  await db.postgres.run("INSERT INTO notes VALUES (2, 'written in PostgreSQL', 5)");
  log('Both databases are ready, each with one row of its own in its journal. Press a sync button.');

  for (const k of KINDS) {
    $('add-' + k).onclick = guard(async () => { const id = await nextId(k); await db[k].run('INSERT INTO notes VALUES (?, ?, ?)', [id, $('title-' + k).value || 'note ' + id, Number($('qty-' + k).value) || 0]); $('title-' + k).value = ''; });
    $('rows-' + k).onclick = guard(async ev => {
      const b = ev.target.closest('button'); if (!b) return;
      const tr = b.closest('tr'), id = Number(tr.dataset.id), [title, qty] = [...tr.querySelectorAll('input')].map(i => i.value);
      if (b.dataset.act === 'del') await db[k].run('DELETE FROM notes WHERE id = ?', [id]);
      else await db[k].run('UPDATE notes SET title = ?, qty = ? WHERE id = ?', [title, Number(qty) || 0, id]);
    });
  }
  $('copy-firebird').onclick = guard(() => toPostgres());
  $('copy-postgres').onclick = guard(() => toFirebird());
  $('copy-both').onclick = guard(async () => { await toPostgres(); await toFirebird(); });
  // Continuous sync: both directions once a second, the way a background subscription would run.
  $('auto').onchange = ev => {
    clearInterval(timer); timer = null;
    if (ev.target.checked) { log('continuous sync on: both directions, once a second'); const tick = guard(async () => { await toPostgres(true); await toFirebird(true); }); timer = setInterval(() => { if (!waiting) tick(); }, 1000); }
    else log('continuous sync off');
  };
  $('many').onclick = guard(async () => {
    const base = 1001 + 2 * Math.floor(Number((await db.firebird.run('SELECT COUNT(*) AS c FROM notes WHERE id > 1000')).rows[0].c)), n = 200, t = performance.now();
    await db.firebird.tx(async run => { for (let i = 0; i < n; i++) await run('INSERT INTO notes VALUES (?, ?, ?)', [base + i * 2, 'bulk row ' + (i + 1), i]); });
    const made = performance.now() - t, t2 = performance.now();
    await toPostgres(true);
    log(`${n} rows written in Firebird in ${Math.round(made)} ms; their journal entries applied in PostgreSQL in ${Math.round(performance.now() - t2)} ms`);
  });
  await draw();
}
start().catch(x => log('could not start: ' + ((x && x.stack) || x)));
