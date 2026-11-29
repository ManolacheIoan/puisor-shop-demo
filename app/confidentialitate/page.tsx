import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Politica de confidențialitate", description: "Politica de confidențialitate — text exemplu pentru magazinul demonstrativ Puișor.", alternates: { canonical: "confidentialitate/" } };
export default function Page() {
  return (<Legal title="Politica de confidențialitate" path="/confidentialitate/">
<p>Acest magazin demonstrativ nu colectează și nu trimite nicio dată personală. Coșul și favoritele se păstrează doar în browserul tău (localStorage).</p>
<h2>Ce date am prelucra într-un magazin real</h2><ul><li>nume, telefon, și e-mail, pentru confirmarea rezervării;</li><li>istoricul rezervărilor, pentru garanție și retur;</li><li>e-mailul, pentru newsletter, doar cu acordul tău.</li></ul>
<h2>Temei legal</h2><p>Executarea contractului, obligații legale și consimțământ (GDPR, Regulamentul UE 2016/679).</p>
<h2>Drepturile tale</h2><p>Acces, rectificare, ștergere, restricționare, portabilitate, opoziție și plângere la ANSPDCP.</p>
<h2>Contact</h2><p>comenzi@exemplu.ro (placeholder).</p>
  </Legal>);
}
