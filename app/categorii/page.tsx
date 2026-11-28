import type { Metadata } from "next";
import { CatCircles } from "@/components/CatCircles";
import { Crumbs } from "@/components/Crumbs";
import { og } from "@/lib/util";
const t = "Categorii", d = "Bebeluși, haine pentru copii, jucării, cărți, camera copilului și cadouri — toate categoriile Puișor.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "categorii/" }, openGraph: og(t, d, "categorii/") };
export default function Page() {
  return (<><Crumbs items={[["/categorii/", t]]} />
    <div className="wrap"><h1 className="h-display text-[2.2rem] md:text-5xl">Categorii</h1>
      <div className="mt-8"><CatCircles big /></div></div></>);
}
