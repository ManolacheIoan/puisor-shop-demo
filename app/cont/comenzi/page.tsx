import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { Orders } from "@/components/Forms";
export const metadata: Metadata = { title: "Rezervările mele", description: "Istoricul rezervărilor (exemple, demo).", robots: { index: false }, alternates: { canonical: "cont/comenzi/" } };
export default function Page() {
  return (<><Crumbs items={[["/cont/", "Contul meu"], ["/cont/comenzi/", "Rezervările mele"]]} /><div className="wrap max-w-3xl"><h1 className="h-display mb-2 text-[2.2rem] md:text-5xl">Rezervările mele</h1><p className="mb-8 text-muted">Comenzi-exemplu, pentru a arăta cum ar arăta pagina.</p><Orders /></div></>);
}
