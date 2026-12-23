import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

const rays = (n, offset, make) =>
  Array.from({ length: n }, (_, i) => make(offset + (360 / n) * i)).join('\n          ');

function firework({ cls, cx, cy, glow, r, ray, rayW, rayLen, spark, sparkR, sparkD, inner }) {
  return `
    <g class="${cls}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${glow})" />
      <g transform="translate(${cx}, ${cy})" stroke-linecap="round">
        <g stroke="${ray}" stroke-width="${rayW}">
          ${rays(8, 0, (a) => `<line x1="0" y1="-5" x2="0" y2="-${rayLen}" transform="rotate(${a})" />`)}
        </g>
        ${inner ? `<g stroke="${inner}" stroke-width="1.5">
          ${rays(8, 22.5, (a) => `<line x1="0" y1="-5" x2="0" y2="-14" transform="rotate(${a})" />`)}
        </g>` : ''}
        <g fill="${spark}">
          ${rays(8, 0, (a) => `<circle cx="0" cy="-${sparkD}" r="${sparkR}" transform="rotate(${a})" />`)}
        </g>
        <circle cx="0" cy="0" r="2.6" fill="#ffffff" />
      </g>
    </g>`;
}

const STAR = 'M0,-12 L2.5,-4 L9,-9 L4,-2.5 L12,0 L4,2.5 L9,9 L2.5,4 L0,12 L-2.5,4 L-9,9 L-4,2.5 L-12,0 L-4,-2.5 L-9,-9 L-2.5,-4 Z';

function starLantern(id, x, y, threadTop, scale, ring, colors) {
  const pts = [
    '0,-21 5.5,-7 0,0', '0,-21 -5.5,-7 0,0',
    '20,-6.5 8.5,2.5 0,0', '20,-6.5 5.5,-7 0,0',
    '12.5,17 0,8.5 0,0', '12.5,17 8.5,2.5 0,0',
    '-12.5,17 -8.5,2.5 0,0', '-12.5,17 0,8.5 0,0',
    '-20,-6.5 -5.5,-7 0,0', '-20,-6.5 -8.5,2.5 0,0',
  ];
  return `
  <g id="${id}" filter="url(#festive-shadow)">
    <line class="thread" x1="${x}" y1="${threadTop}" x2="${x}" y2="${y - 22 * scale}" />
    <circle class="glow-pulse" cx="${x}" cy="${y}" r="${36 * scale}" fill="url(#star-glow)" />
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <circle cx="0" cy="0" r="22" fill="none" stroke="${ring}" stroke-width="2.4" />
      ${pts.map((p, i) => `<polygon fill="${colors[i]}" points="${p}" />`).join('\n      ')}
      <circle cx="0" cy="0" r="3.5" fill="#fffbeb" />
    </g>
  </g>`;
}

