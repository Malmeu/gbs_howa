export interface FaqItem {
  id: string;
  category: "sante-senior" | "sante-tns" | "prevoyance-tns" | "per-retraite" | "cabinet";
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  // --- 1. MUTUELLE SANTÉ SENIOR ---
  {
    id: "senior-resiliation-loi-evin",
    category: "sante-senior",
    question: "Pourquoi quitter la mutuelle de son ancienne entreprise au moment de la retraite ?",
    answer: "À la retraite, le maintien de la mutuelle d'entreprise via la Loi Évin entraîne une surchauffe tarifaire : l'employeur ne finançant plus sa part de 50%, vos cotisations augmentent de 50% dès la 1ère année, 75% la 2e année et plus de 100% à partir de la 3e année pour des garanties standardisées qui ne correspondent plus à vos besoins réels. Souscrire une mutuelle senior individuelle vous permet de payer le juste prix tout en ciblant les postes indispensables (hospitalisation, prothèses dentaires, verres progressifs, audioprothèses).",
  },
  {
    id: "senior-questionnaire-medical",
    category: "sante-senior",
    question: "Faut-il remplir un questionnaire médical pour souscrire une mutuelle senior ?",
    answer: "Non, absolument aucun questionnaire médical n'est requis pour adhérer à nos contrats de mutuelle santé senior, quel que soit votre âge ou vos antécédents de santé. L'adhésion est immédiate et sans délai de carence sur simple demande auprès de nos conseillers.",
  },
  {
    id: "senior-remboursement-depassements",
    category: "sante-senior",
    question: "Comment sont pris en charge les dépassements d'honoraires et l'hospitalisation ?",
    answer: "Nos formules seniors sélectionnées prennent en charge les dépassements d'honoraires des chirurgiens, anesthésistes et spécialistes jusqu'à 300% ou 400% de la Base de Remboursement de la Sécurité Sociale (BRSS). En cas d'hospitalisation, les frais réels de séjour ainsi que la chambre particulière (jusqu'à 120 € à 150 € / nuit) et le lit accompagnant sont intégralement remboursés.",
  },
  {
    id: "senior-100-sante-appareils-auditifs",
    category: "sante-senior",
    question: "Quel est le reste à charge sur les appareils auditifs et prothèses dentaires ?",
    answer: "Grâce à la réforme du 100% Santé, vous bénéficiez d'un reste à charge zéro sur une large gamme d'appareils auditifs de classe 1 et de prothèses dentaires (couronnes et bridges). Si vous préférez des équipements haut de gamme de classe 2 (appareils auditifs rechargeables invisibles connectés), nos contrats seniors partenaires prévoient des forfaits de remboursement renforcés allant jusqu'à 1 200 € à 1 700 € par oreille.",
  },

  // --- 2. MUTUELLE SANTÉ TNS (LOI MADELIN) ---
  {
    id: "tns-madelin-deductibilite",
    category: "sante-tns",
    question: "Comment fonctionne la déductibilité fiscale Madelin pour la mutuelle TNS ?",
    answer: "Les contrats de mutuelle santé TNS labellisés 'responsables' sont 100% éligibles au dispositif fiscal de la Loi Madelin. Les cotisations versées sont intégralement déduites de votre bénéfice imposable (BNC, BIC ou rémunération de gérance art. 62). Pour un travailleur indépendant imposé à une tranche marginale de 30% ou 41%, l'économie d'impôt annuelle finance directement une part significative de la complémentaire santé.",
  },
  {
    id: "tns-rattachement-famille",
    category: "sante-tns",
    question: "Puis-je rattacher mon conjoint et mes enfants sur ma mutuelle TNS Madelin ?",
    answer: "Oui, vous pouvez tout à fait rattacher vos ayants droit sur votre contrat TNS. Les cotisations afférentes au conjoint et aux enfants sont déductibles de votre revenu Madelin dès lors qu'ils sont rattachés fiscalement à votre foyer ou bénéficiaires de votre régime de Sécurité Sociale des Indépendants.",
  },
  {
    id: "tns-difference-mutuelle-particulier",
    category: "sante-tns",
    question: "Quelle est la différence entre une mutuelle santé TNS et un contrat particulier classique ?",
    answer: "Une mutuelle TNS est spécifiquement adaptée aux contraintes d'un chef d'entreprise ou d'une profession libérale : elle ouvre droit à la défiscalisation Madelin, intègre des services d'assistance réactive et de téléconsultation médicale 24/7 pour éviter les pertes de temps en cabinet, et propose des forfaits très élevés sur les dépassements d'honoraires des spécialistes souvent consultés par les actifs.",
  },
  {
    id: "tns-resiliation-contrat-actuel",
    category: "sante-tns",
    question: "Quand et comment puis-je changer de mutuelle TNS si j'en ai déjà une ?",
    answer: "Grâce à la résiliation infra-annuelle, dès lors que votre mutuelle actuelle a plus d'un an d'ancienneté, vous pouvez en changer à n'importe quel moment de l'année, sans frais ni préavis complexe. GBS Conseil se charge de toutes les démarches de résiliation auprès de votre ancien organisme sans aucune coupure de vos droits.",
  },

  // --- 3. PRÉVOYANCE TNS (LOI MADELIN) ---
  {
    id: "prevoyance-carences-regimes-obligatoires",
    category: "prevoyance-tns",
    question: "Que verse ma caisse obligatoire (CARMF, CARPIMKO, CNBF, CIPAV) en cas d'arrêt de travail ?",
    answer: "La quasi-totalité des caisses professionnelles libérales appliquent un délai de carence drastique de 90 jours : vous ne touchez strictement rien pendant les 3 premiers mois d'arrêt ! Passé ce délai, les indemnités journalières sont plafonnées à de faibles montants (souvent 50 € à 70 € / jour). Sans contrat de prévoyance TNS individuel, la perte financière est immédiate et menace la survie de votre cabinet ou entreprise.",
  },
  {
    id: "prevoyance-bareme-professionnel-invalidite",
    category: "prevoyance-tns",
    question: "Pourquoi le barème professionnel d'invalidité est-il capital pour une profession libérale ?",
    answer: "Contrairement aux contrats standardisés qui utilisent le barème de la Sécurité Sociale (croisant invalidité fonctionnelle et professionnelle), nos contrats prévoyance haut de gamme utilisent un barème 100% professionnel. Si un chirurgien ou un dentiste perd l'usage de deux doigts, son invalidité est reconnue à 100% pour son métier, lui garantissant le versement intégral de sa rente d'invalidité jusqu'à l'âge de la retraite.",
  },
  {
    id: "prevoyance-frais-generaux",
    category: "prevoyance-tns",
    question: "Mes charges professionnelles (loyer, salaires, leasing) peuvent-elles être couvertes en cas d'arrêt ?",
    answer: "Oui. Grâce à la garantie 'Frais Généraux Permanents' intégrable à votre prévoyance, l'assureur rembourse chaque mois le montant réel de vos charges fixes professionnelles (loyer du local, salaires et charges de vos collaborateurs, leasing médical ou informatique, taxes) pour maintenir votre structure en activité pendant votre convalescence.",
  },
  {
    id: "prevoyance-fiscalite-madelin",
    category: "prevoyance-tns",
    question: "Les cotisations de prévoyance TNS sont-elles déductibles de mon bénéfice ?",
    answer: "Oui, les cotisations de prévoyance TNS (indemnités journalières, rente d'invalidité, garantie décès) sont déductibles de votre revenu professionnel imposable en vertu de la Loi Madelin, dans la limite d'un plafond généreux (3,75% du bénéfice + 7% du PASS).",
  },

  // --- 4. PER (PLAN D'ÉPARGNE RETRAITE) ---
  {
    id: "per-fonctionnement-defiscalisation",
    category: "per-retraite",
    question: "Comment le Plan d'Épargne Retraite (PER) permet-il de réduire immédiatement mes impôts ?",
    answer: "Chaque versement volontaire effectué sur votre PER est déductible de votre revenu imposable de l'année en cours. L'économie d'impôt est directement proportionnelle à votre tranche marginale d'imposition (TMI) : si vous êtes imposé à 30%, un versement de 10 000 € génère 3 000 € d'économie d'impôt ; à une TMI de 41%, l'économie s'élève à 4 100 € nets d'impôt.",
  },
  {
    id: "per-tns-vs-individuel",
    category: "per-retraite",
    question: "Quelle est la spécificité du PER pour les Travailleurs Non Salariés (PER TNS Madelin) ?",
    answer: "Pour les indépendants et professions libérales, le PER offre un plafond de déduction fiscale exceptionnellement élevé : vous pouvez déduire jusqu'à 10% de votre bénéfice imposable (dans la limite de 8 PASS) + 15% de la fraction comprise entre 1 et 8 PASS. Cela permet aux TNS de défiscaliser jusqu'à plus de 80 000 € par an tout en se créant une retraite confortable.",
  },
  {
    id: "per-sortie-capital-vs-rente",
    category: "per-retraite",
    question: "Suis-je obligé de sortir en rente à la retraite ou puis-je récupérer 100% de mon capital ?",
    answer: "C'est l'un des grands atouts du PER issu de la loi PACTE : vous avez la liberté totale de sortir à 100% en capital (en une fois ou de manière fractionnée au fil de vos besoins), à 100% en rente viagère pour vous assurer un revenu garanti à vie, ou de combiner librement capital et rente.",
  },
  {
    id: "per-deblocage-anticipe-residence-principale",
    category: "per-retraite",
    question: "Peut-on récupérer son épargne PER avant l'âge de la retraite ?",
    answer: "Oui, la loi prévoit plusieurs cas de déblocage anticipé des fonds : l'acquisition de votre résidence principale (apport immobilier), ainsi que les accidents de la vie (fin de droits au chômage, cessation d'activité non salariée suite à liquidation judiciaire, invalidité de l'assuré ou du conjoint, décès du conjoint).",
  },

  // --- 5. LE CABINET GBS CONSEIL ---
  {
    id: "cabinet-independance-courtage",
    category: "cabinet",
    question: "Quelle est la différence entre un courtier indépendant comme GBS Conseil et un agent d'assurance ?",
    answer: "Un agent général représente une seule compagnie captive (ex: AXA ou Allianz). À l'inverse, GBS Conseil est un cabinet de courtage 100% indépendant immatriculé à l'ORIAS (n° 09 049 612). Nous défendons exclusivement vos intérêts en mettant en concurrence plus de 20 partenaires majeurs pour vous obtenir les conditions tarifaires et de garanties les plus favorables du marché.",
  },
  {
    id: "cabinet-etudes-gratuites",
    category: "cabinet",
    question: "Vos audits de contrats et études comparatives sont-ils payants ?",
    answer: "Non, toutes nos études comparatives, nos bilans de prévoyance et nos bilans retraite sont 100% gratuits et sans aucun engagement. En cas de souscription, nous sommes rémunérés directement par la compagnie d'assurance partenaire sans aucun surcoût pour vous.",
  },
];
