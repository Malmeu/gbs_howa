import { Metadata } from "next";
import { Cookie, ShieldCheck, Lock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CookieManageButton } from "@/components/common/CookieManageButton";

export const metadata: Metadata = {
  title: "Politique de Gestion des Cookies & Traceurs — GBS Conseil",
  description:
    "Information complète sur l'utilisation des cookies et traceurs sur le site gbs-conseil.com : sécurité HTTPS, durées de conservation CNIL (13 mois) et modalités de paramétrage.",
  alternates: {
    canonical: "https://gbs-conseil.com/politique-cookies",
  },
};

export default function PolitiqueCookiesPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-10 text-xs sm:text-sm text-slate-600 leading-relaxed">
        
        {/* En-tête */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20 inline-flex items-center gap-1.5">
            <Cookie className="w-3.5 h-3.5" /> Respect de la Vie Privée &amp; CNIL
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-dark tracking-tight mt-3">
            Politique d&apos;Utilisation des Cookies &amp; Sécurité HTTPS
          </h1>
          <p className="text-slate-500 mt-2">
            Dernière mise à jour : Février 2026 — En conformité avec les délibérations de la CNIL et l&apos;article 82 de la loi Informatique et Libertés.
          </p>
        </div>

        {/* Bouton d'action directe pour rouvrir le modal */}
        <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-heading font-bold text-stone-900 text-sm">
              Souhaitez-vous modifier vos choix de cookies ?
            </div>
            <div className="text-xs text-stone-600 mt-0.5">
              Vous pouvez à tout moment accepter, refuser ou personnaliser l&apos;usage de nos traceurs.
            </div>
          </div>
          <CookieManageButton className="bg-gbs-gold hover:bg-gbs-gold-dark text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-xs shrink-0 text-center" />
        </div>

        {/* 1. Qu'est-ce qu'un cookie ? */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            1. Qu&apos;est-ce qu&apos;un cookie ou traceur ?
          </h2>
          <p>
            Un <strong>cookie</strong> est un petit fichier texte déposé sur votre terminal (ordinateur, tablette ou smartphone) lors de la consultation d&apos;un site internet. Il permet à son émetteur d&apos;identifier le terminal lors de chaque visite pendant sa durée de validité légale.
          </p>
          <p>
            Sur le site <code>gbs-conseil.com</code>, nous appliquons une politique de <strong>minimisation stricte</strong> : nous ne déposons aucun cookie publicitaire tiers, aucune régie invasive et aucun tracker de profilage commercial.
          </p>
        </section>

        {/* 2. Sécurité HTTPS obligatoire */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>2. Chiffrement Strict &amp; Sécurisation des Cookies en HTTPS</span>
          </h2>
          <p>
            Toutes les connexions vers le site de <strong>GBS Conseil</strong> sont obligatoirement chiffrées de bout en bout grâce au protocole <strong>HTTPS (TLS 1.3 / SSL 256 bits)</strong>. 
          </p>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Flag &quot;Secure&quot; systématique :</strong> Tous les cookies émis par nos serveurs portent obligatoirement l&apos;attribut de sécurité <code>Secure</code>. Cela signifie qu&apos;ils ne peuvent jamais transiter sur une connexion HTTP non chiffrée.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Flag &quot;HttpOnly&quot; :</strong> Les cookies sensibles de session sont inaccessibles aux scripts JavaScript côté client, protégeant vos données contre les failles de type XSS (Cross-Site Scripting).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Flag &quot;SameSite=Strict&quot; ou &quot;SameSite=Lax&quot; :</strong> Empêche la transmission non sollicitée de cookies lors de requêtes tierces, neutralisant les attaques par falsification de requête intersites (CSRF).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Protocole HSTS (HTTP Strict Transport Security) :</strong> Le serveur impose à votre navigateur de communiquer exclusivement en HTTPS avec une durée de validité de 2 ans (63 072 000 secondes), avec sous-domaines et pré-chargement sécurisé.</span>
            </div>
          </div>
        </section>

        {/* 3. Tableau des cookies utilisés */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            3. Inventaire des Cookies Émis sur gbs-conseil.com
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-200 text-xs">
              <thead>
                <tr className="bg-slate-100 text-brand-dark">
                  <th className="p-2.5 border border-slate-200">Nom du cookie</th>
                  <th className="p-2.5 border border-slate-200">Finalité &amp; Fonction</th>
                  <th className="p-2.5 border border-slate-200">Durée légale</th>
                  <th className="p-2.5 border border-slate-200">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-2.5 border border-slate-200 font-mono font-semibold">gbs_cookie_consent</td>
                  <td className="p-2.5 border border-slate-200">Mémorise votre choix (acceptation ou refus des cookies facultatifs) pour ne pas réafficher le bandeau à chaque page.</td>
                  <td className="p-2.5 border border-slate-200">13 mois (recommandation CNIL)</td>
                  <td className="p-2.5 border border-slate-200 text-emerald-700 font-semibold">Technique / Essentiel</td>
                </tr>
                <tr>
                  <td className="p-2.5 border border-slate-200 font-mono font-semibold">gbs_cookie_preferences</td>
                  <td className="p-2.5 border border-slate-200">Conserve le détail granulaire de vos choix (mesure d&apos;audience, mémorisation de formulaire).</td>
                  <td className="p-2.5 border border-slate-200">13 mois</td>
                  <td className="p-2.5 border border-slate-200 text-emerald-700 font-semibold">Technique / Essentiel</td>
                </tr>
                <tr>
                  <td className="p-2.5 border border-slate-200 font-mono font-semibold">gbs_admin_session</td>
                  <td className="p-2.5 border border-slate-200">Jeton cryptographique sécurisé HMAC pour l&apos;accès réservé des conseillers à l&apos;espace cabinet interne.</td>
                  <td className="p-2.5 border border-slate-200">7 jours (ou déconnexion)</td>
                  <td className="p-2.5 border border-slate-200 text-slate-700 font-semibold">Sécurité Admin (HttpOnly + Secure)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Durée de conservation (13 mois CNIL) */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            4. Durée de Validité du Consentement (Lignes directrices CNIL)
          </h2>
          <p>
            Conformément aux recommandations de la CNIL, le choix exprimé par l&apos;utilisateur (qu&apos;il s&apos;agisse d&apos;une acceptation ou d&apos;un refus) est conservé pour une <strong>durée maximale de 13 mois</strong>.
          </p>
          <p>
            À l&apos;expiration de ce délai de 13 mois, votre consentement vous sera de nouveau demandé lors de votre visite suivante.
          </p>
        </section>

        {/* 5. Comment refuser ou désactiver les cookies dans votre navigateur */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-base sm:text-lg text-brand-dark border-b border-slate-100 pb-2">
            5. Gestion &amp; Suppression via les Navigateurs
          </h2>
          <p>
            En complément de notre gestionnaire en ligne, vous pouvez à tout moment configurer votre navigateur pour bloquer ou supprimer les cookies enregistrés sur votre appareil :
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li><strong>Google Chrome :</strong> Paramètres → Confidentialité et sécurité → Cookies et données de sites.</li>
            <li><strong>Mozilla Firefox :</strong> Paramètres → Vie privée et sécurité → Cookies et données de sites.</li>
            <li><strong>Apple Safari :</strong> Préférences → Confidentialité → Bloquer tous les cookies.</li>
            <li><strong>Microsoft Edge :</strong> Paramètres → Cookies et autorisations de site → Gérer et supprimer les cookies.</li>
          </ul>
        </section>

        {/* Liens connexes */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold text-gbs-gold-dark">
          <Link href="/mentions-legales" className="underline hover:text-stone-900">
            Consulter les Mentions Légales →
          </Link>
          <Link href="/politique-confidentialite" className="underline hover:text-stone-900">
            Consulter la Politique de Confidentialité RGPD →
          </Link>
        </div>

      </div>
    </div>
  );
}
