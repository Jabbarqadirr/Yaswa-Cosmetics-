/**
 * Generates on-brand WebP placeholder images for products, categories,
 * hero slides and banners, plus the favicon from /public/logo.png.
 *
 *   npm run placeholders
 *
 * Existing files are skipped unless --force is passed, so real photography
 * dropped in with the same file names is never overwritten.
 */
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { products } from "../data/products.ts";
import { categories } from "../data/categories.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUB = path.join(ROOT, "public");
const FORCE = process.argv.includes("--force");

const C = {
  ink: "#0B0B0B",
  charcoal: "#1A1A1A",
  gold: "#C8A27C",
  soft: "#E8D3B5",
  ivory: "#F8F3EC",
};

function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Cosmetic shade families used for pans. */
const SHADES = [
  ["#E9C9A8", "#C99470", "#A0603E", "#7A3E2A", "#D8A25E", "#B8860B", "#F1D7B5", "#5A2E1E", "#C27C5A"],
  ["#2B2B2B", "#4A3B33", "#6B5444", "#8C6F57", "#C8A27C", "#1A1414", "#3C2F2F", "#A08670", "#0F0F0F"],
  ["#E7B7B3", "#C9787A", "#A8484F", "#8E2E36", "#F2D0CB", "#D9A2A8", "#B76E79", "#6E2430", "#F6E1DC"],
  ["#F3E6D3", "#EBD3B0", "#E8D3B5", "#D9B98F", "#F7EDE0", "#E5C7A2", "#C8A27C", "#F0DCC0", "#FFF4E6"],
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function frame(w: number, h: number, dark: boolean, inner: string, seed: number) {
  const r = rng(seed);
  const bg1 = dark ? C.charcoal : C.ivory;
  const bg2 = dark ? C.ink : "#EFE5D7";
  const sparkles = Array.from({ length: dark ? 26 : 14 }, () => {
    const x = r() * w;
    const y = r() * h;
    const s = 0.6 + r() * 2.2;
    const o = (0.15 + r() * 0.55).toFixed(2);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="${C.gold}" opacity="${o}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%">
      <stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F3E2C7"/><stop offset="45%" stop-color="${C.gold}"/><stop offset="100%" stop-color="#8C6A45"/>
    </linearGradient>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2A2622"/><stop offset="100%" stop-color="#0E0D0C"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="${Math.round(h * 0.02)}" stdDeviation="${Math.round(h * 0.025)}" flood-color="#000" flood-opacity="${dark ? 0.6 : 0.25}"/>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <ellipse cx="${w / 2}" cy="${h * 0.82}" rx="${w * 0.34}" ry="${h * 0.03}" fill="#000" opacity="${dark ? 0.5 : 0.12}"/>
  ${sparkles}
  ${inner}
</svg>`;
}

function palette(w: number, h: number, seed: number, cols: number, rows: number, round = true) {
  const r = rng(seed);
  const fam = SHADES[seed % SHADES.length];
  const pw = w * 0.66;
  const ph = pw * (rows / cols) * 0.9 + w * 0.08;
  const x0 = (w - pw) / 2;
  const y0 = h * 0.47 - ph / 2;
  const pad = pw * 0.06;
  const cell = (pw - pad * 2) / cols;
  let pans = "";
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const col = fam[Math.floor(r() * fam.length)];
      const cx = x0 + pad + cell * j + cell / 2;
      const cy = y0 + pad + w * 0.05 + cell * 0.9 * i + cell * 0.45;
      const rr = cell * 0.38;
      pans += round
        ? `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${col}"/><circle cx="${cx - rr * 0.3}" cy="${cy - rr * 0.35}" r="${rr * 0.25}" fill="#fff" opacity="0.18"/>`
        : `<rect x="${cx - rr}" y="${cy - rr * 0.8}" width="${rr * 2}" height="${rr * 1.6}" rx="${rr * 0.15}" fill="${col}"/>`;
    }
  return `<g filter="url(#shadow)">
    <rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="${w * 0.03}" fill="url(#body)" stroke="url(#gold)" stroke-width="${w * 0.006}"/>
    <rect x="${x0 + pad * 0.6}" y="${y0 + w * 0.02}" width="${pw - pad * 1.2}" height="${w * 0.035}" rx="${w * 0.01}" fill="url(#gold)" opacity="0.9"/>
    ${pans}
  </g>`;
}

function jar(w: number, h: number, seed: number, fill: string) {
  const cx = w / 2;
  const cy = h * 0.5;
  const rw = w * 0.27;
  return `<g filter="url(#shadow)">
    <rect x="${cx - rw}" y="${cy - h * 0.02}" width="${rw * 2}" height="${h * 0.17}" rx="${w * 0.02}" fill="url(#body)"/>
    <ellipse cx="${cx}" cy="${cy + h * 0.15}" rx="${rw}" ry="${rw * 0.28}" fill="#0E0D0C"/>
    <ellipse cx="${cx}" cy="${cy - h * 0.02}" rx="${rw}" ry="${rw * 0.28}" fill="${fill}"/>
    <ellipse cx="${cx}" cy="${cy - h * 0.02}" rx="${rw * 0.8}" ry="${rw * 0.2}" fill="#fff" opacity="0.08"/>
    <rect x="${cx - rw * 1.02}" y="${cy - h * 0.19}" width="${rw * 2.04}" height="${h * 0.1}" rx="${w * 0.02}" fill="url(#gold)" transform="rotate(-8 ${cx} ${cy - h * 0.14})"/>
    <ellipse cx="${cx + w * 0.01}" cy="${cy - h * 0.205}" rx="${rw * 1.02}" ry="${rw * 0.24}" fill="#F3E2C7" transform="rotate(-8 ${cx} ${cy - h * 0.14})"/>
  </g>`;
}

function dropper(w: number, h: number, fill: string) {
  const cx = w / 2;
  const bw = w * 0.17;
  const top = h * 0.34;
  return `<g filter="url(#shadow)">
    <rect x="${cx - bw}" y="${top + h * 0.08}" width="${bw * 2}" height="${h * 0.38}" rx="${w * 0.04}" fill="${fill}" opacity="0.92"/>
    <rect x="${cx - bw}" y="${top + h * 0.08}" width="${bw * 2}" height="${h * 0.38}" rx="${w * 0.04}" fill="url(#body)" opacity="0.55"/>
    <rect x="${cx - bw * 0.7}" y="${top + h * 0.2}" width="${bw * 1.4}" height="${h * 0.12}" fill="url(#gold)" opacity="0.85"/>
    <rect x="${cx - bw * 0.55}" y="${top}" width="${bw * 1.1}" height="${h * 0.09}" rx="${w * 0.01}" fill="url(#gold)"/>
    <rect x="${cx - bw * 0.38}" y="${top - h * 0.1}" width="${bw * 0.76}" height="${h * 0.11}" rx="${bw * 0.38}" fill="#151413"/>
    <rect x="${cx - bw * 0.85}" y="${top + h * 0.11}" width="${bw * 0.2}" height="${h * 0.3}" rx="${bw * 0.1}" fill="#fff" opacity="0.12"/>
  </g>`;
}

function pump(w: number, h: number, fill: string) {
  const cx = w / 2;
  const bw = w * 0.15;
  const top = h * 0.3;
  return `<g filter="url(#shadow)">
    <rect x="${cx - bw}" y="${top + h * 0.1}" width="${bw * 2}" height="${h * 0.42}" rx="${w * 0.03}" fill="url(#body)"/>
    <rect x="${cx - bw}" y="${top + h * 0.1}" width="${bw * 2}" height="${h * 0.42}" rx="${w * 0.03}" fill="${fill}" opacity="0.25"/>
    <rect x="${cx - bw * 0.75}" y="${top + h * 0.22}" width="${bw * 1.5}" height="${h * 0.16}" fill="none" stroke="url(#gold)" stroke-width="${w * 0.004}"/>
    <rect x="${cx - bw * 0.5}" y="${top + h * 0.04}" width="${bw}" height="${h * 0.07}" fill="url(#gold)"/>
    <rect x="${cx - bw * 0.12}" y="${top - h * 0.04}" width="${bw * 0.24}" height="${h * 0.09}" fill="url(#gold)"/>
    <rect x="${cx - bw * 0.12}" y="${top - h * 0.06}" width="${bw * 1.1}" height="${h * 0.03}" rx="${h * 0.01}" fill="url(#gold)"/>
  </g>`;
}

function course(w: number, h: number) {
  const px = w / 2;
  const py = h * 0.78;
  const bw = w * 0.024;
  // A fan of makeup brushes pivoting from one point, bristles at the top.
  const brush = (rot: number, len: number, col: string) =>
    `<g transform="rotate(${rot} ${px} ${py})">
      <rect x="${px - bw / 2}" y="${py - len * 0.62}" width="${bw}" height="${len * 0.62}" rx="${bw / 2}" fill="url(#body)" stroke="#3a332c" stroke-width="1"/>
      <rect x="${px - bw * 0.7}" y="${py - len * 0.78}" width="${bw * 1.4}" height="${len * 0.17}" rx="${bw * 0.2}" fill="url(#gold)"/>
      <path d="M ${px - bw * 0.7} ${py - len * 0.78} C ${px - bw * 1.6} ${py - len * 0.9}, ${px - bw * 0.4} ${py - len * 1.02}, ${px} ${py - len * 1.04} C ${px + bw * 0.4} ${py - len * 1.02}, ${px + bw * 1.6} ${py - len * 0.9}, ${px + bw * 0.7} ${py - len * 0.78} Z" fill="${col}"/>
    </g>`;
  return `<g filter="url(#shadow)">
    ${brush(-30, h * 0.5, C.soft)}${brush(-10, h * 0.58, "#3A2E26")}${brush(10, h * 0.54, C.gold)}${brush(30, h * 0.46, "#F3E2C7")}
  </g>`;
}

function productArt(cat: string, w: number, h: number, seed: number) {
  const fam = SHADES[seed % SHADES.length];
  switch (cat) {
    case "eyeshadow-palettes":
      return palette(w, h, seed, 4, 3);
    case "highlighter-palettes":
      return palette(w, h, seed + 3, 2, 2);
    case "cake-liner-palettes":
      return palette(w, h, seed + 1, 4, 2, false);
    case "mousse-base":
    case "loose-powder":
    case "wet-cake":
      return jar(w, h, seed, SHADES[seed % 2 ? 0 : 3][seed % 6]);
    case "skin-shiner":
    case "skincare":
      return dropper(w, h, fam[(seed >> 3) % fam.length]);
    case "hair-products":
      return pump(w, h, fam[(seed >> 2) % fam.length]);
    default:
      return course(w, h);
  }
}

function label(w: number, h: number, text: string, dark: boolean) {
  return `<text x="${w / 2}" y="${h * 0.93}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(w * 0.036)}" letter-spacing="${w * 0.006}" fill="${dark ? C.soft : "#6B5444"}" opacity="0.85">${esc(text.toUpperCase())}</text>`;
}

async function write(rel: string, svg: string, quality = 78) {
  const out = path.join(PUB, rel);
  if (!FORCE && existsSync(out)) return false;
  mkdirSync(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).webp({ quality }).toFile(out);
  return true;
}

let count = 0;

// Products: 800x1000 (4:5). Image 1 dark, image 2 ivory (used for hover swap).
for (const p of products) {
  const seed = hash(p.slug);
  const W = 800;
  const H = 1000;
  for (const [i, dark] of [[1, true], [2, false]] as const) {
    const svg = frame(W, H, dark, productArt(p.category, W, H, seed + i) + label(W, H, "Yaswa", dark), seed + i);
    if (await write(`images/products/${p.slug}-${i}.webp`, svg)) count++;
  }
}

// Categories: 600x600.
for (const c of categories) {
  const seed = hash(c.slug);
  const art = productArt(c.slug === "color-cosmetics" ? "eyeshadow-palettes" : c.slug, 600, 600, seed);
  const svg = frame(600, 600, true, art, seed);
  if (await write(`images/categories/${c.slug}.webp`, svg)) count++;
}

// Hero slides and banners: wide compositions.
function wide(w: number, h: number, seed: number, cat: string, dark = true) {
  const art = productArt(cat, h * 0.8, h, seed);
  const shift = w - h * 0.8 - w * 0.08;
  const ring = `<circle cx="${shift + h * 0.4}" cy="${h * 0.47}" r="${h * 0.36}" fill="none" stroke="url(#gold)" stroke-width="1.5" opacity="0.45"/>
    <circle cx="${shift + h * 0.4}" cy="${h * 0.47}" r="${h * 0.42}" fill="none" stroke="url(#gold)" stroke-width="0.8" opacity="0.25"/>`;
  return frame(w, h, dark, `${ring}<g transform="translate(${shift} 0)">${art}</g>`, seed);
}

const wides: [string, number, number, string, boolean?][] = [
  ["images/hero/hero-1.webp", 1920, 1080, "eyeshadow-palettes"],
  ["images/hero/hero-2.webp", 1920, 1080, "mousse-base"],
  ["images/hero/hero-3.webp", 1920, 1080, "courses"],
  ["images/banners/offer-palettes.webp", 1200, 700, "highlighter-palettes"],
  ["images/banners/offer-skincare.webp", 1200, 700, "skincare", false],
  ["images/banners/courses.webp", 1920, 800, "courses"],
  ["images/banners/shop-the-look.webp", 1000, 1200, "skin-shiner"],
  ["images/banners/about.webp", 1600, 1000, "eyeshadow-palettes", false],
  ["images/banners/page-header.webp", 1920, 500, "highlighter-palettes"],
  ["images/blog/cover-1.webp", 1200, 750, "eyeshadow-palettes"],
  ["images/blog/cover-2.webp", 1200, 750, "skincare", false],
  ["images/blog/cover-3.webp", 1200, 750, "hair-products"],
  ["images/blog/cover-4.webp", 1200, 750, "mousse-base", false],
];
for (const [rel, w, h, cat, dark] of wides) {
  if (await write(rel, wide(w, h, hash(rel), cat, dark ?? true), 80)) count++;
}

// Logo: create a temporary placeholder only if the real one is missing.
const logo = path.join(PUB, "logo.png");
if (!existsSync(logo)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3E2C7"/><stop offset=".5" stop-color="${C.gold}"/><stop offset="1" stop-color="#8C6A45"/></linearGradient></defs>
    <circle cx="256" cy="256" r="250" fill="${C.ink}"/><circle cx="256" cy="256" r="232" fill="none" stroke="url(#g)" stroke-width="3"/>
    <text x="256" y="250" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="64" fill="url(#g)">Yaswa</text>
    <text x="256" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="26" letter-spacing="8" fill="${C.soft}">COSMETICS</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(logo);
  console.log("Created placeholder public/logo.png (replace with the real logo).");
}

// Favicon and touch icon from the logo (always regenerated).
await sharp(logo).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(ROOT, "app", "icon.png"));
await sharp(logo).resize(180, 180, { fit: "contain", background: C.ink }).flatten({ background: C.ink }).png().toFile(path.join(ROOT, "app", "apple-icon.png"));

console.log(`Generated ${count} images${FORCE ? " (forced)" : ""}. Icons updated from public/logo.png.`);
