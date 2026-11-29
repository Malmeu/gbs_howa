"use client";

import { useState, useRef, useEffect } from "react";
import { PARTNERS, Partner } from "@/data/partners";
import { ShieldCheck, Building2, ExternalLink } from "lucide-react";

// Doublement de la liste des 20 partenaires pour un défilement infini sans coupure
const EXTENDED_PARTNERS = [...PARTNERS, ...PARTNERS];

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="relative w-[250px] sm:w-[280px] bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-sm hover:shadow-xl hover:shadow-gbs-gold/15 hover:-translate-y-2 hover:border-gbs-gold transition-all duration-300 ease-out flex flex-col justify-between shrink-0 select-none text-left cursor-default group overflow-hidden">
      {/* Accent décoratif de la marque au survol */}
      <div 
        className="absolute top-0 left-0 right-0 h-1 opacity-50 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: partner.accent }}
      />

      <div>
        {/* En-tête : Catégorie & Badge Agréé */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-semibold text-stone-600 bg-stone-100 px-2.5 py-1 rounded-md truncate max-w-[155px]">
            {partner.category}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-stone-400 font-medium shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-gbs-gold-dark" />
            <span>Agréé</span>
          </span>
        </div>

        {/* Écrin du Logo Officiel : hauteur et proportions harmonisées pour une visibilité égale */}
        <div className="h-12 w-full bg-stone-50/90 rounded-xl px-3 py-1.5 flex items-center justify-start border border-stone-100 mb-3 group-hover:bg-white group-hover:border-gbs-gold/30 transition-colors">
          <img
            src={partner.logo}
            alt={`Logo officiel ${partner.name}`}
            className="h-8 max-h-8 w-auto max-w-[170px] object-contain object-left group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Nom officiel de l'assureur */}
        <div className="font-heading font-extrabold text-base text-stone-900 group-hover:text-gbs-gold-dark transition-colors">
          {partner.name}
        </div>

        {/* Spécificité / Atout métier */}
        <p className="text-[11px] text-stone-500 mt-1 leading-snug line-clamp-2">
          {partner.tagline}
        </p>
      </div>

      {/* Pied de carte avec conventionnement GBS */}
      <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400">
        <span className="font-medium text-stone-500">Convention directe</span>
        <span className="font-semibold text-gbs-gold-dark">Courtage GBS</span>
      </div>
    </div>
  );
}

export function PartnersMarquee() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationFrameRef = useRef<number | null>(null);

  // Défilement automatique continu fluide à 60fps
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollStep = () => {
      if (!isPaused && scrollContainer) {
        // Vitesse douce (~0.85px par frame)
        scrollContainer.scrollLeft += 0.85;

        // Boucle infinie continue sans retour brusque
        const halfWidth = scrollContainer.scrollWidth / 2;
        if (scrollContainer.scrollLeft >= halfWidth) {
          scrollContainer.scrollLeft -= halfWidth;
        }
      }
      animationFrameRef.current = requestAnimationFrame(scrollStep);
    };

    animationFrameRef.current = requestAnimationFrame(scrollStep);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPaused]);

  return (
    <div className="py-14 sm:py-16 bg-white border-y border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Titre & En-tête de section */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest font-bold text-gbs-gold-dark bg-gbs-gold/10 inline-block px-3 py-1 rounded-md border border-gbs-gold/20 mb-2">
            Impartialité • Expertise • Transparence
          </p>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900 tracking-tight">
            Un Panel de Plus de 20 Compagnies d'Assurance Partenaires
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 max-w-2xl mx-auto mt-2 leading-relaxed">
            GBS Conseil négocie en toute indépendance auprès de plus de 20 grands organismes assureurs et courtiers grossistes pour sélectionner les garanties les plus solides au meilleur coût.
          </p>
        </div>

        {/* CARROUSEL FLOTTANT DÉFILANT DES 20 ASSUREURS */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-6 pt-3 px-2 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {EXTENDED_PARTNERS.map((partner, index) => (
            <PartnerCard key={`${partner.id}-${index}`} partner={partner} />
          ))}
        </div>

        <div className="text-center mt-1 mb-10">
          <span className="text-[11px] text-stone-400">
            Défilement automatique • Survolez un assureur pour mettre en pause
          </span>
        </div>

        {/* 3 CARTES STATISTIQUES ÉQUILIBRÉES (La carte « 20+ Assureurs » a été retirée) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-stone-100 max-w-4xl mx-auto">
          {/* Carte 1 : Adhérents */}
          <div className="p-5 rounded-2xl bg-stone-50/80 border border-stone-200/80 text-center flex flex-col items-center justify-center shadow-xs hover:border-gbs-gold/50 transition-colors">
            <div className="text-[11px] font-semibold text-gbs-gold-dark uppercase tracking-wider mb-1 text-center">
              Confiance
            </div>
            <div className="font-heading font-extrabold text-lg sm:text-xl md:text-2xl text-stone-900 whitespace-nowrap text-center">
              +3 000 Adhérents
            </div>
            <div className="text-xs text-stone-500 mt-1 whitespace-nowrap text-center">
              Protégés au quotidien à Paris et en France
            </div>
          </div>

          {/* Carte 2 : Historique */}
          <div className="p-5 rounded-2xl bg-stone-50/80 border border-stone-200/80 text-center flex flex-col items-center justify-center shadow-xs hover:border-gbs-gold/50 transition-colors">
            <div className="text-[11px] font-semibold text-gbs-gold-dark uppercase tracking-wider mb-1 text-center">
              Historique
            </div>
            <div className="font-heading font-extrabold text-lg sm:text-xl md:text-2xl text-stone-900 whitespace-nowrap text-center">
              Depuis 2009
            </div>
            <div className="text-xs text-stone-500 mt-1 whitespace-nowrap text-center">
              Plus de 15 ans d'exercice indépendant
            </div>
          </div>

          {/* Carte 3 : Statut légal */}
          <div className="p-5 rounded-2xl bg-stone-50/80 border border-stone-200/80 text-center flex flex-col items-center justify-center shadow-xs hover:border-gbs-gold/50 transition-colors">
            <div className="text-[11px] font-semibold text-gbs-gold-dark uppercase tracking-wider mb-1 text-center">
              Statut réglementé
            </div>
            <div className="font-heading font-extrabold text-lg sm:text-xl md:text-2xl text-stone-900 whitespace-nowrap text-center">
              100% Indépendant
            </div>
            <div className="text-xs text-stone-500 mt-1 whitespace-nowrap text-center">
              ORIAS N° 09 049 612 • Contrôlé ACPR
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
