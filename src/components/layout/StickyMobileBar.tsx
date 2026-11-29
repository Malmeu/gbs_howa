"use client";

import Link from "next/link";
import { PhoneCall, FileText } from "lucide-react";

export function StickyMobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gbs-anthracite-darker/95 backdrop-blur-md border-t border-stone-800 px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
      {/* Bouton Click-to-Call */}
      <a
        href="tel:+33954213017"
        className="flex-1 inline-flex items-center justify-center gap-2 bg-stone-900 border border-stone-700 text-stone-200 font-semibold py-3 px-3 rounded-lg text-xs active:scale-95 transition-transform"
      >
        <PhoneCall className="w-4 h-4 text-gbs-gold shrink-0" />
        <span>09 54 21 30 17</span>
      </a>

      {/* Bouton Devis Or GBS */}
      <Link
        href="/devis"
        className="flex-1 inline-flex items-center justify-center gap-2 bg-gbs-gold text-white font-semibold py-3 px-3 rounded-lg text-xs shadow-sm"
      >
        <FileText className="w-4 h-4 shrink-0" />
        <span>Devis gratuit</span>
      </Link>
    </div>
  );
}
