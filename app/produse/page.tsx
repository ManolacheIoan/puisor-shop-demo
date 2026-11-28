import type { Metadata } from "next";
import { Browser } from "@/components/Browser";
import { Crumbs } from "@/components/Crumbs";
import { og } from "@/lib/util";
const t = "Toată colecția", d = "Toate produsele Puișor: jucării, haine, cărți, camera copilului și cadouri. Filtrează după vârstă, preț, mărime și culoare.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "produse/" }, openGraph: og(t, d, "produse/") };
export default function Page() { return <><Crumbs items={[["/produse/", t]]} /><Browser title={t} /></>; }
