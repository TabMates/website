/**
 * Generates public/og-image.png (1200x630, the size Open Graph and Twitter both
 * want) from the Play Store feature graphic.
 *
 * The feature graphic is 1024x500 designed artwork — logo, wordmark and tagline
 * already laid out — so this only rescales and pads it rather than recomposing a
 * card from scratch. Padding colour is the graphic's own cream background
 * (#FBF3E4, sampled from its corner pixel) so the seam is invisible.
 *
 * Run with `npm run og` after replacing the source graphic. Output is committed,
 * so a normal build never needs sharp for this.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(root, "src/assets/brand/feature-graphic.png");
const OUTPUT = path.join(root, "public/og-image.png");

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const BACKGROUND = { r: 251, g: 243, b: 228, alpha: 1 };

// Leave breathing room so the artwork is not flush to the card edge in a
// social-media preview, which crops slightly on some clients.
const INSET = 64;

const artwork = await sharp(SOURCE)
  .resize({
    width: OG_WIDTH - INSET * 2,
    height: OG_HEIGHT - INSET * 2,
    fit: "contain",
    background: BACKGROUND,
  })
  .toBuffer();

await sharp({
  create: {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    channels: 4,
    background: BACKGROUND,
  },
})
  .composite([{ input: artwork, gravity: "centre" }])
  .png({ compressionLevel: 9 })
  .toFile(OUTPUT);

console.log(`Wrote ${path.relative(root, OUTPUT)} (${OG_WIDTH}x${OG_HEIGHT})`);
