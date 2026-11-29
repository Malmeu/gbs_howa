import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Étude & Devis Comparatif Gratuit — GBS Conseil Paris 16",
  description:
    "Demandez votre devis comparatif gratuit sans engagement auprès de plus de 20 partenaires assureurs. Spécialiste Mutuelle Senior, Mutuelle TNS, Prévoyance et PER.",
  alternates: {
    canonical: "https://gbs-conseil.com/devis",
  },
  openGraph: {
    title: "Étude & Devis Comparatif Gratuit | GBS Conseil",
    description: "Comparez les meilleures offres d'assurances de personnes auprès d'un cabinet indépendant à Paris 16e.",
    url: "https://gbs-conseil.com/devis",
  },
};

export default function DevisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
