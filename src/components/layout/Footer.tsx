import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { SmartEmailButton } from "@/components/common/SmartEmailButton";
import { CookieManageButton } from "@/components/common/CookieManageButton";

export function Footer() {
  return (
    <footer className="bg-gbs-anthracite-darker text-stone-400 text-sm border-t border-stone-800">
      <div className="py-14 px-4 sm:px-6 lg:px-8 border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Bloc 1 : Logo & Identité du Cabinet & Réseaux Sociaux */}
          <div>
            <div className="relative h-12 w-56 mb-5">
              <Image
                src="/logo-white.png"
                alt="GBS Conseil — Courtage en Assurances"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed mb-5">
              Cabinet de courtage en assurances indépendant. Nous accompagnons les professionnels libéraux, TNS, dirigeants d'entreprise, seniors et particuliers dans l'optimisation de leur protection sociale et patrimoniale.
            </p>
            <div className="space-y-2 text-xs text-stone-300 mb-6">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-gbs-gold shrink-0" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=GBS+Conseil+135+Avenue+de+Versailles+75016+Paris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors group flex items-center gap-1.5"
                  title="Ouvrir l'adresse de GBS Conseil dans Google Maps"
                >
                  <span className="underline decoration-stone-600 underline-offset-4 group-hover:decoration-gbs-gold">
                    135 Avenue de Versailles, 75016 Paris
                  </span>
                  <ExternalLink className="w-3 h-3 text-stone-500 group-hover:text-gbs-gold transition-colors shrink-0" />
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gbs-gold shrink-0" />
                <a href="tel:+33954213017" className="hover:text-white transition-colors">09 54 21 30 17</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gbs-gold shrink-0" />
                <SmartEmailButton
                  email="contact@gbs-conseil.com"
                  subject="Demande de contact - Cabinet GBS Conseil"
                  className="hover:text-white transition-colors"
                />
              </div>
              <div className="text-[11px] text-stone-500 pt-1">
                Du lundi au vendredi : 9h30 - 19h30
              </div>
            </div>

            {/* Réseaux Sociaux */}
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2.5">
                Suivre le cabinet
              </span>
              <div className="flex items-center gap-2.5">
                {/* LinkedIn */}
                <a
                  href="https://fr.linkedin.com/company/gbs-conseil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:border-gbs-gold hover:bg-stone-800 transition-all"
                  aria-label="LinkedIn GBS Conseil"
                  title="LinkedIn GBS Conseil"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/gbs.conseil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:border-gbs-gold hover:bg-stone-800 transition-all"
                  aria-label="Instagram GBS Conseil"
                  title="Instagram @gbs.conseil"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/gbsconseil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:border-gbs-gold hover:bg-stone-800 transition-all"
                  aria-label="Facebook GBS Conseil"
                  title="Facebook GBS Conseil"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bloc 2 : Nos Assurances */}
          <div>
            <h3 className="font-heading font-bold text-stone-200 uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gbs-gold" /> Pôles d'Assurances
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/nos-assurances/mutuelle-sante-senior" className="hover:text-gbs-gold-light transition-colors">
                  Mutuelle Santé Senior & Retraités
                </Link>
              </li>
              <li>
                <Link href="/nos-assurances/mutuelle-sante-tns" className="hover:text-gbs-gold-light transition-colors">
                  Mutuelle Santé TNS (Loi Madelin)
                </Link>
              </li>
              <li>
                <Link href="/nos-assurances/prevoyance-tns" className="hover:text-gbs-gold-light transition-colors">
                  Prévoyance TNS & Protection de Revenus
                </Link>
              </li>
              <li>
                <Link href="/nos-assurances/per-retraite" className="hover:text-gbs-gold-light transition-colors">
                  Plan d'Épargne Retraite (PER)
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/devis" className="text-gbs-gold font-bold hover:underline inline-flex items-center gap-1">
                  Demander une étude gratuite →
                </Link>
              </li>
            </ul>
          </div>

          {/* Bloc 3 : Ressources & Cabinet */}
          <div>
            <h3 className="font-heading font-bold text-stone-200 uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gbs-gold" /> Guides & Ressources
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/devis" className="hover:text-gbs-gold-light transition-colors">
                  Étude Comparative & Devis en Ligne
                </Link>
              </li>
              <li>
                <Link href="/guides-et-faq" className="hover:text-gbs-gold-light transition-colors">
                  Foire Aux Questions (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/guides-et-faq" className="hover:text-gbs-gold-light transition-colors">
                  Guides d'Experts en Assurance
                </Link>
              </li>
              <li>
                <Link href="/le-cabinet" className="hover:text-gbs-gold-light transition-colors">
                  Notre Histoire & Partenaires
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gbs-gold-light transition-colors">
                  Contactez le Cabinet (Paris 16e)
                </Link>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=GBS+Conseil+135+Avenue+de+Versailles+75016+Paris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gbs-gold-light transition-colors inline-flex items-center gap-1 text-gbs-gold"
                >
                  <span>Itinéraire Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Bloc 4 : Mentions Réglementaires */}
          <div>
            <h3 className="font-heading font-bold text-stone-200 uppercase tracking-wider text-xs mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gbs-gold" /> Sécurité & Réglementation
            </h3>
            <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-800 text-[11px] space-y-2 leading-relaxed text-stone-400">
              <p>
                <strong className="text-stone-200">GBS Conseil</strong> — SARL, courtier en assurance (COA).
              </p>
              <p>
                Cabinet fondé en <strong className="text-stone-200">2009</strong> sous la direction de <strong className="text-stone-200">Grégory Ben Daoud</strong>, courtier depuis 2009.
              </p>
              <p>
                RCS : <span className="text-stone-300">RCS Paris 511 220 873</span>  
                <br />
                SIRET : <span className="text-stone-300">511 220 873 00042</span>  
                <br />
                ORIAS : <span className="text-gbs-gold font-bold">09 049 612</span> (vérifiable sur <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-0.5 text-stone-300">orias.fr<ExternalLink className="w-2.5 h-2.5" /></a>).
              </p>
              <p>
                Sous le contrôle de l'<strong>ACPR</strong> (Autorité de Contrôle Prudentiel et de Résolution) — 4 Place de Budapest, 75436 Paris Cedex 09.
              </p>
              <p>
                Médiateur : La Médiation de l'Assurance (TSA 50110, 75441 Paris Cedex 09).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bas de page légal */}
      <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="text-stone-500">
          © {new Date().getFullYear()} GBS Conseil. Tous droits réservés. Partenaire Groupe Collable.
        </div>
        <div className="flex flex-wrap items-center gap-3 text-stone-400">
          <Link href="/mentions-legales" className="hover:text-gbs-gold transition-colors">
            Mentions Légales
          </Link>
          <span>•</span>
          <Link href="/politique-confidentialite" className="hover:text-gbs-gold transition-colors">
            Politique de Confidentialité (RGPD)
          </Link>
          <span>•</span>
          <Link href="/politique-cookies" className="hover:text-gbs-gold transition-colors">
            Cookies
          </Link>
          <span>•</span>
          <CookieManageButton />
          <span>•</span>
          <Link href="/devis" className="hover:text-gbs-gold transition-colors">
            Étude & Devis
          </Link>
          <span>•</span>
          <Link href="/admin/login" className="hover:text-gbs-gold transition-colors text-stone-600">
            Espace Cabinet
          </Link>
        </div>
      </div>
    </footer>
  );
}
