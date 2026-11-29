// Toate textele și datele firmei. Firma „Puișor” este FICTIVĂ — magazin demonstrativ realizat de Manotek.

export const site = {
  nume: "Puișor",
  numeLung: "Puișor — Magazin pentru cei mici",
  slogan: "Lucruri mici pentru bucurii mari",
  descriere: "Jucării, hăinuțe, cărți și cadouri alese cu grijă pentru bebeluși și copii până la 8 ani. Rezervi online și ridici din magazinul nostru din Tecuci.",
  oras: "Tecuci",
  telefon: "07XX XXX XXX",
  email: "comenzi@exemplu.ro",
  instagram: "@puisor.shop",
  program: "Luni–Vineri 9:00–18:00, Sâmbătă 9:00–14:00 [exemplu]",
  adresa: "Str. Exemplu nr. 1, Tecuci [exemplu]",
  demo: "Magazin demonstrativ realizat de Manotek — firmă fictivă. Rezervările nu sunt reale.",
  promoBar: "Rezervi online, ridici din magazinul din Tecuci",
};

export const livrare = {
  pragGratuit: 200,
  metode: [
    { id: "curier", nume: "Curier la adresă", pret: 19.99, termen: "1–3 zile lucrătoare", nota: "[exemplu]" },
    { id: "easybox", nume: "Easybox / locker", pret: 14.99, termen: "1–3 zile lucrătoare", nota: "[exemplu]" },
  ],
  ambalareCadou: 10,
};

export const cupoane: Record<string, number> = { PUISOR10: 10 };

export type CatSlug = "bebelusi" | "haine" | "jucarii" | "carti-creativ" | "camera" | "cadouri";

export const categorii: { slug: CatSlug; nume: string; scurt: string; descriere: string; culoare: string; tipuri: string[]; poza: string }[] = [
  { slug: "bebelusi", nume: "Bebeluși 0–12 luni", scurt: "Bebeluși", descriere: "Body-uri moi, păturici, zornăitoare și tot ce trebuie în primul an.", culoare: "var(--color-piersica)", tipuri: ["Body-uri", "Salopete", "Căciulițe", "Botoșei", "Păturici", "Zornăitoare", "Dentiție"], poza: "body1" },
  { slug: "haine", nume: "Haine copii 1–8 ani", scurt: "Haine", descriere: "Hăinuțe comode, din materiale plăcute, pentru joacă și pentru zile speciale.", culoare: "var(--color-cer)", tipuri: ["Tricouri", "Rochițe", "Pijamale", "Hanorace", "Încălțăminte"], poza: "cardigan" },
  { slug: "jucarii", nume: "Jucării", scurt: "Jucării", descriere: "Pluș, lemn, cuburi și puzzle-uri care cresc odată cu cei mici.", culoare: "var(--color-unt)", tipuri: ["Pluș", "Jucării din lemn", "Cuburi", "Puzzle", "Educative", "Baie"], poza: "urs3" },
  { slug: "carti-creativ", nume: "Cărți și creativ", scurt: "Cărți", descriere: "Povești de seară, cărți cartonate și seturi pentru micii artiști.", culoare: "var(--color-salvie)", tipuri: ["Cărți ilustrate", "Cărți cartonate", "Colorat", "Plastilină"], poza: "creioane2" },
  { slug: "camera", nume: "Camera copilului", scurt: "Cameră", descriere: "Lumini calde, perne pufoase și coșuri pentru jucării.", culoare: "var(--color-cer)", tipuri: ["Lămpi de veghe", "Perne", "Depozitare", "Mobile pătuț", "Corturi de joacă"], poza: "lampa1" },
  { slug: "cadouri", nume: "Cadouri", scurt: "Cadouri", descriere: "Cutii cadou gata făcute și carduri cadou. Le ambalăm noi, frumos.", culoare: "var(--color-piersica)", tipuri: ["Cutii cadou", "Carduri cadou"], poza: "cadou1" },
];

export type Varsta = "0-6l" | "6-12l" | "1-3a" | "3-5a" | "5-8a";
export const varste: { id: Varsta; nume: string; scurt: string }[] = [
  { id: "0-6l", nume: "0–6 luni", scurt: "0–6 l" },
  { id: "6-12l", nume: "6–12 luni", scurt: "6–12 l" },
  { id: "1-3a", nume: "1–3 ani", scurt: "1–3 ani" },
  { id: "3-5a", nume: "3–5 ani", scurt: "3–5 ani" },
  { id: "5-8a", nume: "5–8 ani", scurt: "5–8 ani" },
];

