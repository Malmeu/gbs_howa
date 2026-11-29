import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Le Cabinet GBS Conseil & Grégory Ben Daoud (Courtage Indépendant Paris 16e)",
  description:
    "Découvrez l'histoire de GBS Conseil, cabinet de courtage fondé en 2009 par Grégory Ben Daoud. Plus de 3 000 assurés accompagnés avec rigueur et totale indépendance. Immatriculation ORIAS 09 049 612.",
  alternates: {
    canonical: "https://gbs-conseil.com/le-cabinet",
  },
  openGraph: {
    title: "Le Cabinet GBS Conseil & Grégory Ben Daoud | Courtier Paris 16",
    description:
      "Cabinet de courtage en assurances indépendant situé au 135 Avenue de Versailles, 75016 Paris. Devoir de conseil et sélection impartiale.",
    url: "https://gbs-conseil.com/le-cabinet",
  },
};

export default function LeCabinetPage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* En-tête */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/15 px-3 py-1 rounded-md border border-gbs-gold/25">
            Cabinet Indépendant • Fondé en 2009
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight mt-3">
            L'Excellence du Courtage Indépendant à Paris 16e
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
            Depuis notre cabinet situé au 135 Avenue de Versailles dans le 16e arrondissement de Paris, nous conseillons et protégeons au quotidien plus de 3 000 professionnels libéraux, chefs d'entreprise et particuliers.
          </p>
        </div>

        {/* Section 1 : Portrait & Vision du Dirigeant Fondateur Grégory Ben Daoud */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 text-center md:text-left">
              <div className="relative w-56 aspect-[4/5] sm:w-64 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-lg border-2 border-gbs-gold/30 bg-stone-100">
                <Image
                  src="/gregory-bendaoud.jpg"
                  alt="Grégory Ben Daoud — Fondateur de GBS Conseil"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <div className="font-heading font-extrabold text-xl text-stone-900">
                  Grégory Ben Daoud
                </div>
                <div className="text-xs font-semibold text-gbs-gold-dark mt-0.5">
                  Courtier en assurances depuis 2009
                </div>
                <div className="text-[11px] text-stone-500">
                  Gérant & Fondateur de GBS Conseil
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-2.5 py-1 rounded-md">
                Le Mot du Fondateur
              </span>
              <h2 className="font-heading font-bold text-2xl text-stone-900">
                « Un Conseil Libre, Rigoureux et Résolument Humain »
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                « J'ai créé <strong>GBS Conseil en 2009</strong> avec une conviction forte : l'assuré a besoin d'un véritable allié technique et juridique, capable de lui décrypter les contrats en toute objectivité. Trop souvent, les banques imposent des contrats standardisés avec des marges élevées, tandis que les agents généraux restent limités au catalogue de leur compagnie unique. »
              </p>
              <p className="text-stone-600 text-sm leading-relaxed">
                « En tant que courtier indépendant (COA), nous mettons en concurrence directe un panel de <strong>plus de 20 compagnies partenaires</strong>. Notre seule boussole est l'intérêt de nos <strong>plus de 3 000 adhérents</strong>, que nous accompagnons avec disponibilité et rigueur depuis plus de 15 ans. »
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-stone-700">
                <div className="bg-stone-100 px-3 py-1.5 rounded-lg border border-stone-200">
                  <span className="text-stone-900 font-bold">4,5 / 5 sur Google</span> (52 avis vérifiés)
                </div>
                <div className="bg-stone-100 px-3 py-1.5 rounded-lg border border-stone-200">
                  <span className="text-stone-900 font-bold">+3 000 Adhérents</span> accompagnés
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 : Les Piliers d'Engagement GBS Conseil */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl space-y-6">
          <h2 className="font-heading font-bold text-2xl text-stone-900">
            Nos Principes Déontologiques Fondateurs
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            Immatriculé à l'ORIAS sous le numéro <strong>09 049 612</strong> et contrôlé par l'ACPR, GBS Conseil applique les règles de déontologie les plus strictes du Code des assurances.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
              <span className="font-heading font-extrabold text-sm text-gbs-gold-dark block mb-2">01</span>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                Indépendance Totale
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                Aucun lien capitalistique avec un organisme d'assurance ou un groupe bancaire. Notre liberté garantit une analyse 100% objective.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
              <span className="font-heading font-extrabold text-sm text-gbs-gold-dark block mb-2">02</span>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                Panel de 20+ Assureurs
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                Nous interrogeons les acteurs de référence du marché pour négocier des conditions tarifaires et des niveaux de couverture introuvables en direct.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
              <span className="font-heading font-extrabold text-sm text-gbs-gold-dark block mb-2">03</span>
              <h3 className="font-heading font-bold text-sm text-stone-900 mb-1">
                Conseiller Dédié en Ligne Directe
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                Pas de centre d'appels délocalisé. Vous échangez directement avec Grégory Ben Daoud et l'équipe du cabinet au 09 54 21 30 17.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 : Réglementation & Localisation Paris 16e */}
        <div className="bg-gradient-to-tr from-gbs-anthracite-darker via-gbs-anthracite to-stone-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-stone-800">
          <div className="space-y-4 max-w-lg">
            <h3 className="font-heading font-bold text-2xl text-white">
              Venez nous rencontrer à Paris 16e
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              Nos bureaux vous accueillent du lundi au vendredi de 9h30 à 19h30 pour un bilan personnalisé de votre situation patrimoniale, santé et prévoyance.
            </p>
            <div className="space-y-3 text-xs text-stone-300">
              <div>
                <span className="text-[11px] text-stone-400 font-semibold uppercase block">Adresse du Cabinet</span>
                <span>135 Avenue de Versailles, 75016 Paris</span>
              </div>
              <div>
                <span className="text-[11px] text-stone-400 font-semibold uppercase block">Ligne Directe</span>
                <a href="tel:+33954213017" className="hover:text-white transition-colors font-bold text-sm">09 54 21 30 17</a>
              </div>
              <div>
                <span className="text-[11px] text-stone-400 font-semibold uppercase block">Enregistrement Réglementaire</span>
                <span>N° ORIAS : 09 049 612 (vérifiable sur orias.fr) • RCS Paris 511 220 873</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col gap-3 w-full sm:w-auto">
            <Link
              href="/devis"
              className="py-3.5 px-6 rounded-lg bg-white text-stone-900 font-semibold text-xs hover:bg-stone-100 text-center transition-colors shadow-sm"
            >
              Nous contacter au cabinet
            </Link>
            <Link
              href="/devis"
              className="py-3.5 px-6 rounded-lg bg-gbs-gold hover:bg-gbs-gold-dark text-white font-semibold text-xs text-center transition-colors shadow-sm"
            >
              Demander une étude en ligne
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
