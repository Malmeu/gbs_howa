import Link from "next/link";
import { ArrowRight, Check, TrendingUp, ShieldCheck, HeartHandshake } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mutuelle Santé TNS & Loi Madelin (Professions Libérales & Indépendants)",
  description:
    "Complémentaire santé pour Travailleurs Non Salariés (TNS), professions libérales (BNC) et gérants majoritaires (BIC). Déductibilité fiscale Madelin à 100%, dépassements jusqu'à 400% et téléconsultation 24/7.",
  alternates: {
    canonical: "https://gbs-conseil.com/nos-assurances/mutuelle-sante-tns",
  },
  openGraph: {
    title: "Mutuelle Santé TNS & Loi Madelin | GBS Conseil Paris 16",
    description:
      "Optimisez votre protection santé et défiscalisez 100% de vos cotisations grâce aux contrats Madelin sélectionnés par GBS Conseil.",
    url: "https://gbs-conseil.com/nos-assurances/mutuelle-sante-tns",
  },
};

export default function MutuelleSanteTnsPage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* En-tête */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-gbs-gold/15 text-gbs-gold-dark text-xs font-bold px-3.5 py-1 rounded-md mb-3 border border-gbs-gold/25">
            Pôle Santé Indépendants & Dirigeants
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight">
            Mutuelle Santé TNS & Loi Madelin
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            La protection santé conçue pour les professions libérales, artisans, commerçants et chefs d'entreprise : cotisations 100% déductibles de votre bénéfice imposable.
          </p>
        </div>

        {/* 1. LES AVANTAGES MAJEURS TNS */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-8">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-stone-900">
              Pourquoi choisir une mutuelle spécifiquement labellisée TNS Madelin ?
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              En tant qu'indépendant, vous ne bénéficiez pas d'une mutuelle d'entreprise co-financée. La Loi Madelin vous permet de déduire l'intégralité de vos cotisations pour faire financer votre santé par votre économie d'impôt.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 font-extrabold text-xs">
                Madelin
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Déductibilité Fiscale Madelin
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Les cotisations santé sont déduites à 100% de votre BNC, BIC ou rémunération de gérance art. 62. À une tranche d'imposition de 30% ou 41%, votre mutuelle vous coûte presque moitié moins cher.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-700 font-extrabold text-xs">
                400% BRSS
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Spécialistes Secteur 2
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Remboursement jusqu'à 400% du tarif de base de la Sécurité Sociale pour absorber les dépassements d'honoraires des chirurgiens et spécialistes sans reste à charge.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 font-extrabold text-xs">
                24h/7j
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Téléconsultation & Gain de Temps
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Accès illimité à des médecins généralistes et spécialistes en visio 24h/24 et 7j/7 avec ordonnance électronique immédiate pour ne pas perdre une demi-journée de travail en salle d'attente.
              </p>
            </div>
          </div>

          {/* Cartouche Ayants droit */}
          <div className="bg-gbs-sand border border-gbs-gold/30 rounded-2xl p-6 text-xs text-stone-800 leading-relaxed space-y-2">
            <div className="font-heading font-bold text-sm text-stone-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-gbs-gold-dark" />
              <span>Couverture de la Famille et Conjoint Collaborateur</span>
            </div>
            <p className="text-stone-700">
              Votre conjoint collaborateur et vos enfants peuvent être rattachés à votre contrat TNS Madelin. Leurs cotisations bénéficient également du cadre fiscal avantageux de la Loi Madelin sous réserve de rattachement au régime des indépendants.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-100 justify-between items-center">
            <div className="text-xs text-stone-500">
              Cabinet de courtage indépendant • Négociation auprès de plus de 20 assureurs TNS
            </div>

            <Link
              href="/devis?branche=mutuelle-sante-tns"
              className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3.5 rounded-xl shadow-md text-sm transition-colors cursor-pointer"
            >
              <span>Demander mon étude Mutuelle TNS Madelin</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
