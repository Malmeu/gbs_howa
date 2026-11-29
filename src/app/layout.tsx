import type { Metadata } from "next";
import "./globals.css";
import { PublicLayoutWrapper } from "@/components/layout/PublicLayoutWrapper";
import { JsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://gbs-conseil.com"),
  title: {
    default: "GBS Conseil — Cabinet de Courtage en Assurances Indépendant | Paris 16e",
    template: "%s | GBS Conseil",
  },
  description:
    "Cabinet de courtage indépendant à Paris 16e depuis 2009. Expert en Mutuelle Santé Senior (sans questionnaire médical), Mutuelle Santé TNS (Loi Madelin), Prévoyance TNS (maintien de revenus dès J3) et Plan d'Épargne Retraite (PER). Étude comparative gratuite auprès de plus de 20 assureurs partenaires.",
  keywords: [
    "courtier assurance Paris 16",
    "GBS Conseil",
    "mutuelle santé senior sans questionnaire médical",
    "mutuelle santé TNS Madelin",
    "prévoyance TNS maintien de revenus",
    "plan épargne retraite PER indépendant",
    "défiscalisation Madelin BNC BIC",
    "courtier indépendant ORIAS 09049612",
    "assurance santé senior 55 ans",
    "courtier prévoyance profession libérale",
  ],
  authors: [{ name: "Grégory Ben Daoud — GBS Conseil" }],
  creator: "GBS Conseil",
  publisher: "GBS Conseil",
  alternates: {
    canonical: "https://gbs-conseil.com",
  },
  openGraph: {
    title: "GBS Conseil — Cabinet de Courtage en Assurances Indépendant | Paris 16e",
    description:
      "Cabinet de courtage indépendant à Paris 16e : Mutuelle Santé Senior, Mutuelle TNS Madelin, Prévoyance TNS et Plan d'Épargne Retraite (PER). Étude comparative gratuite sans engagement.",
    url: "https://gbs-conseil.com",
    siteName: "GBS Conseil",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GBS Conseil — Cabinet de Courtage en Assurances Paris 16",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GBS Conseil — Cabinet de Courtage en Assurances Indépendant",
    description:
      "Expert en assurances de personnes et gestion patrimoniale : Mutuelle Senior, Santé TNS, Prévoyance TNS et PER.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <JsonLd />
      </head>
      <body className="min-h-screen font-sans antialiased text-brand-dark bg-white">
        <PublicLayoutWrapper>{children}</PublicLayoutWrapper>
      </body>
    </html>
  );
}
