"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, MapPin, Store, Wallet, Check } from "lucide-react";
import { cupoane, site } from "@/content/site";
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
          <Link href="/checkout/" className="btn btn-terra w-full">Rezervă produsele<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          <Link href="/produse/" className="btn btn-soft w-full">Continuă cumpărăturile</Link>
        </div>
      </aside>
    </div>
  );
}

type Date_ = { nume: string; telefon: string; email: string; note: string };

function Field({ label, name, err, children }: { label: string; name: string; err?: string; children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>> }) {
  return (
    <label className="field" htmlFor={`f-${name}`}>
      <span>{label}</span>{children}
      {err && <p id={`e-${name}`} className="err">{err}</p>}
    </label>
  );
}

const newOrderNr = () => `RZ-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
const ZILE = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];
const LUNI = ["ian.", "feb.", "mar.", "apr.", "mai", "iun.", "iul.", "aug.", "sep.", "oct.", "nov.", "dec."];
/** Următoarele 6 zile în care magazinul e deschis (fără duminică), începând de mâine. */
function zileRidicare() {
  const out: { id: string; zi: string; data: string; sambata: boolean }[] = [];
  const d = new Date(); d.setHours(12, 0, 0, 0);
  while (out.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({ id: d.toISOString().slice(0, 10), zi: out.length === 0 && new Date().getDay() !== 6 ? "mâine" : ZILE[d.getDay()], data: `${d.getDate()} ${LUNI[d.getMonth()]}`, sambata: d.getDay() === 6 });
  }
  return out;
}
const INTERVALE = [["dimineata", "Dimineața", "9:00–12:00"], ["pranz", "La prânz", "12:00–15:00"], ["seara", "După-amiaza", "15:00–18:00"]] as const;

export function Checkout() {
  const h = useHydrated();
  const router = useRouter();
  const { cos, subtotal, cadouri } = useCartSums();
  const { cupon, goleste } = useShop();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Date_>({ nume: "", telefon: "", email: "", note: "" });
  const [zile] = useState(zileRidicare);
  const [zi, setZi] = useState("");
  const [interval, setInterval_] = useState("");
  const [acord, setAcord] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  useEffect(() => { document.getElementById("pas-t")?.focus(); }, [step]);
  if (!h) return <div className="min-h-[50vh]" />;
  if (!cos.length && !sending) return <div className="card mx-auto max-w-xl"><EmptyCart /></div>;
  const t = totaluri(subtotal, cadouri, cupon ? cupoane[cupon] : 0);
  const ziAleasa = zile.find((x) => x.id === zi);
  const intervale = ziAleasa?.sambata ? INTERVALE.slice(0, 2).map((x, i) => (i === 1 ? [x[0], x[1], "12:00–14:00"] as const : x)) : INTERVALE;
  const intAles = intervale.find((x) => x[0] === interval);

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (d.nume.trim().length < 3) e.nume = "Scrie numele complet.";
      if (!/^(\+?4?0)7\d{8}$/.test(d.telefon.replace(/[\s.-]/g, ""))) e.telefon = "Număr de mobil românesc, ex. 0722 123 456.";
      if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Adresă de e-mail validă, ex. nume@exemplu.ro.";
    }
    if (step === 1) {
      if (!zi) e.zi = "Alege ziua în care treci pe la noi.";
      else if (!intAles) e.interval = "Alege intervalul orar.";
    }
    if (step === 2 && !acord) e.acord = "Bifează ca să confirmi rezervarea.";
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
    // Nimic nu se trimite nicăieri: rezervarea rămâne doar în acest browser (sessionStorage), pentru pagina de confirmare.
    sessionStorage.setItem("puisor-comanda", JSON.stringify({ nr, total: t.total, nume: d.nume.split(" ")[0], email: d.email, ridicare: `${ziAleasa!.zi}, ${ziAleasa!.data}, ${intAles![2]}`, linii }));
    setTimeout(() => { router.push("/comanda-confirmata/"); goleste(); }, 900);
  };
  const inp = (k: keyof Date_, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input id={`f-${k}`} name={k} className="input" value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} {...extra} />
  );
  const pasi = ["Datele tale", "Când treci pe la noi", "Confirmă rezervarea"];
  const opt = (on: boolean) => `flex cursor-pointer items-center gap-3 rounded-3xl border-2 p-4 transition ${on ? "border-ciocolata bg-lapte" : "border-linie hover:border-ciocolata-2"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        <ol className="mb-6 grid grid-cols-3 gap-2" aria-label="Pașii rezervării">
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
                  <p className="sm:col-span-2 flex items-start gap-3 rounded-3xl bg-salvie-l p-4 font-semibold"><Store className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />Rezervi online și ridici din magazinul nostru din {site.oras}. Te contactăm când produsele sunt pregătite.</p>
                  <div className="sm:col-span-2"><Field label="Nume și prenume" name="nume" err={err.nume}>{inp("nume", { autoComplete: "name" })}</Field></div>
                  <Field label="Telefon" name="telefon" err={err.telefon}>{inp("telefon", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "07XX XXX XXX" })}</Field>
                  <Field label="E-mail" name="email" err={err.email}>{inp("email", { type: "email", autoComplete: "email" })}</Field>
                  <div className="sm:col-span-2"><Field label="Observații (opțional)" name="note">{inp("note", { placeholder: "ex. ridică bunica, Maria" })}</Field></div>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-6">
                  <fieldset><legend className="mb-3 font-extrabold">Ziua</legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {zile.map((x, i) => (
                        <label key={x.id} className={opt(zi === x.id)}>
                          <input id={i === 0 ? "f-zi" : undefined} type="radio" name="zi" checked={zi === x.id} onChange={() => { setZi(x.id); setInterval_(""); setErr({}); }} className="h-5 w-5 accent-[#3d2c2a]" aria-describedby={err.zi ? "e-zi" : undefined} />
                          <span><span className="block font-extrabold capitalize">{x.zi}</span><span className="num text-sm text-muted">{x.data}</span></span>
                        </label>
                      ))}
                    </div>
                    {err.zi && <p id="e-zi" className="err mt-2">{err.zi}</p>}
                  </fieldset>
                  {zi && (
                    <fieldset><legend className="mb-3 font-extrabold">Intervalul</legend>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {intervale.map(([v, l, o], i) => (
                          <label key={v} className={opt(interval === v)}>
                            <input id={i === 0 ? "f-interval" : undefined} type="radio" name="interval" checked={interval === v} onChange={() => { setInterval_(v); setErr({}); }} className="h-5 w-5 accent-[#3d2c2a]" aria-describedby={err.interval ? "e-interval" : undefined} />
                            <span><span className="block font-extrabold">{l}</span><span className="num text-sm text-muted">{o}</span></span>
                          </label>
                        ))}
                      </div>
                      {err.interval && <p id="e-interval" className="err mt-2">{err.interval}</p>}
                    </fieldset>
                  )}
                  <p className="flex items-start gap-2 text-sm font-semibold text-muted"><Clock className="h-4 w-4 shrink-0 translate-y-0.5" aria-hidden="true" />Program: {site.program.replace(" [exemplu]", "")} <span className="tbd">exemplu</span></p>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-5">
                  <dl className="grid gap-3 rounded-3xl bg-unt-l p-5 sm:grid-cols-2">
                    <div><dt className="text-sm font-bold text-muted">Pe numele</dt><dd className="font-extrabold">{d.nume}</dd><dd className="text-sm">{d.telefon} · {d.email}</dd></div>
                    <div><dt className="text-sm font-bold text-muted">Ridicare</dt><dd className="font-extrabold first-letter:uppercase">{ziAleasa?.zi}, {ziAleasa?.data}</dd><dd className="num text-sm">{intAles?.[1]}, {intAles?.[2]}</dd></div>
                    <div className="sm:col-span-2"><dt className="text-sm font-bold text-muted">Magazinul</dt><dd className="flex items-center gap-2 font-extrabold"><MapPin className="h-4 w-4" aria-hidden="true" />Puișor, {site.adresa.replace(" [exemplu]", "")} <span className="tbd">exemplu</span></dd></div>
                  </dl>
                  <p className="flex items-start gap-3 rounded-3xl bg-salvie-l p-4 font-semibold"><Wallet className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />Nu plătești nimic acum. Plătești în magazin, la ridicare, numerar sau cu cardul. <span className="tbd">exemplu</span></p>
                  <label className="flex cursor-pointer items-start gap-3 font-semibold" htmlFor="f-acord">
                    <input id="f-acord" type="checkbox" checked={acord} onChange={(e) => { setAcord(e.target.checked); setErr({}); }} className="mt-1 h-5 w-5 accent-[#3d2c2a]" aria-invalid={!!err.acord} aria-describedby={err.acord ? "e-acord" : undefined} />
                    <span>Am înțeles că produsele se păstrează 3 zile de la data aleasă. <span className="tbd">exemplu</span></span>
                  </label>
                  {err.acord && <p id="e-acord" className="err">{err.acord}</p>}
                </div>
              )}
            </m.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            {step > 0 ? <button type="button" className="btn btn-soft" onClick={() => setStep(step - 1)}><ArrowLeft className="h-5 w-5" aria-hidden="true" />Înapoi</button> : <Link href="/cos/" className="btn btn-soft"><ArrowLeft className="h-5 w-5" aria-hidden="true" />Înapoi la coș</Link>}
            <button type="submit" className="btn btn-terra" disabled={sending}>{step < 2 ? "Continuă" : sending ? "Se trimite…" : "Trimite rezervarea (demo)"}{step < 2 && <ArrowRight className="h-5 w-5" aria-hidden="true" />}</button>
          </div>
        </form>
      </div>
      <aside className="card space-y-4 self-start p-6 lg:sticky lg:top-44" aria-label="Sumar comandă">
        <h2 className="h-display text-xl">Rezervarea ta</h2>
        <ul className="space-y-3">
          {cos.map((l) => { const p = getProdus(l.slug)!; return (
            <li key={l.key} className="flex items-center gap-3 text-sm">
              <span className="relative"><Photo name={p.poze[0]} alt="" sizes="56px" className="h-14 w-14 rounded-xl" /><span className="num absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-ciocolata px-1 text-xs font-extrabold text-lapte">{l.qty}</span></span>
              <span className="flex-1 font-bold leading-snug">{p.nume}{(l.marime || l.cadou) && <span className="block font-semibold text-muted">{[l.marime, l.cadou && "cadou"].filter(Boolean).join(" · ")}</span>}</span>
              <span className="num font-extrabold">{lei(p.pret * l.qty)}</span>
            </li>); })}
        </ul>
        <div className="border-t border-linie pt-4"><Summary metoda="ridicare" /></div>
        {step === 0 && <Coupon />}
      </aside>
    </div>
  );
}

