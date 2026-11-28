import type { Metadata } from "next";
import { Crumbs } from "@/components/Crumbs";
import { FavoritesView } from "@/components/Checkout";
export const metadata: Metadata = { title: "Favorite", description: "Produsele tale preferate, salvate în acest browser.", alternates: { canonical: "favorite/" }, robots: { index: false } };
export default function Page() {
  return (<><Crumbs items={[["/favorite/", "Favorite"]]} />
    <div className="wrap"><h1 className="h-display mb-8 text-[2.2rem] md:text-5xl">Favorite</h1><FavoritesView /></div></>);
}
