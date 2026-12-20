// Firebird and Python in 2026, pages 18 to 25: Django, the legacy drivers, the projects around, PyPI, the numbers on GitHub, the people, what is open.
const { K, A, MUT, CODE } = require('./rust-kit.js');
const { T, at, el, R, wash, shadow, check, tone, line } = K;
module.exports = ({ page, sheet, D, logo, M }) => {

/* ---------- Django ---------- */
sheet('django', 'Django: two days in August',
  'Two drawings. First, a dated list of seven releases of django-firebird on 11 and 12 August 2026, from 5.0 to 5.1.1. Second, the compatibility table from its README: 5.1.x for Django 6.1, 5.0.x for Django 5.2, and 2.2.x for Django 2.2 with the fdb driver.',
  'Django’s documentation has a short list of database backends kept outside Django, and Firebird is on it, with a link to the package django-firebird. At the start of 2026 that link led to a backend for Django 2.2, a version of Django that left support in 2022; its last release, 2.2.2, was from May 2024 and used the legacy driver fdb. On 11 and 12 August 2026 the project made seven releases in two days and came out the other side as a backend for current Django. Version 5.0 is for Django 5.2, the long-term support release, and it changes the foundations: it runs on firebird-driver 2 and no longer on fdb, needs Python 3.11 and Firebird 3, uses Firebird’s native BOOLEAN, and renames the Python package from firebird to django_firebird, so the ENGINE setting of every project has to change. Versions 5.0.1 to 5.0.3, the same day, add automated tests against Firebird 3, 4, 5 and a Firebird 6 snapshot, documentation, and fixes to the schema editor. Version 5.1, the next morning, moves the main branch to Django 6.1, with database-level ON DELETE actions and composite primary keys; 5.0.4 and 5.1.1 follow within hours and declare Python 3.14. Two lines are now kept: stable/5.0.x for Django 5.2 and master for Django 6.1. There is no line for Django 6.0. A disclosure belongs here: the repository is Maximiliano Robaina’s, but all seven releases and 30 of the 36 commits of 2026 on master were made by mariuz, the publisher of this site; the other six are automatic dependency updates. Since August the branch has had only those updates, the latest on 13 December. One issue is open, about UUID fields, from 2018.',
  ['dj', 'djReadme', 'djLog50', 'djLog51', 'djRel', 'pyDj', 'djCommits', 'dj103', 'djDocs'], [
    [416, s => s.cap('Seven releases in two days').tl(20, 58, [
      ['11 Aug', '5.0: Django 5.2 on firebird-driver 2; the package is now django_firebird', '17:09', D.ok],
      ['11 Aug', '5.0.1: tests on Firebird 3, 4, 5 and a 6 snapshot', '18:48', D.ok],
      ['11 Aug', '5.0.2 and 5.0.3: documentation; schema editor fixes', '20:59', D.ok],
      ['12 Aug', '5.1: Django 6.1; ON DELETE in the database, composite keys', '07:24', D.ok],
      ['12 Aug', '5.0.4: a Firebird 6 collation fix; Python 3.13 and 3.14', '10:24', D.ok],
      ['12 Aug', '5.1.1: Python 3.14 declared and tested', '10:25', D.ok]], { tw: 84, max: 392, c: D.dj, gap: 12 })
      .t(24, 384, 'Times are PyPI upload times, in UTC.', 17, { c: MUT, max: 580 })],
    [406, s => s.cap('The compatibility table of its README').grid(15, 60, 600, [0, 150, 258, 384], ['django-firebird', 'Django', 'Firebird', 'Driver and Python'], [
      ['5.1.x, master', '6.1', '3, 4, 5', 'firebird-driver 2; Python 3.12 to 3.14'],
      ['stable/5.0.x', '5.2 LTS', '3, 4, 5', 'firebird-driver 2; Python 3.11 to 3.12'],
      ['stable/2.2.x', '2.2', '2.x', 'fdb; Python 3']], { size: 17, pad: 12, marks: [D.dj, D.dj, D.grey] })
      .t(24, 290, 'Firebird 6 snapshots run in its CI as an informational target.', 18, { max: 580 })
      .t(24, 318, 'On PyPI, 5.0.4 declares Python 3.11 to 3.14, more than the table says.', 18, { c: MUT, max: 580 })
      .t(24, 346, 'There is no release line for Django 6.0.', 18, { c: MUT, max: 580 }), 1],
  ]);

sheet('django-more', 'The other Django backends',
  'Two drawings. First, a table of six Django backends for Firebird with their last sign of life and a verdict: django-firebird maintained; django-firebird-backend one release in January 2026; djfirebirdsql silent since 2021; and three old forks from 2013, 2014 and 2018. Second, a settings file for Django with the ENGINE line django_firebird.',
  'Asked plainly, which Django backends for Firebird are maintained at the end of 2026, the answer is one: django-firebird, from maxirobaina/django-firebird, for Django 5.2 and 6.1. Everything else is either new and already quiet, or old. The new one is django-firebird-backend, by joseanoxp. It appeared on 7 January 2026 with a single release, 0.1.1, declaring Django 5.0, 5.1 and 6.0 on firebird-driver, and its README claims Firebird 2.5 to 5; the repository has four commits, all from that day, and nothing since. For seven months it was the only backend on PyPI for a current Django. It is worth knowing about for one more reason: it too installs a Python module named django_firebird, the same name django-firebird 5 took in August. Whether the two can be installed side by side was not tested for this book; do not install both. The old ones are these. djfirebirdsql, by Hajime Nakagami, is the only backend built on the pure Python driver; its last release is 0.3.0 of August 2020, for Django 3.1, and its last commit is from December 2021. nakagami/django-firebird is a fork of the main project last pushed in March 2014, sometimes mistaken for the source of the PyPI package. idlesign/django-firebird is archived, last pushed in 2013, and mariuz/django-firebird-1.4 stopped in 2018. So a Django project on the pure Python driver has no current backend. And a project on Django 6.0 has only the dormant newcomer, since django-firebird went from 5.2 straight to 6.1.',
  ['dj', 'pyDj', 'djBackend', 'pyDjBackend', 'djSql', 'pyDjSql', 'djFork', 'djReadme', 'djLog50', 'djDocs'], [
    [470, s => s.cap('Maintained, or not').grid(15, 60, 600, [0, 220, 414], ['Backend', 'Last sign of life', 'In 2026'], [
      ['django-firebird', '5.1.1, 12 August 2026; commits to 13 December', 'maintained: Django 5.2, 6.1'],
      ['django-firebird-backend', '0.1.1, 7 January 2026; no commit since', 'new, then dormant'],
      ['djfirebirdsql', '0.3.0, August 2020; last commit December 2021', 'not maintained: Django 3.1'],
      ['nakagami/django-firebird', 'a fork, last pushed March 2014', 'not maintained'],
      ['mariuz/django-firebird-1.4', 'last pushed 2018', 'not maintained'],
      ['idlesign/django-firebird', 'archived; last pushed 2013', 'archived']], { size: 17, pad: 12, marks: [D.ok, D.open, D.grey, D.grey, D.grey, D.grey] })],
    [352, s => {
      s.cap('settings.py for django-firebird 5');
      s.a(shadow(215, 330, 190, 5) + R(20, 60, 400, 268, '#fffdf4', 4) + R(20, 60, 400, 28, D.dj, 4));
      s.t(34, 80, 'settings.py', 16, { c: '#fff' });
      ['DATABASES = {', '    "default": {', '        "ENGINE": "django_firebird",', '        "NAME": "/data/app.fdb",', '        "USER": "app",', '        "PASSWORD": "...",', '        "HOST": "localhost",', '        "PORT": "3050",', '    }', '}'].forEach((l, i) => s.t(34, 112 + i * 22, l.replace(/^ +/, m => '\u00a0'.repeat(m.length)), 17, { c: CODE, max: 370 }));
      s.t(436, 120, 'Before 5.0 the', 17, { c: MUT, max: 176 }).t(436, 142, 'ENGINE line was', 17, { c: MUT, max: 176 }).t(436, 164, '"firebird".', 17, { c: CODE, max: 176 });
      s.logo('fb', 470, 200, 110);
    }, 1],
  ]);

/* ---------- legacy ---------- */
sheet('legacy', 'The old guard',
  'Two drawings. First, a table of four older packages: fdb 2.0.4 of July 2025, djfirebirdsql 0.3.0 of 2020, the interbase driver 1.0.1 of April 2025, and the 1.10 line of firebird-driver. Second, a bar chart of downloads in the last month: firebird-driver about 204 thousand, fdb about 93 thousand, firebirdsql about 73 thousand.',
  'fdb was the Firebird driver for Python for most of a decade. Its first release on PyPI is 0.7.0, of 21 December 2011, and it grew out of the still older KInterbasDB. Today its own description on PyPI reads “Legacy Python driver for Firebird 2.5”, and its README is blunt: it is for “Firebird version 2.5., with limited support for Firebird 3.0. It does NOT support Firebird 4 and newer”, and it “is not actively developed and its maintenance is very limited”. The latest release, 2.0.4, is from 22 July 2025; there was none in 2026. The repository did move three times this year: a pull request with fixes for Python 3.13 by pattems, merged on 17 October and not released, and two small commits by the maintainer on 9 December, one of which adds an “agent skill” describing fdb 2.0.4 to AI coding tools. Eighteen issues are open, the newest from February 2023 and titled “Dont work with sqlalchemy 2.0”. And yet fdb is far from gone. pypistats.org counted about 93,000 downloads of it in the last month, more than the 73,000 of firebirdsql; such counts include mirrors and automated builds, but they say that many installations still ask for it. During 2026 the frameworks let go of it: sqlalchemy-firebird in May, django-firebird in August. Apache Superset’s Firebird settings still name it. Three smaller relics: issue #77 of the driver reports a crash in its 1.10 line and that a fix was not carried back to it; Embarcadero’s interbase package, a driver for InterBase and not for Firebird, is at 1.0.1 of April 2025 with nothing in 2026; and djfirebirdsql was on the previous page. Not confirmed for this book: the present state of KInterbasDB itself, which is not on PyPI’s index.',
  ['fdb', 'fdbReadme', 'pyFdb', 'stFdb', 'fdb125', 'fdb111', 'stPfs', 'stDrv', 'drv77', 'interbase', 'pyIb', 'superset', 'saCommits', 'djLog50'], [
    [416, s => s.cap('Old, and how old').grid(15, 60, 600, [0, 178, 384], ['Package', 'Latest release', 'Status in 2026'], [
      ['fdb', '2.0.4, 22 July 2025', 'legacy; for Firebird 2.5; three commits, no release'],
      ['firebird-driver 1.10', 'the line before 2.0', 'issue #77: a fix not carried back'],
      ['djfirebirdsql', '0.3.0, 10 August 2020', 'no commit since 2021'],
      ['interbase', '1.0.1, 11 April 2025', 'for InterBase, by Embarcadero; nothing in 2026']], { size: 17, pad: 11, marks: [D.grey, D.nat, D.grey, D.grey] })
      .dots(24, 350, ['fdb supports Python 2.7 and 3.4 or newer, by its metadata', 'fdb does not support Firebird 4 or newer, by its README'], 32, 18, 560, D.grey)],
    [406, s => s.cap('Downloads from PyPI in the last month').bars(24, 66, [['firebird-driver', 203870, '203,870', D.nat], ['sqlalchemy-firebird', 94926, '94,926', D.sa], ['fdb', 92891, '92,891', D.grey], ['firebirdsql', 73368, '73,368', D.pure], ['django-firebird', 2121, '2,121', D.dj]], { lw: 180, bw: 300, step: 40, size: 18, bh: 20 })
      .t(24, 296, 'Read from pypistats.org on 20 December 2026.', 18, { max: 580 })
      .t(24, 322, 'The counts include mirrors and automated builds, not only people.', 18, { c: MUT, max: 580 })
      .t(24, 348, 'fdb, without a release since 2025, is still third.', 18, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- around ---------- */
sheet('around', 'Around the drivers',
  'Two drawings. First, a table of six projects that connect Firebird to Python tools and what each did in 2026: dbt-firebird, Apache Superset, firebirdsql-run, Products.FirebirdDA, the firebird-embedded wheels and several MCP servers. Second, a list of tools in which no Firebird support was found: Peewee, Pony ORM, Tortoise ORM, Piccolo, SQLGlot, Ibis, Airflow, Airbyte.',
  'Beyond SQLAlchemy and Django the map is thin, with a few new dots. dbt, the tool that builds data warehouses from SQL models, got its first Firebird adapter on 28 September 2026: dbt-firebird, by flozer, built on firebird-driver for Firebird 3 to 5, one release so far and commits up to 16 December. Apache Superset, the dashboard tool, has had a Firebird engine file for years, and it was touched twice in December 2026, for epoch columns and time grains; but its metadata still asks for sqlalchemy-firebird between 0.7 and 0.8 and gives a firebird+fdb:// address, which does not match the dialect’s current release. Whether Superset works with sqlalchemy-firebird 2.2.0 was not tested here. firebirdsql-run, a small wrapper around firebirdsql, made one release, 1.2.2, on 11 October. Products.FirebirdDA, Hajime Nakagami’s database adapter for the Zope application server, made two: 0.8.0 on 11 June, which accepts firebird-driver as an alternative to firebirdsql, and 0.8.1 on 4 December. The year also produced a handful of MCP servers written in Python, small programs that let an AI assistant query a Firebird database: firebird-mcp on PyPI since 17 October, built on firebirdsql, and at least four more on GitHub, all created in 2026 and none with a star yet. Anything that accepts a SQLAlchemy address can in principle use the dialect: pandas, SQLModel, Jupyter’s SQL magics. No Firebird-specific documentation was found in those projects. And several well-known tools have no Firebird support that this book could find in their source: the ORMs Peewee, Pony, Tortoise and Piccolo, the SQL translator SQLGlot, Ibis, and the connector lists of Airflow and Airbyte.',
  ['dbt', 'pyDbt', 'superset', 'run', 'pyRun', 'zope', 'pyZope', 'mcp1', 'pyMcp', 'mcp2', 'mcp3', 'mcp4', 'emb', 'peewee', 'pony', 'tortoise', 'sqlglot', 'ibis', 'airflow', 'odbc'], [
    [470, s => s.cap('What moved in 2026').grid(15, 60, 600, [0, 190], ['Project', 'In 2026'], [
      ['dbt-firebird', 'new: 0.1.1 on 28 September; a dbt adapter on firebird-driver'],
      ['Apache Superset', 'its Firebird engine file changed on 8 and 18 December; it still names fdb'],
      ['firebirdsql-run', '1.2.2 on 11 October; a wrapper around firebirdsql'],
      ['Products.FirebirdDA', '0.8.0 and 0.8.1; the Zope adapter now also takes firebird-driver'],
      ['firebird-embedded', 'new: the engine as wheels, 21 October, by IBPhoenix'],
      ['MCP servers', 'new: firebird-mcp 0.1.0 on PyPI, and four more on GitHub']], { size: 17.5, pad: 13, marks: [D.nat, D.sa, D.pure, D.pure, D.fb, D.grey] })],
    [352, s => s.cap('No Firebird support found in their source').dots(24, 86, ['Peewee, Pony ORM, Tortoise ORM, Piccolo', 'SQLGlot and Ibis', 'Apache Airflow: no Firebird provider', 'Airbyte: no Firebird source connector', 'Meltano and Singer: a tap last pushed in 2022'], 38, 19, 420, D.grey)
      .t(24, 300, 'Looked for on 20 December 2026; a search can miss things.', 17, { c: MUT, max: 440 }).logo('py', 450, 100, 44), 1],
  ]);

/* ---------- PyPI ---------- */
sheet('pypi', 'On PyPI',
  'Two drawings. First, four install commands, one for each main package. Second, a table of ten packages with the number of releases each made in 2026 and the date of the latest.',
  'Every package in this book is installed from the Python Package Index. The names to type are firebird-driver, firebirdsql, sqlalchemy-firebird and django-firebird; the two frameworks’ packages pull in firebird-driver by themselves. None of them brings the Firebird client library: for firebird-driver you still need fbclient from a Firebird installation, or, for embedded use since October, the firebird-embedded wheel that matches your Firebird version. firebirdsql needs nothing more; add pycryptodome if you use wire encryption with Firebird 3 and want it faster, and passlib only for Legacy_Auth. The table counts uploads in 2026. The two drivers made twelve releases between them, the driver’s companions seven, the frameworks eight, and the three newcomers among dialects and backends eleven. What PyPI’s metadata says is not always what the README says: firebirdsql declares no minimum Python and no dependencies, firebird-qa declares Python 3.8 while its README asks for 3.11, and fdb is “BSD” in its classifier, “MIT” in its README and something of its own in its licence file. Who holds the keys to each project on PyPI cannot be read from outside; what can be seen is that sqlalchemy-firebird 2.2.0 was uploaded by GitHub Actions through Trusted Publishing, and that a request to do the same for firebird-driver has been open since November 2025 (#60). Download counts are on the page before this one. They come from pypistats.org and cover the last month only; no all-time totals were read.',
  ['pyDrv', 'pyPfs', 'pySa', 'pyDj', 'pyBase', 'pyLib', 'pyQa', 'pyEmb', 'pySaSql', 'pySaAsync', 'pyDjBackend', 'pyFdb', 'pfsProj', 'pfsReadme', 'fdbReadme', 'drv60', 'saCommits', 'stDrv'], [
    [330, s => {
      s.cap('Four commands');
      [['pip install firebird-driver', 'and fbclient, or the firebird-embedded wheel', D.nat], ['pip install firebirdsql', 'nothing else is needed', D.pure], ['pip install sqlalchemy-firebird', 'brings SQLAlchemy 2 and firebird-driver', D.sa], ['pip install django-firebird', 'brings firebird-driver; Django 6.1, or 5.2 with 5.0.4', D.dj]].forEach(([c, d, col], i) => {
        s.a(shadow(315, 122 + i * 66, 280, 4) + R(20, 62 + i * 66, 590, 56, '#fffdf4', 4) + R(20, 62 + i * 66, 9, 56, col, 2));
        s.t(40, 86 + i * 66, c, 20, { c: CODE, max: 560 }).t(40, 108 + i * 66, d, 16, { c: MUT, max: 560 });
      });
    }],
    [492, s => s.cap('Releases on PyPI in 2026').grid(15, 60, 600, [0, 236, 330], ['Package', 'In 2026', 'Latest'], [
      ['firebird-driver', '4', '2.1.2, 31 October'],
      ['firebirdsql', '8', '1.5.1, 9 November'],
      ['sqlalchemy-firebird', '1', '2.2.0, 21 May'],
      ['django-firebird', '7', '5.1.1, 12 August'],
      ['firebird-base, firebird-lib', '2 and 2', '2.0.4 and 2.1.0, 23 October'],
      ['firebird-qa', '3', '0.22.2, 27 March'],
      ['firebird-embedded', '6 wheels', '5.0.4.4, 21 October; new'],
      ['sqlalchemy-firebirdsql', '3', '0.3.0, 25 October; new'],
      ['sqlalchemy-firebird-async', '7', '0.2.5, 20 July; new'],
      ['django-firebird-backend', '1', '0.1.1, 7 January; new'],
      ['fdb', 'none', '2.0.4, 22 July 2025']], { size: 16.5, pad: 8, marks: [D.nat, D.pure, D.sa, D.dj, D.nat, D.nat, D.fb, D.pure, D.sa, D.dj, D.grey] }), 1],
  ]);

/* ---------- numbers ---------- */
sheet('numbers', 'The numbers on GitHub',
  'Two drawings. First, a table of eight repositories with their stars, forks, commits in 2026, issues opened in 2026 and pull requests merged in 2026. Second, a bar chart of commits on the master branch of python3-driver in each month of 2026: two in January, ten in April, five in May, 45 in October, one in November and three in December.',
  'Counted from the GitHub API on 20 December 2026, on each repository’s default branch. These are small projects by GitHub’s measure, and the stars say so: 82 for pyfirebirdsql, 70 for django-firebird, 63 for fdb, 40 for the official driver, 32 for the SQLAlchemy dialect. The work of the year is in the commit column. pyfirebirdsql took 114 commits, half of them, 57, in October alone, before version 1.5.0. python3-driver took 66, of which 45 fall in October too, before 2.1.0; from June to September it took none. django-firebird took 36, 28 of them in August. sqlalchemy-firebird took 28 on its main branch, 26 of them in May, and 35 more on the unreleased branch v3.0. firebird-qa stands apart with 972, because it holds the engine’s tests and gains several every day. Issues are few everywhere: eight opened in the driver’s tracker in the year and eleven closed, six opened in pyfirebirdsql and ten closed, four in the dialect, none in django-firebird, where fourteen old ones were closed. Pull requests tell who takes outside help: pyfirebirdsql merged 19 of the 22 opened in 2026, python3-driver 11 of 13. Open today are five issues and two pull requests in the driver, two and two in pyfirebirdsql, three and four in the dialect, one and none in django-firebird, and eighteen issues in fdb. A caution on reading these: a merge commit counts as a commit, GitHub counts only the default branch, and a project that squashes its changes looks quieter than one that does not.',
  ['drv', 'drvCommits', 'drvIssues26', 'drvPulls26', 'pfs', 'pfsCommits', 'pfsIssues26', 'pfsPulls26', 'sa', 'saCommits', 'saV3', 'dj', 'djCommits', 'qa', 'qaCommits', 'fdb', 'base', 'lib'], [
    [470, s => s.cap('Counted on 20 December 2026').grid(15, 60, 600, [0, 184, 246, 308, 406, 494], ['Repository', 'Stars', 'Forks', 'Commits', 'Issues', 'Merged'], [
      ['python3-driver', '40', '18', '66', '8', '11'],
      ['pyfirebirdsql', '82', '33', '114', '6', '19'],
      ['sqlalchemy-firebird', '32', '20', '28', '4', '6'],
      ['django-firebird', '70', '47', '36', '0', '6'],
      ['python3-base', '5', '0', '32', '0', '0'],
      ['python3-lib', '3', '3', '26', '0', '1'],
      ['firebird-qa', '6', '12', '972', '0', '5'],
      ['fdb', '63', '29', '3', '0', '1']], { size: 17.5, pad: 11, marks: [D.nat, D.pure, D.sa, D.dj, D.nat, D.nat, D.nat, D.grey] })
      .t(24, 440, 'Commits, issues opened and pull requests merged are those of 2026.', 17, { c: MUT, max: 580 })],
    [352, s => s.cap('python3-driver: commits on master, month by month').bars(24, 60, M.drv, { lw: 120, bw: 330, step: 23, size: 17, bh: 14, c: D.nat }), 1],
  ]);

/* ---------- people ---------- */
sheet('people', 'Who did the work',
  'Two drawings. First, a table of five repositories with the authors of their commits in 2026: Pavel Císař with 55 of 66 in python3-driver; Hajime Nakagami with 74 of 114 in pyfirebirdsql, then mariuz, Copilot and Claude; F. D. Castel with all 28 in sqlalchemy-firebird; mariuz with 30 of 36 in django-firebird; Pavel Zotov with 955 of 972 in firebird-qa. Second, a list of four observations about AI tools in these projects.',
  'Each of these projects rests on one person. Pavel Císař wrote 55 of the 66 commits of the year in python3-driver, all 32 in python3-base and 25 of 26 in python3-lib, and is the listed author of all of them and of fdb. Hajime Nakagami wrote 74 of the 114 in pyfirebirdsql and all 13 in the new SQLAlchemy dialect for it. F. D. Castel wrote all 28 on the main branch of sqlalchemy-firebird and all 35 on its v3.0 branch, and six in python3-driver besides. Pavel Zotov wrote 955 of the 972 in firebird-qa. Outside help exists and is welcome where it comes: Artyom Abakumov’s trace plugins in the driver, attid’s non-blocking socket and Arvid Müllern-Aspegren’s arraysize work in pyfirebirdsql, pattems’ Python 3.13 fixes in fdb. The second name in two of the lists is mariuz, the publisher of this site: 14 commits in pyfirebirdsql and 30 of the 36 in django-firebird, including all its releases. Readers should weigh this book’s account of those two projects with that in mind. One thing is new in 2026 and visible in the commit logs themselves. In pyfirebirdsql, ten commits of the year carry GitHub’s Copilot agent as author and nine carry Claude. The official driver, firebird-base and firebird-lib each ship an “agent skill” and a generated llms.txt for AI coding tools since October, and fdb got a skill in December. That is the opposite of the rule in Jaybird, Firebird’s Java driver, whose contributing guide refuses AI-generated contributions, as another book on this site describes. Neither Python driver has a written policy on the matter that this book found.',
  ['drvGraph', 'drvCommits', 'pfsGraph', 'pfsCommits', 'saGraph', 'saCommits', 'saV3', 'djCommits', 'qaCommits', 'drv68', 'pfs128', 'pfs134', 'fdb125', 'drvLog', 'baseLog', 'libLog', 'book8'], [
    [470, s => s.cap('Commit authors in 2026, default branches').grid(15, 60, 600, [0, 176, 256], ['Repository', 'Commits', 'By whom'], [
      ['python3-driver', '66', 'Pavel Císař 55, fdcastel 6, Artyom Abakumov 3, two others 1 each'],
      ['pyfirebirdsql', '114', 'Hajime Nakagami 74, mariuz 14, Copilot 10, Claude 9, Arvid Müllern-Aspegren 4, three others 1 each'],
      ['sqlalchemy-firebird', '28', 'F. D. Castel 28'],
      ['django-firebird', '36', 'mariuz 30, dependabot 6'],
      ['firebird-qa', '972', 'Pavel Zotov 955, Anton Zuev 7, Dmitry Yemanov 6, Pavel Císař 4']], { size: 18, pad: 14, marks: [D.nat, D.pure, D.sa, D.dj, D.nat] })],
    [352, s => s.cap('AI tools in the commit logs').list(24, 88, ['pyfirebirdsql: 10 commits by Copilot, 9 by Claude', 'firebird-driver 2.1.0: an agent skill and llms.txt', 'firebird-base and firebird-lib: the same, in October', 'fdb: an agent skill added on 9 December'], 40, 19, 560, D.who)
      .t(24, 262, 'No written AI policy was found in either Python driver.', 18, { c: MUT, max: 580 })
      .t(24, 290, 'Jaybird, the Java driver, refuses AI-generated contributions.', 18, { c: MUT, max: 580 })
      .t(24, 318, 'This book is AI-assisted and is not a contribution to any of them.', 18, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- open ---------- */
sheet('open', 'What is open, what is not known',
  'Two drawings. First, a table of ten open items across the projects: in firebird-driver the unreleased fixes, a macOS events fix, publishing from GitHub Actions and SQL scripts; in pyfirebirdsql a wheel, two-phase commit and two Firebird 6 pull requests; in sqlalchemy-firebird the v3.0 branch, four pull requests and async; in django-firebird a UUID issue. Second, a list of five things this book could not confirm.',
  'Nothing on this page is a promise; it is what was open on 20 December 2026. In firebird-driver two merged fixes wait for a release, a pull request that repairs events on Apple silicon Macs has been open since 4 December (#83), and three older requests stand: publishing releases from GitHub Actions (#60), running SQL scripts (#50), and a time zone error under TZ=UTC from 2023 (#19). It has no roadmap file; firebird-base has one, aiming at a version 3.0 in the first half of 2027. In pyfirebirdsql two issues are open, a wheel on PyPI (#126) and the two-phase commit part of the DB-API, asked for in 2011 (#13), with two pull requests for Firebird 6. In sqlalchemy-firebird the open question is the largest: a v3.0 branch with 35 commits and no release, four unanswered pull requests, two issues from July, the async request, and no commit on main for seven months. In django-firebird one issue is open and nothing is announced. Now the list of what this book looked for and could not confirm. Whether any of these packages works with a released Firebird 6, since there is none. Whether sqlalchemy-firebird 2.2.0 works with SQLAlchemy 2.1; it is neither claimed nor tested there. Whether the wheel of firebird-driver contains a py.typed file; the repository has none, the built file was not opened. Whether django-firebird and django-firebird-backend can be installed together. Who can publish each package on PyPI. Any benchmark of one driver against the other besides fbadmin’s, which this book did not repeat. The current state of KInterbasDB. Whether Apache Superset works with today’s dialect. And nothing in this book was run: every statement about behaviour is the project’s own. To take part, the issue trackers linked below are the place; the earlier books on this site cover Firebird’s history, its drivers in general, the engine from 3 to 6, .NET and Jaybird. This one will be out of date with the next release of any of the four.',
  ['drvOpen', 'drv81', 'drv82', 'drv83', 'drv60', 'drv50', 'drv19', 'baseRoad', 'pfs126', 'pfs13', 'pfs142', 'pfs153', 'saV3', 'saPulls', 'sa92', 'sa93', 'sa73', 'dj103', 'fbPy', 'fbsql', 'book1', 'book2', 'book3', 'book6', 'book8'], [
    [492, s => s.cap('Open on 20 December 2026').grid(15, 60, 600, [0, 170, 480], ['Project', 'What', 'Where'], [
      ['firebird-driver', 'two merged fixes, not yet released', '#81, #82'],
      ['', 'events on macOS arm64, a pull request', '#83'],
      ['', 'publish from GitHub Actions; SQL scripts', '#60, #50'],
      ['firebirdsql', 'publish a wheel', '#126'],
      ['', 'two-phase commit, asked for in 2011', '#13'],
      ['', 'two pull requests for Firebird 6', '#142, #153'],
      ['sqlalchemy-firebird', 'branch v3.0: 35 commits, no release', 'v3.0'],
      ['', 'four pull requests; two issues; async', '#94 to #97'],
      ['django-firebird', 'UUID fields, from 2018', '#103'],
      ['firebird-base', 'a roadmap: version 3.0 in early 2027', 'roadmap']], { size: 17, pad: 10, marks: [D.nat, D.nat, D.nat, D.pure, D.pure, D.pure, D.sa, D.sa, D.dj, D.grey] })],
    [330, s => s.cap('Not confirmed by this book').dots(24, 86, ['Any package with a released Firebird 6: there is none yet', 'sqlalchemy-firebird 2.2.0 with SQLAlchemy 2.1', 'Speed: fbadmin’s benchmark was not repeated here', 'Who holds the publishing rights on PyPI', 'Nothing was run: behaviour is as the projects describe it'], 38, 18.5, 440, D.open)
      .logo('fb', 506, 196, 96).t(24, 300, 'Read on 20 December 2026.', 17, { c: MUT, max: 440 }), 1],
  ]);
};
