// Light / dark palettes for the brand mark and shared effects.
// "dark" = logo meant for dark backgrounds, "light" = for light backgrounds.
export const THEMES = {
  dark: {
    name: 'dark',
    dark: true,
    accent: '#6e6e6e',
    main: '#e6e6e6',
    iconBg: '#1e1e2a', // tile behind the favicon / app icons
    shadow: 0.45, // drop-shadow opacity
    glow: 1, // multiplier for glow / halo opacity
  },
  light: {
    name: 'light',
    dark: false,
    accent: '#9a9a9a',
    main: '#1A0B5E',
    iconBg: '#ffffff',
    shadow: 0.2,
    glow: 0.6,
  },
};

// Pick a value by theme: pick(t, darkValue, lightValue)
export const pick = (t, d, l) => (t.dark ? d : l);

// Scale an opacity by the theme glow multiplier.
export const g = (t, o) => Number((o * t.glow).toFixed(2));
