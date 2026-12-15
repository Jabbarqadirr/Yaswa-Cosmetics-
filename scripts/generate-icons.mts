/**
 * Builds the favicon (app/icon.png) and touch icon (app/apple-icon.png)
 * from /public/logo.png.
 *
 *   npm run icons
 */
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const logo = path.join(ROOT, "public", "logo.png");
const ink = "#0B0B0B";

await sharp(logo)
  .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(ROOT, "app", "icon.png"));
await sharp(logo)
  .resize(180, 180, { fit: "contain", background: ink })
  .flatten({ background: ink })
  .png()
  .toFile(path.join(ROOT, "app", "apple-icon.png"));

console.log("Icons updated from public/logo.png.");
