# Cahier des Charges Technique & Fonctionnel — Refonte GBS Conseil (React)

**Destinataire :** Équipe Technique & Produit — **Antigravity**  
**Client :** GBS Conseil (Partenaire Groupe Collable) — Cabinet de courtage en assurances indépendant  
**Objet :** Refonte complète du site web `gbs-conseil.com` vers une application web moderne basée sur **React**  
**Références réglementaires client :** SIRET `511 220 873 00042` | N° ORIAS `09049612` | Siège : 135 Avenue de Versailles, 75016 Paris  

---

## 1. Contexte & Objectifs du Projet

### 1.1 Contexte de l'existant
Le site actuel (`https://gbs-conseil.com/index.php`) repose sur une architecture PHP traditionnelle statique/semi-dynamique qui présente plusieurs limites pour la croissance du cabinet :
* **Dette technique & SEO :** URLs avec extensions `.php`, structure rigide, temps de chargement perfectibles et manque de données structurées avancées.
* **Conversion limitée :** Formulaire de devis en 3 étapes trop générique (manque de qualification par profil métier : TNS, Senior, Emprunteur) et absence d'outils interactifs (simulateurs).
* **Réassurance incomplète :** Manque de mise en avant des partenaires assureurs, absence d'intégration dynamique des avis vérifiés et parcours mobile non optimisé en *Mobile-First*.

### 1.2 Objectifs de la refonte React
1. **Excellence Technique & Performance :** Développer une application React ultra-rapide (Core Web Vitals > 90/100 sur mobile et desktop) avec rendu optimisé pour le SEO (SSR/SSG).
2. **Maximisation de la Conversion (CRO) :** Déployer un tunnel de devis intelligent à embranchements conditionnels et des simulateurs interactifs temps réel.
3. **Automatisation Commerciale :** Connecter nativement l'application à l'API **HubSpot CRM** (création de contacts, deals par pipeline assurance, attribution UTM) et à un module de prise de RDV.
4. **Expérience Utilisateur Premium :** Offrir une interface rassurante, fluide, accessible (WCAG AA) et conçue en *Mobile-First*.

---

## 2. Architecture Technique & Stack Recommandée

