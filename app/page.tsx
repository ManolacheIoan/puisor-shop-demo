import { preload } from "react-dom";
import { srcSet, img } from "@/lib/util";
import { produse } from "@/content/products";
import { AgeShop, Benefits, Deals, GiftBanner, GiftFinder, Hero, InstaGrid, Newsletter, SectionHead } from "@/components/Home";
import { Grid } from "@/components/ProductCard";
import { CatCircles } from "@/components/CatCircles";

export default function Home() {
  preload(img("camera2"), { as: "image", imageSrcSet: srcSet("camera2"), imageSizes: "(min-width:768px) 560px, 92vw", fetchPriority: "high" });
  const noi = [...produse].sort((a, b) => b.adaugat.localeCompare(a.adaugat)).slice(0, 8);
  const best = produse.filter((p) => p.etichete.includes("bestseller")).sort((a, b) => b.popularitate - a.popularitate).slice(0, 4);
  return (
    <>
      <Hero />
      <Benefits />
      <section className="wrap py-12" aria-labelledby="cat-t">
        <SectionHead eyebrow="Ce cauți azi?" title="Categorii" id="cat-t" link={["/categorii/", "Toate categoriile"]} />
        <CatCircles />
      </section>
      <AgeShop />
      <section className="wrap py-12" aria-labelledby="noi-t">
        <SectionHead eyebrow="Proaspăt sosite" title="Produse noi" id="noi-t" link={["/produse/?sort=noi", "Vezi toate noutățile"]} />
        <Grid items={noi} />
      </section>
      <Deals />
      <GiftFinder />
      <section className="wrap py-12" aria-labelledby="best-t">
        <SectionHead eyebrow="Îndrăgite de părinți · exemplu" title="Bestsellers" id="best-t" link={["/produse/", "Vezi colecția"]} />
        <Grid items={best} />
      </section>
      <GiftBanner />
      <Newsletter />
      <InstaGrid />
    </>
  );
}
