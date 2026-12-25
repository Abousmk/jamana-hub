import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const width = 1200;
const height = 630;
const emblemPath = join(root, "public/Jamana_embleme_seul_transparent.png");

const square = (radius, turn) =>
  [0, 90, 180, 270]
    .map((d) => ((d + turn) * Math.PI) / 180)
    .map((r) => `${(1010 + radius * Math.cos(r)).toFixed(1)},${(315 + radius * Math.sin(r)).toFixed(1)}`)
    .join(" ");

/** Same nested eight-pointed star as components/ui/Star.jsx. */
const NOTCH = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
const star = [0.25, 0.5, 0.5, 0.8, 0.8]
  .flatMap((opacity, i) =>
    [0, 45].map(
      (turn) =>
        `<polygon points="${square(430 * NOTCH ** i, turn + i * 22.5 + 9)}" fill="none" stroke="#E8D9A0" stroke-opacity="${opacity}"/>`,
    ),
  )
  .join("");

// Limelight and Jost (Google Fonts, OFL) must be installed on the machine.
const svg = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#0A1C15"/>
  ${star}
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

await sharp(svg)
  .composite([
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
