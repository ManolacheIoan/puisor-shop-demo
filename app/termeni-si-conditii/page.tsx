import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Termeni și condiții", description: "Termeni și condiții — text exemplu pentru magazinul demonstrativ Puișor.", alternates: { canonical: "termeni-si-conditii/" } };
export default function Page() {
  return (<Legal title="Termeni și condiții" path="/termeni-si-conditii/">
<p>Acest site este un magazin demonstrativ realizat de Manotek pentru o firmă fictivă, „Puișor”. Rezervările făcute nu sunt reale și nu se încasează bani.</p>
<h2>1. Vânzătorul</h2><p>[Denumire firmă, CUI, nr. Registrul Comerțului, sediu] — de completat pentru un magazin real.</p>
<h2>2. Rezervări</h2><p>Rezervarea se consideră confirmată după ce te contactăm telefonic sau pe e-mail. Produsele rezervate se păstrează 3 zile de la data aleasă [exemplu]. Ne rezervăm dreptul de a anula comenzile pentru produse care nu mai sunt pe stoc, cu returnarea integrală a sumelor plătite.</p>
<h2>3. Prețuri și plată</h2><p>Prețurile sunt în lei și includ TVA [de verificat]. Plata se face în magazin, la ridicare, numerar sau cu cardul.</p>
<h2>4. Ridicare</h2><p>Produsele se ridică din magazinul din Tecuci, în programul afișat. Momentan nu livrăm acasă.</p>
<h2>5. Dreptul de retragere</h2><p>Ai dreptul să te retragi din contract în 14 zile, fără motiv, conform OUG 34/2014. Detalii în Politica de retur.</p>
<h2>6. Soluționarea litigiilor</h2><p>Poți apela la ANPC (anpc.ro) sau la platforma europeană SOL (ec.europa.eu/consumers/odr).</p>
  </Legal>);
}
