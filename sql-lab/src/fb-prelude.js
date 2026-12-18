// Runs first in the Firebird engine Worker: load the engine's glue script from
// the CDN and tell it where its .wasm file is. The build without threads is
// used, because GitHub Pages cannot send the headers the threaded one needs.
import { cdnArtifacts } from 'firebird-wasm/browser';
const { glueUrl, locateFile } = cdnArtifacts({ threads: false, cdn: 'jsdelivr', version: __FB_VERSION__ });
importScripts(glueUrl);
self.FIREBIRD_WORKER_OPTIONS = { locateFile };
