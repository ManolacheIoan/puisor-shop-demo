import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { Checkout } from "@/components/Checkout";
export const metadata: Metadata = { title: "Rezervă produsele", description: "Rezervare demonstrativă în 3 pași, cu ridicare din magazinul din Tecuci. Nicio dată nu se trimite.", alternates: { canonical: "checkout/" }, robots: { index: false } };
export default function Page() {
  return (<><Crumbs items={[["/checkout/", "Rezervă produsele"]]} />
    <div className="wrap"><h1 className="h-display mb-8 text-[2.2rem] md:text-5xl">Rezervă produsele</h1><Checkout /></div></>);
}
