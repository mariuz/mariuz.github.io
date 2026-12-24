// Benchmark of three Firebird drivers for Node.js, written for the book "Firebird and Node.js in 2026".
// node bench.js <driver> <host> <port> <database> <user> <password-file> [fbclient]
//   driver: nf (node-firebird), native (node-firebird-driver-native), wire (node-firebird-driver-wire), setup
// Every workload is the same for the three drivers: same SQL, same rows, same transaction boundaries.
// Each iteration is timed on its own with process.hrtime; the script prints the median and the quartiles as JSON.
const fs = require('fs');
const [driver, host, port, database, user, pwFile, fbclient] = process.argv.slice(2);
const password = fs.readFileSync(pwFile, 'utf8').trim();

const SQL = {
  point: 'SELECT ID, CODE, TITLE, AMOUNT, ACTIVE, CREATED_AT FROM BENCH_ITEMS WHERE ID = ?',
  rows: 'SELECT ID, CODE, TITLE, AMOUNT, ACTIVE, CREATED_AT FROM BENCH_ITEMS',
  insert: 'INSERT INTO BENCH_BATCH (ID, NAME, SCORE) VALUES (?, ?, ?)',
  blob: 'UPDATE BENCH_BLOBS SET DATA = ? WHERE ID = 1',
};
const ROWS200 = Array.from({ length: 200 }, (_, i) => [i + 1, `BatchUser-${i + 1}`, (i + 1) * 10]);
const BLOB = Buffer.alloc(64 * 1024, 0x61);
const N = { connect: [3, 20], point: [50, 500], rows: [5, 40], insert: [3, 20], blob: [3, 20] };

async function timed(name, fn) {
  const [warm, n] = N[name]; const t = [];
  for (let i = 0; i < warm; i++) await fn(i);
  for (let i = 0; i < n; i++) { const a = process.hrtime.bigint(); await fn(i); t.push(Number(process.hrtime.bigint() - a) / 1e6); }
  t.sort((a, b) => a - b); const q = p => t[Math.min(t.length - 1, Math.floor(p * t.length))];
  return { n, medianMs: +q(0.5).toFixed(4), p25Ms: +q(0.25).toFixed(4), p75Ms: +q(0.75).toFixed(4), minMs: +t[0].toFixed(4) };
}

async function runNodeFirebird() {
  const Firebird = require('node-firebird');
  const opts = { host, port: +port, database, user, password, lowercase_keys: false, statementCacheSize: 100 };
  const out = {};
  out.connect = await timed('connect', async () => { const d = await Firebird.attachAsync(opts); await d.detachAsync(); });
  const db = await Firebird.attachAsync(opts);
  out.protocol = db.connection && (db.connection.accept ? db.connection.accept.protocolVersion : undefined);
  const tx = await db.transactionAsync(Firebird.ISOLATION_READ_COMMITTED_READ_ONLY);
  let id = 0;
  out.point = await timed('point', async () => { id = (id % 1000) + 1; const r = await tx.queryAsync(SQL.point, [id]); if (r.length !== 1) throw new Error('point'); });
  await tx.commitAsync();
  out.rows = await timed('rows', async () => { const t = await db.transactionAsync(Firebird.ISOLATION_READ_COMMITTED_READ_ONLY); const r = await t.queryAsync(SQL.rows); await t.commitAsync(); if (r.length !== 1000) throw new Error('rows ' + r.length); });
  out.insert = await timed('insert', async () => { const t = await db.transactionAsync(Firebird.ISOLATION_READ_COMMITTED); for (const row of ROWS200) await t.queryAsync(SQL.insert, row); await t.commitAsync(); });
  out.insertBatchApi = await timed('insert', async () => { await db.executeBatchAsync(SQL.insert, ROWS200); });
  out.blob = await timed('blob', async () => { const t = await db.transactionAsync(Firebird.ISOLATION_READ_COMMITTED); await t.queryAsync(SQL.blob, [BLOB]); await t.commitAsync(); });
  await db.detachAsync();
  return out;
}

