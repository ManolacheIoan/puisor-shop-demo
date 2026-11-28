import type { CatSlug, Varsta } from "./site";

/*
  CATALOGUL — produse-EXEMPLU (nume generice, fără mărci reale). Prețuri orientative în lei.
  Pentru a adăuga un produs: copiază un obiect, schimbă `slug` (unic, fără diacritice), restul câmpurilor.
  `poze`: numele unei fotografii din public/images (ex. "urs3") SAU "art:<desen>" pentru placeholder ilustrat
  (desene: body, bunny, bear, duck, book, lamp, gift, card, shirt, dress, pajama, hoodie, booties, pillow, star).
  `etichete`: "nou" | "reducere" | "bestseller" | "cadou" (reducere se pune automat când există pretVechi).
*/

export type Eticheta = "nou" | "reducere" | "bestseller" | "cadou";
export type Culoare = { nume: string; hex: string };
export type Pentru = "toti" | "fete" | "baieti";

export type Produs = {
  slug: string;
  nume: string;
  cat: CatSlug;
  tip: string;
  varsta: Varsta[];
  pret: number;
  pretVechi?: number;
  marimi?: string[];
  culori?: Culoare[];
  poze: string[];
  descriere: string;
  detalii?: string[];
  etichete: Eticheta[];
  pentru?: Pentru;
  popularitate: number; // 1–100, pentru sortare [exemplu]
  adaugat: string; // AAAA-LL-ZZ
  stoc?: boolean;
};

const C = {
  alb: { nume: "Alb lapte", hex: "#FBF6EE" },
  salvie: { nume: "Salvie", hex: "#A8C3A0" },
  piersica: { nume: "Piersică", hex: "#F6B8A0" },
  cer: { nume: "Albastru cer", hex: "#BFD9EE" },
  unt: { nume: "Galben unt", hex: "#F6E3A1" },
  roz: { nume: "Roz pal", hex: "#F3C9CF" },
  menta: { nume: "Mentă", hex: "#BFE3D2" },
  bej: { nume: "Bej", hex: "#E2CFB4" },
  cacao: { nume: "Cacao", hex: "#8A6550" },
};

const BEBE = ["0–3 luni", "3–6 luni", "6–9 luni", "9–12 luni"];
const COPII = ["1–2 ani", "2–3 ani", "3–4 ani", "5–6 ani", "7–8 ani"];

