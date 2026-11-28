import { AlertTriangle } from "lucide-react";
import { Crumbs } from "./Crumbs";
export function Legal({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return (<><Crumbs items={[[path, title]]} />
    <article className="wrap max-w-3xl">
      <h1 className="h-display text-[2.2rem] md:text-5xl">{title}</h1>
      <p className="mt-5 flex items-center gap-2 rounded-2xl bg-unt-l p-4 font-extrabold"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />Text exemplu — de verificat cu un specialist înainte de folosire.</p>
      <div className="prose-puisor mt-6">{children}</div>
    </article></>);
}
