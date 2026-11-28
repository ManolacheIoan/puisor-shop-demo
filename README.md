# Puișor — magazin online demonstrativ

Magazin demonstrativ realizat de Manotek pentru o **firmă fictivă**. Doar frontend: nicio comandă, plată sau dată nu se trimite nicăieri.

Next.js 16 (App Router, export static) · TypeScript · Tailwind CSS 4 · Framer Motion · Zustand (coș + favorite în localStorage) · lucide-react.

## Rulare

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # export static în out/
node scripts/serve.mjs 4561 && node scripts/check.mjs http://localhost:4561/   # test cap-coadă
```

GitHub Pages: `.github/workflows/pages.yml` construiește cu `BASE_PATH=/puisor-shop-demo`.

## Cum adaugi sau modifici produse

Totul e în `content/products.ts` (și textele magazinului în `content/site.ts`).

1. Copiază un obiect din lista `produse` și schimbă `slug` (unic, fără diacritice: devine adresa `/produs/<slug>/`).
2. `cat` = una dintre categorii (`bebelusi`, `haine`, `jucarii`, `carti-creativ`, `camera`, `cadouri`); `tip` = subcategoria din meniu.
3. `varsta`: listă din `0-6l`, `6-12l`, `1-3a`, `3-5a`, `5-8a`.
4. `pret` și, pentru reducere, `pretVechi` (eticheta „−X%” apare singură).
5. `marimi` / `culori` sunt opționale; dacă există mărimi, clientul trebuie să aleagă una.
6. `poze`: numele unei fotografii din `public/images` (fără `-400.webp`), sau `"art:<desen>:<culoare>"` pentru ilustrație (desene: body, shirt, dress, pajama, hoodie, booties, bunny, bear, duck, book, lamp, pillow, gift, card, star; culori: unt, cer, salvie, piersica, roz, menta, bej, alb).
7. Poze noi: pune JPG-ul (~2000 px) într-un folder și rulează `node scripts/images.mjs <folder>`; apoi `node scripts/brand.mjs` pentru imaginile Open Graph. Adaugă sursa în `CREDITS.md`.

Sitemap-ul, paginile de produs și schema.org se generează automat la build.
