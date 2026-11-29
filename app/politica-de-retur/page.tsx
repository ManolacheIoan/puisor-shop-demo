import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
export const metadata: Metadata = { title: "Politica de retur", description: "Politica de retur — text exemplu pentru magazinul demonstrativ Puișor.", alternates: { canonical: "politica-de-retur/" } };
export default function Page() {
  return (<Legal title="Politica de retur" path="/politica-de-retur/">
<p>Vrei să returnezi ceva? Nicio problemă.</p>
<h2>Termen</h2><p>Ai 14 zile calendaristice de la primirea coletului să ne anunți că vrei să returnezi un produs.</p>
<h2>Condiții</h2><ul><li>produsul este nefolosit, nespălat și are etichetele;</li><li>din motive de igienă, jucăriile de dentiție desigilate nu se pot returna [de verificat];</li><li>cardurile cadou nu se pot returna după ce codul a fost folosit.</li></ul>
<h2>Cum faci returul</h2><p>Ne scrii la comenzi@exemplu.ro cu numărul rezervării sau treci direct pe la magazinul din Tecuci, cu bonul [exemplu].</p>
<h2>Banii înapoi</h2><p>Returnăm contravaloarea produselor în cel mult 14 zile de la primirea returului. Costul transportului de retur este suportat de client [de verificat].</p>
  </Legal>);
}
