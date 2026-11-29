import Link from "next/link";
import { AtSign, Mail, Phone, MapPin } from "lucide-react";
import { categorii, site } from "@/content/site";
import { catUrl } from "@/lib/util";
import { Chick } from "./Logo";
import { Cloud } from "./Art";

const col = (t: string, links: [string, string][]) => (
  <div>
    <h2 className="font-display text-lg font-semibold">{t}</h2>
    <ul className="mt-3 space-y-1.5">{links.map(([h, l]) => <li key={h}><Link href={h} className="font-semibold text-ciocolata-2 hover:text-ciocolata hover:underline">{l}</Link></li>)}</ul>
  </div>
);

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-lapte-2 pb-24 pt-14 md:pb-10">
      <Cloud className="absolute -top-2 right-[8%] w-28 opacity-80" />
      <div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2"><Chick className="h-12 w-12" /><span className="h-display text-3xl">Puișor</span></p>
          <p className="mt-3 max-w-xs font-semibold text-ciocolata-2">„{site.slogan}”</p>
          <ul className="mt-5 space-y-2 text-[15px] font-semibold">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />{site.adresa.replace(" [exemplu]", "")} <span className="tbd">exemplu</span></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" aria-hidden="true" />{site.telefon}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" aria-hidden="true" />{site.email}</li>
            <li className="flex items-center gap-2"><AtSign className="h-4 w-4" aria-hidden="true" />{site.instagram}</li>
          </ul>
        </div>
        {col("Magazin", [...categorii.map((c) => [catUrl(c.slug), c.scurt] as [string, string]), ["/produse/?reduceri=1", "Reduceri"]])}
        {col("Ajutor", [["/intrebari-frecvente/", "Întrebări frecvente"], ["/politica-de-retur/", "Politica de retur"], ["/contact/", "Contact"], ["/cont/comenzi/", "Rezervările mele"], ["/despre/", "Despre noi"]])}
        {col("Legal", [["/termeni-si-conditii/", "Termeni și condiții"], ["/confidentialitate/", "Confidențialitate"], ["/cookies/", "Cookies"]])}
      </div>
      <div className="wrap mt-10 flex flex-col gap-4 border-t border-linie pt-6 text-sm font-semibold text-ciocolata-2 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Puișor <span className="tbd">firmă fictivă</span> · {site.demo}</p>
        <div className="flex flex-wrap gap-3">
          <a href="https://anpc.ro" target="_blank" rel="noopener noreferrer" className="rounded-xl border-2 border-linie bg-white px-3 py-2 font-extrabold hover:border-ciocolata">ANPC<span className="sr-only"> (se deschide într-o filă nouă)</span></a>
          <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="rounded-xl border-2 border-linie bg-white px-3 py-2 font-extrabold hover:border-ciocolata">SOL — soluționarea online a litigiilor<span className="sr-only"> (se deschide într-o filă nouă)</span></a>
        </div>
      </div>
    </footer>
  );
}
