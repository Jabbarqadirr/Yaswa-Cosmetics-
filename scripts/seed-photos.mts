/**
 * Builds the placeholder photo set in /public/images from scripts/photo-manifest.json.
 *
 *   npm run photos            # write only missing files
 *   npm run photos -- --force # rewrite everything
 *
 * Sources are CC0 / public-domain photos. They are downloaded once into
 * .cache/photos (git-ignored) and cropped to the aspect ratios the layout uses:
 *   products      1:1   1200×1200 (800×800 from 960px sources; 4 per product)
 *   categories    1:1   800×800
 *   banners/hero  16:9  2400×1350 plus a 4:5 1080×1350 mobile crop (-m suffix)
 *   blog covers   3:2   1200×800
 *   testimonials  1:1   320×320
 * Real photography replaces these files using the same names.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUB = path.join(ROOT, "public", "images");
const CACHE = path.join(ROOT, ".cache", "photos");
const FORCE = process.argv.includes("--force");

type Manifest = {
  sources: Record<string, { url: string; credit: string }>;
  products: Record<string, string[]>;
  categories: Record<string, string>;
  banners: Record<string, string>;
  blog: Record<string, string>;
  testimonials: string[];
};
const manifest: Manifest = JSON.parse(readFileSync(path.join(ROOT, "scripts", "photo-manifest.json"), "utf8"));

async function source(ref: string): Promise<{ buf: Buffer; zoom: boolean }> {
  const zoom = ref.endsWith("z");
  const id = zoom ? ref.slice(0, -1) : ref;
  const src = manifest.sources[id];
  if (!src) throw new Error(`Unknown photo id ${id}`);
  const file = path.join(CACHE, `${id}.jpg`);
  if (!existsSync(file)) {
    mkdirSync(CACHE, { recursive: true });
    const res = await fetch(src.url, { headers: { "User-Agent": "photo-seed/1.0" } });
    if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return { buf: readFileSync(file), zoom };
}

let written = 0;
async function out(rel: string, ref: string, w: number, h: number) {
  const dest = path.join(PUB, rel);
  if (!FORCE && existsSync(dest)) return;
  mkdirSync(path.dirname(dest), { recursive: true });
  const { buf, zoom } = await source(ref);
  let img = sharp(buf).rotate().resize(w, h, { fit: "cover", position: sharp.strategy.attention });
  if (zoom) {
    // Close-up: crop the middle 65% of the framed shot and scale it back up.
    const cw = Math.round(w * 0.65);
    const ch = Math.round(h * 0.65);
    const framed = await img.toBuffer();
    img = sharp(framed)
      .extract({ left: Math.round((w - cw) / 2), top: Math.round((h - ch) / 2), width: cw, height: ch })
      .resize(w, h);
  }
  await img.webp({ quality: 82 }).toFile(dest);
  written++;
}

for (const [slug, refs] of Object.entries(manifest.products)) {
  for (const [i, ref] of refs.entries()) {
    const size = ref.startsWith("P") ? 1200 : 800; // Pexels sources are 2400px wide; the CC0 ones 960px
    await out(`products/${slug}-${i + 1}.webp`, ref, size, size);
  }
}
for (const [slug, ref] of Object.entries(manifest.categories)) await out(`categories/${slug}.webp`, ref, 800, 800);
for (const [name, ref] of Object.entries(manifest.banners)) {
  const dir = name.startsWith("hero-") ? "hero" : "banners";
  await out(`${dir}/${name}.webp`, ref, 2400, 1350);
  await out(`${dir}/${name}-m.webp`, ref, 1080, 1350);
}
for (const [name, ref] of Object.entries(manifest.blog)) await out(`blog/${name}.webp`, ref, 1200, 800);
for (const [i, ref] of manifest.testimonials.entries()) await out(`testimonials/t-${i + 1}.webp`, ref, 320, 320);

console.log(`Wrote ${written} image${written === 1 ? "" : "s"}${FORCE ? " (forced)" : ""}.`);
