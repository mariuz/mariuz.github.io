// Translations of the four books.
//   node i18n.js collect     writes i18n/<book>/en.json: every English string a book draws or prints
//   node i18n.js build       builds every book in English and in every language that has i18n/<book>/<lang>.json
//   node i18n.js build it    builds one language only
// A translation file is a JSON map of English string -> translation. A string that is missing stays in English.
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const books = { history: [], drivers: ['drivers'], engine: ['engine'], standard: ['standard'], rust: ['rust'], dotnet: ['dotnet'], flamerobin: ['flamerobin'], jaybird: ['jaybird'], python: ['python'], php: ['php'], odbc: ['odbc'], nodejs: ['nodejs'], go: ['go'] };
const [cmd, only] = process.argv.slice(2);
const run = (args, env) => process.stdout.write(execFileSync(process.execPath, ['build.js', ...args], { cwd: __dirname, env: { ...process.env, ...env } }));
for (const [key, args] of Object.entries(books)) {
  if (cmd === 'collect') { run(args, { BOOK_COLLECT: '1' }); continue; }
  const dir = path.join(__dirname, 'i18n', key);
  const langs = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'en.json').map(f => f.slice(0, -5)) : [];
  for (const l of ['en', ...langs]) if (!only || l === only || l === 'en') run(args, { BOOK_LANG: l });
}
