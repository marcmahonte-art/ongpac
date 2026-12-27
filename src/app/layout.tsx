import type { Metadata } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ONG PAC | Programme Alimentaire Chrétien — Partage ton pain avec celui qui a faim",
    template: "%s | ONG PAC — Programme Alimentaire Chrétien",
  },
  description:
    "L'ONG PAC (Programme Alimentaire Chrétien) agit pour la sécurité alimentaire, l'aide humanitaire et la résilience communautaire avec dignité, impartialité et transparence.",
  openGraph: {
    title: "ONG PAC | Programme Alimentaire Chrétien",
    description:
      "Nourrir, soutenir et espérer. Découvrez les programmes d'aide alimentaire, de subvention des denrées, de rations humanitaires et de résilience agricole de l'ONG PAC.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-pac-white text-pac-dark">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-none focus:bg-pac-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Aller au contenu principal
        </a>
        <SiteHeader />
        <main id="contenu-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
