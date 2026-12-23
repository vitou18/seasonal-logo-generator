import { glyph } from '../glyph.js';
import { pick, g } from '../themes.js';

const ZODIAC = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
export const zodiacOf = (year) => ZODIAC[(((year - 4) % 12) + 12) % 12];

// Red palace lantern. Local origin = top of string; body ≈ y 44–150, tassel to y 196.
function lantern(cls, cx, s, ropeY) {
  return `
  <g class="${cls}">
    <g transform="translate(${cx} 0) scale(${s})" filter="url(#sh)">
      <circle cx="0" cy="96" r="78" fill="url(#lantern-glow)" class="pulse"/>
      <line x1="0" y1="${(ropeY / s).toFixed(1)}" x2="0" y2="42" stroke="#a16207" stroke-width="${(2 / s).toFixed(1)}"/>
      <rect x="-20" y="38" width="40" height="12" rx="3" fill="url(#cny-gold)" stroke="#854d0e" stroke-width="1"/>
      <ellipse cx="0" cy="96" rx="52" ry="48" fill="url(#lantern-red)" stroke="#7f1d1d" stroke-width="1.4"/>
      <g fill="none" stroke="#9f1239" stroke-width="1.6" opacity=".75">
        <ellipse cx="0" cy="96" rx="32" ry="48"/><ellipse cx="0" cy="96" rx="12" ry="48"/>
      </g>
      <ellipse cx="-22" cy="76" rx="10" ry="18" fill="#ffffff" opacity=".18" transform="rotate(20 -22 76)"/>
      <g transform="translate(0 96) rotate(45)">
        <rect x="-17" y="-17" width="34" height="34" rx="3" fill="url(#cny-gold)" stroke="#854d0e" stroke-width="1"/>
        <rect x="-12" y="-12" width="24" height="24" rx="2" fill="#dc2626"/>
      </g>
      <circle cx="0" cy="96" r="7" fill="url(#cny-gold)"/><rect x="-2.6" y="93.4" width="5.2" height="5.2" fill="#b91c1c"/>
      <rect x="-20" y="142" width="40" height="12" rx="3" fill="url(#cny-gold)" stroke="#854d0e" stroke-width="1"/>
      <circle cx="0" cy="160" r="4.5" fill="url(#cny-gold)"/>
      <path d="M-7 164 L-10 198 L10 198 L7 164 Z" fill="url(#tassel)"/>
      <rect x="-8" y="166" width="16" height="4" rx="1" fill="url(#cny-gold)"/>
    </g>
  </g>`;
}

// Five-petal plum blossom.
function blossom(x, y, s = 1) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return `<circle cx="${(Math.cos(a) * 6).toFixed(1)}" cy="${(Math.sin(a) * 6).toFixed(1)}" r="5.6"/>`;
  }).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="url(#plum)" stroke="#be185d" stroke-width=".6">${petals}</g><circle r="3" fill="#fde047"/><g fill="#b45309"><circle cx="-2.5" cy="-2.5" r=".9"/><circle cx="2.6" cy="-2" r=".9"/><circle cx="0" cy="3" r=".9"/></g></g>`;
}

// A hanging string of firecrackers.
function firecrackers(cls, x, top, n) {
  let out = `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + n * 21 + 6}" stroke="#a16207" stroke-width="1.6"/>`;
  for (let i = 0; i < n; i++) {
    const y = top + 12 + i * 21;
    const r = i % 2 ? 24 : -24;
    out += `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-5" y="-11" width="10" height="22" rx="2.5" fill="url(#lantern-red)" stroke="#7f1d1d" stroke-width=".8"/><rect x="-5" y="-11" width="10" height="3.5" fill="url(#cny-gold)"/><rect x="-5" y="7.5" width="10" height="3.5" fill="url(#cny-gold)"/></g>`;
  }
  return `<g class="${cls}" filter="url(#sh)">${out}</g>`;
}

const SPARK = 'M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z';

