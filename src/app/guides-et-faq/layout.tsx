import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guides Pratiques & FAQ Assurances — GBS Conseil Paris 16",
  description:
    "Guides complets et réponses d'experts sur la mutuelle santé senior, la prévoyance TNS (Loi Madelin), le Plan d'Épargne Retraite (PER) et les dépassements d'honoraires.",
  alternates: {
    canonical: "https://gbs-conseil.com/guides-et-faq",
  },
  openGraph: {
    title: "Centre de Connaissances & FAQ | GBS Conseil",
    description: "Guides pratiques d'experts pour optimiser votre protection santé, votre prévoyance et votre fiscalité retraite.",
    url: "https://gbs-conseil.com/guides-et-faq",
  },
};

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
