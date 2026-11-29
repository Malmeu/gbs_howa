"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as XLSX from "xlsx";
import { StoredLead, LeadStatus } from "@/lib/leads-storage";
import { downloadLeadPdf } from "@/lib/generate-lead-pdf";
import {
  getMailtoUrl,
  getGmailWebComposeUrl,
  getOutlookWebComposeUrl,
  copyToClipboard,
  generateLeadEmailTemplate,
} from "@/lib/email-helpers";
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  LogOut, 
  X, 
  ExternalLink,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  MapPin,
  RefreshCw,
  Trash2,
  Copy,
  Check,
  ArrowUpDown
} from "lucide-react";

const STATUS_LABELS: Record<LeadStatus, { label: string; color: string; bg: string }> = {
  NOUVEAU: { label: "Nouveau", color: "text-amber-800", bg: "bg-amber-100 border-amber-300" },
  A_RAPPELER: { label: "À rappeler", color: "text-sky-800", bg: "bg-sky-100 border-sky-300" },
  EN_COURS: { label: "En cours", color: "text-indigo-800", bg: "bg-indigo-100 border-indigo-300" },
  DEVIS_ENVOYE: { label: "Devis envoyé", color: "text-emerald-800", bg: "bg-emerald-100 border-emerald-300" },
  SOUSCRIT: { label: "Souscrit (Gagné)", color: "text-emerald-900 font-bold", bg: "bg-emerald-200 border-emerald-400" },
  SANS_SUITE: { label: "Sans suite", color: "text-stone-600", bg: "bg-stone-200 border-stone-300" },
};

