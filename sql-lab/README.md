# SQL lab

The pages at <https://mariuz.github.io/sql-lab/>: Firebird ([firebird-wasm](https://github.com/mariuz/electric-firebird)) and PostgreSQL
([PGlite](https://github.com/electric-sql/pglite)) running side by side in one browser tab.

- `index.html`, `lab.js`: runs the checks of `tests.js` and `tests-more.js` on both engines and a small bank-style speed test.
- `extras.js`: the chart of the check results and the box for running your own SQL on both engines.
- `replicate.html`, `replicate.js`: two-way replication of one table. The Firebird side uses firebird-wasm's own `createPublication()` and `createSubscription()`; the PostgreSQL side is a hand-written trigger, journal table and watermark.
- `replicate.html`, `replicate.js`: copies logged changes of one table between the two engines, in either direction.
- `tests.js`, `tests-more.js`: the checks. Each is one statement in the syntax of the ISO SQL standard, with the feature code, a description and the expected rows.
- `src/engines.js`: opens the two engines behind one small interface. `src/fb-worker.js` is the Web Worker that firebird-wasm runs in.

`engines.js` and `fb-worker.js` next to the pages are built from `src/` with esbuild; they contain the JavaScript part of firebird-wasm (Apache 2.0).
The engines themselves (the `.wasm` files, and all of PGlite) are loaded from jsDelivr when the page opens.

```
npm install
npm run build
```

To try it locally, serve the repository root with any static file server and open `/sql-lab/`.
