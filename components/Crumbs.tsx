import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_URL } from "@/lib/util";

/** Breadcrumbs vizibile + schema.org BreadcrumbList. */
export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["/", "Acasă"], ...items];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([h, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE_URL + h })) };
  return (
    <nav aria-label="Breadcrumb" className="wrap pb-4 pt-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-1 text-sm font-bold text-muted">
        {all.map(([h, n], i) => (
          <li key={h} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
            {i === all.length - 1 ? <span aria-current="page" className="text-ciocolata">{n}</span> : <Link href={h} className="hover:text-ciocolata hover:underline">{n}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
