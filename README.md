# GBS Conseil — Refonte Web Moderne (Next.js 15+ / React / Tailwind)

Application web moderne, ultra-rapide et optimisée pour la conversion (CRO) et le SEO du cabinet de courtage indépendant **GBS Conseil** (Partenaire Groupe Collable, Paris 16e).

## 🚀 Caractéristiques & Spécifications Réalisées

1. **Stack Technique :**
   - **Framework :** Next.js 15+ (App Router) avec génération statique SSG et Serverless API Routes
   - **Langage :** TypeScript (mode strict)
   - **Styles & UI :** Tailwind CSS avec Design System personnalisé aux couleurs de GBS Conseil (Bleu Nuit, Ambre, Vert Sauge, Gris Perle)
   - **Composants & Icônes :** Lucide React, Framer Motion
   - **Validation de formulaires :** Zod + React Hook Form

2. **Tunnel de Devis Intelligent (`/devis`) :**
   - Machine à états en 4 étapes fluides avec persistance automatique `localStorage`
   - Qualification métier dynamique (Mutuelle Santé, Prévoyance TNS, Assurance Emprunteur, Assurance Internationale)
   - Écran de confirmation avec numéro de dossier unique et widget de prise de rendez-vous immédiat

3. **Simulateurs Financiers & Santé Interactifs :**
   - **Simulateur Loi Lemoine (`/simulateurs/loi-lemoine`) :** Calcul en temps réel des économies sur la durée restante du prêt immobilier et comparaison Banque vs Délégation GBS Conseil
   - **Calculateur BRSS Santé (`/simulateurs/remboursement-sante`) :** Décryptage des niveaux 100% à 400% sur des actes médicaux réels (consultations secteur 2, dentaire, hospitalisation)

4. **Intégration CRM & API (`/api/submit-lead`) :**
   - Endpoint sécurisé validant les données avec Zod
   - Compatible **HubSpot CRM API v3** (Contacts, Deals, attribution UTM) via variable d'environnement `HUBSPOT_ACCESS_TOKEN`

5. **Réassurance & Réglementation :**
   - Mentions légales conformes au Code des assurances : SIRET `511 220 873 00042`, ORIAS `09049612` (orias.fr), ACPR et Médiateur de l'assurance
   - Données structurées Schema.org JSON-LD (`InsuranceAgency`, `LocalBusiness`, `FAQPage`, `BreadcrumbList`)
   - Bannière de consentement cookies conforme CNIL / RGPD
   - Sticky Mobile Bar (< 768px) avec click-to-call direct et accès devis
   - Plan de redirections HTTP 301 pour conserver l'ensemble du jus SEO des anciennes URLs `.php`

---

## 💻 Démarrage Local

```bash
# Installation des dépendances (déjà effectuée)
npm install

# Démarrer le serveur de développement local
npm run dev

# Compiler pour la production
npm run build

# Lancer la version de production
npm run start
```

Le serveur sera accessible sur [http://localhost:3000](http://localhost:3000).
