import type { MetadataRoute } from "next";
import { produse } from "@/content/products";
import { categorii } from "@/content/site";
import { SITE_URL } from "@/lib/util";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "produse/", "categorii/", "despre/", "contact/", "intrebari-frecvente/", "termeni-si-conditii/", "confidentialitate/", "cookies/", "politica-de-retur/"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}/${p}`, changeFrequency: "weekly" as const, priority: p ? 0.6 : 1 })),
    ...categorii.map((c) => ({ url: `${SITE_URL}/categorie/${c.slug}/`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...produse.map((p) => ({ url: `${SITE_URL}/produs/${p.slug}/`, lastModified: p.adaugat, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
