// Pixel art for the site's mosaics (src/mosaic.ts turns it into characters at build time).
// '.' is off, a colour letter is on: w white, r red, g green, y yellow, b blue, c cyan, m magenta.
// Every 2×3 pixels are one cell, and a cell takes one colour.

// 5-pixel capitals, from ceefax-ui's story lettering (stories/_mosaic.js); made bold below.
// M is drawn bold already (6 wide).
const FONT: Record<string, string[]> = {
  A: [' ### ', '#   #', '#####', '#   #', '#   #'],
  E: ['#####', '#    ', '#### ', '#    ', '#####'],
  L: ['#    ', '#    ', '#    ', '#    ', '#####'],
  M: ['##  ##', '######', '# ## #', '#    #', '#    #'],
  O: ['#####', '#   #', '#   #', '#   #', '#####'],
  P: ['#### ', '#   #', '#### ', '#    ', '#    '],
};
// Bold, like Ceefax's own lettering: each lit pixel also lights the one to its right (6 wide).
const bold = (row: string) =>
  [...` ${row}`].map((_, i, r) => (r[i] === '#' || r[i + 1] === '#' ? '#' : ' ')).join('');
const letter = (ch: string) => FONT[ch].map((row) => (row.length === 6 ? row : bold(row)));

// Ceefax-style logo blocks: each letter cut out of a solid block in its own colour, 4 × 3 cells,
// one cell apart.
const logo = (word: string, colours: string) => {
  const blocks = [...word].map((ch, i) => {
    const g = letter(ch);
    const c = colours[i];
    return Array.from({ length: 9 }, (_, y) => {
      const row = y >= 2 && y < 7 ? g[y - 2] : '      ';
      return c + [...row].map((p) => (p === '#' ? '.' : c)).join('') + c;
    });
  });
  return Array.from({ length: 9 }, (_, y) => blocks.map((b) => b[y]).join('..'));
};

// PEAMLO in Ceefax logo blocks, each letter a broadcast colour. 29 × 3 cells.
export const PEAMLO = logo('PEAMLO', 'rgycmw');

// A teletext set showing a page: header row, headline band, text lines and the fastext keys.
// 22 × 12 cells. Drawn by a script once and kept as data.
export const TELETEXT_SET = [
  '............w..................w............',
  '.............ww..............ww.............',
  '...............ww..........ww...............',
  '.................w........w.................',
  '..................ww....ww..................',
  '....................w..w....................',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww..wwwwwwww..gggggggggggg....yyyyyyyyyy..ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww..cccccccccccccccccccccccc..............ww',
  'ww..cccccccccccccccccccccccc..............ww',
  'ww..cccccccccccccccccccccccc..............ww',
  'ww........................................ww',
  'ww..wwwwwwwwww..wwwwwwww..wwwwwwwwww......ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww..wwwwww..wwwwwwwwwwwwww..wwww..........ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww..rrrrrrrr..gggggggg..yyyyyyyy..cccccc..ww',
  'ww..rrrrrrrr..gggggggg..yyyyyyyy..cccccc..ww',
  'ww........................................ww',
  'ww........................................ww',
  'ww........................................ww',
  'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
  '......ww............................ww......',
  '......ww............................ww......',
  '......ww............................ww......',
];
