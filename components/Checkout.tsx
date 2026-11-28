"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { AlertTriangle, ArrowLeft, ArrowRight, Box, CreditCard, Lock, Truck, Wallet, Check } from "lucide-react";
import { cupoane, livrare } from "@/content/site";
import { useCartSums, useHydrated, useShop } from "@/lib/store";
import { lei, totaluri } from "@/lib/util";
import { CartLines, Coupon, EmptyCart, FreeShipBar, Summary } from "./Cart";
import { Photo } from "./Photo";
import { getProdus } from "@/lib/util";
import { Grid } from "./ProductCard";

export function CartPage() {
  const h = useHydrated();
  const { cos, subtotal, cadouri } = useCartSums();
  const cupon = useShop((s) => s.cupon);
  const t = totaluri(subtotal, cadouri, cupon ? cupoane[cupon] : 0);
  if (!h) return <div className="min-h-[40vh]" />;
  if (!cos.length) return <div className="card mx-auto max-w-xl"><EmptyCart /></div>;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="card px-5 py-2 md:px-7"><CartLines /></div>
      <aside className="space-y-4 lg:sticky lg:top-44 lg:self-start" aria-label="Sumar comandă">
        <FreeShipBar dupa={t.dupa} />
        <div className="card space-y-5 p-6">
          <Coupon />
          <Summary />
          <Link href="/checkout/" className="btn btn-terra w-full">Finalizează comanda<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          <Link href="/produse/" className="btn btn-soft w-full">Continuă cumpărăturile</Link>
        </div>
      </aside>
    </div>
  );
}

type Date_ = { nume: string; telefon: string; email: string; judet: string; oras: string; adresa: string; note: string };
const JUDETE = ["Alba", "Arad", "Argeș", "Bacău", "Bihor", "Bistrița-Năsăud", "Botoșani", "Brașov", "Brăila", "București", "Buzău", "Caraș-Severin", "Călărași", "Cluj", "Constanța", "Covasna", "Dâmbovița", "Dolj", "Galați", "Giurgiu", "Gorj", "Harghita", "Hunedoara", "Ialomița", "Iași", "Ilfov", "Maramureș", "Mehedinți", "Mureș", "Neamț", "Olt", "Prahova", "Satu Mare", "Sălaj", "Sibiu", "Suceava", "Teleorman", "Timiș", "Tulcea", "Vaslui", "Vâlcea", "Vrancea"];

function Field({ label, name, err, children }: { label: string; name: string; err?: string; children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>> }) {
  return (
    <label className="field" htmlFor={`f-${name}`}>
      <span>{label}</span>{children}
      {err && <p id={`e-${name}`} className="err">{err}</p>}
    </label>
  );
}

