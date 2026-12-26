# Seasonal Logo Generator

One command makes the original **V** logo and every seasonal version of it, in a dark and a light version.

```bash
node generate.js          # or: npm run generate
```

Run `npm install` once first (it installs the PNG renderer).

The files go to `output/<season>/`. To see them all side by side, open `output/index.html`.

## Files for each season and theme

| File                          | Size        | Use                                   |
| ----------------------------- | ----------- | ------------------------------------- |
| `<name>.svg`                  | vector      | Animated logo                         |
| `<name>.png`                  | 512 × 512   | Still logo, transparent background    |
| `<name>-192.png`              | 192 × 192   | Android / PWA manifest icon           |
| `<name>-apple-touch-icon.png` | 180 × 180   | iOS home screen                       |
| `<name>-32.png`, `-16.png`    | 32, 16      | PNG favicon for the browser tab       |
| `<name>.ico`                  | 16, 32, 48  | `favicon.ico`                         |

`<name>` is for example `christmas-dark` or `chinese-new-year-2027-light`. The PNGs show the logo at rest, without the animation. The 512 PNG has a transparent background; the icons (192, 180, 32, 16 and `.ico`) sit on a solid square, dark `#1e1e2a` for `dark` and white for `light` (set `iconBg` in `src/themes.js`).

To use one on a website, copy the files to your site and add:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/christmas-light-32.png">
<link rel="apple-touch-icon" href="/christmas-light-apple-touch-icon.png">
```

To make only the SVGs, add `--svg-only`.

## Seasons

| id                 | Short names                 | Festival                       |
| ------------------ | --------------------------- | ------------------------------ |
| `original`         | `default`, `plain`, `logo`  | Original logo (plain V mark)   |
| `new-year`         | `ny`                        | Happy New Year (starry ribbon) |
| `chinese-new-year` | `cny`, `chinese`, `lunar`   | Chinese / Lunar New Year       |
| `khmer-new-year`   | `khmer`, `kny`              | Khmer New Year (សួស្តីឆ្នាំថ្មី)   |
| `pchum-ben`        | `pchum`, `phcumben`         | Pchum Ben (បុណ្យភ្ជុំបិណ្ឌ)       |
| `water-festival`   | `water`, `bonomtouk`        | Bon Om Touk (បុណ្យអុំទូក)         |
| `christmas`        | `xmas`                      | Merry Christmas                |
| `birthday`         | `bday`, `hbd`               | Happy Birthday (18 NOV ribbon) |

## Options

```bash
node generate.js christmas               # one season
node generate.js cny ny --year 2028      # several seasons, a chosen year
node generate.js --theme dark            # dark only (dark | light | dark,light)
node generate.js --out ./my-logos        # different output folder
node generate.js --svg-only              # skip the PNGs and .ico
node generate.js --list                  # list the seasons
```

- **Year**: if you leave it out, the year is the current one. In December it is the next year. Only Chinese New Year uses it (the zodiac animal).
- **Chinese New Year** puts the zodiac animal in the SVG title, for example *Year of the Goat* for 2027.
- **Animation**: every logo is an animated SVG (CSS animation: fireworks, swaying lanterns, falling snow…). The animation stops when the viewer has "reduce motion" turned on. Open an SVG in a browser to see it move.

## Project history

Each step of the build is its own commit. Run `git log --reverse --stat` to follow how the project was put together.

## Customising

- `brand.json`: the brand name, owner and letter used in each SVG's `<title>` and `<desc>`.
- `src/glyph.js`: the shape of the V mark. Every season uses it.
- `src/themes.js`: the colours for dark and light.
- `src/seasons/*.js`: one file per season. To add a season, copy one of these files, change it, and add it to `src/seasons/index.js`.
