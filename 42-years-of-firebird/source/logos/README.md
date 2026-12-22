# Logos used in the books

These files are embedded in `firebird-odbc-2026/`, `firebird-php-2026/`, `firebird-python-2026/`, `flamerobin-2026/`, `jaybird-2026/`, `firebird-dotnet-2026/`, `firebird-drivers-2026/`, `firebird-3-to-6/`, `firebird-vs-postgresql/` and `42-years-of-firebird/` as they are: not recoloured, not redrawn, only scaled.

| File | Source | Read on | Terms |
|---|---|---|---|
| `flamerobin.svg` | [`res/svg/flamerobin.svg`](https://github.com/mariuz/flamerobin/blob/c32609aa/res/svg/flamerobin.svg) in mariuz/flamerobin, at commit c32609aa | 20 December 2026 | Expat (MIT) licence, as the rest of FlameRobin: [`res/COPYING`](https://github.com/mariuz/flamerobin/blob/c32609aa/res/COPYING) says the images not listed there as LGPL are "licenced under Expat license as the rest of FlameRobin project", and the logo is not in that list. The file's own comment says it was converted from `frlogo_right.eps` (2006), original by Stefano Pennuto. |
| `ds-firebird-logo.svg` | [firebirdsql.org/file/about/ds-firebird-logo.svg](https://firebirdsql.org/file/about/ds-firebird-logo.svg), linked from [Formal Firebird Logos](https://firebirdsql.org/en/logos/): the logo with drop shadow, the only one offered there as SVG; that page says the drop shadow version was made "to provide better contrast on light-coloured backgrounds" | 20 December 2026 | The Firebird trademarks and logos are owned by the Firebird Foundation Inc. The [Firebird Brand FAQ](https://firebirdsql.org/en/firebird-brand-faq/) allows a page about Firebird to show the name and logo as fair use when it is clear who created Firebird and the page links to firebirdsql.org, and lets the coordinator of a non-commercial open source project related to Firebird use the official images. Commercial use and use inside another logo need written permission. |
| `python-logo-generic.svg` | [python.org/static/community_logos/python-logo-generic.svg](https://www.python.org/static/community_logos/python-logo-generic.svg), the "SVG format source file" linked from [The Python Logo](https://www.python.org/community/logos/) | 20 December 2026 | "Python" and the Python logos are trademarks of the Python Software Foundation. The [PSF Trademark Usage Policy](https://www.python.org/psf/trademarks/) says, under "Uses that Never Require Approval", that "stating accurately that software is written in the Python programming language, that it is compatible with the Python programming language, or that it contains the Python programming language, is always allowed", and that for this "you may use the word \"Python\" or the unaltered logos". The logos page asks to "ask first when using a derived version of the logo"; no derived version is used. |
| `php-logo.svg` | [php.net/images/logos/new-php-logo.svg](https://www.php.net/images/logos/new-php-logo.svg), the SVG of the section "PHP logo" on [Download logos](https://www.php.net/download-logos.php); stored here under the name `php-logo.svg`, byte for byte | 20 December 2026 | That page says: "The author Colin Viebrock released the PHP logo as Creative Commons Attribution-Share Alike 4.0 International, feel free to reuse", and names the terms: attribution (credit, a link to [the licence](https://creativecommons.org/licenses/by-sa/4.0/), a note of any changes, and no suggestion that the licensor endorses the use) and share-alike for adaptations. It also asks: "Do not just include the graphic from our servers on your page! Copy the image to your site please." The file's own metadata names Colin Viebrock, 1997, and the same licence. The other logo on that page (by Levi Morrison) and the elePHPant have no licence stated there and are not used. |

SHA-256:

```
f0a94c5f37235cfea63b9d1e74b50dce8abaae954b680f75cb74aa4c8150b3d6  flamerobin.svg
ff000e8d83b6164799b9158d2b485ecd2b8da7522c3ce4821c8c3ae0bef851db  ds-firebird-logo.svg
0305d6b2bb2e2761502d072e8e2db1248dbd1a99f51fb4b4bcb9e43c486ef6b2  python-logo-generic.svg
2132ce6951ad588f001d6e17d7b8d6389de2f64d659c5eeb2615551ade79a9aa  php-logo.svg
```

The checksums are those of the files as the sources serve them. `.gitattributes` in this folder switches off line-ending conversion, so that a checkout on Windows keeps them byte for byte.
Before 20 December 2026 the checksum listed for `flamerobin.svg` (e7a99282…) was that of a Windows checkout with converted line endings, and `ds-firebird-logo.svg` was stored with converted line endings; both differ from the originals in line endings only.

## Firebird ODBC in 2026 and the future

Neither the driver nor ODBC has a logo the book could use: on 22 December 2026 the repository [FirebirdSQL/firebird-odbc-driver](https://github.com/FirebirdSQL/firebird-odbc-driver), at commit f627d265, held the icons and bitmaps of its Windows dialogs and one banner in its old HTML help files (`Install/HtmlHelp/images/odbcjdbc-logo.gif`, 330 by 58 pixels, last changed in October 2004: the Firebird logo beside the words “Firebird ODBC”), which is not a logo of the driver and is not used here, and ODBC is a programming interface without a mark of its own. No Microsoft mark is used and none was drawn.
The book `firebird-odbc-2026/` therefore embeds one logo only, `ds-firebird-logo.svg`, under the terms in the table above; the file in this folder was checked that day against the checksum listed (ff000e8d…).
It stands on the cover, on the page "How to read this book" and, small, next to the Firebird server or the Firebird Project in six diagrams. It is only placed and scaled.

## Firebird and PHP in 2026

The book `firebird-php-2026/` embeds two logos: `ds-firebird-logo.svg`, under the terms in the table above, and `php-logo.svg`, the PHP logo by Colin Viebrock, under the Creative Commons Attribution-ShareAlike 4.0 International licence.
The PHP logo stands on the cover, on the page "How to read this book", next to the PHP program in one diagram and on the last page. It is not changed: only placed and scaled, so no adaptation is made.
The credit ("PHP logo: Colin Viebrock, CC BY-SA 4.0") is printed on the about page, and the page text names the licence and links to it and to php.net's logo page among its sources.
The book states on its cover and on its about page that it is an independent page and that neither the author of the logo nor the PHP project endorses it.
Neither pdo_firebird nor php-firebird has a logo of its own.

## Firebird and Python in 2026

The book `firebird-python-2026/` embeds two logos: `ds-firebird-logo.svg`, under the terms in the table above, and `python-logo-generic.svg`, the Python logo with its word mark.
The Python logo stands on the cover, on the page "How to read this book" and, small, on three inner pages, always next to software written in Python (the drivers and the Python program that calls them). It is only placed and scaled.
The book states on its cover and on its about page that it is an independent page, that the Python Software Foundation does not endorse it, and that the logo is used to say the software described is written in and for Python.
None of the Python packages in the book (firebird-driver, firebirdsql, sqlalchemy-firebird, django-firebird) has a logo of its own that the book uses.

## Jaybird in 2026

Jaybird has no logo of its own: on 20 December 2026 the repository [FirebirdSQL/jaybird](https://github.com/FirebirdSQL/jaybird), at commit 15b9dfd6, held no image file, and the manual's repository carries a Firebird logo in its theme ([`firebird_logo_400x400.png`](https://github.com/FirebirdSQL/jaybird-manual/blob/master/src/docs/theme/jaybird-pdf/images/firebird_logo_400x400.png)).
The book `jaybird-2026/` therefore embeds one logo only, `ds-firebird-logo.svg`, under the terms in the table above; the file was downloaded again from firebirdsql.org that day and has the checksum listed.
## Firebird and .NET in 2026

The book `firebird-dotnet-2026/` embeds one logo only, `ds-firebird-logo.svg`, under the terms in the table above, in the places where it used to draw the phoenix mascot.

## Firebird Drivers 2026, Firebird 3 to 6, Firebird vs PostgreSQL

Since 20 December 2026 these three books embed `ds-firebird-logo.svg` in the same way, through `logo.js`, in the places where they used to draw the phoenix mascot. Firebird vs PostgreSQL shows no PostgreSQL logo.

## 42 Years of Firebird

The history book keeps its drawn narrator (egg, chick, phoenix) and shows `ds-firebird-logo.svg` once, on its about page, under the same terms.

Firebird is a registered trademark of the Firebird Foundation. The books are independent pages and not publications of the Firebird Project, of the FlameRobin project, of the Jaybird developers, of the maintainers of the Firebird .NET provider, of the Python Software Foundation, of the authors of the Python packages described, of the PHP Group, of the maintainers of the PHP extensions described or of the developers of the Firebird ODBC driver.
