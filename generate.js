#!/usr/bin/env node
// Seasonal logo generator: one command, every season, light + dark.
//
//   node generate.js                     → every season, both themes
//   node generate.js christmas           → one season (aliases: xmas, cny, khmer, pchum, water, ny)
//   node generate.js cny khmer --year 2028
//   node generate.js --theme dark        → only dark versions
//   node generate.js --out ./my-logos    → different output folder
//   node generate.js --list              → show available seasons
//   node generate.js --svg-only          → skip the PNGs and favicon
//
// Output: animated SVGs, PNGs (512, 192, 180, 32, 16) and a favicon.ico.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEASONS, ALIASES } from './src/seasons/index.js';
import { THEMES } from './src/themes.js';
import { buildSvg } from './src/build.js';
import { PNG_SIZES, renderPng, buildIco } from './src/raster.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand.json'), 'utf8'));

// ---------- args ----------
const args = process.argv.slice(2);
const opt = { year: null, themes: ['dark', 'light'], out: path.join(ROOT, 'output'), seasons: [], raster: true };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  const next = () => {
    if (i + 1 >= args.length) fail(`Missing value after ${a}`);
    return args[++i];
  };
  if (a === '--year' || a === '-y') opt.year = Number(next());
  else if (a === '--theme' || a === '-t') opt.themes = next().split(',');
  else if (a === '--out' || a === '-o') opt.out = path.resolve(next());
  else if (a === '--svg-only') opt.raster = false;
  else if (a === '--list' || a === '-l') { listSeasons(); process.exit(0); }
  else if (a === '--help' || a === '-h') { help(); process.exit(0); }
  else if (a.startsWith('-')) fail(`Unknown option ${a}`);
  else opt.seasons.push(a.toLowerCase());
}

function fail(msg) {
  console.error(`✖ ${msg}\n  Run "node generate.js --help" for usage.`);
  process.exit(1);
}
function help() {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 13).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}
function listSeasons() {
  console.log('Seasons:');
  for (const s of SEASONS) {
    const al = Object.entries(ALIASES).filter(([, v]) => v === s.id).map(([k]) => k);
    console.log(`  ${s.id.padEnd(18)} ${s.name}${al.length ? `   (also: ${al.join(', ')})` : ''}`);
  }
}

// Default year: the upcoming New Year (in December we already want next year's logo).
const now = new Date();
const year = opt.year || (now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear());
if (!Number.isInteger(year) || year < 1000 || year > 9999) fail(`Year must be a 4-digit number`);

for (const th of opt.themes) if (!THEMES[th]) fail(`Unknown theme "${th}" (use dark, light or dark,light)`);

let selected = SEASONS;
if (opt.seasons.length && !opt.seasons.includes('all')) {
  selected = opt.seasons.map((name) => {
    const id = ALIASES[name] || name;
    const s = SEASONS.find((x) => x.id === id);
    if (!s) fail(`Unknown season "${name}". Available: ${SEASONS.map((x) => x.id).join(', ')}`);
    return s;
  });
}

// ---------- generate ----------
const brand = config;
const files = [];
for (const season of selected) {
  const dir = path.join(opt.out, season.id);
  fs.mkdirSync(dir, { recursive: true });
  for (const th of opt.themes) {
    const svg = buildSvg(season, THEMES[th], { year, brand });
    const base = season.usesYear ? `${season.id}-${year}-${th}` : `${season.id}-${th}`;
    const file = path.join(dir, `${base}.svg`);
    fs.writeFileSync(file, svg);
    files.push({ season, theme: th, file });
    console.log(`✔ ${path.relative(ROOT, file)}`);
    if (opt.raster) {
      for (const { size, suffix, tile } of PNG_SIZES) fs.writeFileSync(path.join(dir, `${base}${suffix}.png`), tile ? renderPng(svg, size, THEMES[th].iconBg) : renderPng(svg, size));
      fs.writeFileSync(path.join(dir, `${base}.ico`), buildIco(svg, THEMES[th].iconBg));
      console.log(`  + ${base}.png (${PNG_SIZES.map((p) => p.size).join(', ')} px) and ${base}.ico`);
    }
  }
}

// ---------- gallery ----------
writeGallery(files);

console.log(`\nDone: ${files.length} logo(s). Open ${path.relative(ROOT, path.join(opt.out, 'index.html'))} to preview them all.`);

function writeGallery(list) {
  const cards = SEASONS.map((s) => {
    const mine = list.filter((f) => f.season.id === s.id);
    if (!mine.length) return '';
    return `<section><h2>${s.name}</h2><div class="row">${mine
      .map((f) => `<figure class="${f.theme}"><img src="${path.relative(opt.out, f.file).replace(/\\/g, '/')}" alt="${s.name} ${f.theme}"><figcaption>${path.basename(f.file)}</figcaption></figure>`)
      .join('')}</div></section>`;
  }).join('\n');
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${brand.name} seasonal logos</title>
<style>
body{margin:0;font:15px/1.4 system-ui,sans-serif;background:#f4f4f5;color:#18181b;padding:32px}
h1{margin:0 0 24px}h2{margin:32px 0 12px;font-size:18px}
.row{display:flex;gap:20px;flex-wrap:wrap}
figure{margin:0;padding:16px;border-radius:16px;text-align:center}
figure.dark{background:#111114;color:#a1a1aa}figure.light{background:#ffffff;color:#52525b;box-shadow:0 1px 3px #0002}
img{width:256px;height:256px;display:block}
figcaption{margin-top:8px;font-size:12px}
</style></head><body><h1>${brand.name} seasonal logos — ${year}</h1>
${cards}
</body></html>`;
  fs.mkdirSync(opt.out, { recursive: true });
  fs.writeFileSync(path.join(opt.out, 'index.html'), html);
}
