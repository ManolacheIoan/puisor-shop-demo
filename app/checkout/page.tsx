import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { Checkout } from "@/components/Checkout";
export const metadata: Metadata = { title: "Finalizează comanda", description: "Checkout demonstrativ în 3 pași. Nicio dată nu se trimite.", alternates: { canonical: "checkout/" }, robots: { index: false } };
export default function Page() {
  return (<><Crumbs items={[["/checkout/", "Finalizează comanda"]]} />
    <div className="wrap"><h1 className="h-display mb-8 text-[2.2rem] md:text-5xl">Finalizează comanda</h1><Checkout /></div></>);
}
