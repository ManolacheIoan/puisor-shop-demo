"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { m, AnimatePresence, useAnimationControls } from "framer-motion";
import { ChevronDown, Heart, Home, LayoutGrid, Search, ShoppingBag, Truck, User, Info, Check } from "lucide-react";
import { categorii, site } from "@/content/site";
import { produse } from "@/content/products";
import { catUrl, cauta, leiS, prodUrl } from "@/lib/util";
import { useCartSums, useHydrated, useShop, useUI } from "@/lib/store";
import { Logo } from "./Logo";
import { Photo } from "./Photo";

export function DemoBand() {
  return (
    <div className="bg-ciocolata px-4 py-1.5 text-center text-[12.5px] font-semibold text-lapte">
      <Info className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px" aria-hidden="true" />{site.demo}
    </div>
  );
}

/** Căutare cu sugestii live (combobox ARIA). */
export function SearchBox({ id = "q", onDone, autoFocus = false }: { id?: string; onDone?: () => void; autoFocus?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(-1);
  const router = useRouter();
  const res = q.trim().length >= 2 ? cauta(q).slice(0, 6) : [];
  const lb = `${id}-sugestii`;
  const go = (url: string) => { setOpen(false); setQ(""); onDone?.(); router.push(url); };
  return (
    <form role="search" className="relative w-full" onSubmit={(e) => { e.preventDefault(); if (act >= 0 && res[act]) go(prodUrl(res[act])); else if (q.trim()) go(`/cautare/?q=${encodeURIComponent(q.trim())}`); }}>
      <label htmlFor={id} className="sr-only">Caută produse</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input id={id} type="search" value={q} autoFocus={autoFocus} autoComplete="off" placeholder="Caută: ursuleț, pijama, cadou…"
        role="combobox" aria-expanded={open && res.length > 0} aria-controls={lb} aria-autocomplete="list" aria-activedescendant={act >= 0 ? `${lb}-${act}` : undefined}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(-1); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setAct((a) => Math.min(res.length - 1, a + 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(-1, a - 1)); }
          if (e.key === "Escape") { setOpen(false); setAct(-1); }
        }}
        className="h-12 w-full rounded-full border-2 border-linie bg-white pl-12 pr-4 text-[16px] font-semibold placeholder:font-semibold placeholder:text-[#8f7a74] focus:border-ciocolata focus:outline-none focus:ring-4 focus:ring-piersica/50" />
      {open && q.trim().length >= 2 && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-20px_rgb(61_44_42/.45)] ring-1 ring-linie">
          {res.length ? (
            <ul id={lb} role="listbox" aria-label="Sugestii">
              {res.map((p, i) => (
                <li key={p.slug} id={`${lb}-${i}`} role="option" aria-selected={act === i} onMouseDown={(e) => { e.preventDefault(); go(prodUrl(p)); }}
                  className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${act === i ? "bg-lapte-2" : "hover:bg-lapte"}`}>
                  <Photo name={p.poze[0]} alt="" sizes="48px" className="h-12 w-12 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1 truncate font-bold">{p.nume}</span>
                  <span className="num shrink-0 text-sm font-extrabold">{leiS(p.pret)}</span>
                </li>
              ))}
              <li role="option" aria-selected={false} onMouseDown={(e) => { e.preventDefault(); go(`/cautare/?q=${encodeURIComponent(q.trim())}`); }} className="cursor-pointer border-t border-linie px-4 py-3 text-sm font-extrabold hover:bg-lapte">
                Vezi toate rezultatele pentru „{q.trim()}”
              </li>
            </ul>
          ) : <p id={lb} className="px-4 py-4 text-sm font-semibold text-muted">Nu am găsit nimic pentru „{q.trim()}”. Încearcă „pluș” sau „cadou”.</p>}
        </div>
      )}
    </form>
  );
}

function CartButton({ className = "" }: { className?: string }) {
  const { buc } = useCartSums();
  const h = useHydrated();
  const { bump, setDrawer } = useUI();
  const ctl = useAnimationControls();
  useEffect(() => { if (bump) ctl.start({ y: [0, -9, 0, -4, 0], rotate: [0, -8, 6, 0], transition: { duration: .6 } }); }, [bump, ctl]);
  return (
    <button type="button" onClick={() => setDrawer(true)} aria-haspopup="dialog" className={`relative grid h-12 w-12 place-items-center rounded-full bg-ciocolata text-lapte hover:bg-ciocolata-2 ${className}`}
      aria-label={`Coș${h && buc ? `, ${buc} produse` : ", gol"}`}>
      <m.span animate={ctl} className="grid place-items-center"><ShoppingBag className="h-5 w-5" aria-hidden="true" /></m.span>
      {h && buc > 0 && <span className="num absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full border-2 border-lapte bg-piersica px-1 text-xs font-extrabold text-ciocolata">{buc}</span>}
    </button>
  );
}

function FavLink() {
  const n = useShop((s) => s.favorite.length);
  const h = useHydrated();
  return (
    <Link href="/favorite/" className="relative grid h-12 w-12 place-items-center rounded-full hover:bg-white" aria-label={`Favorite${h && n ? `, ${n} produse` : ""}`}>
      <Heart className="h-6 w-6" aria-hidden="true" />
      {h && n > 0 && <span className="num absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-[11px] font-extrabold text-white">{n}</span>}
    </Link>
  );
}

/** Meniu mare pe categorii: click/Enter/Space deschide, Esc închide, hover pe desktop. */
function MegaMenu() {
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const uid = useId();
  const [prevPath, setPrevPath] = useState(path);
  if (path !== prevPath) { setPrevPath(path); setOpen(null); }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { (document.getElementById(`${uid}-b-${open}`) as HTMLButtonElement | null)?.focus(); setOpen(null); } };
    const c = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", k); document.addEventListener("mousedown", c);
    return () => { document.removeEventListener("keydown", k); document.removeEventListener("mousedown", c); };
  }, [open, uid]);
  const enter = (s: string) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(s), 120); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(null), 180); };
  return (
    <div ref={ref} className="relative hidden lg:block" onMouseLeave={leave} onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(null); }}>
      <ul className="wrap flex items-center gap-1">
        {categorii.map((c) => (
          <li key={c.slug} onMouseEnter={() => enter(c.slug)}>
            <button id={`${uid}-b-${c.slug}`} type="button" aria-expanded={open === c.slug} aria-controls={`${uid}-p-${c.slug}`} onClick={() => setOpen(open === c.slug ? null : c.slug)}
              className={`flex h-11 items-center gap-1 rounded-full px-4 text-[15px] font-extrabold transition ${open === c.slug ? "bg-white" : "hover:bg-white/70"}`}>
              {c.scurt}<ChevronDown className={`h-4 w-4 transition ${open === c.slug ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </li>
        ))}
        <li className="ml-auto"><Link href="/produse/?reduceri=1" className="flex h-11 items-center rounded-full px-4 text-[15px] font-extrabold text-terra hover:bg-white/70">Reduceri</Link></li>
        <li><Link href="/#gasitor" className="flex h-11 items-center rounded-full px-4 text-[15px] font-extrabold hover:bg-white/70">Idei de cadouri</Link></li>
        <li><Link href="/despre/" className="flex h-11 items-center rounded-full px-4 text-[15px] font-extrabold hover:bg-white/70">Despre noi</Link></li>
      </ul>
      {categorii.map((c) => {
        const top = produse.filter((p) => p.cat === c.slug).sort((a, b) => b.popularitate - a.popularitate).slice(0, 2);
        return (
          <div key={c.slug} id={`${uid}-p-${c.slug}`} hidden={open !== c.slug} onMouseEnter={() => enter(c.slug)} className="absolute inset-x-0 top-full z-40 pt-2">
            <div className="wrap">
              <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-8 rounded-[2rem] bg-white p-7 shadow-[0_30px_60px_-28px_rgb(61_44_42/.45)] ring-1 ring-linie">
                <div>
                  <p className="h-display text-2xl">{c.nume}</p>
                  <p className="mt-2 text-muted">{c.descriere}</p>
                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1">
                    {c.tipuri.map((t) => <li key={t}><Link href={`${catUrl(c.slug)}?tip=${encodeURIComponent(t)}`} className="block rounded-xl px-2 py-1.5 font-bold hover:bg-lapte">{t}</Link></li>)}
                  </ul>
                  <Link href={catUrl(c.slug)} className="btn btn-primary btn-sm mt-5">Vezi toată categoria</Link>
                </div>
                {top.map((p) => (
                  <Link key={p.slug} href={prodUrl(p)} className="group rounded-[1.5rem] bg-lapte p-3">
                    <Photo name={p.poze[0]} alt="" sizes="260px" className="aspect-[4/3] rounded-2xl" />
                    <p className="mt-3 font-display font-semibold group-hover:underline">{p.nume}</p>
                    <p className="num text-sm font-extrabold">{leiS(p.pret)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-linie/70 bg-lapte/90 backdrop-blur-md">
      <div className="bg-unt px-4 py-1.5 text-center text-[13px] font-bold">
        <Truck className="mr-1.5 inline h-4 w-4 -translate-y-px" aria-hidden="true" />{site.promoBar} <span className="tbd">exemplu</span>
      </div>
      <div className="wrap flex items-center gap-3 py-3 lg:gap-8">
        <Logo />
        <div className="hidden flex-1 md:block md:max-w-xl lg:mx-auto"><SearchBox id="q-desk" /></div>
        <nav aria-label="Cont și coș" className="ml-auto flex items-center gap-1 md:ml-0">
          <span className="hidden md:block"><FavLink /></span>
          <Link href="/cont/" className="hidden h-12 w-12 place-items-center rounded-full hover:bg-white md:grid" aria-label="Contul meu"><User className="h-6 w-6" aria-hidden="true" /></Link>
          <CartButton className="ml-1" />
        </nav>
      </div>
      <div className="wrap pb-3 md:hidden"><SearchBox id="q-mob" /></div>
      <nav aria-label="Categorii" className="pb-2"><MegaMenu /></nav>
    </header>
  );
}

/** Bara fixă jos pe mobil. */
export function MobileBar() {
  const path = usePathname();
  const { buc } = useCartSums();
  const fav = useShop((s) => s.favorite.length);
  const h = useHydrated();
  const setDrawer = useUI((s) => s.setDrawer);
  const items = [
    { href: "/", label: "Acasă", Icon: Home, on: path === "/" },
    { href: "/categorii/", label: "Categorii", Icon: LayoutGrid, on: path.startsWith("/categori") },
    { href: "/favorite/", label: "Favorite", Icon: Heart, on: path.startsWith("/favorite"), n: fav },
  ];
  return (
    <nav aria-label="Navigare rapidă" className="fixed inset-x-0 bottom-0 z-40 border-t border-linie bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, Icon, on, n }) => (
          <li key={href}><Link href={href} aria-current={on ? "page" : undefined} className={`relative flex h-16 flex-col items-center justify-center gap-1 text-[12px] font-extrabold ${on ? "text-terra" : ""}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />{label}
            {h && !!n && <span className="num absolute right-[calc(50%-22px)] top-2 grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-[11px] text-white">{n}</span>}
          </Link></li>
        ))}
        <li><button type="button" onClick={() => setDrawer(true)} aria-haspopup="dialog" className="relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[12px] font-extrabold">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />Coș
          {h && buc > 0 && <span className="num absolute right-[calc(50%-22px)] top-2 grid h-5 min-w-5 place-items-center rounded-full bg-piersica px-1 text-[11px]">{buc}</span>}
        </button></li>
      </ul>
    </nav>
  );
}

/** Notificare scurtă (vizuală + pentru cititoare de ecran) la adăugare în coș / favorite. */
export function Toast() {
  const { bump, anunt } = useUI();
  const [hidden, setHidden] = useState(0);
  const show = bump > 0 && hidden !== bump;
  useEffect(() => { if (!bump) return; const t = setTimeout(() => setHidden(bump), 2200); return () => clearTimeout(t); }, [bump]);
  return (
    <>
      <p className="sr-only" aria-live="polite">{anunt}</p>
      <AnimatePresence>{show && (
        <m.div key={bump} initial={{ y: 30, opacity: 0, scale: .9 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="pointer-events-none fixed inset-x-0 bottom-20 z-50 mx-auto flex w-fit max-w-[92vw] items-center gap-2 rounded-full bg-ciocolata px-5 py-3 text-sm font-bold text-lapte shadow-xl md:bottom-8" aria-hidden="true">
          <Check className="h-4 w-4 shrink-0" />{anunt}
        </m.div>)}
      </AnimatePresence>
    </>
  );
}
