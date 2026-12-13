// Odtwarza logo jako SVG: progowanie jasnego rdzenia neonu z pliku 2000×2000 i wektoryzacja (potrace).
import potrace from 'potrace';
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const src = process.argv[2] ?? 'zrodla/257211f7bb116a9d1fa2006f04e2025a_logo.png';
const thr = Number(process.argv[3] ?? 175);
const { data, info } = await sharp(src).resize(1000).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const mask = Buffer.alloc(info.width * info.height);
for (let i = 0; i < mask.length; i++) {
  const g = data[i * 3 + 1];
  mask[i] = g > thr ? 0 : 255; // czarne = kształt dla potrace
}
const png = await sharp(mask, { raw: { width: info.width, height: info.height, channels: 1 } }).png().toBuffer();
potrace.trace(png, { threshold: 128, turdSize: 10, optTolerance: 0.6 }, (err, svg) => {
  if (err) throw err;
  const d = svg.match(/ d="([^"]+)"/)[1].replace(/\d+\.\d+/g, (n) => String(Math.round(Number(n))));
  writeFileSync('src/config/logo-path.ts', `export const LOGO_VIEWBOX = '60 44 840 864';\nexport const LOGO_PATH =\n  '${d.trim()}';\n`);
  console.log('path length', d.length);
});
