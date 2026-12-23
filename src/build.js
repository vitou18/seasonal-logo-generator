const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildSvg(season, theme, { year, brand }) {
  const s = season.render({ t: theme, year, brand });
  const mode = theme.dark ? 'Dark Mode' : 'Light Mode';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>${esc(s.title)} (${mode})</title>
  <desc>${esc(s.desc)} Made for ${theme.dark ? 'dark' : 'light'} backgrounds.</desc>
  <defs>${s.defs || ''}
  </defs>
  <style>${s.style || ''}
  </style>
${s.body}
</svg>
`;
}
