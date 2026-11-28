"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Dialog nativ (<dialog>): capcană de focus, Esc, focus înapoi pe elementul care l-a deschis. */
export function Modal({ open, onClose, title, children, side = false, wide = false, id }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; side?: boolean; wide?: boolean; id?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const back = useRef<Element | null>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { back.current = document.activeElement; d.showModal(); document.documentElement.style.overflow = "hidden"; }
    if (!open && d.open) { d.close(); }
  }, [open]);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    const onC = () => { document.documentElement.style.overflow = ""; (back.current as HTMLElement | null)?.focus?.(); onClose(); };
    d.addEventListener("close", onC); return () => d.removeEventListener("close", onC);
  }, [onClose]);
  const pos = side
    ? "m-0 ml-auto h-dvh max-h-dvh w-full max-w-[440px] rounded-l-[2rem] open:animate-[slidein_.35s_cubic-bezier(.2,.9,.3,1)]"
    : `m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] ${wide ? "max-w-4xl" : "max-w-lg"} rounded-[2rem] open:animate-[pop_.3s_cubic-bezier(.34,1.4,.64,1)]`;
  return (
    <dialog ref={ref} id={id} aria-labelledby={id ? `${id}-t` : undefined} aria-label={id ? undefined : title}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      className={`bg-lapte p-0 text-ciocolata shadow-2xl ${pos}`}>
      <div className={`flex ${side ? "h-full" : "max-h-[92dvh]"} flex-col`}>
        <div className="flex items-center justify-between gap-4 border-b border-linie px-5 py-4 md:px-6">
          <h2 id={id ? `${id}-t` : undefined} className="h-display text-xl">{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} className="grid h-11 w-11 place-items-center rounded-full bg-white hover:bg-lapte-2" aria-label="Închide">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{open && children}</div>
      </div>
    </dialog>
  );
}
