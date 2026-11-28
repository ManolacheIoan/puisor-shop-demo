import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/util";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/cos/", "/checkout/", "/comanda-confirmata/", "/cont/", "/favorite/", "/cautare/"] }], sitemap: `${SITE_URL}/sitemap.xml` };
}
