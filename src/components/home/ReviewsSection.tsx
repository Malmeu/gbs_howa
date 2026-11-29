"use client";

import { useState, useRef, useEffect } from "react";
import { REVIEWS, GOOGLE_REVIEWS_URL, Review } from "@/data/reviews";
import { Star, ExternalLink } from "lucide-react";

// Doublement de la liste pour un défilement infini sans coupure
const EXTENDED_REVIEWS = [...REVIEWS, ...REVIEWS];

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.comment.length > 125;
  const displayText = isLong && !expanded 
    ? review.comment.slice(0, 120) + "..." 
    : review.comment;

  const handleCardClick = (e: React.MouseEvent) => {
    // Si l'utilisateur clique sur le bouton "Voir plus", on ne déclenche pas le lien
    if ((e.target as HTMLElement).closest("button")) {
      return;
    }
    window.open(review.googleUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative w-[280px] sm:w-[320px] shrink-0 select-none py-2 group">
      {/* COUCHE 3D DORÉE EN ARRIÈRE-PLAN (apparaît en dessous/derrière au survol avec profondeur) */}
      <div 
        aria-hidden="true"
        className="absolute inset-x-1 inset-y-2 rounded-2xl bg-gradient-to-br from-gbs-gold via-gbs-gold-dark to-[#7A5B28] opacity-0 group-hover:opacity-100 group-hover:translate-y-2.5 group-hover:translate-x-1 group-hover:shadow-[0_18px_30px_rgba(190,151,93,0.38)] transition-all duration-300 ease-out pointer-events-none -z-0"
      />

      {/* CARTE AVANT INTERACTIVE (s'élève au survol, s'enfonce au clic/appui) */}
      <div
        onClick={handleCardClick}
        className="relative bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-sm flex flex-col justify-between text-left cursor-pointer z-10 transition-all duration-300 ease-out overflow-hidden
          group-hover:-translate-y-2.5 group-hover:-translate-x-0.5 group-hover:border-gbs-gold group-hover:shadow-[0_12px_28px_-6px_rgba(190,151,93,0.3)]
          active:translate-y-0.5 active:translate-x-0.5 active:shadow-md"
      >
        {/* Liseré doré satiné supérieur qui s'illumine */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gbs-gold-dark via-gbs-gold to-gbs-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div>
          {/* Étoiles & Date */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex text-amber-400 group-hover:scale-105 transition-transform duration-200">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 drop-shadow-[0_1px_2px_rgba(251,191,36,0.4)]" />
              ))}
            </div>
            <span className="text-[10px] text-stone-400 font-medium">
              {review.date}
            </span>
          </div>

          {/* Domaine / Pôle */}
          <div className="text-[11px] font-bold text-gbs-gold-dark group-hover:text-gbs-gold transition-colors mb-2">
            {review.branchLabel}
          </div>

          {/* Commentaire avec voir plus */}
          <p className="text-xs text-stone-600 leading-relaxed italic">
            « {displayText} »
          </p>

          {isLong && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded(!expanded);
              }}
              className="text-[11px] font-bold text-gbs-gold-dark hover:text-gbs-gold-darker hover:underline mt-1.5 inline-block cursor-pointer"
            >
              {expanded ? "Voir moins" : "Voir plus"}
            </button>
          )}
        </div>

        {/* Auteur & Lien direct vers Google */}
        <div className="pt-3 mt-3 border-t border-stone-100 group-hover:border-gbs-gold/20 flex items-center justify-between transition-colors">
          <div>
            <div className="font-heading font-bold text-stone-900 text-xs group-hover:text-gbs-gold-dark transition-colors">
              {review.author}
            </div>
            <div className="text-[10px] text-stone-400">{review.role} • {review.location}</div>
          </div>

          <span
            className="text-[10px] font-semibold text-stone-400 group-hover:text-gbs-gold-dark inline-flex items-center gap-1 transition-colors bg-stone-50 group-hover:bg-gbs-gold/10 px-2 py-1 rounded-md"
            title="Consulter cet avis vérifié sur Google"
          >
            <span>Avis Google</span>
            <ExternalLink className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationFrameRef = useRef<number | null>(null);

  // Défilement automatique continu fluide pixel par pixel
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollStep = () => {
      if (!isPaused && scrollContainer) {
        // Défilement régulier et soyeux (~0.75px par frame = 45px/seconde)
        scrollContainer.scrollLeft += 0.75;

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
    <section className="py-16 sm:py-20 bg-stone-50/70 border-y border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
            Retours d'Expérience & Témoignages
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-stone-900 tracking-tight mt-3">
            La Confiance de Nos Assurés
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            Retrouvez les avis transparents et vérifiés déposés par nos assurés (particuliers, TNS et dirigeants) sur notre fiche officielle Google.
          </p>

          {/* BADGE CENTRAL UNIQUE GOOGLE AVIS AU MILIEU */}
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-white px-5 py-3 rounded-2xl border border-stone-200 shadow-md">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <div className="flex text-amber-400">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <span className="font-heading font-extrabold text-stone-900 text-base">4,5 / 5</span>
            </div>

            <span className="hidden sm:inline text-stone-300">|</span>

            <span className="text-xs text-stone-600 font-medium">
              52 avis clients vérifiés sur Google
            </span>

            <span className="hidden sm:inline text-stone-300">|</span>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-gbs-gold-dark hover:underline inline-flex items-center gap-1"
            >
              <span>Consulter tous les avis Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Carrousel Défilant avec espacement pour l'effet 3D */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-5 overflow-x-auto pb-8 pt-4 px-3 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {EXTENDED_REVIEWS.map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>

        <div className="text-center mt-2">
          <span className="text-[11px] text-stone-400">
            Défilement automatique continu • Survolez pour figer • Cliquez sur un avis pour accéder à la fiche Google
          </span>
        </div>

      </div>
    </section>
  );
}