export default {
  id: 'khmer-new-year',
  name: 'Khmer New Year — សួស្តីឆ្នាំថ្មី',
  render({ t, brand }) {
    const BX = 266; // box lantern centre (V valley)
    return {
      title: `${brand.name} Khmer New Year Logo — សួស្តីឆ្នាំថ្មី`,
      desc: `Seasonal Khmer New Year (សួស្តីឆ្នាំថ្មី) logo of ${brand.owner} (${brand.name}) featuring a glowing Khmer bamboo box lantern, star lanterns, marigold garlands and festival bunting around the ${brand.letter} mark.`,
      defs: `
    <linearGradient id="box-pink-l" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff77cc" /><stop offset="55%" stop-color="#ec2d95" /><stop offset="100%" stop-color="#b8146e" /></linearGradient>
    <linearGradient id="box-pink-r" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff99da" /><stop offset="50%" stop-color="#f43fa2" /><stop offset="100%" stop-color="#c41978" /></linearGradient>
    <radialGradient id="marigold" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#fff494" /><stop offset="55%" stop-color="#facc15" /><stop offset="100%" stop-color="#d97706" /></radialGradient>
    <radialGradient id="red-bead" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ff8a8a" /><stop offset="55%" stop-color="#ef4444" /><stop offset="100%" stop-color="#991b1b" /></radialGradient>
    <radialGradient id="pink-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff77cc" stop-opacity="${g(t, 0.72)}" /><stop offset="50%" stop-color="#ec4899" stop-opacity="${g(t, 0.28)}" /><stop offset="100%" stop-color="#ec4899" stop-opacity="0" /></radialGradient>
    <radialGradient id="star-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="${g(t, 0.85)}" /><stop offset="48%" stop-color="#fbbf24" stop-opacity="${g(t, 0.34)}" /><stop offset="100%" stop-color="#f59e0b" stop-opacity="0" /></radialGradient>
    <radialGradient id="fw-gold-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="${g(t, 0.9)}" /><stop offset="50%" stop-color="#fb923c" stop-opacity="${g(t, 0.35)}" /><stop offset="100%" stop-color="#f97316" stop-opacity="0" /></radialGradient>
    <radialGradient id="fw-cyan-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#bae6fd" stop-opacity="${g(t, 0.85)}" /><stop offset="50%" stop-color="#38bdf8" stop-opacity="${g(t, 0.3)}" /><stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" /></radialGradient>
    <radialGradient id="fw-pink-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fbcfe8" stop-opacity="${g(t, 0.85)}" /><stop offset="50%" stop-color="#f472b6" stop-opacity="${g(t, 0.32)}" /><stop offset="100%" stop-color="#ec4899" stop-opacity="0" /></radialGradient>
    <filter id="festive-shadow" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="${t.shadow}" /></filter>`,
      style: `
    .cord { fill: none; stroke: #8c5a3c; stroke-width: 3.2; stroke-linecap: round; }
    .thread { stroke: #c49558; stroke-width: 1.5; stroke-linecap: round; }
    .bamboo { stroke: ${pick(t, '#e5b85c', '#c8952e')}; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; fill: none; }
    #bunting { transform-origin: 256px 24px; animation: bunting-breeze 5.2s ease-in-out infinite; }
    #garland-left { transform-origin: 48px 26px; animation: sway-a 4.8s ease-in-out infinite; }
    #garland-right { transform-origin: 464px 28px; animation: sway-b 5.1s ease-in-out 0.6s infinite; }
    #box-lantern { transform-origin: ${BX}px 60px; animation: sway-a 4.4s ease-in-out 0.3s infinite; }
    #star-lantern-1 { transform-origin: 136px 50px; animation: sway-b 4.0s ease-in-out 0.9s infinite; }
    #star-lantern-2 { transform-origin: 392px 46px; animation: sway-a 4.6s ease-in-out 1.4s infinite; }
    .glow-pulse { animation: pulse-glow 3.2s ease-in-out infinite; }
    .dot-a { animation: dot-twinkle 2.8s ease-in-out infinite; }
    .dot-b { animation: dot-twinkle 3.4s ease-in-out 1.0s infinite; }
    .dot-c { animation: dot-twinkle 3.0s ease-in-out 1.9s infinite; }
    .fw-1 { transform-origin: 440px 420px; animation: fw-burst 3.4s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
    .fw-2 { transform-origin: 38px 222px; animation: fw-burst 4.0s cubic-bezier(0.16, 1, 0.3, 1) 1.2s infinite; }
    .fw-3 { transform-origin: 474px 218px; animation: fw-burst 3.7s cubic-bezier(0.16, 1, 0.3, 1) 2.3s infinite; }
    .fw-4 { transform-origin: 76px 430px; animation: fw-burst 3.9s cubic-bezier(0.16, 1, 0.3, 1) 0.6s infinite; }
    @keyframes fw-burst { 0% { opacity: 0; transform: scale(0.12) rotate(0deg); } 14% { opacity: 1; } 62% { opacity: 0.95; transform: scale(1.04) rotate(12deg); } 88%, 100% { opacity: 0; transform: scale(1.22) rotate(20deg); } }
    @keyframes bunting-breeze { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(2.5px); } }
    @keyframes sway-a { 0%, 100% { transform: rotate(-3.2deg); } 50% { transform: rotate(3.2deg); } }
    @keyframes sway-b { 0%, 100% { transform: rotate(3.5deg); } 50% { transform: rotate(-3.5deg); } }
    @keyframes pulse-glow { 0%, 100% { opacity: 0.72; } 50% { opacity: 1; } }
    @keyframes dot-twinkle { 0%, 100% { opacity: 0.38; } 50% { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) {
      #bunting, #garland-left, #garland-right, #box-lantern, #star-lantern-1, #star-lantern-2,
      .glow-pulse, .dot-a, .dot-b, .dot-c, .fw-1, .fw-2, .fw-3, .fw-4 { animation: none; }
    }`,
      body: `
  ${glyph(t, 46)}

  <g id="fireworks">
    ${firework({ cls: 'fw-1', cx: 440, cy: 420, glow: 'fw-gold-glow', r: 32, ray: pick(t, '#fde047', '#eab308'), rayW: 2.2, rayLen: 21, spark: pick(t, '#fef08a', '#f59e0b'), sparkR: 2, sparkD: 25, inner: '#fb923c' })}
    ${firework({ cls: 'fw-2', cx: 38, cy: 222, glow: 'fw-cyan-glow', r: 28, ray: pick(t, '#38bdf8', '#0284c7'), rayW: 2, rayLen: 17, spark: pick(t, '#bae6fd', '#38bdf8'), sparkR: 1.8, sparkD: 21 })}
    ${firework({ cls: 'fw-3', cx: 474, cy: 218, glow: 'fw-pink-glow', r: 28, ray: pick(t, '#f472b6', '#db2777'), rayW: 2, rayLen: 17, spark: pick(t, '#fde047', '#eab308'), sparkR: 1.8, sparkD: 21 })}
    ${firework({ cls: 'fw-4', cx: 76, cy: 430, glow: 'fw-pink-glow', r: 26, ray: pick(t, '#c084fc', '#9333ea'), rayW: 2, rayLen: 16, spark: pick(t, '#f5d0fe', '#c084fc'), sparkR: 1.7, sparkD: 20 })}
  </g>

  <g id="confetti">
    <circle class="dot-a" cx="102" cy="126" r="4" fill="#fb923c" />
    <circle class="dot-b" cx="230" cy="196" r="3.6" fill="#f472b6" />
    <circle class="dot-c" cx="302" cy="204" r="3.2" fill="#fde047" />
    <circle class="dot-a" cx="364" cy="142" r="3.6" fill="#4ade80" />
    <circle class="dot-b" cx="448" cy="300" r="3.4" fill="#38bdf8" />
    <circle class="dot-c" cx="60" cy="320" r="2.8" fill="#c084fc" />
  </g>

  <!-- Hanging marigold garlands (ភួងផ្កាស្បៃរឿង) -->
  <g id="garland-left" filter="url(#festive-shadow)">
    <line class="thread" x1="48" y1="26" x2="48" y2="152" />
    ${[48, 78, 108, 138].map((y) => `<circle cx="48" cy="${y}" r="9.5" fill="url(#marigold)" /><circle cx="48" cy="${y + 15}" r="4.5" fill="url(#red-bead)" />`).join('\n    ')}
  </g>
  <g id="garland-right" filter="url(#festive-shadow)">
    <line class="thread" x1="476" y1="28" x2="476" y2="148" />
    ${[48, 76, 104, 132].map((y) => `<circle cx="476" cy="${y}" r="9" fill="url(#marigold)" /><circle cx="476" cy="${y + 14}" r="4.2" fill="url(#red-bead)" />`).join('\n    ')}
  </g>

  ${starLantern('star-lantern-1', 136, 112, 48, 1, '#fb923c', ['#fde047', '#fb923c', '#22d3ee', '#38bdf8', '#ec4899', '#f472b6', '#22c55e', '#4ade80', '#a855f7', '#c084fc'])}

  <!-- Khmer bamboo box lantern (គោមក្រដាសឬស្សី) in the V valley -->
  <g id="box-lantern" filter="url(#festive-shadow)">
    <g transform="translate(${BX - 306} 0)">
    <line class="thread" x1="306" y1="58" x2="306" y2="80" />
    <circle class="glow-pulse" cx="306" cy="122" r="52" fill="url(#pink-glow)" />
    <polyline class="bamboo" points="274,97 306,79 338,97" />
    <polygon fill="url(#box-pink-l)" points="274,97 306,102 306,152 274,146" />
    <polygon fill="url(#box-pink-r)" points="306,102 338,97 338,146 306,152" />
    <g stroke="#ffffff" stroke-width="1" opacity="0.24">
      <line x1="274" y1="112" x2="290" y2="99" /><line x1="274" y1="128" x2="306" y2="104" />
      <line x1="274" y1="144" x2="306" y2="120" /><line x1="288" y1="149" x2="306" y2="136" />
      <line x1="338" y1="112" x2="322" y2="99" /><line x1="338" y1="128" x2="306" y2="104" />
      <line x1="338" y1="144" x2="306" y2="120" /><line x1="324" y1="149" x2="306" y2="136" />
    </g>
    <g fill="#ffffff" opacity="0.95">
      <path transform="translate(290, 124) scale(0.92)" d="${STAR}" />
      <path transform="translate(322, 124) scale(0.92)" d="${STAR}" />
    </g>
    <line class="bamboo" x1="266" y1="96" x2="314" y2="103" /><line class="bamboo" x1="346" y1="96" x2="298" y2="103" />
    <line class="bamboo" x1="266" y1="145" x2="314" y2="153" /><line class="bamboo" x1="346" y1="145" x2="298" y2="153" />
    <line class="bamboo" x1="274" y1="91" x2="274" y2="152" /><line class="bamboo" x1="306" y1="96" x2="306" y2="156" />
    <line class="bamboo" x1="338" y1="91" x2="338" y2="152" />
    </g>
  </g>

  ${starLantern('star-lantern-2', 392, 108, 45, 0.86, '#f472b6', ['#22c55e', '#4ade80', '#fde047', '#fb923c', '#22d3ee', '#38bdf8', '#ec4899', '#f472b6', '#fb923c', '#fde047'])}

  <!-- Colourful festival bunting across the top -->
  <g id="bunting" filter="url(#festive-shadow)">
    <polygon fill="#34d399" points="22,19 72,29 40,64" />
    <polygon fill="#fb923c" points="72,29 124,37 96,72" />
    <polygon fill="#60a5fa" points="124,37 176,43 150,78" />
    <polygon fill="#ec4899" points="176,43 228,47 202,82" />
    <polygon fill="#facc15" points="228,47 282,47 255,83" />
    <polygon fill="#22d3ee" points="282,47 334,43 310,77" />
    <polygon fill="#818cf8" points="334,43 386,37 364,72" />
    <polygon fill="#f97316" points="386,37 438,29 418,64" />
    <polygon fill="#f472b6" points="438,29 490,19 474,56" />
    <path class="cord" d="M12 16 Q256 64 500 16" />
  </g>`,
    };
  },
};
