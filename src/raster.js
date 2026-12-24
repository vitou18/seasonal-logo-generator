// Turns a logo SVG into PNGs and a favicon.ico for the web.
// The PNGs are still images: they show the logo at rest (the CSS animation is not played).
import { Resvg } from '@resvg/resvg-js';

// Sizes written next to each SVG, as <base><suffix>.png
export const PNG_SIZES = [
  // tile: true → drawn on a solid square in the theme's iconBg colour (like an app icon).
  { size: 512, suffix: '', tile: false }, //                 full-size logo, transparent background
  { size: 192, suffix: '-192', tile: true }, //              Android / PWA manifest icon
  { size: 180, suffix: '-apple-touch-icon', tile: true }, // iOS home screen
  { size: 32, suffix: '-32', tile: true }, //                browser tab (PNG favicon)
  { size: 16, suffix: '-16', tile: true }, //                browser tab, small
];

// Sizes packed into <base>.ico (always on the tile)
const ICO_SIZES = [16, 32, 48];

// background: a colour for the tile, or leave it out for a transparent PNG.
export function renderPng(svg, size, background = 'rgba(0,0,0,0)') {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: size }, background });
  return r.render().asPng();
}

// An .ico file holding PNG images (supported by every current browser and by Windows Vista+).
export function buildIco(svg, background, sizes = ICO_SIZES) {
  const images = sizes.map((s) => ({ s, png: renderPng(svg, s, background) }));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ s, png }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(s >= 256 ? 0 : s, e); // width (0 means 256)
    header.writeUInt8(s >= 256 ? 0 : s, e + 1); // height
    header.writeUInt8(0, e + 2); // palette colours
    header.writeUInt8(0, e + 3); // reserved
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(png.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((x) => x.png)]);
}
