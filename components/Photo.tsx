import { img, srcSet, wideSrcSet } from "@/lib/util";
import { Art } from "./Art";

/** Fotografie WebP responsive (lazy implicit) sau ilustrație placeholder pentru „art:…”. */
export function Photo({ name, alt, sizes, className = "", priority = false, wide = false }: { name: string; alt: string; sizes: string; className?: string; priority?: boolean; wide?: boolean }) {
  if (name.startsWith("art:")) return <Art spec={name} label={alt} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-lapte-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={wide ? `${img(name).replace("-800", "-w828")}` : img(name)} srcSet={wide ? wideSrcSet(name) : srcSet(name)} sizes={sizes} alt={alt}
        width={wide ? 1600 : 800} height={wide ? 1000 : 800} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover" />
    </div>
  );
}
