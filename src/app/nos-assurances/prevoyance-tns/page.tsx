import Link from "next/link";
import { ArrowRight, Check, Shield, TrendingUp, AlertTriangle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prévoyance TNS & Maintien de Revenus (Professions Libérales & Loi Madelin)",
  description:
    "Maintien de revenus pour professionnels libéraux, médicaux et gérants TNS : indemnités journalières dès le 3ème jour (relais carence 90 jours), rente d'invalidité sur barème 100% professionnel et couverture des frais généraux du cabinet.",
  alternates: {
    canonical: "https://gbs-conseil.com/nos-assurances/prevoyance-tns",
  },
  openGraph: {
    title: "Prévoyance TNS & Maintien de Revenus | GBS Conseil Paris 16",
    description:
      "Audit de carence gratuit pour libéraux (CARMF, CARPIMKO, CNBF, CIPAV). Sécurisez vos revenus et votre cabinet en cas d'accident ou de maladie.",
    url: "https://gbs-conseil.com/nos-assurances/prevoyance-tns",
  },
};

export default function PrevoyanceTnsPage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* En-tête */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-gbs-gold/15 text-gbs-gold-dark text-xs font-bold px-3.5 py-1 rounded-md mb-3 border border-gbs-gold/25">
            Pôle Prévoyance &amp; Maintien de Revenus
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight">
            Prévoyance TNS &amp; Protection de Revenus
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Le bouclier financier indispensable des professions libérales, experts, consultants et chefs d&apos;entreprise face aux accidents et arrêts maladie.
          </p>
        </div>

        {/* Diagnostic : La réalité des régimes obligatoires */}
        <div className="bg-amber-50/70 border border-amber-200/90 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-amber-900 font-heading font-extrabold text-lg">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Le constat des régimes obligatoires : 90 jours de carence sans revenus</span>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            La quasi-totalité des caisses professionnelles (<strong>CARMF</strong> pour les médecins, <strong>CARPIMKO</strong> pour les kinés et infirmiers, <strong>CNBF</strong> pour les avocats, <strong>CIPAV</strong> pour les consultants) imposent un délai de carence de <strong>90 jours</strong> en cas d&apos;arrêt de travail. Durant ces 3 premiers mois, vous ne percevez aucune indemnité de votre régime obligatoire, alors que vos charges de cabinet et personnelles continuent de courir.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between border-t border-amber-200/60 text-xs">
            <span className="text-stone-600 font-medium">
              GBS Conseil audite gratuitement votre couverture actuelle et compare plus de 20 partenaires pour combler cette carence dès J3.
            </span>
            <Link
              href="/devis?branche=prevoyance-tns"
              className="inline-flex items-center gap-1.5 bg-gbs-anthracite hover:bg-stone-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shrink-0 shadow-xs"
            >
              <span>Demander mon audit personnalisé</span>
              <ArrowRight className="w-3.5 h-3.5 text-gbs-gold" />
            </Link>
          </div>
        </div>

        {/* LES 3 GARANTIES FONDAMENTALES */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-8">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-stone-900">
              Les 3 piliers essentiels de votre protection financière
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Notre rôle en tant que courtier est de calibrer les franchises et les montants pour maintenir exactement votre niveau de vie sans surcoût inutile.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 font-extrabold text-xs">
                Dès J3
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Indemnités Journalières (IJ)
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Maintien de votre revenu net dès le 3e jour en cas d&apos;hospitalisation ou d&apos;accident, et dès le 15e jour en cas de maladie (au lieu de 90 jours avec votre régime obligatoire CARMF, CARPIMKO, CNBF, CIPAV).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-700 font-extrabold text-xs">
                Barème Pro
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Rente d&apos;Invalidité Métier
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Évaluation selon le <strong>barème professionnel exclusif</strong> (et non le barème Sécurité Sociale général). Si un chirurgien ou dentiste perd l&apos;usage d&apos;un doigt, son invalidité est reconnue à 100%.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 font-extrabold text-xs">
                Charges Fixes
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Frais Généraux Permanents
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Remboursement des charges fixes incompressibles de votre entreprise (loyer professionnel, salaires des collaborateurs, leasing, taxes) pour ne pas mettre votre cabinet en faillite.
              </p>
            </div>
          </div>

          {/* Cartouche Loi Madelin */}
          <div className="bg-gbs-sand border border-gbs-gold/30 rounded-2xl p-6 text-xs text-stone-800 leading-relaxed space-y-2">
            <div className="font-heading font-bold text-sm text-stone-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-gbs-gold-dark" />
              <span>Optimisation Fiscale Loi Madelin : Cotisations 100% Déductibles</span>
            </div>
            <p className="text-stone-700">
              L&apos;intégralité des cotisations versées au titre de la prévoyance TNS est déductible de votre bénéfice imposable (BNC ou BIC) dans la limite de votre plafond fiscal Madelin. À une tranche marginale d&apos;imposition de 30% ou 41%, l&apos;État finance indirectement près de la moitié de votre protection !
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-100 justify-between items-center">
            <div className="text-xs text-stone-500">
              Audit gratuit de vos contrats actuels et remise d&apos;un comparatif multi-compagnies sous 24h.
            </div>

            <Link
              href="/devis?branche=prevoyance-tns"
              className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3.5 rounded-xl shadow-md text-sm transition-colors cursor-pointer"
            >
              <span>Demander mon étude prévoyance personnalisée</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
