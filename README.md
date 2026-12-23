# Seasonal Logo Generator

One command makes every seasonal version of the **V** logo, in a dark and a light version.

```bash
node generate.js          # or: npm run generate
```

The files go to `output/<season>/`. To see them all side by side, open `output/index.html`.

## Seasons

| id                 | Short names                 | Festival                       |
| ------------------ | --------------------------- | ------------------------------ |
| `new-year`         | `ny`                        | Happy New Year (year ribbon)   |
| `chinese-new-year` | `cny`, `chinese`, `lunar`   | Chinese / Lunar New Year       |
| `khmer-new-year`   | `khmer`, `kny`              | Khmer New Year (សួស្តីឆ្នាំថ្មី)   |
| `pchum-ben`        | `pchum`, `phcumben`         | Pchum Ben (បុណ្យភ្ជុំបិណ្ឌ)       |
| `water-festival`   | `water`, `bonomtouk`        | Bon Om Touk (បុណ្យអុំទូក)         |
| `christmas`        | `xmas`                      | Merry Christmas                |

## Options

```bash
node generate.js christmas               # one season
node generate.js cny ny --year 2028      # several seasons, a chosen year
node generate.js --theme dark            # dark only (dark | light | dark,light)
node generate.js --out ./my-logos        # different output folder
node generate.js --list                  # list the seasons
```

- **Year**: if you leave it out, the year is the current one. In December it is the next year, because that is when you need the New Year logo.
- **Chinese New Year** puts the zodiac animal in the SVG title, for example *Year of the Goat* for 2027.
- **Animation**: every logo is an animated SVG (CSS animation: fireworks, swaying lanterns, falling snow…). The animation stops when the viewer has "reduce motion" turned on. Open an SVG in a browser to see it move.

## Project history

Each step of the build is its own commit. Run `git log --reverse --stat` to follow how the project was put together.

## Customising

- `brand.json`: the brand name, owner and letter used in each SVG's `<title>` and `<desc>`.
- `src/glyph.js`: the shape of the V mark. Every season uses it.
- `src/themes.js`: the colours for dark and light.
- `src/seasons/*.js`: one file per season. To add a season, copy one of these files, change it, and add it to `src/seasons/index.js`.
