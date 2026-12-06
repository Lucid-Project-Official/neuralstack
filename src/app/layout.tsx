import type { Metadata } from "next";
import { Fraunces, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Neural Stack — Revue de la sauvegarde cérébrale",
    template: "%s · Neural Stack",
  },
  description:
    "Revue scientifique ouverte : état de l’art sourcé sur la capture, le stockage, la synchronisation et les limites d’une éventuelle pile corticale.",
  openGraph: {
    title: "Neural Stack",
    description:
      "État de l’art sourcé de la sauvegarde cérébrale — journal de veille et chapitres techniques.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${fraunces.variable} ${sourceSans.variable} ${ibmMono.variable} site-bg min-h-screen antialiased`}
      >
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
