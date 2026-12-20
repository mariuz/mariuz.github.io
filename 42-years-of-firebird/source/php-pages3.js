// Firebird and PHP in 2026, pages 20 to 23: the layers on top, the numbers on GitHub, and what could not be confirmed.
const { MUT } = require('./rust-kit.js');
module.exports = ({ sheet, D }) => {
const years = a => a.map(([y, n]) => [String(y), n, String(n)]);

/* ---------- layers ---------- */
sheet('laravel', 'On top: Laravel and Doctrine',
  'Two tables. The first lists eight Laravel packages for Firebird with their latest version and date: harrygulliford at 4.0.0 beta 1 of 8 August, it-delmax 2.1.1 of 16 December, dasu 4.0.11 of 10 December, mrspockde 4.0.0 rc 1 of 27 September, vkrapotkin laravel-firebird5 0.2.5 of 10 September, lsces 2.0.3 of 19 May, xgrz 1.0.4 of 18 March, and danidoble 4.0.3 of May 2025. The second lists three facts about Doctrine: no Firebird in DBAL itself, the satag driver at 4.8.0, and the abandoned kafoso driver.',
  'Most PHP programs do not call a driver; a framework does. Laravel itself has no Firebird driver: a search of its source for the word finds nothing. What exists is a family of packages that add one, nearly all descended from a package of 2015 by jacquestvanzuydam, through the fork of sim1984, to Harry Gulliford’s, which is the one firebirdsql.org links to. Packagist lists 37 Laravel drivers or helpers for Firebird. Every one that was inspected connects through PDO, that is, through pdo_firebird. The picture of 2026 is odd. The package with the users, harrygulliford/laravel-firebird, with 202,772 installs in all and 16,303 in the last month, has no stable release for the current Laravel: its stable version is 3.3.0 of October 2024, for Laravel 8 to 11, and the line for Laravel 12 and 13 produced two betas this year, the second on 8 August, and nothing since. Around it, forks made the releases: it-delmax, dasu and others, each with a few hundred installs a month or fewer, each saying which Firebird versions it has in mind, from 1.5 to 5. The second most installed, danidoble’s, has not been pushed since May 2025. Doctrine is simpler to tell. Doctrine DBAL, which Symfony also relies on, has no Firebird platform or driver in its 4.6 or 5.0 branches. One third-party driver is alive, from satwareAG: 44 tags in 2026, the latest 4.8.0 on 31 October, for DBAL 4.4 and 4.5. It does not use pdo_firebird or php-firebird, but requires satwareAG’s own extension. The older driver by kafoso stopped in 2019 at DBAL 2.9.',
  ['lvHarry', 'lvHarryPack', 'lvHarryReadme', 'lvDelmax', 'lvDasu', 'lvSpock', 'lvVk', 'lvLsces', 'lvXgrz', 'lvDani', 'lvJacques', 'packSearch', 'dbal', 'dbalRel', 'satag', 'satagPack', 'kafoso', 'sat', 'symfony', 'fbphp'], [
    [500, s => s.cap('Laravel packages for Firebird, all on pdo_firebird').grid(15, 56, 600, [0, 226, 356, 470], ['Package on Packagist', 'Latest', 'Date', 'Installs a month'], [
      ['harrygulliford/laravel-firebird', '4.0.0-beta.1', '8 Aug', '16,303'],
      ['it-delmax/laravel-firebird', '2.1.1', '16 Dec', '198'],
      ['dasu/laravel-firebird', '4.0.11', '10 Dec', '6'],
      ['mrspockde/laravel-firebird', '4.0.0-rc.1', '27 Sep', '78'],
      ['vkrapotkin/laravel-firebird5', '0.2.5', '10 Sep', '0'],
      ['lsces/illuminate-firebird', '2.0.3', '19 May', '26'],
      ['xgrz/firebird-support', '1.0.4', '18 Mar', '85'],
      ['danidoble/laravel-firebird', '4.0.3', 'May 2025', '1,548']], { size: 16.5, pad: 10, marks: [D.lay, D.lay, D.lay, D.lay, D.lay, D.lay, D.lay, D.grey] })
      .t(24, 440, 'The stable harrygulliford release is 3.3.0 of 8 October 2024, for Laravel 8 to 11.', 17, { c: MUT, max: 580 })
      .t(24, 466, 'Installs are Packagist’s monthly counts, read on 20 December 2026.', 17, { c: MUT, max: 580 })],
    [322, s => s.cap('Doctrine').grid(15, 56, 600, [0, 226], ['', 'State'], [
      ['doctrine/dbal 4.6 and 5.0', 'no Firebird driver, no Firebird platform'],
      ['satag/doctrine-firebird-driver', '4.8.0 of 31 October; DBAL 4.4 and 4.5; needs satwareAG’s extension, version 13.4'],
      ['kafoso/doctrine-firebird-driver', '2.7.1 of December 2019; DBAL 2.9; abandoned on Packagist']], { size: 16.5, pad: 11, marks: [D.grey, D.lay, D.grey] })
      .t(24, 296, 'Not tested: the satag driver with DBAL 4.6.0 of 14 November.', 17, { c: MUT, max: 580 }), 1],
  ]);

sheet('others', 'On top: ADOdb, dibi, Adminer and the rest',
  'Two drawings. First, a table of eight libraries and tools with the driver each uses and its state in 2026: ADOdb, dibi, Adminer, RedBeanPHP, a CodeIgniter 4 driver, a Nette add-on, tina4php-firebird and FirebirdWebAdmin. Second, a list of frameworks and libraries in which no Firebird support was found: Laravel, Doctrine DBAL, Yii, CakePHP, Laminas, Nette, Propel, Phalcon, Cycle, CodeIgniter 4, Drupal and today’s phpBB.',
  'Outside Laravel the list is short, and it shows which door each library chose. ADOdb, the veteran database layer, ships four Firebird-family drivers. Its main one calls the fbird_ names of php-firebird, an older one the ibase_ names, and there is one for pdo_firebird whose header says it was tested on Firebird 3.0 and PHP 7 only. ADOdb released 5.22.12 on 19 August; its changelog for 2026 does not mention Firebird, and its Firebird driver is the one that met php-firebird 6.1.1’s new date formats in December. dibi, by David Grudl, has a Firebird driver on the ibase_ functions and released 5.1.2 on 10 November for PHP 8.2 to 8.6. Adminer, the single-file database manager, went the other way this year: version 6.2.0, on 23 October, changed its Firebird plugin to PDO_Firebird and dropped what its changelog calls “the unmaintained InterBase extension”; the plugin is still labelled alpha. RedBeanPHP carries a Firebird writer that its own header calls experimental and not ready for production. Three small add-ons appeared or moved in 2026: two on PDO, a CodeIgniter 4 driver, 1.0.3 on 26 May, and a Firebird driver for Nette Database, 0.1.0 on 6 November; and tina4php-firebird, which needs the interbase extension, 2.0.7 on 14 March. FirebirdWebAdmin, by the publisher of this site, works with either extension; its last release is 3.4.2 of 2023, with 47 commits in 2026. The second panel is a list of absences: the cores of the large frameworks have no Firebird support, and for Yii and CakePHP the third-party drivers that once filled the gap are dormant.',
  ['adodb', 'adodbFb', 'adodbPdo', 'adodbLog', 'pfb120', 'dibi', 'dibiRel', 'adminer', 'adminerLog', 'redbean', 'ci4', 'ci4Fb', 'nette', 'tina4', 'fwa', 'yii2', 'yii2Fb', 'cake', 'laminas', 'lvCore', 'dbal'], [
    [500, s => s.cap('Who uses which driver').grid(15, 56, 600, [0, 170, 330], ['Library', 'Driver', 'In 2026'], [
      ['ADOdb', 'fbird_, ibase_ or PDO', '5.22.12 on 19 August; no Firebird entry in its changelog'],
      ['dibi', 'ibase_ functions', '5.1.2 on 10 November'],
      ['Adminer', 'PDO, since 6.2.0', 'left the InterBase extension on 23 October; “alpha”'],
      ['RedBeanPHP', 'PDO', 'a writer its header calls experimental'],
      ['CodeIgniter 4 add-on', 'PDO', 'dgvirtual, 1.0.3 on 26 May'],
      ['Nette Database add-on', 'PDO', 'phloxcz, 0.1.0 on 6 November, new'],
      ['tina4php-firebird', 'the interbase extension', '2.0.7 on 14 March'],
      ['FirebirdWebAdmin', 'either', '3.4.2 of 2023; 47 commits in 2026']], { size: 16.5, pad: 9, marks: [D.ib, D.ib, D.pdo, D.pdo, D.pdo, D.pdo, D.ib, D.lay] })],
    [322, s => s.cap('No Firebird support found in the core of')
      .dots(24, 84, ['Laravel, Symfony, Doctrine DBAL', 'Yii 2 and Yii 3, CakePHP 5, Laminas', 'Nette Database, Propel, Phalcon, Cycle ORM', 'CodeIgniter 4, Drupal, phpBB as it is today'], 40, 19, 560, D.grey)
      .t(24, 252, 'Checked in each repository’s driver folder on 20 December 2026.', 17, { c: MUT, max: 580 })
      .t(24, 278, 'WordPress was not checked.', 17, { c: MUT, max: 580 })
      .t(24, 304, 'Stack Overflow questions tagged firebird and php in 2026: one.', 17, { c: MUT, max: 580 }), 1],
  ]);

/* ---------- numbers ---------- */
sheet('numbers', 'The numbers on GitHub',
  'Two drawings. First, a table of seven repositories with stars, forks, commits in 2026, issues opened in 2026 and issues open: php-src, php-firebird, harrygulliford/laravel-firebird, ADOdb, firebirdwebadmin, firebird-php and the satwareAG fork. Second, two bar charts of commits per year from 2019 to 2026, one for php-firebird and one for the folder ext/pdo_firebird of php-src.',
  'Counted from the GitHub API and from clones on 20 December 2026. The first row needs care: php-src is the whole of PHP, 42,019 stars and 8,573 forks, and only its last three columns are about the Firebird driver, namely the commits that touch its folder, merges included, and the issues that carry its label. php-firebird is a small repository by any measure: 80 stars, 17 forks, 21 watchers, and 98 issues in its whole life. Its year was 146 commits on master against 171 in 2025, and those two years together are more than three quarters of everything since it left PHP in 2019. Twenty issues were opened, twenty-seven closed, twelve remain; one pull request was opened and none merged, because the two maintainers push directly. The Laravel package most people install has 76 stars and 44 forks, a sign of how it is used: copied and adapted. ADOdb’s numbers are for all its databases. Two rows are unusual. firebird-php, the object-oriented extension of php-firebird’s main author, took 105 commits in 2026 on its own. And satwareAG’s fork shows 746 commits, 463 issues opened and 260 pull requests merged in one year in a repository with two stars, a pattern of automated work; a participant in php-firebird’s tracker noted that AI is involved there. The charts set the two drivers side by side by year. Neither is large, and the php-firebird line was nearly flat until 2025. A caution: merge commits count in the pdo_firebird column, and a year of merges looks busier than it was. Without merges 2026 has 18.',
  ['src', 'pfb', 'pfbCommits', 'pfbIssues', 'pfbPulls', 'pfbGraph', 'pdoLog', 'pdoLabel', 'lvHarry', 'adodb', 'fwa', 'fphp', 'sat', 'pfb111'], [
    [470, s => s.cap('Counted on 20 December 2026').grid(15, 60, 600, [0, 212, 290, 360, 440, 520], ['Repository', 'Stars', 'Forks', 'Commits', 'Issues', 'Open'], [
      ['php-src: pdo_firebird', '42,019', '8,573', '39', '1', '0'],
      ['php-firebird', '80', '17', '146', '20', '12'],
      ['laravel-firebird', '76', '44', '32', '0', '3'],
      ['ADOdb', '462', '283', '108', '50', '52'],
      ['firebirdwebadmin', '126', '37', '47', '1', '5'],
      ['firebird-php', '5', '0', '105', '0', '1'],
      ['satwareAG/php-firebird', '2', '0', '746', '463', '16']], { size: 17.5, pad: 12, marks: [D.pdo, D.ib, D.lay, D.lay, D.lay, D.ib, D.grey] })
      .t(24, 416, 'Commits and issues opened are those of 2026, on the default branch.', 17, { c: MUT, max: 580 })
      .t(24, 442, 'php-src: stars and forks of all PHP; the rest for the driver’s folder and label.', 17, { c: MUT, max: 580 })],
    [352, s => {
      s.cap('Commits per year');
      s.t(24, 70, 'php-firebird', 18, { c: '#1f5f66' }).t(324, 70, 'ext/pdo_firebird', 18, { c: '#3a4478' });
      s.bars(24, 86, years([[2019, 19], [2020, 10], [2021, 14], [2022, 37], [2023, 6], [2024, 5], [2025, 171], [2026, 146]]), { lw: 56, bw: 170, step: 30, size: 17, bh: 15, c: D.ib, max: 171 });
      s.bars(324, 86, years([[2019, 17], [2020, 19], [2021, 34], [2022, 10], [2023, 16], [2024, 55], [2025, 30], [2026, 39]]), { lw: 56, bw: 170, step: 30, size: 17, bh: 15, c: D.pdo, max: 171 });
    }, 1],
  ]);

/* ---------- unknown ---------- */
sheet('unknown', 'What this book could not confirm',
  'Two lists with amber rings. The first, about the drivers: nothing was run; no Firebird 6; no list of supported Firebird versions for either driver; which client library the Windows files were built against; the number of the December advisory; why one fix has no NEWS line; whether PHP 8.3.34 was published. The second, about the surroundings: whether the Laravel packages run as declared; the satag driver with DBAL 4.6; the Debian and Remi lookups; Docker; WordPress; and who can publish each package.',
  'This page is the list of what the book looked for and did not find, or found and could not check. First and largest: nothing was run. No extension was built, no query was sent, no fix was reproduced; every description of behaviour comes from source code, NEWS files and release notes. The two code samples on page 3 were written for the page and not executed. Nothing here speaks about Firebird 6: neither driver mentions it in the files read, and PHP’s tests run against Firebird 4.0 only. Neither project publishes a list of supported Firebird server versions; what the book says comes from build files, tests and remarks by maintainers. For php-firebird 6.1.1 it is not known which client library the Windows files were built against; the build configuration in the repository points at Firebird 5.0, and a local setting could differ. On PHP’s side, the number CVE-2026-151112 is repeated as NEWS and the advisory write it and was not compared with the CVE list; the fix of 30 July has no NEWS entry, so its release was taken from git tags; and no announcement was found for the first or the sixth release candidate of PHP 8.6, nor any release called 8.3.34, though the tags exist. Around the drivers: the Laravel, Doctrine and other packages were read, not installed; download counts are Packagist’s and GitHub’s own; Debian’s package search answered with a bot check for php-interbase, so that line rests on its source index; whether the official Docker image builds pdo_firebird was not tried; WordPress was not looked at. Corrections are welcome in the repository of this site.',
  ['src', 'pfb', 'phpCi', 'pfbBuild', 'ghsa2', 'c0603', 'phpTags', 'phpArchive', 'debSearch', 'remiLookup', 'dockerDocs', 'satagPack', 'site', 'book2', 'book1', 'book9'], [
    [432, s => s.cap('About the two drivers').dots(24, 86, ['Nothing was built or run; the code samples were not executed', 'Firebird 6: neither driver mentions it in the files read', 'No published list of supported Firebird versions, for either', 'Which fbclient the 6.1.1 Windows files were built against', 'CVE-2026-151112: copied as written, not looked up', 'Why the fix of 30 July has no line in NEWS', 'Whether a PHP 8.3.34 was ever published; its tag exists', 'An announcement of PHP 8.6.0 RC1 or RC6'], 41, 18.5, 560, D.open)],
    [390, s => s.cap('About the surroundings').dots(24, 86, ['Whether the Laravel packages run as their READMEs say', 'The satag Doctrine driver with DBAL 4.6', 'A full listing of Debian’s and Remi’s packages', 'Whether the official Docker image builds pdo_firebird', 'WordPress; the phpBB version that dropped Firebird', 'Who holds the publishing rights of each package'], 41, 18.5, 440, D.open)
      .logo('fb', 494, 150, 104).logo('php', 476, 270, 68)
      .t(24, 352, 'Read on 20 December 2026. An independent page, written with AI help.', 17, { c: MUT, max: 580 }), 1],
  ]);
};
