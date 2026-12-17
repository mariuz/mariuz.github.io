// Renders ../social.png (1200x630) from preview/social.html with headless Edge, Chrome or Chromium.
// Run build.js first. Set BROWSER_PATH if the browser is somewhere unusual.
const { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const { pathToFileURL } = require('url');
const browser = [process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => p && fs.existsSync(p));
if (!browser) { console.error('No browser found. Set BROWSER_PATH.'); process.exit(1); }
const out = path.resolve(process.argv[2] || path.join(__dirname, '..', 'social.png'));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'book-'));
fs.rmSync(out, { force: true });
spawnSync(browser, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${profile}`,
  '--window-size=1200,630', `--screenshot=${out}`, pathToFileURL(path.join(__dirname, 'preview', 'social.html')).href], { stdio: 'ignore' });
// On Windows the launcher can return before the picture is written.
const end = Date.now() + 20000;
(function wait() {
  if (fs.existsSync(out) && fs.statSync(out).size) return console.log('wrote', out);
  if (Date.now() > end) { console.error('No picture was written.'); process.exit(1); }
  setTimeout(wait, 300);
})();
