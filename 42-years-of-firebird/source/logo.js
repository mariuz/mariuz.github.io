// The official Firebird logo, for the books that show it where the drawn phoenix used to stand.
// The file is the Firebird Project's own (see logos/README.md), embedded as it is: only placed and scaled, never redrawn or recoloured.
const fs = require('fs'), path = require('path');
const FB = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'logos', 'ds-firebird-logo.svg')).toString('base64');
// logo(x, y, height): x and y are the top left corner. It goes with the words of a page, outside the ink filter.
const logo = (x, y, h) => `<image href="${FB}" x="${x}" y="${y}" width="${h}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
// mark(x, y, scale, flip): the logo in the place the phoenix took when drawn with at(x, y, scale, bird(), flip)
const mark = (x, y, sc = .5, flip) => logo(+((flip ? x - 200 * sc : x) + 12 * sc).toFixed(1), +(y + 8 * sc).toFixed(1), +(180 * sc).toFixed(1));
// the sources a page gives when it shows the logo
const SRC = {
  fbsql: ['Firebird, at firebirdsql.org', 'https://firebirdsql.org/'],
  fblogos: ['Formal Firebird Logos (firebirdsql.org)', 'https://firebirdsql.org/en/logos/'],
  fbbrand: ['Firebird Brand FAQ: the policy on the Firebird trademark and logo', 'https://firebirdsql.org/en/firebird-brand-faq/'],
  logosrc: ['Where this book’s logo files come from, and their terms', 'https://github.com/mariuz/mariuz.github.io/blob/master/42-years-of-firebird/source/logos/README.md'],
};
module.exports = { logo, mark, SRC };
