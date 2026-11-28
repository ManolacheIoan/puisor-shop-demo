// Ilustrații line-art proprii (SVG): placeholder-e premium pentru produse fără fotografie + decor.

export const PASTEL: Record<string, [string, string]> = {
  // [fundal, formă plină]
  unt: ["#fbf1cf", "#f6e3a1"], cer: ["#e3eff8", "#bfd9ee"], salvie: ["#e1ecdc", "#a8c3a0"], piersica: ["#fde3d8", "#f6b8a0"],
  roz: ["#fbe6e8", "#f3c9cf"], menta: ["#e2f3eb", "#bfe3d2"], bej: ["#f5ebdd", "#e2cfb4"], alb: ["#fbefe2", "#fffaf3"],
};

const S = { stroke: "#3d2c2a", strokeWidth: 3.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const L = { ...S, fill: "none" };

const drawings: Record<string, (f: string) => React.ReactNode> = {
  body: (f) => (<>
    <path d="M70 52c8 10 52 10 60 0l26 18-12 22-14-8v60c0 10-12 14-22 6l-8-8-8 8c-10 8-22 4-22-6V84l-14 8-12-22z" fill={f} {...S} />
    <path d="M86 52c4 8 24 8 28 0" {...L} /><circle cx="92" cy="146" r="2.4" fill="#3d2c2a" /><circle cx="108" cy="146" r="2.4" fill="#3d2c2a" />
    <path d="m100 96 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" {...S} strokeWidth={2.6} /></>),
  shirt: (f) => (<>
    <path d="M74 48h52l32 22-14 24-14-8v74H70V86l-14 8-14-24z" fill={f} {...S} /><path d="M86 48c2 12 26 12 28 0" {...L} />
    <circle cx="100" cy="112" r="11" fill="#fff" {...S} strokeWidth={2.6} /><circle cx="92" cy="102" r="6" fill="#fff" {...S} strokeWidth={2.6} /><circle cx="108" cy="102" r="6" fill="#fff" {...S} strokeWidth={2.6} /><circle cx="100" cy="114" r="1.8" fill="#3d2c2a" /></>),
  dress: (f) => (<>
    <path d="M84 42h32l4 30 34 84H46l34-84z" fill={f} {...S} /><path d="M80 72h40" {...L} /><path d="M50 150c10 8 20-6 30 2s20-6 30 2 20-6 30 2 12-4 14-4" {...L} strokeWidth={2.6} />
    <circle cx="100" cy="104" r="6" fill="#fff" {...S} strokeWidth={2.4} /><circle cx="82" cy="126" r="4" fill="#fff" {...S} strokeWidth={2.2} /><circle cx="118" cy="124" r="4" fill="#fff" {...S} strokeWidth={2.2} /></>),
  pajama: (f) => (<>
    <path d="M72 40h56l26 20-10 20-12-6v40H68V74l-12 6-10-20z" fill={f} {...S} /><path d="M70 120h60l4 44h-26l-8-30-8 30H66z" fill={f} {...S} />
    <path d="M84 58c4 6 10 6 12 0 3 6 10 6 13 0" {...L} strokeWidth={2.4} /><path d="M88 92a6 6 0 0 1 10-4 7 7 0 0 1 12 4z" fill="#fff" {...S} strokeWidth={2.2} /></>),
  hoodie: (f) => (<>
    <path d="M78 54c0-22 44-22 44 0l34 20-12 26-12-8v66H68V92l-12 8-12-26z" fill={f} {...S} /><path d="M82 56c6 14 30 14 36 0" {...L} />
    <path d="M94 70v18M106 70v18" {...L} strokeWidth={2.4} /><path d="M80 132h40v22H80z" {...L} strokeWidth={2.6} /></>),
  booties: (f) => (<>
    <path d="M56 70h30v52c0 8 8 12 16 14 8 2 10 18-6 18H58c-8 0-12-6-12-14z" fill={f} {...S} /><path d="M108 62h30v52c0 8 8 12 16 14 8 2 10 18-6 18h-38c-8 0-12-6-12-14z" fill={f} {...S} />
    <path d="M56 84h30M108 76h30" {...L} strokeWidth={2.4} /><circle cx="71" cy="76" r="4" fill="#fff" {...S} strokeWidth={2} /><circle cx="123" cy="68" r="4" fill="#fff" {...S} strokeWidth={2} /></>),
  bunny: (f) => (<>
    <path d="M78 74c-10-30-6-52 4-52s14 24 10 50M122 74c10-30 6-52-4-52s-14 24-10 50" fill={f} {...S} />
    <ellipse cx="100" cy="100" rx="34" ry="30" fill={f} {...S} /><path d="M70 120c-14 10-14 44 30 44s44-34 30-44" fill={f} {...S} />
    <circle cx="88" cy="98" r="3" fill="#3d2c2a" /><circle cx="112" cy="98" r="3" fill="#3d2c2a" /><path d="M96 108c2 3 6 3 8 0" {...L} strokeWidth={2.4} />
    <circle cx="80" cy="108" r="5" fill="#f6b8a0" opacity=".8" /><circle cx="120" cy="108" r="5" fill="#f6b8a0" opacity=".8" /></>),
  bear: (f) => (<>
    <circle cx="70" cy="64" r="14" fill={f} {...S} /><circle cx="130" cy="64" r="14" fill={f} {...S} /><circle cx="100" cy="92" r="36" fill={f} {...S} />
    <path d="M68 124c-10 12-8 40 32 40s42-28 32-40" fill={f} {...S} /><ellipse cx="100" cy="104" rx="14" ry="10" fill="#fff" {...S} strokeWidth={2.6} />
    <circle cx="86" cy="86" r="3" fill="#3d2c2a" /><circle cx="114" cy="86" r="3" fill="#3d2c2a" /><path d="M96 101h8" {...L} strokeWidth={3} /></>),
  duck: (f) => (<>
    <path d="M50 120c0-16 14-24 30-20 0-30 18-44 36-40 20 4 24 30 12 44 22-4 34 6 34 16 0 24-24 40-56 40s-56-16-56-40z" fill={f} {...S} />
    <path d="M128 72c10-2 20 2 24 8-6 4-16 6-26 2" fill="#f6b8a0" {...S} /><circle cx="114" cy="70" r="3" fill="#3d2c2a" /><path d="M78 124c10 10 30 10 40 0" {...L} strokeWidth={2.6} /></>),
  book: (f) => (<>
    <path d="M40 60c20-8 44-8 60 4v96c-16-12-40-12-60-4z" fill={f} {...S} /><path d="M160 60c-20-8-44-8-60 4v96c16-12 40-12 60-4z" fill="#fff" {...S} />
    <path d="M118 86c10-4 22-4 30 0M118 104c10-4 22-4 30 0M118 122c10-4 22-4 26 0" {...L} strokeWidth={2.4} />
    <path d="m70 92 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#fff" {...S} strokeWidth={2.4} /></>),
  lamp: (f) => (<>
    <path d="M64 104c0-30 16-50 36-50s36 20 36 50v34c0 12-10 20-36 20s-36-8-36-20z" fill={f} {...S} />
    <path d="M76 58c-6-10-4-20 4-22M124 58c6-10 4-20-4-22" {...L} /><circle cx="88" cy="100" r="3" fill="#3d2c2a" /><circle cx="112" cy="100" r="3" fill="#3d2c2a" />
    <path d="M96 112l4 4 4-4" fill="#f6b8a0" {...S} strokeWidth={2.4} /><path d="M40 70l-10-6M38 104H26M42 136l-10 6M160 70l10-6M162 104h12M158 136l10 6" {...L} strokeWidth={2.6} opacity=".6" /></>),
  pillow: (f) => (<>
    <path d="M58 132c-24 0-30-30-10-40-4-24 26-38 42-22 10-22 46-18 50 6 22-4 34 22 18 36 10 16-4 30-20 22-8 10-28 10-36 0-12 8-34 6-44-2z" fill={f} {...S} />
    <circle cx="88" cy="108" r="3" fill="#3d2c2a" /><circle cx="116" cy="108" r="3" fill="#3d2c2a" /><path d="M96 118c3 4 9 4 12 0" {...L} strokeWidth={2.4} /></>),
  gift: (f) => (<>
    <rect x="46" y="86" width="108" height="76" rx="10" fill={f} {...S} /><rect x="38" y="70" width="124" height="22" rx="8" fill="#fff" {...S} />
    <path d="M100 70v92" {...L} /><path d="M100 70c-10-22-38-26-38-10s28 10 38 10c10 0 38 6 38-10s-28-12-38 10z" fill="#f6b8a0" {...S} /></>),
  card: (f) => (<>
    <rect x="34" y="58" width="132" height="86" rx="14" fill={f} {...S} /><path d="M34 84h132" {...L} />
    <path d="M58 116c6-12 22-10 22 2 0 12-22 18-22 18s-22-6-22-18c0-12 16-14 22-2z" transform="translate(30 -8) scale(.75)" fill="#fff" {...S} strokeWidth={3} />
    <path d="M112 112h34M112 126h22" {...L} strokeWidth={2.6} /></>),
  star: (f) => (<>
    <path d="m100 40 17 36 40 5-29 27 8 40-36-20-36 20 8-40-29-27 40-5z" fill={f} {...S} />
    <circle cx="90" cy="96" r="3" fill="#3d2c2a" /><circle cx="110" cy="96" r="3" fill="#3d2c2a" /><path d="M94 108c3 4 9 4 12 0" {...L} strokeWidth={2.4} /></>),
};

export function Art({ spec, label, className = "" }: { spec: string; label: string; className?: string }) {
  const [, kind = "star", tone = "unt"] = spec.split(":");
  const [bg, fill] = PASTEL[tone] ?? PASTEL.unt;
  return (
    <div role="img" aria-label={`${label} — ilustrație`} className={`relative grid place-items-center overflow-hidden ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="34" cy="36" r="3" fill={fill} /><circle cx="170" cy="48" r="4" fill={fill} /><circle cx="160" cy="170" r="3" fill={fill} />
        <path d="M24 160c6-8 18-8 22 0 8-2 12 6 6 10H22c-6-2-4-10 2-10z" fill="#fff" opacity=".8" />
      </svg>
      <svg viewBox="0 0 200 200" className="relative h-[78%] w-[78%]" aria-hidden="true">{(drawings[kind] ?? drawings.star)(fill)}</svg>
    </div>
  );
}

export function Cloud({ className = "", fill = "#fff" }: { className?: string; fill?: string }) {
  return (<svg viewBox="0 0 120 60" className={className} aria-hidden="true"><path d="M22 52C8 52 4 36 16 30 14 16 30 8 42 16 48 2 74 2 80 18c14-4 28 6 24 20 12 4 10 14-2 14z" fill={fill} stroke="#3d2c2a" strokeWidth="2.4" strokeLinejoin="round" /></svg>);
}
export function Star({ className = "", fill = "#f6e3a1" }: { className?: string; fill?: string }) {
  return (<svg viewBox="0 0 40 40" className={className} aria-hidden="true"><path d="m20 4 4.6 10 10.4 1.2-7.8 7 2.2 10.4L20 27.4l-9.4 5.2 2.2-10.4-7.8-7L15.4 14z" fill={fill} stroke="#3d2c2a" strokeWidth="2" strokeLinejoin="round" /></svg>);
}
export function Balloon({ className = "", fill = "#f6b8a0" }: { className?: string; fill?: string }) {
  return (<svg viewBox="0 0 50 110" className={className} aria-hidden="true"><path d="M25 4C12 4 4 16 4 30c0 16 12 30 21 32 9-2 21-16 21-32C46 16 38 4 25 4z" fill={fill} stroke="#3d2c2a" strokeWidth="2.2" /><path d="m21 62 4 5 4-5zM25 67c-6 12 6 18 0 30s4 10 2 12" fill="none" stroke="#3d2c2a" strokeWidth="2" strokeLinecap="round" /><path d="M14 22c2-6 6-9 10-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>);
}
export function Bunny({ className = "" }: { className?: string }) {
  return (<svg viewBox="0 0 120 120" className={className} aria-hidden="true">{drawings.bunny("#fffaf3")}</svg>);
}
export function Blob({ className = "", fill }: { className?: string; fill: string }) {
  return (<svg viewBox="0 0 200 200" className={className} aria-hidden="true"><path d="M44 -2c26-14 74-8 100 14s40 62 26 94-50 56-86 54S16 138 6 104 18 12 44-2z" transform="translate(12 20)" fill={fill} /></svg>);
}
