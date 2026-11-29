"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { 
  ShieldCheck, 
  PhoneCall, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight
} from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm">
      {/* Top bar de réassurance réglementaire & prestige */}
      <div className="bg-gbs-anthracite-darker text-stone-300 text-xs py-2 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-gbs-gold-light font-medium tracking-wide">
              <ShieldCheck className="w-4 h-4 text-gbs-gold" /> Cabinet de Courtage Indépendant
            </span>
            <span className="hidden sm:inline text-stone-600">|</span>
            <span className="hidden sm:inline text-stone-400">N° ORIAS : <strong className="text-stone-200">09 049 612</strong></span>
            <span className="hidden md:inline text-stone-600">|</span>
            <span className="hidden md:inline text-stone-400">Fondé en 2009</span>
            <span className="hidden lg:inline text-stone-600">|</span>
            <span className="hidden lg:inline text-stone-400">Paris 16e</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="tel:+33954213017" 
              className="flex items-center gap-1.5 font-semibold text-gbs-gold hover:text-gbs-gold-light transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" /> 09 54 21 30 17
            </a>
            <span className="text-stone-500 hidden sm:inline text-[11px]">9h30 - 19h30 (Lundi au Vendredi)</span>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo officiel GBS Conseil */}
          <Link href="/" className="flex items-center group py-2">
            <div className="relative h-12 w-56 sm:w-64 transition-transform group-hover:opacity-95">
              <Image
                src="/logo-cropped.png"
                alt="GBS Conseil — Cabinet de Courtage en Assurances"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-700">
            <div 
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1.5 hover:text-gbs-gold transition-colors py-2 font-semibold">
                Nos Assurances
                <ChevronDown className={`w-4 h-4 transition-transform text-stone-400 ${dropdownOpen ? "rotate-180 text-gbs-gold" : ""}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full -left-6 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 p-3 grid gap-1.5 animate-in fade-in slide-in-from-top-2">
                  <Link 
                    href="/nos-assurances/mutuelle-sante-senior"
                    className="p-3 rounded-xl hover:bg-gbs-sand/50 transition-colors group/item block"
                  >
                    <div className="font-heading font-bold text-stone-900 text-sm group-hover/item:text-gbs-gold transition-colors">Mutuelle Santé Senior</div>
                    <div className="text-xs text-stone-500 mt-0.5">Dès 55 ans & Retraite • Zéro questionnaire</div>
                  </Link>

                  <Link 
                    href="/nos-assurances/mutuelle-sante-tns"
                    className="p-3 rounded-xl hover:bg-gbs-sand/50 transition-colors group/item block"
                  >
                    <div className="font-heading font-bold text-stone-900 text-sm group-hover/item:text-gbs-gold transition-colors">Mutuelle Santé TNS</div>
                    <div className="text-xs text-stone-500 mt-0.5">100% Déductible Madelin • Libéraux & Gérants</div>
                  </Link>

                  <Link 
                    href="/nos-assurances/prevoyance-tns"
                    className="p-3 rounded-xl hover:bg-gbs-sand/50 transition-colors group/item block"
                  >
                    <div className="font-heading font-bold text-stone-900 text-sm group-hover/item:text-gbs-gold transition-colors">Prévoyance TNS</div>
                    <div className="text-xs text-stone-500 mt-0.5">IJ dès 3j, Rente invalidité pro & Madelin</div>
                  </Link>

                  <Link 
                    href="/nos-assurances/per-retraite"
                    className="p-3 rounded-xl hover:bg-gbs-sand/50 transition-colors group/item block"
                  >
                    <div className="font-heading font-bold text-stone-900 text-sm group-hover/item:text-gbs-gold transition-colors">PER Retraite</div>
                    <div className="text-xs text-stone-500 mt-0.5">Défiscalisation immédiate & Sortie capital</div>
                  </Link>
                </div>
              )}
            </div>

            <Link href="/le-cabinet" className="hover:text-gbs-gold transition-colors font-semibold">
              Le Cabinet
            </Link>

            <Link href="/guides-et-faq" className="hover:text-gbs-gold transition-colors font-semibold">
              Guides & FAQ
            </Link>

            <Link href="/contact" className="hover:text-gbs-gold transition-colors font-semibold">
              Contact
            </Link>
          </nav>

          {/* Action CTA Or GBS - Format Courtier Sobreg */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-colors text-sm group"
            >
              <span>Étude & Devis en ligne</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Burger menu Mobile */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/devis"
              className="bg-gbs-gold text-white font-bold text-xs px-3.5 py-2 rounded-lg"
            >
              Devis
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-900 focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-3">
          <div className="font-semibold text-xs uppercase text-stone-400 tracking-wider">Nos assurances</div>
          <div className="grid gap-2 pl-2">
            <Link 
              href="/nos-assurances/mutuelle-sante-senior"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm text-stone-800 hover:text-gbs-gold font-medium py-1"
            >
              Mutuelle Santé Senior
            </Link>
            <Link 
              href="/nos-assurances/mutuelle-sante-tns"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm text-stone-800 hover:text-gbs-gold font-medium py-1"
            >
              Mutuelle Santé TNS (Loi Madelin)
            </Link>
            <Link 
              href="/nos-assurances/prevoyance-tns"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm text-stone-800 hover:text-gbs-gold font-medium py-1"
            >
              Prévoyance TNS (Maintien de revenus)
            </Link>
            <Link 
              href="/nos-assurances/per-retraite"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm text-stone-800 hover:text-gbs-gold font-medium py-1"
            >
              Plan d'Épargne Retraite (PER)
            </Link>
          </div>

          <div className="border-t border-stone-100 pt-3 space-y-2">
            <Link 
              href="/le-cabinet"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-stone-800 font-medium py-1"
            >
              Le Cabinet Paris 16e
            </Link>
            <Link 
              href="/guides-et-faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-stone-800 font-medium py-1"
            >
              Guides conseils & FAQ
            </Link>
            <Link 
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm text-stone-800 font-medium py-1"
            >
              Contact & Coordonnées
            </Link>
          </div>

          <div className="pt-2">
            <a
              href="tel:+33954213017"
              className="flex items-center justify-center gap-2 w-full py-3 bg-gbs-anthracite text-white font-semibold rounded-lg text-sm"
            >
              <PhoneCall className="w-4 h-4 text-gbs-gold" /> 09 54 21 30 17
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
