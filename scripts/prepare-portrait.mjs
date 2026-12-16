// Prepare a wider, high-resolution avatar from the original photo without modifying it.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Next.js installs Sharp as an optional dependency for image processing.
const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve('next/package.json'));
const sharp = nextRequire('sharp');

const source = fileURLToPath(new URL('../public/images/araj-shah.jpg', import.meta.url));
const target = fileURLToPath(new URL('../public/images/araj-shah-portrait.webp', import.meta.url));

const metadata = await sharp(source).metadata();
const swapped = [5, 6, 7, 8].includes(metadata.orientation);
const width = swapped ? metadata.height : metadata.width;
const height = swapped ? metadata.width : metadata.height;
if (!width || !height) throw new Error('Unable to determine profile photo dimensions');

// Keep 75% of the shorter dimension, centered on the face and aligned to the bottom.
// On the reference 2048 x 1536 photo this is a 1152 x 1152 crop at (583, 384).
const side = Math.round(Math.min(width, height) * 0.75);
const left = Math.max(0, Math.min(width - side, Math.round(width * 0.566 - side / 2)));
const top = height - side;

await sharp(source)
  .rotate()
  .extract({ left, top, width: side, height: side })
  .resize(576, 576, { kernel: sharp.kernel.lanczos3 })
  .webp({ lossless: true })
  .toFile(target);
