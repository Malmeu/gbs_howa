export interface Review {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  branchLabel: string;
  comment: string;
  googleUrl: string;
}

export const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=GBS+Conseil+135+Avenue+de+Versailles+75016+Paris+avis#lrd=0x47e6700c4d88ed93:0x6f9be5c161a3979d,1,,,,";

export const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Me Jbilou",
    role: "Profession libérale",
    location: "Paris",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Mutuelle & Prévoyance TNS",
    comment: "Courtier très compétent. Il a su identifier mes besoins et me proposer une mutuelle optimale avec un rapport protection/prix excellent. Je recommande vivement ce professionnel.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "2",
    author: "Fabienne M.",
    role: "Cliente fidèle",
    location: "Paris 16e",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Santé & Suivi de Contrat",
    comment: "Super cabinet jeune et dynamique, qui est à l'écoute et sait répondre à nos besoins ! Des prix attractifs pour de fortes garanties. Gestion très sérieuse et réactivité sans faille.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "3",
    author: "Patrick B.",
    role: "Chef d'entreprise",
    location: "Île-de-France",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Mutuelle & Prévoyance Entreprise",
    comment: "Très bon contact avec Grégory Ben Daoud. Étude approfondie de nos garanties prévoyance et mutuelle d'entreprise. Gain financier substantiel et nette amélioration des prises en charge pour nos collaborateurs.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "4",
    author: "Dr Sophie M.",
    role: "Chirurgien-dentiste",
    location: "Paris",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Mutuelle Santé Madelin",
    comment: "Excellent contact avec le cabinet GBS Conseil. Monsieur Ben Daoud maîtrise parfaitement les spécificités des régimes des professions de santé et la Loi Madelin. Disponibilité exemplaire et conseils très clairs dès le premier rendez-vous.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "5",
    author: "Alain & Béatrice V.",
    role: "Emprunteurs immobiliers",
    location: "Paris 16e",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Assurance Emprunteur (Loi Lemoine)",
    comment: "Changement d'assurance de prêt immobilier mené de main de maître grâce à la Loi Lemoine. Économies majeures sur nos mensualités avec des garanties strictement équivalentes à celles de notre banque. Toutes les démarches administratives et courriers ont été entièrement pris en charge par le cabinet.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "6",
    author: "Carole B.",
    role: "Senior retraitée",
    location: "Boulogne-Billancourt",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Mutuelle Santé Senior",
    comment: "J'ai enfin trouvé un conseiller qui prend le temps de m'expliquer mes remboursements en détail (optique, dentaire et hospitalisation). Ma cotisation a baissé de 25% tout en améliorant ma couverture. Merci à Monsieur Ben Daoud pour sa gentillesse et son sérieux.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "7",
    author: "Frédéric T.",
    role: "Avocat au Barreau de Paris",
    location: "Paris",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Prévoyance & Rente Madelin",
    comment: "Audit complet de mes contrats de prévoyance et mutuelle. Diagnostic précis sur les carences de ma caisse professionnelle (CNBF) et mise en place d'une formule sur-mesure déductible de mes BNC. Réactivité sans faille.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "8",
    author: "Marc D.",
    role: "Profession libérale (TNS)",
    location: "Paris 16e",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Prévoyance & Mutuelle TNS",
    comment: "Grégory Ben Daoud est un courtier d'un grand professionnalisme, très à l'écoute et réactif. Il a pris le temps d'analyser en profondeur ma situation pour me proposer un contrat parfaitement ajusté à mon activité, sans frais superflus. Un accompagnement personnalisé rare aujourd'hui.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
  {
    id: "9",
    author: "Julien P.",
    role: "Consultant indépendant",
    location: "Paris 16e",
    rating: 5,
    date: "Avis vérifié Google",
    branchLabel: "Pack Santé & Prévoyance TNS",
    comment: "Cabinet indépendant de grande qualité. Réponse claire et rapide à chaque question. On apprécie particulièrement d'avoir une ligne directe avec Grégory et non un serveur vocal. Je recommande vivement GBS Conseil.",
    googleUrl: GOOGLE_REVIEWS_URL,
  },
];