const BRANCH_LABELS: Record<string, string> = {
  "mutuelle-sante-senior": "Mutuelle Santé Senior",
  "mutuelle-sante-tns": "Mutuelle Santé TNS",
  "prevoyance-tns": "Prévoyance TNS",
  "per-retraite": "Plan Épargne Retraite (PER)",
  "audit-contrats": "Audit Global",
  "mutuelle-sante": "Mutuelle Santé (Générale)",
  "prevoyance": "Prévoyance TNS (Madelin)",
  "assurance-emprunteur": "Assurance Emprunteur",
  "assurance-internationale": "Assurance Internationale",
  "contact-general": "Message de Contact",
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<StoredLead | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [notesInput, setNotesInput] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [emailMenuOpen, setEmailMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  // Filtre créneau de rappel et sélection multiple
  const [creneauFilter, setCreneauFilter] = useState<string>("ALL");
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);
  const [batchUpdating, setBatchUpdating] = useState(false);

  // Filtres par date et tri chronologique
  const [datePreset, setDatePreset] = useState<string>("ALL");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");

  // Panneau statistiques et conversion
  const [showStats, setShowStats] = useState(true);

  // Chargement des leads depuis l'API
  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.success) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Erreur chargement leads :", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Déconnexion
  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Mise à jour statut & notes
  const handleUpdateLead = async (id: string, newStatus?: LeadStatus, newNotes?: string) => {
    setUpdatingStatus(true);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, notes: newNotes }),
      });
      const data = await res.json();
      if (data.success) {
        setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
        if (selectedLead?.id === id) {
          setSelectedLead(data.lead);
        }
      }
    } catch (err) {
      console.error("Erreur mise à jour lead :", err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Suppression d'un lead
  const handleDeleteLead = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce dossier ? Cette action est irréversible.")) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        if (selectedLead?.id === id) {
          setSelectedLead(null);
        }
      }
    } catch (err) {
      console.error("Erreur suppression lead :", err);
    }
  };

  // Export Excel officiel natif (.xlsx binaire SheetJS)
  // Exporte les leads spécifiques passés, ou la sélection courante, ou tous les dossiers filtrés
  const handleExportExcel = (customLeads?: StoredLead[]) => {
    const targetLeads = customLeads || (selectedLeadIds.length > 0 ? leads.filter((l) => selectedLeadIds.includes(l.id)) : filteredLeads);
    if (targetLeads.length === 0) return;

    const formatDate = (isoString: string) => {
      try {
        const d = new Date(isoString);
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        const hours = String(d.getHours()).padStart(2, "0");
        const mins = String(d.getMinutes()).padStart(2, "0");
        return `${day}/${month}/${year} à ${hours}h${mins}`;
      } catch {
        return isoString;
      }
    };

    const headers = [
      "N° Dossier",
      "Date de création",
      "Statut",
      "Branche",
      "Civilité",
      "Prénom",
      "Nom",
      "Email",
      "Téléphone",
      "Code Postal",
      "Ville",
      "Créneau de rappel",
      "Détails Projet / Message",
      "Notes du courtier",
    ];

    const rows = targetLeads.map((l) => {
      let details = "";
      if (l.data.branch === "per-retraite") {
        details = `TMI: ${l.data.tmi || "-"} | Épargne: ${l.data.epargneMensuelle ? l.data.epargneMensuelle + " €/mois" : "-"} | Versement initial: ${l.data.versementInitial ? l.data.versementInitial.toLocaleString("fr-FR") + " €" : "0 €"} | Horizon: ${l.data.horizonRetraite || "-"}`;
      } else if (l.data.branch === "mutuelle-sante-senior") {
        details = `Profil: ${l.data.regimeSocial || "Senior / Retraité"} | Bénéficiaires: ${l.data.beneficiaires || "Moi uniquement"} | Priorités: ${(l.data.prioriteSante || []).join(", ") || "-"} | Date d'effet: ${l.data.dateEffet || "-"}`;
      } else if (l.data.branch === "mutuelle-sante-tns") {
        details = `Statut: ${l.data.statutPro || "TNS / Madelin"} | Bénéficiaires: ${l.data.beneficiaires || "-"} | Couverture: ${l.data.couvertureInternationale || "Renforcée"}`;
      } else if (l.data.branch === "prevoyance-tns" || l.data.branch === "prevoyance") {
        details = `Statut: ${l.data.statutPro || "-"} | Revenus: ${l.data.revenuAnnuel || "-"} | Garanties: ${(l.data.garantiesPrioritaires || []).join(", ")}`;
      } else if (l.data.branch === "mutuelle-sante") {
        details = `Régime: ${l.data.regimeSocial || "-"} | Bénéficiaires: ${l.data.beneficiaires || "-"} | Date d'effet: ${l.data.dateEffet || "-"}`;
      } else if (l.data.branch === "audit-contrats") {
        details = `Audit: ${l.data.typeProjet || "Ensemble des contrats"} | Objectif: ${l.data.situationEmprunteur || "-"}`;
      } else if (l.data.branch === "assurance-emprunteur") {
        details = `Projet: ${l.data.typeProjet || "-"} | Capital: ${l.data.capitalRestantDu ? l.data.capitalRestantDu.toLocaleString("fr-FR") + " €" : "-"} | Situation: ${l.data.situationEmprunteur || "-"}`;
      } else if (l.data.branch === "assurance-internationale") {
        details = `Destination: ${l.data.destination || "-"} | Durée: ${l.data.dureeSejour || "-"} | Couverture: ${l.data.couvertureInternationale || "-"}`;
      } else if (l.data.branch === "contact-general" || l.data.message) {
        details = `Message: ${l.data.message || "-"}`;
      }

      return [
        l.id,
        formatDate(l.createdAt),
        STATUS_LABELS[l.status]?.label || l.status,
        BRANCH_LABELS[l.data.branch] || l.data.branch,
        l.data.civilite || "",
        l.data.prenom,
        l.data.nom,
        l.data.email,
        l.data.telephone,
        l.data.codePostal || "",
        l.data.ville || "",
        l.data.creneauRappel || "",
        details,
        l.notes || "",
      ];
    });

    // Création du classeur Excel
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);

    // Largeurs de colonnes minimales garanties pour qu'AUCUNE information ne soit coupée ni masquée
    const MIN_COL_WIDTHS = [18, 26, 18, 32, 10, 18, 20, 34, 20, 14, 24, 26, 85, 75];
    const colWidths = headers.map((header, colIndex) => {
      const minW = MIN_COL_WIDTHS[colIndex] || 16;
      const maxLen = Math.max(
        header.length,
        ...rows.map((row) => (row[colIndex] ? String(row[colIndex]).length : 0))
      );
      // Largeur avec marge généreuse pour garantir une visibilité parfaite dès l'ouverture dans Excel (jusqu'à 120 caractères)
      return { wch: Math.min(120, Math.max(minW, maxLen + 4)) };
    });

    ws["!cols"] = colWidths;

    XLSX.utils.book_append_sheet(wb, ws, "Dossiers GBS Conseil");

    // Téléchargement du vrai fichier binaire .xlsx
    const tag = customLeads ? "Selection" : "Filtre";
    const fileName = `GBS_Conseil_Leads_${tag}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  // Téléchargement en masse des fiches PDF sélectionnées ou filtrées
  const handleDownloadBatchPdfs = (leadsToDownload?: StoredLead[]) => {
    const targetLeads = leadsToDownload || (selectedLeadIds.length > 0 ? leads.filter((l) => selectedLeadIds.includes(l.id)) : filteredLeads);
    if (targetLeads.length === 0) return;

    // Déclenche chaque téléchargement PDF avec un intervalle pour éviter le blocage navigateur
    targetLeads.forEach((lead, index) => {
      setTimeout(() => {
        downloadLeadPdf(lead);
      }, index * 250);
    });
  };

  // Mise à jour de statut groupée
  const handleBatchUpdateStatus = async (newStatus: LeadStatus) => {
    if (selectedLeadIds.length === 0) return;
    setBatchUpdating(true);
    try {
      await Promise.all(
        selectedLeadIds.map((id) =>
          fetch(`/api/admin/leads/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus }),
          })
        )
      );
      setLeads((prev) =>
        prev.map((l) => (selectedLeadIds.includes(l.id) ? { ...l, status: newStatus } : l))
      );
      if (selectedLead && selectedLeadIds.includes(selectedLead.id)) {
        setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch (err) {
      console.error("Erreur mise à jour par lot :", err);
    } finally {
      setBatchUpdating(false);
    }
  };

  // Suppression groupée
  const handleBatchDelete = async () => {
    if (selectedLeadIds.length === 0) return;
    if (
      !confirm(
        `Voulez-vous vraiment supprimer les ${selectedLeadIds.length} dossier(s) sélectionné(s) ? Cette action est irréversible.`
      )
    ) {
      return;
    }
    setBatchUpdating(true);
    try {
      await Promise.all(
        selectedLeadIds.map((id) =>
          fetch(`/api/admin/leads/${id}`, { method: "DELETE" })
        )
      );
      setLeads((prev) => prev.filter((l) => !selectedLeadIds.includes(l.id)));
      if (selectedLead && selectedLeadIds.includes(selectedLead.id)) {
        setSelectedLead(null);
      }
      setSelectedLeadIds([]);
    } catch (err) {
      console.error("Erreur suppression par lot :", err);
    } finally {
      setBatchUpdating(false);
    }
  };

  // Export CSV avec BOM pour compatibilité tableur
  const handleExportCSV = () => {
    if (leads.length === 0) return;

    const formatDate = (isoString: string) => {
      try {
        const d = new Date(isoString);
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        const hours = String(d.getHours()).padStart(2, "0");
        const mins = String(d.getMinutes()).padStart(2, "0");
        return `${day}/${month}/${year} ${hours}:${mins}`;
      } catch {
        return isoString;
      }
    };

    const headers = [
      "N° Dossier",
      "Date de création",
      "Statut",
      "Branche",
      "Civilité",
      "Prénom",
      "Nom",
      "Email",
      "Téléphone",
      "Code Postal",
      "Ville",
      "Créneau de rappel",
      "Détails Projet / Message",
      "Notes du courtier",
    ];

    const sanitizeCsvCell = (val: string | number | undefined | null) => {
      let str = String(val ?? "").replace(/"/g, '""');
      // Neutralisation des injections de formules Excel / LibreOffice (=, +, -, @)
      if (/^[=\+\-@]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str}"`;
    };

    const rows = leads.map((l) => {
      let details = "";
      if (l.data.branch === "per-retraite") {
        details = `TMI: ${l.data.tmi || "-"} | Épargne: ${l.data.epargneMensuelle ? l.data.epargneMensuelle + " €/mois" : "-"} | Versement initial: ${l.data.versementInitial ? l.data.versementInitial + " €" : "0 €"} | Horizon: ${l.data.horizonRetraite || "-"}`;
      } else if (l.data.branch === "mutuelle-sante-senior") {
        details = `Profil: ${l.data.regimeSocial || "Senior / Retraité"} | Bénéficiaires: ${l.data.beneficiaires || "Moi uniquement"} | Priorités: ${(l.data.prioriteSante || []).join(", ") || "-"} | Date d'effet: ${l.data.dateEffet || "-"}`;
      } else if (l.data.branch === "mutuelle-sante-tns") {
        details = `Statut: ${l.data.statutPro || "TNS / Madelin"} | Bénéficiaires: ${l.data.beneficiaires || "-"} | Couverture: ${l.data.couvertureInternationale || "Renforcée"}`;
      } else if (l.data.branch === "prevoyance-tns" || l.data.branch === "prevoyance") {
        details = `Statut: ${l.data.statutPro || "-"} | Revenus: ${l.data.revenuAnnuel || "-"} | Garanties: ${(l.data.garantiesPrioritaires || []).join(", ")}`;
      } else if (l.data.branch === "mutuelle-sante") {
        details = `Régime: ${l.data.regimeSocial || "-"} | Bénéficiaires: ${l.data.beneficiaires || "-"} | Date d'effet: ${l.data.dateEffet || "-"}`;
      } else if (l.data.branch === "audit-contrats") {
        details = `Audit: ${l.data.typeProjet || "Ensemble des contrats"} | Objectif: ${l.data.situationEmprunteur || "-"}`;
      } else if (l.data.branch === "assurance-emprunteur") {
        details = `Projet: ${l.data.typeProjet || "-"} | Capital: ${l.data.capitalRestantDu ? l.data.capitalRestantDu + " €" : "-"} | Situation: ${l.data.situationEmprunteur || "-"}`;
      } else if (l.data.branch === "assurance-internationale") {
        details = `Destination: ${l.data.destination || "-"} | Durée: ${l.data.dureeSejour || "-"} | Couverture: ${l.data.couvertureInternationale || "-"}`;
      } else if (l.data.branch === "contact-general" || l.data.message) {
        details = `Message: ${l.data.message || "-"}`;
      }

      return [
        sanitizeCsvCell(l.id),
        sanitizeCsvCell(formatDate(l.createdAt)),
        sanitizeCsvCell(STATUS_LABELS[l.status]?.label || l.status),
        sanitizeCsvCell(BRANCH_LABELS[l.data.branch] || l.data.branch),
        sanitizeCsvCell(l.data.civilite || ""),
        sanitizeCsvCell(l.data.prenom),
        sanitizeCsvCell(l.data.nom),
        sanitizeCsvCell(l.data.email),
        sanitizeCsvCell(l.data.telephone),
        sanitizeCsvCell(l.data.codePostal || ""),
        sanitizeCsvCell(l.data.ville || ""),
        sanitizeCsvCell(l.data.creneauRappel || ""),
        sanitizeCsvCell(details),
        sanitizeCsvCell(l.notes || ""),
      ].join(";");
    });

    const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `GBS_Conseil_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtrage des leads (Recherche texte, Branche, Statut, Créneau horaire et Date)
  const filteredLeads = leads
    .filter((lead) => {
      const matchesSearch =
        searchTerm === "" ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.data.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.data.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.data.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.data.telephone.includes(searchTerm) ||
        (lead.data.ville || "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBranch = branchFilter === "ALL" || lead.data.branch === branchFilter;
      const matchesStatus = statusFilter === "ALL" || lead.status === statusFilter;

      // Filtre par créneau de rappel
      const matchesCreneau =
        creneauFilter === "ALL" ||
        (() => {
          const c = (lead.data.creneauRappel || "").toLowerCase();
          if (creneauFilter === "MATIN") {
            return c.includes("matin") || c.includes("8h") || c.includes("9h");
          }
          if (creneauFilter === "MIDI") {
            return c.includes("midi") || c.includes("12h");
          }
          if (creneauFilter === "APRES_MIDI") {
            return c.includes("après") || c.includes("apres") || c.includes("13h") || c.includes("14h");
          }
          if (creneauFilter === "URGENT") {
            return c.includes("urgent") || c.includes("possible") || c === "";
          }
          return true;
        })();

      // Filtre par date
      const matchesDate = (() => {
        if (datePreset === "ALL" && !startDate && !endDate) return true;

        const leadDate = new Date(lead.createdAt);
        const now = new Date();

        if (datePreset === "TODAY") {
          return (
            leadDate.getDate() === now.getDate() &&
            leadDate.getMonth() === now.getMonth() &&
            leadDate.getFullYear() === now.getFullYear()
          );
        }

        if (datePreset === "YESTERDAY") {
          const yesterday = new Date(now);
          yesterday.setDate(yesterday.getDate() - 1);
          return (
            leadDate.getDate() === yesterday.getDate() &&
            leadDate.getMonth() === yesterday.getMonth() &&
            leadDate.getFullYear() === yesterday.getFullYear()
          );
        }

        if (datePreset === "THIS_WEEK") {
          const sevenDaysAgo = new Date(now);
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          sevenDaysAgo.setHours(0, 0, 0, 0);
          return leadDate >= sevenDaysAgo;
        }

        if (datePreset === "THIS_MONTH") {
          return (
            leadDate.getMonth() === now.getMonth() &&
            leadDate.getFullYear() === now.getFullYear()
          );
        }

        if (datePreset === "LAST_MONTH") {
          const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
          const year = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
          return leadDate.getMonth() === lastMonth && leadDate.getFullYear() === year;
        }

        if (datePreset === "CUSTOM" || startDate || endDate) {
          if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            if (leadDate < start) return false;
          }
          if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            if (leadDate > end) return false;
          }
          return true;
        }

        return true;
      })();

      return matchesSearch && matchesBranch && matchesStatus && matchesCreneau && matchesDate;
    })
    .sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === "desc" ? timeB - timeA : timeA - timeB;
    });

  // KPIs généraux, Créneaux & Dates
  const totalLeads = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === "NOUVEAU").length;
  const inProgressCount = leads.filter((l) => l.status === "A_RAPPELER" || l.status === "EN_COURS").length;
  const wonCount = leads.filter((l) => l.status === "SOUSCRIT").length;

  const countMatin = leads.filter((l) => {
    const c = (l.data.creneauRappel || "").toLowerCase();
    return c.includes("matin") || c.includes("8h") || c.includes("9h");
  }).length;
  const countMidi = leads.filter((l) => {
    const c = (l.data.creneauRappel || "").toLowerCase();
    return c.includes("midi") || c.includes("12h");
  }).length;
  const countApresMidi = leads.filter((l) => {
    const c = (l.data.creneauRappel || "").toLowerCase();
    return c.includes("après") || c.includes("apres") || c.includes("13h") || c.includes("14h");
  }).length;

  const countToday = leads.filter((l) => {
    const d = new Date(l.createdAt);
    const now = new Date();
    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  }).length;

  const countThisWeek = leads.filter((l) => {
    const d = new Date(l.createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);
    return d >= sevenDaysAgo;
  }).length;

  const countThisMonth = leads.filter((l) => {
    const d = new Date(l.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  // Statistiques de conversion & Répartition du portefeuille
  const conversionRate = totalLeads > 0 ? Math.round((wonCount / totalLeads) * 100) : 0;
  const quotesCount = leads.filter((l) => l.status === "DEVIS_ENVOYE").length;
  const quoteRate = totalLeads > 0 ? Math.round(((wonCount + quotesCount) / totalLeads) * 100) : 0;

  const branchStats = [
    {
      key: "mutuelle-sante-senior",
      label: "Santé Senior",
      count: leads.filter((l) => l.data.branch === "mutuelle-sante-senior").length,
      barColor: "bg-emerald-600",
    },
    {
      key: "mutuelle-sante-tns",
      label: "Santé TNS Madelin",
      count: leads.filter((l) => l.data.branch === "mutuelle-sante-tns").length,
      barColor: "bg-teal-600",
    },
    {
      key: "prevoyance-tns",
      label: "Prévoyance TNS",
      count: leads.filter((l) => l.data.branch === "prevoyance-tns" || l.data.branch === "prevoyance").length,
      barColor: "bg-amber-600",
    },
    {
      key: "per-retraite",
      label: "Plan Épargne Retraite (PER)",
      count: leads.filter((l) => l.data.branch === "per-retraite").length,
      barColor: "bg-indigo-600",
    },
    {
      key: "autres",
      label: "Audit & Demandes générales",
      count: leads.filter((l) => 
        l.data.branch === "audit-contrats" || 
        l.data.branch === "contact-general" || 
        l.data.branch === "mutuelle-sante" || 
        l.data.branch === "assurance-emprunteur" || 
        l.data.branch === "assurance-internationale"
      ).length,
      barColor: "bg-stone-500",
    },
  ];

  const pipelineSteps = [
    { label: "Nouveaux", count: newLeadsCount, status: "NOUVEAU", barColor: "bg-amber-500" },
    { label: "À rappeler", count: leads.filter((l) => l.status === "A_RAPPELER").length, status: "A_RAPPELER", barColor: "bg-sky-500" },
    { label: "En cours", count: leads.filter((l) => l.status === "EN_COURS").length, status: "EN_COURS", barColor: "bg-indigo-500" },
    { label: "Devis transmis", count: quotesCount, status: "DEVIS_ENVOYE", barColor: "bg-purple-500" },
    { label: "Souscrit (Gagné)", count: wonCount, status: "SOUSCRIT", barColor: "bg-emerald-600" },
  ];

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 flex flex-col">
      {/* Top Navbar Administrateur */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            title="Retourner à la page d'accueil de GBS Conseil"
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="p-1.5 bg-stone-50 rounded-lg border border-stone-200 group-hover:border-gbs-gold transition-colors">
              <Image
                src="/logo.png"
                alt="GBS Conseil — Retour Accueil"
                width={120}
                height={32}
                className="h-7 w-auto group-hover:opacity-90 transition-opacity"
              />
            </div>
            <div className="hidden sm:block pl-3 border-l border-stone-200">
              <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark group-hover:text-gbs-gold-darker transition-colors block">
                Espace Cabinet & CRM
              </span>
              <span className="text-[11px] text-stone-500 flex items-center gap-1">
                <span>135 Av. de Versailles, 75016 Paris</span>
                <span className="text-[10px] text-gbs-gold-dark font-semibold group-hover:underline ml-1">
                  • Voir le site
                </span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={fetchLeads}
              title="Rafraîchir les leads"
              className="p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            {/* Bouton d'export Excel officiel .xlsx SheetJS (colonnes larges, lisibilité parfaite) */}
            <button
              onClick={() => handleExportExcel()}
              title="Télécharger le fichier Excel officiel .xlsx (selon les filtres actifs, colonnes adaptées)"
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                Exporter Excel (.xlsx)
                {filteredLeads.length < leads.length && (
                  <span className="ml-1 opacity-90 text-[11px]">
                    ({filteredLeads.length} filtré{filteredLeads.length > 1 ? "s" : ""})
                  </span>
                )}
              </span>
            </button>

            {/* Bouton d'export CSV classique */}
            <button
              onClick={handleExportCSV}
              title="Télécharger au format CSV (séparateur point-virgule et BOM UTF-8)"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white border border-stone-200 hover:border-gbs-gold text-stone-700 text-xs font-medium px-2.5 py-2 rounded-lg shadow-2xs hover:text-gbs-gold-dark transition-colors cursor-pointer"
            >
              <span>CSV</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Contenu Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        
        {/* En-tête avec KPIs */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h1 className="font-heading font-extrabold text-2xl text-stone-900">
                Suivi des Formulaires & Demandes de Devis
              </h1>
              <p className="text-xs text-stone-500 mt-0.5">
                Consultez, qualifiez et contactez les assurés ayant déposé une demande sur le site.
              </p>
            </div>
            <div className="text-xs font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1.5 rounded-lg border border-gbs-gold/20 self-start sm:self-auto">
              {leads.length} demandes au total
            </div>
          </div>

          {/* Cartes KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Total Demandes</div>
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900 mt-1">
                {totalLeads}
              </div>
              <div className="text-[11px] text-stone-400 mt-0.5">Depuis l'ouverture du site</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-amber-200/80 bg-amber-50/20 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Nouveaux Leads</div>
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-amber-700 mt-1">
                {newLeadsCount}
              </div>
              <div className="text-[11px] text-amber-600 font-medium mt-0.5">À traiter en priorité</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-sky-200/80 bg-sky-50/20 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800">En Traitement</div>
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-sky-700 mt-1">
                {inProgressCount}
              </div>
              <div className="text-[11px] text-sky-600 font-medium mt-0.5">À rappeler ou en étude</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/20 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Contrats Souscrits</div>
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-700 mt-1">
                {wonCount}
              </div>
              <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Dossiers finalisés avec succès</div>
            </div>
          </div>

          {/* Panneau Statistiques de Conversion & Répartition */}
          <div className="mt-4 bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-stone-100 flex items-center justify-between">
              <div>
                <h2 className="font-heading font-bold text-sm text-stone-900">
                  Performance & Répartition du Portefeuille
                </h2>
                <p className="text-[11px] text-stone-500">
                  Taux de transformation commercial et ventilation par pôle d'assurance
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowStats(!showStats)}
                className="text-xs font-semibold text-gbs-gold-dark hover:underline cursor-pointer"
              >
                {showStats ? "Masquer" : "Afficher les statistiques"}
              </button>
            </div>

            {showStats && (
              <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in">
                {/* 1. Taux de transformation & Entonnoir de conversion */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      Entonnoir de Conversion Commerciale
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      Taux de transformation : {conversionRate} %
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {pipelineSteps.map((step) => {
                      const pct = totalLeads > 0 ? Math.round((step.count / totalLeads) * 100) : 0;
                      return (
                        <div key={step.status} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-stone-700">{step.label}</span>
                            <span className="font-bold text-stone-900">
                              {step.count} ({pct} %)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${step.barColor} rounded-full transition-all duration-500`}
                              style={{ width: `${Math.max(pct, step.count > 0 ? 5 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Répartition par pôle d'assurance */}
                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-stone-100 lg:pl-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      Répartition par Pôle
                    </span>
                    <span className="text-[11px] text-stone-500">
                      Total : {totalLeads}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {branchStats.map((branch) => {
                      const pct = totalLeads > 0 ? Math.round((branch.count / totalLeads) * 100) : 0;
                      return (
                        <div key={branch.key} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-stone-700">{branch.label}</span>
                            <span className="font-bold text-stone-900">
                              {branch.count} <span className="text-stone-400 font-normal">({pct} %)</span>
                            </span>
                          </div>
                          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${branch.barColor} rounded-full transition-all duration-500`}
                              style={{ width: `${Math.max(pct, branch.count > 0 ? 5 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Barre de Filtres & Recherche Multi-Critères */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs space-y-3.5">
          {/* Ligne 1 : Recherche texte, Branche, Statut et Créneau */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Champ Recherche */}
            <div className="sm:col-span-4 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher par nom, email, téléphone, n° dossier ou ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-4 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-gbs-gold focus:border-gbs-gold"
              />
            </div>

            {/* Filtre Branche */}
            <div className="sm:col-span-3">
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold"
              >
                <option value="ALL">Toutes les branches</option>
                <option value="mutuelle-sante-senior">Mutuelle Santé Senior</option>
                <option value="mutuelle-sante-tns">Mutuelle Santé TNS (Madelin)</option>
                <option value="prevoyance-tns">Prévoyance TNS</option>
                <option value="per-retraite">Plan Épargne Retraite (PER)</option>
                <option value="audit-contrats">Audit Global Contrats</option>
                <option value="contact-general">Messages de Contact</option>
                <option value="prevoyance">Prévoyance (Anciens dossiers)</option>
                <option value="mutuelle-sante">Santé (Anciens dossiers)</option>
              </select>
            </div>

            {/* Filtre Statut */}
            <div className="sm:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold"
              >
                <option value="ALL">Tous les statuts</option>
                <option value="NOUVEAU">Nouveau</option>
                <option value="A_RAPPELER">À rappeler</option>
                <option value="EN_COURS">En cours</option>
                <option value="DEVIS_ENVOYE">Devis envoyé</option>
                <option value="SOUSCRIT">Souscrit (Gagné)</option>
                <option value="SANS_SUITE">Sans suite</option>
              </select>
            </div>

            {/* Filtre Créneau de rappel */}
            <div className="sm:col-span-3">
              <select
                value={creneauFilter}
                onChange={(e) => setCreneauFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold"
              >
                <option value="ALL">Tous les créneaux</option>
                <option value="MATIN">Matin (8h - 12h)</option>
                <option value="MIDI">Midi (12h - 14h)</option>
                <option value="APRES_MIDI">Après-midi (13h - 17h)</option>
                <option value="URGENT">Dès que possible</option>
              </select>
            </div>
          </div>

          {/* Ligne 2 : Filtres de Date & Plage personnalisée & Tri */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-stone-100 items-center">
            {/* Sélecteur de période */}
            <div className="sm:col-span-4">
              <select
                value={datePreset}
                onChange={(e) => {
                  setDatePreset(e.target.value);
                  if (e.target.value !== "CUSTOM") {
                    setStartDate("");
                    setEndDate("");
                  }
                }}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold font-medium"
              >
                <option value="ALL">Toutes les dates</option>
                <option value="TODAY">Aujourd'hui</option>
                <option value="YESTERDAY">Hier</option>
                <option value="THIS_WEEK">Cette semaine (7 derniers jours)</option>
                <option value="THIS_MONTH">Ce mois-ci (Mois en cours)</option>
                <option value="LAST_MONTH">Le mois dernier</option>
                <option value="CUSTOM">Période personnalisée (du ... au ...)</option>
              </select>
            </div>

            {/* Plage de dates personnalisées (Du ... Au ...) */}
            <div className="sm:col-span-5 flex items-center gap-2">
              <div className="flex items-center gap-1.5 flex-1">
                <span className="text-[11px] text-stone-500 font-medium">Du</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    setDatePreset("CUSTOM");
                  }}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-1">
                <span className="text-[11px] text-stone-500 font-medium">Au</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => {
                    setEndDate(e.target.value);
                    setDatePreset("CUSTOM");
                  }}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-gbs-gold"
                />
              </div>

              {(startDate || endDate || datePreset !== "ALL") && (
                <button
                  type="button"
                  onClick={() => {
                    setDatePreset("ALL");
                    setStartDate("");
                    setEndDate("");
                  }}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer text-xs font-semibold"
                  title="Réinitialiser le filtre de date"
                >
                  Effacer
                </button>
              )}
            </div>

            {/* Bouton de Tri Chronologique */}
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="button"
                onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                title="Inverser le tri chronologique"
              >
                <span>Tri : {sortOrder === "desc" ? "Plus récents d'abord" : "Plus anciens d'abord"}</span>
              </button>
            </div>
          </div>

          {/* Raccourcis Rapides (Pills Date & Créneaux) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
            {/* Raccourcis Dates */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mr-1">
                Période :
              </span>

              <button
                type="button"
                onClick={() => {
                  setDatePreset("ALL");
                  setStartDate("");
                  setEndDate("");
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  datePreset === "ALL" && !startDate && !endDate
                    ? "bg-slate-900 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                Toutes ({totalLeads})
              </button>

              <button
                type="button"
                onClick={() => {
                  setDatePreset("TODAY");
                  setStartDate("");
                  setEndDate("");
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  datePreset === "TODAY"
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-800 border border-emerald-200/60 hover:bg-emerald-100/70"
                }`}
              >
                <span>Aujourd'hui</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countToday}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDatePreset("THIS_WEEK");
                  setStartDate("");
                  setEndDate("");
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  datePreset === "THIS_WEEK"
                    ? "bg-indigo-600 text-white"
                    : "bg-indigo-50 text-indigo-800 border border-indigo-200/60 hover:bg-indigo-100/70"
                }`}
              >
                <span>7 derniers jours</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countThisWeek}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDatePreset("THIS_MONTH");
                  setStartDate("");
                  setEndDate("");
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  datePreset === "THIS_MONTH"
                    ? "bg-blue-600 text-white"
                    : "bg-blue-50 text-blue-800 border border-blue-200/60 hover:bg-blue-100/70"
                }`}
              >
                <span>Ce mois-ci</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countThisMonth}
                </span>
              </button>
            </div>

            {/* Raccourcis Créneaux de Rappel */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mr-1">
                Rappel :
              </span>

              <button
                type="button"
                onClick={() => setCreneauFilter("MATIN")}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  creneauFilter === "MATIN"
                    ? "bg-amber-600 text-white"
                    : "bg-amber-50 text-amber-800 border border-amber-200/60 hover:bg-amber-100/70"
                }`}
              >
                <span>Matin</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countMatin}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCreneauFilter("MIDI")}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  creneauFilter === "MIDI"
                    ? "bg-orange-600 text-white"
                    : "bg-orange-50 text-orange-800 border border-orange-200/60 hover:bg-orange-100/70"
                }`}
              >
                <span>Midi</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countMidi}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCreneauFilter("APRES_MIDI")}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  creneauFilter === "APRES_MIDI"
                    ? "bg-sky-600 text-white"
                    : "bg-sky-50 text-sky-800 border border-sky-200/60 hover:bg-sky-100/70"
                }`}
              >
                <span>Après-midi</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">
                  {countApresMidi}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Barre d'Actions Groupées (Visible dès qu'au moins 1 dossier est sélectionné) */}
        {selectedLeadIds.length > 0 && (
          <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-lg border border-slate-800 flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <span className="bg-gbs-gold text-slate-950 font-bold px-2.5 py-1 rounded-lg text-xs">
                {selectedLeadIds.length} sélectionné{selectedLeadIds.length > 1 ? "s" : ""}
              </span>
              <span className="text-xs text-slate-300">
                sur {filteredLeads.length} visible(s)
              </span>
              {selectedLeadIds.length < filteredLeads.length && (
                <button
                  type="button"
                  onClick={() => setSelectedLeadIds(filteredLeads.map((l) => l.id))}
                  className="text-xs text-gbs-gold hover:underline font-medium cursor-pointer"
                >
                  Tout sélectionner selon ce filtre ({filteredLeads.length})
                </button>
              )}
            </div>

            <div className="flex items-center flex-wrap gap-2">
              {/* Téléchargement PDF groupé */}
              <button
                type="button"
                onClick={() => handleDownloadBatchPdfs()}
                className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer shadow-xs"
                title="Télécharger les fiches PDF des dossiers sélectionnés"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
                <span>Télécharger PDF ({selectedLeadIds.length})</span>
              </button>

              {/* Export Excel groupé */}
              <button
                type="button"
                onClick={() => handleExportExcel()}
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer shadow-xs"
                title="Exporter en Excel (.xlsx) les dossiers sélectionnés"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exporter Excel ({selectedLeadIds.length})</span>
              </button>

              {/* Statut groupé */}
              <select
                disabled={batchUpdating}
                onChange={(e) => {
                  if (e.target.value) {
                    handleBatchUpdateStatus(e.target.value as LeadStatus);
                    e.target.value = "";
                  }
                }}
                defaultValue=""
                className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-gbs-gold cursor-pointer"
              >
                <option value="" disabled>
                  Changer statut...
                </option>
                <option value="NOUVEAU">Passer à : Nouveau</option>
                <option value="A_RAPPELER">Passer à : À rappeler</option>
                <option value="EN_COURS">Passer à : En cours</option>
                <option value="DEVIS_ENVOYE">Passer à : Devis envoyé</option>
                <option value="SOUSCRIT">Passer à : Souscrit</option>
                <option value="SANS_SUITE">Passer à : Sans suite</option>
              </select>

              {/* Supprimer groupé */}
              <button
                type="button"
                disabled={batchUpdating}
                onClick={handleBatchDelete}
                className="p-1.5 text-rose-300 hover:text-rose-100 hover:bg-rose-950/60 rounded-lg transition-colors cursor-pointer"
                title="Supprimer les dossiers sélectionnés"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Désélectionner */}
              <button
                type="button"
                onClick={() => setSelectedLeadIds([])}
                className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer ml-1"
              >
                Désélectionner
              </button>
            </div>
          </div>
        )}

        {/* Tableau des Dossiers */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-3 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={
                        filteredLeads.length > 0 &&
                        filteredLeads.every((l) => selectedLeadIds.includes(l.id))
                      }
                      onChange={() => {
                        const filteredIds = filteredLeads.map((l) => l.id);
                        const allSelected =
                          filteredIds.length > 0 &&
                          filteredIds.every((id) => selectedLeadIds.includes(id));
                        if (allSelected) {
                          setSelectedLeadIds((prev) =>
                            prev.filter((id) => !filteredIds.includes(id))
                          );
                        } else {
                          setSelectedLeadIds((prev) =>
                            Array.from(new Set([...prev, ...filteredIds]))
                          );
                        }
                      }}
                      className="w-4 h-4 rounded text-gbs-gold focus:ring-gbs-gold border-stone-300 cursor-pointer"
                      title="Sélectionner / Désélectionner tous les dossiers visibles selon le filtre"
                    />
                  </th>
                  <th className="py-3 px-4">Dossier & Date</th>
                  <th className="py-3 px-4">Prospect</th>
                  <th className="py-3 px-4">Branche</th>
                  <th className="py-3 px-4">Coordonnées</th>
                  <th className="py-3 px-4">Créneau</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-800">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-stone-400">
                      {loading ? "Chargement des dossiers..." : "Aucun dossier trouvé pour cette recherche ou ce créneau."}
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const statusObj = STATUS_LABELS[lead.status] || {
                      label: lead.status,
                      color: "text-stone-700",
                      bg: "bg-stone-100 border-stone-200",
                    };
                    const isSelected = selectedLeadIds.includes(lead.id);

                    return (
                      <tr
                        key={lead.id}
                        onClick={() => {
                          setSelectedLead(lead);
                          setNotesInput(lead.notes || "");
                        }}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-amber-50/60 hover:bg-amber-100/50"
                            : "hover:bg-stone-50/80"
                        }`}
                      >
                        {/* Checkbox sélection unitaire */}
                        <td
                          className="py-3.5 px-3 text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              setSelectedLeadIds((prev) =>
                                prev.includes(lead.id)
                                  ? prev.filter((x) => x !== lead.id)
                                  : [...prev, lead.id]
                              );
                            }}
                            className="w-4 h-4 rounded text-gbs-gold focus:ring-gbs-gold border-stone-300 cursor-pointer"
                          />
                        </td>
                        {/* ID & Date */}
                        <td className="py-3.5 px-4 font-mono">
                          <div className="font-bold text-stone-900">{lead.id}</div>
                          <div className="text-[10px] text-stone-400">
                            {new Date(lead.createdAt).toLocaleDateString("fr-FR", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>

                        {/* Prospect */}
                        <td className="py-3.5 px-4">
                          <div className="font-heading font-bold text-stone-900">
                            {lead.data.civilite} {lead.data.prenom} {lead.data.nom}
                          </div>
                          <div className="text-[11px] text-stone-400 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5" />
                            <span>{lead.data.codePostal} {lead.data.ville || "Paris"}</span>
                          </div>
                        </td>

                        {/* Branche */}
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gbs-sand text-gbs-gold-dark border border-gbs-gold/20">
                            {BRANCH_LABELS[lead.data.branch] || lead.data.branch}
                          </span>
                        </td>

                        {/* Téléphone & Email */}
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-stone-900">{lead.data.telephone}</div>
                          <div className="text-[11px] text-stone-500 truncate max-w-[160px]">{lead.data.email}</div>
                        </td>

                        {/* Créneau de rappel */}
                        <td className="py-3.5 px-4 text-stone-600 text-[11px]">
                          {lead.data.creneauRappel}
                        </td>

                        {/* Statut Badge */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusObj.bg} ${statusObj.color}`}
                          >
                            {statusObj.label}
                          </span>
                        </td>

                        {/* Actions voir, télécharger PDF & imprimer */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                downloadLeadPdf(lead);
                              }}
                              title="Télécharger la fiche prospect en PDF (.pdf)"
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200/80 transition-colors cursor-pointer"
                            >
                              <svg className="w-3.5 h-3.5 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="12" y1="18" x2="12" y2="12"></line>
                                <line x1="9" y1="15" x2="15" y2="15"></line>
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLead(lead);
                                setNotesInput(lead.notes || "");
                                setTimeout(() => window.print(), 100);
                              }}
                              title="Imprimer directement la fiche dossier officielle A4"
                              className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
                            >
                              <svg className="w-3.5 h-3.5 text-stone-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                                <rect x="6" y="14" width="12" height="8"></rect>
                              </svg>
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 text-gbs-gold-dark hover:underline font-bold text-xs cursor-pointer ml-1"
                            >
                              <span>Détails</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* MODAL FICHE PROSPECT DÉTAILLÉE */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 my-8">
            
            {/* Header Modal */}
            <div className="flex items-start justify-between pb-4 border-b border-stone-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-gbs-gold-dark bg-gbs-gold/10 px-2.5 py-0.5 rounded-md border border-gbs-gold/20">
                    {selectedLead.id}
                  </span>
                  <span className="text-xs text-stone-400">
                    Reçu le {new Date(selectedLead.createdAt).toLocaleString("fr-FR")}
                  </span>
                </div>
                <h2 className="font-heading font-extrabold text-xl text-stone-900 mt-2">
                  {selectedLead.data.civilite} {selectedLead.data.prenom} {selectedLead.data.nom}
                </h2>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Actions Rapides Appel / Email Multi-Plateformes (Windows, Mac, Téléphone) */}
            {(() => {
              const template = generateLeadEmailTemplate({
                id: selectedLead.id,
                civilite: selectedLead.data.civilite,
                prenom: selectedLead.data.prenom,
                nom: selectedLead.data.nom,
                branch: selectedLead.data.branch,
              });

              const mailtoLink = getMailtoUrl({
                to: selectedLead.data.email,
                subject: template.subject,
                body: template.body,
              });

              const gmailLink = getGmailWebComposeUrl({
                to: selectedLead.data.email,
                subject: template.subject,
                body: template.body,
              });

              const outlookLink = getOutlookWebComposeUrl({
                to: selectedLead.data.email,
                subject: template.subject,
                body: template.body,
              });

              const handleCopyEmail = async () => {
                const ok = await copyToClipboard(selectedLead.data.email);
                if (ok) {
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 2200);
                }
              };

              const handleCopyTemplate = async () => {
                const fullText = `Objet : ${template.subject}\n\n${template.body}`;
                const ok = await copyToClipboard(fullText);
                if (ok) {
                  setCopiedTemplate(true);
                  setTimeout(() => setCopiedTemplate(false), 2500);
                }
              };

              return (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <a
                      href={`tel:${selectedLead.data.telephone.replace(/\s/g, "")}`}
                      className="btn-gold py-2 px-2.5 rounded-xl font-heading font-bold text-xs text-white flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Appeler</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setEmailMenuOpen(!emailMenuOpen)}
                      className="py-2 px-2.5 rounded-xl font-heading font-bold text-xs text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-gbs-gold-dark shrink-0" />
                      <span>Email</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${emailMenuOpen ? "rotate-180" : ""}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadLeadPdf(selectedLead)}
                      title="Télécharger directement la fiche prospect au format PDF (.pdf)"
                      className="py-2 px-2.5 rounded-xl font-heading font-bold text-xs text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                    >
                      <svg className="w-3.5 h-3.5 text-red-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="12" y1="18" x2="12" y2="12"></line>
                        <line x1="9" y1="15" x2="15" y2="15"></line>
                      </svg>
                      <span className="truncate">PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      title="Imprimer ou enregistrer en PDF la fiche dossier officielle A4"
                      className="py-2 px-2.5 rounded-xl font-heading font-bold text-xs text-stone-800 bg-white hover:bg-stone-50 border border-stone-200 hover:border-gbs-gold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                    >
                      <svg className="w-3.5 h-3.5 text-gbs-gold-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 6 2 18 2 18 9"></polyline>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                        <rect x="6" y="14" width="12" height="8"></rect>
                      </svg>
                      <span className="truncate">Imprimer</span>
                    </button>
                  </div>

                  {/* Menu Déroulant Multi-Options Email (Windows, Téléphone, Webmail) */}
                  {emailMenuOpen && (
                    <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200/90 shadow-sm space-y-2 animate-in fade-in slide-in-from-top-1 text-xs">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                        Options d'envoi compatibles tous appareils & Windows :
                      </div>

                      <div className="grid sm:grid-cols-3 gap-2">
                        {/* Option 1 : Application Mail par défaut */}
                        <a
                          href={mailtoLink}
                          className="p-2.5 bg-white rounded-xl border border-stone-200 hover:border-gbs-gold text-stone-800 hover:text-gbs-gold-dark flex items-center gap-2 font-medium transition-colors"
                          title="Ouvrir votre application email par défaut (Outlook, Apple Mail, Windows Mail)"
                        >
                          <Mail className="w-3.5 h-3.5 text-gbs-gold-dark shrink-0" />
                          <span className="truncate">App Mail (Défaut)</span>
                        </a>

                        {/* Option 2 : Gmail Web */}
                        <a
                          href={gmailLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-white rounded-xl border border-stone-200 hover:border-gbs-gold text-stone-800 hover:text-gbs-gold-dark flex items-center gap-2 font-medium transition-colors"
                          title="Ouvrir directement dans Gmail sur navigateur (idéal Windows sans client local)"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span className="truncate">Gmail Web</span>
                        </a>

                        {/* Option 3 : Outlook Web */}
                        <a
                          href={outlookLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-white rounded-xl border border-stone-200 hover:border-gbs-gold text-stone-800 hover:text-gbs-gold-dark flex items-center gap-2 font-medium transition-colors"
                          title="Ouvrir dans Outlook.com / Office 365"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="truncate">Outlook Web</span>
                        </a>
                      </div>

                      {/* Boutons de copie en 1 clic */}
                      <div className="flex flex-wrap gap-2 pt-1 border-t border-stone-200/60 text-[11px]">
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                            copiedEmail
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300 font-bold"
                              : "bg-white text-stone-700 border-stone-200 hover:bg-stone-100"
                          }`}
                        >
                          {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedEmail ? "Adresse email copiée !" : "Copier l'adresse email"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyTemplate}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                            copiedTemplate
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300 font-bold"
                              : "bg-white text-stone-700 border-stone-200 hover:bg-stone-100"
                          }`}
                        >
                          {copiedTemplate ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <FileText className="w-3.5 h-3.5" />}
                          <span>{copiedTemplate ? "Message pré-rédigé copié !" : "Copier message type pré-rédigé"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Qualification Métier */}
            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Projet : {BRANCH_LABELS[selectedLead.data.branch] || selectedLead.data.branch}
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {selectedLead.data.regimeSocial && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Régime social :</span>
                    <strong className="text-stone-800">{selectedLead.data.regimeSocial}</strong>
                  </div>
                )}
                {selectedLead.data.beneficiaires && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Bénéficiaires santé :</span>
                    <strong className="text-stone-800">{selectedLead.data.beneficiaires}</strong>
                  </div>
                )}
                {selectedLead.data.statutPro && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Statut professionnel :</span>
                    <strong className="text-stone-800">{selectedLead.data.statutPro}</strong>
                  </div>
                )}
                {selectedLead.data.revenuAnnuel && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Revenu annuel :</span>
                    <strong className="text-stone-800">{selectedLead.data.revenuAnnuel}</strong>
                  </div>
                )}
                {selectedLead.data.typeProjet && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Type de prêt :</span>
                    <strong className="text-stone-800">{selectedLead.data.typeProjet}</strong>
                  </div>
                )}
                {selectedLead.data.capitalRestantDu && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Capital restant dû :</span>
                    <strong className="text-stone-800">{selectedLead.data.capitalRestantDu.toLocaleString("fr-FR")} €</strong>
                  </div>
                )}
                {selectedLead.data.destination && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Destination :</span>
                    <strong className="text-stone-800">{selectedLead.data.destination}</strong>
                  </div>
                )}
                {selectedLead.data.creneauRappel && (
                  <div>
                    <span className="text-stone-400 block text-[11px]">Créneau souhaité :</span>
                    <strong className="text-stone-800">{selectedLead.data.creneauRappel}</strong>
                  </div>
                )}
              </div>

              {selectedLead.data.garantiesPrioritaires && selectedLead.data.garantiesPrioritaires.length > 0 && (
                <div className="pt-2 border-t border-stone-200 text-xs">
                  <span className="text-stone-400 block text-[11px] mb-1">Garanties prioritaires souhaitées :</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLead.data.garantiesPrioritaires.map((g, i) => (
                      <span key={i} className="bg-white px-2 py-0.5 rounded-md border border-stone-200 text-stone-700 text-[11px] font-medium">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Message de contact s'il existe */}
              {selectedLead.data.message && (
                <div className="pt-2 border-t border-stone-200 text-xs">
                  <span className="text-stone-400 block text-[11px] mb-1 font-semibold">Message transmis :</span>
                  <div className="bg-white p-3 rounded-xl border border-stone-200 text-stone-800 text-xs leading-relaxed whitespace-pre-wrap">
                    {selectedLead.data.message}
                  </div>
                </div>
              )}
            </div>

            {/* Suivi Commercial : Statut & Notes du courtier */}
            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Statut du dossier commercial
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((st) => {
                    const isSelected = selectedLead.status === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={updatingStatus}
                        onClick={() => handleUpdateLead(selectedLead.id, st, notesInput)}
                        className={`text-xs font-bold py-2 px-3 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "border-gbs-gold bg-gbs-gold text-white shadow-sm"
                            : "border-stone-200 bg-white hover:bg-stone-50 text-stone-700"
                        }`}
                      >
                        {STATUS_LABELS[st].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Notes internes du courtier (suivi, devis envoyé, compagnie...)
                </label>
                <textarea
                  rows={3}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Ex : Appelé le 29/11. En attente du tableau d'amortissement. Offre SwissLife à 32€/mois..."
                  className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold focus:border-gbs-gold text-stone-800"
                />
                <div className="flex justify-between items-center mt-2">
                  <button
                    type="button"
                    onClick={() => handleDeleteLead(selectedLead.id)}
                    className="text-xs text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Supprimer ce dossier</span>
                  </button>

                  <button
                    type="button"
                    disabled={updatingStatus}
                    onClick={() => handleUpdateLead(selectedLead.id, selectedLead.status, notesInput)}
                    className="text-xs font-bold bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Enregistrer la note
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* VUE IMPRIMABLE HAUTE DÉFINITION A4 OFFICIELLE GBS CONSEIL — Uniquement visible à l'impression window.print() */}
      {selectedLead && (
        <div id="printable-dossier" className="hidden print:block bg-white text-stone-900 p-8 font-sans">
          {/* En-tête officiel Cabinet GBS Conseil */}
          <div className="flex justify-between items-start border-b-2 border-stone-900 pb-4 mb-5">
            <div>
              <div className="font-heading font-black text-2xl text-stone-900 tracking-tight">
                GBS CONSEIL
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-600 mt-0.5">
                Cabinet de Courtage en Assurances &amp; Gestion Privée
              </div>
              <div className="text-[10px] text-stone-500 mt-1 space-y-0.5">
                <div>135 Avenue de Versailles, 75016 Paris</div>
                <div>Tél : 09 54 21 30 17 • Email : contact@gbs-conseil.fr</div>
                <div>ORIAS n° 09 049 612 (orias.fr) • RCS Paris 511 220 873 • ACPR</div>
              </div>
            </div>

            <div className="text-right">
              <div className="inline-block bg-stone-100 border border-stone-300 rounded-lg p-2.5 text-right">
                <div className="text-[10px] font-bold uppercase text-stone-500">DOSSIER COMMERCIAL</div>
                <div className="font-mono font-bold text-base text-stone-900">{selectedLead.id}</div>
                <div className="text-[10px] text-stone-600 mt-0.5">
                  Statut : <strong>{STATUS_LABELS[selectedLead.status]?.label || selectedLead.status}</strong>
                </div>
                <div className="text-[9px] text-stone-400 mt-1">
                  Reçu le {new Date(selectedLead.createdAt).toLocaleString("fr-FR")}
                </div>
              </div>
            </div>
          </div>

          {/* Titre du document */}
          <div className="bg-stone-900 text-white py-2 px-4 rounded-md flex justify-between items-center mb-5">
            <span className="font-heading font-bold text-sm tracking-wide uppercase">
              Fiche d'Étude &amp; Devoir de Conseil
            </span>
            <span className="text-xs text-amber-400 font-semibold">
              Branche : {BRANCH_LABELS[selectedLead.data.branch] || selectedLead.data.branch}
            </span>
          </div>

          {/* Grille 2 Colonnes : Coordonnées du Prospect & Modalités de contact */}
          <div className="grid grid-cols-2 gap-4 mb-5 text-xs">
            {/* Colonne 1 : Identité */}
            <div className="border border-stone-300 rounded-lg p-3 bg-stone-50/50">
              <div className="font-bold text-[11px] uppercase tracking-wider text-stone-700 border-b border-stone-200 pb-1.5 mb-2">
                1. Coordonnées de l'assuré
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-stone-500">Nom &amp; Prénom :</span>
                  <span className="font-bold text-stone-900">{selectedLead.data.civilite} {selectedLead.data.prenom} {selectedLead.data.nom}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Téléphone :</span>
                  <span className="font-bold text-stone-900">{selectedLead.data.telephone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Email :</span>
                  <span className="font-medium text-stone-900">{selectedLead.data.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Localisation :</span>
                  <span className="text-stone-800">{selectedLead.data.codePostal || "-"} {selectedLead.data.ville || ""}</span>
                </div>
              </div>
            </div>

            {/* Colonne 2 : Modalités de contact */}
            <div className="border border-stone-300 rounded-lg p-3 bg-stone-50/50">
              <div className="font-bold text-[11px] uppercase tracking-wider text-stone-700 border-b border-stone-200 pb-1.5 mb-2">
                2. Rendez-vous &amp; Prise de contact
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-stone-500">Créneau souhaité :</span>
                  <span className="font-bold text-stone-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                    {selectedLead.data.creneauRappel || "Matin (8h - 12h)"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Consentement RGPD :</span>
                  <span className="text-emerald-700 font-semibold">Validé par l'assuré</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Origine prospect :</span>
                  <span className="text-stone-700">{selectedLead.data.utmSource || "Site web officiel"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Imprimé le :</span>
                  <span className="text-stone-600">{new Date().toLocaleDateString("fr-FR")} à {new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc Détails de la demande */}
          <div className="border border-stone-300 rounded-lg p-3.5 mb-5 text-xs">
            <div className="font-bold text-[11px] uppercase tracking-wider text-stone-700 border-b border-stone-200 pb-1.5 mb-2.5">
              3. Détails de la demande &amp; Besoins exprimés
            </div>

            <div className="grid grid-cols-3 gap-3 mb-2">
              {selectedLead.data.statutPro && (
                <div>
                  <div className="text-[10px] text-stone-500">Statut professionnel :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.statutPro}</div>
                </div>
              )}
              {selectedLead.data.revenuAnnuel && (
                <div>
                  <div className="text-[10px] text-stone-500">Revenu annuel déclaré :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.revenuAnnuel}</div>
                </div>
              )}
              {selectedLead.data.typeProjet && (
                <div>
                  <div className="text-[10px] text-stone-500">Type de prêt :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.typeProjet}</div>
                </div>
              )}
              {selectedLead.data.capitalRestantDu && (
                <div>
                  <div className="text-[10px] text-stone-500">Capital restant dû :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.capitalRestantDu.toLocaleString("fr-FR")} €</div>
                </div>
              )}
              {selectedLead.data.situationEmprunteur && (
                <div>
                  <div className="text-[10px] text-stone-500">Situation emprunteur :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.situationEmprunteur}</div>
                </div>
              )}
              {selectedLead.data.regimeSocial && (
                <div>
                  <div className="text-[10px] text-stone-500">Régime / Statut social :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.regimeSocial}</div>
                </div>
              )}
              {selectedLead.data.beneficiaires && (
                <div>
                  <div className="text-[10px] text-stone-500">Bénéficiaires à couvrir :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.beneficiaires}</div>
                </div>
              )}
              {selectedLead.data.tmi && (
                <div>
                  <div className="text-[10px] text-stone-500">Tranche Imposition (TMI) :</div>
                  <div className="font-bold text-amber-700">{selectedLead.data.tmi}</div>
                </div>
              )}
              {selectedLead.data.epargneMensuelle && (
                <div>
                  <div className="text-[10px] text-stone-500">Épargne mensuelle PER :</div>
                  <div className="font-bold text-stone-900">{typeof selectedLead.data.epargneMensuelle === "number" ? selectedLead.data.epargneMensuelle.toLocaleString("fr-FR") : selectedLead.data.epargneMensuelle} € / mois</div>
                </div>
              )}
              {selectedLead.data.versementInitial !== undefined && (
                <div>
                  <div className="text-[10px] text-stone-500">Versement initial PER :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.versementInitial.toLocaleString("fr-FR")} €</div>
                </div>
              )}
              {selectedLead.data.horizonRetraite && (
                <div>
                  <div className="text-[10px] text-stone-500">Horizon retraite :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.horizonRetraite}</div>
                </div>
              )}
              {selectedLead.data.dateEffet && (
                <div>
                  <div className="text-[10px] text-stone-500">Date d'effet souhaitée :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.dateEffet}</div>
                </div>
              )}
              {selectedLead.data.destination && (
                <div>
                  <div className="text-[10px] text-stone-500">Destination :</div>
                  <div className="font-bold text-stone-900">{selectedLead.data.destination}</div>
                </div>
              )}
            </div>

            {selectedLead.data.garantiesPrioritaires && selectedLead.data.garantiesPrioritaires.length > 0 && (
              <div className="mt-2 pt-2 border-t border-stone-200">
                <span className="text-[10px] text-stone-500 block mb-1">Garanties prioritaires demandées :</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLead.data.garantiesPrioritaires.map((g, i) => (
                    <span key={i} className="bg-stone-200/80 px-2 py-0.5 rounded text-[11px] font-semibold text-stone-800">
                      • {g}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedLead.data.message && (
              <div className="mt-2 pt-2 border-t border-stone-200">
                <span className="text-[10px] text-stone-500 block mb-1">Message du prospect :</span>
                <div className="bg-stone-100 p-2.5 rounded text-[11px] italic text-stone-800 leading-relaxed">
                  « {selectedLead.data.message} »
                </div>
              </div>
            )}
          </div>

          {/* Grille de négociation & étude comparative (Zone de travail pour le courtier) */}
          <div className="border border-stone-300 rounded-lg p-3.5 mb-5 text-xs">
            <div className="font-bold text-[11px] uppercase tracking-wider text-stone-700 border-b border-stone-200 pb-1.5 mb-2 flex justify-between items-center">
              <span>4. Grille d'Étude Comparative des Compagnies (À remplir lors de l'étude)</span>
              <span className="text-[9px] font-normal text-stone-500">Panel 20+ assureurs partenaires</span>
            </div>

            <table className="w-full text-left border-collapse border border-stone-300 text-[11px]">
              <thead>
                <tr className="bg-stone-100 text-stone-700">
                  <th className="border border-stone-300 p-1.5 w-1/4">Organisme Assureur</th>
                  <th className="border border-stone-300 p-1.5 w-1/4">Formule / Contrat</th>
                  <th className="border border-stone-300 p-1.5 w-1/4">Tarif Mensuel (€ TTC)</th>
                  <th className="border border-stone-300 p-1.5 w-1/4">Décision Client / Remarques</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((row) => (
                  <tr key={row} className="h-8">
                    <td className="border border-stone-300 p-1.5 text-stone-400 italic">Offre {row} : ....................</td>
                    <td className="border border-stone-300 p-1.5"></td>
                    <td className="border border-stone-300 p-1.5"></td>
                    <td className="border border-stone-300 p-1.5"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Notes & Visa du Cabinet */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="border border-stone-300 rounded-lg p-3">
              <div className="font-bold text-[10px] uppercase text-stone-600 mb-1">Observations &amp; Notes du Courtier :</div>
              <div className="min-h-[50px] text-[11px] text-stone-700">
                {selectedLead.notes || "Aucune note particulière enregistrée."}
              </div>
            </div>

            <div className="border border-stone-300 rounded-lg p-3 flex flex-col justify-between">
              <div>
                <div className="font-bold text-[10px] uppercase text-stone-600 mb-1">Visa &amp; Date d'Entretien :</div>
                <div className="text-[10px] text-stone-500">
                  Conseiller en charge : Grégory Ben Daoud (GBS Conseil)
                </div>
              </div>
              <div className="border-t border-dashed border-stone-300 pt-1 text-[9px] text-stone-400 flex justify-between">
                <span>Date : _____ / _____ / 2026</span>
                <span>Signature courtier :</span>
              </div>
            </div>
          </div>

          {/* Pied de page officiel réglementaire */}
          <div className="text-center text-[9px] text-stone-400 mt-6 pt-3 border-t border-stone-200">
            GBS Conseil • SARL de Courtage d'Assurances • 135 Avenue de Versailles, 75016 Paris • N° ORIAS : 09 049 612 • Document confidentiel soumis au secret professionnel et au RGPD.
          </div>
        </div>
      )}

    </div>
  );
}
