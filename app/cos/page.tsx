import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { CartPage } from "@/components/Checkout";
export const metadata: Metadata = { title: "Coșul meu", description: "Coșul tău de cumpărături Puișor (demo).", alternates: { canonical: "cos/" }, robots: { index: false } };
export default function Page() {
  return (<><Crumbs items={[["/cos/", "Coșul meu"]]} />
    <div className="wrap"><h1 className="h-display mb-8 text-[2.2rem] md:text-5xl">Coșul meu</h1><CartPage /></div></>);
}
