export const metadata = {
  title: "Politique de Confidentialité & Protection des Données (RGPD) — GBS Conseil",
  description: "Engagement de GBS Conseil pour la protection de vos données personnelles, conformité RGPD, dispositif Bloctel et durées de conservation.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-10 text-xs sm:text-sm text-slate-600 leading-relaxed">
        
        {/* En-tête */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
            Conformité RGPD & CNIL
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-dark tracking-tight mt-3">
            Politique de Confidentialité & Protection des Données
          </h1>
          <p className="text-slate-500 mt-2">
            En vigueur au 1er février 2026 — Conforme au Règlement Général sur la Protection des Données (UE 2016/679) et à la Loi Informatique et Libertés.
          </p>
        </div>

        {/* Introduction */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
          <p>
            Le cabinet <strong>GBS Conseil</strong> attache la plus haute importance à la protection, à la sécurité et à la confidentialité de vos données personnelles. La présente politique a pour objectif de vous informer de manière transparente sur les données que nous collectons, les bases légales de leur traitement, leurs durées de conservation, ainsi que sur l'ensemble de vos droits.
          </p>
        </div>

        {/* 1. Responsable de Traitement */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            1. Responsable du Traitement & Délégué à la Protection des Données
          </h2>
          <p>
            Le responsable du traitement des données à caractère personnel collectées sur le site <code>gbs-conseil.com</code> est :
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <p><strong>GBS Conseil</strong> — Société à Responsabilité Limitée (SARL) au capital de 1 000 €</p>
            <p>RCS Paris : 511 220 873 | SIRET : 511 220 873 00042 | Code NAF : 6622Z</p>
            <p>Siège social : 135 Avenue de Versailles, 75016 Paris, France</p>
            <p>Immatriculation ORIAS : n° 09 049 612 (Courtier d&apos;assurance ou de réassurance - COA)</p>
            <p>Contact référent RGPD : <a href="mailto:contact@gbs-conseil.com" className="text-gbs-gold-dark font-medium underline">contact@gbs-conseil.com</a></p>
          </div>
        </section>

        {/* 2. Bases juridiques & Finalités */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            2. Bases Juridiques et Finalités des Traitements
          </h2>
          <p>
            Conformément à l&apos;article 6 du Règlement (UE) 2016/679 (RGPD), vos données ne sont collectées et traitées que pour des finalités licites, déterminées et proportionnées :
          </p>
          <div className="space-y-3">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <p className="font-bold text-brand-dark">A. Exécution de mesures précontractuelles (Art. 6.1.b du RGPD)</p>
              <p className="mt-1 text-slate-600">
                Instruction de votre demande d&apos;étude personnalisée, analyse de vos besoins assurantiels, comparaison objective des offres du marché et établissement de devis comparatifs sans engagement.
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <p className="font-bold text-brand-dark">B. Respect d&apos;obligations légales et réglementaires (Art. 6.1.c du RGPD)</p>
              <p className="mt-1 text-slate-600">
                Respect des obligations imposées aux intermédiaires d&apos;assurance par le Code des assurances et la Directive sur la Distribution d&apos;Assurances (DDA - devoir de conseil et formalisation de la recommandation écrite), obligations fiscales et comptables, ainsi que dispositions de lutte contre le blanchiment de capitaux et le financement du terrorisme (LCB-FT).
              </p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <p className="font-bold text-brand-dark">C. Intérêt légitime et sécurité du site (Art. 6.1.f du RGPD)</p>
              <p className="mt-1 text-slate-600">
                Prévention de la fraude, sécurisation de notre plateforme web contre les cyberattaques (DDoS, injections, soumissions automatisées par robots) et amélioration de l&apos;expérience utilisateur.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Données collectées */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            3. Données Collectées & Principe de Minimisation
          </h2>
          <p>
            En application du principe de minimisation (Art. 5.1.c du RGPD), GBS Conseil ne collecte que les informations strictement nécessaires à la délivrance de ses services :
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Données d&apos;identification et de contact :</strong> Nom, prénom, civilité, adresse email, numéro de téléphone.</li>
            <li><strong>Données relatives au besoin assurantiel :</strong> Type de solution recherchée (Mutuelle Santé Senior, Mutuelle TNS, Prévoyance TNS, Plan d&apos;Épargne Retraite - PER), informations déclaratives nécessaires au calibrage de l&apos;étude.</li>
            <li><strong>Données techniques de navigation :</strong> Horodatage de connexion, adresse IP anonymisée, informations relatives à l&apos;appareil et navigateur à des fins de sécurité informatique (pare-feu).</li>
          </ul>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 mt-3">
            <p className="font-bold">Protection absolue des données de santé :</p>
            <p className="mt-1">
              <strong>Aucune donnée médicale ou sensible relative à la santé n&apos;est collectée sur le site gbs-conseil.com.</strong> Les éventuels questionnaires médicaux obligatoires exigés par les compagnies d&apos;assurance (notamment en prévoyance lourde) sont gérés exclusivement sous pli confidentiel ou via les portails médicaux sécurisés et chiffrés des assureurs partenaires, sous le secret médical le plus strict.
            </p>
          </div>
        </section>

        {/* 4. Dispositif Bloctel */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            4. Démarchage Téléphonique & Dispositif Bloctel (Art. L. 223-2 du Code de la consommation)
          </h2>
          <p>
            Conformément à l&apos;article <strong>L. 223-2 du Code de la consommation</strong>, vous êtes informé(e) que si vous ne souhaitez pas faire l&apos;objet de prospection commerciale par voie téléphonique, vous avez le droit de vous inscrire gratuitement sur la liste nationale d&apos;opposition au démarchage téléphonique :
          </p>
          <p className="font-semibold text-brand-dark">
            👉 Plateforme officielle Bloctel : <a href="https://www.bloctel.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-gbs-gold-dark underline">www.bloctel.gouv.fr</a>
          </p>
          <p className="text-slate-500">
            <em>Précision importante :</em> Lorsque vous soumettez délibérément une demande d&apos;étude ou de devis sur notre formulaire en ligne avec vos coordonnées téléphoniques, vous sollicitez expressément le cabinet GBS Conseil pour être recontacté(e) dans le cadre de votre projet d&apos;assurance. Ce contact est strictement limité à l&apos;accompagnement de votre demande.
          </p>
        </section>

        {/* 5. Destinataires et Non-cession */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            5. Destinataires des Données & Engagement de Non-Cession
          </h2>
          <p>
            <strong>GBS Conseil s&apos;engage formellement et irrévocablement à ne jamais commercialiser, vendre, louer ou céder vos données personnelles à des régies publicitaires ou à des tiers à des fins de prospection commerciale.</strong>
          </p>
          <p>
            Les seuls destinataires de vos données sont :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Les conseillers et collaborateurs habilités du cabinet GBS Conseil.</li>
            <li>Les organismes d&apos;assurance, mutuelles et institutions de prévoyance partenaires strictement requis pour la délivrance d&apos;un devis ou l&apos;émission du contrat d&apos;assurance.</li>
            <li>Nos sous-traitants techniques (hébergement web sécurisé, messagerie professionnelle chiffrée), soumis à une stricte obligation contractuelle de confidentialité et de conformité RGPD.</li>
          </ul>
        </section>

        {/* 6. Durée de conservation */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            6. Durées Légales de Conservation des Données
          </h2>
          <p>
            Conformément aux normes simplifiées de la CNIL et aux obligations légales applicables au courtage en assurances, vos données sont conservées selon les règles suivantes :
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-200 text-xs">
              <thead>
                <tr className="bg-slate-100 text-brand-dark">
                  <th className="p-2.5 border border-slate-200">Catégorie</th>
                  <th className="p-2.5 border border-slate-200">Durée de conservation</th>
                  <th className="p-2.5 border border-slate-200">Base légale / Référence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-2.5 border border-slate-200 font-semibold">Demandes de devis / Prospects sans suite</td>
                  <td className="p-2.5 border border-slate-200">3 ans à compter du dernier contact émanant du prospect</td>
                  <td className="p-2.5 border border-slate-200">Recommandations CNIL (délibération n° 2016-264)</td>
                </tr>
                <tr>
                  <td className="p-2.5 border border-slate-200 font-semibold">Clients assurés (dossier de souscription)</td>
                  <td className="p-2.5 border border-slate-200">Durée du contrat + 5 ans à compter de la résiliation</td>
                  <td className="p-2.5 border border-slate-200">Prescription civile de droit commun (Art. 2224 C. Civ. & Art. L. 114-1 C. Assurances)</td>
                </tr>
                <tr>
                  <td className="p-2.5 border border-slate-200 font-semibold">Documents comptables et factures</td>
                  <td className="p-2.5 border border-slate-200">10 ans à compter de la clôture de l&apos;exercice</td>
                  <td className="p-2.5 border border-slate-200">Article L. 123-22 du Code de commerce</td>
                </tr>
                <tr>
                  <td className="p-2.5 border border-slate-200 font-semibold">Logs de connexion & sécurité</td>
                  <td className="p-2.5 border border-slate-200">6 à 12 mois maximum</td>
                  <td className="p-2.5 border border-slate-200">Recommandations CNIL & sécurité technique</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Vos Droits & Réclamation CNIL */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            7. Vos Droits et Modalités d&apos;Exercice (CNIL)
          </h2>
          <p>
            Conformément aux articles 15 à 22 du RGPD, vous disposez des droits suivants concernant vos données :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Droit d&apos;accès :</strong> obtenir la confirmation que des données vous concernant sont traitées et en recevoir une copie.</li>
            <li><strong>Droit de rectification :</strong> demander la mise à jour ou la correction de données inexactes ou incomplètes.</li>
            <li><strong>Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;) :</strong> demander la suppression de vos données, dans les limites des obligations légales de conservation imposées à notre profession.</li>
            <li><strong>Droit à la limitation du traitement :</strong> geler temporairement l&apos;utilisation de vos données dans les cas prévus par l&apos;art. 18 du RGPD.</li>
            <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré et couramment lisible par machine.</li>
            <li><strong>Droit d&apos;opposition :</strong> vous opposer à tout moment au traitement de vos données pour motifs légitimes.</li>
          </ul>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-3 space-y-2">
            <p className="font-semibold text-brand-dark">Comment exercer vos droits ?</p>
            <p>
              Adressez simplement votre demande par email à <a href="mailto:contact@gbs-conseil.com" className="text-gbs-gold-dark font-medium underline">contact@gbs-conseil.com</a> ou par voie postale à :
            </p>
            <p className="text-slate-700 font-medium pl-2">
              GBS Conseil — Service Données Personnelles<br />
              135 Avenue de Versailles, 75016 Paris
            </p>
            <p className="text-xs text-slate-500">
              Une réponse vous sera adressée dans un délai maximum de 30 jours à compter de la réception de votre demande complète.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mt-3">
            <p className="font-bold text-brand-dark">Réclamation auprès de l&apos;autorité de contrôle (CNIL) :</p>
            <p className="mt-1">
              Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous disposez du droit d&apos;introduire une réclamation auprès de la <strong>Commission Nationale de l&apos;Informatique et des Libertés (CNIL)</strong> :
            </p>
            <p className="mt-1">
              🌐 En ligne : <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer" className="text-gbs-gold-dark underline">cnil.fr/fr/plaintes</a><br />
              📮 Par courrier : CNIL — 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07
            </p>
          </div>
        </section>

        {/* 8. Cookies */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            8. Politique Relative aux Cookies & Traceurs
          </h2>
          <p>
            Notre site utilise exclusivement des cookies techniques strictement nécessaires à son bon fonctionnement et à sa sécurité (mémorisation de votre choix de consentement, prévention des failles CSRF). Conformément aux lignes directrices de la CNIL, vous pouvez à tout moment accepter ou refuser le dépôt de cookies optionnels d&apos;analyse d&apos;audience via le bandeau dédié accessible au bas de votre écran. Le refus des traceurs n&apos;altère en rien la qualité de votre navigation.
          </p>
        </section>

      </div>
    </div>
  );
}
