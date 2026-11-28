import { produse, type Produs } from "@/content/products";
import { categorii, livrare, varste, type CatSlug } from "@/content/site";

export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const img = (name: string, w: 400 | 800 = 800) => `${BASE}/images/${name}-${w}.webp`;
export const srcSet = (name: string) => `${BASE}/images/${name}-400.webp 400w, ${BASE}/images/${name}-800.webp 800w`;
export const wideSrcSet = (name: string) => `${BASE}/images/${name}-w828.webp 828w, ${BASE}/images/${name}-w1600.webp 1600w`;

const nf = new Intl.NumberFormat("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 49 → „49,00 lei” */
export const lei = (n: number) => `${nf.format(n)} lei`;
/** varianta scurtă pentru carduri: 49 → „49 lei”, 14,99 → „14,99 lei” */
export const leiS = (n: number) => (Number.isInteger(n) ? `${n} lei` : lei(n));

export const prodUrl = (p: Pick<Produs, "slug">) => `/produs/${p.slug}/`;
export const catUrl = (c: CatSlug) => `/categorie/${c}/`;
export const getProdus = (slug: string) => produse.find((p) => p.slug === slug);
export const getCat = (slug: CatSlug) => categorii.find((c) => c.slug === slug)!;
export const reducere = (p: Produs) => (p.pretVechi ? Math.round((1 - p.pret / p.pretVechi) * 100) : 0);
export const varstaText = (p: Produs) => {
  const v = varste.filter((x) => p.varsta.includes(x.id));
  if (v.length === varste.length) return "Toate vârstele";
  const first = v[0].nume.split("–")[0], last = v[v.length - 1].nume;
  return v.length === 1 ? v[0].nume : `${first}${last.includes("ani") && !v[0].nume.includes("ani") ? " luni" : ""} – ${last}`;
};
/** elimină diacriticele pentru căutare */
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export const cauta = (q: string) => {
  const t = norm(q).split(/\s+/).filter(Boolean);
  if (!t.length) return [];
  return produse.filter((p) => { const h = norm(`${p.nume} ${p.tip} ${getCat(p.cat).nume} ${p.descriere}`); return t.every((w) => h.includes(w)); })
    .sort((a, b) => Number(norm(b.nume).includes(t[0])) - Number(norm(a.nume).includes(t[0])) || b.popularitate - a.popularitate);
};

export function totaluri(subtotal: number, cadouri: number, cuponPct: number, metoda?: string) {
  const discount = Math.round(subtotal * cuponPct) / 100;
  const dupa = subtotal - discount + cadouri;
  const m = livrare.metode.find((x) => x.id === metoda) ?? livrare.metode[0];
  const transport = subtotal === 0 || dupa >= livrare.pragGratuit ? 0 : m.pret;
  return { discount, transport, total: Math.round((dupa + transport) * 100) / 100, lipsa: Math.max(0, livrare.pragGratuit - dupa), dupa };
}

export const og = (title: string, description: string, url: string, image = "og.jpg", alt = "Puișor — magazin demonstrativ pentru cei mici") => ({
  type: "website" as const, locale: "ro_RO", siteName: "Puișor (demo)", title, description, url,
  images: [{ url: image, width: 1200, height: 630, alt }],
});
