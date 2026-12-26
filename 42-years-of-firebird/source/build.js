const fs = require('fs'), path = require('path');
// Which book: 'node build.js' draws the history (pages.js); 'node build.js drivers' draws drivers.js.
const arg = process.argv[2], isBook = arg && fs.existsSync(path.join(__dirname, arg + '.js'));
// Which language: BOOK_LANG=it node build.js drivers. The words come from i18n/<book>/<lang>.json, a map of English -> translation.
const K = require('./kit.js'), tr = K.tr, key = isBook ? arg : 'history', LANG = process.env.BOOK_LANG || 'en';
const LANGS = { en: 'English', it: 'Italiano', ro: 'Română', 'pt-br': 'Português (Brasil)', es: 'Español', fr: 'Français', de: 'Deutsch', nl: 'Nederlands', cs: 'Čeština', pl: 'Polski', hu: 'Magyar', ru: 'Русский', 'zh-cn': '简体中文', ja: '日本語', ko: '한국어', tr: 'Türkçe' };
const i18n = path.join(__dirname, 'i18n', key), have = Object.keys(LANGS).filter(l => l === 'en' || fs.existsSync(path.join(i18n, l + '.json')));
if (LANG !== 'en') K.setLang(JSON.parse(fs.readFileSync(path.join(i18n, LANG + '.json'), 'utf8')));
const { pages, warnings, meta = {} } = require(isBook ? `./${arg}.js` : './pages.js');
// Turkish: the small capitals of the titles follow the Turkish rule, which turns i into a dotted capital I. Product names and
// English words that the translation keeps are marked as English, so they are drawn with a plain I.
if (LANG === 'tr') {
  const NAMES = /\b(?:(?:pdo_)?[Ff]irebird\w*|fire-crab|dibi|GitHub|Jaybird|FlameRobin|JavaScript|TypeScript|[Dd]rivers?|[Ww]ire|[Nn]ative|ibase|[Tt]ransaction|rsfbclient|fbclient|fbadmin|migration|profiler|politically|builder|issues?|commits?|Scaffolding|SQLite|PGlite|MariaDB|Lisp|Linux|Entity|Elixir|Doctrine|Delphi|Adminer|Unicode|Microsoft|Windows|LibreOffice|Hibernate|Spring|Django|InterBase|Borland|Wikipedia|Lazarus|Unix|Solaris|Android|Embarcadero|Inprise|Yaffil|Vulcan|Fyracle|WebAssembly|Deno|Prisma|Sequelize|Knex|Diesel|Actix|Axum|Laravel|Symfony|WordPress|Composer|Packagist|PyPI|pip|Qt|wxWidgets)\b/g;
  const mark = (m, h, t) => h + t.replace(NAMES, w => /[iI]/.test(w) ? `<tspan lang="en">${w}</tspan>` : w);
  pages.forEach(pg => { if (pg.art) pg.art = pg.art.replace(/(<text[^>]*class="brush"[^>]*>)([^<]*)/g, mark).replace(/<g class="brush"[^>]*>[\s\S]*?<\/g>/g, g => g.replace(/(<text[^>]*>)([^<]*)/g, mark)); });
}
const M = { dir: '42-years-of-firebird', title: '42 Years of Firebird: An Illustrated History, 1984–2026', short: '42 Years of Firebird', h1: '42 Years of Firebird: an illustrated history, 1984–2026', last: 1, social: [0, 9, pages.length - 1],
  desc: 'An illustrated history of the Firebird relational database: from a spare bedroom in Groton in 1984, through InterBase and Borland, to the open-source phoenix of 2026.', ...meta };