export default {
  id: 'chinese-new-year',
  name: 'Chinese New Year',
  usesYear: true,
  render({ t, year, brand }) {
    const animal = zodiacOf(year);
    return {
      title: `${brand.name} Chinese New Year ${year} Logo — Year of the ${animal}`,
      desc: `Seasonal Lunar New Year ${year} (Year of the ${animal}) logo of ${brand.owner} (${brand.name}) featuring red palace lanterns, firecrackers, plum blossoms and gold ingots around the ${brand.letter} mark.`,
      defs: `
    <radialGradient id="lantern-red" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f87171"/><stop offset=".5" stop-color="#dc2626"/><stop offset="1" stop-color="#7f1d1d"/></radialGradient>
    <linearGradient id="cny-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbc02d"/><stop offset="1" stop-color="#a8660a"/></linearGradient>
    <linearGradient id="tassel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dc2626"/><stop offset="1" stop-color="#7f1d1d"/></linearGradient>
    <radialGradient id="plum" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff1f2"/><stop offset=".55" stop-color="#f9a8d4"/><stop offset="1" stop-color="#ec4899"/></radialGradient>
    <radialGradient id="lantern-glow"><stop offset="0" stop-color="#fb923c" stop-opacity="${g(t, 0.55)}"/><stop offset=".55" stop-color="#ef4444" stop-opacity="${g(t, 0.18)}"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></radialGradient>
    <radialGradient id="aura"><stop offset="0" stop-color="#fbbf24" stop-opacity="${g(t, 0.32)}"/><stop offset="1" stop-color="#dc2626" stop-opacity="0"/></radialGradient>
    <linearGradient id="ingot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#facc15"/><stop offset="1" stop-color="#a16207"/></linearGradient>
    <filter id="sh" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity="${t.shadow}"/></filter>`,
      style: `
    .ln-1{transform-origin:266px 20px;animation:sway 4.4s ease-in-out infinite}
    .ln-2{transform-origin:136px 17px;animation:sway 4s ease-in-out .8s infinite}
    .ln-3{transform-origin:396px 16px;animation:sway 4.8s ease-in-out 1.5s infinite}
    .fc-1{transform-origin:28px 8px;animation:sway 3.6s ease-in-out .3s infinite}
    .fc-2{transform-origin:484px 8px;animation:sway 3.9s ease-in-out 1.1s infinite}
    .pulse{animation:pulse 3s ease-in-out infinite}
    .petal{animation:fall 6s linear infinite}.p2{animation-delay:2s}.p3{animation-delay:4s}
    .spark{transform-box:fill-box;transform-origin:center;animation:twinkle 2.8s ease-in-out infinite}.s2{animation-delay:.9s}.s3{animation-delay:1.8s}
    .shine{animation:shine 3.2s ease-in-out infinite}
    @keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
    @keyframes pulse{0%,100%{opacity:.7}50%{opacity:1}}
    @keyframes fall{0%{opacity:0;transform:translate(0,-10px) rotate(0)}15%{opacity:1}85%{opacity:.8}100%{opacity:0;transform:translate(-26px,60px) rotate(140deg)}}
    @keyframes twinkle{0%,100%{opacity:.3;transform:scale(.6)}50%{opacity:1;transform:scale(1.1)}}
    @keyframes shine{0%,100%{opacity:.25}50%{opacity:.85}}
    @media (prefers-reduced-motion:reduce){.ln-1,.ln-2,.ln-3,.fc-1,.fc-2,.pulse,.petal,.spark,.shine{animation:none}}`,
      body: `
  <circle cx="266" cy="110" r="130" fill="url(#aura)"/>
  ${glyph(t, 40)}

  <!-- Rope with three palace lanterns -->
  <path d="M0 6 Q256 34 512 6" fill="none" stroke="#b91c1c" stroke-width="3" stroke-linecap="round"/>
  <path d="M0 6 Q256 34 512 6" fill="none" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3 6" stroke-linecap="round"/>
  ${lantern('ln-2', 136, 0.55, 17)}
  ${lantern('ln-3', 396, 0.5, 16)}
  ${lantern('ln-1', 266, 1, 20)}

  ${firecrackers('fc-1', 28, 8, 7)}
  ${firecrackers('fc-2', 484, 8, 7)}

  <!-- Plum blossom branch climbing the bottom-right corner -->
  <g filter="url(#sh)">
    <path d="M512 500 C486 470 462 446 446 410 C436 388 432 366 438 340 M462 446 C440 440 418 428 400 412 M446 410 C462 396 478 378 486 356 M438 372 C426 364 414 352 408 338" fill="none" stroke="${pick(t, '#7c4a2d', '#5b3a29')}" stroke-width="5" stroke-linecap="round"/>
    ${blossom(438, 338, 1.1)}${blossom(400, 410, 1)}${blossom(486, 354, 0.95)}${blossom(408, 336, 0.8)}${blossom(462, 444, 0.9)}${blossom(446, 392, 0.75)}
    <g fill="#f472b6"><circle cx="424" cy="424" r="3.2"/><circle cx="470" cy="378" r="3"/><circle cx="430" cy="356" r="2.6"/></g>
  </g>
  <g fill="#f9a8d4">
    <ellipse class="petal" cx="380" cy="300" rx="4" ry="2.6"/>
    <ellipse class="petal p2" cx="470" cy="290" rx="3.6" ry="2.4"/>
    <ellipse class="petal p3" cx="420" cy="260" rx="3.4" ry="2.2"/>
  </g>

  <!-- Gold ingot and coins in the bottom-left corner -->
  <g filter="url(#sh)">
    <g transform="translate(52 474)"><circle r="17" fill="url(#cny-gold)" stroke="#854d0e" stroke-width="1.2"/><circle r="12" fill="none" stroke="#a16207" stroke-width="1.2"/><rect x="-4.5" y="-4.5" width="9" height="9" fill="#7f1d1d"/></g>
    <g transform="translate(170 478)"><circle r="14" fill="url(#cny-gold)" stroke="#854d0e" stroke-width="1.2"/><circle r="10" fill="none" stroke="#a16207" stroke-width="1.1"/><rect x="-4" y="-4" width="8" height="8" fill="#7f1d1d"/></g>
    <g transform="translate(110 452) scale(1.15)">
      <ellipse cx="0" cy="-12" rx="22" ry="16" fill="url(#ingot)" stroke="#854d0e" stroke-width="1.2"/>
      <path d="M-46 -10 C-50 -26 -34 -28 -24 -16 C-12 -6 12 -6 24 -16 C34 -28 50 -26 46 -10 C40 12 20 18 0 18 C-20 18 -40 12 -46 -10 Z" fill="url(#ingot)" stroke="#854d0e" stroke-width="1.3"/>
      <path class="shine" d="M-36 -12 C-30 0 -18 6 -4 7" fill="none" stroke="#fffbe6" stroke-width="3" stroke-linecap="round"/>
      <ellipse class="shine" cx="-7" cy="-18" rx="6" ry="4" fill="#fffbe6"/>
    </g>
  </g>

  <g fill="${pick(t, '#fde047', '#eab308')}">
    <path class="spark" transform="translate(196 210)" d="${SPARK}"/>
    <path class="spark s2" transform="translate(340 214)" d="${SPARK}"/>
    <path class="spark s3" transform="translate(76 330)" d="${SPARK}"/>
    <path class="spark s2" transform="translate(470 230)" d="${SPARK}"/>
  </g>`,
    };
  },
};
