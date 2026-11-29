import fs from "fs";
import path from "path";
import { LeadFormData } from "@/types/lead";

export type LeadStatus = 
  | "NOUVEAU" 
  | "A_RAPPELER" 
  | "EN_COURS" 
  | "DEVIS_ENVOYE" 
  | "SOUSCRIT" 
  | "SANS_SUITE";

export interface StoredLead {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  notes: string;
  data: LeadFormData;
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// Données de démonstration initiales réalistes pour le cabinet
const INITIAL_MOCK_LEADS: StoredLead[] = [
  {
    id: "GBS-2026-849102",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), // Il y a 35 minutes
    updatedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    status: "NOUVEAU",
    notes: "Nouveau lead web prioritaire. Intéressé par optimisation Madelin BNC.",
    data: {
      branch: "prevoyance",
      statutPro: "Profession Libérale",
      revenuAnnuel: "80 000 € à 120 000 €",
      garantiesPrioritaires: ["Maintien de revenus (IJ)", "Invalidité Pro", "Frais Généraux"],
      civilite: "M.",
      prenom: "Alexandre",
      nom: "Dumont",
      email: "a.dumont.avocat@gmail.com",
      telephone: "06 42 19 88 34",
      codePostal: "75016",
      ville: "Paris 16e",
      creneauRappel: "Matin (9h-12h)",
      rgpdConsent: true,
      utmSource: "google",
      utmMedium: "cpc",
      utmCampaign: "prevoyance-tns-paris",
    },
  },
  {
    id: "GBS-2026-831920",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // Il y a 3h
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: "A_RAPPELER",
    notes: "A rappeler cet après-midi pour récupérer tableau d'amortissement Banque Populaire.",
    data: {
      branch: "assurance-emprunteur",
      typeProjet: "Résidence Principale",
      capitalRestantDu: 420000,
      situationEmprunteur: "Co-emprunteur",
      civilite: "Mme",
      prenom: "Claire",
      nom: "Lemoine",
      email: "claire.lemoine75@orange.fr",
      telephone: "06 18 55 92 10",
      codePostal: "92100",
      ville: "Boulogne-Billancourt",
      creneauRappel: "Après-midi (14h-18h30)",
      rgpdConsent: true,
      utmSource: "seo",
      utmMedium: "organic",
    },
  },
  {
    id: "GBS-2026-810452",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // Hier
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    status: "DEVIS_ENVOYE",
    notes: "Devis SwissLife Santé Senior envoyé. Gain estimé : 48€/mois avec renfort dentaire.",
    data: {
      branch: "mutuelle-sante",
      regimeSocial: "Retraité / Senior",
      beneficiaires: "Moi et mon conjoint",
      dateEffet: "Dès que possible",
      civilite: "M.",
      prenom: "Gérard",
      nom: "Moreau",
      email: "gerard.moreau.pro@wanadoo.fr",
      telephone: "01 45 20 18 77",
      codePostal: "75016",
      ville: "Paris 16e",
      creneauRappel: "Midi (12h-14h)",
      rgpdConsent: true,
    },
  },
];

// Assure que le dossier et le fichier existent
function ensureStorageExists(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(LEADS_FILE)) {
      fs.writeFileSync(LEADS_FILE, JSON.stringify(INITIAL_MOCK_LEADS, null, 2), "utf-8");
    }
  } catch (error) {
    console.error("Erreur lors de l'initialisation du stockage des leads :", error);
  }
}

// Récupère tous les leads
export function getAllLeads(): StoredLead[] {
  ensureStorageExists();
  try {
    const rawData = fs.readFileSync(LEADS_FILE, "utf-8");
    const leads: StoredLead[] = JSON.parse(rawData);
    // Tri par date décroissante (le plus récent en premier)
    return leads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    console.error("Erreur lors de la lecture des leads :", error);
    return [];
  }
}

// Enregistre un nouveau lead
export function saveNewLead(data: LeadFormData, dossierNumber: string): StoredLead {
  ensureStorageExists();
  const leads = getAllLeads();

  const now = new Date().toISOString();
  const newLead: StoredLead = {
    id: dossierNumber,
    createdAt: now,
    updatedAt: now,
    status: "NOUVEAU",
    notes: "",
    data,
  };

  leads.unshift(newLead);

  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (error) {
    console.error("Erreur lors de l'écriture du lead :", error);
  }

  return newLead;
}

// Met à jour le statut ou les notes d'un lead
export function updateLead(id: string, updates: { status?: LeadStatus; notes?: string }): StoredLead | null {
  ensureStorageExists();
  const leads = getAllLeads();
  const leadIndex = leads.findIndex((l) => l.id === id);

  if (leadIndex === -1) {
    return null;
  }

  const currentLead = leads[leadIndex];
  const updatedLead: StoredLead = {
    ...currentLead,
    ...(updates.status && { status: updates.status }),
    ...(updates.notes !== undefined && { notes: updates.notes }),
    updatedAt: new Date().toISOString(),
  };

  leads[leadIndex] = updatedLead;

  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (error) {
    console.error("Erreur lors de la mise à jour du lead :", error);
  }

  return updatedLead;
}

// Supprime un lead
export function deleteLead(id: string): boolean {
  ensureStorageExists();
  const leads = getAllLeads();
  const filtered = leads.filter((l) => l.id !== id);

  if (filtered.length === leads.length) {
    return false;
  }

  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Erreur lors de la suppression du lead :", error);
    return false;
  }
}

// Statistiques pour le Dashboard
export function getLeadsStatistics() {
  const leads = getAllLeads();
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  const total = leads.length;
  const newToday = leads.filter((l) => new Date(l.createdAt).getTime() >= startOfToday).length;
  const pending = leads.filter((l) => l.status === "NOUVEAU" || l.status === "A_RAPPELER").length;
  const subscribed = leads.filter((l) => l.status === "SOUSCRIT").length;

  const byBranch = {
    "mutuelle-sante": leads.filter((l) => l.data.branch === "mutuelle-sante").length,
    "prevoyance": leads.filter((l) => l.data.branch === "prevoyance").length,
    "assurance-emprunteur": leads.filter((l) => l.data.branch === "assurance-emprunteur").length,
    "assurance-internationale": leads.filter((l) => l.data.branch === "assurance-internationale").length,
    "audit-contrats": leads.filter((l) => l.data.branch === "audit-contrats").length,
    "contact-general": leads.filter((l) => l.data.branch === "contact-general").length,
  };

  const byStatus = {
    NOUVEAU: leads.filter((l) => l.status === "NOUVEAU").length,
    A_RAPPELER: leads.filter((l) => l.status === "A_RAPPELER").length,
    EN_COURS: leads.filter((l) => l.status === "EN_COURS").length,
    DEVIS_ENVOYE: leads.filter((l) => l.status === "DEVIS_ENVOYE").length,
    SOUSCRIT: leads.filter((l) => l.status === "SOUSCRIT").length,
    SANS_SUITE: leads.filter((l) => l.status === "SANS_SUITE").length,
  };

  return {
    total,
    newToday,
    pending,
    subscribed,
    byBranch,
    byStatus,
  };
}