const newOrderNr = () => `PS-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
const TEST_CARD = "4242 4242 4242 4242";

export function Checkout() {
  const h = useHydrated();
  const router = useRouter();
  const { cos, subtotal, cadouri } = useCartSums();
  const { cupon, goleste } = useShop();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Date_>({ nume: "", telefon: "", email: "", judet: "", oras: "", adresa: "", note: "" });
  const [metoda, setMetoda] = useState("curier");
  const [plata, setPlata] = useState<"card" | "ramburs">("card");
  const [card, setCard] = useState({ nr: "", exp: "", cvc: "", nume: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  useEffect(() => { document.getElementById("pas-t")?.focus(); }, [step]);
  if (!h) return <div className="min-h-[50vh]" />;
  if (!cos.length && !sending) return <div className="card mx-auto max-w-xl"><EmptyCart /></div>;
  const t = totaluri(subtotal, cadouri, cupon ? cupoane[cupon] : 0, metoda);

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (d.nume.trim().length < 3) e.nume = "Scrie numele complet.";
      if (!/^(\+?4?0)7\d{8}$/.test(d.telefon.replace(/[\s.-]/g, ""))) e.telefon = "Număr de mobil românesc, ex. 0722 123 456.";
      if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Adresă de e-mail validă, ex. nume@exemplu.ro.";
      if (!d.judet) e.judet = "Alege județul.";
      if (d.oras.trim().length < 2) e.oras = "Scrie localitatea.";
      if (d.adresa.trim().length < 5) e.adresa = "Scrie strada și numărul.";
    }
    if (step === 2 && plata === "card") {
      if (card.nr.replace(/\s/g, "") !== TEST_CARD.replace(/\s/g, "")) e.nr = `Demo: se acceptă doar cardul de test ${TEST_CARD}.`;
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.exp)) e.exp = "Format LL/AA, ex. 12/30.";
      if (!/^\d{3}$/.test(card.cvc)) e.cvc = "3 cifre, ex. 123.";
      if (card.nume.trim().length < 3) e.cnume = "Numele de pe card.";
    }
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) setTimeout(() => document.getElementById(`f-${first}`)?.focus(), 0);
    return !first;
  };
  const next = () => { if (!validate()) return; if (step < 2) setStep(step + 1); else place(); };
  const place = () => {
    setSending(true);
    const nr = newOrderNr();
    const linii = cos.map((l) => ({ ...l, nume: getProdus(l.slug)?.nume, pret: getProdus(l.slug)?.pret }));
    // Nimic nu se trimite nicăieri: comanda rămâne doar în acest browser (sessionStorage), pentru pagina de confirmare.
    sessionStorage.setItem("puisor-comanda", JSON.stringify({ nr, total: t.total, nume: d.nume.split(" ")[0], email: d.email, metoda, plata, linii }));
    setTimeout(() => { router.push("/comanda-confirmata/"); goleste(); }, 900);
  };
  const inp = (k: keyof Date_, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input id={`f-${k}`} name={k} className="input" value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} {...extra} />
  );
  const pasi = ["Date de livrare", "Metodă de livrare", "Plată"];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        <ol className="mb-6 grid grid-cols-3 gap-2" aria-label="Pașii comenzii">
          {pasi.map((p, i) => (
            <li key={p} aria-current={i === step ? "step" : undefined} className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-extrabold ${i === step ? "bg-ciocolata text-lapte" : i < step ? "bg-salvie-l" : "bg-white text-muted"}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${i === step ? "bg-lapte text-ciocolata" : "bg-white"}`}>{i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}</span>
              <span className="hidden sm:inline">{p}</span><span className="sr-only sm:hidden">{p}</span>
            </li>
          ))}
        </ol>
        <form noValidate className="card p-5 md:p-8" onSubmit={(e) => { e.preventDefault(); next(); }}>
          <h2 id="pas-t" tabIndex={-1} className="h-display mb-6 text-2xl outline-none">{step + 1}. {pasi[step]}</h2>
          <AnimatePresence mode="wait">
            <m.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: .22 }}>
              {step === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Field label="Nume și prenume" name="nume" err={err.nume}>{inp("nume", { autoComplete: "name" })}</Field></div>
                  <Field label="Telefon" name="telefon" err={err.telefon}>{inp("telefon", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "07XX XXX XXX" })}</Field>
                  <Field label="E-mail" name="email" err={err.email}>{inp("email", { type: "email", autoComplete: "email" })}</Field>
                  <label className="field" htmlFor="f-judet"><span>Județ</span>
                    <select id="f-judet" className="input" value={d.judet} onChange={(e) => setD({ ...d, judet: e.target.value })} aria-invalid={!!err.judet} aria-describedby={err.judet ? "e-judet" : undefined} autoComplete="address-level1">
                      <option value="">Alege județul</option>{JUDETE.map((j) => <option key={j}>{j}</option>)}
                    </select>{err.judet && <p id="e-judet" className="err">{err.judet}</p>}</label>
                  <Field label="Localitate" name="oras" err={err.oras}>{inp("oras", { autoComplete: "address-level2" })}</Field>
                  <div className="sm:col-span-2"><Field label="Adresă (stradă, număr, bloc, apartament)" name="adresa" err={err.adresa}>{inp("adresa", { autoComplete: "street-address" })}</Field></div>
                  <div className="sm:col-span-2"><Field label="Observații pentru curier (opțional)" name="note">{inp("note")}</Field></div>
                </div>
              )}
              {step === 1 && (
                <fieldset className="space-y-3"><legend className="sr-only">Metodă de livrare</legend>
                  {livrare.metode.map((x) => (
                    <label key={x.id} className={`flex cursor-pointer items-center gap-4 rounded-3xl border-2 p-4 transition ${metoda === x.id ? "border-ciocolata bg-lapte" : "border-linie hover:border-ciocolata-2"}`}>
                      <input type="radio" name="metoda" value={x.id} checked={metoda === x.id} onChange={() => setMetoda(x.id)} className="h-5 w-5 accent-[#3d2c2a]" />
                      {x.id === "curier" ? <Truck className="h-6 w-6" aria-hidden="true" /> : <Box className="h-6 w-6" aria-hidden="true" />}
                      <span className="flex-1"><span className="block font-extrabold">{x.nume} <span className="tbd">exemplu</span></span><span className="text-sm text-muted">{x.termen}</span></span>
                      <span className="num font-extrabold">{t.dupa >= livrare.pragGratuit ? "Gratuit" : lei(x.pret)}</span>
                    </label>
                  ))}
                </fieldset>
              )}
              {step === 2 && (
                <div className="space-y-5">
                  <fieldset className="grid gap-3 sm:grid-cols-2"><legend className="sr-only">Metodă de plată</legend>
                    {([["card", "Card online", CreditCard], ["ramburs", "Ramburs (plată la livrare)", Wallet]] as const).map(([v, l, I]) => (
                      <label key={v} className={`flex cursor-pointer items-center gap-3 rounded-3xl border-2 p-4 font-extrabold transition ${plata === v ? "border-ciocolata bg-lapte" : "border-linie hover:border-ciocolata-2"}`}>
                        <input type="radio" name="plata" checked={plata === v} onChange={() => setPlata(v)} className="h-5 w-5 accent-[#3d2c2a]" /><I className="h-5 w-5" aria-hidden="true" />{l}
                      </label>
                    ))}
                  </fieldset>
                  {plata === "card" ? (
                    <div className="space-y-4 rounded-3xl bg-unt-l p-5">
                      <p className="flex items-start gap-2 rounded-2xl bg-white p-3 text-sm font-extrabold text-terra" role="note"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />Demo — nu introduceți date reale. Se acceptă doar cardul de test {TEST_CARD}.</p>
                      <button type="button" className="btn btn-soft btn-sm" onClick={() => { setCard({ nr: TEST_CARD, exp: "12/30", cvc: "123", nume: d.nume || "Test Demo" }); setErr({}); }}>Completează cu date de test</button>
                      <Field label="Număr card (test)" name="nr" err={err.nr}>
                        <input id="f-nr" className="input num" inputMode="numeric" autoComplete="off" placeholder={TEST_CARD} value={card.nr} maxLength={19} aria-invalid={!!err.nr} aria-describedby={err.nr ? "e-nr" : undefined}
                          onChange={(e) => setCard({ ...card, nr: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim() })} />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Expiră (LL/AA)" name="exp" err={err.exp}><input id="f-exp" className="input num" inputMode="numeric" autoComplete="off" placeholder="12/30" value={card.exp} maxLength={5} aria-invalid={!!err.exp} aria-describedby={err.exp ? "e-exp" : undefined}
                          onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 4); setCard({ ...card, exp: v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v }); }} /></Field>
                        <Field label="CVC" name="cvc" err={err.cvc}><input id="f-cvc" className="input num" inputMode="numeric" autoComplete="off" placeholder="123" value={card.cvc} maxLength={3} aria-invalid={!!err.cvc} aria-describedby={err.cvc ? "e-cvc" : undefined}
                          onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 3) })} /></Field>
                      </div>
                      <Field label="Nume pe card" name="cnume" err={err.cnume}><input id="f-cnume" className="input" autoComplete="off" value={card.nume} aria-invalid={!!err.cnume} aria-describedby={err.cnume ? "e-cnume" : undefined} onChange={(e) => setCard({ ...card, nume: e.target.value })} /></Field>
                      <p className="flex items-center gap-2 text-xs font-bold text-muted"><Lock className="h-4 w-4" aria-hidden="true" />Datele nu se trimit nicăieri. Nu există procesator de plăți.</p>
                    </div>
                  ) : <p className="rounded-3xl bg-salvie-l p-5 font-semibold">Plătești curierului, cash sau cu cardul, la primirea coletului. <span className="tbd">exemplu</span></p>}
                </div>
              )}
            </m.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            {step > 0 ? <button type="button" className="btn btn-soft" onClick={() => setStep(step - 1)}><ArrowLeft className="h-5 w-5" aria-hidden="true" />Înapoi</button> : <Link href="/cos/" className="btn btn-soft"><ArrowLeft className="h-5 w-5" aria-hidden="true" />Înapoi la coș</Link>}
            <button type="submit" className="btn btn-terra" disabled={sending}>{step < 2 ? "Continuă" : sending ? "Se plasează…" : `Plasează comanda (demo) · ${lei(t.total)}`}{step < 2 && <ArrowRight className="h-5 w-5" aria-hidden="true" />}</button>
          </div>
        </form>
      </div>
      <aside className="card space-y-4 self-start p-6 lg:sticky lg:top-44" aria-label="Sumar comandă">
        <h2 className="h-display text-xl">Comanda ta</h2>
        <ul className="space-y-3">
          {cos.map((l) => { const p = getProdus(l.slug)!; return (
            <li key={l.key} className="flex items-center gap-3 text-sm">
              <span className="relative"><Photo name={p.poze[0]} alt="" sizes="56px" className="h-14 w-14 rounded-xl" /><span className="num absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-ciocolata px-1 text-xs font-extrabold text-lapte">{l.qty}</span></span>
              <span className="flex-1 font-bold leading-snug">{p.nume}{(l.marime || l.cadou) && <span className="block font-semibold text-muted">{[l.marime, l.cadou && "cadou"].filter(Boolean).join(" · ")}</span>}</span>
              <span className="num font-extrabold">{lei(p.pret * l.qty)}</span>
            </li>); })}
        </ul>
        <div className="border-t border-linie pt-4"><Summary metoda={step >= 1 ? metoda : undefined} /></div>
        {step === 0 && <Coupon />}
      </aside>
    </div>
  );
}