Pour garantir un référencement naturel optimal (indispensable dans le secteur de l'assurance) tout en bénéficiant de la puissance de React, l'architecture cible doit éviter le rendu purement côté client (SPA classique) au profit d'un framework hybride **SSG / SSR**.

### 2.1 Stack Front-End
* **Framework :** **Next.js 15+ (App Router)** (ou Remix / React Router v7) avec génération statique (`SSG`) pour les pages éditoriales et rendu serveur (`SSR`) / API Routes pour les interactions dynamiques.
* **Langage :** **TypeScript** strict (typage complet des formulaires, modèles de données HubSpot et composants).
* **Styling & UI :** 
  * **Tailwind CSS** pour la rapidité d'intégration et la cohérence du Design System.
  * **Shadcn/UI** (basé sur Radix UI) pour des composants accessibles (modales, accordéons FAQ, sélecteurs, onglets).
  * **Framer Motion** (utilisé avec parcimonie) pour les micro-interactions du tunnel de devis et des simulateurs.
* **Gestion de formulaires & Validation :** **React Hook Form** couplé à **Zod** (validation stricte côté client ET côté serveur).
* **Gestion d'état :** État local React + `sessionStorage` / `localStorage` pour sauvegarder la progression du tunnel de devis en cas de rafraîchissement de page.

### 2.2 Stack Back-End, CMS & Intégrations
* **CMS Headless (pour l'autonomie éditoriale) :** **Sanity.io**, **Strapi** ou **Storyblok** permettant à l'équipe GBS Conseil de gérer les articles/guides, les questions de la FAQ, les avis clients et les pages offres sans redéploiement de code.
* **API Routes / Serverless Functions :** Endpoints sécurisés (`/api/leads`, `/api/callback`) pour masquer les clés API et valider les requêtes avant envoi vers HubSpot.
* **CRM :** **HubSpot API v3** (Contacts, Deals, Owners, Tracking UTM).
* **Sécurité Anti-Spam :** **Cloudflare Turnstile** (invisible, respectueux de la vie privée et conforme RGPD).
* **Hébergement & CDN :** **Vercel** ou **Cloudflare Pages** (déploiement continu via Git, Edge Caching, SSL automatique).

---

## 3. Arborescence & Routing (App Router)

L'architecture des routes doit être propre, sémantique et sans aucune extension `.php`.

```text
/                                     -> Page d'accueil (Hero, Réassurance, Expertises, Simulateur rapide, Avis, FAQ)
/nos-assurances                       -> Vue d'ensemble des 4 pôles d'expertise
/nos-assurances/mutuelle-sante        -> Offre Mutuelle Santé (TNS, Seniors, Particuliers, Entreprises)
/nos-assurances/prevoyance            -> Offre Prévoyance (Loi Madelin, Professions Libérales, Maintien de revenus)
/nos-assurances/assurance-emprunteur  -> Offre Assurance de Prêt (Loi Lemoine, Délégation, Économies)
/nos-assurances/assurance-internationale -> Offre Expatriés, CFE & 1er Euro
/simulateurs                          -> Hub des outils interactifs
/simulateurs/loi-lemoine              -> Simulateur d'économies sur assurance emprunteur
/simulateurs/remboursement-sante      -> Calculateur de reste à charge (% BRSS)
/le-cabinet                           -> Histoire, Indépendance, Partenaires assureurs, Équipe Paris 16e
/guides-et-faq                        -> Base de connaissances SEO + Recherche instantanée filtrable
/guides-et-faq/[slug]                 -> Article de fond / Guide pratique
/devis                                -> Tunnel de devis intelligent multi-étapes (Plein écran / Focus mode)
/contact                              -> Coordonnées, Google Maps Paris 16e, Prise de RDV en ligne
/mentions-legales                     -> Mentions légales obligatoires (ORIAS, ACPR, Médiation, OVH/Vercel)
/politique-confidentialite            -> Politique RGPD & Gestion des données personnelles
```

### 3.1 Plan de Redirections 301 (Obligatoire)
Configuration dans `next.config.ts` pour conserver 100 % du jus SEO existant :
* `/index.php` → `/`
* `/assurances.php` → `/nos-assurances`
* `/prevoyance.php` → `/nos-assurances/prevoyance`
* `/devis.php` → `/devis`
* `/faq.php` → `/guides-et-faq`
* `/mentions-legales.php` → `/mentions-legales`
* `/politique-confidentialite.php` → `/politique-confidentialite`
* *(Toutes les anciennes URLs santé/emprunteur/internationale devront également être mappées en 301).*

---

## 4. Spécifications Fonctionnelles Détaillées

### 4.1 Tunnel de Devis Intelligent (`/devis` & composant embarqué)
Le formulaire doit fonctionner comme une machine à états (State Machine) avec sauvegarde automatique dans le navigateur, barre de progression dynamique et bouton « Retour » sans perte de saisie.

* **Étape 1 : Sélection de la branche d'assurance** (Cartes interactives avec icônes)
  * Mutuelle Santé
  * Prévoyance (TNS / Indépendants)
  * Assurance Emprunteur (Loi Lemoine)
  * Assurance Internationale
  * Audit complet de mes contrats
* **Étape 2 : Qualification métier (Champs conditionnels selon l'étape 1)**
  * *Branche Santé :*
    * Régime social : `TNS / Indépendant`, `Salarié`, `Retraité / Senior`, `Étudiant / Sans emploi`.
    * Bénéficiaires : `Moi uniquement`, `Moi et mon conjoint`, `Ma famille (avec enfants)`.
    * Date d'effet souhaitée : `Dès que possible`, `Sous 1 à 3 mois`, `À l'échéance annuelle`.
  * *Branche Prévoyance :*
    * Statut professionnel : `Profession Libérale`, `Gérant Majoritaire (TNS)`, `Artisan / Commerçant`, `Dirigeant Assimilé Salarié`.
    * Revenu annuel net approximatif (tranches).
    * Garanties prioritaires (choix multiple) : `Maintien de revenus (IJ)`, `Invalidité`, `Capital Décès`, `Frais Généraux`.
  * *Branche Emprunteur :*
    * Type de projet : `Résidence Principale`, `Résidence Locative`, `Prêt Professionnel`.
    * Capital restant dû (€) — Slider interactif (`50 000 €` à `1 500 000 €`).
    * Situation : `Emprunteur seul` ou `Co-emprunteur`.
  * *Branche Internationale :*
    * Zone géographique de destination, durée du séjour, couverture souhaitée (`1er Euro` ou `Complément CFE`).
* **Étape 3 : Coordonnées & Préférences de contact**
  * Civilité, Prénom, Nom.
  * Email professionnel ou personnel (validation syntaxique stricte).
  * Téléphone (formatage automatique + validation `libphonenumber-js`).
  * Code postal (auto-complétion ville via API Géo `geo.api.gouv.fr`).
  * Créneau de rappel privilégié : `Matin (9h-12h)`, `Midi (12h-14h)`, `Après-midi (14h-18h30)`.
* **Étape 4 : Consentement RGPD & Soumission**
  * Case à cocher explicite (non pré-cochée) : *« J'accepte que mes données soient traitées par GBS Conseil pour l'établissement de mon devis et la mise en relation avec un conseiller, conformément à la politique de confidentialité. »*
  * Vérification silencieuse Cloudflare Turnstile.
  * **Écran de confirmation :** Récapitulatif de la demande, numéro de dossier généré, et **widget de prise de rendez-vous immédiat** (calendrier interactif) pour court-circuiter l'attente téléphonique.

### 4.2 Simulateurs Interactifs (Outils d'Acquisition)
1. **Simulateur Loi Lemoine (`/simulateurs/loi-lemoine`) :**
   * Entrées : Capital emprunté, durée restante (années), taux actuel de l'assurance bancaire (ou estimation par défaut à 0,36 %), tranche d'âge, statut fumeur/non-fumeur.
   * Sortie temps réel : Estimation de l'économie totale réalisable sur la durée du prêt (ex. *« Économie estimée : jusqu'à 11 400 € »*) avec graphique comparatif Banque vs Délégation GBS Conseil et bouton *« Verrouiller ce tarif / Recevoir l'étude précise »* pré-remplissant le tunnel de devis.
2. **Calculateur de Remboursement Santé (`/simulateurs/remboursement-sante`) :**
   * Permet à l'utilisateur de visualiser concrètement ce que signifie une garantie à `100 %`, `200 %`, `300 %` ou `400 %` de la BRSS (Base de Remboursement de la Sécurité Sociale) sur des actes concrets (consultation spécialiste secteur 2, couronne dentaire, chambre particulière).

### 4.3 Module FAQ Intelligente & Base de Connaissances
* Remplacement du petit widget flottant actuel par une section intégrée performante + page dédiée.
* Barre de recherche instantanée côté client (filtrage en temps réel par mots-clés : *Lemoine, Madelin, délai de carence, BRSS, résiliation infra-annuelle*).
* Filtres par catégorie (`Santé`, `Prévoyance`, `Emprunteur`, `Fonctionnement du cabinet`).

### 4.4 Éléments de Réassurance & Crédibilité
* **Bandeau Partenaires Assureurs :** Grille/Marquee fluide des compagnies partenaires (Allianz, Generali, SwissLife, April, Malakoff Humanis, Henner, AÉSIO, etc.).
* **Preuves sociales :** Intégration des avis clients vérifiés (note moyenne + témoignages détaillés avec contexte : profil du client et économie réalisée).
* **Sticky Mobile Bar :** Sur mobile (`< 768px`), barre fixe en bas d'écran offrant deux actions directes : `[Appeler un conseiller]` (Click-to-Call) et `[Devis gratuit]`.

---

## 5. Intégration CRM HubSpot (Spécifications API)

Toutes les soumissions transitent par une API Route Next.js (`/api/submit-lead`) afin de sécuriser le token d'accès privé HubSpot (`HUBSPOT_ACCESS_TOKEN`).

### 5.1 Flux de données (`POST /api/submit-lead`)
1. Validation du payload via **Zod**.
2. Vérification du jeton **Cloudflare Turnstile**.
3. Recherche ou création/mise à jour du contact dans HubSpot (`POST /crm/v3/objects/contacts/batch/upsert` via l'email).
4. Mapping des propriétés personnalisées HubSpot :
   * `firstname`, `lastname`, `email`, `phone`, `zip`, `city`
   * `gbs_branche_assurance` (Santé / Prévoyance / Emprunteur / Internationale)
   * `gbs_statut_professionnel` (TNS / Salarié / Retraité / etc.)
   * `gbs_details_projet` (JSON formaté ou champs dédiés : capital restant dû, composition familiale, etc.)
   * `gbs_creneau_rappel`
   * `hs_analytics_source` / paramètres `utm_source`, `utm_medium`, `utm_campaign` capturés à l'arrivée sur le site.
5. Création automatique d'une **Transaction (Deal)** associée au contact dans le pipeline commercial correspondant à la branche, au stade *« Nouveau Lead Web »*.
6. Envoi d'une notification email transactionnelle (via **Resend** ou **SendGrid**) au prospect (accusé de réception) et à l'équipe commerciale GBS Conseil.

---

## 6. Design System & Exigences UX/UI

### 6.1 Identité Visuelle
* **Positionnement :** Institutionnel moderne, chaleureux, transparent et rassurant.
* **Palette chromatique :**
  * **Primaire (Confiance & Expertise) :** Bleu Nuit Profond `#0F172A` / `#1E3A8A`
  * **Secondaire (Sérénité & Santé) :** Bleu Ardoise `#334155` & Vert Sauge / Émeraude `#059669` (pour les indicateurs d'économies et validations)
  * **Accentuation (Conversion / CTA) :** Ambre / Or soutenu `#D97706` (hover `#B45309`) avec texte blanc contrasté.
  * **Fonds :** Blanc pur `#FFFFFF` et Gris Perle `#F8FAFC` pour rythmer les sections.
* **Typographie :** 
  * Titres : *Plus Jakarta Sans* (SemiBold / Bold)
  * Corps de texte & Formulaires : *Inter* (Regular / Medium)

### 6.2 Accessibilité & Responsive
* Conformité **WCAG 2.1 niveau AA** (ratios de contraste, navigation complète au clavier dans le tunnel de devis, attributs `aria-*` sur les composants interactifs).
* Approche **Mobile-First** stricte : tailles de police lisibles (`16px` minimum sur les champs de formulaire mobile pour éviter le zoom automatique d'iOS Safari), zones tactiles de `44x44px` minimum.

---

## 7. Exigences SEO, Performance & Conformité Légale

### 7.1 SEO Technique & Données Structurées
* Génération dynamique des balises `<title>`, `<meta name="description">`, `canonical` et balises **OpenGraph / Twitter Cards** par page.
* Génération automatique de `/sitemap.xml` et `/robots.txt`.
* Injection de données structurées **JSON-LD (Schema.org)** :
  * `InsuranceAgency` & `LocalBusiness` (sur tout le site : nom, adresse 135 Av. de Versailles 75016 Paris, téléphone, horaires, identifiant ORIAS).
  * `FAQPage` (sur la page d'accueil et la page `/guides-et-faq`).
  * `BreadcrumbList` (fil d'Ariane sur toutes les pages internes).

### 7.2 Performance (Core Web Vitals)
* **LCP (Largest Contentful Paint) :** `< 2.0s`
* **INP (Interaction to Next Paint) :** `< 100ms`
* **CLS (Cumulative Layout Shift) :** `< 0.05`
* Optimisation automatique des images via `next/image` (formats WebP/AVIF, dimensions explicites, `priority` sur l'image Hero uniquement).
* Chargement différé (`next/script` avec stratégie `lazyOnload`) des scripts tiers (Analytics, HubSpot tracking).

### 7.3 Conformité Légale & RGPD (Secteur Assurance)
* **Mentions réglementaires obligatoires (Code des assurances) :**
  * Affichage visible en pied de page (Footer) et dans les mentions légales de la raison sociale (**GBS Conseil**), du statut de courtier en assurances, du numéro d'immatriculation **ORIAS (`09049612`)** vérifiable sur `orias.fr`, de l'autorité de contrôle (**ACPR** — 4 Place de Budapest, 75436 Paris), et des coordonnées du **Médiateur de l'Assurance**.
* **Gestion du consentement (CMP) :**
  * Intégration d'une solution conforme aux directives CNIL (**Axeptio** ou **Didomi**).
  * Aucun cookie traceur (Google Analytics, Pixel HubSpot) ne doit être déposé avant le consentement explicite de l'utilisateur (boutons *« Tout accepter »*, *« Continuer sans accepter »* et *« Personnaliser »* au même niveau visuel).

---

## 8. Livrables & Critères d'Acceptation (Definition of Done)

### 8.1 Livrables attendus d'Antigravity
1. **Dépôt Git (GitHub / GitLab) :** Code source complet en TypeScript/React, structuré, documenté (`README.md` avec procédure d'installation et variables d'environnement).
2. **Design System & Maquettes Figma :** Composants UI, déclinaisons Desktop & Mobile, états des formulaires et simulateurs.
3. **Environnement de Staging (Pré-production) :** URL de recette protégée permettant de valider les parcours et les remontées de test dans un compte sandbox HubSpot.
4. **Documentation de recette & SEO :** Checklist validée des redirections 301, tests Lighthouse et validation des schémas JSON-LD.

### 8.2 Critères d'acceptation avant mise en production
* [ ] 100 % des anciennes URLs `.php` redirigent en HTTP `301` vers les nouvelles routes sans chaîne de redirection.
* [ ] Score Google Lighthouse ≥ **90** en Performance, Accessibilité, Bonnes Pratiques et SEO sur mobile et desktop.
* [ ] Soumission réussie de chaque branche du tunnel de devis avec création vérifiée du Contact + Deal + UTM dans HubSpot.
* [ ] Aucune erreur console, aucune erreur TypeScript (`tsc --noEmit` valide) et passage des tests end-to-end (Playwright/Cypress) sur le tunnel de conversion.
* [ ] Validation juridique des mentions ORIAS, RGPD et du fonctionnement du bandeau cookies.