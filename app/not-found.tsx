import Link from "next/link";
import { Bunny, Cloud, Star, Balloon } from "@/components/Art";
export const metadata = { title: "Pagina nu există", robots: { index: false } };
export default function NotFound() {
  return (
    <div className="wrap relative grid place-items-center py-16 text-center">
      <Cloud className="float-slow absolute left-[10%] top-6 w-24" /><Cloud className="float-slower absolute right-[10%] top-24 w-20" fill="#fffaf3" />
      <div className="relative">
        <span className="h-display block text-[7rem] leading-none text-piersica md:text-[10rem]" aria-hidden="true">404</span>
        <Bunny className="wobble absolute -bottom-6 left-1/2 w-28 -translate-x-1/2" />
        <Balloon className="float-slow absolute -right-10 -top-4 w-12" /><Star className="absolute -left-8 bottom-6 w-9" />
      </div>
      <h1 className="h-display mt-12 text-3xl md:text-4xl">Hopa! Pagina asta s-a ascuns.</h1>
      <p className="mt-3 max-w-md text-lg text-ciocolata-2">Poate s-a jucat de-a v-ați ascunselea. Hai înapoi la lucrurile frumoase.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-primary">Înapoi acasă</Link><Link href="/produse/" className="btn btn-soft">Vezi colecția</Link></div>
    </div>
  );
}
