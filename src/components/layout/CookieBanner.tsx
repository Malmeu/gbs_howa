"use client";

import { useState, useEffect } from "react";
import { Cookie, ShieldCheck, Settings, Check, X } from "lucide-react";
import Link from "next/link";

export interface CookiePreferences {
  necessary: boolean; // toujours true
  analytics: boolean;
  preferences: boolean;
  timestamp: string;
}

const COOKIE_STORAGE_KEY = "gbs_cookie_preferences";
const COOKIE_CONSENT_COOKIE = "gbs_cookie_consent";

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    preferences: false,
    timestamp: new Date().toISOString(),
  });

  // Détection du consentement existant au chargement
  useEffect(() => {
    try {
      const savedPrefs = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!savedPrefs) {
        setShowBanner(true);
      } else {
        const parsed = JSON.parse(savedPrefs);
        setPreferences(parsed);
      }
    } catch {
      setShowBanner(true);
    }

    // Écouteur pour rouvrir le gestionnaire depuis le footer ou n'importe quel bouton du site
    const handleOpenSettings = () => {
      setShowModal(true);
    };

    window.addEventListener("openCookieSettings", handleOpenSettings);
    return () => window.removeEventListener("openCookieSettings", handleOpenSettings);
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
      
      // Stockage dans un cookie sécurisé (HTTPS uniquement, max-age 13 mois = 34128000s)
      const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
      const value = prefs.analytics ? "all" : "essential";
      document.cookie = `${COOKIE_CONSENT_COOKIE}=${value}; path=/; max-age=34128000; SameSite=Lax${secureFlag}`;
    } catch (e) {
      console.warn("Impossible d'enregistrer les cookies :", e);
    }

    setPreferences(prefs);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    savePreferences({
      necessary: true,
      analytics: true,
      preferences: true,
      timestamp: new Date().toISOString(),
    });
  };

  const handleDeclineAll = () => {
    savePreferences({
      necessary: true,
      analytics: false,
      preferences: false,
      timestamp: new Date().toISOString(),
    });
  };

  const handleSaveCustom = () => {
    savePreferences({
      ...preferences,
      necessary: true,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <>
      {/* 1. BANDEAU FLOTTANT EN BAS D'ÉCRAN */}
      {showBanner && !showModal && (
        <aside
          role="dialog"
          aria-label="Consentement aux cookies"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-white rounded-3xl shadow-2xl border border-stone-200/90 p-5 sm:p-6 animate-in fade-in slide-in-from-bottom-5"
        >
          <div className="flex items-start gap-3.5 mb-3.5">
            <div className="w-10 h-10 rounded-2xl bg-gbs-gold/10 text-gbs-gold flex items-center justify-center shrink-0 border border-gbs-gold/20">
              <Cookie className="w-5 h-5 text-gbs-gold-dark" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-stone-900 text-sm">
                Vos choix en matière de cookies
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                GBS Conseil utilise des cookies techniques strictement nécessaires au fonctionnement sécurisé du site en HTTPS et à la délivrance de vos devis d&apos;assurance. Vous pouvez accepter ou refuser les cookies facultatifs.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-stone-500 mb-4 flex items-center gap-1.5 pt-1 border-t border-stone-100">
            <ShieldCheck className="w-3.5 h-3.5 text-gbs-gold shrink-0" />
            <span>Conforme aux directives CNIL. Vos choix sont modifiables à tout moment.</span>
          </div>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all shadow-xs"
              >
                Tout accepter
              </button>
              <button
                type="button"
                onClick={handleDeclineAll}
                className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs py-2.5 px-3 rounded-xl transition-all"
              >
                Continuer sans accepter
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-1 text-stone-500 hover:text-stone-900 font-medium underline text-[11px]"
              >
                <Settings className="w-3 h-3" /> Personnaliser mes choix
              </button>
              <Link
                href="/politique-cookies"
                className="text-stone-400 hover:text-stone-700 underline text-[11px]"
              >
                Politique des cookies
              </Link>
            </div>
          </div>
        </aside>
      )}

      {/* 2. MODAL DE PERSONNALISATION DES PRÉFÉRENCES (CNIL) */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gbs-gold/10 text-gbs-gold-dark flex items-center justify-center">
                  <Cookie className="w-4 h-4" />
                </div>
                <h3 id="cookie-modal-title" className="font-heading font-extrabold text-base sm:text-lg text-stone-900">
                  Paramétrer vos préférences cookies
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-stone-400 hover:text-stone-700 p-1 rounded-lg"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Nous respectons votre vie privée. Conformément à la réglementation française et européenne, vous pouvez choisir d&apos;activer ou de désactiver chaque catégorie de traceurs ci-dessous. Les traceurs essentiels au fonctionnement et à la sécurité HTTPS ne peuvent être désactivés.
            </p>

            <div className="space-y-4">
              {/* Option 1 : Cookies strictement nécessaires */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-xs text-stone-900">
                    1. Cookies strictement nécessaires (Sécurité &amp; HTTPS)
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    Toujours actif
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Indispensables pour naviguer sur le site, sécuriser les transferts de formulaires de devis (chiffrement TLS/HTTPS), protéger contre les attaques CSRF et mémoriser votre choix de consentement. Ne collectent aucune donnée commerciale.
                </p>
              </div>

              {/* Option 2 : Mesure d'audience anonyme */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-heading font-bold text-xs text-stone-900 block">
                      2. Mesure d&apos;audience &amp; Statistiques
                    </span>
                    <span className="text-[10px] text-stone-400">Totalement anonymisées</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) =>
                        setPreferences({ ...preferences, analytics: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gbs-gold"></div>
                  </label>
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Permettent de mesurer le nombre de visites, le temps de chargement des pages et les éventuelles erreurs pour optimiser le confort de navigation de nos futurs assurés.
                </p>
              </div>

              {/* Option 3 : Préférences utilisateur */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-heading font-bold text-xs text-stone-900 block">
                      3. Confort de navigation &amp; Sauvegarde de votre étude
                    </span>
                    <span className="text-[10px] text-stone-400">Mémorisation locale</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.preferences}
                      onChange={(e) =>
                        setPreferences({ ...preferences, preferences: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gbs-gold"></div>
                  </label>
                </div>
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Permettent de conserver temporairement les informations pré-remplies lors de votre demande d&apos;étude afin de ne pas avoir à recommencer la saisie en cas de rafraîchissement de page.
                </p>
              </div>
            </div>

            {/* Actions modal */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={handleSaveCustom}
                className="flex-1 bg-gbs-anthracite hover:bg-stone-900 text-white font-bold text-xs py-3 px-4 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4 text-gbs-gold" />
                <span>Enregistrer mes préférences</span>
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs py-3 px-4 rounded-xl transition-all"
              >
                Tout accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
