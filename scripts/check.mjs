// Verificare cap-coadă: caută → filtrează → produs → coș → checkout → confirmare, la 375 / 768 / 1280 / 1920.
// Folosire: node scripts/check.mjs <url-de-bază-cu-/-la-final>
import { chromium } from "playwright";
const U = process.argv[2] ?? "http://localhost:4561/";
const b = await chromium.launch();
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
for (const w of [375, 768, 1280, 1920]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: w < 800 });
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && errs.push(m.text()));
  const bad = []; p.on("response", (r) => r.status() >= 400 && !r.url().includes("nu-exista") && bad.push(r.status() + " " + r.url()));
  console.log(`\n== ${w}px`);
  await p.goto(U, { waitUntil: "networkidle" });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "fără scroll orizontal");
  ok(await p.isVisible("text=Magazin demonstrativ realizat de Manotek — firmă fictivă. Comenzile nu sunt reale."), "banda demo");
  ok((await p.locator("h1").count()) === 1, "un singur h1");
  // căutare cu sugestii
  const q = p.locator(w < 768 ? "#q-mob" : "#q-desk");
  await q.fill("urs"); await p.waitForTimeout(300);
  ok((await p.locator('[role="option"]').count()) >= 2, "sugestii live la „urs”");
  await q.press("ArrowDown"); await q.press("Enter"); await p.waitForURL(/produs\//);
  ok(p.url().includes("/produs/ursulet"), `Enter pe sugestie → ${new URL(p.url()).pathname}`);
  // pagina de rezultate
  await p.goto(U + "cautare/?q=pijama", { waitUntil: "networkidle" });
  ok((await p.locator("main article").count()) === 3, "căutare „pijama” → 3");
  // categorie + filtre
  await p.goto(U + "categorie/jucarii/", { waitUntil: "networkidle" });
  const cnt = async () => Number(await p.locator('[aria-live="polite"] strong').first().innerText());
  const n0 = await cnt();
  if (w < 1024) { await p.click('button:has-text("Filtre")'); await p.waitForTimeout(400); }
  const scope = p.locator(w < 1024 ? "#filtre-mobil" : 'aside[aria-label="Filtre"]');
  await scope.locator('label:has-text("Doar reduceri") input').check(); await p.waitForTimeout(300);
  const n1 = await cnt();
  ok(n0 === 27 && n1 === 3, `jucării ${n0} → doar reduceri ${n1}`);
  await scope.locator('label:has-text("Doar reduceri") input').uncheck();
  await scope.locator('input[type=range]').fill("60"); await p.waitForTimeout(300);
  ok((await cnt()) === 3, `preț ≤ 60 lei → ${await cnt()}`);
  if (w < 1024) { await p.keyboard.press("Escape"); await p.waitForTimeout(300); ok(!(await p.locator("#filtre-mobil").isVisible()), "Esc închide filtrele"); await p.click('button:has-text("Filtre")'); await p.waitForTimeout(300); }
  await scope.locator('button:has-text("Resetează")').click(); await p.waitForTimeout(200);
  if (w < 1024) { await p.keyboard.press("Escape"); await p.waitForTimeout(300); }
  await p.selectOption("#sort", "pret-asc"); await p.waitForTimeout(400);
  const prices = await p.$$eval("main article p.num > span:first-child", (xs) => xs.map((x) => parseFloat(x.textContent)));
  ok(prices.every((v, i) => !i || prices[i - 1] <= v), `sortare preț crescător (${prices.slice(0, 3)})`);
  await p.goto(U + "produse/", { waitUntil: "networkidle" });
  const first = await p.locator("main article").count();
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(800);
  ok(first === 12 && (await p.locator("main article").count()) > 12, `încărcare progresivă ${first} → ${await p.locator("main article").count()}`);
  // vizualizare rapidă (desktop)
  if (w >= 1024) {
    await p.goto(U + "produse/", { waitUntil: "networkidle" });
    await p.locator('main article button:has-text("Vizualizare rapidă")').first().focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(400);
    ok(await p.locator("#quick").isVisible(), "vizualizare rapidă deschisă");
    await p.keyboard.press("Escape"); await p.waitForTimeout(300); ok(!(await p.locator("#quick").isVisible()), "Esc închide vizualizarea rapidă");
  }
  // produs: mărime obligatorie, cadou, coș
  await p.goto(U + "produs/body-bumbac-steluta/", { waitUntil: "networkidle" });
  ok((await p.title()).includes("Body din bumbac cu mânecă scurtă"), "titlu produs");
  const ld = await p.$$eval('script[type="application/ld+json"]', (xs) => xs.map((x) => JSON.parse(x.textContent)));
  ok(ld.some((x) => x["@type"] === "Product" && x.offers.price === "49.00") && ld.some((x) => x["@type"] === "Store") && ld.some((x) => x["@type"] === "BreadcrumbList"), "schema Store + Product/Offer + Breadcrumb");
  ok((await p.getAttribute('meta[property="og:image"]', "content")).includes("og/body-bumbac-steluta.jpg"), "OG cu poza produsului");
  await p.click('button[aria-label="Imaginea următoare"]'); await p.waitForTimeout(600);
  ok((await p.locator("text=2 / 3").count()) === 1, "galerie: următoarea");
  await p.click('button:has-text("Ghid de mărimi")'); await p.waitForTimeout(300);
  ok(await p.locator("#ghid table").first().isVisible(), "ghid de mărimi în modal"); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  await p.click('button:has-text("Adaugă în coș")'); await p.waitForTimeout(200);
  ok(await p.isVisible("text=Alege o mărime, te rog."), "eroare fără mărime");
  await p.click('[role=radio]:has-text("3–6 luni")'); await p.check('label:has-text("Ambalează-l cadou") input');
  await p.fill("textarea", "La mulți ani!"); await p.click('button:has-text("Adaugă în coș")'); await p.waitForTimeout(900);
  ok(await p.locator("#sertar-cos").isVisible(), "sertarul coșului se deschide");
  ok((await p.locator("#sertar-cos").innerText()).includes("Mai ai"), "bara livrare gratuită");
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  await p.click('main button:has-text("Adaugă la favorite")'); await p.waitForTimeout(300);
  // coș complet
  await p.goto(U + "cos/", { waitUntil: "networkidle" });
  ok((await p.locator("main").innerText()).includes("Ambalat cadou (+10,00 lei)"), "linie cu ambalare cadou");
  await p.click('main button[aria-label="Crește cantitatea"]'); await p.waitForTimeout(200);
  await p.fill("#cupon", "gresit"); await p.click('button:has-text("Aplică")'); await p.waitForTimeout(100);
  ok(await p.isVisible("text=Codul nu e valid"), "cod invalid respins");
  await p.fill("#cupon", "puisor10"); await p.click('button:has-text("Aplică")'); await p.waitForTimeout(200);
  const txt = await p.locator('aside[aria-label="Sumar comandă"]').innerText();
  ok(txt.includes("−9,80 lei") && txt.includes("128,19 lei"), "PUISOR10: 2×49 − 10% + cadou 20 + livrare 19,99 = 128,19 lei");
  ok((await p.locator("main").innerText()).includes("până la livrarea gratuită"), "progres livrare gratuită");
  // checkout
  await p.goto(U + "checkout/", { waitUntil: "networkidle" });
  await p.click('button:has-text("Continuă")'); await p.waitForTimeout(200);
  ok((await p.locator(".err").count()) === 6, `date goale → ${await p.locator(".err").count()} erori`);
  await p.fill("#f-nume", "Ana Popescu"); await p.fill("#f-telefon", "0722 123 456"); await p.fill("#f-email", "ana@exemplu.ro");
  await p.selectOption("#f-judet", "Galați"); await p.fill("#f-oras", "Tecuci"); await p.fill("#f-adresa", "Str. Exemplu 1");
  await p.click('button:has-text("Continuă")'); await p.waitForTimeout(400);
  await p.click('label:has-text("Easybox")'); await p.click('button:has-text("Continuă")'); await p.waitForTimeout(400);
  await p.fill("#f-nr", "4111 1111 1111 1111"); await p.click('button:has-text("Plasează comanda")'); await p.waitForTimeout(200);
  ok(await p.isVisible("text=se acceptă doar cardul de test"), "card real respins");
  await p.click('button:has-text("Completează cu date de test")'); await p.click('button:has-text("Plasează comanda")');
  await p.waitForURL(/comanda-confirmata/, { timeout: 8000 }); await p.waitForTimeout(800);
  ok(/PS-\d{4}-\d{5}/.test(await p.locator("main").innerText()), "confirmare cu număr de comandă");
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem("puisor-demo")).state.cos.length === 0), "coșul se golește");
  // favorite persistă
  await p.goto(U + "favorite/", { waitUntil: "networkidle" });
  ok((await p.locator("main article").count()) === 1, "favorite salvate (după reîncărcare)");
  // mobil: bara de jos
  if (w < 768) ok(await p.locator('nav[aria-label="Navigare rapidă"]').isVisible(), "bara fixă jos pe mobil");
  else ok(!(await p.locator('nav[aria-label="Navigare rapidă"]').isVisible()), "fără bară jos pe desktop");
  // meniu mare din tastatură
  if (w >= 1024) {
    await p.goto(U, { waitUntil: "networkidle" });
    await p.focus('nav[aria-label="Categorii"] button >> nth=2'); await p.keyboard.press("Enter"); await p.waitForTimeout(200);
    ok((await p.locator("text=Vezi toată categoria >> visible=true").count()) === 1, "mega-menu: Enter deschide");
    await p.keyboard.press("Escape"); await p.waitForTimeout(200);
    ok((await p.locator("text=Vezi toată categoria >> visible=true").count()) === 0 && (await p.evaluate(() => document.activeElement.getAttribute("aria-expanded"))) === "false", "mega-menu: Esc închide, focus pe buton");
  }
  // găsitor cadouri
  await p.goto(U + "#gasitor", { waitUntil: "networkidle" });
  for (const t of ["Un bebeluș", "0–6 luni", "Până în 100 lei"]) { await p.click(`#gasitor button:has-text("${t}")`); await p.waitForTimeout(350); }
  ok((await p.locator("#gasitor article").count()) > 0, `găsitor cadouri → ${await p.locator("#gasitor article").count()} idei`);
  for (const path of ["despre/", "contact/", "intrebari-frecvente/", "termeni-si-conditii/", "confidentialitate/", "cookies/", "politica-de-retur/", "cont/", "cont/comenzi/", "categorii/"]) {
    const r = await p.goto(U + path, { waitUntil: "networkidle" }); ok(r.status() === 200 && (await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)), `/${path}`);
  }
  const r404 = await p.goto(U + "nu-exista/"); ok(r404.status() === 404 && (await p.isVisible("text=Hopa!")), "404 prietenos");
  ok(errs.length === 0, `fără erori în consolă ${errs.join(" | ")}`);
  ok(bad.length === 0, `fără resurse lipsă ${bad.join(" | ")}`);
  await ctx.close();
}
const sm = await (await fetch(U + "sitemap.xml")).text();
ok((sm.match(/\/produs\//g) ?? []).length === 72, `sitemap: ${(sm.match(/\/produs\//g) ?? []).length} produse`);
for (const f of ["robots.txt", "og.jpg", "icon.svg", "apple-icon.png"]) { const r = await fetch(U + f); ok(r.ok, `/${f} ${r.status}`); }
console.log(`\n${fails ? fails + " PROBLEME" : "TOTUL OK"}`);
await b.close(); process.exit(fails ? 1 : 0);
