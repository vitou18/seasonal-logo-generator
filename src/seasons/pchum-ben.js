import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

export default {
  id: 'pchum-ben',
  name: 'Pchum Ben — បុណ្យភ្ជុំបិណ្ឌ',
  render({ t, brand }) {
    return {
      title: `${brand.name} Pchum Ben Festival Logo — បុណ្យភ្ជុំបិណ្ឌ`,
      desc: `Seasonal Pchum Ben Festival (បុណ្យភ្ជុំបិណ្ឌ) logo of ${brand.owner} (${brand.name}) featuring a Khmer pagoda roofline, incense, beeswax candles and a woven offering basket around the ${brand.letter} mark.`,
      defs: `
    <radialGradient id="dawn-aura" cx="50%" cy="62%" r="55%"><stop offset="0%" stop-color="#fde047" stop-opacity="${g(t, 0.34)}" /><stop offset="55%" stop-color="#f59e0b" stop-opacity="${g(t, 0.12)}" /><stop offset="100%" stop-color="#f59e0b" stop-opacity="0" /></radialGradient>
    <linearGradient id="pagoda-roof" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e86430" /><stop offset="55%" stop-color="#c4401a" /><stop offset="100%" stop-color="#87250e" /></linearGradient>
    <linearGradient id="pagoda-gold" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fff9cc" /><stop offset="45%" stop-color="#fbd04e" /><stop offset="100%" stop-color="#c4810e" /></linearGradient>
    <linearGradient id="silver-tiffin" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#94a3b8" /><stop offset="18%" stop-color="#e2e8f0" /><stop offset="42%" stop-color="#ffffff" /><stop offset="68%" stop-color="#cbd5e1" /><stop offset="88%" stop-color="#94a3b8" /><stop offset="100%" stop-color="#64748b" /></linearGradient>
    <linearGradient id="basket-body" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#cf8648" /><stop offset="45%" stop-color="#a65d28" /><stop offset="85%" stop-color="#733913" /><stop offset="100%" stop-color="#4d2208" /></linearGradient>
    <linearGradient id="basket-rim" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#854316" /><stop offset="28%" stop-color="#de9959" /><stop offset="55%" stop-color="#f0b475" /><stop offset="82%" stop-color="#b2652c" /><stop offset="100%" stop-color="#6b320f" /></linearGradient>
    <linearGradient id="basket-inner" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#4a2209" /><stop offset="100%" stop-color="#7c4018" /></linearGradient>
    <linearGradient id="lotus-pink" x1="25%" y1="0%" x2="75%" y2="100%"><stop offset="0%" stop-color="#fce7f3" /><stop offset="35%" stop-color="#f472b6" /><stop offset="80%" stop-color="#db2777" /><stop offset="100%" stop-color="#9d174d" /></linearGradient>
    <linearGradient id="lotus-soft" x1="25%" y1="0%" x2="75%" y2="100%"><stop offset="0%" stop-color="#fff1f2" /><stop offset="42%" stop-color="#fbcfe8" /><stop offset="100%" stop-color="#db2777" /></linearGradient>
    <linearGradient id="banana-ripe" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#d9e05a" /><stop offset="24%" stop-color="#fef9c3" /><stop offset="68%" stop-color="#fde047" /><stop offset="100%" stop-color="#d97706" /></linearGradient>
    <linearGradient id="ansom-leaf" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#629440" /><stop offset="52%" stop-color="#426e29" /><stop offset="100%" stop-color="#264516" /></linearGradient>
    <radialGradient id="ansom-slice" cx="46%" cy="46%" r="54%"><stop offset="0%" stop-color="#8c6239" /><stop offset="26%" stop-color="#f0d052" /><stop offset="52%" stop-color="#fae682" /><stop offset="56%" stop-color="#ffffff" /><stop offset="88%" stop-color="#e2e8f0" /><stop offset="92%" stop-color="#426e29" /><stop offset="100%" stop-color="#264516" /></radialGradient>
    <linearGradient id="bamboo-leaf" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#bef264" /><stop offset="55%" stop-color="#84cc16" /><stop offset="100%" stop-color="#3f6212" /></linearGradient>
    <linearGradient id="candle-wax" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#d97706" /><stop offset="38%" stop-color="#fef9c3" /><stop offset="72%" stop-color="#fbbf24" /><stop offset="100%" stop-color="#b45309" /></linearGradient>
    <linearGradient id="flame-grad" x1="50%" y1="100%" x2="50%" y2="0%"><stop offset="0%" stop-color="#ffffff" /><stop offset="35%" stop-color="#fef08a" /><stop offset="75%" stop-color="#fb923c" /><stop offset="100%" stop-color="#ef4444" /></linearGradient>
    <radialGradient id="flame-halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="${g(t, 1)}" /><stop offset="45%" stop-color="#fbbf24" stop-opacity="${g(t, 0.45)}" /><stop offset="100%" stop-color="#f59e0b" stop-opacity="0" /></radialGradient>
    <radialGradient id="ember-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fffbe6" stop-opacity="1" /><stop offset="45%" stop-color="#fb923c" stop-opacity="0.85" /><stop offset="100%" stop-color="#ef4444" stop-opacity="0" /></radialGradient>
    <radialGradient id="silver-glint" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffffff" stop-opacity="1" /><stop offset="45%" stop-color="#ffffff" stop-opacity="0.55" /><stop offset="100%" stop-color="#ffffff" stop-opacity="0" /></radialGradient>
    <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
    <filter id="elem-shadow" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#000000" flood-opacity="${t.shadow}" /></filter>`,
      style: `
    .smoke { fill: none; stroke: ${pick(t, '#cbd5e1', '#94a3b8')}; stroke-width: 2; stroke-linecap: round; }
    #lotus-group { transform-origin: 112px 132px; animation: lotus-sway 5.4s ease-in-out infinite; }
    .smoke-1 { animation: smoke-rise 4.8s ease-out infinite; }
    .smoke-2 { animation: smoke-rise 5.4s ease-out 1.6s infinite; }
    .smoke-3 { animation: smoke-rise 5.0s ease-out 3.0s infinite; }
    .ember-1 { animation: ember-pulse 2.4s ease-in-out infinite; }
    .ember-2 { animation: ember-pulse 2.8s ease-in-out 0.8s infinite; }
    .ember-3 { animation: ember-pulse 2.6s ease-in-out 1.5s infinite; }
    .flame-1 { transform-origin: 392px 89px; animation: candle-flicker 1.9s ease-in-out infinite; }
    .flame-2 { transform-origin: 436px 97px; animation: candle-flicker 2.2s ease-in-out 0.7s infinite; }
    .glint-pulse { transform-origin: 132px 46px; animation: glint-twinkle 3.4s ease-in-out infinite; }
    .leaf-1 { transform-origin: 76px 78px; animation: leaf-drift-a 6.2s ease-in-out infinite; }
    .leaf-2 { transform-origin: 468px 132px; animation: leaf-drift-b 6.8s ease-in-out 1.4s infinite; }
    .leaf-3 { transform-origin: 162px 54px; animation: leaf-drift-a 5.8s ease-in-out 2.6s infinite; }
    .leaf-4 { transform-origin: 70px 330px; animation: leaf-drift-b 6.4s ease-in-out 0.8s infinite; }
    @keyframes lotus-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-2.2deg); } }
    @keyframes smoke-rise { 0% { opacity: 0; transform: translate(0px, 4px) scaleY(0.7); } 20% { opacity: 0.65; } 70% { opacity: 0.38; } 100% { opacity: 0; transform: translate(-6px, -28px) scaleY(1.15); } }
    @keyframes ember-pulse { 0%, 100% { opacity: 0.72; } 50% { opacity: 1; } }
    @keyframes candle-flicker { 0%, 100% { transform: scale(1, 1) rotate(0deg); opacity: 0.95; } 30% { transform: scale(0.95, 1.08) rotate(-3deg); opacity: 1; } 65% { transform: scale(1.04, 0.94) rotate(2.5deg); opacity: 0.9; } }
    @keyframes glint-twinkle { 0%, 100% { opacity: 0.38; transform: scale(0.75); } 50% { opacity: 1; transform: scale(1.15); } }
    @keyframes leaf-drift-a { 0%, 100% { transform: translate(0px, 0px) rotate(0deg); } 50% { transform: translate(-6px, 9px) rotate(12deg); } }
    @keyframes leaf-drift-b { 0%, 100% { transform: translate(0px, 0px) rotate(0deg); } 50% { transform: translate(5px, 10px) rotate(-14deg); } }
    @media (prefers-reduced-motion: reduce) {
      #lotus-group, .glint-pulse, .smoke-1, .smoke-2, .smoke-3, .ember-1, .ember-2, .ember-3,
      .flame-1, .flame-2, .leaf-1, .leaf-2, .leaf-3, .leaf-4 { animation: none; }
    }`,
      body: `
  <ellipse cx="256" cy="112" rx="195" ry="92" fill="url(#dawn-aura)" />

  <!-- Floating bamboo leaves (ស្លឹកឬស្សី) -->
  <g id="bamboo-leaves">
    <path class="leaf-1" fill="url(#bamboo-leaf)" d="M62 92 C70 78 82 68 94 64 C86 78 74 88 62 92 Z" opacity="0.9" />
    <path class="leaf-2" fill="url(#bamboo-leaf)" d="M454 136 C464 128 476 125 486 126 C476 134 464 137 454 136 Z" opacity="0.86" />
    <path class="leaf-3" fill="url(#bamboo-leaf)" d="M150 58 C158 51 168 48 176 49 C168 56 158 59 150 58 Z" opacity="0.82" />
    <path class="leaf-4" fill="url(#bamboo-leaf)" d="M56 336 C64 326 76 320 88 320 C80 330 68 336 56 336 Z" opacity="0.82" />
  </g>

  <!-- Cambodian pagoda roof (ដំបូលព្រះវិហារ) spanning the V -->
  <g id="pagoda-roof" filter="url(#elem-shadow)">
    <path fill="url(#pagoda-roof)" stroke="#6e1d08" stroke-width="1.4" stroke-linejoin="round" d="M116 140 L256 44 L396 140 L384 150 L256 66 L128 150 Z" />
    <path fill="url(#pagoda-gold)" stroke="#7a4805" stroke-width="1.2" stroke-linejoin="round" d="M256 14 C258 26 261 36 264 44 L248 44 C251 36 254 26 256 14 Z" />
    <path fill="url(#pagoda-gold)" stroke="#7a4805" stroke-width="1.1" stroke-linejoin="round" d="M106 128 C112 133 117 136 124 136 L118 144 C110 141 106 136 106 128 Z" />
    <path fill="url(#pagoda-gold)" stroke="#7a4805" stroke-width="1.1" stroke-linejoin="round" d="M406 128 C400 133 395 136 388 136 L394 144 C402 141 406 136 406 128 Z" />
    <polygon fill="url(#pagoda-gold)" stroke="#7a4805" stroke-width="1.4" stroke-linejoin="round" points="256,48 326,112 186,112" />
    <polygon fill="#c42b1a" stroke="#7a4805" stroke-width="1" stroke-linejoin="round" points="256,61 307,107 205,107" />
    <path fill="url(#pagoda-gold)" d="M256 72 C261 82 265 92 262 101 L250 101 C247 92 251 82 256 72 Z" />
    <rect x="178" y="112" width="156" height="7" rx="2" fill="url(#pagoda-gold)" stroke="#7a4805" stroke-width="1" />
  </g>

  ${glyph(t, 34)}

  <!-- Incense (ធូប) and beeswax candles (ទៀន) on the right arm -->
  <g id="incense-and-candles">
    <path class="smoke smoke-1" d="M402 54 C398 42 408 34 403 22 C400 14 406 8 402 2" />
    <path class="smoke smoke-2" d="M414 48 C418 36 409 28 415 16 C418 8 412 2 416 -2" />
    <path class="smoke smoke-3" d="M426 56 C422 44 431 36 427 24 C424 16 429 10 426 4" />
    <line x1="409" y1="148" x2="402" y2="60" stroke="#e5a823" stroke-width="2.5" stroke-linecap="round" />
    <line x1="414" y1="148" x2="414" y2="54" stroke="#f5c542" stroke-width="2.5" stroke-linecap="round" />
    <line x1="419" y1="148" x2="426" y2="62" stroke="#e5a823" stroke-width="2.5" stroke-linecap="round" />
    <line x1="409" y1="148" x2="407.5" y2="130" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
    <line x1="414" y1="148" x2="414" y2="130" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
    <line x1="419" y1="148" x2="420.5" y2="130" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
    <circle class="ember-1" cx="402" cy="59" r="8.5" fill="url(#ember-glow)" /><circle cx="402" cy="59" r="2.1" fill="#ffffff" />
    <circle class="ember-2" cx="414" cy="53" r="9" fill="url(#ember-glow)" /><circle cx="414" cy="53" r="2.2" fill="#ffffff" />
    <circle class="ember-3" cx="426" cy="61" r="8.5" fill="url(#ember-glow)" /><circle cx="426" cy="61" r="2.1" fill="#ffffff" />
    <g filter="url(#elem-shadow)">
      <rect x="387.5" y="96" width="9" height="52" rx="2.5" fill="url(#candle-wax)" stroke="#92400e" stroke-width="1" />
      <path fill="#fef9c3" d="M388.5 97 C390 101 391 103 390.5 106 C392 103 393 100 395.5 97 Z" opacity="0.88" />
      <line x1="392" y1="96" x2="392" y2="91" stroke="#451a03" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <g class="flame-1">
      <circle cx="392" cy="84" r="16" fill="url(#flame-halo)" />
      <path fill="url(#flame-grad)" d="M392 72 C396 78 397 85 395 89 C394 91 390 91 389 89 C387 85 388 78 392 72 Z" />
    </g>
    <g filter="url(#elem-shadow)">
      <rect x="431.5" y="104" width="9" height="44" rx="2.5" fill="url(#candle-wax)" stroke="#92400e" stroke-width="1" />
      <path fill="#fef9c3" d="M432.5 105 C434 109 435 111 434.5 113 C436 111 437 108 439.5 105 Z" opacity="0.88" />
      <line x1="436" y1="104" x2="436" y2="99" stroke="#451a03" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <g class="flame-2">
      <circle cx="436" cy="92" r="15" fill="url(#flame-halo)" />
      <path fill="url(#flame-grad)" d="M436 81 C439.8 86.5 440.5 93 438.8 97 C437.8 98.8 434.2 98.8 433.2 97 C431.5 93 432.2 86.5 436 81 Z" />
    </g>
  </g>

  <!-- Woven offering basket (tiffin carrier, lotus, num ansom, bananas) in the bottom-right corner -->
  <g id="bottom-offering" transform="translate(388, 470) scale(1.32) translate(-152, -184)">
    <ellipse cx="152" cy="186" rx="74" ry="8" fill="#000000" opacity="${t.shadow}" filter="url(#soft-blur)" />
    <ellipse cx="152" cy="144" rx="84" ry="15" fill="url(#basket-inner)" stroke="#5c2a0c" stroke-width="1.5" />
    <g id="lotus-group" filter="url(#elem-shadow)">
      <path fill="none" stroke="#5bb31c" stroke-width="2.4" stroke-linecap="round" d="M114 142 C108 128 102 116 96 106" />
      <path fill="none" stroke="#5bb31c" stroke-width="2.2" stroke-linecap="round" d="M118 142 C112 126 110 112 110 100" />
      <g transform="translate(94, 102) rotate(-26)">
        <path fill="url(#lotus-soft)" stroke="#9d174d" stroke-width="0.9" d="M0,-16 C9,-9 11,4 6,13 C2,16 -2,16 -6,13 C-11,4 -9,-9 0,-16 Z" />
        <path fill="none" stroke="#be185d" stroke-width="0.7" opacity="0.55" d="M0,-14 C3,-4 3,4 1.5,12 M0,-14 C-3,-4 -3,4 -1.5,12" />
      </g>
      <g transform="translate(111, 98) rotate(-6)">
        <path fill="url(#lotus-pink)" stroke="#9d174d" stroke-width="0.95" d="M0,-17 C10,-9 12,4 7,14 C2,17 -2,17 -7,14 C-12,4 -10,-9 0,-17 Z" />
        <path fill="none" stroke="#9d174d" stroke-width="0.75" opacity="0.55" d="M0,-15 C3,-4 3,5 1.5,13 M0,-15 C-3,-4 -3,5 -1.5,13" />
      </g>
      <g transform="translate(98, 122) rotate(-42)">
        <path fill="url(#lotus-pink)" stroke="#9d174d" stroke-width="0.9" d="M0,-14 C8,-8 10,3 6,11 C2,13 -2,13 -6,11 C-10,3 -8,-8 0,-14 Z" />
      </g>
    </g>
    <g id="tiffin-carrier" filter="url(#elem-shadow)">
      <path fill="none" stroke="#64748b" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M132 64 L132 45 C132 41 135 39 140 39 L164 39 C169 39 172 41 172 45 L172 64" />
      <path fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" d="M132 63 L132 45 C132 41 135 39 140 39 L164 39 C169 39 172 41 172 45 L172 63" />
      <rect x="120" y="114" width="64" height="28" rx="4" fill="url(#silver-tiffin)" stroke="#64748b" stroke-width="1.2" />
      <rect x="120" y="88" width="64" height="27" rx="4" fill="url(#silver-tiffin)" stroke="#64748b" stroke-width="1.2" />
      <rect x="120" y="62" width="64" height="27" rx="4" fill="url(#silver-tiffin)" stroke="#64748b" stroke-width="1.2" />
      <path fill="url(#silver-tiffin)" stroke="#64748b" stroke-width="1.2" d="M122 62 C126 55 138 53 152 53 C166 53 178 55 182 62 Z" />
      <g fill="none" stroke="#94a3b8" stroke-width="0.9" opacity="0.88">
        <polyline points="124,72 130,66 136,72 142,66 148,72 154,66 160,72 166,66 172,72 178,66" />
        <polyline points="124,98 130,92 136,98 142,92 148,98 154,92 160,98 166,92 172,98 178,92" />
        <polyline points="124,124 130,118 136,124 142,118 148,124 154,118 160,124 166,118 172,124 178,118" />
        <line x1="121" y1="74" x2="183" y2="74" /><line x1="121" y1="100" x2="183" y2="100" /><line x1="121" y1="126" x2="183" y2="126" />
      </g>
      <line x1="119" y1="58" x2="119" y2="142" stroke="#64748b" stroke-width="2.6" stroke-linecap="round" />
      <line x1="185" y1="58" x2="185" y2="142" stroke="#64748b" stroke-width="2.6" stroke-linecap="round" />
      <line x1="119" y1="58" x2="119" y2="140" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round" />
      <line x1="185" y1="58" x2="185" y2="140" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round" />
      <g class="glint-pulse">
        <circle cx="132" cy="46" r="11" fill="url(#silver-glint)" />
        <path fill="#ffffff" d="M132 37 L133.5 44.5 L141 46 L133.5 47.5 L132 55 L130.5 47.5 L123 46 L130.5 44.5 Z" />
      </g>
    </g>
    <g id="num-ansom" filter="url(#elem-shadow)">
      <g transform="translate(198, 140) rotate(-14)">
        <rect x="-24" y="-11" width="48" height="22" rx="7" fill="url(#ansom-leaf)" stroke="#1b330e" stroke-width="1.1" />
        <g stroke="#f0eed4" stroke-width="1.5" stroke-linecap="round">
          <line x1="-13" y1="-10.5" x2="-13" y2="10.5" /><line x1="-3" y1="-11" x2="-3" y2="11" /><line x1="7" y1="-11" x2="7" y2="11" /><line x1="16" y1="-10.5" x2="16" y2="10.5" />
        </g>
      </g>
      <g transform="translate(184, 114) rotate(8)"><ellipse cx="3" cy="2" rx="13" ry="11.5" fill="#32591e" stroke="#1a330d" stroke-width="1" /><ellipse cx="0" cy="0" rx="12.5" ry="11" fill="url(#ansom-slice)" stroke="#223d13" stroke-width="1.2" /></g>
      <g transform="translate(197, 130) rotate(-6)"><ellipse cx="3" cy="2" rx="13.5" ry="12" fill="#32591e" stroke="#1a330d" stroke-width="1" /><ellipse cx="0" cy="0" rx="13" ry="11.5" fill="url(#ansom-slice)" stroke="#223d13" stroke-width="1.2" /></g>
    </g>
    <g id="ripe-bananas" transform="translate(122, 134)" filter="url(#elem-shadow)">
      <g fill="url(#banana-ripe)" stroke="#854d0e" stroke-width="1.05" stroke-linejoin="round">
        <path d="M-6 -4 C-24 -10 -40 -7 -49 3 C-39 10 -22 10 -5 3 Z" />
        <path d="M12 -4 C30 -11 45 -8 54 3 C45 10 28 10 11 3 Z" />
        <path d="M-10 -1 C-27 1 -40 10 -44 21 C-32 23 -16 17 -3 6 Z" />
        <path d="M-6 1 C-19 7 -28 16 -29 27 C-17 28 -5 19 2 6 Z" />
        <path d="M-2 2 C-11 11 -14 21 -12 29 C-1 30 7 20 7 6 Z" />
        <path d="M2 2 C2 13 4 23 11 29 C20 28 20 16 12 4 Z" />
        <path d="M7 1 C15 11 22 20 31 26 C37 22 30 9 16 2 Z" />
        <path d="M12 -1 C27 4 39 12 47 21 C49 14 38 3 19 -2 Z" />
      </g>
      <g fill="#5c2d0c"><circle cx="-49" cy="3" r="1.2" /><circle cx="-44" cy="21" r="1.2" /><circle cx="47" cy="21" r="1.2" /><circle cx="54" cy="3" r="1.2" /></g>
      <path fill="#90b832" stroke="#3f6212" stroke-width="1" stroke-linejoin="round" d="M-10 -3 C-4 -8 10 -8 16 -3 C15 2 9 4 3 4 C-3 4 -9 2 -10 -3 Z" />
      <ellipse cx="3" cy="-5" rx="6" ry="2.2" fill="#b4db52" stroke="#4d7c0f" stroke-width="0.7" />
    </g>
    <g id="woven-basket" filter="url(#elem-shadow)">
      <path fill="url(#basket-body)" stroke="#4a2108" stroke-width="1.3" stroke-linejoin="round" d="M70 146 L98 182 C116 186 188 186 206 182 L234 146 C206 158 98 158 70 146 Z" />
      <g stroke="#e09a5b" stroke-width="1.1" opacity="0.55" stroke-linecap="round">
        <line x1="84" y1="152" x2="108" y2="181" /><line x1="102" y1="155" x2="124" y2="183" /><line x1="122" y1="156" x2="142" y2="184" /><line x1="142" y1="157" x2="160" y2="184" /><line x1="162" y1="157" x2="178" y2="184" /><line x1="182" y1="156" x2="196" y2="182" /><line x1="202" y1="154" x2="212" y2="175" />
        <line x1="220" y1="152" x2="196" y2="181" /><line x1="202" y1="155" x2="180" y2="183" /><line x1="182" y1="156" x2="162" y2="184" /><line x1="162" y1="157" x2="144" y2="184" /><line x1="142" y1="157" x2="126" y2="184" /><line x1="122" y1="156" x2="108" y2="182" /><line x1="102" y1="154" x2="92" y2="175" />
      </g>
      <path fill="url(#basket-rim)" stroke="#4a2108" stroke-width="1.3" stroke-linejoin="round" d="M66 144 C96 156 208 156 238 144 C240 148 238 153 234 154 C206 165 98 165 70 154 C66 153 64 148 66 144 Z" />
      <g stroke="#5c2a0c" stroke-width="1" opacity="0.6" stroke-linecap="round">
        <line x1="82" y1="150" x2="86" y2="157" /><line x1="98" y1="153" x2="102" y2="160" /><line x1="115" y1="155" x2="118" y2="162" /><line x1="132" y1="156" x2="135" y2="163" /><line x1="150" y1="156" x2="152" y2="163" /><line x1="168" y1="156" x2="166" y2="163" /><line x1="186" y1="155" x2="183" y2="162" /><line x1="204" y1="153" x2="200" y2="160" /><line x1="220" y1="150" x2="216" y2="157" />
      </g>
    </g>
  </g>`,
    };
  },
};
