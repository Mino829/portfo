// Regenerates the PNG favicons in public/ from public/favicon.svg.
// Run manually after changing the mark: node scripts/generate-brand-assets.mjs
// The default social card is drawn by scripts/generate-og-image.py, because
// sharp's bundled SVG renderer cannot reliably reach system fonts.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const favicon = await readFile(new URL("favicon.svg", `file://${publicDir}`));

await sharp(favicon, { density: 300 })
  .resize(32, 32)
  .png()
  .toFile(`${publicDir}favicon-32.png`);
await sharp(favicon, { density: 600 })
  .resize(180, 180)
  .png()
  .toFile(`${publicDir}apple-touch-icon.png`);

console.log("Wrote favicon-32.png and apple-touch-icon.png");
