"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Loader2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDossier, setSubmittedDossier] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branch: "contact-general",
          civilite: "M.",
          prenom: formData.prenom.trim() || "Contact",
          nom: formData.nom.trim(),
          email: formData.email.trim(),
          telephone: formData.telephone.trim(),
          message: formData.message.trim(),
          creneauRappel: "Matin (8h - 12h)",
          rgpdConsent: true,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedDossier(data.dossierNumber);
      } else {
        setError(data.message || "Une erreur est survenue lors de l'envoi de votre message.");
      }
    } catch {
      setError("Impossible d'envoyer votre message pour le moment. Veuillez vérifier votre connexion ou nous contacter directement au 09 54 21 30 17.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedDossier) {
    return (
      <div className="md:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-stone-200/80 shadow-xl text-center space-y-5">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md">
            Message Bien Reçu
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-stone-900 mt-2">
            Merci pour votre prise de contact
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mt-2 leading-relaxed">
            Votre message a été transmis directement au cabinet <strong>GBS Conseil</strong> à Paris 16e. Un courtier dédié vous apportera une réponse personnalisée sous 24 heures ouvrées.
          </p>
        </div>

        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 max-w-xs mx-auto text-xs text-stone-600">
          <div className="text-[11px] text-stone-400 font-semibold uppercase tracking-wider">
            Référence de votre dossier
          </div>
          <div className="font-heading font-bold text-base text-stone-900 mt-0.5">
            {submittedDossier}
          </div>
        </div>

        <div className="pt-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedDossier(null);
              setFormData({ prenom: "", nom: "", email: "", telephone: "", message: "" });
            }}
            className="text-xs font-bold text-gbs-gold-dark hover:underline"
          >
            Envoyer un autre message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="md:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl space-y-6">
      <div>
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-stone-900">
          Envoyer un message ou demander un audit
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          Posez vos questions sur vos garanties actuelles ou transmettez-nous votre demande.
        </p>
      </div>

      {/* Encart incitatif vers le comparateur chiffré */}
      <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-heading font-bold text-stone-900 text-sm">
            Vous souhaitez un devis comparatif chiffré ?
          </div>
          <div className="text-xs text-stone-500">
            Comparez immédiatement les tarifs de nos 20 assureurs partenaires
          </div>
        </div>
        <Link
          href="/devis"
          className="inline-flex items-center gap-1.5 bg-gbs-gold hover:bg-gbs-gold-dark text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0 shadow-xs"
        >
          <span>Lancer l'étude en 2 min</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Prénom *</label>
            <input
              type="text"
              required
              value={formData.prenom}
              onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
              placeholder="Jean"
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Nom *</label>
            <input
              type="text"
              required
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              placeholder="Dupont"
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jean.dupont@exemple.fr"
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Téléphone *</label>
            <input
              type="tel"
              required
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              placeholder="06 12 34 56 78"
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
            />
            <span className="block text-[10px] text-stone-400 mt-1">
              Uniquement pour votre étude. Jamais revendu. Bloctel : <a href="https://www.bloctel.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">bloctel.gouv.fr</a>
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">Votre Message ou Projet *</label>
          <textarea
            rows={4}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Décrivez brièvement votre projet, vos questions ou vos garanties actuelles..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-xl bg-gbs-anthracite hover:bg-stone-900 text-white font-bold text-xs transition-colors shadow-md disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Transmission de votre message...</span>
            </>
          ) : (
            <span>Envoyer ma demande au cabinet</span>
          )}
        </button>
      </form>
    </div>
  );
}
