"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn, Plus, ShoppingBag, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import type { Produs } from "@/content/products";
import { ghidMarimi, livrare } from "@/content/site";
import { useShop, useUI } from "@/lib/store";
import { leiS, prodUrl, varstaText } from "@/lib/util";
import { Photo } from "./Photo";
import { BuyBox } from "./BuyBox";
import { Modal } from "./Modal";
import { FavButton, Price, Stars, Tags, Txt } from "./Bits";

/** Galerie: săgeți, miniaturi, swipe (tragere), zoom care urmărește cursorul; Enter/click pe imagine = zoom. */
export function Gallery({ p }: { p: Produs }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const n = p.poze.length;
  const go = (d: number) => { setDir(d); setZoom(false); setI((x) => (x + d + n) % n); };
  const start = useRef<number | null>(null);
  return (
    <div className="md:sticky md:top-44">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-moale)]"
        onPointerDown={(e) => { start.current = e.clientX; }}
        onPointerUp={(e) => { if (start.current === null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 40 && n > 1) go(dx < 0 ? 1 : -1); }}
        style={{ touchAction: "pan-y" }}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.button key={i} type="button" custom={dir} aria-label={zoom ? "Micșorează imaginea" : "Mărește imaginea"} aria-pressed={zoom}
            initial={{ x: `${dir * 100}%`, opacity: .4 }} animate={{ x: 0, opacity: 1 }} exit={{ x: `${-dir * 100}%`, opacity: .4 }} transition={{ type: "spring", stiffness: 260, damping: 30 }}
            onClick={() => setZoom((z) => !z)}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}
            onMouseLeave={() => setZoom(false)}
            className={`absolute inset-0 block h-full w-full ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}>
            <span className="block h-full w-full transition-transform duration-300 ease-out" style={{ transform: zoom ? "scale(2.1)" : "none", transformOrigin: origin }}>
              <Photo name={p.poze[i]} alt={`${p.nume} — imaginea ${i + 1} din ${n}`} sizes="(min-width:768px) 600px, 100vw" priority={i === 0} className="h-full w-full" />
            </span>
          </m.button>
        </AnimatePresence>
        <div className="absolute left-4 top-4 z-10"><Tags p={p} max={3} /></div>
        <span className="pointer-events-none absolute bottom-4 right-4 z-10 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-extrabold md:flex"><ZoomIn className="h-4 w-4" aria-hidden="true" />Click pentru zoom</span>
        {n > 1 && (<>
          <button type="button" onClick={() => go(-1)} aria-label="Imaginea anterioară" className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow hover:bg-white"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Imaginea următoare" className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow hover:bg-white"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
          <p className="num absolute bottom-4 left-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold" aria-live="polite">{i + 1} / {n}</p>
        </>)}
      </div>
      {n > 1 && (
        <ul className="mt-3 flex gap-2" aria-label="Miniaturi">
          {p.poze.map((x, k) => (
            <li key={x + k}><button type="button" onClick={() => { setDir(k > i ? 1 : -1); setI(k); setZoom(false); }} aria-label={`Arată imaginea ${k + 1}`} aria-current={k === i}
              className={`block overflow-hidden rounded-2xl border-[3px] transition ${k === i ? "border-ciocolata" : "border-transparent opacity-75 hover:opacity-100"}`}>
              <Photo name={x} alt="" sizes="80px" className="h-16 w-16 md:h-20 md:w-20" />
            </button></li>
          ))}
        </ul>
      )}
    </div>
  );
}

const T = ({ rows, cap }: { rows: string[][]; cap: string }) => (
  <table className="num w-full text-left text-[15px]">
    <caption className="mb-2 text-left font-display text-lg font-semibold">{cap}</caption>
    <thead><tr className="bg-unt-l"><th scope="col" className="rounded-l-xl px-3 py-2">Mărime</th><th scope="col" className="px-3 py-2">Înălțime</th><th scope="col" className="rounded-r-xl px-3 py-2">Greutate</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-linie"><th scope="row" className="px-3 py-2.5 font-extrabold">{r[0]}</th><td className="px-3 py-2.5">{r[1]}</td><td className="px-3 py-2.5">{r[2]}</td></tr>)}</tbody>
  </table>
  );

export function SizeTable() {
  return (
    <div className="space-y-6 p-5 md:p-6">
      <T rows={ghidMarimi.bebelusi} cap="Bebeluși" /><T rows={ghidMarimi.copii} cap="Copii" />
      <p className="text-sm text-muted">Valori orientative <span className="tbd">de confirmat cu producătorul</span>. Dacă cel mic e între două mărimi, alege-o pe cea mai mare.</p>
    </div>
  );
}

export function ProductInfo({ p }: { p: Produs }) {
  const [guide, setGuide] = useState(false);
  const [tab, setTab] = useState(0);
  const [rev, setRev] = useState(false);
  const tabs = [
    ["Descriere", <div key="d" className="space-y-3"><p><Txt>{p.descriere}</Txt></p>{p.detalii && <ul className="list-disc space-y-1 pl-5">{p.detalii.map((d) => <li key={d}>{d.replace(/ \[(de confirmat|exemplu)\]/, "")}{/\[(de confirmat|exemplu)\]/.test(d) && <span className="tbd">{d.match(/\[(.*)\]/)![1]}</span>}</li>)}</ul>}</div>],
    ["Material și îngrijire", <div key="m" className="space-y-2"><p><strong>Material:</strong> <span className="tbd">de confirmat cu producătorul</span></p><p><strong>Îngrijire:</strong> <span className="tbd">de confirmat cu producătorul</span> (instrucțiunile se găsesc pe eticheta produsului).</p><p><strong>Siguranță:</strong> informațiile despre standarde și testări <span className="tbd">de confirmat cu producătorul</span>. Folosiți jucăriile sub supravegherea unui adult.</p></div>],
    ["Livrare și retur", <div key="l" className="space-y-2"><p>Curier la adresă: {leiS(livrare.metode[0].pret)} · Easybox: {leiS(livrare.metode[1].pret)} · Gratuit peste {livrare.pragGratuit} lei <span className="tbd">exemplu</span></p><p>Livrare în 1–3 zile lucrătoare <span className="tbd">exemplu</span>.</p><p>Retur în 14 zile, pentru produse nefolosite, cu etichete. <Link href="/politica-de-retur/" className="font-extrabold underline">Politica de retur</Link></p></div>],
  ] as const;
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-extrabold text-terra">{p.tip}</p>
        <h1 className="h-display mt-1 text-[2rem] md:text-[2.6rem]">{p.nume}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold">
          <a href="#recenzii" className="flex items-center gap-2 hover:underline"><Stars /> <span className="text-muted">0 recenzii</span></a>
          <span className="rounded-full bg-salvie-l px-3 py-1">Vârstă: {varstaText(p)}</span>
          <span className="flex items-center gap-1.5 text-verde"><span className="h-2 w-2 rounded-full bg-verde" />În stoc <span className="tbd">exemplu</span></span>
        </div>
      </div>
      <Price p={p} big />
      <p className="text-lg text-ciocolata-2"><Txt>{p.descriere}</Txt></p>
      <BuyBox p={p} onSizeGuide={p.marimi ? () => setGuide(true) : undefined} />
      <FavButton slug={p.slug} nume={p.nume} label className="h-12 rounded-full border-2 border-linie bg-white px-5 hover:border-ciocolata" />
      <ul className="grid gap-2 rounded-3xl bg-white p-4 text-sm font-bold shadow-[var(--shadow-moale)] sm:grid-cols-3">
        <li className="flex items-center gap-2"><Truck className="h-5 w-5 text-terra" aria-hidden="true" />Gratuit peste {livrare.pragGratuit} lei</li>
        <li className="flex items-center gap-2"><RotateCcw className="h-5 w-5 text-terra" aria-hidden="true" />Retur în 14 zile</li>
        <li className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-terra" aria-hidden="true" />Plată la livrare <span className="tbd">exemplu</span></li>
      </ul>
      <div>
        <div role="tablist" aria-label="Detalii produs" className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-lapte-2 p-1"
          onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const nt = (tab + (e.key === "ArrowRight" ? 1 : 2)) % 3; setTab(nt); document.getElementById(`tab-${nt}`)?.focus(); } }}>
          {tabs.map(([t], k) => (
            <button key={t} id={`tab-${k}`} role="tab" type="button" aria-selected={tab === k} aria-controls={`panel-${k}`} tabIndex={tab === k ? 0 : -1} onClick={() => setTab(k)}
              className={`h-11 shrink-0 rounded-full px-4 text-sm font-extrabold transition ${tab === k ? "bg-white shadow-sm" : "hover:bg-white/60"}`}>{t}</button>
          ))}
        </div>
        {tabs.map(([, c], k) => <div key={k} id={`panel-${k}`} role="tabpanel" aria-labelledby={`tab-${k}`} hidden={tab !== k} tabIndex={0} className="px-2 pt-5 leading-relaxed text-ciocolata-2">{c}</div>)}
      </div>
      <section id="recenzii" aria-labelledby="rec-t" className="scroll-mt-40 rounded-3xl border-2 border-dashed border-linie p-5">
        <h2 id="rec-t" className="h-display text-xl">Recenzii</h2>
        <div className="mt-2 flex items-center gap-3"><Stars big /><span className="font-bold text-muted">Încă nu există recenzii</span></div>
        {rev ? <p className="mt-3 text-sm font-bold text-ciocolata-2" role="status">Recenziile nu sunt active în acest magazin demonstrativ.</p>
          : <button type="button" onClick={() => setRev(true)} className="btn btn-soft btn-sm mt-4">Fii primul care lasă o recenzie</button>}
      </section>
      <Modal open={guide} onClose={() => setGuide(false)} title="Ghid de mărimi" id="ghid"><SizeTable /></Modal>
    </div>
  );
}

export function Together({ p, items }: { p: Produs; items: Produs[] }) {
  const all = [p, ...items];
  const [sel, setSel] = useState(all.map(() => true));
  const adauga = useShop((s) => s.adauga);
  const { ping, setQuick } = useUI();
  const chosen = all.filter((_, k) => sel[k]);
  const sum = chosen.reduce((a, x) => a + x.pret, 0);
  const needs = chosen.filter((x) => x.marimi);
  return (
    <section className="wrap py-12" aria-labelledby="imp-t">
      <h2 id="imp-t" className="h-display text-[1.7rem] md:text-[2.1rem]">Cumpărate des împreună <span className="tbd text-base">exemplu</span></h2>
      <div className="mt-6 grid items-center gap-6 rounded-[2rem] bg-white p-5 shadow-[var(--shadow-moale)] md:grid-cols-[1fr_auto] md:p-8">
        <ul className="flex flex-wrap items-center gap-3">
          {all.map((x, k) => (
            <li key={x.slug} className="flex items-center gap-3">
              {k > 0 && <Plus className="h-5 w-5 text-muted" aria-hidden="true" />}
              <label className={`flex w-40 cursor-pointer flex-col gap-2 rounded-3xl p-2 transition sm:w-44 ${sel[k] ? "bg-lapte" : "opacity-60"}`}>
                <span className="relative"><Photo name={x.poze[0]} alt="" sizes="176px" className="aspect-square rounded-2xl" />
                  <input type="checkbox" checked={sel[k]} onChange={() => setSel(sel.map((v, j) => (j === k ? !v : v)))} className="absolute left-2 top-2 h-5 w-5 accent-[#a8432a]" /></span>
                <span className="px-1 text-sm font-bold leading-snug">{k === 0 ? "Acest produs: " : ""}{x.nume}</span>
                <span className="num px-1 pb-1 text-sm font-extrabold">{leiS(x.pret)}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="space-y-3 md:w-60">
          <p className="num text-lg font-bold">Total: <strong className="text-2xl">{leiS(sum)}</strong></p>
          <button type="button" disabled={!chosen.length} className="btn btn-primary w-full"
            onClick={() => { const simple = chosen.filter((x) => !x.marimi); simple.forEach((x) => adauga({ slug: x.slug, qty: 1, culoare: x.culori?.[0]?.nume })); if (simple.length) ping(`${simple.length} produse adăugate în coș`); if (needs[0]) setTimeout(() => setQuick(needs[0].slug), simple.length ? 500 : 0); }}>
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />Adaugă selecția în coș
          </button>
          {needs.length > 0 && <p className="text-xs font-semibold text-muted">Pentru produsele cu mărimi îți cerem mărimea înainte.</p>}
          <Link href={prodUrl(items[0])} className="sr-only">Vezi {items[0].nume}</Link>
        </div>
      </div>
    </section>
  );
}
