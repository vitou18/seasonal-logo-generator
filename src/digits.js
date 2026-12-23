// Hand-drawn stroke digits, each centred on (0,0) in a 20×28 box.
// Draw them with fill="none" and a round, thick stroke.
const DIGITS = {
  0: 'M10 0A10 14 0 1 1 -10 0A10 14 0 1 1 10 0Z',
  1: 'M-7 -8L2 -14V14',
  2: 'M-9 -5C-9 -16 9 -16 9 -5C9 2 -5 7 -9 14H10',
  3: 'M-9 -9C-6 -16 9 -16 9 -7C9 -2 4 0 -1 0C5 0 10 2 10 7C10 16 -6 17 -10 9',
  4: 'M5 14V-14L-10 6H11',
  5: 'M9 -14H-6L-8 -1C-2 -5 10 -4 10 5C10 15 -5 17 -10 9',
  6: 'M8 -12C0 -17 -10 -10 -10 3C-10 11 -5 14 0 14C6 14 10 10 10 4C10 -2 6 -5 0 -5C-5 -5 -9 -2 -10 2',
  7: 'M-9 -14H10L-2 14',
  8: 'M0 -1C-10 -1 -10 -14 0 -14C10 -14 10 -1 0 -1C-11 -1 -11 14 0 14C11 14 11 -1 0 -1Z',
  9: 'M-8 12C0 17 10 10 10 -3C10 -11 5 -14 0 -14C-6 -14 -10 -10 -10 -4C-10 2 -6 5 0 5C5 5 9 2 10 -2',
};

// Returns <path> elements for a number, centred on cx (spacing between digit centres).
export function digitPaths(text, cx, cy, spacing = 36) {
  const chars = String(text).split('').filter((c) => DIGITS[c]);
  const start = cx - ((chars.length - 1) * spacing) / 2;
  return chars
    .map((c, i) => `<path transform="translate(${start + i * spacing} ${cy})" d="${DIGITS[c]}"/>`)
    .join('\n      ');
}
