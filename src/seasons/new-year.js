import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

// A five-point star centred on (cx, cy), outer radius r.
const star = (cx, cy, r) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
};

export default {
  id: 'new-year',
  name: 'Happy New Year',
  render({ t, brand }) {
    const CX = 266; // clock centre (in the V valley)
    const CY = 102;
    const fw = pick(t, ['#f472b6', '#fde047', '#38bdf8'], ['#db2777', '#d97706', '#0284c7']);
    return {
      title: `${brand.name} Happy New Year Logo`,
      desc: `Seasonal New Year logo of ${brand.owner} (${brand.name}) — the ${brand.letter} mark with a midnight clock, party hat, fireworks and a starry ribbon.`,
      defs: `
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbc02d"/><stop offset="1" stop-color="#a8660a"/></linearGradient>
    <linearGradient id="hat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a78bfa"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f43f5e"/><stop offset="1" stop-color="#be123c"/></linearGradient>
    <radialGradient id="face" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#fdeec2"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#fbbf24" stop-opacity="${g(t, 0.75)}"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>
    <clipPath id="cone"><path d="M0 -104 L42 0 Q0 16 -42 0 Z"/></clipPath>
    <filter id="sh" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="${t.shadow}"/></filter>
    <g id="burst" stroke-linecap="round" stroke-width="2.6">
      <g id="q"><path d="M0 -8V-27M5.7 -5.7L19 -19"/><circle cy="-34" r="1.4"/><circle cx="24" cy="-24" r="1.4"/><path d="M4 -9L8 -19M9 -4L19 -8" stroke-width="1.5"/></g>
      <use href="#q" transform="rotate(90)"/><use href="#q" transform="rotate(180)"/><use href="#q" transform="rotate(270)"/>
    </g>`,
      style: `
    .halo{transform-origin:${CX}px ${CY}px;animation:breathe 4s ease-in-out infinite}
    .hand{transform-origin:${CX}px ${CY}px;animation:tick 4s ease-in-out infinite}
    .hat{transform-origin:118px 148px;animation:bob 3.8s ease-in-out infinite}
    .rib{transform-origin:256px 452px;animation:float 4.6s ease-in-out infinite}
    .f{transform-box:fill-box;transform-origin:center;animation:pop 3.6s cubic-bezier(.16,1,.3,1) infinite}
    .f2{animation-delay:1.2s}.f3{animation-delay:2.3s}
    .c{animation:tw 3s ease-in-out infinite}.c2{animation-delay:1s}.c3{animation-delay:1.9s}
    @keyframes breathe{0%,100%{opacity:.7;transform:scale(.94)}50%{opacity:1;transform:scale(1.06)}}
    @keyframes tick{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(0deg)}}
    @keyframes bob{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-2.4deg)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    @keyframes pop{0%{opacity:0;transform:scale(.15)}14%{opacity:1}65%{opacity:1;transform:scale(1.04) rotate(10deg)}92%,100%{opacity:0;transform:scale(1.18) rotate(16deg)}}
    @keyframes tw{0%,100%{opacity:.4}50%{opacity:1}}
    @media (prefers-reduced-motion:reduce){.halo,.hand,.hat,.rib,.f,.c{animation:none}}`,
      body: `
  <circle class="halo" cx="${CX}" cy="${CY}" r="84" fill="url(#halo)"/>
  <g transform="translate(184 50)"><g class="f" stroke="${fw[0]}" fill="none"><use href="#burst"/></g></g>
  <g transform="translate(414 72) scale(1.3)"><g class="f f2" stroke="${fw[1]}" fill="none"><use href="#burst"/></g></g>
  <g transform="translate(468 196) scale(.7)"><g class="f f3" stroke="${fw[2]}" fill="none"><use href="#burst"/></g></g>
  ${glyph(t, 26)}
  <g filter="url(#sh)">
    <circle cx="${CX}" cy="${CY}" r="42" fill="url(#gold)" stroke="#7a4805" stroke-width="1.4"/>
    <circle cx="${CX}" cy="${CY}" r="34" fill="url(#face)" stroke="#a8660a"/>
    <path d="M${CX} ${CY - 30}v7M${CX} ${CY + 23}v7M${CX - 30} ${CY}h7M${CX + 23} ${CY}h7" stroke="#7a4805" stroke-width="3" stroke-linecap="round"/>
    <path d="M${CX} ${CY}V${CY - 17}" stroke="#1e1b4b" stroke-width="5" stroke-linecap="round"/>
    <path class="hand" d="M${CX} ${CY}V${CY - 26}" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${CX}" cy="${CY}" r="4" fill="#1e1b4b"/>
  </g>
  <g class="hat"><g transform="translate(118 148) rotate(-18)" filter="url(#sh)">
    <path d="M0 -104 L42 0 Q0 16 -42 0 Z" fill="url(#hat)" stroke="#3b0f7a" stroke-width="1.3"/>
    <g clip-path="url(#cone)" stroke="url(#gold)" stroke-width="8" fill="none"><path d="M-50 -22L50 -46M-50 -56L50 -80M-50 12L50 -12"/></g>
    <path d="M-44 0Q0 18 44 0" fill="none" stroke="#a8660a" stroke-width="13" stroke-linecap="round"/>
    <path d="M-44 0Q0 18 44 0" fill="none" stroke="#fbc02d" stroke-width="10" stroke-linecap="round"/>
    <circle cy="-106" r="13" fill="#f43f5e"/><circle cx="-4" cy="-110" r="5" fill="#fda4af"/>
  </g></g>
  <g class="rib"><g filter="url(#sh)">
    <path d="M150 440L98 444L114 466L98 490L160 486Z M362 440L414 444L398 466L414 490L352 486Z" fill="#881337"/>
    <path d="M136 424Q256 440 376 424V476Q256 492 136 476Z" fill="url(#ribbon)" stroke="#881337" stroke-width="1.3"/>
    <path d="M142 431Q256 447 370 431M142 470Q256 486 370 470" fill="none" stroke="#fbc02d" stroke-width="1.8"/>
    <!-- Stars instead of a year, so the same logo works every New Year. -->
    <g fill="url(#gold)" stroke="#7a4805" stroke-width="1" stroke-linejoin="round">
      <path d="${star(196, 457, 11)}"/><path d="${star(256, 459, 15)}"/><path d="${star(316, 457, 11)}"/>
    </g>
  </g></g>
  <circle class="c" cx="36" cy="120" r="4" fill="#fb923c"/><circle class="c c2" cx="44" cy="196" r="3.5" fill="#22c55e"/>
  <circle class="c c3" cx="130" cy="30" r="3.5" fill="#38bdf8"/><circle class="c" cx="262" cy="34" r="3.5" fill="#a855f7"/>
  <circle class="c c2" cx="344" cy="40" r="3.5" fill="#f43f5e"/><circle class="c c3" cx="474" cy="140" r="3.5" fill="#22c55e"/>
  <circle class="c c2" cx="60" cy="300" r="3" fill="#fbbf24"/><circle class="c" cx="456" cy="300" r="3" fill="#38bdf8"/>`,
    };
  },
};
