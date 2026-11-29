import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Heart, Sparkles, AlertCircle } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mutuelle Santé Senior & Retraités (Dès 55 ans)",
  description:
    "Complémentaire santé senior sur-mesure dès 55 ans et retraités. Dépassements d'honoraires chirurgicaux, hospitalisation aux frais réels, prothèses dentaires et auditif classe 2. Souscription sans questionnaire médical.",
  alternates: {
    canonical: "https://gbs-conseil.com/nos-assurances/mutuelle-sante-senior",
  },
  openGraph: {
    title: "Mutuelle Santé Senior & Retraités | GBS Conseil Paris 16",
    description:
      "Formules santé senior viagères et sans questionnaire médical. Remboursements renforcés en hospitalisation, dentaire et optique.",
    url: "https://gbs-conseil.com/nos-assurances/mutuelle-sante-senior",
  },
};

export default function MutuelleSanteSeniorPage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* En-tête */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-gbs-gold/15 text-gbs-gold-dark text-xs font-bold px-3.5 py-1 rounded-md mb-3 border border-gbs-gold/25">
            Pôle Santé Seniors & Retraités
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight">
            Mutuelle Santé Senior & Retraités
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Une couverture médicale d'excellence pensée pour les 55 ans et plus, sans questionnaire médical, pour protéger votre pouvoir d'achat sans aucun compromis sur vos soins.
          </p>
        </div>

        {/* 1. LES 4 POSTES INDISPENSABLES POUR LES SENIORS */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-6">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-stone-900">
              Des remboursements ciblés là où vos dépenses augmentent
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              À la retraite, vos besoins de santé évoluent. Nos formules sélectionnées auprès de nos partenaires (SwissLife, Abeille, Alptis, Neoliane) renforcent les postes clés sans faire exploser vos cotisations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark">Hospitalisation & Clinique</div>
              <div className="font-heading font-extrabold text-xl text-stone-900">Frais réels & Chambre</div>
              <p className="text-xs text-stone-600">
                Chambre particulière jusqu'à 150 €/jour, lit accompagnant et dépassements chirurgicaux pris en charge à 100%.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Audioprothèses</div>
              <div className="font-heading font-extrabold text-xl text-stone-900">Jusqu'à 1 700 € / oreille</div>
              <p className="text-xs text-stone-600">
                100% Santé sans reste à charge sur la classe 1, et forfaits très élevés sur les appareils connectés et invisibles de classe 2.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">Dentaire & Implants</div>
              <div className="font-heading font-extrabold text-xl text-stone-900">Jusqu'à 1 400 € / an</div>
              <p className="text-xs text-stone-600">
                Remboursement des prothèses, bridges, implants et parodontologie non remboursée par la Sécurité Sociale.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Optique & Cures</div>
              <div className="font-heading font-extrabold text-xl text-stone-900">Verres progressifs & Cures</div>
              <p className="text-xs text-stone-600">
                Forfaits adaptés aux verres complexes progressifs, opérations de la cataracte, cures thermales et ostéopathie.
              </p>
            </div>
          </div>
        </div>

        {/* 2. LE PIÈGE DE LA MUTUELLE D'ENTREPRISE (LOI ÉVIN) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-6">
          <div className="grid sm:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
                Attention au Piège de la Loi Évin
              </span>
              <h2 className="font-heading font-extrabold text-2xl text-stone-900">
                Pourquoi garder la mutuelle de son ancien employeur coûte trop cher ?
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                À la retraite, l'employeur ne finance plus ses 50% de cotisation. De plus, la Loi Évin autorise les assureurs à augmenter vos tarifs de 25% la 2e année et 50% la 3e année. Vous finissez par payer le double pour des garanties maternité ou orthodontie enfant totalement inutiles !
              </p>
              <ul className="space-y-2 text-xs text-stone-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Jusqu'à 600 € à 1 200 € d'économie par an pour un couple de retraités</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Garanties 100% utiles axées sur le bien-être et la longévité</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Résiliation de votre contrat actuel gérée à 100% par GBS Conseil</span>
                </li>
              </ul>
            </div>

            <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-4">
              <div className="font-heading font-bold text-base text-stone-900">
                Les engagements GBS Conseil pour les Seniors :
              </div>
              <div className="space-y-3 text-xs text-stone-700">
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <div className="font-bold text-stone-900">Zéro questionnaire médical</div>
                  <div className="text-stone-500">Adhésion garantie quel que soit votre historique médical ou votre âge.</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <div className="font-bold text-stone-900">Assistance maintien à domicile</div>
                  <div className="text-stone-500">Aide-ménagère, livraison de médicaments et téléassistance incluses en cas d'hospitalisation.</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <div className="font-bold text-stone-900">Télétransmission Noémie & Tiers-Payant</div>
                  <div className="text-stone-500">Remboursements automatiques sous 48h sans aucun courrier papier à envoyer.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-stone-100 justify-between items-center">
            <div className="text-xs text-stone-500">
              Cabinet basé à Paris 16e • Étude gratuite sans engagement
            </div>

            <Link
              href="/devis?branche=mutuelle-sante-senior"
              className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3.5 rounded-xl shadow-md text-sm transition-colors cursor-pointer"
            >
              <span>Obtenir mon comparatif Mutuelle Senior</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
