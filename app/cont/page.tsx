import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { LoginForm } from "@/components/Forms";
export const metadata: Metadata = { title: "Autentificare", description: "Intră în contul Puișor (doar vizual, demo).", robots: { index: false }, alternates: { canonical: "cont/" } };
export default function Page() {
  return (<><Crumbs items={[["/cont/", "Contul meu"]]} /><div className="wrap"><h1 className="h-display mb-2 text-center text-[2.2rem] md:text-5xl">Bine ai revenit</h1><p className="mb-8 text-center text-muted">Pagină doar vizuală — nu există conturi reale.</p><LoginForm /></div></>);
}
