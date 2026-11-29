import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Star
} from "lucide-react";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      {/* 1. HERO SECTION INSTITUTIONNELLE AVEC IMAGE MISE EN AVANT (Inspirée courtage & mutuelle française) */}
      <section className="relative bg-gradient-to-b from-stone-50/80 via-white to-stone-50/40 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Colonne gauche : Accroche & Identité française */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge d'ancrage français officiel */}
              <div className="inline-flex items-center gap-2.5 bg-white border border-stone-200 text-stone-800 text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-gbs-gold" />
                <span>Cabinet de courtage indépendant français • Paris 16e</span>
                <span className="text-stone-300">|</span>
                <span className="text-gbs-gold-dark font-bold">ORIAS 09 049 612</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-gbs-navy-dark tracking-tight leading-tight">
                L'Assurance de vos Intérêts, <br />
                au <span className="text-gbs-gold underline decoration-gbs-gold/30 underline-offset-8">Juste Prix</span>
              </h1>

              <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Cabinet fondé à Paris 16e en 2009. Nous comparons plus de 20 compagnies partenaires pour optimiser vos garanties et vos déductions fiscales en mutuelle santé senior, mutuelle santé TNS, prévoyance TNS et Plan d'Épargne Retraite (PER).
              </p>

              {/* Chiffres clés / Réassurance immédiate façon mutuelle française */}
              <div className="grid grid-cols-3 gap-3 pt-2 pb-2 border-y border-stone-200/80 max-w-xl mx-auto lg:mx-0 text-center">
                <div className="p-2">
                  <div className="font-heading font-extrabold text-2xl sm:text-3xl text-gbs-gold-dark">Jusqu'à 45%</div>
                  <div className="text-[11px] text-stone-500 font-medium">de déduction fiscale Madelin & PER</div>
                </div>
                <div className="p-2 border-x border-stone-200">
                  <div className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900">+3 000</div>
                  <div className="text-[11px] text-stone-500 font-medium">adhérents depuis 2009</div>
                </div>
                <div className="p-2">
                  <div className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900">100% Gratuit</div>
                  <div className="text-[11px] text-stone-500 font-medium">études sans engagement</div>
                </div>
              </div>

              {/* CTAs principaux : tous vers /devis */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                <Link
                  href="/devis"
                  className="inline-flex items-center justify-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-bold px-7 py-4 rounded-lg shadow-md hover:shadow-lg transition-all text-sm group"
                >
                  <span>Obtenir mon étude & devis gratuit</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="tel:+33954213017"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-50 text-stone-800 font-semibold px-6 py-4 rounded-lg border border-stone-300 shadow-sm transition-all text-sm"
                >
                  <span>Nous contacter : 09 54 21 30 17</span>
                </a>
              </div>

              {/* Pastille avis Google & service client */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-stone-500 pt-1">
                <div className="flex items-center gap-1.5 font-medium">
                  <div className="flex text-amber-500">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/50" />
                  </div>
                  <strong className="text-stone-800">4,5 / 5 sur Google</strong> (52 avis vérifiés)
                </div>
                <span>•</span>
                <span className="text-stone-600 font-medium">
                  Conseillers à Paris 16e (appel non surtaxé)
                </span>
              </div>
            </div>

            {/* Colonne droite : Grande Image du Cabinet mise en avant */}
            <div className="lg:col-span-5">
              <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] rounded-3xl overflow-hidden shadow-2xl border-2 border-stone-200/90 group bg-stone-100">
                <Image
                  src="/gbs-location.webp"
                  alt="Cabinet GBS Conseil — 135 Avenue de Versailles, 75016 Paris"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/20 to-stone-900/10" />

                {/* Badge statutaire supérieur flottant */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-stone-900 shadow-md border border-stone-200/80">
                    <span className="w-2 h-2 rounded-full bg-gbs-gold animate-pulse" />
                    <span>Cabinet Ouvert • Paris 16e</span>
                  </div>
                  <span className="bg-stone-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
                    Fondé en 2009
                  </span>
                </div>

                {/* Cartouche d'ancrage prestigieux inférieur */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-xl text-stone-900">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-gbs-gold-dark">
                      Siège & Cabinet de Conseil
                    </span>
                    <span className="text-[11px] font-medium text-stone-500">
                      ORIAS 09 049 612
                    </span>
                  </div>
                  <div className="font-heading font-extrabold text-base sm:text-lg text-stone-900">
                    135 Avenue de Versailles, 75016 Paris
                  </div>
                  <div className="text-xs text-stone-600 mt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-2 border-t border-stone-100">
                    <span>Du lundi au vendredi : 9h30 - 19h30</span>
                    <a
                      href="tel:+33954213017"
                      className="font-bold text-gbs-gold-dark hover:underline"
                    >
                      09 54 21 30 17
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Barre de sélection express des 4 pôles d'assurance */}
          <div className="mt-12 pt-8 border-t border-stone-200/80">
            <div className="text-center sm:text-left mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark">
                  Sélecteur Express
                </span>
                <h2 className="font-heading font-bold text-lg text-stone-900">
                  Sélectionnez le contrat d'assurance que vous souhaitez optimiser
                </h2>
              </div>
              <span className="text-xs text-stone-500">
                Étude comparative gratuite sans engagement
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Option 1 : Santé Senior */}
              <Link
                href="/devis?branche=mutuelle-sante-senior"
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-gbs-gold hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-stone-100">
                    <span className="font-heading font-extrabold text-xs text-gbs-gold-dark">01</span>
                    <span className="text-[10px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Seniors</span>
                  </div>
                  <div className="font-heading font-bold text-sm text-stone-900 group-hover:text-gbs-gold-dark transition-colors">
                    Mutuelle Santé Senior
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    Dès 55 ans & Retraite • Dépassements & 100% Santé
                  </p>
                </div>
                <div className="pt-2 mt-2 border-t border-stone-50 text-[11px] font-bold text-gbs-gold-dark group-hover:underline flex items-center justify-between">
                  <span>Devis senior</span>
                  <span>→</span>
                </div>
              </Link>

              {/* Option 2 : Santé TNS */}
              <Link
                href="/devis?branche=mutuelle-sante-tns"
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-gbs-gold hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-stone-100">
                    <span className="font-heading font-extrabold text-xs text-gbs-gold-dark">02</span>
                    <span className="text-[10px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Madelin</span>
                  </div>
                  <div className="font-heading font-bold text-sm text-stone-900 group-hover:text-gbs-gold-dark transition-colors">
                    Mutuelle Santé TNS
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    100% Déductible Madelin • Libéraux & Dirigeants
                  </p>
                </div>
                <div className="pt-2 mt-2 border-t border-stone-50 text-[11px] font-bold text-gbs-gold-dark group-hover:underline flex items-center justify-between">
                  <span>Devis santé TNS</span>
                  <span>→</span>
                </div>
              </Link>

              {/* Option 3 : Prévoyance TNS */}
              <Link
                href="/devis?branche=prevoyance-tns"
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-gbs-gold hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-stone-100">
                    <span className="font-heading font-extrabold text-xs text-gbs-gold-dark">03</span>
                    <span className="text-[10px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Revenus</span>
                  </div>
                  <div className="font-heading font-bold text-sm text-stone-900 group-hover:text-gbs-gold-dark transition-colors">
                    Prévoyance TNS
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    Maintien de revenus dès J3 • Invalidité pro & Madelin
                  </p>
                </div>
                <div className="pt-2 mt-2 border-t border-stone-50 text-[11px] font-bold text-gbs-gold-dark group-hover:underline flex items-center justify-between">
                  <span>Devis prévoyance</span>
                  <span>→</span>
                </div>
              </Link>

              {/* Option 4 : PER Retraite */}
              <Link
                href="/devis?branche=per-retraite"
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-gbs-gold hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-stone-100">
                    <span className="font-heading font-extrabold text-xs text-gbs-gold-dark">04</span>
                    <span className="text-[10px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Défiscalisation</span>
                  </div>
                  <div className="font-heading font-bold text-sm text-stone-900 group-hover:text-gbs-gold-dark transition-colors">
                    Plan Épargne Retraite (PER)
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    Défiscalisez selon votre TMI • Sortie 100% en capital
                  </p>
                </div>
                <div className="pt-2 mt-2 border-t border-stone-50 text-[11px] font-bold text-gbs-gold-dark group-hover:underline flex items-center justify-between">
                  <span>Étude PER offerte</span>
                  <span>→</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LE CABINET INDÉPENDANT & DIRIGEANT FONDATEUR GRÉGORY BEN DAOUD */}
      <section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
              Cabinet Indépendant • Fondé en 2009
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight mt-3">
              Un Conseil Impartial et Humain pour Défendre Vos Intérêts
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mt-2">
              À la différence des agents généraux liés à une seule marque ou des banques distributrices, <strong>GBS Conseil</strong> exerce en totale indépendance. Notre rôle est d'analyser vos contrats et de négocier les meilleures garanties auprès de plus de 20 partenaires pour protéger plus de 3 000 adhérents et assurés.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Colonne gauche : Portrait & Présentation Grégory Ben Daoud */}
            <div className="lg:col-span-5 bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-24 sm:w-28 aspect-[4/5] rounded-xl overflow-hidden shrink-0 border-2 border-gbs-gold/30 shadow-md bg-stone-100">
                    <Image
                      src="/gregory-bendaoud.jpg"
                      alt="Grégory Ben Daoud — Fondateur GBS Conseil"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-stone-900">
                      Grégory Ben Daoud
                    </h3>
                    <div className="text-xs font-semibold text-gbs-gold-dark">
                      Fondateur & Courtier en assurances (COA)
                    </div>
                    <div className="text-[11px] text-stone-500 mt-1">
                      Courtier depuis 2009 • 15+ ans d'expérience
                    </div>
                  </div>
                </div>

                <div className="relative pl-4 border-l-2 border-gbs-gold/40 text-xs sm:text-sm text-stone-700 italic leading-relaxed mb-6">
                  « Mon métier depuis 2009 est d'analyser vos risques et de protéger ce qui compte le plus : vos revenus, votre santé et vos projets patrimoniaux, sans jamais faire de compromis sur la solidité des garanties. »
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-200">
                  <div className="py-2.5 px-2 bg-white rounded-xl border border-stone-200/80 shadow-xs text-center flex flex-col items-center justify-center">
                    <div className="font-heading font-bold text-xs sm:text-[13px] text-stone-900 whitespace-nowrap text-center">
                      +3 000 Adhérents
                    </div>
                    <div className="text-[10px] text-stone-500 mt-0.5 whitespace-nowrap text-center">
                      Protégés au quotidien
                    </div>
                  </div>
                  <div className="py-2.5 px-2 bg-white rounded-xl border border-stone-200/80 shadow-xs text-center flex flex-col items-center justify-center">
                    <div className="font-heading font-bold text-xs sm:text-[13px] text-stone-900 whitespace-nowrap text-center">
                      20+ Assureurs
                    </div>
                    <div className="text-[10px] text-stone-500 mt-0.5 whitespace-nowrap text-center">
                      Mis en concurrence
                    </div>
                  </div>
                </div>
              </div>

              {/* Bouton Contact avec Grégory -> Redirige vers /devis */}
              <div className="pt-6">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-2 text-xs font-bold text-stone-900 hover:text-gbs-gold transition-colors"
                >
                  <span>Prendre contact avec Grégory Ben Daoud</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Colonne droite : Références & Accréditations Officielles */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                  <h3 className="font-heading font-bold text-xl text-stone-900">
                    Accréditations & Statut Réglementé
                  </h3>
                  <span className="text-[11px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
                    ACPR / ORIAS
                  </span>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed my-4">
                  GBS Conseil est un cabinet de courtage en assurances agréé et contrôlé en permanence par les autorités bancaires et d'assurance françaises.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">Raison Sociale & Forme</div>
                    <div className="font-bold text-stone-900 mt-0.5">GBS Conseil (SARL)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">Statut Légal</div>
                    <div className="font-bold text-stone-900 mt-0.5">Courtier en assurance (COA)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">Numéro ORIAS</div>
                    <div className="font-bold text-gbs-gold-dark mt-0.5">09 049 612 (orias.fr)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">RCS & SIREN</div>
                    <div className="font-bold text-stone-900 mt-0.5">RCS Paris 511 220 873</div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">Année de Création</div>
                    <div className="font-bold text-stone-900 mt-0.5">2009 (15+ ans d'exercice)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 border border-stone-200/80">
                    <div className="text-stone-500 text-[11px]">Adresse du Cabinet</div>
                    <div className="font-bold text-stone-900 mt-0.5">135 Av. de Versailles, 75016 Paris</div>
                  </div>
                </div>
              </div>

              {/* Bouton Nous contacter au cabinet -> Redirige vers /devis */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/devis"
                  className="flex-1 text-center py-3.5 px-4 rounded-lg bg-gbs-gold hover:bg-gbs-gold-dark text-white font-semibold text-xs transition-colors shadow-sm"
                >
                  Nous contacter au cabinet
                </Link>
                <Link
                  href="/le-cabinet"
                  className="flex-1 text-center py-3.5 px-4 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs transition-colors"
                >
                  Découvrir l'histoire du cabinet
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU DE RÉASSURANCE CHIC & SOBRE */}
      <PartnersMarquee />

      {/* 4. NOS 4 PÔLES D'ASSURANCES (Design épuré sans conteneurs carrés type emoji) */}
      <section className="py-20 bg-stone-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
              Expertises GBS Conseil
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight mt-3">
              Nos 4 Domaines d'Intervention Exclusifs
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              Cabinet de courtage indépendant à Paris 16ème, dédié à la protection de la personne et à l'optimisation patrimoniale pour seniors, indépendants et professions libérales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Carte 1 : Mutuelle Santé Senior */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gbs-gold-dark">Pôle 01</span>
                  <span className="text-[11px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Seniors</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-stone-900 mb-2">
                  Mutuelle Santé Senior
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Complémentaire santé senior sur-mesure dès 55 ans et retraités. Dépassements d'honoraires, hospitalisation, auditif et optique renforcés, <strong>sans aucun questionnaire médical</strong>.
                </p>
                <ul className="space-y-1.5 text-xs text-stone-700 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Reste à charge zéro (100% Santé)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Prise en charge médecine douce & cures
                  </li>
                </ul>
              </div>
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <Link
                  href="/nos-assurances/mutuelle-sante-senior"
                  className="text-xs font-bold text-stone-900 group-hover:text-gbs-gold inline-flex items-center gap-1 transition-colors"
                >
                  Découvrir l'offre senior <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <div>
                  <Link
                    href="/devis?branche=mutuelle-sante-senior"
                    className="text-[11px] font-semibold text-gbs-gold-dark hover:underline block"
                  >
                    Demander une étude comparative →
                  </Link>
                </div>
              </div>
            </div>

            {/* Carte 2 : Mutuelle Santé TNS */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gbs-gold-dark">Pôle 02</span>
                  <span className="text-[11px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Madelin</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-stone-900 mb-2">
                  Mutuelle Santé TNS
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Protection santé haut de gamme pour professions libérales, artisans, commerçants et dirigeants. Cotisations <strong>100% déductibles du bénéfice imposable (Loi Madelin)</strong>.
                </p>
                <ul className="space-y-1.5 text-xs text-stone-700 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Dépassements jusqu'à 400% BRSS
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Téléconsultation 24/7 & tiers payant
                  </li>
                </ul>
              </div>
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <Link
                  href="/nos-assurances/mutuelle-sante-tns"
                  className="text-xs font-bold text-stone-900 group-hover:text-gbs-gold inline-flex items-center gap-1 transition-colors"
                >
                  Découvrir l'offre TNS <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <div>
                  <Link
                    href="/devis?branche=mutuelle-sante-tns"
                    className="text-[11px] font-semibold text-gbs-gold-dark hover:underline block"
                  >
                    Optimiser ma mutuelle TNS →
                  </Link>
                </div>
              </div>
            </div>

            {/* Carte 3 : Prévoyance TNS */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gbs-gold-dark">Pôle 03</span>
                  <span className="text-[11px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Revenus</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-stone-900 mb-2">
                  Prévoyance TNS
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Sécurisez vos revenus et votre cabinet en cas d'arrêt de travail ou d'invalidité. Indemnités journalières dès 3 jours et barème d'invalidité <strong>100% professionnel exclusif</strong>.
                </p>
                <ul className="space-y-1.5 text-xs text-stone-700 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Prise en charge des frais généraux
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Déductibilité fiscale Madelin BNC/BIC
                  </li>
                </ul>
              </div>
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <Link
                  href="/nos-assurances/prevoyance-tns"
                  className="text-xs font-bold text-stone-900 group-hover:text-gbs-gold inline-flex items-center gap-1 transition-colors"
                >
                  Découvrir la prévoyance <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <div>
                  <Link
                    href="/devis?branche=prevoyance-tns"
                    className="text-[11px] font-semibold text-gbs-gold-dark hover:underline block"
                  >
                    Bilan de carence gratuit →
                  </Link>
                </div>
              </div>
            </div>

            {/* Carte 4 : Plan Épargne Retraite (PER) */}
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gbs-gold-dark">Pôle 04</span>
                  <span className="text-[11px] font-semibold text-gbs-gold-dark bg-gbs-gold/10 px-2 py-0.5 rounded border border-gbs-gold/20">Patrimoine</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-stone-900 mb-2">
                  Plan Épargne Retraite (PER)
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Constituez un capital retraite tout en <strong>défiscalisant immédiatement jusqu'à 45% de vos versements</strong>. Plafonds TNS Madelin jusqu'à 85 780 € et sortie 100% en capital.
                </p>
                <ul className="space-y-1.5 text-xs text-stone-700 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Déblocage achat résidence principale
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gbs-gold font-bold">—</span> Gestion pilotée & fonds garantis
                  </li>
                </ul>
              </div>
              <div className="space-y-2 pt-3 border-t border-stone-100">
                <Link
                  href="/nos-assurances/per-retraite"
                  className="text-xs font-bold text-stone-900 group-hover:text-gbs-gold inline-flex items-center gap-1 transition-colors"
                >
                  Découvrir le PER individuel <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <div>
                  <Link
                    href="/devis?branche=per-retraite"
                    className="text-[11px] font-semibold text-gbs-gold-dark hover:underline block"
                  >
                    Étude fiscale personnalisée →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 5. VRAIS AVIS CLIENTS GOOGLE (★ 4,5 / 5 sur 52 avis) */}
      <ReviewsSection />

      {/* 6. FAQ INTERACTIVE */}
      <FaqSection />

      {/* 7. BANDEAU FINAL INSTITUTIONNEL (Inspiré Matmut / Direct Assurance) */}
      <section className="bg-gbs-navy-dark text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-stone-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-gbs-gold-light text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-gbs-gold" />
            <span>Étude Personnalisée Gratuite • Réponse sous 24h</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight">
            Optimisez Vos Garanties & Réduisez Vos Prélèvements
          </h2>
          <p className="text-stone-300 text-sm max-w-xl mx-auto leading-relaxed">
            Recevez sous 24 heures ouvrées un comparatif rigoureux et transparent des meilleures offres adaptées à votre situation personnelle ou professionnelle.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/devis"
              className="inline-flex items-center justify-center gap-2 bg-gbs-gold hover:bg-gbs-gold-dark text-white font-heading font-semibold px-7 py-3.5 rounded-lg shadow-md transition-colors text-sm"
            >
              <span>Démarrer mon étude & devis en ligne</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+33954213017"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-lg border border-white/20 transition-colors text-sm"
            >
              <span>Nous contacter : 09 54 21 30 17</span>
            </a>
          </div>
          <p className="text-[11px] text-stone-400 pt-2">
            Étude 100% gratuite et sans engagement • Conseillers joignables du lundi au vendredi de 9h30 à 19h30
          </p>
        </div>
      </section>
    </div>
  );
}