async function runDrivers(client) {
  const uri = `${host}/${port}:${database}`; const opts = { username: user, password };
  const out = {};
  out.connect = await timed('connect', async () => { const a = await client.connect(uri, opts); await a.disconnect(); });
  const att = await client.connect(uri, opts);
  const tx = await att.startTransaction({ accessMode: 'READ_ONLY', isolation: 'READ_COMMITTED' });
  const st = await att.prepare(tx, SQL.point);
  let id = 0;
  out.point = await timed('point', async () => { id = (id % 1000) + 1; const rs = await st.executeQuery(tx, [id]); const r = await rs.fetchAsObject(); await rs.close(); if (r.length !== 1) throw new Error('point'); });
  await st.dispose(); await tx.commit();
  out.rows = await timed('rows', async () => {
    const t = await att.startTransaction({ accessMode: 'READ_ONLY', isolation: 'READ_COMMITTED' }); const rs = await att.executeQuery(t, SQL.rows); let n = 0;
    for (;;) { const c = await rs.fetchAsObject(); if (!c || !c.length) break; n += c.length; }
    await rs.close(); await t.commit(); if (n !== 1000) throw new Error('rows ' + n);
  });
  out.insert = await timed('insert', async () => { const t = await att.startTransaction({ isolation: 'READ_COMMITTED' }); const s = await att.prepare(t, SQL.insert); for (const row of ROWS200) await s.execute(t, row); await s.dispose(); await t.commit(); });
  out.blob = await timed('blob', async () => {
    const t = await att.startTransaction({ isolation: 'READ_COMMITTED' }); const b = await att.createBlob(t);
    for (let o = 0; o < BLOB.length; o += 16384) await b.write(BLOB.subarray(o, o + 16384)); // the wire driver needs segments under 64 KB
    await b.close(); await att.execute(t, SQL.blob, [b.blob]); await t.commit();
  });
  await att.disconnect(); await client.dispose();
  return out;
}

async function setup() {
  const Firebird = require('node-firebird');
  const db = await Firebird.createAsync({ host, port: +port, database, user, password, pageSize: 8192 });
  for (const ddl of [
    'CREATE TABLE BENCH_ITEMS (ID INTEGER NOT NULL PRIMARY KEY, CODE VARCHAR(32) NOT NULL, TITLE VARCHAR(128) NOT NULL, AMOUNT NUMERIC(15, 2) NOT NULL, ACTIVE SMALLINT NOT NULL, CREATED_AT TIMESTAMP NOT NULL)',
    'CREATE TABLE BENCH_BATCH (ID INTEGER NOT NULL, NAME VARCHAR(64) NOT NULL, SCORE INTEGER NOT NULL)',
    'CREATE TABLE BENCH_BLOBS (ID INTEGER NOT NULL PRIMARY KEY, DATA BLOB SUB_TYPE BINARY)']) await db.queryAsync(ddl);
  const t = await db.transactionAsync(Firebird.ISOLATION_READ_COMMITTED);
  for (let i = 1; i <= 1000; i++) await t.queryAsync('INSERT INTO BENCH_ITEMS (ID, CODE, TITLE, AMOUNT, ACTIVE, CREATED_AT) VALUES (?, ?, ?, ?, ?, ?)',
    [i, `CODE-${String(i).padStart(5, '0')}`, `Benchmark Item Title #${i} with realistic description text`, Number((i * 13.37).toFixed(2)), i % 2, new Date(Date.UTC(2026, 0, 1, 12, 0, i % 60))]);
  await t.queryAsync('INSERT INTO BENCH_BLOBS (ID, DATA) VALUES (?, ?)', [1, BLOB]);
  await t.commitAsync(); await db.detachAsync();
  return { created: database };
}

(async () => {
  let r;
  if (driver === 'setup') r = await setup();
  else if (driver === 'nf') r = await runNodeFirebird();
  else if (driver === 'native') { const { createNativeClient, getDefaultLibraryFilename } = require('node-firebird-driver-native'); r = await runDrivers(createNativeClient(fbclient || getDefaultLibraryFilename())); }
  else if (driver === 'wire') { const { createWireClient } = require('node-firebird-driver-wire'); r = await runDrivers(createWireClient()); }
  else throw new Error('driver?');
  console.log(JSON.stringify({ driver, node: process.version, ...r }));
  process.exit(0);
})().catch(e => { console.error(driver, 'FAILED', e && e.stack || e); process.exit(1); });
