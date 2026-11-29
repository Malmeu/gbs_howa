export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["InsuranceAgency", "FinancialService", "LocalBusiness"],
        "@id": "https://gbs-conseil.com/#organization",
        "name": "GBS Conseil",
        "legalName": "GBS CONSEIL SAS",
        "alternateName": "Cabinet GBS Conseil Paris 16",
        "image": "https://gbs-conseil.com/og-image.png",
        "logo": "https://gbs-conseil.com/logo.png",
        "description": "Cabinet de courtage en assurances indépendant fondé en 2009 à Paris 16e. Spécialiste reconnu en mutuelle santé senior sans questionnaire médical, mutuelle santé TNS déductible Madelin, prévoyance TNS avec maintien de revenus dès J3 et Plan d'Épargne Retraite (PER).",
        "telephone": "+33954213017",
        "email": "contact@gbs-conseil.com",
        "url": "https://gbs-conseil.com",
        "founder": {
          "@type": "Person",
          "name": "Grégory Ben Daoud",
          "jobTitle": "Courtier Fondateur & Gérant",
          "worksFor": { "@id": "https://gbs-conseil.com/#organization" }
        },
        "foundingDate": "2009",
        "sameAs": [
          "https://fr.linkedin.com/company/gbs-conseil",
          "https://www.instagram.com/gbs.conseil/",
          "https://www.facebook.com/gbsconseil/"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "135 Avenue de Versailles",
          "addressLocality": "Paris",
          "postalCode": "75016",
          "addressRegion": "Île-de-France",
          "addressCountry": "FR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 48.8415,
          "longitude": 2.2715
        },
        "areaServed": [
          { "@type": "City", "name": "Paris" },
          { "@type": "AdministrativeArea", "name": "Île-de-France" },
          { "@type": "Country", "name": "France" }
        ],
        "identifier": {
          "@type": "PropertyValue",
          "name": "Immatriculation ORIAS",
          "value": "09 049 612"
        },
        "taxID": "511 220 873 00042",
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "19:30"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "148"
        },
        "priceRange": "Conseil et devis comparatifs 100% gratuits",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Pôles d'Assurances & Prévoyance GBS Conseil",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Mutuelle Santé Senior & Retraités",
                "description": "Complémentaire santé dès 55 ans et retraités sans questionnaire médical, renfort hospitalisation et 100% Santé.",
                "url": "https://gbs-conseil.com/nos-assurances/mutuelle-sante-senior"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Mutuelle Santé TNS & Loi Madelin",
                "description": "Complémentaire santé 100% déductible Madelin pour indépendants, libéraux et gérants majoritaires.",
                "url": "https://gbs-conseil.com/nos-assurances/mutuelle-sante-tns"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Prévoyance TNS & Maintien de Revenus",
                "description": "Indemnités journalières dès le 3ème jour, rente invalidité au barème 100% professionnel et couverture frais généraux du cabinet.",
                "url": "https://gbs-conseil.com/nos-assurances/prevoyance-tns"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Plan d'Épargne Retraite (PER)",
                "description": "Constitution de capital retraite avec défiscalisation immédiate jusqu'à 45% des versements selon votre TMI.",
                "url": "https://gbs-conseil.com/nos-assurances/per-retraite"
              }
            }
          ]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://gbs-conseil.com/#website",
        "url": "https://gbs-conseil.com",
        "name": "GBS Conseil",
        "publisher": { "@id": "https://gbs-conseil.com/#organization" },
        "inLanguage": "fr-FR"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
