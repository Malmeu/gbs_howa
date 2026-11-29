import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Pôles d'Assurances de Personnes & Épargne",
  description:
    "Découvrez les 4 expertises exclusives du cabinet GBS Conseil à Paris 16e : Mutuelle Santé Senior (sans questionnaire médical), Mutuelle Santé TNS (Loi Madelin), Prévoyance TNS (maintien de revenus dès J3) et Plan d'Épargne Retraite (PER).",
  alternates: {
    canonical: "https://gbs-conseil.com/nos-assurances",
  },
  openGraph: {
    title: "Nos Solutions d'Assurance & Épargne | GBS Conseil Paris 16",
    description:
      "Courtier indépendant à Paris 16e : comparez les meilleures garanties du marché auprès de plus de 20 partenaires de premier plan.",
    url: "https://gbs-conseil.com/nos-assurances",
  },
};

export default function NosAssurancesPage() {
  const OFFERS = [
    {
      title: "Mutuelle Santé Senior & Retraités",
      slug: "mutuelle-sante-senior",
      badge: "Dès 55 ans & Retraite",
      description: "Une complémentaire santé sur-mesure sans questionnaire médical. Prise en charge des dépassements d'honoraires, forfaits prothèses dentaires et implants, audioprothèses jusqu'à 1 700 € par oreille et chambre particulière.",
      targets: ["Retraités & Pré-retraités", "Seniors quittant la mutuelle d'entreprise", "Couples sans enfants à charge"],
      cta: "Découvrir la Mutuelle Senior",
    },
    {
      title: "Mutuelle Santé TNS & Loi Madelin",
      slug: "mutuelle-sante-tns",
      badge: "100% Déductible Madelin",
      description: "La couverture santé adaptée aux travailleurs non salariés : cotisations déductibles à 100% de votre bénéfice imposable (BNC/BIC), téléconsultation médicale 24/7 et garanties renforcées pour votre famille.",
      targets: ["Professions Libérales (Médecins, Avocats)", "Gérants Majoritaires de SARL / EURL", "Artisans & Commerçants"],
      cta: "Découvrir la Mutuelle TNS",
    },
    {
      title: "Prévoyance TNS & Protection de Revenus",
      slug: "prevoyance-tns",
      badge: "Maintien de Revenus & Madelin",
      description: "Comblez les 90 jours de carence de vos régimes obligatoires. Indemnités journalières dès 3 jours en cas d'accident, rente d'invalidité sur barème 100% professionnel et remboursement des frais généraux de votre cabinet.",
      targets: ["Professions Médicales (CARMF, CARPIMKO)", "Auxiliaires de justice (CNBF)", "Consultants & Indépendants (CIPAV, SSI)"],
      cta: "Découvrir la Prévoyance TNS",
    },
    {
      title: "Plan d'Épargne Retraite (PER) Individuel & TNS",
      slug: "per-retraite",
      badge: "Défiscalisation Immédiate",
      description: "Préparez votre retraite tout en diminuant immédiatement votre impôt sur le revenu. Plafonds de déduction TNS jusqu'à plus de 80 000 €/an et sortie libre à 100% en capital ou en rente viagère.",
      targets: ["TNS et contribuables fortement imposés (TMI 30%, 41%, 45%)", "Indépendants anticipant la baisse de revenus", "Cadres et professions libérales"],
      cta: "Découvrir le PER Retraite",
    },
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
            Cœur de Métier GBS Conseil
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-stone-900 tracking-tight mt-3">
            Nos Domaines d'Expertise en Courtage
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
            Cabinet indépendant fondé en 2009 à Paris 16e. Nous comparons plus de 20 partenaires majeurs pour vous apporter les garanties les plus solides et les optimisations fiscales les plus performantes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {OFFERS.map((offer) => {
            return (
              <div
                key={offer.slug}
                className="bg-white rounded-3xl p-8 border border-stone-200 shadow-lg hover:shadow-xl hover:border-gbs-gold/50 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="inline-block bg-gbs-gold/10 text-gbs-gold-dark text-[11px] font-bold px-3 py-1 rounded-full border border-gbs-gold/20">
                    {offer.badge}
                  </div>
                  <h2 className="font-heading font-extrabold text-2xl text-stone-900">
                    {offer.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {offer.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
                      Profils recommandés :
                    </span>
                    <ul className="space-y-1.5 text-xs text-stone-700">
                      {offer.targets.map((target, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{target}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href={`/nos-assurances/${offer.slug}`}
                    className="inline-flex items-center gap-2 font-heading font-bold text-xs sm:text-sm text-gbs-gold-dark hover:text-stone-900 transition-colors group cursor-pointer"
                  >
                    <span>{offer.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href={`/devis?branche=${offer.slug}`}
                    className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Devis gratuit
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
