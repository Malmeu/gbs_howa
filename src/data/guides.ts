export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  category: "Santé TNS" | "Prévoyance TNS" | "Senior" | "Retraite & PER" | "Santé";
  readingTime: string;
  publishDate: string;
  content: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "mutuelle-sante-tns-loi-madelin-guide-complet",
    title: "Mutuelle Santé TNS & Loi Madelin : Le guide pour déduire 100% de ses cotisations",
    excerpt: "Professions libérales, gérants majoritaires et artisans : comment choisir une mutuelle responsable haut de gamme et réduire immédiatement votre bénéfice imposable.",
    category: "Santé TNS",
    readingTime: "5 min",
    publishDate: "Février 2026",
    content: [
      "Pour les Travailleurs Non Salariés (TNS) et professionnels libéraux, souscrire une mutuelle santé individuelle labellisée Madelin est une décision à fort impact fiscal et social.",
      "Le dispositif de la Loi Madelin permet aux travailleurs indépendants assujettis à l'impôt sur le revenu (BNC, BIC ou article 62 pour les gérants majoritaires de SARL) de déduire l'intégralité des cotisations de leur bénéfice professionnel imposable.",
      "Concrètement, pour un praticien ou dirigeant imposé dans une tranche marginale (TMI) de 30% ou 41%, l'économie fiscale finance directement un tiers à près de la moitié de sa couverture santé.",
      "GBS Conseil sélectionne pour vous les contrats de mutuelle TNS offrant les meilleures garanties sur les dépassements d'honoraires, les soins dentaires et l'optique, tout en assurant l'optimisation fiscale de votre dossier sans surcoût.",
    ],
  },
  {
    slug: "prevoyance-tns-loi-madelin-guide-expert",
    title: "Prévoyance TNS et Loi Madelin : Le bouclier indispensable des professions libérales",
    excerpt: "Comment compenser les faiblesses du régime obligatoire des indépendants (CARPIMKO, CARMF, CNBF, CIPAV) tout en défiscalisant vos cotisations.",
    category: "Prévoyance TNS",
    readingTime: "7 min",
    publishDate: "Janvier 2026",
    content: [
      "Contrairement aux salariés qui bénéficient souvent d'une convention collective protectrice et d'un maintien de salaire par l'employeur, les Travailleurs Non Salariés (TNS) et professionnels libéraux sont très peu protégés par leur régime obligatoire.",
      "En cas d'arrêt de travail prolongé ou d'accident grave, les indemnités journalières versées par les caisses (comme la CARPIMKO pour les auxiliaires médicaux ou la CARMF pour les médecins) débutent souvent tardivement et plafonnent à des montants insuffisants pour couvrir le train de vie et les charges fixes d'un cabinet.",
      "Un contrat de prévoyance sur-mesure permet de garantir : des indemnités journalières forfaitaires dès le 3e jour, une rente d'invalidité basée sur un barème exclusivement professionnel, et un capital décès pour protéger la famille.",
      "De surcroît, le cadre fiscal de la Loi Madelin autorise la déduction intégrale des cotisations du bénéfice imposable de votre société ou entreprise individuelle.",
    ],
  },
  {
    slug: "comprendre-brss-depassements-honoraires-mutuelle",
    title: "Comprendre la BRSS et les dépassements d'honoraires : Choisir le bon niveau de mutuelle",
    excerpt: "100%, 200%, 400% de la Base de Remboursement de la Sécurité Sociale : décryptage concret des prises en charge pour ne plus jamais avoir de surprise.",
    category: "Santé",
    readingTime: "6 min",
    publishDate: "Janvier 2026",
    content: [
      "Dans le domaine de l'assurance santé en France, le jargon des tableaux de garanties suscite souvent l'incompréhension des assurés. Que signifie concrètement une garantie affichant 250% BRSS ?",
      "La Base de Remboursement de la Sécurité Sociale (BRSS) est le montant officiel sur lequel l'Assurance Maladie calcule son remboursement (généralement 70% pour les consultations médicales, hors retenue de participation forfaitaire).",
      "Dans les grandes métropoles comme Paris et l'Île-de-France, la majorité des spécialistes (cardiologues, ophtalmologues, chirurgiens, gynécologues) exercent en Secteur 2 à honoraires libres. Une consultation facturée 90 € ne sera remboursée par la Sécu que sur la base conventionnelle de 23 € ou 30 €.",
      "Sans une mutuelle offrant un niveau de 200% à 300% de la BRSS, le reste à charge pour l'assuré peut s'élever à plus de 60 € par consultation. GBS Conseil dimensionne précisément vos garanties selon votre lieu de résidence et vos habitudes de consultation.",
    ],
  },
  {
    slug: "per-retraite-tns-optimisation-fiscale-madelin",
    title: "Plan d'Épargne Retraite (PER) pour TNS : Transformer son impôt sur le revenu en capital retraite",
    excerpt: "Professions libérales et indépendants : découvrez comment utiliser le plafond de déduction Madelin (jusqu'à 85 780 €) pour défiscaliser jusqu'à 45% de vos versements tout en préparant votre retraite.",
    category: "Retraite & PER",
    readingTime: "8 min",
    publishDate: "Février 2026",
    content: [
      "Depuis la loi PACTE, le Plan d'Épargne Retraite (PER) individuel s'est imposé comme l'outil patrimonial et fiscal le plus puissant pour les travailleurs non-salariés (TNS) et professions libérales.",
      "Le mécanisme est redoutablement efficace : chaque euro versé sur votre PER vient directement en déduction de votre bénéfice imposable (BNC ou BIC) ou de votre revenu global. Plus votre Tranche Marginale d'Imposition (TMI) est élevée (30%, 41% ou 45%), plus l'économie fiscale immédiate est substantielle.",
      "Pour les indépendants, les plafonds de déductibilité fiscale de la Loi Madelin sont particulièrement avantageux, pouvant atteindre jusqu'à 85 780 € par an selon vos revenus d'activité.",
      "Autre révolution du PER : la liberté totale à la sortie. Vous n'êtes plus contraint à une rente viagère obligatoire ; vous pouvez récupérer 100% de votre capital en une ou plusieurs fois, ou financer l'acquisition de votre résidence principale même avant l'âge de la retraite.",
    ],
  },
  {
    slug: "mutuelle-sante-senior-retraite-loi-evin",
    title: "Mutuelle Santé Senior : Faut-il garder sa mutuelle d'entreprise (Loi Évin) ou souscrire un contrat individuel ?",
    excerpt: "À l'approche de la retraite, la question de la complémentaire santé devient stratégique. Comparatif entre maintien Loi Évin et contrat senior sur-mesure sans questionnaire médical.",
    category: "Senior",
    readingTime: "7 min",
    publishDate: "Janvier 2026",
    content: [
      "Au moment de liquider vos droits à la retraite, votre employeur cesse de prendre en charge les 50% de la cotisation de mutuelle d'entreprise obligatoire. La Loi Évin vous permet certes de conserver le même contrat, mais à quel prix ?",
      "Dès la première année, vous payez 100% de la cotisation. Dès la 2ème année, les assureurs augmentent légalement les tarifs de 25%, puis de 50% la 3ème année, rendant le contrat d'entreprise excessivement onéreux pour des garanties souvent inadaptées aux seniors (maternité, orthodontie infantile).",
      "Souscrire une mutuelle santé senior dédiée permet de supprimer ces garanties inutiles au profit de postes essentiels : hospitalisation en chambre particulière, dépassements d'honoraires chirurgicaux, implants dentaires, audioprothèses de classe 2 et cures thermales.",
      "Les contrats sélectionnés par GBS Conseil sont garantis viagers et souscrits sans aucun questionnaire médical, avec effet immédiat sans délai de carence.",
    ],
  },
];
