// Generează app/apple-icon.png, public/og.jpg și public/og/<slug>.jpg (Open Graph 1200×630 cu poza produsului).
import sharp from "sharp";
import fs from "node:fs";
import { produse } from "../content/products.ts";
await sharp(fs.readFileSync("app/icon.svg"), { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");
const chick = fs.readFileSync("app/icon.svg", "utf8").replace(/<svg[^>]*>/, "").replace("</svg>", "");
const band = `<rect width="1200" height="44" fill="#3d2c2a"/><text x="600" y="29" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#fff8f0">MAGAZIN DEMONSTRATIV REALIZAT DE MANOTEK — FIRMĂ FICTIVĂ</text>`;
const logo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g transform="scale(1.1)">${chick}</g><text x="84" y="50" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="42" font-weight="700" fill="#3d2c2a">Puișor</text></g>`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const main = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fff8f0"/><circle cx="80" cy="560" r="180" fill="#fde3d8"/>${band}${logo(70, 120)}
<text x="70" y="300" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="64" font-weight="700" fill="#3d2c2a">Lucruri mici</text><text x="70" y="380" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="64" font-weight="700" fill="#3d2c2a">pentru bucurii mari</text>
<text x="70" y="450" font-family="Arial, sans-serif" font-size="28" fill="#6b5550">Jucării, hăinuțe și cadouri pentru cei mici</text></svg>`;
const hero = await sharp("public/images/camera2-800.webp").resize(520, 520).composite([{ input: Buffer.from(`<svg width="520" height="520"><circle cx="260" cy="260" r="260"/></svg>`), blend: "dest-in" }]).png().toBuffer();
await sharp(Buffer.from(main)).composite([{ input: hero, left: 640, top: 80 }]).jpeg({ quality: 84 }).toFile("public/og.jpg");
fs.mkdirSync("public/og", { recursive: true });
for (const p of produse) {
  const ph = p.poze.find((x) => !x.startsWith("art:")); if (!ph) continue;
  const img = await sharp(`public/images/${ph}-800.webp`).resize(500, 500).composite([{ input: Buffer.from(`<svg width="500" height="500"><rect width="500" height="500" rx="60"/></svg>`), blend: "dest-in" }]).png().toBuffer();
  const words = p.nume.split(" "); const lines = [""]; for (const w of words) { if ((lines.at(-1) + " " + w).length > 20) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + " " + w).trim(); }
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fff8f0"/><circle cx="1150" cy="600" r="200" fill="#e3eff8"/>${band}${logo(60, 90, .85)}
${lines.map((l, i) => `<text x="60" y="${250 + i * 66}" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="56" font-weight="700" fill="#3d2c2a">${esc(l)}</text>`).join("")}
<text x="60" y="${270 + lines.length * 66}" font-family="Arial, sans-serif" font-size="44" font-weight="700" fill="#a8432a">${p.pret} lei</text><text x="60" y="580" font-family="Arial, sans-serif" font-size="20" fill="#6b5550">Produs-exemplu · foto stock Unsplash</text></svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: img, left: 640, top: 85 }]).jpeg({ quality: 80 }).toFile(`public/og/${p.slug}.jpg`);
}
console.log("ok");
