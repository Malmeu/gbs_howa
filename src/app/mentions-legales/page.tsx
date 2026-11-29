import { ShieldCheck, Scale, AlertCircle, FileCheck, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales & Informations Réglementaires (DDA, ORIAS, ACPR)",
  description:
    "Informations légales et statut réglementé du cabinet GBS Conseil : immatriculation ORIAS 09 049 612, contrôle ACPR, garantie financière RCP, procédure de réclamation et Médiation de l'Assurance.",
  alternates: {
    canonical: "https://gbs-conseil.com/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
        {/* En-tête */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20 inline-flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" /> Conformité Code des Assurances &amp; DDA
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-stone-900 tracking-tight mt-3">
            Mentions Légales &amp; Informations Réglementaires
          </h1>
          <p className="text-stone-500 text-xs mt-2">
            En application des articles L. 521-1, L. 521-2 et R. 521-1 du Code des assurances (Directive sur la Distribution d'Assurances - DDA) et de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).
          </p>
        </div>

        {/* 1. Éditeur */}
        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">1.</span> Éditeur du site &amp; Identité de la Société
          </h2>
          <p>
            Le site internet <strong>gbs-conseil.com</strong> est édité par la société <strong>GBS Conseil</strong>, Société à Responsabilité Limitée (SARL), cabinet de courtage en assurances fondé en <strong>2009</strong>.
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 space-y-1.5 text-xs text-stone-700">
            <div><strong>Raison sociale :</strong> GBS CONSEIL (SARL)</div>
            <div><strong>Siège social :</strong> 135 Avenue de Versailles, 75016 Paris, France</div>
            <div><strong>Numéro RCS :</strong> RCS Paris 511 220 873</div>
            <div><strong>Numéro SIRET :</strong> 511 220 873 00042 (Code NAF / APE : 6622Z — Activités des agents et courtiers d'assurances)</div>
            <div><strong>Numéro de TVA intracommunautaire :</strong> FR43511220873</div>
            <div><strong>Téléphone direct :</strong> <a href="tel:+33954213017" className="font-bold text-stone-900 hover:underline">09 54 21 30 17</a></div>
            <div><strong>Email officiel :</strong> <a href="mailto:contact@gbs-conseil.com" className="font-bold text-stone-900 hover:underline">contact@gbs-conseil.com</a></div>
            <div><strong>Gérant et Directeur de la publication :</strong> Grégory Ben Daoud, courtier en assurances</div>
          </div>
        </section>

        {/* 2. Statut Réglementé & ORIAS */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">2.</span> Statut Réglementé &amp; Immatriculation ORIAS
          </h2>
          <p>
            GBS Conseil exerce son activité sous le statut d'<strong>Intermédiaire en Assurance (IAS)</strong>, dans la catégorie de <strong>Courtier d'assurance ou de réassurance (COA)</strong>, régi par les dispositions du Code des assurances.
          </p>
          <p>
            Le cabinet est immatriculé au Registre Unique des Intermédiaires en Assurance, Banque et Finance tenu par l'<strong>ORIAS</strong> sous le numéro <strong>09 049 612</strong>.
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 text-xs text-stone-700 space-y-1.5">
            <div>
              <strong>Consultation du registre officiel :</strong>{" "}
              <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-stone-900 inline-flex items-center gap-1">
                www.orias.fr <ExternalLink className="w-3 h-3 text-gbs-gold" />
              </a>
            </div>
            <div><strong>Adresse de l'ORIAS :</strong> 1 Rue Jules Lefebvre, 75331 Paris Cedex 09</div>
          </div>
        </section>

        {/* 3. Garantie Financière & Assurance Responsabilité Civile Professionnelle (RCP) */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">3.</span> Assurance Responsabilité Civile Professionnelle &amp; Garantie Financière
          </h2>
          <p>
            Conformément aux articles L. 512-6 et L. 512-7 du Code des assurances, GBS Conseil justifie d'un contrat d'assurance de <strong>Responsabilité Civile Professionnelle (RCP)</strong> et d'une <strong>Garantie Financière</strong> couvrant l'ensemble de ses activités d'intermédiation en assurance de personnes, prévoyance et gestion patrimoniale.
          </p>
          <p>
            Ces garanties sont souscrites auprès d'une compagnie d'assurance agréée et couvrent les conséquences pécuniaires de toute faute ou négligence professionnelle commise dans l'exercice de nos fonctions, avec des montants de garantie conformes ou supérieurs aux seuils légaux fixés par arrêté ministériel.
          </p>
        </section>

        {/* 4. Nature du Conseil & Absence de Liens Capitalistiques (DDA) */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">4.</span> Modalités du Conseil &amp; Totale Indépendance Capitalistique
          </h2>
          <p>
            En application de l'article L. 521-2 II b du Code des assurances (issu de la Directive sur la Distribution d'Assurances — DDA), GBS Conseil déclare :
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Analyse impartiale et personnalisée :</strong> Le cabinet n'est soumis à aucune obligation contractuelle d'exclusivité avec une ou plusieurs compagnies d'assurances. Notre recommandation est fondée sur une analyse comparative, objective et personnalisée d'un nombre suffisant de contrats disponibles sur le marché parmi un panel de plus de 20 partenaires de premier plan (SwissLife, Generali, Abeille, Malakoff Humanis, Alptis, April, etc.).
            </li>
            <li>
              <strong>Absence de lien capitalistique :</strong> GBS Conseil ne détient aucune participation directe ou indirecte représentant plus de 10 % des droits de vote ou du capital d'une compagnie d'assurance. Réciproquement, aucune compagnie d'assurance ne détient de participation directe ou indirecte supérieure à 10 % dans le capital de GBS Conseil.
            </li>
            <li>
              <strong>Rémunération &amp; Gratuité de l'étude :</strong> La réalisation d'études comparatives, de bilans personnalisés et de devis par GBS Conseil est <strong>100 % gratuite</strong> et sans aucun engagement pour l'assuré. En cas de souscription d'un contrat, GBS Conseil est rémunéré sous forme de commissions versées directement par la compagnie d'assurance sélectionnée, intégrées dans les cotisations prévues sans aucun surcoût pour le client.
            </li>
          </ul>
        </section>

        {/* 5. Autorité de Tutelle & Contrôle */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">5.</span> Autorité de Tutelle &amp; Contrôle
          </h2>
          <p>
            L'activité de courtier en assurances de la société GBS Conseil est placée sous le contrôle de l'<strong>Autorité de Contrôle Prudentiel et de Résolution (ACPR)</strong> :
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 text-xs text-stone-700 space-y-1">
            <div className="font-bold text-stone-900">Autorité de Contrôle Prudentiel et de Résolution (ACPR)</div>
            <div>4 Place de Budapest — CS 92459</div>
            <div>75436 Paris Cedex 09</div>
            <div>
              Site officiel :{" "}
              <a href="https://acpr.banque-france.fr" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-stone-900">
                acpr.banque-france.fr
              </a>
            </div>
          </div>
        </section>

        {/* 6. Traitement des Réclamations & Délais Légaux */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">6.</span> Procédure de Réclamation &amp; Délais ACPR
          </h2>
          <p>
            GBS Conseil s'engage à offrir une qualité de service irréprochable. Toutefois, en cas de mécontentement ou de différend concernant la gestion de votre dossier, vous pouvez adresser votre réclamation écrite à notre service dédié :
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 text-xs text-stone-700 space-y-1.5">
            <div><strong>Par courrier postal :</strong> GBS Conseil — Service Réclamations, 135 Avenue de Versailles, 75016 Paris</div>
            <div><strong>Par courrier électronique :</strong> <a href="mailto:reclamation@gbs-conseil.com" className="font-bold text-stone-900 underline">reclamation@gbs-conseil.com</a></div>
          </div>
          <p>
            Conformément aux recommandations de l'ACPR, GBS Conseil s'engage à respecter les délais de traitement suivants :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Accuser réception de votre réclamation par écrit dans un délai maximal de <strong>10 jours ouvrés</strong> à compter de sa réception (sauf si une réponse vous est apportée dans ce délai).</li>
            <li>Vous apporter une réponse définitive écrite dans un délai maximal de <strong>2 mois</strong> à compter de la date de réception de votre réclamation.</li>
          </ul>
        </section>

        {/* 7. Médiation de l'Assurance */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">7.</span> Saisine Gratuite du Médiateur de l'Assurance
          </h2>
          <p>
            Si la réponse apportée à votre réclamation ne vous donne pas satisfaction, ou si aucun accord n'a pu être trouvé au terme du délai de 2 mois, vous avez la faculté de saisir gratuitement le <strong>Médiateur de l'Assurance</strong>, personnalité indépendante chargée de rechercher une solution amiable au litige :
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 text-xs text-stone-700 space-y-1.5">
            <div className="font-bold text-stone-900">La Médiation de l'Assurance</div>
            <div>TSA 50110</div>
            <div>75441 Paris Cedex 09</div>
            <div>
              Formulaire de saisine en ligne :{" "}
              <a href="https://www.mediation-assurance.org" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-stone-900 inline-flex items-center gap-1">
                www.mediation-assurance.org <ExternalLink className="w-3 h-3 text-gbs-gold" />
              </a>
            </div>
          </div>
          <p className="text-[11px] text-stone-500">
            La saisine du Médiateur de l'Assurance est entièrement gratuite pour le consommateur et ne fait pas obstacle à une action ultérieure devant les juridictions compétentes.
          </p>
        </section>

        {/* 8. Vente à Distance & Droit de Rétractation */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">8.</span> Contrats Conclus à Distance &amp; Faculté de Rétractation
          </h2>
          <p>
            Pour les contrats d'assurance souscrits à distance (par voie électronique ou téléphonique), vous bénéficiez, conformément à l'article L. 112-2-1 du Code des assurances, d'une faculté de rétractation :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Contrats d'assurance non-vie (santé, prévoyance) :</strong> Délai de rétractation de <strong>14 jours calendaires révolus</strong> à compter de la conclusion du contrat, sans avoir à justifier de motif ni à payer de pénalités.</li>
            <li><strong>Contrats d'épargne retraite (PER) :</strong> Délai de renonciation de <strong>30 jours calendaires révolus</strong> à compter de la réception des documents contractuels (article L. 132-5-1 du Code des assurances).</li>
          </ul>
        </section>

        {/* 9. Hébergement */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-stone-900 flex items-center gap-2">
            <span className="text-gbs-gold font-bold">9.</span> Hébergement du Site
          </h2>
          <p>
            Le site est hébergé sur l'infrastructure sécurisée de <strong>Vercel Inc.</strong> :
          </p>
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 text-xs text-stone-700">
            <div><strong>Prestataire d'hébergement :</strong> Vercel Inc.</div>
            <div><strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</div>
            <div><strong>Plateforme :</strong> Réseau Edge mondial avec certificats SSL/TLS 256 bits et protection DDoS intégrée.</div>
          </div>
        </section>
      </div>
    </div>
  );
}