export const produse: Produs[] = [
  // ——— Bebeluși 0–12 luni
  { slug: "body-bumbac-steluta", nume: "Body din bumbac Steluță", cat: "bebelusi", tip: "Body-uri", varsta: ["0-6l", "6-12l"], pret: 49, pretVechi: 59, marimi: BEBE, culori: [C.alb, C.salvie], poze: ["body1", "art:body:unt", "art:star:cer"], descriere: "Un body simplu și moale, cu capse la umăr și între picioare, ca schimbatul să fie ușor. Bun de purtat zi și noapte.", detalii: ["Capse ușor de deschis", "Cusături plate, pe interior", "Mânecă scurtă"], etichete: ["reducere", "bestseller"], popularitate: 96, adaugat: "2026-09-02" },
  { slug: "set-doua-body-uri-ursulet", nume: "Set 2 body-uri Ursuleț", cat: "bebelusi", tip: "Body-uri", varsta: ["0-6l", "6-12l"], pret: 79, marimi: BEBE, culori: [C.roz, C.cer], poze: ["body2", "art:body:roz"], descriere: "Două body-uri cu mânecă scurtă, unul uni și unul cu ursuleți. Perfect pentru zilele cu multe schimburi.", detalii: ["Set de 2 bucăți", "Capse la umăr", "Imprimeu ursuleți"], etichete: ["nou"], popularitate: 82, adaugat: "2026-11-10" },
  { slug: "salopeta-bumbac-somnoros", nume: "Salopetă din bumbac Somnoros", cat: "bebelusi", tip: "Salopete", varsta: ["0-6l", "6-12l"], pret: 89, marimi: BEBE, culori: [C.salvie, C.bej], poze: ["salopeta1", "art:pajama:salvie"], descriere: "Salopetă întreagă, cu fermoar pe toată lungimea și botoșei întorși, ca piciorușele să stea la cald.", detalii: ["Fermoar cu protecție la bărbie", "Manșete întoarse la mâini"], etichete: [], popularitate: 69, adaugat: "2026-08-14" },
  { slug: "caciulita-tricotata-norisor", nume: "Căciuliță tricotată Norișor", cat: "bebelusi", tip: "Căciulițe", varsta: ["0-6l", "6-12l"], pret: 45, marimi: ["0–6 luni", "6–12 luni"], culori: [C.cer, C.menta, C.alb], poze: ["caciula2", "caciula1"], descriere: "Căciuliță tricotată, cu moț pufos. Ține de cald la plimbările de toamnă, fără să strângă.", etichete: ["nou"], popularitate: 70, adaugat: "2026-10-20" },
  { slug: "botosei-tricotati-pufi", nume: "Botoșei tricotați Pufi", cat: "bebelusi", tip: "Botoșei", varsta: ["0-6l", "6-12l"], pret: 39, marimi: ["0–6 luni", "6–12 luni"], culori: [C.menta, C.alb], poze: ["pantofi1", "caciula1", "art:booties:menta"], descriere: "Botoșei moi, tricotați, cu șnur care îi ține pe picior. Asortați cu căciulițele noastre.", etichete: ["cadou"], popularitate: 58, adaugat: "2026-07-30" },
  { slug: "paturica-crosetata-floare-de-lapte", nume: "Păturică croșetată Floare de lapte", cat: "bebelusi", tip: "Păturici", varsta: ["0-6l", "6-12l", "1-3a"], pret: 139, pretVechi: 169, culori: [C.roz, C.menta], poze: ["patura2", "patura1", "art:star:roz"], descriere: "Păturică rotundă, croșetată în model de floare. Merge în cărucior, pe pătuț sau ca decor în cameră.", detalii: ["Diametru aproximativ 90 cm [de confirmat]", "Lucrată în model floare"], etichete: ["reducere", "bestseller", "cadou"], popularitate: 94, adaugat: "2026-06-11" },
  { slug: "zornaitoare-lemn-bila", nume: "Zornăitoare din lemn Bila", cat: "bebelusi", tip: "Zornăitoare", varsta: ["0-6l", "6-12l"], pret: 49, poze: ["zornaitoare", "art:bear:bej"], descriere: "Zornăitoare sculptată dintr-o bucată, cu o bilă care se rostogolește înăuntru. Sunet blând, ușor de apucat.", etichete: ["bestseller"], popularitate: 88, adaugat: "2026-05-04" },
  { slug: "inel-dentitie-luna", nume: "Inel de dentiție Luna", cat: "bebelusi", tip: "Dentiție", varsta: ["0-6l", "6-12l"], pret: 35, poze: ["hainute", "art:star:bej"], descriere: "Inel de lemn cu mărgele, pentru gingiile sensibile din perioada primilor dințișori.", etichete: [], popularitate: 61, adaugat: "2026-04-18" },

  { slug: "set-trei-body-uri-pastel", nume: "Set 3 body-uri pastel", cat: "bebelusi", tip: "Body-uri", varsta: ["0-6l", "6-12l"], pret: 119, pretVechi: 139, marimi: BEBE, poze: ["rafturi", "body2", "art:body:menta"], descriere: "Trei body-uri în nuanțe de mentă, roz și lapte, cu mânecă lungă. Garderoba de bază pentru primele luni.", detalii: ["Set de 3 bucăți", "Capse la umăr și între picioare"], etichete: ["reducere", "nou"], popularitate: 86, adaugat: "2026-11-22" },
  { slug: "sosetute-curcubeu-5-perechi", nume: "Șosetuțe Curcubeu, 5 perechi", cat: "bebelusi", tip: "Botoșei", varsta: ["0-6l", "6-12l", "1-3a"], pret: 45, marimi: ["0–6 luni", "6–12 luni", "1–2 ani"], poze: ["sosete1", "art:booties:unt"], descriere: "Cinci perechi de șosetuțe în culori pastel, cu elastic moale care nu strânge piciorușul.", etichete: ["nou", "cadou"], popularitate: 73, adaugat: "2026-11-24" },
  { slug: "scutec-muselina-nisip", nume: "Scutec de muselină Nisip", cat: "bebelusi", tip: "Păturici", varsta: ["0-6l", "6-12l"], pret: 59, culori: [C.bej, C.alb], poze: ["asternut", "art:star:bej"], descriere: "Muselină moale și aerisită, bună de înfășat, de pus pe umăr sau de întins pe pătură la plimbare.", detalii: ["Dimensiune aproximativă 120 × 120 cm [de confirmat]"], etichete: [], popularitate: 64, adaugat: "2026-10-12" },

  // ——— Haine copii 1–8 ani
  { slug: "tricou-bumbac-soricel", nume: "Tricou din bumbac Șoricel", cat: "haine", tip: "Tricouri", varsta: ["1-3a", "3-5a", "5-8a"], pret: 49, marimi: COPII, culori: [C.unt, C.cer, C.alb], poze: ["tricou1", "tricou2", "art:shirt:unt"], descriere: "Tricou lejer din bumbac moale, cu guler rotund care nu strânge. Rezistă la joacă și la multe spălări.", etichete: ["nou"], popularitate: 70, adaugat: "2026-11-02" },
  { slug: "rochita-in-margareta", nume: "Rochiță cu buline Margareta", cat: "haine", tip: "Rochițe", varsta: ["1-3a", "3-5a", "5-8a"], pret: 119, pretVechi: 149, marimi: COPII, culori: [C.roz], poze: ["rochita1", "art:dress:piersica"], descriere: "Rochiță roz pal cu buline, guler rotunjit și mânecă lungă. Pentru aniversări, botezuri și fotografii de familie.", etichete: ["reducere", "cadou"], pentru: "fete", popularitate: 74, adaugat: "2026-06-25" },
  { slug: "pijama-norisori", nume: "Pijama cu animăluțe", cat: "haine", tip: "Pijamale", varsta: ["1-3a", "3-5a", "5-8a"], pret: 85, marimi: COPII, culori: [C.cer, C.roz], poze: ["pijama1", "art:pajama:cer"], descriere: "Pijama din bumbac subțire, cu elefănței și alte animăluțe desenate. Pentru seri liniștite.", etichete: ["bestseller"], popularitate: 75, adaugat: "2026-03-12" },
  { slug: "pijama-iarna-stelute", nume: "Pijama de iarnă Steluțe", cat: "haine", tip: "Pijamale", varsta: ["1-3a", "3-5a", "5-8a"], pret: 99, pretVechi: 119, marimi: COPII, culori: [C.unt, C.salvie], poze: ["pijama2", "art:pajama:unt"], descriere: "Pijama mai groasă, cu manșete la mâini și la glezne, pentru nopțile reci de iarnă.", etichete: ["reducere"], popularitate: 71, adaugat: "2026-10-28" },
  { slug: "pulover-tricotat-laptic", nume: "Pulover tricotat Lăptic", cat: "haine", tip: "Hanorace", varsta: ["1-3a", "3-5a", "5-8a"], pret: 129, marimi: COPII, culori: [C.alb, C.bej], poze: ["pulover1", "art:hoodie:alb"], descriere: "Pulover tricotat, în culoarea laptelui, care se asortează cu orice. Cald, dar nu greu.", etichete: ["nou", "cadou"], popularitate: 69, adaugat: "2026-11-15" },
  { slug: "hanorac-ursulet-cacao", nume: "Hanorac Ursuleț Cacao", cat: "haine", tip: "Hanorace", varsta: ["1-3a", "3-5a", "5-8a"], pret: 119, marimi: COPII, culori: [C.cacao, C.bej], poze: ["pulover2", "art:hoodie:bej"], descriere: "Hanorac cu șnururi și buzunar, într-o nuanță caldă de cacao. Pentru dimineți răcoroase.", etichete: [], pentru: "toti", popularitate: 63, adaugat: "2026-09-19" },

  { slug: "cardigan-tricotat-macesa", nume: "Cardigan tricotat Măceșă", cat: "haine", tip: "Hanorace", varsta: ["1-3a", "3-5a", "5-8a"], pret: 139, marimi: COPII, culori: [C.roz, C.alb], poze: ["cardigan", "art:hoodie:roz"], descriere: "Cardigan cu nasturi și model tricotat la guler. Se poartă peste rochițe, tricouri și pijamale.", etichete: ["nou", "cadou"], pentru: "fete", popularitate: 81, adaugat: "2026-11-19" },
  { slug: "pulover-dungi-camp", nume: "Pulover cu dungi Câmp", cat: "haine", tip: "Hanorace", varsta: ["1-3a", "3-5a", "5-8a"], pret: 119, marimi: COPII, poze: ["pulover3", "art:hoodie:salvie"], descriere: "Pulover tricotat cu dungi în verde, galben și roz pal, ca un câmp de flori primăvara.", etichete: [], popularitate: 66, adaugat: "2026-10-08" },
  { slug: "pulover-brodat-galbenele", nume: "Pulover brodat Gălbenele", cat: "haine", tip: "Hanorace", varsta: ["1-3a", "3-5a"], pret: 129, pretVechi: 149, marimi: COPII.slice(0, 3), poze: ["decor", "art:hoodie:piersica"], descriere: "Pulover în nuanță de piersică, cu floricele brodate pe piept. Cald, moale și foarte fotogenic.", etichete: ["reducere"], popularitate: 70, adaugat: "2026-09-29" },
  { slug: "cizme-cauciuc-baltica", nume: "Cizme de cauciuc Bălțică", cat: "haine", tip: "Încălțăminte", varsta: ["1-3a", "3-5a", "5-8a"], pret: 89, marimi: ["22", "24", "26", "28", "30", "32"], culori: [C.unt], poze: ["cizme", "art:booties:unt"], descriere: "Cizme galbene, ușor de încălțat, pentru sărituri prin toate bălțile din parc.", detalii: ["Mărimile sunt numerele de încălțăminte (EU)"], etichete: ["bestseller"], popularitate: 83, adaugat: "2026-09-15" },

  // ——— Jucării
  { slug: "ursulet-plus-bruno", nume: "Ursuleț din pluș Bruno", cat: "jucarii", tip: "Pluș", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 99, poze: ["urs3", "urs1"], descriere: "Bruno e moale, pufos și exact cât trebuie de mare pentru îmbrățișări. Un prieten pentru somn și călătorii.", detalii: ["Înălțime aproximativă 30 cm [de confirmat]"], etichete: ["bestseller", "cadou"], popularitate: 99, adaugat: "2026-02-08" },
  { slug: "ursulet-plus-lapte", nume: "Ursuleț din pluș Lapte", cat: "jucarii", tip: "Pluș", varsta: ["6-12l", "1-3a", "3-5a"], pret: 79, poze: ["urs2", "art:bear:alb"], descriere: "Un ursuleț alb, mic și cuminte, care încape în orice geantă de plimbare.", etichete: ["nou"], popularitate: 74, adaugat: "2026-11-05" },
  { slug: "iepuras-plus-moli", nume: "Iepuraș din pluș Moli", cat: "jucarii", tip: "Pluș", varsta: ["0-6l", "6-12l", "1-3a", "3-5a"], pret: 89, pretVechi: 109, culori: [C.roz, C.cer], poze: ["cosiepurasi", "art:bunny:roz", "art:bunny:cer"], descriere: "Moli are urechi lungi și moi, numai bune de ținut în mânuță. Cadoul clasic pentru un bebeluș.", etichete: ["reducere", "cadou"], popularitate: 85, adaugat: "2026-04-02" },
  { slug: "cuburi-lemn-cifre", nume: "Cuburi din lemn cu cifre", cat: "jucarii", tip: "Cuburi", varsta: ["1-3a", "3-5a"], pret: 89, poze: ["cuburi2", "art:star:unt"], descriere: "Cuburi din lemn cu cifre și litere, pentru turnuri, număratul și primele jocuri cu forme.", etichete: [], popularitate: 76, adaugat: "2026-03-28" },
  { slug: "cos-cuburi-orasel", nume: "Coș cu cuburi Orășelul", cat: "jucarii", tip: "Cuburi", varsta: ["1-3a", "3-5a", "5-8a"], pret: 159, pretVechi: 189, poze: ["cuburi1", "art:gift:unt"], descriere: "Un coș plin cu căsuțe, acoperișuri și mașinuțe din lemn. Din ele se construiește un oraș întreg.", etichete: ["reducere", "bestseller"], popularitate: 87, adaugat: "2026-05-20" },
  { slug: "sortator-forme-lemn", nume: "Sortator de forme din lemn", cat: "jucarii", tip: "Educative", varsta: ["1-3a", "3-5a"], pret: 99, poze: ["sortator", "art:star:salvie"], descriere: "Forme colorate care se potrivesc pe bețișoare. Exersează culorile, formele și răbdarea.", etichete: ["cadou"], popularitate: 80, adaugat: "2026-06-03" },
  { slug: "trenulet-lemn-locomotiva", nume: "Trenuleț din lemn Locomotiva", cat: "jucarii", tip: "Jucării din lemn", varsta: ["1-3a", "3-5a", "5-8a"], pret: 139, poze: ["tren", "art:star:bej"], descriere: "Locomotivă cu vagon, pe roți care se învârt ușor. Pentru drumuri lungi prin sufragerie.", etichete: [], popularitate: 68, adaugat: "2026-01-22" },
  { slug: "curcubeu-stivuibil", nume: "Curcubeu stivuibil", cat: "jucarii", tip: "Jucării din lemn", varsta: ["1-3a", "3-5a", "5-8a"], pret: 119, poze: ["curcubeu", "art:star:piersica"], descriere: "Arcuri în culori pastel care se așază unele în altele sau devin poduri, tuneluri și leagăne.", etichete: ["nou", "bestseller"], popularitate: 93, adaugat: "2026-11-18" },
  { slug: "elefantei-lemn-echilibru", nume: "Set elefănței din lemn", cat: "jucarii", tip: "Jucării din lemn", varsta: ["3-5a", "5-8a"], pret: 79, poze: ["elefanti"], descriere: "Trei elefănței care se pot așeza unul peste altul. Joc de echilibru pentru mâini mici.", etichete: [], popularitate: 52, adaugat: "2026-02-15" },
  { slug: "puzzle-podea-24-piese", nume: "Puzzle de podea, 24 de piese", cat: "jucarii", tip: "Puzzle", varsta: ["3-5a", "5-8a"], pret: 59, poze: ["puzzle", "art:star:cer"], descriere: "Piese mari, ușor de prins, pentru primul puzzle făcut pe covor, împreună cu părinții.", etichete: [], popularitate: 60, adaugat: "2026-07-09" },
  { slug: "ratusca-baie-pip", nume: "Rățușca de baie Pip", cat: "jucarii", tip: "Baie", varsta: ["6-12l", "1-3a", "3-5a"], pret: 29, poze: ["rata1", "rata2"], descriere: "Rățușca galbenă care plutește și face baia mai veselă. Mică, simplă, iubită de toți.", etichete: ["bestseller"], popularitate: 84, adaugat: "2026-03-01" },

  { slug: "iepuras-crosetat-fluturel", nume: "Iepuraș croșetat Fluturel", cat: "jucarii", tip: "Pluș", varsta: ["0-6l", "6-12l", "1-3a", "3-5a"], pret: 95, poze: ["amigurumi", "art:bunny:salvie"], descriere: "Iepuraș croșetat de mână, cu căciuliță și salopetă. Fiecare e puțin diferit. [exemplu]", etichete: ["nou", "cadou"], popularitate: 88, adaugat: "2026-11-25" },
  { slug: "iepuras-plus-lavanda", nume: "Iepuraș din pluș Lavandă", cat: "jucarii", tip: "Pluș", varsta: ["6-12l", "1-3a", "3-5a"], pret: 69, poze: ["iepuras2", "art:bunny:roz"], descriere: "Un iepuraș mov, cu blăniță scurtă și urechi lungi. Prieten de joacă și de drumuri lungi.", etichete: [], popularitate: 58, adaugat: "2026-07-21" },
  { slug: "animalute-lemn-set-4", nume: "Animăluțe din lemn, set de 4", cat: "jucarii", tip: "Jucării din lemn", varsta: ["1-3a", "3-5a", "5-8a"], pret: 99, poze: ["animale", "art:star:bej"], descriere: "Un iepure, o girafă, un urs și o vulpe din lemn natur, cu margini rotunjite. Pentru povești inventate.", etichete: ["bestseller", "cadou"], popularitate: 90, adaugat: "2026-08-05" },
  { slug: "litere-cifre-lemn", nume: "Litere și cifre din lemn", cat: "jucarii", tip: "Educative", varsta: ["3-5a", "5-8a"], pret: 69, poze: ["domino", "art:star:unt"], descriere: "Litere și cifre mari, din lemn, pentru primele cuvinte, numărat și jocuri pe covor.", etichete: [], popularitate: 62, adaugat: "2026-06-17" },
  { slug: "carucior-de-tras-lemn", nume: "Căruț de tras din lemn", cat: "jucarii", tip: "Jucării din lemn", varsta: ["1-3a", "3-5a"], pret: 89, poze: ["vagon", "art:star:piersica"], descriere: "Un căruț pe roți, cu șnur, care merge după cel mic prin toată casa. Bun pentru primii pași.", etichete: ["nou"], popularitate: 69, adaugat: "2026-11-01" },
  { slug: "casuta-papusilor-vila-lalelelor", nume: "Căsuța păpușilor Vila Lalelelor", cat: "jucarii", tip: "Jucării din lemn", varsta: ["3-5a", "5-8a"], pret: 289, pretVechi: 329, poze: ["casuta", "mobilier"], descriere: "Căsuță pe două etaje, cu acoperiș roșu, balcon și ferestre care se deschid. Un cadou mare, pentru ani de joacă.", detalii: ["Înălțime aproximativă 45 cm [de confirmat]", "Mobilierul se vinde separat"], etichete: ["reducere", "cadou"], popularitate: 84, adaugat: "2026-10-22" },
  { slug: "mobilier-casuta-papusilor", nume: "Set mobilier pentru căsuța păpușilor", cat: "jucarii", tip: "Jucării din lemn", varsta: ["3-5a", "5-8a"], pret: 129, poze: ["mobilier", "casuta"], descriere: "Canapea, fotoliu și măsuță cu căniță și bol, în miniatură. Se potrivește în Vila Lalelelor.", etichete: [], popularitate: 60, adaugat: "2026-10-22" },

  // ——— Cărți și creativ
  { slug: "carte-ilustrata-noapte-buna-puisor", nume: "Carte ilustrată „Noapte bună, Puișor”", cat: "carti-creativ", tip: "Cărți ilustrate", varsta: ["1-3a", "3-5a"], pret: 45, poze: ["carti", "art:book:unt"], descriere: "O poveste scurtă despre un pui care își ia rămas-bun de la toate lucrurile din casă înainte de somn.", detalii: ["32 de pagini [exemplu]", "Ilustrații mari, text puțin"], etichete: ["nou", "cadou"], popularitate: 78, adaugat: "2026-11-12" },
  { slug: "carte-cartonata-prietenii-din-padure", nume: "Carte cartonată „Prietenii din pădure”", cat: "carti-creativ", tip: "Cărți cartonate", varsta: ["6-12l", "1-3a"], pret: 35, poze: ["cartijucarii", "art:book:salvie", "art:bunny:salvie"], descriere: "Pagini groase, colțuri rotunjite și animale simple de recunoscut. Prima bibliotecă a celor mici.", etichete: [], popularitate: 65, adaugat: "2026-05-11" },
  { slug: "carte-cartonata-sunetele-fermei", nume: "Carte cartonată „Sunetele fermei”", cat: "carti-creativ", tip: "Cărți cartonate", varsta: ["6-12l", "1-3a"], pret: 39, pretVechi: 49, poze: ["art:book:piersica", "art:duck:unt"], descriere: "Cine face „mu” și cine face „mac”? O carte de citit cu voce tare, cu multă imitare.", etichete: ["reducere"], popularitate: 49, adaugat: "2026-04-07" },
  { slug: "set-colorat-curcubeu", nume: "Set de colorat Curcubeu", cat: "carti-creativ", tip: "Colorat", varsta: ["3-5a", "5-8a"], pret: 55, poze: ["creioane2", "creioane1"], descriere: "Creioane colorate și creioane cerate într-o cutie, plus un caiet cu contururi de desenat.", etichete: ["cadou"], popularitate: 71, adaugat: "2026-08-21" },
  { slug: "plastilina-moale-pastel", nume: "Plastilină moale, 6 culori pastel", cat: "carti-creativ", tip: "Plastilină", varsta: ["3-5a", "5-8a"], pret: 39, poze: ["plastilina", "art:star:roz"], descriere: "Plastilină moale, ușor de modelat de mâini mici, în șase culori pastel care se combină frumos.", etichete: ["nou"], popularitate: 67, adaugat: "2026-10-30" },

  // ——— Camera copilului
  { slug: "lampa-veghe-puiut", nume: "Lampă de veghe Puiuț", cat: "camera", tip: "Lămpi de veghe", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 129, pretVechi: 149, poze: ["lampa1", "art:lamp:piersica"], descriere: "Lumină caldă și slabă, cât să nu fie întuneric de tot. Se aprinde cu o atingere ușoară.", detalii: ["Lumină caldă, reglabilă [de confirmat]", "Reîncărcabilă prin USB [de confirmat]"], etichete: ["reducere", "bestseller", "cadou"], popularitate: 95, adaugat: "2026-02-27" },
  { slug: "lampa-veghe-pisicuta", nume: "Lampă de veghe Pisicuța", cat: "camera", tip: "Lămpi de veghe", varsta: ["1-3a", "3-5a", "5-8a"], pret: 99, poze: ["lampa2", "art:lamp:cer"], descriere: "O pisicuță moale care luminează blând. Copiii o pot lua cu ei în pat.", etichete: ["nou"], popularitate: 73, adaugat: "2026-11-08" },
  { slug: "perna-decorativa-nor", nume: "Pernă decorativă Nor", cat: "camera", tip: "Perne", varsta: ["1-3a", "3-5a", "5-8a"], pret: 69, culori: [C.cer, C.alb, C.unt], poze: ["perna1", "art:pillow:cer", "camera1"], descriere: "Pernă în formă de nor, pentru pat, fotoliu sau colțul de citit.", etichete: [], popularitate: 68, adaugat: "2026-06-30" },
  { slug: "cos-depozitare-impletit", nume: "Coș de depozitare împletit", cat: "camera", tip: "Depozitare", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 89, poze: ["cos2", "art:gift:bej"], descriere: "Coș împletit, cu mânere, pentru jucării, păturici sau scutece. Ordinea arată și frumos.", etichete: [], popularitate: 57, adaugat: "2026-01-14" },
  { slug: "mobil-patut-ocean", nume: "Mobil pentru pătuț Ocean", cat: "camera", tip: "Mobile pătuț", varsta: ["0-6l", "6-12l"], pret: 149, poze: ["mobil", "camera2"], descriere: "Căluți de mare și corali din fetru, care se rotesc încet deasupra pătuțului.", detalii: ["Se prinde de pătuț sau de tavan [de confirmat]"], etichete: ["cadou"], popularitate: 75, adaugat: "2026-09-25" },

  { slug: "set-trei-carti-cartonate", nume: "Set 3 cărți cartonate „Prima mea bibliotecă”", cat: "carti-creativ", tip: "Cărți cartonate", varsta: ["6-12l", "1-3a"], pret: 89, pretVechi: 105, poze: ["carti", "cartijucarii", "art:book:cer"], descriere: "Trei cărți cu pagini groase: animale, culori și forme. Pentru primele seri de citit împreună.", etichete: ["reducere", "cadou"], popularitate: 77, adaugat: "2026-11-14" },
  { slug: "lampa-perete-luna", nume: "Lampă de perete Luna", cat: "camera", tip: "Lămpi de veghe", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 149, poze: ["luna", "art:lamp:unt"], descriere: "O lună plină pe peretele camerei, cu lumină caldă și blândă. Perfectă deasupra pătuțului.", detalii: ["Lumină caldă [de confirmat]", "Se prinde pe perete [de confirmat]"], etichete: ["nou", "bestseller"], popularitate: 89, adaugat: "2026-11-21" },
  { slug: "raft-perete-norisor", nume: "Raft de perete Norișor", cat: "camera", tip: "Depozitare", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 119, poze: ["raft2", "art:pillow:alb"], descriere: "Raft din lemn deschis la culoare, cu cârlige dedesubt. Pentru cărți, jucării preferate și hăinuțe.", etichete: [], popularitate: 59, adaugat: "2026-08-28" },

  // ——— Cadouri
  { slug: "cutie-cadou-nou-nascut", nume: "Cutie cadou Nou-născut", cat: "cadouri", tip: "Cutii cadou", varsta: ["0-6l"], pret: 199, poze: ["cadou1", "funda", "body1", "patura1"], descriere: "Un body, o păturică, o zornăitoare și o felicitare, așezate frumos într-o cutie cu fundă.", detalii: ["Body din bumbac Steluță", "Păturică croșetată", "Zornăitoare din lemn", "Felicitare cu mesajul tău"], etichete: ["cadou", "bestseller"], popularitate: 91, adaugat: "2026-03-18" },
  { slug: "cutie-cadou-botez", nume: "Cutie cadou Botez", cat: "cadouri", tip: "Cutii cadou", varsta: ["0-6l", "6-12l"], pret: 249, poze: ["cadou2", "camera2", "art:gift:cer"], descriere: "Pentru ziua cea mare: păturică, ursuleț din pluș, mobil pentru pătuț și o felicitare.", detalii: ["Păturică croșetată", "Ursuleț din pluș Lapte", "Mobil pentru pătuț", "Felicitare"], etichete: ["cadou"], popularitate: 83, adaugat: "2026-07-02" },
  { slug: "cutie-cadou-prima-aniversare", nume: "Cutie cadou Prima aniversare", cat: "cadouri", tip: "Cutii cadou", varsta: ["6-12l", "1-3a"], pret: 229, pretVechi: 269, poze: ["baloane1", "curcubeu", "art:gift:piersica"], descriere: "Un an! Curcubeu stivuibil, carte cartonată, rățușcă de baie și o felicitare de sărbătoare.", detalii: ["Curcubeu stivuibil", "Carte cartonată", "Rățușca de baie", "Felicitare"], etichete: ["cadou", "reducere"], popularitate: 79, adaugat: "2026-10-05" },
  { slug: "cutie-cadou-zi-de-nastere", nume: "Cutie cadou Ziua de naștere", cat: "cadouri", tip: "Cutii cadou", varsta: ["3-5a", "5-8a"], pret: 179, poze: ["baloane2", "cuburi2", "art:gift:unt"], descriere: "Set de colorat, plastilină, puzzle și o felicitare. Un cadou din care iese o după-amiază întreagă de joacă.", detalii: ["Set de colorat", "Plastilină pastel", "Puzzle de podea", "Felicitare"], etichete: ["cadou", "nou"], popularitate: 76, adaugat: "2026-11-20" },
  { slug: "card-cadou-50", nume: "Card cadou 50 lei", cat: "cadouri", tip: "Carduri cadou", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 50, poze: ["plic1", "art:card:salvie"], descriere: "Când nu știi ce să alegi, lasă-i pe părinți să aleagă. Primești codul pe e-mail. [exemplu]", etichete: ["cadou"], popularitate: 54, adaugat: "2026-01-05" },
  { slug: "card-cadou-100", nume: "Card cadou 100 lei", cat: "cadouri", tip: "Carduri cadou", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 100, poze: ["plic1", "art:card:piersica"], descriere: "Când nu știi ce să alegi, lasă-i pe părinți să aleagă. Primești codul pe e-mail. [exemplu]", etichete: ["cadou"], popularitate: 56, adaugat: "2026-01-05" },
  { slug: "card-cadou-200", nume: "Card cadou 200 lei", cat: "cadouri", tip: "Carduri cadou", varsta: ["0-6l", "6-12l", "1-3a", "3-5a", "5-8a"], pret: 200, poze: ["plic1", "art:card:cer"], descriere: "Când nu știi ce să alegi, lasă-i pe părinți să aleagă. Primești codul pe e-mail. [exemplu]", etichete: ["cadou"], popularitate: 55, adaugat: "2026-01-05" },
];

/** Perechi „Cumpărate des împreună” [exemplu]; dacă lipsesc, se aleg automat din alte categorii. */
export const impreuna: Record<string, string[]> = {
  "body-bumbac-steluta": ["caciulita-tricotata-norisor", "botosei-tricotati-pufi"],
  "ursulet-plus-bruno": ["carte-ilustrata-noapte-buna-puisor", "lampa-veghe-puiut"],
  "lampa-veghe-puiut": ["carte-ilustrata-noapte-buna-puisor", "pijama-norisori"],
  "pijama-norisori": ["lampa-veghe-pisicuta", "carte-ilustrata-noapte-buna-puisor"],
  "curcubeu-stivuibil": ["sortator-forme-lemn", "cuburi-lemn-cifre"],
};
