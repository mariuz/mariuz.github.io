# Logos used in the books

These files are embedded in `firebird-go-2026/`, `firebird-nodejs-2026/`, `firebird-odbc-2026/`, `firebird-php-2026/`, `firebird-python-2026/`, `flamerobin-2026/`, `jaybird-2026/`, `firebird-dotnet-2026/`, `firebird-drivers-2026/`, `firebird-3-to-6/`, `firebird-vs-postgresql/` and `42-years-of-firebird/` as they are: not recoloured, not redrawn, only scaled.

| File | Source | Read on | Terms |
|---|---|---|---|
| `flamerobin.svg` | [`res/svg/flamerobin.svg`](https://github.com/mariuz/flamerobin/blob/c32609aa/res/svg/flamerobin.svg) in mariuz/flamerobin, at commit c32609aa | 20 December 2026 | Expat (MIT) licence, as the rest of FlameRobin: [`res/COPYING`](https://github.com/mariuz/flamerobin/blob/c32609aa/res/COPYING) says the images not listed there as LGPL are "licenced under Expat license as the rest of FlameRobin project", and the logo is not in that list. The file's own comment says it was converted from `frlogo_right.eps` (2006), original by Stefano Pennuto. |
| `ds-firebird-logo.svg` | [firebirdsql.org/file/about/ds-firebird-logo.svg](https://firebirdsql.org/file/about/ds-firebird-logo.svg), linked from [Formal Firebird Logos](https://firebirdsql.org/en/logos/): the logo with drop shadow, the only one offered there as SVG; that page says the drop shadow version was made "to provide better contrast on light-coloured backgrounds" | 20 December 2026 | The Firebird trademarks and logos are owned by the Firebird Foundation Inc. The [Firebird Brand FAQ](https://firebirdsql.org/en/firebird-brand-faq/) allows a page about Firebird to show the name and logo as fair use when it is clear who created Firebird and the page links to firebirdsql.org, and lets the coordinator of a non-commercial open source project related to Firebird use the official images. Commercial use and use inside another logo need written permission. |
| `python-logo-generic.svg` | [python.org/static/community_logos/python-logo-generic.svg](https://www.python.org/static/community_logos/python-logo-generic.svg), the "SVG format source file" linked from [The Python Logo](https://www.python.org/community/logos/) | 20 December 2026 | "Python" and the Python logos are trademarks of the Python Software Foundation. The [PSF Trademark Usage Policy](https://www.python.org/psf/trademarks/) says, under "Uses that Never Require Approval", that "stating accurately that software is written in the Python programming language, that it is compatible with the Python programming language, or that it contains the Python programming language, is always allowed", and that for this "you may use the word \"Python\" or the unaltered logos". The logos page asks to "ask first when using a derived version of the logo"; no derived version is used. |
| `php-logo.svg` | [php.net/images/logos/new-php-logo.svg](https://www.php.net/images/logos/new-php-logo.svg), the SVG of the section "PHP logo" on [Download logos](https://www.php.net/download-logos.php); stored here under the name `php-logo.svg`, byte for byte | 20 December 2026 | That page says: "The author Colin Viebrock released the PHP logo as Creative Commons Attribution-Share Alike 4.0 International, feel free to reuse", and names the terms: attribution (credit, a link to [the licence](https://creativecommons.org/licenses/by-sa/4.0/), a note of any changes, and no suggestion that the licensor endorses the use) and share-alike for adaptations. It also asks: "Do not just include the graphic from our servers on your page! Copy the image to your site please." The file's own metadata names Colin Viebrock, 1997, and the same licence. The other logo on that page (by Levi Morrison) and the elePHPant have no licence stated there and are not used. |
| `web-assembly-logo.svg` | [`dist/logo/web-assembly-logo.svg`](https://github.com/carlosbaraza/web-assembly-logo/blob/f0f411529c1dafffa233be1bd95b80b79144b675/dist/logo/web-assembly-logo.svg) in carlosbaraza/web-assembly-logo, at commit f0f41152 (8 February 2023): the WebAssembly logo by Carlos Baraza, with its word mark | 24 December 2026 | Creative Commons CC0 1.0 Universal: the repository's `LICENSE` is the CC0 text, and its README says "anyone could use it, as it is my will to distribute it free of charges". CC0 covers copyright; no separate trademark terms for the logo were found. |
| `go-gopher-blue.svg` | [go.dev/images/gophers/blue.svg](https://go.dev/images/gophers/blue.svg), one of the gopher images of the Go website (the same file as `_content/images/gophers/blue.svg` in golang/website); stored here under the name `go-gopher-blue.svg`, byte for byte | 24 December 2026 | The Go gopher was designed by Renee French. [go.dev/doc/gopher/README](https://go.dev/doc/gopher/README) says: "The design is licensed under the Creative Commons 4.0 Attributions license." [The Go Blog](https://go.dev/blog/gopher) says the gopher images are "Creative Commons Attribution 4.0 licensed. That means you can play with the images but you must give credit to their creator (Renee French) wherever they are used." [go.dev/brand](https://go.dev/brand) says the same and links [the licence](https://creativecommons.org/licenses/by/4.0/). The file itself carries no licence note; the book relies on these statements about all the gopher images of the site. |

SHA-256:

```
f0a94c5f37235cfea63b9d1e74b50dce8abaae954b680f75cb74aa4c8150b3d6  flamerobin.svg
ff000e8d83b6164799b9158d2b485ecd2b8da7522c3ce4821c8c3ae0bef851db  ds-firebird-logo.svg
0305d6b2bb2e2761502d072e8e2db1248dbd1a99f51fb4b4bcb9e43c486ef6b2  python-logo-generic.svg
2132ce6951ad588f001d6e17d7b8d6389de2f64d659c5eeb2615551ade79a9aa  php-logo.svg
4897d7600e48245b56497b79b1a06497534a22a164caebe367b19323e53bd8e0  web-assembly-logo.svg
c328cbcb80b48bef454015a9e091d5543de8dad939fdd2600942ae985da8f2be  go-gopher-blue.svg
```

The checksums are those of the files as the sources serve them. `.gitattributes` in this folder switches off line-ending conversion, so that a checkout on Windows keeps them byte for byte.
Before 20 December 2026 the checksum listed for `flamerobin.svg` (e7a99282…) was that of a Windows checkout with converted line endings, and `ds-firebird-logo.svg` was stored with converted line endings; both differ from the originals in line endings only.

## Firebird and Go in 2026

The book `firebird-go-2026/` embeds two images: `ds-firebird-logo.svg`, under the terms in the table above (checked on 24 December 2026 against the checksum listed, ff000e8d…), and `go-gopher-blue.svg`, the Go gopher.
The Go gopher was designed by Renee French (http://reneefrench.blogspot.com/). The design is licensed under the [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) licence. The image comes from https://go.dev/images/gophers/blue.svg and is shown unmodified: only placed and scaled, not recoloured, cropped or redrawn.
It stands on the cover, on the page "How to read this book" and, small, on two inner pages. The cover and the about page of every edition name Renee French and the licence, and the source list of the about page links the licence, the gopher's README and the file.
The Go logo is not used. The [Brand and Trademark Usage Guidelines](https://go.dev/brand) of Go say, for uses that need no authorization: "Only use the Go trademark in word mark form, i.e., plain text. Do not use the Go Logo or Go as a stylized form without permission." No permission was asked. The book writes the name Go as plain text, to say which language the drivers are written in. Go is a trademark of Google.
The gopher is a mascot and not the Go logo; the same guidelines treat the two apart.
Neither driver in the book (nakagami/firebirdsql, FirebirdSQL/fbx) has a logo of its own that the book uses.
The book states on its cover and on its about page that it is an independent page and that no project or person named in it endorses it. That covers Renee French, Google, the Go project, the authors of the two drivers and the Firebird Project.

## Firebird and Node.js in 2026

The book `firebird-nodejs-2026/` embeds two logos: `ds-firebird-logo.svg`, under the terms in the table above (checked on 24 December 2026 against the checksum listed, ff000e8d…), and `web-assembly-logo.svg`, the WebAssembly logo, which its author released under CC0.
The WebAssembly logo stands on the page "How to read this book" and, small, on five inner pages, always next to firebird-wasm, the Firebird engine compiled to WebAssembly. It is only placed and scaled. It is not on the cover.
The Node.js logo is not used. The [OpenJS Foundation Trademark Policy](https://trademark-policy.openjsf.org/), to which [nodejs.org/en/about/branding](https://nodejs.org/en/about/branding) points, says: "Do not use OpenJS Foundation logos on the cover of a book or magazine without written permission from the OpenJS Foundation", and it has no sentence that allows a logo inside a book; no permission was asked. The book writes the name Node.js as plain text.
The npm logo is not used. [npm's logo policy](https://docs.npmjs.com/policies/logos-and-usage) says: "The npm Logos signify us, or a special relationship with us, and you may use them only with our permission". The book writes the word npm as plain text. npm is a registered trademark of npm, Inc.
None of the packages in the book (node-firebird, node-firebird-driver-native, node-firebird-driver-wire, firebird-wasm) has a logo of its own that the book uses.
The book states on its cover and on its about page that it is an independent page and that no project named in it endorses it. That covers the WebAssembly project and the author of its logo, the OpenJS Foundation and npm, Inc.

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

Firebird is a registered trademark of the Firebird Foundation. The books are independent pages and not publications of the Firebird Project, of the FlameRobin project, of the Jaybird developers, of the maintainers of the Firebird .NET provider, of the Python Software Foundation, of the authors of the Python packages described, of the PHP Group, of the maintainers of the PHP extensions described of the developers of the Firebird ODBC driver, of the authors of the Node.js packages described, of the OpenJS Foundation, of npm, Inc., of the WebAssembly project, of the authors of the Go drivers described, of Google or of the Go project. Node.js is a trademark of the OpenJS Foundation. Go is a trademark of Google; the Go gopher was designed by Renee French and is used under CC BY 4.0.
