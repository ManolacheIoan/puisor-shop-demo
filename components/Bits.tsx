"use client";
import { m, AnimatePresence } from "framer-motion";
import { Heart, Star } from "lucide-react";
import type { Produs, Eticheta } from "@/content/products";
import { leiS, reducere } from "@/lib/util";
import { useShop, useHydrated, useUI } from "@/lib/store";

const TAG: Record<Eticheta, string> = { nou: "Nou", reducere: "Reducere", bestseller: "Bestseller", cadou: "Cadou perfect" };
export function Tags({ p, max = 2 }: { p: Produs; max?: number }) {
  const t = p.etichete.filter((e) => e !== "reducere").slice(0, max);
  return (
    <div className="flex flex-wrap gap-1.5">
      {p.pretVechi ? <span className="tag tag-reducere">−{reducere(p)}%</span> : null}
      {t.map((e) => <span key={e} className={`tag tag-${e}`}>{TAG[e]}{e === "bestseller" && <span className="sr-only"> (exemplu)</span>}</span>)}
    </div>
  );
}

export function Price({ p, big = false }: { p: Produs; big?: boolean }) {
  return (
    <p className={`num flex items-baseline gap-2 font-extrabold ${big ? "text-2xl" : "text-[17px]"}`}>
      <span className={p.pretVechi ? "text-terra" : ""}>{leiS(p.pret)}</span>
      {p.pretVechi && <s className={`font-semibold text-muted ${big ? "text-base" : "text-sm"}`}><span className="sr-only">Preț vechi: </span>{leiS(p.pretVechi)}</s>}
    </p>
  );
}

/** Inimioara de favorite: se umple animat. */
export function FavButton({ slug, nume, className = "", label = false }: { slug: string; nume: string; className?: string; label?: boolean }) {
  const h = useHydrated();
  const on = useShop((s) => s.favorite.includes(slug)) && h;
  const toggle = useShop((s) => s.toggleFav);
  const ping = useUI((s) => s.ping);
  return (
    <button type="button" aria-pressed={on} aria-label={label ? undefined : on ? `Scoate ${nume} de la favorite` : `Adaugă ${nume} la favorite`}
      onClick={() => { toggle(slug); ping(on ? "Scos de la favorite" : "Adăugat la favorite"); }}
      className={`relative ${label ? "inline-flex items-center" : "grid place-items-center"} ${className}`}>
      <span className="relative grid h-6 w-6 place-items-center">
        <Heart className="absolute h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        <AnimatePresence>{on && (
          <m.span key="f" className="absolute" initial={{ scale: 0 }} animate={{ scale: [0, 1.35, 1] }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: .45 }}>
            <Heart className="h-6 w-6 fill-terra text-terra" strokeWidth={2.2} aria-hidden="true" />
          </m.span>)}
        </AnimatePresence>
      </span>
      {label && <span className="ml-2 font-extrabold">{on ? "În favorite" : "Adaugă la favorite"}</span>}
    </button>
  );
}

/** Recenzii: doar structura, fără texte inventate. */
export function Stars({ big = false }: { big?: boolean }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label="Fără recenzii încă">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`${big ? "h-5 w-5" : "h-4 w-4"} text-[#c9b4a6]`} strokeWidth={2} aria-hidden="true" />)}
    </span>
  );
}

/** Text cu marcaje „[exemplu]” / „[de confirmat…]” afișate ca etichetă punctată. */
export function Txt({ children }: { children: string }) {
  const parts = children.split(/\s?\[([^\]]+)\]/);
  return <>{parts.map((x, i) => (i % 2 ? <span key={i} className="tbd">{x}</span> : x))}</>;
}
