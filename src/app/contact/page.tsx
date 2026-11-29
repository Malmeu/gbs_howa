import Image from "next/image";
import Link from "next/link";
import { SmartEmailButton } from "@/components/common/SmartEmailButton";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous Cabinet — Paris 16e",
  description:
    "Contactez directement le cabinet de courtage GBS Conseil au 135 Avenue de Versailles, 75016 Paris. Téléphone direct : 09 54 21 30 17. Étude comparative personnalisée offerte.",
  alternates: {
    canonical: "https://gbs-conseil.com/contact",
  },
  openGraph: {
    title: "Contact & Coordonnées du Cabinet | GBS Conseil Paris 16",
    description:
      "Cabinet de courtage en assurances indépendant situé dans le 16ème arrondissement de Paris. Échange téléphonique ou rendez-vous au cabinet.",
    url: "https://gbs-conseil.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* En-tête de la page */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
            Cabinet Paris 16e • Fondé en 2009
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight mt-3">
            Coordonnées du Cabinet
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
            Nous vous accueillons au cabinet sur rendez-vous ou répondons directement à vos questions par téléphone du lundi au vendredi.
          </p>
        </div>

        {/* Bloc Principal des Coordonnées (sans formulaire) */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl space-y-8">
          
          {/* Ligne directe & Appel rapide */}
          <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
                Ligne Directe du Cabinet
              </span>
              <a
                href="tel:+33954213017"
                className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900 hover:text-gbs-gold-dark transition-colors"
              >
                09 54 21 30 17
              </a>
              <div className="text-xs text-stone-500 mt-1">
                Appel direct non surtaxé • Accueil du lundi au vendredi : 9h30 - 19h30
              </div>
            </div>

            <a
              href="tel:+33954213017"
              className="inline-flex items-center justify-center py-3 px-6 rounded-xl bg-gbs-gold hover:bg-gbs-gold-dark text-white font-semibold text-xs transition-colors shadow-sm shrink-0"
            >
              Appeler directement
            </a>
          </div>

          {/* Grille détaillée des coordonnées */}
          <div className="grid sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5 pb-4 border-b sm:border-b-0 sm:border-r border-stone-100 sm:pr-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                Adresse Postale & Accueil
              </span>
              <div className="font-heading font-bold text-base text-stone-900">
                GBS Conseil
              </div>
              <div className="text-xs text-stone-600 leading-relaxed">
                135 Avenue de Versailles<br />
                75016 Paris, France
              </div>
              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=GBS+Conseil+135+Avenue+de+Versailles+75016+Paris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-gbs-gold-dark hover:text-stone-900 font-semibold underline"
                >
                  <span>Ouvrir l'itinéraire Google Maps →</span>
                </a>
              </div>
              <div className="text-[11px] text-stone-400 pt-1">
                16e arrondissement de Paris • Métro Exelmans / Porte de Saint-Cloud
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                Courrier Électronique
              </span>
              <div className="pt-0.5">
                <SmartEmailButton
                  email="contact@gbs-conseil.com"
                  subject="Demande de renseignements - Cabinet GBS Conseil"
                  className="font-heading font-bold text-base text-stone-900 hover:text-gbs-gold-dark hover:underline transition-colors"
                />
              </div>
              <div className="text-xs text-stone-600 leading-relaxed">
                Pour l'envoi de pièces justificatives ou vos demandes de renseignements.
              </div>
              <div className="text-[11px] text-stone-400 pt-2">
                Réponse sous 24 heures ouvrées
              </div>
            </div>
          </div>

          {/* Présentation du Dirigeant Grégory Ben Daoud */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl bg-stone-50 border border-stone-200">
            <div className="relative w-20 aspect-[4/5] rounded-xl overflow-hidden shrink-0 border border-gbs-gold/30 shadow-sm bg-stone-100">
              <Image
                src="/gregory-bendaoud.jpg"
                alt="Grégory Ben Daoud"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="font-heading font-bold text-sm text-stone-900">
                Grégory Ben Daoud
              </div>
              <div className="text-xs text-gbs-gold-dark font-medium">
                Courtier d'assurances & Fondateur depuis 2009
              </div>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                Plus de 15 ans d'expertise en courtage indépendant pour conseiller plus de 3 000 adhérents (TNS, chefs d'entreprise, seniors et familles) en toute impartialité.
              </p>
            </div>
          </div>

          {/* Accès & Transports en commun */}
          <div className="pt-2 border-t border-stone-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
              Accès & Transports
            </span>
            <div className="grid sm:grid-cols-2 gap-3 text-xs text-stone-600">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="font-bold text-stone-800 block mb-0.5">Métro</span>
                <span>Ligne 9 (Exelmans, Porte de Saint-Cloud) • Ligne 10 (Chardon-Lagache, Mirabeau)</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="font-bold text-stone-800 block mb-0.5">RER & Tramway</span>
                <span>RER C (Pont du Garigliano) • Tramway T3a</span>
              </div>
            </div>
          </div>

          {/* Mentions Réglementaires */}
          <div className="p-4 rounded-xl bg-stone-100/70 border border-stone-200 text-xs text-stone-600 space-y-1">
            <div className="font-bold text-stone-800">Cabinet de courtage agréé & réglementé</div>
            <div>SARL GBS Conseil • RCS Paris 511 220 873 • Immatriculation ORIAS : 09 049 612 (vérifiable sur orias.fr)</div>
            <div>Activité de courtage d'assurance (COA) soumise au contrôle de l'ACPR (Autorité de Contrôle Prudentiel et de Résolution).</div>
          </div>

          {/* Bouton d'action alternatif vers le devis */}
          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-500 text-center sm:text-left">
              Vous préférez faire une demande d'étude comparative en ligne ?
            </div>
            <Link
              href="/devis"
              className="py-3 px-5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs transition-colors shrink-0"
            >
              Démarrer mon étude & devis gratuit →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
