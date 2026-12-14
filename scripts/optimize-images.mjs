// Turns the heavy originals in public/images into light WebP files in public/img,
// at two widths (800 for cards, 1600 for large views). Never upscales.
//   npm run images
// Originals are kept outside the repo, in "Portfolio - materiais/originais".
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'public/images';
const OUT = 'public/img';
const WIDTHS = [800, 1600];
const QUALITY = 72;

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|avif)$/i.test(f));

let before = 0;
let after = 0;
for (const f of files) {
  const src = join(SRC, f);
  before += (await stat(src)).size;
  const { width = 0 } = await sharp(src).metadata();
  for (const w of WIDTHS) {
    const out = join(OUT, `${parse(f).name}-${w}.webp`);
    await sharp(src)
      .resize({ width: Math.min(w, width), withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
    after += (await stat(out)).size;
  }
  console.log('ok', f);
}
const mb = (n) => (n / 1024 / 1024).toFixed(1) + ' MB';
console.log(`\n${files.length} images: ${mb(before)} -> ${mb(after)} (both widths)`);
