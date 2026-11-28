import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { Orders } from "@/components/Forms";
export const metadata: Metadata = { title: "Comenzile mele", description: "Istoricul comenzilor (exemple, demo).", robots: { index: false }, alternates: { canonical: "cont/comenzi/" } };
export default function Page() {
  return (<><Crumbs items={[["/cont/", "Contul meu"], ["/cont/comenzi/", "Comenzile mele"]]} /><div className="wrap max-w-3xl"><h1 className="h-display mb-2 text-[2.2rem] md:text-5xl">Comenzile mele</h1><p className="mb-8 text-muted">Comenzi-exemplu, pentru a arăta cum ar arăta pagina.</p><Orders /></div></>);
}
