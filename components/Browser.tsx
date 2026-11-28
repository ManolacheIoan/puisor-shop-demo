"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { produse, type Produs } from "@/content/products";
import { varste, type CatSlug, type Varsta } from "@/content/site";
import { cauta, leiS } from "@/lib/util";
import { Grid } from "./ProductCard";
import { Modal } from "./Modal";

type Sort = "popular" | "pret-asc" | "pret-desc" | "noi";
type F = { varsta: Varsta[]; max: number; marimi: string[]; culori: string[]; reduceri: boolean; tip: string | null };

const H = ({ children }: { children: React.ReactNode }) => <legend className="mb-3 font-display text-[17px] font-semibold">{children}</legend>;

function Filters({ base, f, set, maxPret, idp }: { base: Produs[]; f: F; set: (f: F) => void; maxPret: number; idp: string }) {
  const marimi = [...new Set(base.flatMap((p) => p.marimi ?? []))];
  const culori = [...new Map(base.flatMap((p) => p.culori ?? []).map((c) => [c.nume, c])).values()];
  const tipuri = [...new Set(base.map((p) => p.tip))];
  const tog = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  return (
    <div className="space-y-7">
      {tipuri.length > 1 && (
        <fieldset><H>Tip de produs</H><div className="flex flex-wrap gap-2">
          {tipuri.map((t) => <button key={t} type="button" aria-pressed={f.tip === t} onClick={() => set({ ...f, tip: f.tip === t ? null : t })} className="chip">{t}</button>)}
        </div></fieldset>
      )}
      <fieldset><H>Vârstă</H><div className="space-y-1">
        {varste.map((v) => (
          <label key={v.id} className="flex min-h-10 cursor-pointer items-center gap-3 font-bold">
            <input type="checkbox" checked={f.varsta.includes(v.id)} onChange={() => set({ ...f, varsta: tog(f.varsta, v.id) })} className="h-5 w-5 accent-[#a8432a]" />{v.nume}
            <span className="ml-auto text-sm font-semibold text-muted">{base.filter((p) => p.varsta.includes(v.id)).length}</span>
          </label>
        ))}
      </div></fieldset>
      <fieldset>
        <H>Preț</H>
        <label htmlFor={`${idp}-pret`} className="flex justify-between text-sm font-bold"><span>Până la</span><span className="num">{leiS(f.max)}</span></label>
        <input id={`${idp}-pret`} type="range" min={20} max={maxPret} step={10} value={f.max} onChange={(e) => set({ ...f, max: Number(e.target.value) })}
          className="range mt-3" style={{ "--p": `${((f.max - 20) / (maxPret - 20)) * 100}%` } as React.CSSProperties} aria-valuetext={`până la ${f.max} lei`} />
      </fieldset>
      {marimi.length > 0 && (
        <fieldset><H>Mărime</H><div className="flex flex-wrap gap-2">
          {marimi.map((x) => <button key={x} type="button" aria-pressed={f.marimi.includes(x)} onClick={() => set({ ...f, marimi: tog(f.marimi, x) })} className="chip text-[13px]">{x}</button>)}
        </div></fieldset>
      )}
      {culori.length > 0 && (
        <fieldset><H>Culoare</H><div className="flex flex-wrap gap-2">
          {culori.map((c) => (
            <button key={c.nume} type="button" aria-pressed={f.culori.includes(c.nume)} aria-label={c.nume} title={c.nume} onClick={() => set({ ...f, culori: tog(f.culori, c.nume) })}
              className={`grid h-11 w-11 place-items-center rounded-full border-2 ${f.culori.includes(c.nume) ? "border-ciocolata" : "border-transparent hover:border-linie"}`}>
              <span className="h-8 w-8 rounded-full border border-black/10" style={{ background: c.hex }} />
            </button>
          ))}
        </div></fieldset>
      )}
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-piersica-l px-4 py-3 font-extrabold">
        Doar reduceri
        <input type="checkbox" role="switch" checked={f.reduceri} onChange={(e) => set({ ...f, reduceri: e.target.checked })} className="h-5 w-5 accent-[#a8432a]" />
      </label>
    </div>
  );
}

