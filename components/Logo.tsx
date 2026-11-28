import Link from "next/link";

/** Puiul stilizat: formă plină galben-unt + contur line-art. */
export function Chick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 10c-10 0-17 8-17 17 0 3 1 6 2 8-4 3-6 8-6 12 0 7 9 11 21 11s23-4 23-12c0-7-5-12-11-14 2-2 3-5 3-8 0-8-6-14-15-14z" fill="#f6e3a1" stroke="#3d2c2a" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M26 6c2 2 3 4 3 6M32 4v6" stroke="#3d2c2a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="27" cy="25" r="2.2" fill="#3d2c2a" /><circle cx="22" cy="31" r="3" fill="#f6b8a0" />
      <path d="M36 27l7 2-7 3z" fill="#f6b8a0" stroke="#3d2c2a" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M24 44c4 5 14 6 20 1" stroke="#3d2c2a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 rounded-2xl ${className}`} aria-label="Puișor — pagina principală">
      <Chick className="h-10 w-10 shrink-0 md:h-11 md:w-11" />
      <span className="flex flex-col">
        <span className="block font-display text-[1.55rem] font-semibold leading-[1.15] tracking-tight md:text-[1.7rem]">Puișor</span>
        <span className="hidden pt-0.5 text-[11px] font-bold leading-none tracking-wide text-muted sm:block">pentru cei mici</span>
      </span>
    </Link>
  );
}
