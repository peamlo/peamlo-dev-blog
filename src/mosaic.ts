// Pixel art → teletext mosaic text (ceefax-ui README → Mosaic), run at build time so pages ship
// only the characters. Art is rows of pixels: '.' or ' ' is off, a colour letter is on in that
// colour (w = white, the page's own ink). Every 2×3 pixels become one cell, and a cell has one
// ink, as on a set, so a cell that mixes two colours throws and fails the build.

const INKS: Record<string, string | undefined> = {
  w: undefined,
  r: 'red',
  g: 'green',
  y: 'yellow',
  b: 'blue',
  c: 'cyan',
  m: 'magenta',
};

// A run of cells in one ink; `ink` undefined is the page's foreground.
export type Run = { ink?: string; text: string };

// One cell: blocks 1, 2, 4, 8, 16, 32 from the top-left, row by row, added up. Unicode encodes
// three patterns as block elements, so the contiguous range skips them.
export const cell = (bits: number) => {
  if (!bits) return ' ';
  if (bits === 21) return '▌';
  if (bits === 42) return '▐';
  if (bits === 63) return '█';
  return String.fromCodePoint(0x1fb00 + bits - 1 - Number(bits > 21) - Number(bits > 42));
};

// Pixel rows → one row of runs per three pixel rows. Blank cells join whatever run they're in.
export function toMosaic(pixels: string[]): Run[][] {
  const rows: Run[][] = [];
  for (let y = 0; y < pixels.length; y += 3) {
    const runs: Run[] = [];
    for (let x = 0; x < pixels[0].length; x += 2) {
      let bits = 0;
      let colour: string | undefined;
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 2; c++) {
          const p = pixels[y + r]?.[x + c] ?? '.';
          if (p === '.' || p === ' ') continue;
          if (!(p in INKS)) throw new Error(`mosaic: unknown colour "${p}" at ${x + c},${y + r}`);
          if (colour && colour !== p) throw new Error(`mosaic: cell at ${x},${y} mixes "${colour}" and "${p}"`);
          colour = p;
          bits |= 1 << (r * 2 + c);
        }
      const last = runs.at(-1);
      const ink = colour && INKS[colour];
      if (last && (!colour || last.ink === ink)) last.text += cell(bits);
      else if (last && last.text.trim() === '') Object.assign(last, { ink, text: last.text + cell(bits) });
      else runs.push({ ink, text: cell(bits) });
    }
    rows.push(runs);
  }
  return rows;
}
