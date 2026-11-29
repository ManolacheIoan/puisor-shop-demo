import type { Metadata } from "next";
import { AtSign, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Crumbs } from "@/components/Crumbs";
import { ContactForm } from "@/components/Forms";
import { site } from "@/content/site";
import { og } from "@/lib/util";
const t = "Contact", d = "Scrie-ne pentru întrebări despre produse, mărimi, cadouri sau rezervări. Magazin demonstrativ.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "contact/" }, openGraph: og(t, d, "contact/") };
export default function Page() {
  return (<><Crumbs items={[["/contact/", t]]} />
    <div className="wrap grid gap-10 md:grid-cols-2">
      <div>
        <h1 className="h-display text-[2.4rem] md:text-5xl">Hai să vorbim</h1>
        <p className="mt-4 text-lg text-ciocolata-2">Ai o întrebare despre mărimi, un cadou sau o rezervare? Scrie-ne, îți răspundem cu drag.</p>
        <ul className="mt-8 space-y-4 font-bold">
          {[[Phone, site.telefon], [Mail, site.email], [AtSign, site.instagram], [MapPin, site.adresa.replace(" [exemplu]", "")], [Clock, site.program]].map(([I, x]) => { const Icon = I as typeof Phone; return (
            <li key={x as string} className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-cer-l"><Icon className="h-5 w-5" aria-hidden="true" /></span>{x as string}</li>); })}
        </ul>
        <p className="mt-6 text-sm font-semibold text-muted">Date de contact fictive (placeholder).</p>
      </div>
      <ContactForm />
    </div></>);
}
