import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Crumbs } from "@/components/Crumbs";
import { faq } from "@/content/site";
import { og } from "@/lib/util";
const t = "Întrebări frecvente", d = "Răspunsuri despre rezervare, retur, mărimi și cadouri la Puișor (demo).";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "intrebari-frecvente/" }, openGraph: og(t, d, "intrebari-frecvente/") };
const tbd = (s: string) => s.includes("[exemplu]") ? <>{s.replace(" [exemplu]", "")} <span className="tbd">exemplu</span></> : s;
export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.flatMap((g) => g.intrebari.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(" [exemplu]", "") } }))) };
  return (<><Crumbs items={[["/intrebari-frecvente/", t]]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <div className="wrap max-w-3xl">
      <h1 className="h-display text-[2.2rem] md:text-5xl">{t}</h1>
      {faq.map((g) => (
        <section key={g.grup} className="mt-10" aria-labelledby={`g-${g.grup}`}>
          <h2 id={`g-${g.grup}`} className="h-display text-2xl">{g.grup}</h2>
          <div className="mt-4 space-y-3">
            {g.intrebari.map(([q, a]) => (
              <details key={q} className="card group p-0">
                <summary className="flex items-center justify-between gap-4 rounded-[1.75rem] px-5 py-4 font-extrabold">{q}<ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" aria-hidden="true" /></summary>
                <p className="px-5 pb-5 text-ciocolata-2">{tbd(a)}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-10 text-ciocolata-2">Nu ai găsit răspunsul? <Link href="/contact/" className="font-extrabold underline">Scrie-ne</Link>.</p>
    </div></>);
}
