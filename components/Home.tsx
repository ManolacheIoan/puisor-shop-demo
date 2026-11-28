"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ArrowRight, Gift, RotateCcw, Truck, Wallet, Clock, Mail, AtSign, RefreshCw, Check } from "lucide-react";
import { produse, type Pentru } from "@/content/products";
import { beneficii, instagram, site, varste, type Varsta } from "@/content/site";
import { Photo } from "./Photo";
import { Grid } from "./ProductCard";
import { Balloon, Blob, Cloud, Star } from "./Art";

export function SectionHead({ eyebrow, title, link, id }: { eyebrow?: string; title: string; link?: [string, string]; id?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
      <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 id={id} className="h-display mt-1 text-[1.9rem] md:text-[2.4rem]">{title}</h2></div>
      {link && <Link href={link[0]} className="inline-flex items-center gap-1.5 rounded-full px-1 font-extrabold underline decoration-piersica decoration-[3px] underline-offset-[6px] hover:decoration-terra">{link[1]}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-6 md:pb-16 md:pt-10" aria-labelledby="hero-t">
      <Blob fill="#fde3d8" className="absolute -left-24 -top-20 w-[420px] opacity-80" />
      <Blob fill="#e3eff8" className="absolute -right-32 bottom-0 w-[520px] rotate-90 opacity-80" />
      <Cloud className="float-slow absolute left-[46%] top-6 hidden w-24 md:block" />
      <Cloud className="float-slower absolute right-[4%] top-[12%] w-20 md:w-28" fill="#fffaf3" />
      <div className="wrap relative grid items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <div className="relative z-10">
          <p className="eyebrow inline-flex items-center gap-2"><Star className="h-5 w-5" />Boutique pentru cei mici · {site.oras}</p>
          <h1 id="hero-t" className="h-display mt-3 text-[2.6rem] sm:text-5xl lg:text-[4.2rem]">Lucruri mici <br className="hidden sm:block" />pentru <span className="relative whitespace-nowrap">bucurii mari<svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true"><path d="M4 14c60-10 120-12 292-4" stroke="#f6b8a0" strokeWidth="7" fill="none" strokeLinecap="round" /></svg></span></h1>
          <p className="mt-6 max-w-lg text-lg text-ciocolata-2">Jucării din lemn și pluș, hăinuțe moi, cărți și cadouri alese cu grijă pentru bebeluși și copii până la 8 ani. Le ambalăm frumos și le trimitem oriunde în țară.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/produse/" className="btn btn-primary">Descoperă colecția<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
            <Link href="#gasitor" className="btn btn-soft"><Gift className="h-5 w-5" aria-hidden="true" />Idei de cadouri</Link>
          </div>
        </div>
        <div className="relative">
          <div className="relative mx-auto aspect-[1/1] w-full max-w-[560px] overflow-hidden rounded-[42%_58%_55%_45%/48%_42%_58%_52%] shadow-[0_40px_80px_-40px_rgb(61_44_42/.5)]">
            <Photo name="camera2" alt="Cameră de bebeluș luminoasă, cu pătuț alb, comodă și căluț de pluș" sizes="(min-width:768px) 560px, 92vw" priority className="h-full w-full" />
          </div>
          <Balloon className="float-slow absolute -left-2 top-4 w-12 md:-left-6 md:w-16" />
          <Balloon className="float-slower absolute right-2 top-0 w-10 md:w-12" fill="#bfd9ee" />
          <div className="wobble absolute -bottom-3 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-extrabold shadow-[var(--shadow-moale)] md:left-10">
            <Gift className="h-5 w-5 text-terra" aria-hidden="true" />Ambalare cadou +10 lei
          </div>
          <Star className="float-slow absolute bottom-10 right-2 w-9" fill="#a8c3a0" />
        </div>
      </div>
    </section>
  );
}

export function AgeShop() {
  const tone = ["bg-piersica-l", "bg-unt-l", "bg-salvie-l", "bg-cer-l", "bg-piersica-l"];
  return (
    <section className="wrap py-12" aria-labelledby="varsta-t">
      <SectionHead eyebrow="Ușor de ales" title="Cumpără după vârstă" id="varsta-t" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {varste.map((v, i) => (
          <li key={v.id} className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
            <Link href={`/produse/?varsta=${v.id}`} className={`group flex h-full flex-col items-start justify-between gap-6 rounded-[1.75rem] p-5 transition hover:-translate-y-1 ${tone[i]}`}>
              <span className="h-display text-3xl">{v.nume}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">{produse.filter((p) => p.varsta.includes(v.id)).length} produse<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function useEndOfWeek() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date(); end.setDate(end.getDate() + ((7 - end.getDay()) % 7)); end.setHours(23, 59, 59, 0);
    const tick = () => setLeft(Math.max(0, end.getTime() - Date.now()));
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  return left;
}

export function Countdown() {
  const left = useEndOfWeek();
  const parts = left === null ? ["–", "–", "–", "–"] : [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60].map((n) => String(n).padStart(2, "0"));
  return (
    <div className="flex items-center gap-3" role="timer" aria-label="Timp rămas până la finalul ofertei">
      <Clock className="h-5 w-5 text-terra" aria-hidden="true" />
      <div className="num flex gap-1.5" aria-hidden="true">
        {parts.map((p, i) => (
          <span key={i} className="grid min-w-[3.1rem] rounded-2xl bg-white px-2 py-1.5 text-center shadow-sm">
            <span className="text-xl font-extrabold">{p}</span><span className="text-[11px] font-bold text-muted">{["zile", "ore", "min", "sec"][i]}</span>
          </span>
        ))}
      </div>
      <span className="sr-only">{left === null ? "" : `Oferta se termină duminică la miezul nopții.`}</span>
    </div>
  );
}

export function Deals() {
  const items = produse.filter((p) => p.pretVechi).sort((a, b) => b.popularitate - a.popularitate).slice(0, 4);
  return (
    <section className="py-12" aria-labelledby="red-t">
      <div className="wrap">
        <div className="rounded-[2.5rem] bg-piersica-l/80 p-5 md:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow">Ofertele săptămânii <span className="tbd">exemplu</span></p><h2 id="red-t" className="h-display mt-1 text-[1.9rem] md:text-[2.4rem]">Reduceri până duminică</h2></div>
            <Countdown />
          </div>
          <Grid items={items} />
          <div className="mt-8 text-center"><Link href="/produse/?reduceri=1" className="btn btn-terra">Toate reducerile<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></div>
        </div>
      </div>
    </section>
  );
}

type Q = { pentru: Pentru | "bebe" | null; varsta: Varsta | null; buget: string | null };
const bugete = [["sub-100", "Până în 100 lei", 0, 100], ["100-200", "100–200 lei", 100, 200], ["peste-200", "Peste 200 lei", 200, 9999]] as const;

/** Găsitorul de cadouri: 3 întrebări → produse potrivite din catalog. */
export function GiftFinder() {
  const [q, setQ] = useState<Q>({ pentru: null, varsta: null, buget: null });
  const [step, setStep] = useState(0);
  const res = useMemo(() => {
    if (step < 3) return [];
    const b = bugete.find((x) => x[0] === q.buget)!;
    const ok = produse.filter((p) => (!q.varsta || p.varsta.includes(q.varsta)) && p.pret >= b[2] && p.pret <= b[3] && (q.pentru === "fete" ? p.pentru !== "baieti" : q.pentru === "baieti" ? p.pentru !== "fete" : true));
    return ok.sort((a, b2) => Number(b2.etichete.includes("cadou")) - Number(a.etichete.includes("cadou")) || b2.popularitate - a.popularitate).slice(0, 8);
  }, [q, step]);
  const qs = [
    { t: "Pentru cine e cadoul?", key: "pentru" as const, opts: [["bebe", "Un bebeluș"], ["fete", "O fetiță"], ["baieti", "Un băiețel"], ["toti", "Nu contează"]] },
    { t: "Ce vârstă are?", key: "varsta" as const, opts: (q.pentru === "bebe" ? varste.slice(0, 2) : varste).map((v) => [v.id, v.nume]) },
    { t: "Ce buget ai?", key: "buget" as const, opts: bugete.map((b) => [b[0], b[1]]) },
  ];
  const pick = (k: keyof Q, v: string) => { setQ({ ...q, [k]: v }); setStep(step + 1); };
  return (
    <section id="gasitor" className="wrap scroll-mt-32 py-12" aria-labelledby="gasitor-t">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-cer-l p-5 md:p-10">
        <Cloud className="float-slow absolute right-6 top-6 w-24 opacity-90" />
        <p className="eyebrow">Găsitorul de cadouri</p>
        <h2 id="gasitor-t" className="h-display mt-1 text-[1.9rem] md:text-[2.4rem]">Trei întrebări și găsim cadoul</h2>
        <ol className="mt-5 flex gap-2" aria-label="Pași">
          {qs.map((x, i) => <li key={i} className={`h-2 w-14 rounded-full ${i < step ? "bg-ciocolata" : i === step ? "bg-terra" : "bg-white"}`}><span className="sr-only">Pasul {i + 1}{i < step ? " (gata)" : i === step ? " (curent)" : ""}</span></li>)}
        </ol>
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <m.fieldset key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .25 }} className="mt-6">
              <legend className="font-display text-xl font-semibold">{step + 1}. {qs[step].t}</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {qs[step].opts.map(([v, l]) => <button key={v} type="button" onClick={() => pick(qs[step].key, v)} className="chip min-h-12 px-5 text-[15px]">{l}</button>)}
              </div>
              {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="mt-5 text-sm font-extrabold underline underline-offset-4">Înapoi</button>}
            </m.fieldset>
          ) : (
            <m.div key="r" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-6" aria-live="polite">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 font-display text-xl font-semibold"><Check className="h-5 w-5 text-verde" aria-hidden="true" />{res.length ? `Am găsit ${res.length} idei potrivite` : "Nu avem încă ceva exact așa"}</p>
                <button type="button" onClick={() => { setQ({ pentru: null, varsta: null, buget: null }); setStep(0); }} className="btn btn-soft btn-sm"><RefreshCw className="h-4 w-4" aria-hidden="true" />Încearcă din nou</button>
              </div>
              {res.length ? <Grid items={res} /> : <p className="text-ciocolata-2">Încearcă alt buget sau aruncă o privire la <Link href="/categorie/cadouri/" className="font-extrabold underline">cutiile cadou</Link>.</p>}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function GiftBanner() {
  return (
    <section className="wrap py-12" aria-labelledby="cutii-t">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-unt-l md:grid-cols-2">
        <Photo name="cadou1" wide alt="Cutie cadou albă legată cu fundă roz" sizes="(min-width:768px) 50vw, 100vw" className="aspect-[16/10] h-full md:aspect-auto" />
        <div className="relative p-7 md:p-12">
          <Star className="absolute right-8 top-8 w-10" fill="#f6b8a0" />
          <p className="eyebrow">Gata de dăruit</p>
          <h2 id="cutii-t" className="h-display mt-1 text-[1.9rem] md:text-[2.4rem]">Cutii cadou gata făcute</h2>
          <p className="mt-4 text-lg text-ciocolata-2">Pentru nou-născuți, botez, prima aniversare sau ziua de naștere. Le alegem, le așezăm frumos și adăugăm felicitarea cu mesajul tău.</p>
          <ul className="mt-5 flex flex-wrap gap-2">{["Nou-născut", "Botez", "Prima aniversare", "Ziua de naștere"].map((x) => <li key={x} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold">{x}</li>)}</ul>
          <Link href="/categorie/cadouri/" className="btn btn-primary mt-7">Vezi cutiile cadou<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

const ICONS = { Truck, RotateCcw, Gift, Wallet };
export function Benefits() {
  const tone = ["bg-salvie-l", "bg-cer-l", "bg-piersica-l", "bg-unt-l"];
  return (
    <section className="wrap py-10" aria-label="De ce Puișor">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {beneficii.map((b, i) => { const I = ICONS[b.icon]; return (
          <li key={b.titlu} className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-5 shadow-[var(--shadow-moale)] sm:flex-row sm:items-center">
            <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tone[i]}`}><I className="h-6 w-6" aria-hidden="true" /></span>
            <span><span className="block font-display text-[17px] font-semibold">{b.titlu}</span><span className="text-sm text-ciocolata-2">{b.text.replace(" [exemplu]", "")}{b.text.includes("[exemplu]") && <span className="tbd">exemplu</span>}</span></span>
          </li>); })}
      </ul>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState(""); const [err, setErr] = useState(""); const [ok, setOk] = useState(false);
  return (
    <section className="wrap py-12" aria-labelledby="nl-t">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ciocolata px-6 py-10 text-lapte md:px-12 md:py-14">
        <Cloud className="float-slow absolute -right-4 top-6 w-32 opacity-20" />
        <Star className="absolute bottom-6 right-[30%] w-8 opacity-80" />
        <div className="relative grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 id="nl-t" className="h-display text-[1.9rem] md:text-[2.4rem]">Primește 10% reducere la prima comandă</h2>
            <p className="mt-3 text-lapte/85">Scriem rar și doar despre noutăți, idei de cadouri și oferte. <span className="tbd">exemplu</span></p>
          </div>
          {ok ? <p className="rounded-3xl bg-white/10 p-5 font-bold" role="status"><Check className="mr-2 inline h-5 w-5" aria-hidden="true" />Mulțumim! Codul tău (demo) este PUISOR10. Nu am trimis niciun e-mail — e un magazin demonstrativ.</p> : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) setErr("Scrie o adresă de e-mail validă."); else { setErr(""); setOk(true); } }}>
              <label htmlFor="nl" className="mb-2 block text-sm font-bold">Adresa ta de e-mail</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1"><Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input id="nl" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nume@exemplu.ro" className="input pl-12" aria-invalid={!!err} aria-describedby={err ? "nl-err" : undefined} autoComplete="email" /></div>
                <button className="btn bg-piersica text-ciocolata hover:bg-[#f9cbb8]">Vreau reducerea</button>
              </div>
              {err && <p id="nl-err" className="mt-2 text-sm font-bold text-piersica" role="alert">{err}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function InstaGrid() {
  return (
    <section className="wrap py-12" aria-labelledby="ig-t">
      <SectionHead eyebrow={site.instagram} title="Din colțul nostru de Instagram" id="ig-t" />
      <ul className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
        {instagram.map((n) => (
          <li key={n} className="group relative overflow-hidden rounded-[1.25rem]">
            <Photo name={n} alt="Fotografie de produs Puișor (exemplu)" sizes="(min-width:768px) 16vw, 33vw" className="aspect-square transition duration-500 group-hover:scale-105" />
            <span className="pointer-events-none absolute inset-0 grid place-items-center bg-ciocolata/0 opacity-0 transition group-hover:bg-ciocolata/30 group-hover:opacity-100"><AtSign className="h-7 w-7 text-white" aria-hidden="true" /></span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm font-semibold text-muted">Cont de Instagram fictiv <span className="tbd">exemplu</span></p>
    </section>
  );
}
