import type { Metadata } from "next";
import { Browser } from "@/components/Browser";
import { Crumbs } from "@/components/Crumbs";
export const metadata: Metadata = { title: "Căutare", description: "Caută în catalogul Puișor.", robots: { index: false }, alternates: { canonical: "cautare/" } };
export default function Page() { return <><Crumbs items={[["/cautare/", "Căutare"]]} /><Browser title="Căutare" /></>; }
