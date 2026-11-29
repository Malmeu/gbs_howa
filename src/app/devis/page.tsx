"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft, 
  Loader2
} from "lucide-react";
import Link from "next/link";
import { SmartEmailButton } from "@/components/common/SmartEmailButton";
import { LeadFormData } from "@/types/lead";

type BranchType = 
  | "mutuelle-sante-senior" 
  | "mutuelle-sante-tns" 
  | "prevoyance-tns" 
  | "per-retraite" 
  | "audit-contrats"
  | "mutuelle-sante"
  | "prevoyance"
  | "assurance-emprunteur"
  | "assurance-internationale";

const BRANCH_CARDS = [
  {
    id: "mutuelle-sante-senior" as BranchType,
    title: "Mutuelle Santé Senior & Retraité",
    description: "Formules dès 55 ans sans questionnaire médical : hospitalisation, optique, dentaire et 100% Santé.",
    badge: "Dès 55 ans & Retraite",
  },
  {
    id: "mutuelle-sante-tns" as BranchType,
    title: "Mutuelle Santé TNS & Indépendants",
    description: "Protection santé haut de gamme 100% déductible Madelin pour libéraux, artisans, commerçants et dirigeants.",
    badge: "100% Déductible Madelin",
  },
  {
    id: "prevoyance-tns" as BranchType,
    title: "Prévoyance TNS & Maintien de Revenus",
    description: "Indemnités dès J3 en arrêt de travail, rente invalidité au barème pro exclusif et couverture frais généraux.",
    badge: "Maintien de Revenus",
  },
  {
    id: "per-retraite" as BranchType,
    title: "Plan Épargne Retraite (PER)",
    description: "Défiscalisez immédiatement jusqu'à 45% de vos versements selon votre TMI avec sortie 100% en capital.",
    badge: "Défiscalisation Retraite",
  },
  {
    id: "audit-contrats" as BranchType,
    title: "Audit Global de mes Contrats",
    description: "Analyse impartiale et gratuite de l'ensemble de votre couverture santé, prévoyance et retraite.",
    badge: "Cabinet Paris 16",
  },
];

function DevisTunnelContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dossierResult, setDossierResult] = useState<{ number: string } | null>(null);

  const [formData, setFormData] = useState<Partial<LeadFormData>>({
    branch: "mutuelle-sante-senior",
    civilite: "M.",
    regimeSocial: "Retraité / Senior",
    beneficiaires: "Moi et mon conjoint",
    dateEffet: "Dès que possible",
    prioriteSante: ["Hospitalisation", "Dentaire & Implants", "Optique & Auditif"],
    statutPro: "Profession Libérale",
    revenuAnnuel: "40k€ - 70k€",
    garantiesPrioritaires: ["Maintien de revenus (IJ)"],
    tmi: "30%",
    epargneMensuelle: 300,
    versementInitial: 5000,
    horizonRetraite: "5 à 10 ans",
    creneauRappel: "Matin (8h - 12h)",
    rgpdConsent: true,
  });

  // Détection du paramètre d'URL ?branche=... (redirection directe à l'étape 2)
  useEffect(() => {
    const branchParam = searchParams.get("branche") || searchParams.get("branch");
    if (branchParam && BRANCH_CARDS.some((b) => b.id === branchParam)) {
      setFormData((prev) => ({ ...prev, branch: branchParam as BranchType }));
      setStep(2);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gbs_devis_progress");
      if (saved) {
        setFormData((prev) => ({ ...prev, ...JSON.parse(saved) }));
      }
    } catch {
      // Ignorer
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("gbs_devis_progress", JSON.stringify(formData));
    } catch {
      // Ignorer
    }
  }, [formData]);

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setDossierResult({ number: data.dossierNumber });
        setStep(3);
        localStorage.removeItem("gbs_devis_progress");
      } else {
        alert("Veuillez vérifier les informations saisies : " + (data.message || "Erreur de validation"));
      }
    } catch (err) {
      alert("Une erreur de connexion est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* En-tête du tunnel */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-stone-100 text-stone-800 text-xs font-bold px-3.5 py-1.5 rounded-lg mb-3 border border-stone-200">
            Étude Gratuite & Devoir de Conseil Garanti
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900 tracking-tight">
            Votre Étude & Devis Comparatif
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 max-w-xl mx-auto">
            Accédez aux meilleures conditions tarifaires sélectionnées par notre cabinet indépendant à Paris 16e parmi plus de 20 assureurs.
          </p>
        </div>

        {/* Barre de progression */}
        {step < 3 && (
          <div className="mb-8 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex justify-between items-center text-xs font-semibold text-stone-500 mb-2">
              <span className={step >= 1 ? "text-gbs-gold-dark font-bold" : ""}>1. Votre besoin d'assurance</span>
              <span className={step >= 2 ? "text-gbs-gold-dark font-bold" : ""}>2. Vos coordonnées</span>
            </div>
            <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-gbs-anthracite via-gbs-gold to-gbs-gold-light h-full transition-all duration-300"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* CONTENEUR DE FORMULAIRE */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-xl p-6 sm:p-8">
          {/* ÉTAPE 1 : Choix de la branche */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-heading font-bold text-xl text-stone-900">
                  Quel type d'assurance souhaitez-vous auditer ou comparer ?
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Sélectionnez votre besoin principal. Votre conseiller calibrera avec vous les garanties précises.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {BRANCH_CARDS.map((item, idx) => {
                  const isSelected = formData.branch === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => updateField("branch", item.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                        isSelected 
                          ? "border-gbs-gold bg-gbs-sand/50 shadow-md ring-2 ring-gbs-gold/20" 
                          : "border-stone-200 hover:border-stone-300 hover:bg-stone-50/50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-100">
                        <span className="font-heading font-extrabold text-sm text-gbs-gold-dark">
                          0{idx + 1}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md">
                          {item.badge}
                        </span>
                      </div>
                      <div>
                        <div className="font-heading font-bold text-stone-900 text-sm mb-1">
                          {item.title}
                        </div>
                        <div className="text-xs text-stone-500 leading-relaxed">
                          {item.description}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-6 py-3 rounded-lg shadow-sm transition-colors text-sm"
                >
                  Continuer vers mes coordonnées
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ÉTAPE 2 : Coordonnées */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Récapitulatif de la branche sélectionnée */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider block">
                    Assurance sélectionnée
                  </span>
                  <div className="font-heading font-bold text-sm text-stone-900 mt-0.5">
                    {BRANCH_CARDS.find((b) => b.id === formData.branch)?.title || formData.branch}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-gbs-gold-dark hover:underline"
                >
                  Changer
                </button>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-stone-900">
                  Où devons-nous vous transmettre l'étude chiffrée ?
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Vos informations demeurent strictement confidentielles et ne sont transmises à aucun démarcheur tiers.
                </p>
              </div>

              {/* Civilité */}
              <div className="flex gap-4">
                {["M.", "Mme"].map((civ) => (
                  <label key={civ} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="radio"
                      name="civilite"
                      checked={formData.civilite === civ}
                      onChange={() => updateField("civilite", civ)}
                      className="accent-gbs-gold"
                    />
                    {civ}
                  </label>
                ))}
              </div>

              {/* Prénom & Nom */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jean"
                    value={formData.prenom || ""}
                    onChange={(e) => updateField("prenom", e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dupont"
                    value={formData.nom || ""}
                    onChange={(e) => updateField("nom", e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
                  />
                </div>
              </div>

              {/* Email & Téléphone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email professionnel ou personnel *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jean.dupont@exemple.fr"
                    value={formData.email || ""}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="06 12 34 56 78"
                    value={formData.telephone || ""}
                    onChange={(e) => updateField("telephone", e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
                  />
                  <span className="block text-[11px] text-stone-500 mt-1">
                    Uniquement pour votre étude. Jamais revendu
                  </span>
                </div>
              </div>

              {/* Créneau de rappel */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Créneau de rappel souhaité
                </label>
                <select
                  value={formData.creneauRappel || "Matin (8h - 12h)"}
                  onChange={(e) => updateField("creneauRappel", e.target.value)}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
                >
                  <option value="Matin (8h - 12h)">Matin (8h - 12h)</option>
                  <option value="Après-midi (13h - 17h)">Après-midi (13h - 17h)</option>
                </select>
              </div>

              {/* Message libre / précisions */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Précisions ou questions éventuelles (facultatif)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: Je souhaite comparer ma mutuelle actuelle, connaître mon plafond Madelin, etc."
                  value={formData.message || ""}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold resize-none"
                />
              </div>

              {/* Consentement RGPD & Bloctel */}
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.rgpdConsent === true}
                    onChange={(e) => updateField("rgpdConsent", e.target.checked)}
                    className="accent-gbs-gold mt-0.5 rounded"
                  />
                  <span>
                    J&apos;accepte que mes données soient traitées par <strong>GBS Conseil</strong> pour l&apos;établissement de mon devis et la mise en relation avec un conseiller, conformément à la{" "}
                    <Link href="/politique-confidentialite" className="underline font-semibold text-stone-900">
                      politique de confidentialité
                    </Link>.
                  </span>
                </label>
                <p className="text-[11px] text-stone-400 pl-6 leading-tight">
                  Conformément à l&apos;art. L. 223-2 du Code de la consommation, vous pouvez vous inscrire gratuitement sur la liste d&apos;opposition au démarchage téléphonique sur{" "}
                  <a href="https://www.bloctel.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">bloctel.gouv.fr</a>.
                </p>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 border border-stone-200 hover:bg-stone-50 text-stone-700 font-semibold px-5 py-3 rounded-lg transition-colors text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Modifier mon besoin
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3 rounded-lg shadow-sm transition-colors text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Transmission de votre demande...
                    </>
                  ) : (
                    <>
                      Demander mon étude gratuite
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* ÉTAPE 3 : Confirmation & Numéro de dossier */}
          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="inline-block p-4 rounded-2xl bg-gbs-gold/10 border border-gbs-gold/30">
                <span className="font-heading font-extrabold text-2xl text-gbs-gold-dark">Dossier Confirmé</span>
              </div>

              <div>
                <span className="text-xs uppercase font-bold text-stone-800 bg-stone-100 px-3 py-1 rounded-lg border border-stone-200">
                  Demande d'Étude Enregistrée
                </span>
                <h2 className="font-heading font-extrabold text-2xl text-stone-900 mt-3">
                  Merci {formData.prenom}, votre demande a bien été transmise.
                </h2>
                <p className="text-sm text-stone-600 max-w-md mx-auto mt-2">
                  Référence de votre dossier : <strong className="text-gbs-gold-dark">{dossierResult?.number || "GBS-2026-CONFIRM"}</strong>
                </p>
                <p className="text-xs text-stone-500 max-w-md mx-auto mt-2 leading-relaxed">
                  Un email récapitulatif a été envoyé à <strong>{formData.email}</strong>. Un courtier de notre cabinet étudie votre dossier et vous contactera sur votre créneau ({formData.creneauRappel}) pour vous présenter votre comparatif chiffré.
                </p>
              </div>

              {/* Bloc Coordonnées Directes du Cabinet */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 text-left max-w-md mx-auto shadow-sm space-y-3">
                <div className="font-heading font-bold text-stone-900 text-sm">
                  Une question urgente sur votre dossier ?
                </div>
                <div className="text-xs text-stone-600 space-y-2 pt-1 border-t border-stone-200">
                  <div>
                    <span className="text-[11px] text-stone-400 font-semibold uppercase block">Ligne directe du cabinet</span>
                    <a href="tel:+33954213017" className="text-stone-900 font-bold hover:underline">09 54 21 30 17</a>
                  </div>
                  <div>
                    <span className="text-[11px] text-stone-400 font-semibold uppercase block">Email de suivi</span>
                    <SmartEmailButton
                      email="contact@gbs-conseil.com"
                      subject="Suivi de mon dossier de devis - GBS Conseil"
                      className="text-stone-900 font-medium hover:underline text-xs"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-stone-400 font-semibold uppercase block">Adresse</span>
                    <span className="text-stone-800">135 Avenue de Versailles, 75016 Paris</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 font-medium underline"
                >
                  Retourner à l'accueil
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DevisPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-stone-50 flex items-center justify-center p-8">
          <div className="flex items-center gap-3 text-stone-500 text-sm">
            <Loader2 className="w-5 h-5 animate-spin text-gbs-gold" />
            <span>Chargement de votre étude comparative...</span>
          </div>
        </div>
      }
    >
      <DevisTunnelContent />
    </Suspense>
  );
}
