"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import { getProdus } from "./util";
import { livrare } from "@/content/site";

export type Linie = { key: string; slug: string; qty: number; marime?: string; culoare?: string; cadou?: boolean; mesaj?: string };

type Shop = {
  cos: Linie[]; favorite: string[]; cupon: string | null;
  adauga: (l: Omit<Linie, "key">) => void;
  cantitate: (key: string, qty: number) => void;
  sterge: (key: string) => void;
  goleste: () => void;
  toggleFav: (slug: string) => void;
  setCupon: (c: string | null) => void;
};

export const useShop = create<Shop>()(persist((set) => ({
  cos: [], favorite: [], cupon: null,
  adauga: (l) => set((s) => {
    const key = [l.slug, l.marime, l.culoare, l.cadou ? "cadou" : "", l.mesaj ?? ""].join("|");
    const ex = s.cos.find((x) => x.key === key);
    return { cos: ex ? s.cos.map((x) => (x.key === key ? { ...x, qty: Math.min(20, x.qty + l.qty) } : x)) : [...s.cos, { ...l, key }] };
  }),
  cantitate: (key, qty) => set((s) => ({ cos: s.cos.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(20, qty)) } : x)) })),
  sterge: (key) => set((s) => ({ cos: s.cos.filter((x) => x.key !== key) })),
  goleste: () => set({ cos: [], cupon: null }),
  toggleFav: (slug) => set((s) => ({ favorite: s.favorite.includes(slug) ? s.favorite.filter((x) => x !== slug) : [...s.favorite, slug] })),
  setCupon: (cupon) => set({ cupon }),
}), { name: "puisor-demo", storage: createJSONStorage(() => localStorage), version: 1 }));

/** Stare de interfață (nu se salvează): sertarul coșului, vizualizarea rapidă, „săritura” coșului. */
type UI = { drawer: boolean; quick: string | null; bump: number; anunt: string; setDrawer: (v: boolean) => void; setQuick: (s: string | null) => void; ping: (msg: string) => void };
export const useUI = create<UI>()((set) => ({
  drawer: false, quick: null, bump: 0, anunt: "",
  setDrawer: (drawer) => set({ drawer }), setQuick: (quick) => set({ quick }),
  ping: (anunt) => set((s) => ({ bump: s.bump + 1, anunt })),
}));

/** true după hidratare: evită diferențe server/client la datele din localStorage. */
const noop = () => () => {};
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

export function useCartSums() {
  const cos = useShop((s) => s.cos);
  let subtotal = 0, cadouri = 0, buc = 0;
  for (const l of cos) { const p = getProdus(l.slug); if (!p) continue; subtotal += p.pret * l.qty; buc += l.qty; if (l.cadou) cadouri += livrare.ambalareCadou * l.qty; }
  return { cos, subtotal, cadouri, buc };
}
