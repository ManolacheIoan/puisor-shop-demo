"use client";
import { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { Gift, ShoppingBag, Trash2, Truck, Tag } from "lucide-react";
import { cupoane, livrare } from "@/content/site";
import { useCartSums, useHydrated, useShop, useUI } from "@/lib/store";
import { getProdus, lei, prodUrl, totaluri } from "@/lib/util";
import { Photo } from "./Photo";
import { Qty } from "./BuyBox";
import { Modal } from "./Modal";

export function FreeShipBar({ dupa }: { dupa: number }) {
  const lipsa = Math.max(0, livrare.pragGratuit - dupa);
  const pct = Math.min(100, (dupa / livrare.pragGratuit) * 100);
  return (
    <div className="rounded-3xl bg-salvie-l p-4">
      <p className="flex items-center gap-2 text-sm font-bold" aria-live="polite">
        <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
        {lipsa > 0 ? <>Mai ai <strong className="num">{lei(lipsa)}</strong> până la livrarea gratuită.</> : <>Ai livrare gratuită. Bravo!</>}
      </p>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-label="Progres către livrarea gratuită" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <m.div className="h-full rounded-full bg-verde" initial={false} animate={{ width: `${pct}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}

export function CartLines({ small = false }: { small?: boolean }) {
  const { cos, cantitate, sterge } = useShop();
  return (
    <ul className="divide-y divide-linie">
      {cos.map((l) => {
        const p = getProdus(l.slug); if (!p) return null;
        return (
          <li key={l.key} className="flex gap-4 py-4">
            <Link href={prodUrl(p)} className="shrink-0" tabIndex={-1} aria-hidden="true"><Photo name={p.poze[0]} alt="" sizes="96px" className={`${small ? "h-20 w-20" : "h-24 w-24"} rounded-2xl`} /></Link>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <Link href={prodUrl(p)} className="font-display font-semibold leading-snug hover:underline">{p.nume}</Link>
                <p className="num shrink-0 font-extrabold">{lei(p.pret * l.qty)}</p>
              </div>
              <p className="mt-0.5 text-sm text-muted">{[l.marime, l.culoare].filter(Boolean).join(" · ") || " "}</p>
              {l.cadou && <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-terra"><Gift className="h-4 w-4" aria-hidden="true" />Ambalat cadou (+{lei(livrare.ambalareCadou * l.qty)}){l.mesaj && <span className="truncate font-semibold text-muted">· „{l.mesaj}”</span>}</p>}
              <div className="mt-2 flex items-center justify-between gap-2">
                <Qty value={l.qty} onChange={(n) => cantitate(l.key, n)} label={`Cantitate ${p.nume}`} />
                <button type="button" onClick={() => sterge(l.key)} className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-muted hover:bg-white hover:text-ciocolata">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />Șterge<span className="sr-only"> {p.nume}</span>
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Coupon() {
  const { cupon, setCupon } = useShop();
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  if (cupon) return (
    <p className="flex items-center justify-between rounded-2xl bg-unt-l px-4 py-3 text-sm font-bold">
      <span className="flex items-center gap-2"><Tag className="h-4 w-4" aria-hidden="true" />Cod {cupon} aplicat: −{cupoane[cupon]}%</span>
      <button type="button" className="underline underline-offset-2" onClick={() => setCupon(null)}>Elimină</button>
    </p>
  );
  return (
    <form className="space-y-1" onSubmit={(e) => { e.preventDefault(); const c = v.trim().toUpperCase(); if (cupoane[c]) { setCupon(c); setErr(""); setV(""); } else setErr(c ? "Codul nu e valid. Încearcă PUISOR10 (demo)." : "Scrie un cod de reducere."); }}>
      <label htmlFor="cupon" className="text-sm font-extrabold">Cod de reducere</label>
      <div className="flex gap-2">
        <input id="cupon" className="input" value={v} onChange={(e) => setV(e.target.value)} placeholder="ex. PUISOR10" aria-invalid={!!err} aria-describedby={err ? "cupon-err" : "cupon-h"} autoComplete="off" />
        <button className="btn btn-soft shrink-0">Aplică</button>
      </div>
      {err ? <p id="cupon-err" className="err" role="alert">{err}</p> : <p id="cupon-h" className="text-xs text-muted">Demo: PUISOR10 aplică 10% reducere.</p>}
    </form>
  );
}

export function Summary({ metoda, children }: { metoda?: string; children?: React.ReactNode }) {
  const { subtotal, cadouri } = useCartSums();
  const cupon = useShop((s) => s.cupon);
  const t = totaluri(subtotal, cadouri, cupon ? cupoane[cupon] : 0, metoda);
  return (
    <dl className="num space-y-2 text-[15px]">
      <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{lei(subtotal)}</dd></div>
      {t.discount > 0 && <div className="flex justify-between text-verde"><dt>Reducere ({cupon})</dt><dd className="font-bold">−{lei(t.discount)}</dd></div>}
      {cadouri > 0 && <div className="flex justify-between"><dt>Ambalare cadou</dt><dd className="font-bold">{lei(cadouri)}</dd></div>}
      <div className="flex justify-between"><dt>Livrare {metoda ? "" : <span className="text-muted">(de la)</span>}</dt><dd className="font-bold">{t.transport === 0 ? "Gratuită" : lei(t.transport)}</dd></div>
      <div className="flex justify-between border-t-2 border-dashed border-linie pt-3 text-lg"><dt className="font-extrabold">Total</dt><dd className="font-extrabold">{lei(t.total)}</dd></div>
      {children}
    </dl>
  );
}

export function EmptyCart({ onClose }: { onClose?: () => void }) {
  return (
    <div className="grid place-items-center gap-3 px-6 py-14 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-unt-l"><ShoppingBag className="h-9 w-9" aria-hidden="true" /></span>
      <p className="h-display text-xl">Coșul tău e gol deocamdată</p>
      <p className="text-muted">Hai să găsim ceva frumos pentru cei mici.</p>
      <Link href="/produse/" onClick={onClose} className="btn btn-primary mt-2">Descoperă colecția</Link>
    </div>
  );
}

export function CartDrawer() {
  const { drawer, setDrawer } = useUI();
  const { cos, subtotal, cadouri } = useCartSums();
  const cupon = useShop((s) => s.cupon);
  const h = useHydrated();
  const t = totaluri(subtotal, cadouri, cupon ? cupoane[cupon] : 0);
  const close = () => setDrawer(false);
  return (
    <Modal open={drawer} onClose={close} title="Coșul tău" side id="sertar-cos">
      {!h || cos.length === 0 ? <EmptyCart onClose={close} /> : (
        <div className="flex min-h-full flex-col">
          <div className="space-y-2 px-5 pt-4"><FreeShipBar dupa={t.dupa} /></div>
          <div className="flex-1 px-5"><CartLines small /></div>
          <div className="sticky bottom-0 space-y-4 border-t border-linie bg-lapte px-5 py-4">
            <Summary />
            <div className="grid gap-2">
              <Link href="/checkout/" onClick={close} className="btn btn-terra">Finalizează comanda</Link>
              <Link href="/cos/" onClick={close} className="btn btn-soft">Vezi coșul complet</Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