export const beneficii = [
  { icon: "Store", titlu: "Rezervi online", text: "Îți păstrăm produsele 3 zile. [exemplu]" },
  { icon: "RotateCcw", titlu: "Retur în 14 zile", text: "Simplu, fără întrebări incomode." },
  { icon: "Gift", titlu: "Ambalare cadou", text: "Hârtie, fundiță și felicitare: +10 lei." },
  { icon: "Wallet", titlu: "Plătești în magazin", text: "Numerar sau card, la ridicare. [exemplu]" },
] as const;

export const faq: { grup: string; intrebari: [string, string][] }[] = [
  {
    grup: "Rezervare și ridicare",
    intrebari: [
      ["Cum funcționează rezervarea?", "Pui produsele în coș, alegi ziua în care treci pe la noi și trimiți rezervarea. Te sunăm sau îți scriem când totul e pregătit."],
      ["Cât timp îmi păstrați produsele?", "3 zile de la ziua aleasă. Dacă nu ajungi, ne scrii și mai păstrăm puțin. [exemplu]"],
      ["Cum plătesc?", "În magazin, la ridicare, numerar sau cu cardul. Nu plătești nimic online. [exemplu]"],
      ["Livrați acasă?", "Momentan nu. Toate produsele se ridică din magazinul nostru din Tecuci."],
    ],
  },
  {
    grup: "Retur",
    intrebari: [
      ["Pot returna un produs?", "Da, în 14 zile de la primire, dacă produsul e nefolosit și are etichetele. Detalii în Politica de retur."],
      ["Cum primesc banii înapoi?", "În cel mult 14 zile de la primirea returului, în contul pe care ni-l indici. [exemplu]"],
    ],
  },
  {
    grup: "Mărimi",
    intrebari: [
      ["Cum aleg mărimea potrivită?", "Pe fiecare pagină de haine găsești „Ghid de mărimi”, cu înălțimea pe vârste. Dacă ești între două mărimi, alege-o pe cea mai mare: cei mici cresc repede."],
      ["Pot schimba mărimea?", "Da. Ne scrii, iar noi îți trimitem mărimea potrivită, dacă e pe stoc. [exemplu]"],
    ],
  },
  {
    grup: "Cadouri",
    intrebari: [
      ["Puteți ambala produsul cadou?", "Da. Bifează „Ambalează-l cadou” pe pagina produsului (+10 lei) și scrie mesajul pentru felicitare."],
      ["Poate ridica altcineva cadoul?", "Da. Scrie la observații numele persoanei, iar noi îi dăm pachetul gata ambalat."],
      ["Cum folosesc cardul cadou?", "Îl primești în magazin, într-un plic, și îl poți folosi la orice cumpărătură. [exemplu]"],
    ],
  },
];

export const comenziExemplu = [
  { nr: "PS-24817", data: "12 noiembrie 2026", total: 238.0, stare: "Ridicată", produse: 3 },
  { nr: "PS-23590", data: "28 octombrie 2026", total: 129.0, stare: "Ridicată", produse: 1 },
  { nr: "PS-22104", data: "3 septembrie 2026", total: 87.99, stare: "Returnată", produse: 2 },
];

export const instagram = ["rafturi", "amigurumi", "luna", "animale", "cizme", "casuta"];

export const ghidMarimi = {
  bebelusi: [
    ["0–3 luni", "56–62 cm", "3–6 kg"],
    ["3–6 luni", "62–68 cm", "6–8 kg"],
    ["6–9 luni", "68–74 cm", "8–9 kg"],
    ["9–12 luni", "74–80 cm", "9–10,5 kg"],
  ],
  copii: [
    ["1–2 ani", "80–92 cm", "10–13 kg"],
    ["2–3 ani", "92–98 cm", "13–15 kg"],
    ["3–4 ani", "98–104 cm", "15–17 kg"],
    ["5–6 ani", "110–116 cm", "18–21 kg"],
    ["7–8 ani", "122–128 cm", "22–26 kg"],
  ],
};
