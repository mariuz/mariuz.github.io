// Opens the two engines with one small common interface:
//   run(sql, params)  -> { rows: [ {lowercase column: value} ], columns: [...] }
//   tx(fn)            -> runs fn(run) in one transaction
// SQL is written with ? for parameters; for PostgreSQL they become $1, $2 ...
import { createPublication, createSubscription } from 'firebird-wasm/replication';
import { openDatabase } from 'firebird-wasm/browser';

export { createPublication, createSubscription };

export const FB_VERSION = __FB_VERSION__, PG_VERSION = __PG_VERSION__;
const PG_URL = `https://cdn.jsdelivr.net/npm/@electric-sql/pglite@${PG_VERSION}/dist/index.js`;

const lower = rows => rows.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k.toLowerCase(), v])));
const dollar = sql => { let n = 0, out = '', q = false; for (const ch of sql) { if (ch === "'") q = !q; out += ch === '?' && !q ? '$' + (++n) : ch; } return out; };

export async function openFirebird(name = 'lab') {
  const worker = new Worker(new URL('./fb-worker.js', import.meta.url));
  const db = await openDatabase('memory://' + name, { worker, eager: true });
  const wrap = h => async (sql, params) => { const r = await h.query(sql, params || []); return { rows: lower(r.rows || []) }; };
  const run = wrap(db);
  const v = await run("SELECT rdb$get_context('SYSTEM', 'ENGINE_VERSION') AS v FROM rdb$database");
  return { kind: 'firebird', label: 'Firebird', version: String(v.rows[0].v).trim(), pkg: 'firebird-wasm ' + FB_VERSION, run, direct: run,
    tx: fn => db.transaction(t => fn(wrap(t))), close: () => db.close(), raw: db };
}

export async function openPostgres() {
  const { PGlite } = await import(/* @vite-ignore */ PG_URL);
  const db = await PGlite.create();
  const wrap = h => async (sql, params) => { const r = await h.query(dollar(sql), params || []); return { rows: lower(r.rows || []) }; };
  const run = wrap(db);
  const v = await run('SHOW server_version');
  return { kind: 'postgres', label: 'PostgreSQL', version: String(v.rows[0].server_version), pkg: 'PGlite ' + PG_VERSION, run, direct: async sql => ({ rows: (await db.query(sql)).rows || [] }),
    tx: fn => db.transaction(t => fn(wrap(t))), close: () => db.close(), raw: db };
}