type Props = { cat?: CatSlug; title: string; intro?: string };
function Inner({ cat, title, intro, sp }: Props & { sp: URLSearchParams | ReturnType<typeof useSearchParams> }) {
  const q = sp.get("q") ?? "";
  const base = useMemo(() => (q ? cauta(q) : produse.filter((p) => !cat || p.cat === cat)), [q, cat]);
  const maxPret = Math.max(50, Math.ceil(Math.max(...produse.map((p) => p.pret)) / 10) * 10);
  const init = (): F => ({ varsta: (sp.get("varsta")?.split(",").filter((v) => varste.some((x) => x.id === v)) ?? []) as Varsta[], max: maxPret, marimi: [], culori: [], reduceri: sp.get("reduceri") === "1", tip: sp.get("tip") });
  const [f, setF] = useState<F>(init);
  const [sort, setSort] = useState<Sort>((sp.get("sort") as Sort) || "popular");
  const [n, setN] = useState(12);
  const [mob, setMob] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const key = sp.toString();
  const [prevKey, setPrevKey] = useState(key);
  if (key !== prevKey) { setPrevKey(key); setF(init()); setSort((sp.get("sort") as Sort) || "popular"); setN(12); }

  const list = useMemo(() => {
    const r = base.filter((p) => (!f.varsta.length || f.varsta.some((v) => p.varsta.includes(v))) && p.pret <= f.max
      && (!f.marimi.length || f.marimi.some((x) => p.marimi?.includes(x))) && (!f.culori.length || f.culori.some((x) => p.culori?.some((c) => c.nume === x)))
      && (!f.reduceri || !!p.pretVechi) && (!f.tip || p.tip === f.tip));
    const s = { popular: (a: Produs, b: Produs) => b.popularitate - a.popularitate, "pret-asc": (a: Produs, b: Produs) => a.pret - b.pret, "pret-desc": (a: Produs, b: Produs) => b.pret - a.pret, noi: (a: Produs, b: Produs) => b.adaugat.localeCompare(a.adaugat) }[sort];
    return q && sort === "popular" ? r : [...r].sort(s);
  }, [base, f, sort, q]);

  useEffect(() => {
    const el = sentinel.current; if (!el) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) setN((x) => x + 8); }, { rootMargin: "300px" });
    io.observe(el); return () => io.disconnect();
  }, [list.length, n]);

  const set = (nf: F) => { setF(nf); setN(12); };
  const active = f.varsta.length + f.marimi.length + f.culori.length + Number(f.reduceri) + Number(!!f.tip) + Number(f.max < maxPret);
  const reset = () => set({ varsta: [], max: maxPret, marimi: [], culori: [], reduceri: false, tip: null });

  return (
    <div className="wrap pb-10">
      <h1 className="h-display text-[2.2rem] md:text-5xl">{q ? <>Rezultate pentru „{q}”</> : title}</h1>
      {intro && !q && <p className="mt-3 max-w-2xl text-lg text-ciocolata-2">{intro}</p>}
      <div className="mt-6 grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside aria-label="Filtre" className="hidden lg:block">
          <div className="sticky top-44 max-h-[calc(100vh-12rem)] overflow-y-auto rounded-[2rem] bg-white p-6 shadow-[var(--shadow-moale)]">
            <div className="mb-5 flex items-center justify-between"><h2 className="h-display text-xl">Filtre</h2>{active > 0 && <button type="button" onClick={reset} className="text-sm font-extrabold underline">Resetează</button>}</div>
            <Filters base={base} f={f} set={set} maxPret={maxPret} idp="d" />
          </div>
        </aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-bold" aria-live="polite"><strong className="num">{list.length}</strong> {list.length === 1 ? "produs" : "produse"}</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setMob(true)} aria-haspopup="dialog" className="btn btn-soft btn-sm lg:hidden"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Filtre{active > 0 && <span className="num rounded-full bg-terra px-2 text-xs text-white">{active}</span>}</button>
              <label htmlFor="sort" className="sr-only">Sortează</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input !min-h-10 !w-auto !py-1 text-sm font-bold">
                <option value="popular">Cele mai populare</option><option value="pret-asc">Preț crescător</option><option value="pret-desc">Preț descrescător</option><option value="noi">Cele mai noi</option>
              </select>
            </div>
          </div>
          {active > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {f.tip && <button type="button" className="chip !min-h-9 bg-unt-l" onClick={() => set({ ...f, tip: null })}>{f.tip}<X className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">elimină filtrul</span></button>}
              {f.varsta.map((v) => <button key={v} type="button" className="chip !min-h-9 bg-unt-l" onClick={() => set({ ...f, varsta: f.varsta.filter((x) => x !== v) })}>{varste.find((x) => x.id === v)?.nume}<X className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">elimină filtrul</span></button>)}
              {f.reduceri && <button type="button" className="chip !min-h-9 bg-unt-l" onClick={() => set({ ...f, reduceri: false })}>Doar reduceri<X className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">elimină filtrul</span></button>}
              <button type="button" className="px-2 text-sm font-extrabold underline" onClick={reset}>Șterge toate filtrele</button>
            </div>
          )}
          <h2 className="sr-only">Produse</h2>
          {list.length ? (
            <>
              <Grid items={list.slice(0, n)} priority={2} />
              {n < list.length && (
                <div ref={sentinel} className="mt-8 text-center">
                  <button type="button" className="btn btn-soft" onClick={() => setN(n + 8)}>Încarcă mai multe ({list.length - n} rămase)</button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-[2rem] bg-white p-10 text-center shadow-[var(--shadow-moale)]">
              <p className="h-display text-xl">Niciun produs nu se potrivește</p>
              <p className="mt-2 text-muted">Încearcă să scoți câteva filtre.</p>
              {active > 0 && <button type="button" onClick={reset} className="btn btn-primary mt-5">Resetează filtrele</button>}
            </div>
          )}
        </div>
      </div>
      <Modal open={mob} onClose={() => setMob(false)} title="Filtre" side id="filtre-mobil">
        <div className="p-5"><Filters base={base} f={f} set={set} maxPret={maxPret} idp="m" /></div>
        <div className="sticky bottom-0 grid grid-cols-2 gap-2 border-t border-linie bg-lapte p-4">
          <button type="button" className="btn btn-soft" onClick={reset}>Resetează</button>
          <button type="button" className="btn btn-primary" onClick={() => setMob(false)}>Arată {list.length}</button>
        </div>
      </Modal>
    </div>
  );
}

function WithParams(props: Props) { const sp = useSearchParams(); return <Inner {...props} sp={sp} />; }
const EMPTY = new URLSearchParams();
/** Fallback-ul static (exportat în HTML) e chiar lista implicită, ca produsele să apară fără să aștepte JS. */
export function Browser(props: Props) {
  return <Suspense fallback={<Inner {...props} sp={EMPTY} />}><WithParams {...props} /></Suspense>;
}
