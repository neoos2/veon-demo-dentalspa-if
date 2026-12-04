// One-off: converts the client's own photos (downloaded from the current site) to WebP + AVIF in public/img.
// Usage: node scripts/optimize-images.mjs <folder-with-downloaded-files>
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = process.argv[2];
if (!src) { console.error("source folder required"); process.exit(1); }
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

const jobs = [
  // name, source file, widths, aspect (w/h) crop or null, position
  ["reception", "media_photos_about_photo_1.webp", [640, 1024], 1024 / 400, "centre"],
  ["ct-room", "media_photos_about_photo_2.webp", [480, 800], 4 / 5, "centre"],
  ["suhorebra", "media_doctors_suhorebra.webp", [400, 720], 4 / 5, "north"],
];

for (const [name, file, widths, ratio, pos] of jobs) {
  let input = path.join(src, file);
  const meta = await sharp(input).metadata();
  let w = meta.width, h = meta.height;
  // reception: the sharp 1024px photo of the logo wall, cut to the band with the letters (no upscaling)
  if (name === "reception") { input = await sharp(input).extract({ left: 0, top: 175, width: 1024, height: 400 }).toBuffer(); w = 1024; h = 400; }
  else if (ratio) { if (w / h > ratio) w = Math.round(h * ratio); else h = Math.round(w / ratio); }
  for (const tw of widths) {
    if (tw > w) continue;
    const th = Math.round(tw / (w / h));
    const base = sharp(input).resize(tw, th, { fit: "cover", position: pos });
    await base.clone().webp({ quality: 78 }).toFile(path.join(out, `${name}-${tw}.webp`));
    await base.clone().avif({ quality: 55 }).toFile(path.join(out, `${name}-${tw}.avif`));
    console.log(name, tw, th);
  }
}
// logo (transparent) and signature: WebP only, sized for 2x display
await sharp(path.join(src, "static_assets_img_logo.webp")).resize(280).webp({ quality: 90 }).toFile(path.join(out, "logo.webp"));
await sharp(path.join(src, "static_assets_img_index_signature.webp")).webp({ quality: 90 }).toFile(path.join(out, "signature.webp"));
await sharp(path.join(src, "static_assets_img_logo.webp")).extract({ left: 200, top: 0, width: 258, height: 258 }).resize(64).png().toFile(path.join(out, "favicon.png"));
await sharp(path.join(src, "static_assets_img_about_about_top.webp")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80 }).toFile(path.join(out, "og-home.jpg"));
console.log("done");
