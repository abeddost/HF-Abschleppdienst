import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { CallBar } from "@/components/CallBar";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["opsz"],
});

const body = Instrument_Sans({
  variable: "--font-body-face",
  subsets: ["latin"],
});

const description = `Abschleppdienst und Pannenhilfe aus ${site.city} für Mainz, Wiesbaden, Frankfurt, Darmstadt und Rüsselsheim${
  site.open24h ? ", rund um die Uhr" : ""
}. Ein Anruf genügt: ${site.phoneDisplay}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Abschleppdienst ${site.city} & Rhein-Main | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    title: `Abschleppdienst ${site.city} & Rhein-Main | ${site.name}`,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#06080d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#inhalt"
          className="sr-only z-[60] rounded-full bg-signal px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Zum Inhalt springen
        </a>
        <Effects />
        <Header />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