type Comanda = { nr: string; total: number; nume: string; email: string; metoda: string; plata: string; linii: { key: string; nume?: string; qty: number; pret?: number }[] };
export function Confirmation() {
  const [c, setC] = useState<Comanda | null | undefined>(undefined);
  useEffect(() => { const s = sessionStorage.getItem("puisor-comanda"); queueMicrotask(() => setC(s ? JSON.parse(s) : null)); }, []);
  if (c === undefined) return <div className="min-h-[50vh]" />;
  if (!c) return (
    <div className="card mx-auto max-w-xl p-10 text-center"><h1 className="h-display text-3xl">Nicio comandă de afișat</h1><p className="mt-3 text-muted">Pagina apare după ce plasezi o comandă demo.</p><Link href="/produse/" className="btn btn-primary mt-6">Descoperă colecția</Link></div>
  );
  return (
    <div className="card relative mx-auto max-w-2xl overflow-hidden p-6 text-center md:p-12">
      {Array.from({ length: 14 }).map((_, i) => (
        <m.span key={i} aria-hidden="true" className="absolute top-0 h-3 w-3 rounded-full" style={{ left: `${5 + i * 6.8}%`, background: ["#f6b8a0", "#a8c3a0", "#bfd9ee", "#f6e3a1"][i % 4] }}
          initial={{ y: -20, opacity: 0 }} animate={{ y: [-20, 160 + (i % 5) * 40], opacity: [0, 1, 0], rotate: 180 }} transition={{ duration: 2.2, delay: i * 0.06, ease: "easeOut" }} />
      ))}
      <m.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: .15 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-salvie">
        <svg viewBox="0 0 52 52" className="h-12 w-12" aria-hidden="true"><m.path d="M14 27l8 8 16-17" fill="none" stroke="#3d2c2a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: .5, duration: .5 }} /></svg>
      </m.div>
      <h1 className="h-display mt-6 text-[2rem] md:text-4xl">Mulțumim{c.nume ? `, ${c.nume}` : ""}! Comanda e plasată.</h1>
      <p className="mt-3 text-lg text-ciocolata-2">Număr comandă: <strong className="num">{c.nr}</strong></p>
      <p className="mx-auto mt-4 max-w-md rounded-2xl bg-unt-l p-4 text-sm font-bold">Aceasta este o comandă demonstrativă. Nu s-a trimis nimic, nu s-a plătit nimic și nu va fi livrat nimic.</p>
      <ul className="mx-auto mt-6 max-w-md space-y-1 text-left text-[15px]">
        {c.linii.map((l) => <li key={l.key} className="flex justify-between gap-3"><span>{l.qty} × {l.nume}</span><span className="num font-bold">{lei((l.pret ?? 0) * l.qty)}</span></li>)}
        <li className="flex justify-between border-t border-linie pt-2 text-lg font-extrabold"><span>Total</span><span className="num">{lei(c.total)}</span></li>
      </ul>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-primary">Înapoi la magazin</Link><Link href="/cont/comenzi/" className="btn btn-soft">Comenzile mele</Link></div>
    </div>
  );
}

export function FavoritesView() {
  const h = useHydrated();
  const fav = useShop((s) => s.favorite);
  const items = fav.map(getProdus).filter((x): x is NonNullable<typeof x> => !!x);
  if (!h) return <div className="min-h-[40vh]" />;
  if (!items.length) return (
    <div className="card mx-auto max-w-xl p-10 text-center">
      <p className="h-display text-2xl">Nicio inimioară încă</p>
      <p className="mt-2 text-muted">Apasă pe inimioara de pe orice produs ca să-l păstrezi aici. Lista rămâne salvată în acest browser.</p>
      <Link href="/produse/" className="btn btn-primary mt-6">Descoperă colecția</Link>
    </div>
  );
  return <><p className="mb-5 font-bold">{items.length} {items.length === 1 ? "produs salvat" : "produse salvate"}</p><Grid items={items} /></>;
}
