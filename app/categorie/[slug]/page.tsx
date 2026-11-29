import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categorii, type CatSlug } from "@/content/site";
import { Browser } from "@/components/Browser";
import { Crumbs } from "@/components/Crumbs";
import { catUrl, og } from "@/lib/util";

export const dynamicParams = false;
export const generateStaticParams = () => categorii.map((c) => ({ slug: c.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const c = categorii.find((x) => x.slug === slug)!;
  const d = `${c.descriere} Prețuri orientative, rezervare online cu ridicare din Tecuci, ambalare cadou. Magazin demonstrativ.`;
  return { title: c.nume, description: d, alternates: { canonical: catUrl(c.slug).slice(1) }, openGraph: og(c.nume, d, catUrl(c.slug).slice(1)) };
}
export default async function Page({ params }: P) {
  const { slug } = await params; const c = categorii.find((x) => x.slug === slug); if (!c) notFound();
  return (<><Crumbs items={[["/categorii/", "Categorii"], [catUrl(c.slug), c.nume]]} />
    <Browser cat={c.slug as CatSlug} title={c.nume} intro={c.descriere} /></>);
}
