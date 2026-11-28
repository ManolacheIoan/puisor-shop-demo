"use client";
import Link from "next/link";
import { m } from "framer-motion";
import { Eye, ShoppingBag } from "lucide-react";
import type { Produs } from "@/content/products";
import { prodUrl, varstaText } from "@/lib/util";
import { useShop, useUI } from "@/lib/store";
import { Photo } from "./Photo";
import { FavButton, Price, Tags } from "./Bits";

export function ProductCard({ p, i = 0, priority = false, still = false }: { p: Produs; i?: number; priority?: boolean; still?: boolean }) {
  const { setQuick, ping } = useUI();
  const adauga = useShop((s) => s.adauga);
  const needsOptions = !!p.marimi;
  return (
    <m.article initial={still ? false : { opacity: 0, y: 26, scale: .97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: (i % 4) * 0.06 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[var(--shadow-moale)] transition-shadow duration-300 hover:shadow-[0_22px_40px_-18px_rgb(61_44_42/.35)]">
      <div className="relative aspect-square overflow-hidden">
        <Photo name={p.poze[0]} alt={p.nume} sizes="(min-width:1280px) 300px, (min-width:768px) 30vw, 50vw" priority={priority}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
        {p.poze[1] && !p.poze[1].startsWith("art:") && (
          <Photo name={p.poze[1]} alt="" sizes="(min-width:1280px) 300px, 50vw" className="!absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:hidden" />
        )}
        <div className="absolute left-3 top-3"><Tags p={p} /></div>
        <FavButton slug={p.slug} nume={p.nume} className="absolute right-3 top-3 h-11 w-11 rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110" />
        <button type="button" onClick={() => setQuick(p.slug)}
          className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 text-sm font-extrabold opacity-0 shadow-sm transition group-hover:opacity-100 focus-visible:opacity-100 md:flex">
          <Eye className="h-4 w-4" aria-hidden="true" />Vizualizare rapidă<span className="sr-only">: {p.nume}</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-xs font-bold text-muted">{varstaText(p)}</p>
        <h3 className="font-display text-[17px] font-semibold leading-snug">
          <Link href={prodUrl(p)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:rounded-[1.75rem] [&:focus-visible]:after:outline-3 [&:focus-visible]:after:outline-ciocolata">{p.nume}</Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Price p={p} />
          <button type="button" aria-label={needsOptions ? `Alege mărimea pentru ${p.nume}` : `Adaugă ${p.nume} în coș`}
            onClick={() => { if (needsOptions) setQuick(p.slug); else { adauga({ slug: p.slug, qty: 1, culoare: p.culori?.[0]?.nume }); ping(`${p.nume} a fost adăugat în coș`); } }}
            className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciocolata text-lapte transition hover:scale-110 hover:bg-ciocolata-2">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </m.article>
  );
}

export function Grid({ items, priority = 0 }: { items: Produs[]; priority?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {items.map((p, i) => <li key={p.slug}><ProductCard p={p} i={i} priority={i < priority} still={i < priority * 2} /></li>)}
    </ul>
  );
}
