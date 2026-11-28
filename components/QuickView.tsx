"use client";
import { useUI } from "@/lib/store";
import { getProdus, varstaText } from "@/lib/util";
import { Modal } from "./Modal";
import { Photo } from "./Photo";
import { BuyBox } from "./BuyBox";
import { Price, Tags, Txt } from "./Bits";

export function QuickView() {
  const { quick, setQuick } = useUI();
  const p = quick ? getProdus(quick) : undefined;
  return (
    <Modal open={!!p} onClose={() => setQuick(null)} title={p ? "Vizualizare rapidă" : ""} wide id="quick">
      {p && (
        <div className="grid gap-6 p-5 md:grid-cols-2 md:p-6">
          <Photo name={p.poze[0]} alt={p.nume} sizes="(min-width:768px) 420px, 90vw" className="aspect-square rounded-[1.5rem]" />
          <div className="space-y-4">
            <Tags p={p} max={3} />
            <h3 className="h-display text-2xl">{p.nume}</h3>
            <p className="text-sm font-bold text-muted">Vârstă recomandată: {varstaText(p)}</p>
            <Price p={p} big />
            <p className="text-ciocolata-2"><Txt>{p.descriere}</Txt></p>
            <BuyBox p={p} compact onAdded={() => setTimeout(() => setQuick(null), 700)} />
          </div>
        </div>
      )}
    </Modal>
  );
}
