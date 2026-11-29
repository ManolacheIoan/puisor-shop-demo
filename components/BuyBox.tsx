"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Gift, Ruler, Check, Store } from "lucide-react";
import type { Produs } from "@/content/products";
import { livrare } from "@/content/site";
import { useShop, useUI } from "@/lib/store";
import { leiS } from "@/lib/util";

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex h-12 items-center rounded-full border-2 border-linie bg-white" role="group" aria-label={label}>
      <button type="button" className="grid h-11 w-11 place-items-center rounded-full hover:bg-lapte-2 disabled:opacity-40" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Scade cantitatea"><Minus className="h-4 w-4" aria-hidden="true" /></button>
      <span className="num w-8 text-center font-extrabold" aria-live="polite">{value}</span>
      <button type="button" className="grid h-11 w-11 place-items-center rounded-full hover:bg-lapte-2 disabled:opacity-40" onClick={() => onChange(value + 1)} disabled={value >= 20} aria-label="Crește cantitatea"><Plus className="h-4 w-4" aria-hidden="true" /></button>
    </div>
  );
}

/** Alegere mărime/culoare, cantitate, ambalare cadou, adaugă în coș. Folosit pe pagina produsului și în vizualizarea rapidă. */
export function BuyBox({ p, compact = false, onSizeGuide, onAdded, children }: { p: Produs; compact?: boolean; onSizeGuide?: () => void; onAdded?: () => void; children?: React.ReactNode }) {
  const [marime, setMarime] = useState<string | undefined>(p.marimi?.length === 1 ? p.marimi[0] : undefined);
  const [culoare, setCuloare] = useState<string | undefined>(p.culori?.[0]?.nume);
  const [qty, setQty] = useState(1);
  const [cadou, setCadou] = useState(false);
  const [mesaj, setMesaj] = useState("");
  const [err, setErr] = useState(false);
  const [ok, setOk] = useState(false);
  const adauga = useShop((s) => s.adauga);
  const { ping, setDrawer } = useUI();

  const router = useRouter();
  const valid = () => { if (p.marimi && !marime) { setErr(true); document.getElementById(`m-${p.slug}`)?.focus(); return false; } return true; };
  const reserve = () => {
    if (!valid()) return;
    adauga({ slug: p.slug, qty, marime, culoare, cadou, mesaj: cadou && mesaj.trim() ? mesaj.trim() : undefined });
    router.push("/checkout/");
  };
  const add = () => {
    if (!valid()) return;
    adauga({ slug: p.slug, qty, marime, culoare, cadou, mesaj: cadou && mesaj.trim() ? mesaj.trim() : undefined });
    ping(`${p.nume} a fost adăugat în coș`);
    setOk(true); setTimeout(() => setOk(false), 1800);
    onAdded?.();
    if (!compact) setTimeout(() => setDrawer(true), 350);
  };

  return (
    <div className="space-y-5">
      {p.culori && (
        <fieldset>
          <legend className="mb-2 text-sm font-extrabold">Culoare: <span className="font-semibold text-muted">{culoare}</span></legend>
          <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Culoare">
            {p.culori.map((c) => (
              <button key={c.nume} type="button" role="radio" aria-checked={culoare === c.nume} aria-label={c.nume} onClick={() => setCuloare(c.nume)}
                className={`grid h-11 w-11 place-items-center rounded-full border-2 transition ${culoare === c.nume ? "border-ciocolata" : "border-transparent hover:border-linie"}`}>
                <span className="h-8 w-8 rounded-full border border-black/10" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {p.marimi && (
        <fieldset>
          <div className="mb-2 flex items-center justify-between gap-3">
            <legend className="text-sm font-extrabold">Mărime{marime && <span className="font-semibold text-muted">: {marime}</span>}</legend>
            {onSizeGuide && <button type="button" onClick={onSizeGuide} className="inline-flex items-center gap-1.5 text-sm font-bold underline decoration-piersica decoration-2 underline-offset-4"><Ruler className="h-4 w-4" aria-hidden="true" />Ghid de mărimi</button>}
          </div>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Mărime" aria-describedby={err ? `me-${p.slug}` : undefined}>
            {p.marimi.map((x, i) => (
              <button key={x} id={i === 0 ? `m-${p.slug}` : undefined} type="button" role="radio" aria-checked={marime === x} onClick={() => { setMarime(x); setErr(false); }} className="chip">{x}</button>
            ))}
          </div>
          {err && <p id={`me-${p.slug}`} className="err" role="alert">Alege o mărime, te rog.</p>}
        </fieldset>
      )}
      {!compact && (
        <div className="rounded-3xl bg-piersica-l/70 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={cadou} onChange={(e) => setCadou(e.target.checked)} className="mt-1 h-5 w-5 accent-[#a8432a]" />
            <span><span className="flex items-center gap-2 font-extrabold"><Gift className="h-4 w-4" aria-hidden="true" />Ambalează-l cadou (+{livrare.ambalareCadou} lei)</span>
              <span className="text-sm text-muted">Hârtie pastel, fundiță și o felicitare scrisă de mână.</span></span>
          </label>
          {cadou && (
            <label className="field mt-3"><span>Mesaj pe felicitare <span className="font-semibold text-muted">(opțional)</span></span>
              <textarea className="input min-h-20" maxLength={160} value={mesaj} onChange={(e) => setMesaj(e.target.value)} placeholder="La mulți ani, Ana! Cu drag, mătușa Ioana" />
              <span className="mt-1 block text-right text-xs font-semibold text-muted">{mesaj.length}/160</span>
            </label>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Qty value={qty} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} label="Cantitate" />
        <button type="button" onClick={add} className="btn btn-terra flex-1 min-w-48">
          {ok ? <Check className="h-5 w-5" aria-hidden="true" /> : <ShoppingBag className="h-5 w-5" aria-hidden="true" />}
          {ok ? "Adăugat în coș" : `Adaugă în coș · ${leiS(p.pret * qty + (cadou ? livrare.ambalareCadou * qty : 0))}`}
        </button>
      </div>
      {!compact && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={reserve} className="btn btn-primary flex-1 min-w-48"><Store className="h-5 w-5" aria-hidden="true" />Rezervă acum, ridici din Tecuci</button>
          {children}
        </div>
      )}
      {compact && <Link href={`/produs/${p.slug}/`} className="inline-block text-sm font-extrabold underline decoration-piersica decoration-2 underline-offset-4">Vezi toate detaliile produsului</Link>}
    </div>
  );
}