type Comanda = { nr: string; total: number; nume: string; email: string; ridicare?: string; linii: { key: string; nume?: string; qty: number; pret?: number }[] };
export function Confirmation() {
  const [c, setC] = useState<Comanda | null | undefined>(undefined);
  useEffect(() => { const s = sessionStorage.getItem("puisor-comanda"); queueMicrotask(() => setC(s ? JSON.parse(s) : null)); }, []);
  if (c === undefined) return <div className="min-h-[50vh]" />;
  if (!c) return (
    <div className="card mx-auto max-w-xl p-10 text-center"><h1 className="h-display text-3xl">Nicio rezervare de afișat</h1><p className="mt-3 text-muted">Pagina apare după ce trimiți o rezervare demo.</p><Link href="/produse/" className="btn btn-primary mt-6">Descoperă colecția</Link></div>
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
      <h1 className="h-display mt-6 text-[2rem] md:text-4xl">Mulțumim{c.nume ? `, ${c.nume}` : ""}! Rezervarea e trimisă.</h1>
      <p className="mt-3 text-lg text-ciocolata-2">Număr rezervare: <strong className="num">{c.nr}</strong></p>
      {c.ridicare && <p className="mt-2 text-lg">Te așteptăm în magazinul din {site.oras}: <strong className="first-letter:uppercase">{c.ridicare}</strong></p>}
      <p className="mx-auto mt-4 max-w-md rounded-2xl bg-unt-l p-4 text-sm font-bold">Aceasta este o rezervare demonstrativă. Nu s-a trimis nimic și nu s-a plătit nimic.</p>
      <ul className="mx-auto mt-6 max-w-md space-y-1 text-left text-[15px]">
        {c.linii.map((l) => <li key={l.key} className="flex justify-between gap-3"><span>{l.qty} × {l.nume}</span><span className="num font-bold">{lei((l.pret ?? 0) * l.qty)}</span></li>)}
        <li className="flex justify-between border-t border-linie pt-2 text-lg font-extrabold"><span>Total</span><span className="num">{lei(c.total)}</span></li>
      </ul>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-primary">Înapoi la magazin</Link><Link href="/cont/comenzi/" className="btn btn-soft">Rezervările mele</Link></div>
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
