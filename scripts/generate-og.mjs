import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const width = 1200;
const height = 630;
const emblemPath = join(root, "public/Jamana_embleme_seul_transparent.png");

const photo = await sharp(join(root, "public/film/poster-desktop.webp"))
  .resize(width, height, { fit: "cover" })
  .toBuffer();

// Limelight and Jost (Google Fonts, OFL) must be installed on the machine.
const svg = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="low" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#0A1C15" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#0A1C15" stop-opacity="0.5"/>
      <stop offset="0.75" stop-color="#0A1C15" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0A1C15" stop-opacity="0.85"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#low)"/>
  <g font-family="Limelight" font-size="86" fill="#F5F0E3">
    <text x="72" y="306">Bâtir sans</text>
    <text x="72" y="396">compromettre</text>
    <text x="72" y="486">sa foi</text>
  </g>
  <text x="74" y="556" font-family="Jost" font-size="30" fill="#F5F0E3">Un réseau de jeunes musulmans à Montréal.</text>
</svg>`);

const emblem = await sharp(emblemPath).resize({ height: 96 }).png().toBuffer();
const wordmark = await sharp(join(root, "public/Jamana_mot_transparent.png"))
  .resize({ height: 38 })
  .png()
  .toBuffer();

await sharp(photo)
  .composite([
    { input: svg, top: 0, left: 0 },
    { input: emblem, top: 64, left: 72 },
    { input: wordmark, top: 93, left: 194 },
  ])
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(join(root, "public/og-image.jpg"));

await sharp(emblemPath)
  .resize(180, 180, {
    fit: "contain",
    background: { r: 10, g: 28, b: 21, alpha: 1 },
  })
  .flatten({ background: { r: 10, g: 28, b: 21 } })
  .png()
  .toFile(join(root, "public/apple-touch-icon.png"));

console.log("Created public/og-image.jpg and public/apple-touch-icon.png");
