"use client";

import { Cookie } from "lucide-react";

interface CookieManageButtonProps {
  className?: string;
  label?: string;
}

export function CookieManageButton({
  className = "text-stone-400 hover:text-gbs-gold transition-colors text-xs inline-flex items-center gap-1 cursor-pointer",
  label = "Gérer mes cookies",
}: CookieManageButtonProps) {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("openCookieSettings"));
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label="Ouvrir le panneau de gestion des cookies"
    >
      <Cookie className="w-3.5 h-3.5 text-gbs-gold" />
      <span>{label}</span>
    </button>
  );
}
