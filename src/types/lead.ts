import { z } from "zod";

export const LeadSchema = z.object({
  branch: z.enum([
    // Les 4 piliers officiels GBS Conseil
    "mutuelle-sante-senior",
    "mutuelle-sante-tns",
    "prevoyance-tns",
    "per-retraite",
    // Contact & Rétrocompatibilité
    "mutuelle-sante",
    "prevoyance",
    "assurance-emprunteur",
    "assurance-internationale",
    "audit-contrats",
    "contact-general",
  ]),
  // Message libre / Contact
  message: z.string().optional(),
  age: z.number().optional(),
  // Qualification Mutuelle Santé (Senior & TNS)
  regimeSocial: z.string().optional(),
  beneficiaires: z.string().optional(),
  dateEffet: z.string().optional(),
  postesPrioritaires: z.array(z.string()).optional(),
  prioriteSante: z.array(z.string()).optional(),
  // Qualification Prévoyance TNS
  statutPro: z.string().optional(),
  professionCaisse: z.string().optional(),
  revenuAnnuel: z.string().optional(),
  garantiesPrioritaires: z.array(z.string()).optional(),
  // Qualification PER (Plan d'Épargne Retraite)
  tmi: z.string().optional(),
  epargneMensuelle: z.union([z.string(), z.number()]).optional(),
  versementInitial: z.number().optional(),
  horizonRetraite: z.string().optional(),
  profilInvestissement: z.string().optional(),
  // Rétrocompatibilité
  typeProjet: z.string().optional(),
  capitalRestantDu: z.number().optional(),
  situationEmprunteur: z.string().optional(),
  destination: z.string().optional(),
  dureeSejour: z.string().optional(),
  couvertureInternationale: z.string().optional(),
  // Coordonnées
  civilite: z.enum(["M.", "Mme"]).default("M."),
  prenom: z.string().min(2, "Le prénom est obligatoire"),
  nom: z.string().min(2, "Le nom est obligatoire"),
  email: z.string().email("Adresse email invalide"),
  telephone: z.string().min(10, "Numéro de téléphone invalide (10 chiffres min)"),
  codePostal: z.string().optional(),
  ville: z.string().optional(),
  creneauRappel: z.string().default("Matin (8h - 12h)"),
  // Consentement
  rgpdConsent: z.literal(true, {
    errorMap: () => ({ message: "Vous devez accepter la politique de confidentialité pour être rappelé" }),
  }),
  // Tracking
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
});

export type LeadFormData = z.infer<typeof LeadSchema>;
