import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_URL, og } from "@/lib/util";
import { DemoBand, Header, MobileBar, Toast } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { CartDrawer } from "@/components/Cart";
import { QuickView } from "@/components/QuickView";

const nunito = Nunito({ subsets: ["latin", "latin-ext"], variable: "--font-nunito", display: "swap" });
const fredoka = Baloo_2({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-fredoka", display: "swap" });

const title = "Puișor — jucării, hăinuțe și cadouri pentru cei mici (demo)";
const description = "Magazin online demonstrativ pentru bebeluși și copii: jucării din lemn și pluș, haine, cărți, camera copilului și cutii cadou. Firmă fictivă.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: title, template: "%s | Puișor (demo)" },
  description,
  alternates: { canonical: "./" },
  openGraph: og(title, description, "./"),
  twitter: { card: "summary_large_image", title, description, images: ["og.jpg"] },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#fff8f0", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Store", name: site.numeLung,
  description: "Magazin demonstrativ realizat de Manotek pentru o firmă fictivă. " + site.descriere,
  url: SITE_URL + "/", image: SITE_URL + "/og.jpg", logo: SITE_URL + "/icon.svg", telephone: site.telefon, email: site.email,
  priceRange: "lei", currenciesAccepted: "RON", paymentAccepted: "Card, Ramburs",
  address: { "@type": "PostalAddress", addressLocality: site.oras, addressRegion: "Galați", addressCountry: "RO" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${nunito.variable} ${fredoka.variable}`}>
      <body className="font-sans antialiased">
        <a href="#continut" className="skip">Sari la conținut</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <DemoBand />
          <Header />
          <main id="continut" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileBar />
          <CartDrawer />
          <QuickView />
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
