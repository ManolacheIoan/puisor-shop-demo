import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Termeni și condiții", description: "Termeni și condiții — text exemplu pentru magazinul demonstrativ Puișor.", alternates: { canonical: "termeni-si-conditii/" } };
export default function Page() {
  return (<Legal title="Termeni și condiții" path="/termeni-si-conditii/">
<p>Acest site este un magazin demonstrativ realizat de Manotek pentru o firmă fictivă, „Puișor”. Comenzile plasate nu sunt reale, nu se încasează bani și nu se livrează produse.</p>
<h2>1. Vânzătorul</h2><p>[Denumire firmă, CUI, nr. Registrul Comerțului, sediu] — de completat pentru un magazin real.</p>
<h2>2. Comenzi</h2><p>Comanda se consideră încheiată după confirmarea primită pe e-mail. Ne rezervăm dreptul de a anula comenzile pentru produse care nu mai sunt pe stoc, cu returnarea integrală a sumelor plătite.</p>
<h2>3. Prețuri și plată</h2><p>Prețurile sunt în lei și includ TVA [de verificat]. Plata se face cu cardul sau ramburs, la livrare.</p>
<h2>4. Livrare</h2><p>Livrăm în toată România prin curier sau easybox, în 1–3 zile lucrătoare [exemplu].</p>
<h2>5. Dreptul de retragere</h2><p>Ai dreptul să te retragi din contract în 14 zile, fără motiv, conform OUG 34/2014. Detalii în Politica de retur.</p>
<h2>6. Soluționarea litigiilor</h2><p>Poți apela la ANPC (anpc.ro) sau la platforma europeană SOL (ec.europa.eu/consumers/odr).</p>
  </Legal>);
}
