// Prelucrează fotografiile Unsplash: decupare pătrată (produse) + variantă lată 16:10 (bannere),
// corecție caldă unitară, export WebP responsive. Folosire: node scripts/images.mjs <folder-surse>
import sharp from "sharp";
import fs from "node:fs";
const src = process.argv[2];
const skip = new Set(["iepuras", "cos1", "lemn1", "pantofi2", "sosete2", "iepurasi", "xilofon", "cutieflori"]);
// poziție de decupare (sharp "position") unde subiectul nu e centrat
const pos = { urs1: "right", mobil: "left", tren: "center", camera2: "center", luna: "left", pantofi1: "centre", cizme: "centre", rochita1: "bottom", salopeta1: "bottom", ursaviator: "right", cort1: "bottom" };
const wide = ["rafturi", "camera1", "camera2", "baloane1", "carti", "cadou1", "body1", "cuburi1", "patura2"];
fs.mkdirSync("public/images", { recursive: true });
for (const f of fs.readdirSync(src).filter((f) => f.endsWith(".jpg"))) {
  const n = f.replace(".jpg", ""); if (skip.has(n)) continue;
  const graded = await sharp(`${src}/${f}`).rotate().modulate({ saturation: 0.88, brightness: 1.03 }).linear([1.02, 1, 0.96], [4, 2, 0]).toBuffer();
  for (const w of [400, 800]) await sharp(graded).resize(w, w, { fit: "cover", position: pos[n] ?? "centre" }).webp({ quality: 66, effort: 6 }).toFile(`public/images/${n}-${w}.webp`);
  if (wide.includes(n)) for (const w of [828, 1600]) await sharp(graded).resize(w, Math.round(w / 1.6), { fit: "cover" }).webp({ quality: 64, effort: 6 }).toFile(`public/images/${n}-w${w}.webp`);
}
console.log("ok");
