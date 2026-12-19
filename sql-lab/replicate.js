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
// and a trigger that stays quiet while replicated changes are being applied. Every journal row also
// notes the time of the change (at_ms) and how far PostgreSQL had read Firebird's journal at that
// moment (seen_fb); the conflict test below needs both.
const PG_SETUP = [
  'CREATE TABLE repl_journal (lsn INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, op VARCHAR(6), id INTEGER, after_row JSONB, before_row JSONB, at_ms DOUBLE PRECISION, seen_fb INTEGER)',
  'CREATE TABLE repl_watermark (lsn INTEGER)',
  'INSERT INTO repl_watermark VALUES (0)',
  `CREATE FUNCTION notes_journal() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF current_setting('lab.role', true) = 'replica' THEN RETURN NULL; END IF;
  INSERT INTO repl_journal (op, id, after_row, before_row, at_ms, seen_fb) VALUES (TG_OP, COALESCE(NEW.id, OLD.id),
    CASE WHEN TG_OP = 'DELETE' THEN NULL ELSE to_jsonb(NEW) END, CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE to_jsonb(OLD) END,
    EXTRACT(EPOCH FROM clock_timestamp()) * 1000, (SELECT lsn FROM repl_watermark));
  RETURN NULL;
END $$`,
  'CREATE TRIGGER notes_journal AFTER INSERT OR UPDATE OR DELETE ON notes FOR EACH ROW EXECUTE FUNCTION notes_journal()',
];
const upper = o => o && Object.fromEntries(Object.entries(typeof o === 'string' ? JSON.parse(o) : o).map(([k, v]) => [k.toUpperCase(), v]));

// Conflicts. Two changes to the same row conflict when neither side had seen the other's change when
// it made its own. That is decided from the journals, not from the rows' contents:
//   a PostgreSQL change conflicts if Firebird has a change of its own to that row with an LSN higher
//     than the Firebird LSN PostgreSQL had taken when it made the change (seen_fb);
//   a Firebird change conflicts if PostgreSQL has a change to that row with an LSN higher than the
//     PostgreSQL LSN Firebird had taken when it made the change (seenPg, below).
// The rule chosen on the page then says which of the two is kept. Both directions ask this one
// function, so they always agree:
//   postgres  PostgreSQL's row is kept        firebird  Firebird's row is kept
//   last      the change made later is kept (each journal records the time of every change)
const winner = (fbTime, pgTime) => { const rule = $('rule').value; return rule === 'last' ? (fbTime > pgTime ? 'firebird' : 'postgres') : rule; };
// firebird-wasm 1.0.2 stamps its journal with the local wall-clock time read as if it were UTC, so its
// times are ahead of or behind the real ones by the time-zone offset. It is measured once at the start
// and PostgreSQL's times are moved by the same amount, so the two journals can be compared.
let fbOffset = 0;
// After each pull: Firebird's journal was at fbLsn and it had taken PostgreSQL's journal up to pgMark.
// From this, how far Firebird had read PostgreSQL's journal when it wrote its own entry number lsn.
const pulls = [{ fbLsn: 0, pgMark: 0 }];
const seenPg = lsn => { let m = 0; for (const p of pulls) if (p.fbLsn < lsn) m = p.pgMark; return m; };
// The newest change Firebird itself made to each row: id -> journal entry.
async function fbLatest() {
  const m = new Map();
  for (const e of await pub.fetchChangesSince(0, { excludeOrigin: 'postgres', limit: 100000 })) m.set(Number(e.key.ID), e);
  return m;
}
const kept = { firebird: 0, postgres: 0 };   // who won the conflicts of the sync that is running
const keptWords = () => kept.firebird && kept.postgres ? ` (Firebird’s row kept ${kept.firebird}, PostgreSQL’s ${kept.postgres})` : kept.firebird ? ' (Firebird’s row kept)' : kept.postgres ? ' (PostgreSQL’s row kept)' : '';

