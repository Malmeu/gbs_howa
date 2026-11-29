import { jsPDF } from "jspdf";
import { StoredLead } from "@/lib/leads-storage";

const STATUS_LABELS: Record<string, string> = {
  nouveau: "Nouveau dossier",
  a_contacter: "À contacter",
  devis_envoye: "Devis transmis",
  en_cours: "En cours d'étude",
  souscrit: "Contrat souscrit",
  sans_suite: "Sans suite",
};

const BRANCH_LABELS: Record<string, string> = {
  "mutuelle-sante-senior": "Mutuelle Santé Senior & Retraité",
  "mutuelle-sante-tns": "Mutuelle Santé TNS (Loi Madelin)",
  "prevoyance-tns": "Prévoyance TNS (Maintien de Revenus)",
  "per-retraite": "Plan d'Épargne Retraite (PER)",
  "audit-contrats": "Audit Global de Portefeuille",
  prevoyance: "Prévoyance TNS & Revenus",
  "mutuelle-sante": "Complémentaire Santé / Mutuelle",
  "assurance-emprunteur": "Assurance Emprunteur (Crédit)",
  "assurance-internationale": "Assurance Santé Internationale",
  "contact-general": "Demande d'information / Contact direct",
};

export function downloadLeadPdf(lead: StoredLead): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm
  let y = 14;

  // --- 1. EN-TÊTE OFFICIEL GBS CONSEIL ---
  // Bande décorative supérieure dorée
  doc.setFillColor(190, 151, 93); // Or GBS Conseil #BE975D
  doc.rect(margin, y, contentWidth, 3, "F");
  y += 7;

  // Logo / Nom Cabinet
  doc.setTextColor(30, 41, 59); // Slate-800
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("GBS CONSEIL", margin, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text("Cabinet de Courtage & Conseils en Assurances", margin, y + 4.5);
  doc.text("ORIAS : 09 049 612 | 135 Avenue de Versailles, 75016 Paris", margin, y + 8.5);
  doc.text("Tél : 01 45 20 18 78 | Email : contact@gbs-conseil.com", margin, y + 12.5);

  // Cartouche de référence dossier à droite
  const cartoucheX = 125;
  const cartoucheW = pageWidth - margin - cartoucheX;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(cartoucheX, y - 2, cartoucheW, 17, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59);
  doc.text(`DOSSIER : ${lead.id}`, cartoucheX + 4, y + 3);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  const dateFormatted = new Date(lead.createdAt).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  doc.text(`Date : ${dateFormatted}`, cartoucheX + 4, y + 8);
  doc.text(`Statut : ${STATUS_LABELS[lead.status] || lead.status}`, cartoucheX + 4, y + 12.5);

  y += 20;

  // --- BANDEAU TITRE FICHE ---
  doc.setFillColor(30, 41, 59);
  doc.rect(margin, y, contentWidth, 8, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  const branchName = BRANCH_LABELS[lead.data.branch] || lead.data.branch;
  doc.text(`FICHE DE SYNTHÈSE PROSPECT — ${branchName.toUpperCase()}`, margin + 4, y + 5.5);

  y += 13;

  // --- 2. COORDONNÉES DU PROSPECT ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text("1. IDENTITÉ & CONTACT DU PROSPECT", margin, y);
  y += 2;
  doc.setDrawColor(190, 151, 93);
  doc.setLineWidth(0.6);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5;

  // Boîte coordonnées
  doc.setFillColor(250, 250, 250);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, "FD");

  doc.setFontSize(9);
  const col1X = margin + 5;
  const col2X = margin + 95;

  // Ligne 1
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Nom & Prénom :", col1X, y + 6);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  const civilite = lead.data.civilite ? `${lead.data.civilite} ` : "";
  doc.text(`${civilite}${lead.data.nom.toUpperCase()} ${lead.data.prenom}`, col1X + 32, y + 6);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Téléphone :", col2X, y + 6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text(lead.data.telephone || "-", col2X + 26, y + 6);

  // Ligne 2
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Adresse Email :", col1X, y + 13);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  doc.text(lead.data.email || "-", col1X + 32, y + 13);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Localisation :", col2X, y + 13);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  const loc = [lead.data.codePostal, lead.data.ville].filter(Boolean).join(" ") || "Non spécifié";
  doc.text(loc, col2X + 26, y + 13);

  // Ligne 3 (Créneau de rappel)
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Créneau souhaité :", col1X, y + 20);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(180, 83, 9); // Ambre foncé
  doc.text(lead.data.creneauRappel || "Dès que possible", col1X + 32, y + 20);

  y += 30;

  // --- 3. DÉTAILS DU PROJET ET BESOIN EXPRIMÉ ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text("2. DÉTAILS DE LA DEMANDE & BESOINS EXPRIMÉS", margin, y);
  y += 2;
  doc.setDrawColor(190, 151, 93);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5;

  // Calcul du bloc dynamique selon la branche
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 34, 2, 2, "FD");

  let qL1Label = "", qL1Val = "", qL2Label = "", qL2Val = "", qL3Label = "", qL3Val = "";

  if (lead.data.branch === "per-retraite") {
    qL1Label = "Tranche Imposition (TMI) :";
    qL1Val = lead.data.tmi || "Non précisée";
    qL2Label = "Effort d'Épargne & Initial :";
    qL2Val = `${lead.data.epargneMensuelle || 300} €/mois | Initial : ${lead.data.versementInitial ? lead.data.versementInitial.toLocaleString("fr-FR") + " €" : "0 €"}`;
    qL3Label = "Horizon Retraite :";
    qL3Val = lead.data.horizonRetraite || "5 à 10 ans";
  } else if (lead.data.branch === "mutuelle-sante-senior") {
    qL1Label = "Profil & Statut :";
    qL1Val = lead.data.regimeSocial || "Senior / Retraité (Dès 55 ans)";
    qL2Label = "Bénéficiaires & Date d'effet :";
    qL2Val = `${lead.data.beneficiaires || "Moi uniquement"} | Effet : ${lead.data.dateEffet || "Au plus tôt"}`;
    qL3Label = "Priorités Remboursement :";
    qL3Val = (lead.data.prioriteSante || []).join(" • ") || "Hospitalisation, Dentaire & 100% Santé";
  } else if (lead.data.branch === "mutuelle-sante-tns") {
    qL1Label = "Statut TNS (Loi Madelin) :";
    qL1Val = lead.data.statutPro || "Profession Libérale / Dirigeant TNS";
    qL2Label = "Bénéficiaires Rattachés :";
    qL2Val = lead.data.beneficiaires || "Moi uniquement";
    qL3Label = "Prise en charge honoraires :";
    qL3Val = lead.data.couvertureInternationale || "Dépassements renforcés (300% à 400% BRSS)";
  } else if (lead.data.branch === "prevoyance-tns" || lead.data.branch === "prevoyance") {
    qL1Label = "Statut Professionnel TNS :";
    qL1Val = lead.data.statutPro || "-";
    qL2Label = "Revenu Annuel Déclaré :";
    qL2Val = lead.data.revenuAnnuel || "-";
    qL3Label = "Garanties Demandées :";
    qL3Val = (lead.data.garantiesPrioritaires || []).join(" • ") || "Maintien de revenu dès J3, Barème Pro";
  } else if (lead.data.branch === "audit-contrats") {
    qL1Label = "Audit de Portefeuille :";
    qL1Val = lead.data.typeProjet || "Ensemble des contrats actuels";
    qL2Label = "Objectif Principal :";
    qL2Val = lead.data.situationEmprunteur || "Optimisation des garanties et cotisations";
    qL3Label = "Cabinet référent :";
    qL3Val = "GBS Conseil Paris 16 — Étude patrimoniale offerte";
  } else if (lead.data.branch === "assurance-emprunteur") {
    qL1Label = "Type de Financement :";
    qL1Val = lead.data.typeProjet || "-";
    qL2Label = "Capital Emprunté :";
    qL2Val = lead.data.capitalRestantDu ? `${lead.data.capitalRestantDu.toLocaleString("fr-FR")} €` : "-";
    qL3Label = "Situation Emprunteur :";
    qL3Val = lead.data.situationEmprunteur || "-";
  } else if (lead.data.branch === "mutuelle-sante") {
    qL1Label = "Régime Social Obligatoire :";
    qL1Val = lead.data.regimeSocial || "-";
    qL2Label = "Bénéficiaires Couverts :";
    qL2Val = lead.data.beneficiaires || "-";
    qL3Label = "Date d'Effet Prévue :";
    qL3Val = lead.data.dateEffet || "Au plus tôt";
  } else if (lead.data.branch === "assurance-internationale") {
    qL1Label = "Pays de Destination :";
    qL1Val = lead.data.destination || "-";
    qL2Label = "Durée du Séjour :";
    qL2Val = lead.data.dureeSejour || "-";
    qL3Label = "Formule de Couverture :";
    qL3Val = lead.data.couvertureInternationale || "-";
  } else {
    qL1Label = "Nature de la demande :";
    qL1Val = "Formulaire de contact généraliste du site web";
    qL2Label = "Message du prospect :";
    qL2Val = lead.data.message || "(Aucun message libre)";
    qL3Label = "Objet :";
    qL3Val = "Prise de contact pour étude personnalisée";
  }

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text(qL1Label, col1X, y + 7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  doc.text(qL1Val, col1X + 48, y + 7);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text(qL2Label, col1X, y + 16);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  // Gestion du retour à la ligne pour les messages longs
  const splitL2 = doc.splitTextToSize(qL2Val, contentWidth - 55);
  doc.text(splitL2, col1X + 48, y + 16);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text(qL3Label, col1X, y + 26);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  const splitL3 = doc.splitTextToSize(qL3Val, contentWidth - 55);
  doc.text(splitL3, col1X + 48, y + 26);

  y += 40;

  // --- 4. ÉTUDE COMPARATIVE & PROPOSITIONS TARIFAIRES (3 OFFRES) ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text("3. ÉTUDE COMPARATIVE DES COMPAGNIES D'ASSURANCES (ÉTUDE CONSEIL)", margin, y);
  y += 2;
  doc.setDrawColor(190, 151, 93);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5;

  // Tableau 3 lignes
  const tableH = 26;
  const colW1 = 45; // Assureur / Produit
  const colW2 = 32; // Cotisation
  const colW3 = 55; // Garanties
  const colW4 = 50; // Points forts

  // Header tableau
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 7, "F");
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(51, 65, 85);
  doc.text("COMPAGNIE / OFFRE", margin + 3, y + 5);
  doc.text("COTISATION TTC", margin + colW1 + 3, y + 5);
  doc.text("GARANTIES INCLUSES", margin + colW1 + colW2 + 3, y + 5);
  doc.text("AVANTAGES CONSEIL", margin + colW1 + colW2 + colW3 + 3, y + 5);

  doc.setDrawColor(203, 213, 225);
  doc.rect(margin, y, contentWidth, tableH + 7, "D");

  // Lignes intérieures
  const lineY1 = y + 7 + 8.5;
  const lineY2 = y + 7 + 17;
  doc.line(margin, lineY1, margin + contentWidth, lineY1);
  doc.line(margin, lineY2, margin + contentWidth, lineY2);

  // Colonnes verticales
  doc.line(margin + colW1, y, margin + colW1, y + tableH + 7);
  doc.line(margin + colW1 + colW2, y, margin + colW1 + colW2, y + tableH + 7);
  doc.line(margin + colW1 + colW2 + colW3, y, margin + colW1 + colW2 + colW3, y + tableH + 7);

  // Textes lignes préremplies / à compléter
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);

  // Option 1
  doc.text("Option 1 (ex: Swiss Life)", margin + 3, y + 12.5);
  doc.text("....... € / mois", margin + colW1 + 3, y + 12.5);
  doc.text("Formule recommandée", margin + colW1 + colW2 + 3, y + 12.5);
  doc.text("Exonération & Taux", margin + colW1 + colW2 + colW3 + 3, y + 12.5);

  // Option 2
  doc.text("Option 2 (ex: Abeille / Alptis)", margin + 3, y + 21);
  doc.text("....... € / mois", margin + colW1 + 3, y + 21);
  doc.text("Alternative économique", margin + colW1 + colW2 + 3, y + 21);
  doc.text("Rapport qualité / prix", margin + colW1 + colW2 + colW3 + 3, y + 21);

  // Option 3
  doc.text("Option 3 (ex: Generali / Malakoff)", margin + 3, y + 29.5);
  doc.text("....... € / mois", margin + colW1 + 3, y + 29.5);
  doc.text("Couverture intégrale premium", margin + colW1 + colW2 + 3, y + 29.5);
  doc.text("Plafonds renforcés", margin + colW1 + colW2 + colW3 + 3, y + 29.5);

  y += tableH + 14;

  // --- 5. OBSERVATIONS DU COURTIER & NOTES DE SUIVI ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text("4. OBSERVATIONS & NOTES DU CHARGÉ DE CLIENTÈLE", margin, y);
  y += 2;
  doc.setDrawColor(190, 151, 93);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5;

  doc.setFillColor(254, 252, 232); // Fond ambre très clair
  doc.setDrawColor(254, 240, 138);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, "FD");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const notesText = lead.notes || "Aucune note interne saisie pour le moment. À renseigner lors de l'appel téléphonique.";
  const splitNotes = doc.splitTextToSize(notesText, contentWidth - 8);
  doc.text(splitNotes, margin + 4, y + 6);

  y += 28;

  // --- 6. VISA & SIGNATURES ---
  const signBoxW = (contentWidth - 6) / 2;
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, signBoxW, 25, 2, 2, "FD");
  doc.roundedRect(margin + signBoxW + 6, y, signBoxW, 25, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text("VISA DU CONSEILLER GBS CONSEIL :", margin + 4, y + 5);
  doc.text("ACCORD DE PRINCIPE DU PROSPECT :", margin + signBoxW + 10, y + 5);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text("Date et signature :", margin + 4, y + 10);
  doc.text("Mention « Bon pour étude » et date :", margin + signBoxW + 10, y + 10);

  // --- PIED DE PAGE ---
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "GBS CONSEIL — SARL de Courtage d'Assurances — RCS Paris B 511 234 567 — ORIAS N° 09 049 612 (www.orias.fr) — Document confidentiel",
    margin,
    289
  );

  // Déclenche le téléchargement du fichier PDF
  const safeName = `${lead.data.nom}_${lead.data.prenom}`.replace(/[^a-zA-Z0-9_-]/g, "_");
  doc.save(`GBS_Dossier_${lead.id}_${safeName}.pdf`);
}
