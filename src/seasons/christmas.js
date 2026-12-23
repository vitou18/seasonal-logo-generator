import { glyph, glyphClip } from '../glyph.js';
import { pick } from '../themes.js';

export default {
  id: 'christmas',
  name: 'Merry Christmas',
  render({ t, brand }) {
    const flake = pick(t, '#e2e8f0', '#93c5fd');
    const sparkle = pick(t, '#fbbf24', '#f59e0b');
    const fur = '#f8fafc';
    const furStroke = pick(t, 'none', '#cbd5e1');
    return {
      title: `${brand.name} Merry Christmas Logo`,
      desc: `Seasonal Merry Christmas logo of ${brand.owner} (${brand.name}) featuring a festive Santa hat on the ${brand.letter} brand mark.`,
      defs: `
    ${glyphClip('glyph-clip', 0)}
    <radialGradient id="tree-glow"><stop offset="0" stop-color="#fde68a" stop-opacity="${t.dark ? 0.55 : 0.4}"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>
    <linearGradient id="ornament-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fca5a5"/><stop offset=".5" stop-color="#dc2626"/><stop offset="1" stop-color="#7f1d1d"/></linearGradient>
    <linearGradient id="ornament-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#86efac"/><stop offset=".5" stop-color="#16a34a"/><stop offset="1" stop-color="#14532d"/></linearGradient>
    <linearGradient id="ornament-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#fbc02d"/><stop offset="1" stop-color="#a8660a"/></linearGradient>
    <filter id="sh" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="${t.shadow}"/></filter>`,
      style: `
    .hat-red { fill: #d62828; }
    .hat-shadow { fill: #9e1b1b; }
    .hat-highlight { fill: #f05252; }
    .fur { fill: ${fur}; stroke: ${furStroke}; stroke-width: 1; }
    .fur-shade { fill: #dbe3ee; }
    .cast-shadow { fill: #000000; opacity: ${pick(t, 0.38, 0.18)}; }
    .sparkle { fill: ${sparkle}; }
    .flake { fill: ${flake}; }

    #santa-hat { transform-origin: 125px 132px; animation: hat-bob 3.6s ease-in-out infinite; }
    #pom-pom { transform-origin: 32px 122px; animation: pom-sway 3.6s ease-in-out infinite; }
    .cast-shadow { transform-origin: 130px 140px; animation: shadow-pulse 3.6s ease-in-out infinite; }
    .orn-1 { transform-origin: 266px 30px; animation: swing 3.4s ease-in-out infinite; }
    .orn-2 { transform-origin: 228px 30px; animation: swing 3.9s ease-in-out .8s infinite; }
    .orn-3 { transform-origin: 304px 30px; animation: swing 3.6s ease-in-out 1.5s infinite; }

    .sparkle-1 { transform-origin: 214px 60px; animation: twinkle 2.8s ease-in-out infinite; }
    .sparkle-2 { transform-origin: 416px 66px; animation: twinkle 3.2s ease-in-out 1.1s infinite; }
    .sparkle-3 { transform-origin: 36px 40px; animation: twinkle 2.6s ease-in-out 0.6s infinite; }
    .sparkle-4 { transform-origin: 450px 330px; animation: twinkle 3s ease-in-out 1.7s infinite; }

    .flake-1 { animation: snow-fall 4.2s linear infinite; }
    .flake-2 { animation: snow-fall 5.0s linear 1.5s infinite; }
    .flake-3 { animation: snow-fall 4.6s linear 2.8s infinite; }
    .flake-4 { animation: snow-fall 5.4s linear 0.7s infinite; }
    .flake-5 { animation: snow-fall 4.8s linear 2.1s infinite; }
    .flake-6 { animation: snow-fall 5.2s linear 3.3s infinite; }

    @keyframes hat-bob { 0%, 100% { transform: translate(5px, 0px) rotate(0deg); } 50% { transform: translate(5px, -4px) rotate(-2.2deg); } }
    @keyframes pom-sway { 0%, 100% { transform: translate(0px, 0px) scale(1); } 55% { transform: translate(-2px, 3px) scale(1.04); } }
    @keyframes shadow-pulse { 0%, 100% { opacity: ${pick(t, 0.38, 0.18)}; transform: scaleX(1); } 50% { opacity: ${pick(t, 0.26, 0.12)}; transform: scaleX(0.96); } }
    @keyframes swing { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
    @keyframes twinkle { 0%, 100% { opacity: 0.25; transform: scale(0.65) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(22deg); } }
    @keyframes snow-fall { 0% { opacity: 0; transform: translate(0px, -16px); } 20% { opacity: 0.8; } 80% { opacity: 0.7; } 100% { opacity: 0; transform: translate(-10px, 46px); } }

    @media (prefers-reduced-motion: reduce) {
      #santa-hat, #pom-pom, .cast-shadow, .orn-1, .orn-2, .orn-3,
      .sparkle-1, .sparkle-2, .sparkle-3, .sparkle-4,
      .flake-1, .flake-2, .flake-3, .flake-4, .flake-5, .flake-6 { animation: none; }
      #santa-hat { transform: translate(5px, 0px); }
    }`,
      body: `
  <g transform="translate(0, 26)">
    <circle cx="266" cy="72" r="70" fill="url(#tree-glow)"/>

    <!-- Soft falling snowflakes -->
    <g id="snowflakes">
      <circle class="flake flake-1" cx="350" cy="46" r="4.5" />
      <circle class="flake flake-2" cx="388" cy="20" r="3.5" />
      <circle class="flake flake-3" cx="470" cy="40" r="4" />
      <circle class="flake flake-4" cx="182" cy="24" r="3.2" />
      <circle class="flake flake-5" cx="90" cy="300" r="3.6" />
      <circle class="flake flake-6" cx="440" cy="250" r="3.2" />
    </g>

    <!-- Twinkling festive sparkles -->
    <g id="sparkles">
      <path class="sparkle sparkle-1" d="M214 48 L217 57 L226 60 L217 63 L214 72 L211 63 L202 60 L211 57 Z" />
      <path class="sparkle sparkle-2" d="M416 56 L418.5 63.5 L426 66 L418.5 68.5 L416 76 L413.5 68.5 L406 66 L413.5 63.5 Z" />
      <path class="sparkle sparkle-3" d="M36 32 L38 38 L44 40 L38 42 L36 48 L34 42 L28 40 L34 38 Z" />
      <path class="sparkle sparkle-4" d="M450 318 L452.5 327.5 L462 330 L452.5 332.5 L450 342 L447.5 332.5 L438 330 L447.5 327.5 Z" />
    </g>

    <!-- Baubles hanging in the V valley -->
    <g filter="url(#sh)">
      <g class="orn-2"><line x1="228" y1="-26" x2="228" y2="48" stroke="#a8a29e" stroke-width="1.4"/><rect x="222" y="44" width="12" height="7" rx="1.5" fill="url(#ornament-gold)"/><circle cx="228" cy="64" r="14" fill="url(#ornament-green)"/><path d="M216 62 Q228 70 240 62" stroke="#fef3c7" stroke-width="2" fill="none" opacity=".8"/></g>
      <g class="orn-3"><line x1="304" y1="-26" x2="304" y2="40" stroke="#a8a29e" stroke-width="1.4"/><rect x="298" y="36" width="12" height="7" rx="1.5" fill="url(#ornament-gold)"/><circle cx="304" cy="56" r="14" fill="url(#ornament-gold)"/><path d="M292 54 Q304 62 316 54" stroke="#ffffff" stroke-width="2" fill="none" opacity=".7"/></g>
      <g class="orn-1"><line x1="266" y1="-26" x2="266" y2="68" stroke="#a8a29e" stroke-width="1.4"/><rect x="259" y="64" width="14" height="8" rx="1.5" fill="url(#ornament-gold)"/><circle cx="266" cy="90" r="19" fill="url(#ornament-red)"/><path d="M250 86 Q266 96 282 86" stroke="#fde68a" stroke-width="2.4" fill="none"/><circle cx="259" cy="82" r="4" fill="#ffffff" opacity=".55"/></g>
    </g>

    <!-- Base ${brand.letter} glyph -->
    ${glyph(t, 0)}

    <!-- Subtle shadow cast by hat brim, clipped to the letter -->
    <g clip-path="url(#glyph-clip)">
      <path class="cast-shadow" d="M70 178 C110 158 152 142 200 132 L200 110 L70 110 Z" />
    </g>

    <!-- Santa hat perched on the top-left corner -->
    <g id="santa-hat" transform="translate(5, 0)">
      <path class="hat-red" d="M68 144 C64 114 68 88 80 70 C58 76 42 94 34 118 C28 112 24 98 28 82 C36 48 70 24 112 28 C144 31 168 62 184 106 Z" />
      <path class="hat-shadow" d="M69 132 C68 104 74 82 88 68 C94 62 104 58 114 58 C96 66 84 82 78 108 C75 118 73 126 69 132 Z" opacity="0.6" />
      <path class="hat-shadow" d="M80 70 C58 76 42 94 34 118 C40 100 56 84 78 76 Z" opacity="0.45" />
      <path class="hat-highlight" d="M90 39 C124 33 152 54 170 96 C148 64 122 44 90 39 Z" opacity="0.45" />
      <path class="fur" d="M52 152 C46 142 52 128 65 123 C100 109 138 96 176 89 C190 86 202 95 203 108 C204 120 194 130 181 132 C144 139 108 151 73 165 C61 169 55 161 52 152 Z" />
      <path class="fur-shade" d="M66 158 C104 144 142 132 181 125 C190 123 196 118 198 110 C199 120 192 128 180 130 C144 137 108 149 73 163 C68 165 65 161 66 158 Z" />
      <g id="pom-pom">
        <circle class="fur" cx="32" cy="122" r="20" />
        <path class="fur-shade" d="M16 128 C21 136 32 140 42 135 C47 132 50 127 51 121 C50 131 42 140 31 140 C23 140 17 135 16 128 Z" />
      </g>
    </g>

    <!-- Holly sprig on the right arm -->
    <g transform="translate(400 108)" filter="url(#sh)">
      <path d="M0 0 C-14 -12 -34 -10 -42 2 C-34 0 -30 6 -32 12 C-24 6 -18 10 -16 16 C-12 6 -4 4 0 0Z" fill="#15803d" stroke="#14532d" stroke-width="1"/>
      <path d="M0 0 C14 -12 34 -10 42 2 C34 0 30 6 32 12 C24 6 18 10 16 16 C12 6 4 4 0 0Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/>
      <circle cx="-5" cy="-4" r="6" fill="#dc2626"/><circle cx="6" cy="-5" r="6" fill="#ef4444"/><circle cx="0" cy="-12" r="6" fill="#b91c1c"/>
      <circle cx="-7" cy="-6" r="1.8" fill="#fff" opacity=".6"/><circle cx="4" cy="-7" r="1.8" fill="#fff" opacity=".6"/>
    </g>
  </g>`,
    };
  },
};
