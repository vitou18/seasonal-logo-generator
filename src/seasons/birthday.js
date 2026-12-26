import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

// Birthday — 18 November.
const DATE = { day: '18', month: 'NOV' };

// Hand-drawn stroke letters in the same 20×28 box as src/digits.js.
const STROKES = {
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
  N: 'M-9 14V-14L9 14V-14',
  O: 'M10 0A10 14 0 1 1 -10 0A10 14 0 1 1 10 0Z',
  V: 'M-10 -14L0 14L10 -14',
};

// "18 NOV" as stroke paths centred on (cx, cy); a space is a wider gap.
function strokeText(text, cx, cy, spacing = 32, gap = 20) {
  const xs = [];
  let x = 0;
  for (const c of text) {
    if (c === ' ') { x += gap; continue; }
    if (STROKES[c]) { xs.push([c, x]); x += spacing; }
  }
  const width = x - spacing;
  return xs
    .map(([c, px]) => `<path transform="translate(${cx - width / 2 + px} ${cy})" d="${STROKES[c]}"/>`)
    .join('\n      ');
}

export default {
  id: 'birthday',
  name: `Happy Birthday — ${DATE.day} ${DATE.month}`,
  render({ t, brand }) {
    const CX = 266; // cake centre, in the V valley
    const confetti = pick(t, ['#f472b6', '#fde047', '#38bdf8', '#a78bfa', '#4ade80'], ['#db2777', '#d97706', '#0284c7', '#7c3aed', '#16a34a']);
    return {
      title: `${brand.name} Happy Birthday Logo — ${DATE.day} ${DATE.month}`,
      desc: `Birthday logo of ${brand.owner} (${brand.name}) — the ${brand.letter} mark with a birthday cake and candles, a gold crown, balloons, confetti and a ${DATE.day} ${DATE.month} ribbon.`,
      defs: `
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbc02d"/><stop offset="1" stop-color="#a8660a"/></linearGradient>
    <linearGradient id="sponge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbcfe8"/><stop offset="1" stop-color="#f472b6"/></linearGradient>
    <linearGradient id="sponge-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d5ff"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
    <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec4899"/><stop offset="1" stop-color="#be185d"/></linearGradient>
    <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#fde047"/><stop offset="1" stop-color="#f97316"/></linearGradient>
    <radialGradient id="balloon-pink" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fbcfe8"/><stop offset=".5" stop-color="#ec4899"/><stop offset="1" stop-color="#9d174d"/></radialGradient>
    <radialGradient id="balloon-sky" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#bae6fd"/><stop offset=".5" stop-color="#0ea5e9"/><stop offset="1" stop-color="#075985"/></radialGradient>
    <radialGradient id="balloon-gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fef9c3"/><stop offset=".5" stop-color="#facc15"/><stop offset="1" stop-color="#a16207"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#fbbf24" stop-opacity="${g(t, 0.7)}"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>
    <filter id="sh" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="${t.shadow}"/></filter>`,
      style: `
    .halo{transform-origin:${CX}px 70px;animation:breathe 3.4s ease-in-out infinite}
    .flame{transform-box:fill-box;transform-origin:50% 100%;animation:flicker 1.1s ease-in-out infinite}
    .fl2{animation-delay:.35s}.fl3{animation-delay:.7s}
    .crown{transform-origin:136px 140px;animation:bob 3.8s ease-in-out infinite}
    .balloons{transform-origin:424px 140px;animation:sway 4.4s ease-in-out infinite}
    .rib{transform-origin:256px 452px;animation:float 4.6s ease-in-out infinite}
    .cf{animation:fall 4.8s linear infinite}.cf2{animation-delay:1.2s}.cf3{animation-delay:2.4s}.cf4{animation-delay:3.6s}
    @keyframes breathe{0%,100%{opacity:.7;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}
    @keyframes flicker{0%,100%{transform:scale(1,1) rotate(-3deg)}50%{transform:scale(.88,1.12) rotate(3deg)}}
    @keyframes bob{0%,100%{transform:rotate(-12deg)}50%{transform:translateY(-3px) rotate(-14.5deg)}}
    @keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    @keyframes fall{0%{opacity:0;transform:translateY(-14px) rotate(0deg)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translateY(40px) rotate(180deg)}}
    @media (prefers-reduced-motion:reduce){.halo,.flame,.crown,.balloons,.rib,.cf{animation:none}.crown{transform:rotate(-12deg)}}`,
      body: `
  <circle class="halo" cx="${CX}" cy="70" r="80" fill="url(#halo)"/>

  <!-- Confetti -->
  <g>
    <rect class="cf" x="40" y="70" width="9" height="5" rx="1" fill="${confetti[0]}" transform="rotate(24 44 72)"/>
    <rect class="cf cf2" x="150" y="28" width="9" height="5" rx="1" fill="${confetti[1]}" transform="rotate(-30 154 30)"/>
    <rect class="cf cf3" x="186" y="84" width="8" height="5" rx="1" fill="${confetti[2]}" transform="rotate(50 190 86)"/>
    <rect class="cf cf4" x="340" y="24" width="9" height="5" rx="1" fill="${confetti[3]}" transform="rotate(15 344 26)"/>
    <rect class="cf cf2" x="470" y="180" width="9" height="5" rx="1" fill="${confetti[4]}" transform="rotate(-40 474 182)"/>
    <rect class="cf cf3" x="44" y="250" width="8" height="5" rx="1" fill="${confetti[1]}" transform="rotate(35 48 252)"/>
    <rect class="cf" x="452" y="290" width="9" height="5" rx="1" fill="${confetti[0]}" transform="rotate(-20 456 292)"/>
    <circle class="cf cf4" cx="96" cy="36" r="3.5" fill="${confetti[2]}"/>
    <circle class="cf cf2" cx="226" cy="22" r="3" fill="${confetti[4]}"/>
    <circle class="cf cf3" cx="30" cy="180" r="3" fill="${confetti[3]}"/>
    <circle class="cf" cx="480" cy="240" r="3" fill="${confetti[1]}"/>
  </g>

  ${glyph(t, 26)}

  <!-- Balloons tied to the top of the right arm -->
  <g class="balloons">
    <path d="M392 82 Q404 118 424 140 M432 64 Q428 110 424 140 M466 98 Q446 124 424 140" fill="none" stroke="${pick(t, '#cbd5e1', '#94a3b8')}" stroke-width="1.4"/>
    <g filter="url(#sh)">
      <ellipse cx="392" cy="56" rx="21" ry="25" fill="url(#balloon-pink)"/><path d="M388 80 L392 86 L396 80 Z" fill="#9d174d"/>
      <ellipse cx="466" cy="74" rx="19" ry="23" fill="url(#balloon-gold)"/><path d="M462 96 L466 102 L470 96 Z" fill="#a16207"/>
      <ellipse cx="432" cy="36" rx="22" ry="26" fill="url(#balloon-sky)"/><path d="M428 61 L432 67 L436 61 Z" fill="#075985"/>
      <ellipse cx="384" cy="46" rx="5" ry="8" fill="#ffffff" opacity=".5" transform="rotate(-20 384 46)"/>
      <ellipse cx="424" cy="26" rx="5" ry="8" fill="#ffffff" opacity=".5" transform="rotate(-20 424 26)"/>
      <ellipse cx="459" cy="65" rx="4.5" ry="7" fill="#ffffff" opacity=".5" transform="rotate(-20 459 65)"/>
    </g>
  </g>

  <!-- Birthday cake in the V valley -->
  <g filter="url(#sh)">
    <ellipse cx="${CX}" cy="150" rx="60" ry="8" fill="${pick(t, '#e2e8f0', '#f1f5f9')}" stroke="#94a3b8" stroke-width="1"/>
    <rect x="${CX - 50}" y="108" width="100" height="40" rx="6" fill="url(#sponge)" stroke="#be185d" stroke-width="1.2"/>
    <path d="M${CX - 50} 116 q8 10 16 0 q8 10 16 0 q8 10 17 0 q8 10 17 0 q8 10 17 0 q8 10 17 0 V112 a6 6 0 0 0 -6 -4 h-88 a6 6 0 0 0 -6 4 Z" fill="#fff7ed"/>
    <g fill="#facc15"><circle cx="${CX - 34}" cy="134" r="2.6"/><circle cx="${CX - 12}" cy="138" r="2.6"/><circle cx="${CX + 12}" cy="134" r="2.6"/><circle cx="${CX + 34}" cy="138" r="2.6"/></g>
    <rect x="${CX - 34}" y="80" width="68" height="30" rx="5" fill="url(#sponge-top)" stroke="#6d28d9" stroke-width="1.2"/>
    <path d="M${CX - 34} 87 q6 8 11 0 q6 8 11 0 q6 8 12 0 q6 8 12 0 q6 8 11 0 q6 8 11 0 V84 a5 5 0 0 0 -5 -4 h-58 a5 5 0 0 0 -5 4 Z" fill="#fff7ed"/>
    <g fill="#f472b6"><circle cx="${CX - 18}" cy="100" r="2.2"/><circle cx="${CX}" cy="103" r="2.2"/><circle cx="${CX + 18}" cy="100" r="2.2"/></g>
    <g stroke="#ffffff" stroke-width="1" stroke-opacity=".8">
      <rect x="${CX - 21}" y="58" width="6" height="22" rx="1.5" fill="#38bdf8"/>
      <rect x="${CX - 3}" y="54" width="6" height="26" rx="1.5" fill="#f43f5e"/>
      <rect x="${CX + 15}" y="58" width="6" height="22" rx="1.5" fill="#4ade80"/>
    </g>
  </g>
  <g fill="url(#flame)">
    <path class="flame" d="M${CX - 18} 56 c-5 -6 -3 -12 0 -16 c3 4 5 10 0 16 Z"/>
    <path class="flame fl2" d="M${CX} 52 c-5 -6 -3 -12 0 -16 c3 4 5 10 0 16 Z"/>
    <path class="flame fl3" d="M${CX + 18} 56 c-5 -6 -3 -12 0 -16 c3 4 5 10 0 16 Z"/>
  </g>

  <!-- Gold crown on the top-left corner -->
  <g class="crown" transform="rotate(-12 136 140)">
    <g filter="url(#sh)">
      <path d="M92 140 L84 88 L112 112 L136 76 L160 112 L188 88 L180 140 Z" fill="url(#gold)" stroke="#854d0e" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="88" y="128" width="96" height="14" rx="4" fill="#fbc02d" stroke="#854d0e" stroke-width="1.4"/>
      <circle cx="84" cy="86" r="6" fill="#fde047" stroke="#854d0e"/><circle cx="136" cy="74" r="7" fill="#fde047" stroke="#854d0e"/><circle cx="188" cy="86" r="6" fill="#fde047" stroke="#854d0e"/>
      <circle cx="112" cy="135" r="4.5" fill="#38bdf8"/><circle cx="136" cy="135" r="5" fill="#ec4899"/><circle cx="160" cy="135" r="4.5" fill="#4ade80"/>
    </g>
  </g>

  <!-- ${DATE.day} ${DATE.month} ribbon -->
  <g class="rib"><g filter="url(#sh)">
    <path d="M150 440L98 444L114 466L98 490L160 486Z M362 440L414 444L398 466L414 490L352 486Z" fill="#831843"/>
    <path d="M136 424Q256 440 376 424V476Q256 492 136 476Z" fill="url(#ribbon)" stroke="#831843" stroke-width="1.3"/>
    <path d="M142 431Q256 447 370 431M142 470Q256 486 370 470" fill="none" stroke="#fde68a" stroke-width="1.8"/>
    <g fill="none" stroke="#fff8dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      ${strokeText(`${DATE.day} ${DATE.month}`, 256, 458)}
    </g>
  </g></g>`,
    };
  },
};
