import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { impreuna, produse } from "@/content/products";
import { Crumbs } from "@/components/Crumbs";
import { Gallery, ProductInfo, Together } from "@/components/ProductPage";
import { Grid } from "@/components/ProductCard";
import { SectionHead } from "@/components/Home";
import { SITE_URL, catUrl, getCat, getProdus, img, leiS, og, prodUrl } from "@/lib/util";
import fs from "node:fs";

export const dynamicParams = false;
export const generateStaticParams = () => produse.map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };
const ogImg = (slug: string) => (fs.existsSync(`public/og/${slug}.jpg`) ? `og/${slug}.jpg` : "og.jpg");

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getProdus((await params).slug)!;
  const t = `${p.nume} — ${leiS(p.pret)}`;
  const d = `${p.descriere.replace(/\s?\[[^\]]+\]/g, "")} Vârstă recomandată: ${p.varsta.length > 4 ? "toate vârstele" : getCat(p.cat).scurt.toLowerCase()}. Rezervi online, ridici din Tecuci. Produs-exemplu, magazin demonstrativ.`.slice(0, 160);
  return { title: t, description: d, alternates: { canonical: prodUrl(p).slice(1) }, openGraph: og(t, d, prodUrl(p).slice(1), ogImg(p.slug), p.nume) };
}

export default async function Page({ params }: P) {
  const p = getProdus((await params).slug); if (!p) notFound();
  const c = getCat(p.cat);
  const similare = produse.filter((x) => x.cat === p.cat && x.slug !== p.slug).sort((a, b) => Number(b.tip === p.tip) - Number(a.tip === p.tip) || b.popularitate - a.popularitate).slice(0, 4);
  const imp = (impreuna[p.slug]?.map(getProdus).filter(Boolean) as typeof produse) ?? [];
  const together = imp.length ? imp : produse.filter((x) => x.cat !== p.cat && !x.marimi && x.varsta.some((v) => p.varsta.includes(v)) && x.tip !== "Carduri cadou").sort((a, b) => b.popularitate - a.popularitate).slice(0, 2);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.nume, description: p.descriere.replace(/\s?\[[^\]]+\]/g, ""), sku: p.slug, category: c.nume,
    image: p.poze.filter((x) => !x.startsWith("art:")).map((x) => SITE_URL + img(x).replace(process.env.NEXT_PUBLIC_BASE_PATH ?? "", "")),
    brand: { "@type": "Brand", name: "Puișor (demo)" },
    offers: { "@type": "Offer", url: SITE_URL + prodUrl(p), priceCurrency: "RON", price: p.pret.toFixed(2), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", seller: { "@type": "Organization", name: "Puișor (firmă fictivă)" } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Crumbs items={[[catUrl(c.slug), c.nume], [prodUrl(p), p.nume]]} />
      <div className="wrap grid gap-8 md:grid-cols-2 lg:gap-14">
        <Gallery p={p} />
        <ProductInfo p={p} />
      </div>
      {together.length > 0 && <Together p={p} items={together} />}
      <section className="wrap py-12" aria-labelledby="sim-t">
        <SectionHead title="Produse asemănătoare" id="sim-t" link={[catUrl(c.slug), `Toate din ${c.scurt}`]} />
        <Grid items={similare} />
      </section>
    </>
  );
}
