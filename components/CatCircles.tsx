import Link from "next/link";
import { categorii } from "@/content/site";
import { produse } from "@/content/products";
import { catUrl } from "@/lib/util";
import { Photo } from "./Photo";

export function CatCircles({ big = false }: { big?: boolean }) {
  return (
    <ul className={`grid gap-4 ${big ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-3 md:grid-cols-6"}`}>
      {categorii.map((c) => (
        <li key={c.slug}>
          <Link href={catUrl(c.slug)} className={`group flex ${big ? "items-center gap-5 rounded-[2rem] bg-white p-4 shadow-[var(--shadow-moale)]" : "flex-col items-center gap-3 text-center"}`}>
            <span className={`relative block shrink-0 rounded-full p-2 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-2 ${big ? "w-28" : "w-full max-w-[160px]"}`} style={{ background: c.culoare }}>
              <Photo name={c.poza} alt="" sizes="160px" className="aspect-square rounded-full" />
            </span>
            <span>
              <span className={`block font-display font-semibold leading-tight ${big ? "text-xl" : "text-[15px] md:text-[17px]"}`}>{big ? c.nume : c.scurt}</span>
              {big && <span className="mt-1 block text-sm text-ciocolata-2">{c.descriere}</span>}
              {big && <span className="mt-2 block text-sm font-extrabold text-terra">{produse.filter((p) => p.cat === c.slug).length} produse</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
