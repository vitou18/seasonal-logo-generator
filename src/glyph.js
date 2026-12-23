// The brand mark: a two-tone "V" (replaces the old Khmer ស glyph).
// Coordinates live in the same 512×512 space as the old glyph, so every
// seasonal decoration lines up the same way:
//   • left arm  (thick, "main" colour)  top edge x 76–196, y 114
//   • right arm (thin, "accent" colour) top edge x 336–436, y 114
//   • the two arms meet in a point at the bottom, y 398 (x 214–300)
//   • the open "valley" between the arms (x 196–336) is where the hero
//     decoration of each season (clock, moon, lantern…) sits.

const f = (n) => Number(n.toFixed(1));

function toward(p, q, r) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const len = Math.hypot(dx, dy);
  const d = Math.min(r, len / 2);
  return `${f(p[0] + (dx / len) * d)} ${f(p[1] + (dy / len) * d)}`;
}

// Polygon with rounded corners (one radius per corner).
function roundedPoly(pts, radii) {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    const r = Array.isArray(radii) ? radii[i] : radii;
    d += `${i === 0 ? 'M' : 'L'}${toward(cur, prev, r)}Q${cur[0]} ${cur[1]} ${toward(cur, next, r)}`;
  }
  return d + 'Z';
}

export const V_MAIN = roundedPoly(
  [[76, 114], [196, 114], [300, 398], [214, 398]],
  [16, 10, 12, 14],
);

export const V_ACCENT = roundedPoly(
  [[336, 114], [436, 114], [300, 398], [240, 398]],
  [10, 16, 12, 12],
);

// Accent goes first so the thick left arm overlaps it at the bottom.
export function glyph(t, dy = 0) {
  return `<g id="glyph" transform="translate(0 ${dy})">
    <path fill="${t.accent}" d="${V_ACCENT}"/>
    <path fill="${t.main}" d="${V_MAIN}"/>
  </g>`;
}

// A clipPath of the glyph shape: use it to paint shadows only on the letter.
export function glyphClip(id, dy = 0) {
  return `<clipPath id="${id}"><path transform="translate(0 ${dy})" d="${V_ACCENT}"/><path transform="translate(0 ${dy})" d="${V_MAIN}"/></clipPath>`;
}
