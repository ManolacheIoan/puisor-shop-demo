"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Lock, Package } from "lucide-react";
import { comenziExemplu } from "@/content/site";
import { lei } from "@/lib/util";

export function ContactForm() {
  const [v, setV] = useState({ nume: "", email: "", mesaj: "", acord: false });
  const [e, setE] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  if (ok) return <div className="card p-8 text-center" role="status"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-salvie"><Check className="h-8 w-8" aria-hidden="true" /></span><p className="h-display mt-4 text-2xl">Mulțumim, am primit mesajul!</p><p className="mt-2 text-muted">De fapt nu l-am primit: e un formular demonstrativ și nu trimite nimic. Într-un magazin real, ți-am răspunde în aceeași zi lucrătoare.</p></div>;
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault(); const x: Record<string, string> = {};
    if (v.nume.trim().length < 2) x.nume = "Scrie-ne numele tău."; if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Adresă de e-mail validă, te rog.";
    if (v.mesaj.trim().length < 10) x.mesaj = "Mesajul e prea scurt (minim 10 caractere)."; if (!v.acord) x.acord = "Bifează acordul pentru prelucrarea datelor.";
    setE(x); const f = Object.keys(x)[0]; if (f) document.getElementById(`c-${f}`)?.focus(); else setOk(true);
  };
  const a = (k: string) => ({ id: `c-${k}`, "aria-invalid": !!e[k], "aria-describedby": e[k] ? `ce-${k}` : undefined });
  return (
    <form noValidate onSubmit={submit} className="card space-y-4 p-6 md:p-8">
      <label className="field" htmlFor="c-nume"><span>Nume</span><input className="input" autoComplete="name" value={v.nume} onChange={(x) => setV({ ...v, nume: x.target.value })} {...a("nume")} />{e.nume && <p id="ce-nume" className="err">{e.nume}</p>}</label>
      <label className="field" htmlFor="c-email"><span>E-mail</span><input type="email" className="input" autoComplete="email" value={v.email} onChange={(x) => setV({ ...v, email: x.target.value })} {...a("email")} />{e.email && <p id="ce-email" className="err">{e.email}</p>}</label>
      <label className="field" htmlFor="c-mesaj"><span>Mesaj</span><textarea className="input min-h-32" value={v.mesaj} onChange={(x) => setV({ ...v, mesaj: x.target.value })} {...a("mesaj")} />{e.mesaj && <p id="ce-mesaj" className="err">{e.mesaj}</p>}</label>
      <label className="flex items-start gap-3 text-sm font-semibold" htmlFor="c-acord"><input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#a8432a]" checked={v.acord} onChange={(x) => setV({ ...v, acord: x.target.checked })} {...a("acord")} />Sunt de acord cu prelucrarea datelor conform <Link href="/confidentialitate/" className="underline">Politicii de confidențialitate</Link>.</label>
      {e.acord && <p id="ce-acord" className="err">{e.acord}</p>}
      <button className="btn btn-primary">Trimite mesajul</button>
      <p className="text-xs font-semibold text-muted">Formular demonstrativ: nu se trimite nimic.</p>
    </form>
  );
}

export function LoginForm() {
  const [msg, setMsg] = useState(false);
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); setMsg(true); }} className="card mx-auto max-w-md space-y-4 p-6 md:p-8">
      <label className="field" htmlFor="l-email"><span>E-mail</span><input id="l-email" type="email" className="input" autoComplete="off" /></label>
      <label className="field" htmlFor="l-parola"><span>Parolă</span><input id="l-parola" type="password" className="input" autoComplete="off" /></label>
      <button className="btn btn-primary w-full"><Lock className="h-5 w-5" aria-hidden="true" />Intră în cont</button>
      {msg && <p className="rounded-2xl bg-unt-l p-3 text-sm font-bold" role="status">Contul este doar vizual în acest demo. <Link href="/cont/comenzi/" className="underline">Vezi un exemplu de „Rezervările mele”</Link>.</p>}
      <p className="text-center text-sm font-semibold text-muted">Nu ai cont? Îl poți crea la prima rezervare. <span className="tbd">exemplu</span></p>
    </form>
  );
}

export function Orders() {
  return (
    <ul className="space-y-3">
      {comenziExemplu.map((c) => (
        <li key={c.nr} className="card flex flex-wrap items-center gap-4 p-5">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cer-l"><Package className="h-6 w-6" aria-hidden="true" /></span>
          <span className="flex-1"><span className="block font-extrabold">Rezervarea {c.nr} <span className="tbd">exemplu</span></span><span className="text-sm text-muted">{c.data} · {c.produse} {c.produse === 1 ? "produs" : "produse"}</span></span>
          <span className={`tag ${c.stare === "Ridicată" ? "tag-nou" : "tag-bestseller"}`}>{c.stare}</span>
          <span className="num font-extrabold">{lei(c.total)}</span>
        </li>
      ))}
    </ul>
  );
}