// PostgreSQL's journal, handed out as firebird-wasm's ReplicationLogEntry records.
const pgSource = {
  name: 'pg_notes',
  async fetchChangesSince(since, opt = {}) {
    const rows = (await db.postgres.run('SELECT lsn, op, id, after_row, before_row, at_ms, seen_fb FROM repl_journal WHERE lsn > ? ORDER BY lsn FETCH FIRST ' + (opt.limit || 500) + ' ROWS ONLY', [since])).rows;
    return rows.map(r => ({ lsn: Number(r.lsn), txid: 'pg-' + r.lsn, origin: 'postgres', publication: 'pg_notes', table: 'NOTES', operation: r.op,
      key: { ID: r.id }, after: upper(r.after_row), before: upper(r.before_row), timestamp: Number(r.at_ms) + fbOffset, seenFb: Number(r.seen_fb) }));
  },
};
// What Firebird's subscription pulls from: the same journal with the conflicts already decided. A
// PostgreSQL change that loses a conflict is handed over as "the row as Firebird has it now", so that
// applying it changes nothing and the watermark still moves on. (The subscription has a conflict test
// of its own, which compares the row with the change's "before" row. It is not used here: it does not
// notice a row that was changed and changed back, and both directions have to use the same test.)
const pgForSubscription = {
  name: 'pg_notes',
  async fetchChangesSince(since, opt = {}) {
    const entries = await pgSource.fetchChangesSince(since, opt);
    if (!entries.length) return entries;
    const latest = await fbLatest();
    for (const e of entries) {
      const own = latest.get(Number(e.key.ID));
      if (!own || own.lsn <= e.seenFb) continue;               // Firebird's change was already seen: no conflict
      const w = winner(own.timestamp, e.timestamp); kept[w]++;
      if (w === 'postgres') continue;
      const now = (await db.firebird.run('SELECT id, title, qty FROM notes WHERE id = ?', [Number(e.key.ID)])).rows[0];
      e.operation = now ? 'UPDATE' : 'DELETE'; e.before = null;
      e.after = now ? { ID: Number(now.id), TITLE: now.title, QTY: now.qty === null ? null : Number(now.qty) } : null;
    }
    return entries;
  },
};
// MERGE is the standard's upsert; PostgreSQL applies Firebird's journal entries with it.
const PG_MERGE = 'MERGE INTO notes t USING (SELECT CAST(? AS INTEGER) AS id, CAST(? AS VARCHAR(100)) AS title, CAST(? AS INTEGER) AS qty) s ON t.id = s.id ' +
  'WHEN MATCHED THEN UPDATE SET title = s.title, qty = s.qty WHEN NOT MATCHED THEN INSERT (id, title, qty) VALUES (s.id, s.title, s.qty)';

const log = t => { const l = $('log'); l.textContent += t + '\n'; l.scrollTop = l.scrollHeight; };
const pgMark = async () => Number((await db.postgres.run('SELECT lsn FROM repl_watermark')).rows[0].lsn);
const fbPending = async () => pub.fetchChangesSince(await pgMark(), { excludeOrigin: 'postgres', limit: 5000 });
const pgPending = async () => pgSource.fetchChangesSince(await sub.getWatermark(), { limit: 5000 });

// Firebird -> PostgreSQL: read Firebird's journal from the publication, apply it in PostgreSQL. A
// Firebird change that loses a conflict is dropped.
async function toPostgres(quiet) {
  const entries = await fbPending();
  if (!entries.length) { if (!quiet) log('Firebird → PostgreSQL: nothing new in the journal'); return 0; }
  let dropped = 0; kept.firebird = kept.postgres = 0;
  await db.postgres.tx(async run => {
    await run("SET LOCAL lab.role = 'replica'");
    for (const e of entries) {
      const rival = (await run('SELECT at_ms FROM repl_journal WHERE id = ? AND lsn > ? ORDER BY lsn DESC FETCH FIRST 1 ROW ONLY', [Number(e.key.ID), seenPg(e.lsn)])).rows[0];
      if (rival) {
        const w = winner(Number(e.timestamp), Number(rival.at_ms) + fbOffset); kept[w]++;
        if (w === 'postgres') { dropped++; continue; }
      }
      if (e.operation === 'DELETE') await run('DELETE FROM notes WHERE id = ?', [Number(e.key.ID)]);
      else await run(PG_MERGE, [Number(e.after.ID), e.after.TITLE, e.after.QTY === null ? null : Number(e.after.QTY)]);
    }
    await run('UPDATE repl_watermark SET lsn = ?', [entries[entries.length - 1].lsn]);
  });
  log(`Firebird → PostgreSQL: ${entries.length} journal entr${entries.length > 1 ? 'ies' : 'y'} read, ${entries.length - dropped} applied, conflicts ${kept.firebird + kept.postgres}${keptWords()}, up to LSN ${entries[entries.length - 1].lsn}`);
  return entries.length;
}
// PostgreSQL -> Firebird: firebird-wasm's subscription pulls PostgreSQL's journal and applies it.
async function toFirebird(quiet) {
  kept.firebird = kept.postgres = 0;
  const r = await sub.pull();
  if (r.fetchedCount) pulls.push({ fbLsn: Number(await pub.currentLsn()), pgMark: Number(await sub.getWatermark()) });
  if (r.fetchedCount || !quiet) log(r.fetchedCount ? `PostgreSQL → Firebird: subscription pulled ${r.fetchedCount}, conflicts ${kept.firebird + kept.postgres}${keptWords()}, watermark ${r.previousLsn} → ${r.currentLsn}` : 'PostgreSQL → Firebird: nothing new in the journal');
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
  sub = await createSubscription(db.firebird.raw, { name: 'from_postgres', nodeId: 'firebird', publication: pgForSubscription, localPublication: pub,
    onConflict: 'remote-wins' });   // conflicts are decided before the change is handed over, see pgForSubscription
  await db.firebird.run("INSERT INTO notes VALUES (1, 'written in Firebird', 3)");
  fbOffset = Math.round(((await pub.fetchChangesSince(0))[0].timestamp - Date.now()) / 900000) * 900000;   // whole quarter hours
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
  $('rule').onchange = () => log('conflict rule: ' + $('rule').selectedOptions[0].textContent);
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
