// node build.mjs  -> engines.js and fb-worker.js next to index.html
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
const ver = p => JSON.parse(readFileSync('node_modules/' + p + '/package.json', 'utf8')).version;
const define = {
  __FB_VERSION__: JSON.stringify(ver('firebird-wasm')),
  __PG_VERSION__: JSON.stringify(ver('@electric-sql/pglite')),
};
const common = { bundle: true, ignoreAnnotations: true, minify: process.env.NOMIN ? false : true, platform: 'browser', target: 'es2022', define, logLevel: 'info',
  external: ['node:*', 'fs', 'path', 'module', 'worker_threads', 'os', 'crypto', 'url', 'node-firebird-driver*', 'https://*'] };
await build({ ...common, entryPoints: ['src/engines.js'], outfile: 'engines.js', format: 'esm' });
await build({ ...common, entryPoints: ['src/fb-worker.js'], outfile: 'fb-worker.js', format: 'iife' });
