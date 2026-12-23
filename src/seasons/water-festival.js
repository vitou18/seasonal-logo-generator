import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

// Curved double-ring firework (8 curved rays + 8 straight inner rays + sparks).
function firework({ cls, cx, cy, r, glow, s, outer, inner, spark, w = 2 }) {
  const curved = [
    [0, -6, 1, -20, 0, -34], [4, -4, 15, -15, 24, -25], [6, 0, 20, -2, 33, 4], [4, 4, 16, 13, 23, 25],
    [0, 6, 1, 19, 0, 32], [-4, 4, -16, 13, -23, 25], [-6, 0, -20, -2, -33, 4], [-4, -4, -15, -15, -24, -25],
  ];
  const sparks = [[0, -37], [26, -27], [36, 5], [25, 27], [0, 35], [-25, 27], [-36, 5], [-26, -27]];
  return `
    <g class="${cls}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${glow})" />
      <g transform="translate(${cx}, ${cy}) scale(${s})">
        <g stroke="${outer}" stroke-width="${w}">
          ${curved.map(([a, b, c, d, e, f]) => `<path d="M${a},${b} Q${c},${d} ${e},${f}" />`).join('')}
        </g>
        <g stroke="${inner}" stroke-width="1.5">
          ${[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => `<line x1="0" y1="-5" x2="0" y2="-20" transform="rotate(${a})" />`).join('')}
        </g>
        <g fill="${spark}">
          ${sparks.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" />`).join('')}
          <circle cx="0" cy="0" r="3.4" fill="#ffffff" />
        </g>
      </g>
    </g>`;
}

export default {
  id: 'water-festival',
  name: 'Water Festival — បុណ្យអុំទូក',
  render({ t, brand }) {
    const MX = 266; // moon centre (V valley)
    const MY = 98;
    return {
      title: `${brand.name} Bon Om Touk Water Festival Logo — បុណ្យអុំទូក`,
      desc: `Seasonal Bon Om Touk Cambodian Water Festival (បុណ្យអុំទូក) logo of ${brand.owner} (${brand.name}) featuring a glowing full moon, a Khmer racing boat and an Ak Ambok offering around the ${brand.letter} mark.`,
      defs: `
    <radialGradient id="moon-halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef9c3" stop-opacity="${g(t, 0.95)}" /><stop offset="45%" stop-color="#fbbf24" stop-opacity="${g(t, 0.42)}" /><stop offset="100%" stop-color="#f59e0b" stop-opacity="0" /></radialGradient>
    <radialGradient id="moon-disc" cx="38%" cy="34%" r="68%"><stop offset="0%" stop-color="#ffffff" /><stop offset="56%" stop-color="#fef9c3" /><stop offset="86%" stop-color="#fde047" /><stop offset="100%" stop-color="#fbbf24" /></radialGradient>
    <radialGradient id="fw-blue-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#bae6fd" stop-opacity="${g(t, 0.9)}" /><stop offset="50%" stop-color="#38bdf8" stop-opacity="${g(t, 0.34)}" /><stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" /></radialGradient>
    <radialGradient id="fw-pink-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fbcfe8" stop-opacity="${g(t, 0.9)}" /><stop offset="50%" stop-color="#f472b6" stop-opacity="${g(t, 0.34)}" /><stop offset="100%" stop-color="#ec4899" stop-opacity="0" /></radialGradient>
    <radialGradient id="fw-gold-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef9c3" stop-opacity="${g(t, 0.95)}" /><stop offset="50%" stop-color="#fbbf24" stop-opacity="${g(t, 0.38)}" /><stop offset="100%" stop-color="#f97316" stop-opacity="0" /></radialGradient>
    <linearGradient id="prow-gold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fffbe6" /><stop offset="35%" stop-color="#fbd04e" /><stop offset="75%" stop-color="#d49415" /><stop offset="100%" stop-color="#855106" /></linearGradient>
    <linearGradient id="boat-wood" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#874518" /><stop offset="38%" stop-color="#57280a" /><stop offset="85%" stop-color="#331404" /><stop offset="100%" stop-color="#1f0b02" /></linearGradient>
    <linearGradient id="hull-gold" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#d49415" /><stop offset="35%" stop-color="#fef08a" /><stop offset="65%" stop-color="#fbd04e" /><stop offset="100%" stop-color="#a86a0a" /></linearGradient>
    <linearGradient id="tray-body" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#edc072" /><stop offset="55%" stop-color="#c28538" /><stop offset="100%" stop-color="#7c4b16" /></linearGradient>
    <linearGradient id="tray-rim" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#a66c24" /><stop offset="45%" stop-color="#fae09e" /><stop offset="100%" stop-color="#8c5618" /></linearGradient>
    <radialGradient id="coconut-green" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#a3e635" /><stop offset="55%" stop-color="#5bb31c" /><stop offset="100%" stop-color="#226616" /></radialGradient>
    <radialGradient id="coconut-top" cx="45%" cy="40%" r="65%"><stop offset="0%" stop-color="#ffffff" /><stop offset="70%" stop-color="#f7f2e0" /><stop offset="100%" stop-color="#d6cbb0" /></radialGradient>
    <linearGradient id="banana-ripe" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fef9c3" /><stop offset="55%" stop-color="#fde047" /><stop offset="100%" stop-color="#d97706" /></linearGradient>
    <radialGradient id="ambok-mound" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#ffffff" /><stop offset="65%" stop-color="#f5f8f0" /><stop offset="100%" stop-color="#cbd5c0" /></radialGradient>
    <linearGradient id="water-wave" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0" /><stop offset="30%" stop-color="${pick(t, '#38bdf8', '#0284c7')}" stop-opacity="0.7" /><stop offset="65%" stop-color="${pick(t, '#fbbf24', '#d97706')}" stop-opacity="0.6" /><stop offset="100%" stop-color="#38bdf8" stop-opacity="0" /></linearGradient>
    <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" /></filter>
    <filter id="elem-shadow" x="-20%" y="-20%" width="145%" height="145%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#000000" flood-opacity="${t.shadow}" /></filter>`,
      style: `
    #moon-halo-circle { transform-origin: ${MX}px ${MY}px; animation: moon-breathe 4.4s ease-in-out infinite; }
    #racing-boat { transform-origin: 256px 410px; animation: boat-glide 4.2s ease-in-out infinite; }
    .wave-1 { animation: wave-shift 4.6s ease-in-out infinite; }
    .wave-2 { animation: wave-shift 5.2s ease-in-out 1.4s infinite; }
    .fw-1 { transform-origin: 90px 62px; animation: fw-pop 3.4s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
    .fw-2 { transform-origin: 176px 46px; animation: fw-pop 3.9s cubic-bezier(0.16, 1, 0.3, 1) 1.1s infinite; }
    .fw-3 { transform-origin: 420px 62px; animation: fw-pop 3.6s cubic-bezier(0.16, 1, 0.3, 1) 2.1s infinite; }
    .fw-4 { transform-origin: 474px 166px; animation: fw-pop 4.1s cubic-bezier(0.16, 1, 0.3, 1) 0.5s infinite; }
    @keyframes moon-breathe { 0%, 100% { opacity: 0.76; transform: scale(0.94); } 50% { opacity: 1; transform: scale(1.08); } }
    @keyframes boat-glide { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-3.5px) rotate(0.9deg); } }
    @keyframes wave-shift { 0%, 100% { transform: translateX(-8px); opacity: 0.58; } 50% { transform: translateX(8px); opacity: 0.95; } }
    @keyframes fw-pop { 0% { opacity: 0; transform: scale(0.18) rotate(0deg); } 14% { opacity: 1; } 72% { opacity: 0.98; transform: scale(1.06) rotate(10deg); } 94%, 100% { opacity: 0; transform: scale(1.2) rotate(16deg); } }
    @media (prefers-reduced-motion: reduce) {
      #moon-halo-circle, #racing-boat, .wave-1, .wave-2, .fw-1, .fw-2, .fw-3, .fw-4 { animation: none; }
    }`,
      body: `
  <!-- Full moon (ព្រះខែពេញបូណ៌មី) rising in the V valley -->
  <g id="full-moon">
    <circle id="moon-halo-circle" cx="${MX}" cy="${MY}" r="100" fill="url(#moon-halo)" />
    <circle cx="${MX}" cy="${MY}" r="44" fill="url(#moon-disc)" stroke="${pick(t, 'none', '#facc15')}" />
    <circle cx="${MX - 14}" cy="${MY - 12}" r="10" fill="#eab308" opacity="0.14" />
    <circle cx="${MX + 16}" cy="${MY + 6}" r="13" fill="#eab308" opacity="0.12" />
    <circle cx="${MX + 8}" cy="${MY - 20}" r="6" fill="#eab308" opacity="0.12" />
  </g>

  <g id="fireworks" fill="none" stroke-linecap="round">
    ${firework({ cls: 'fw-1', cx: 90, cy: 62, r: 44, glow: 'fw-blue-glow', s: 1, outer: pick(t, '#38bdf8', '#0284c7'), inner: pick(t, '#bae6fd', '#38bdf8'), spark: pick(t, '#e0f2fe', '#0ea5e9'), w: 2.1 })}
    ${firework({ cls: 'fw-2', cx: 176, cy: 46, r: 34, glow: 'fw-pink-glow', s: 0.78, outer: pick(t, '#f472b6', '#db2777'), inner: pick(t, '#fbcfe8', '#f472b6'), spark: pick(t, '#fce7f3', '#ec4899'), w: 2.3 })}
    ${firework({ cls: 'fw-3', cx: 420, cy: 62, r: 48, glow: 'fw-gold-glow', s: 1.06, outer: pick(t, '#fde047', '#d97706'), inner: '#fb923c', spark: pick(t, '#fef9c3', '#f59e0b'), w: 2.2 })}
    ${firework({ cls: 'fw-4', cx: 474, cy: 166, r: 28, glow: 'fw-pink-glow', s: 0.55, outer: pick(t, '#c084fc', '#9333ea'), inner: pick(t, '#f5d0fe', '#c084fc'), spark: pick(t, '#f5d0fe', '#a855f7'), w: 2.8 })}
  </g>

  ${glyph(t, 14)}

  <!-- Tonle Sap river ripples -->
  <g id="river-ripples" transform="translate(0, -22)" stroke-linecap="round">
    <path class="wave-1" fill="none" stroke="url(#water-wave)" stroke-width="4" d="M24 464 Q164 456 252 468 T384 466" />
    <path class="wave-2" fill="none" stroke="url(#water-wave)" stroke-width="3" d="M36 480 Q150 472 248 482 T348 480" />
  </g>

  <!-- Khmer racing boat (ទូកង) -->
  <g id="racing-boat" filter="url(#elem-shadow)">
    <g transform="translate(512, -22) scale(-1, 1)">
    <path fill="url(#boat-wood)" stroke="#240c02" stroke-width="1.5" stroke-linejoin="round" d="M156 354 C190 392 272 416 488 408 L488 462 C332 468 204 448 136 372 Z" />
    <path fill="url(#prow-gold)" stroke="#6e3f04" stroke-width="1.4" stroke-linejoin="round" d="M78 260 C102 270 122 284 134 300 C142 320 150 340 162 360 L138 374 C116 344 96 306 78 260 Z" />
    <path fill="#ffffff" opacity="0.52" d="M84 266 C102 274 118 286 128 298 L120 308 C108 294 96 280 84 266 Z" />
    <path fill="#fff7cc" stroke="#7c4c05" stroke-width="1" d="M126 350 L152 340 L157 350 L132 360 Z" />
    <path fill="none" stroke="url(#hull-gold)" stroke-width="4.2" stroke-linecap="round" d="M158 358 C196 394 282 416 486 410" />
    <path fill="none" stroke="url(#hull-gold)" stroke-width="2" d="M274 418 C342 428 414 429 486 426" />
    <path fill="none" stroke="url(#hull-gold)" stroke-width="1.5" opacity="0.88" d="M274 432 C342 441 414 442 486 439" />
    <path fill="url(#hull-gold)" stroke="#6e3f04" stroke-width="1" d="M256 404 L274 408 L268 446 L250 442 Z" />
    <path fill="none" stroke="#6e3f04" stroke-width="0.9" opacity="0.7" d="M265 408 L270 417 L263 425 L268 434 L260 442 M265 408 L258 416 L263 425 L256 433 L260 442" />
    <g fill="url(#hull-gold)" stroke="#5c3304" stroke-width="0.65" opacity="0.96">
      <path d="M214 400 C222 394 233 398 238 408 C242 415 248 418 252 414 C247 426 232 427 224 416 C219 410 214 408 214 400 Z" />
      ${[[284, 446], [314, 449], [344, 451], [374, 452], [404, 452], [434, 451], [462, 450]].map(([x, y]) => `<path transform="translate(${x - 284} ${y - 446})" d="M284 446 C286 437 294 433 300 436 C303 438 302 443 298 443 C300 440 298 437 294 439 C292 441 293 446 299 448 C303 449 306 446 307 441 C308 449 301 454 292 453 C286 452 283 449 284 446 Z" />`).join('\n      ')}
    </g>
    <g fill="#fffbe6">
      ${[[294, 426], [318, 428], [342, 430], [366, 431], [390, 432], [414, 432], [438, 432], [462, 431]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" />`).join('')}
    </g>
    <g transform="translate(184, 386) rotate(28)">
      <path fill="#ef4444" stroke="#fde047" stroke-width="1.2" d="M-16 -2 C-6 -12 14 -10 28 2 C18 6 6 2 -4 4 Z" />
      <path fill="#ffffff" stroke="#1e293b" stroke-width="1.2" d="M-14 0 C-6 -8 6 -8 14 0 C6 8 -6 8 -14 0 Z" />
      <circle cx="0" cy="0" r="5" fill="#38bdf8" /><circle cx="0" cy="0" r="2.6" fill="#0f172a" /><circle cx="-1.5" cy="-1.5" r="1.2" fill="#ffffff" />
    </g>
    </g>
  </g>

  <!-- Ak Ambok offering (អកអំបុក: flattened rice, bananas, young coconut) -->
  <g id="ak-ambok-basket" transform="translate(116, 444)" filter="url(#elem-shadow)">
    <ellipse cx="0" cy="42" rx="76" ry="8" fill="#000000" opacity="${t.shadow}" filter="url(#soft-blur)" />
    <ellipse cx="0" cy="6" rx="82" ry="16" fill="#754714" stroke="#4a2808" stroke-width="1.3" />
    <g transform="translate(-44, -6)" fill="url(#banana-ripe)" stroke="#854d0e" stroke-width="1.1">
      <path d="M-14 14 C-26 2 -26 -14 -16 -24 C-10 -15 -8 -2 -6 14 Z" />
      <path d="M-6 15 C-14 0 -12 -18 -2 -28 C4 -18 5 -3 3 15 Z" />
      <path d="M2 16 C-2 0 4 -18 14 -26 C18 -15 16 0 11 16 Z" />
      <path d="M10 16 C12 2 20 -13 28 -18 C29 -8 24 6 18 16 Z" />
    </g>
    <g transform="translate(42, -10)">
      <ellipse cx="0" cy="8" rx="28" ry="26" fill="url(#coconut-green)" stroke="#16420e" stroke-width="1.2" />
      <path fill="url(#coconut-top)" stroke="#c7baa0" stroke-width="0.9" d="M-24 -2 C-16 -20 16 -20 24 -2 C12 4 -12 4 -24 -2 Z" />
      <path fill="none" stroke="#bef264" stroke-width="1.2" opacity="0.72" d="M-22 -1 C-10 4 10 4 22 -1" />
    </g>
    <g transform="translate(-2, 4)">
      <path fill="url(#ambok-mound)" stroke="#94a38a" stroke-width="1.1" stroke-linejoin="round" d="M-54 14 C-42 -4 -22 -24 0 -28 C22 -24 42 -4 54 14 C32 22 -32 22 -54 14 Z" />
      <g stroke="#b8c4ae" stroke-width="1" stroke-linecap="round" opacity="0.75">
        <line x1="-18" y1="-10" x2="-12" y2="-8" /><line x1="4" y1="-16" x2="10" y2="-14" /><line x1="-6" y1="-4" x2="1" y2="-2" /><line x1="16" y1="-6" x2="22" y2="-4" />
        <line x1="-28" y1="2" x2="-21" y2="3" /><line x1="-10" y1="6" x2="-3" y2="7" /><line x1="8" y1="4" x2="15" y2="6" /><line x1="26" y1="5" x2="33" y2="7" />
        <line x1="-36" y1="10" x2="-29" y2="11" /><line x1="-16" y1="12" x2="-8" y2="13" /><line x1="12" y1="12" x2="20" y2="13" />
      </g>
    </g>
    <path fill="url(#tray-body)" stroke="#4a2808" stroke-width="1.3" stroke-linejoin="round" d="M-82 8 L-62 38 C-34 46 34 46 62 38 L82 8 C52 24 -52 24 -82 8 Z" />
    <g stroke="#fae09e" stroke-width="1" opacity="0.55" stroke-linecap="round">
      <line x1="-66" y1="16" x2="-52" y2="38" /><line x1="-46" y1="20" x2="-34" y2="41" /><line x1="-24" y1="22" x2="-16" y2="43" /><line x1="0" y1="22" x2="4" y2="43" /><line x1="24" y1="22" x2="22" y2="43" /><line x1="46" y1="20" x2="40" y2="41" /><line x1="66" y1="16" x2="54" y2="38" />
    </g>
    <path fill="url(#tray-rim)" stroke="#4a2808" stroke-width="1.3" stroke-linejoin="round" d="M-84 6 C-52 22 52 22 84 6 C86 10 84 15 80 16 C48 31 -48 31 -80 16 C-84 15 -86 10 -84 6 Z" />
  </g>`,
    };
  },
};