const { esc, defs: paintDefs } = K;
const BASE_URL = `https://mariuz.github.io/${M.dir}/`, up = LANG === 'en' ? '' : '../', att = s => esc(s).replace(/"/g, '&quot;');
for (const k of ['title', 'short', 'h1', 'desc']) M[k] = tr(M[k]);
// Output folder: the published book, one level up, unless another is given.
const base = isBook ? path.join(__dirname, '..', '..', M.dir) : arg || path.join(__dirname, '..'), out = LANG === 'en' ? base : path.join(base, LANG), URL_ = BASE_URL + (LANG === 'en' ? '' : LANG + '/');
const spreads = []; for (let i = 0; i < pages.length; i += 2) spreads.push([i, i + 1]);
const label = i => i === 0 ? tr('Cover') : M.last && i === spreads.length - 1 ? `${tr('Page')} ${i * 2 - 1} ${tr('and one more thing')}` : `${tr('Pages')} ${i * 2 - 1}–${i * 2}`;
const machine = tr('This translation was made by machine and may contain mistakes; the English edition is the reference.');
const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="ink" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .15  0 0 0 0 .08  0 .6 0 0 -.25" result="g0"/><feComposite in="g0" in2="SourceAlpha" operator="in" result="g"/><feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter>
<filter id="plain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="soft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="wash" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".015" numOctaves="3" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70"/><feGaussianBlur stdDeviation="7"/></filter>
${paintDefs()}
</defs></svg>`;
const desc = M.desc;
const html = `<!doctype html>
<html lang="${LANG === 'pt-br' ? 'pt-BR' : LANG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(M.title)}</title>
<meta name="description" content="${att(desc)}">
<link rel="canonical" href="${URL_}">${have.length > 1 ? have.map(l => `
<link rel="alternate" hreflang="${l === 'pt-br' ? 'pt-BR' : l}" href="${BASE_URL}${l === 'en' ? '' : l + '/'}">`).join('') : ''}
<meta property="og:type" content="article">
<meta property="og:title" content="${att(M.short)}">
<meta property="og:description" content="${att(desc)}">
<meta property="og:url" content="${URL_}">
<meta property="og:image" content="${BASE_URL}social.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 110'%3E%3Cpath d='M50 108C8 100 2 60 24 32c2 14 8 20 16 20C34 22 52 10 70 0c-4 24 20 34 24 64 2 26-18 42-44 44z' fill='%23e8452c'/%3E%3Cpath d='M52 104c-22-4-24-28-8-42 4 10 12 10 16 2 4-8 6-12 8-18 14 24 12 54-16 58z' fill='%23ffd84d'/%3E%3C/svg%3E">
<link rel="preload" href="${up}fonts/CrimsonText.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:"Crimson Text";src:url(${up}fonts/CrimsonText.woff2) format("woff2");font-display:block}
@font-face{font-family:"Alegreya SC";src:url(${up}fonts/AlegreyaSC.woff2) format("woff2");font-display:block}
:root{--bg:#f6f1e8;--text:#2a1a22;--muted:#6d5a60;--line:#ddd2c2;--card:#fffdf7;--accent:#b5400f}
@media (prefers-color-scheme:dark){:root{--bg:#1b1519;--text:#f1e8e2;--muted:#b5a5a5;--line:#3d3136;--card:#271e23;--accent:#ff9a5c}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:inherit;text-decoration-color:var(--accent);text-underline-offset:3px}a:hover{color:var(--accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
main{max-width:1120px;margin:0 auto;padding:16px 16px 48px}
h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:16px}
nav button,nav select{font:inherit;height:44px;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:6px}
nav button{width:44px;font-size:20px;line-height:1;cursor:pointer}nav button:disabled{opacity:.35;cursor:default}
nav select{padding:0 12px;min-width:0;max-width:270px}
.spread{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:0 auto;max-width:max(640px,calc((100vh - 110px)*1.46))}
.js .spread:not(.on){display:none}
.spread+.spread{margin-top:48px}.js .spread+.spread{margin-top:0}
article{min-width:0;scroll-margin-top:90px}
.sheet{display:block;width:100%;height:auto;border:1px solid var(--line);background:#fffdf7;font-family:"Crimson Text","Alegreya SC",Georgia,serif}
.sheet .brush{font-family:"Alegreya SC","Crimson Text",Georgia,serif}
h2{font-size:21px;line-height:1.3;margin:22px 0 8px;font-weight:600}
p{margin:0 0 16px}
.src{font-size:14px;color:var(--muted)}.src b{font-weight:600}
.src ul{margin:4px 0 0;padding:0;list-style:none}.src li{margin:4px 0;overflow-wrap:anywhere}
footer{border-top:1px solid var(--line);color:var(--muted);font-size:14px}
footer div{max-width:1120px;margin:0 auto;padding:20px 16px 32px}
@media (max-width:720px){.spread{grid-template-columns:minmax(0,1fr);gap:32px;max-width:640px}main{padding:8px 10px 40px}nav{position:sticky;top:0;z-index:2;background:var(--bg);padding:8px 0;margin-bottom:8px}}
@media print{nav,footer{display:none}.js .spread:not(.on){display:grid}.spread{break-after:page}body{background:#fff;color:#000}}
</style>
</head>
<body>
<script>document.documentElement.classList.add('js')</script>
${defs}
<main>
<h1>${esc(M.h1)}</h1>
<nav aria-label="${att(tr('Pages'))}">
<button id="prev" aria-label="${att(tr('Previous pages'))}">‹</button>
<select id="pick" aria-label="${att(tr('Go to pages'))}">${spreads.map((_, i) => `<option value="${i}">${label(i)}</option>`).join('')}</select>
<button id="next" aria-label="${att(tr('Next pages'))}">›</button>${have.length > 1 ? `
<select id="lang" aria-label="${att(tr('Language'))}">${have.map(l => `<option value="${up}${l === 'en' ? '' : l + '/'}"${l === LANG ? ' selected' : ''} lang="${l}">${LANGS[l]}</option>`).join('')}</select>` : ''}
</nav>
${spreads.map((s, i) => `<section class="spread${i ? '' : ' on'}" aria-label="${label(i)}">${s.map(n => pages[n]).map(g => `
<article id="${g.slug}">
<svg class="sheet" viewBox="0 0 700 980" role="img" aria-label="${att(tr(g.alt))}">${g.art}</svg>
<h2>${esc(tr(g.title))}</h2>
<p>${esc(tr(g.text))}</p>${g.src.length ? `
<div class="src"><b>${g.slug === 'about' ? tr('Links') : tr('Sources')}</b><ul>${g.src.map(([t, u]) => `<li><a href="${u}">${esc(tr(t))}</a></li>`).join('')}</ul></div>` : ''}
</article>`).join('')}
</section>`).join('\n')}
</main>
<footer><div>${esc(tr('Published by'))} <a href="https://mariuz.github.io/">Mariuz</a>. ${esc(tr('Get Firebird at'))} <a href="https://firebirdsql.org/">firebirdsql.org</a>. ${esc(tr('An independent page, not an official Firebird Project publication. Firebird, InterBase and other names belong to their owners. Lettering: Crimson Text and Alegreya SC, under the SIL Open Font License.'))}${LANG === 'en' ? '' : ` ${esc(machine)} <a href="../" lang="en" hreflang="en">English</a>.`}</div></footer>
<script>
(function(){
  var S=[].slice.call(document.querySelectorAll('.spread')),pick=document.getElementById('pick'),lang=document.getElementById('lang'),prev=document.getElementById('prev'),next=document.getElementById('next'),cur=0;
  function show(i,push){
    i=Math.max(0,Math.min(S.length-1,i));
    S.forEach(function(s,k){s.classList.toggle('on',k===i)});
    if(i!==cur)window.scrollTo(0,0);
    cur=i;pick.value=i;prev.disabled=i===0;next.disabled=i===S.length-1;
    if(push)history.pushState(null,'',i?'#'+S[i].querySelector('article').id:location.pathname+location.search);
  }
  function fromHash(){
    var el=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1))),s=el&&el.closest('.spread');
    show(s?S.indexOf(s):0);
    if(s&&el!==s.querySelector('article')&&innerWidth<=720)el.scrollIntoView();
  }
  prev.onclick=function(){show(cur-1,1)};next.onclick=function(){show(cur+1,1)};
  pick.onchange=function(){show(+pick.value,1)};
  if(lang)lang.onchange=function(){location.href=lang.value+location.hash};
  addEventListener('keydown',function(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.target===pick||e.target===lang)return;
    if(e.key==='ArrowRight'&&cur<S.length-1)show(cur+1,1);else if(e.key==='ArrowLeft'&&cur>0)show(cur-1,1);
  });
  addEventListener('popstate',fromHash);addEventListener('hashchange',fromHash);
  var x0,y0;addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>70&&Math.abs(dy)<40&&!(window.visualViewport&&visualViewport.scale>1.05)){var n=cur+(dx<0?1:-1);if(n>=0&&n<S.length)show(n,1)}},{passive:true});
  fromHash();
})();
</script>
</body>
</html>
`;
(async () => {
  if (process.env.BOOK_COLLECT) { fs.mkdirSync(i18n, { recursive: true }); fs.writeFileSync(path.join(i18n, 'en.json'), JSON.stringify([...K.I18N.seen.keys()], null, 1) + '\n'); return console.log(key, K.I18N.seen.size, 'strings'); }
  fs.mkdirSync(path.join(base, 'fonts'), { recursive: true }); fs.mkdirSync(out, { recursive: true });
  const w = require('wawoff2');
  if (LANG === 'en') for (const f of ['CrimsonText', 'AlegreyaSC']) {
    fs.writeFileSync(path.join(out, 'fonts', f + '.woff2'), await w.compress(fs.readFileSync(`${__dirname}/fonts/${f}.ttf`)));
  }
  fs.writeFileSync(path.join(out, 'index.html'), html);
  const tmp = path.join(__dirname, 'preview', LANG === 'en' ? '' : LANG); fs.mkdirSync(tmp, { recursive: true });
  // contact sheets for checking the art by eye, and the social card
  const doc = html.match(/<html[^>]*>/)[0] + '<meta charset=utf-8>', head = html.match(/<style>[\s\S]*?<\/style>/)[0].replace(/url\((\.\.\/)?fonts/g, `url(file:///${path.resolve(base).replace(/\\/g, '/')}/fonts`);
  const svg = (g, w) => `<svg class="sheet" style="width:${w}px;flex:none" viewBox="0 0 700 980">${g.art}</svg>`;
  for (let i = 0; i < pages.length; i += 2) fs.writeFileSync(`${tmp}/sheet${i / 2}.html`, `${doc}${head}${defs}<div style="display:flex">${svg(pages[i], 700)}${svg(pages[i + 1], 700)}</div>`);
  fs.writeFileSync(`${tmp}/social.html`, `${doc}${head}<style>body{background:#fff6e2;overflow:hidden}</style>${defs}<div style="display:flex;gap:18px;padding:0 40px;height:630px;align-items:center;justify-content:center">${svg(pages[M.social[0]], 432)}${svg(pages[M.social[1]], 330)}${svg(pages[M.social[2]], 330)}</div>`);
  console.log(key, LANG, pages.length, 'pages', (html.length / 1024 | 0) + 'KB', warnings.length ? '\n' + warnings.join('\n') : 'no text warnings', K.I18N.missing.size ? `, ${K.I18N.missing.size} strings not translated: ${[...K.I18N.missing].map(s => s.slice(0, 40)).join(' | ')}` : '');
})();
