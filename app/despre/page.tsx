import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Leaf, Gift } from "lucide-react";
import { Crumbs } from "@/components/Crumbs";
import { Photo } from "@/components/Photo";
import { Cloud, Star } from "@/components/Art";
import { og } from "@/lib/util";
const t = "Despre noi", d = "Puișor e un mic magazin (fictiv) din Tecuci pentru bebeluși și copii: lucruri alese cu grijă, ambalate frumos.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "despre/" }, openGraph: og(t, d, "despre/") };
export default function Page() {
  return (<><Crumbs items={[["/despre/", t]]} />
    <div className="wrap">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">Povestea noastră <span className="tbd">exemplu</span></p>
          <h1 className="h-display mt-2 text-[2.4rem] md:text-5xl">Un magazin mic, făcut cu grijă</h1>
          <p className="mt-5 text-lg text-ciocolata-2">Puișor a pornit dintr-o întrebare simplă: unde găsești lucruri frumoase pentru cei mici, fără să cauți prin sute de pagini? Așa că am ales noi, puține și bune: jucării care țin, hăinuțe moi și cărți de citit seara.</p>
          <p className="mt-4 text-lg text-ciocolata-2">Suntem în Tecuci, unde ne poți vizita oricând. Rezervi online ce îți place, iar noi pregătim totul, ambalat cu grijă, ca și cum l-am dărui cuiva drag.</p>
          <p className="mt-4 rounded-2xl bg-unt-l p-4 text-sm font-bold">Puișor este o firmă fictivă. Magazinul este un exemplu de portofoliu realizat de Manotek.</p>
        </div>
        <div className="relative"><Photo name="camera1" wide alt="Pătuț alb cu lenjerie roz pal într-o cameră luminoasă" sizes="(min-width:768px) 50vw, 100vw" className="aspect-[4/3] rounded-[2.5rem]" />
          <Cloud className="float-slow absolute -top-6 right-6 w-24" /><Star className="absolute -bottom-4 left-6 w-10" /></div>
      </div>
      <ul className="mt-16 grid gap-4 md:grid-cols-3">
        {[[Heart, "Alese cu grijă", "Fiecare produs e ales pentru că ne-ar plăcea să-l dăruim și noi."], [Leaf, "Simple și frumoase", "Culori calde, forme blânde, lucruri care se potrivesc în orice casă."], [Gift, "Gata de dăruit", "Ambalăm cadou și scriem felicitarea de mână, cu mesajul tău."]].map(([I, h, p]) => { const Icon = I as typeof Heart; return (
          <li key={h as string} className="card p-6"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-piersica-l"><Icon className="h-6 w-6" aria-hidden="true" /></span><h2 className="h-display mt-4 text-xl">{h as string}</h2><p className="mt-2 text-ciocolata-2">{p as string}</p></li>); })}
      </ul>
      <div className="mt-12 text-center"><Link href="/produse/" className="btn btn-primary">Descoperă colecția</Link></div>
    </div></>);
}
