import Link from "next/link";
import { ArrowRight, Check, TrendingUp, PiggyBank, ShieldCheck, Sparkles } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plan d'Épargne Retraite (PER Individuel & TNS) — Défiscalisation Retraite",
  description:
    "Préparez votre retraite tout en réduisant vos impôts dès aujourd'hui avec le PER. Défiscalisation immédiate jusqu'à 45% de vos versements selon votre TMI, plafonds TNS Madelin jusqu'à 85 780 € et sortie 100% en capital.",
  alternates: {
    canonical: "https://gbs-conseil.com/nos-assurances/per-retraite",
  },
  openGraph: {
    title: "Plan d'Épargne Retraite (PER) & Défiscalisation | GBS Conseil Paris 16",
    description:
      "Étude fiscale PER sur-mesure : calculez votre économie d'impôt immédiate et optimisez votre capitalisation pour la retraite.",
    url: "https://gbs-conseil.com/nos-assurances/per-retraite",
  },
};

export default function PerRetraitePage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* En-tête */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-gbs-gold/15 text-gbs-gold-dark text-xs font-bold px-3.5 py-1 rounded-md mb-3 border border-gbs-gold/25">
            Pôle Épargne Retraite &amp; Défiscalisation
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight">
            Plan d&apos;Épargne Retraite (PER) Individuel &amp; TNS
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Anticipez la baisse de revenus à la retraite tout en réduisant puissamment votre impôt sur le revenu dès cette année grâce à la loi PACTE.
          </p>
        </div>

        {/* Bloc Fiscalité PACTE & TMI */}
        <div className="bg-emerald-50/70 border border-emerald-200/90 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-950 font-heading font-extrabold text-lg">
            <TrendingUp className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>Le levier fiscal du PER : Déduisez chaque euro versé de votre revenu imposable</span>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Chaque versement volontaire effectué sur votre contrat de Plan d&apos;Épargne Retraite vient directement en déduction de votre revenu net global ou de votre bénéfice professionnel non salarié (BNC / BIC). Votre économie d&apos;impôt dépend directement de votre <strong>Tranche Marginale d&apos;Imposition (TMI)</strong> :
          </p>
          <div className="grid sm:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="bg-white p-3.5 rounded-xl border border-emerald-200 shadow-xs">
              <div className="font-bold text-stone-900">TMI à 30 %</div>
              <div className="text-emerald-700 font-extrabold text-sm mt-0.5">3 000 € d&apos;économie</div>
              <div className="text-[11px] text-stone-500 mt-1">pour un versement de 10 000 €</div>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-emerald-200 shadow-xs">
              <div className="font-bold text-stone-900">TMI à 41 %</div>
              <div className="text-emerald-700 font-extrabold text-sm mt-0.5">4 100 € d&apos;économie</div>
              <div className="text-[11px] text-stone-500 mt-1">pour un versement de 10 000 €</div>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-emerald-200 shadow-xs">
              <div className="font-bold text-stone-900">TMI à 45 %</div>
              <div className="text-emerald-700 font-extrabold text-sm mt-0.5">4 500 € d&apos;économie</div>
              <div className="text-[11px] text-stone-500 mt-1">pour un versement de 10 000 €</div>
            </div>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between border-t border-emerald-200/60 text-xs">
            <span className="text-stone-600 font-medium">
              Cabinet Paris 16e : étude personnalisée de vos plafonds de déduction fiscale et sélection des meilleurs supports d&apos;investissement.
            </span>
            <Link
              href="/devis?branche=per-retraite"
              className="inline-flex items-center gap-1.5 bg-gbs-anthracite hover:bg-stone-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shrink-0 shadow-xs"
            >
              <span>Demander mon étude PER offerte</span>
              <ArrowRight className="w-3.5 h-3.5 text-gbs-gold" />
            </Link>
          </div>
        </div>

        {/* LES 3 AVANTAGES MAJEURS DU PER */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-8">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-stone-900">
              Pourquoi le PER est-il le placement retraite le plus avantageux ?
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Issu de la réforme PACTE, le PER a corrigé tous les défauts des anciens contrats Madelin et Perp en offrant une souplesse totale à la sortie et une fiscalité ultra attractive.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 font-extrabold text-xs">
                Déduction IR
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Défiscalisation Immédiate
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Les versements déductibles diminuent directement votre revenu net imposable. Plus votre tranche d&apos;imposition est élevée (30%, 41%, 45%), plus votre gain fiscal est spectaculaire.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl bg-gbs-gold/15 border border-gbs-gold/25 text-gbs-gold-dark font-extrabold text-xs">
                100% Capital
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Sortie 100% en Capital
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                À l&apos;âge de la retraite, vous n&apos;êtes plus contraint de subir une rente viagère : vous pouvez retirer l&apos;intégralité de votre épargne en capital en une seule fois ou au fil de vos projets.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-700 font-extrabold text-xs">
                Immobilier
              </div>
              <div className="font-heading font-bold text-stone-900 text-base">
                Déblocage Résidence Principale
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Votre épargne n&apos;est pas bloquée jusqu&apos;à vos 64 ans : la loi vous autorise à débloquer 100% des fonds avant la retraite pour financer l&apos;apport de votre résidence principale.
              </p>
            </div>
          </div>

          {/* Cartouche TNS Madelin */}
          <div className="bg-gbs-sand border border-gbs-gold/30 rounded-2xl p-6 text-xs text-stone-800 leading-relaxed space-y-2">
            <div className="font-heading font-bold text-sm text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gbs-gold-dark" />
              <span>Plafond de Déductibilité Majoré pour les Travailleurs Non Salariés</span>
            </div>
            <p className="text-stone-700">
              Pour les indépendants et professions libérales, le PER offre un plafond de déduction fiscale exceptionnellement élevé : vous pouvez déduire jusqu&apos;à 10% de votre bénéfice imposable (dans la limite de 8 PASS) + 15% de la fraction comprise entre 1 et 8 PASS, soit plus de <strong>85 000 € par an</strong> d&apos;économie possible.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-100 justify-between items-center">
            <div className="text-xs text-stone-500">
              Cabinet de conseil indépendant • Analyse patrimoniale et comparaison des meilleurs contrats PER du marché.
            </div>

            <Link
              href="/devis?branche=per-retraite"
              className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3.5 rounded-xl shadow-md text-sm transition-colors cursor-pointer"
            >
              <span>Demander mon étude PER personnalisée</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
