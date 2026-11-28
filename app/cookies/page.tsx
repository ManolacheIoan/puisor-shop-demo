import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Politica de cookies", description: "Politica de cookies — text exemplu pentru magazinul demonstrativ Puișor.", alternates: { canonical: "cookies/" } };
export default function Page() {
  return (<Legal title="Politica de cookies" path="/cookies/">
<p>Site-ul demonstrativ nu folosește cookie-uri de urmărire sau de marketing.</p>
<h2>Stocare locală</h2><p>Folosim localStorage în browserul tău doar pentru a păstra coșul, favoritele și codul de reducere aplicat. Le poți șterge oricând din setările browserului.</p>
<h2>Într-un magazin real</h2><p>Ar fi nevoie de un banner de consimțământ și de o listă completă a cookie-urilor folosite (analiză, plăți etc.).</p>
  </Legal>);
}
