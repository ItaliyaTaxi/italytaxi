import React from 'react';

const JsonLd = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.italytaxiservice.com/#organization",
    "name": "Italy Taxi Service",
    "url": "https://www.italytaxiservice.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.italytaxiservice.com/icon.svg",
      "width": 200,
      "height": 60
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "booking@italytaxiservice.com",
      "contactType": "customer service",
      "areaServed": "IT",
      "availableLanguage": ["English", "Italian"]
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61588708420164",
      "https://www.instagram.com/italytaxiservicee/",
      "https://pin.it/5HupU1fjM"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TaxiService"],
    "@id": "https://www.italytaxiservice.com/#localbusiness",
    "name": "Italy Taxi Service",
    /* Accuracy: this description previously read "Professional private taxi
       and transfer service across Italy. NCC-licensed drivers, fixed prices,
       airport transfers, city-to-city rides, and private tours."

       "fixed prices" was removed and must not come back. It contradicts the
       pages themselves, which state that every journey is quoted individually
       from its own details — a machine-readable claim fighting the visible
       content is worse than either alone.

       "NCC-licensed drivers" stays. The owner has confirmed that all drivers
       hold NCC licences, so it is a supported statement of fact.

       Note that NCC licensing is not the same thing as automatic access to
       every ZTL: that varies by comune and generally needs separate
       registration, so do not expand this into a universal ZTL-access claim.
       Do not add fleet, pricing, availability or service guarantees here
       either; the same rule as the removed aggregateRating below. */
    "description": "Private transfer enquiries for journeys between airports, cities and destinations across Italy, with NCC-licensed drivers.",
    "url": "https://www.italytaxiservice.com",
    "email": "booking@italytaxiservice.com",
    "logo": "https://www.italytaxiservice.com/icon.svg",
    "image": "https://www.italytaxiservice.com/images/hero.webp",
    /* priceRange was removed. "€€€" is a price signal, and this business has
       no price list at all — every journey is quoted individually from its own
       details, which is what the pages themselves say. A machine-readable
       price band fighting the visible content is worse than either alone, the
       same reasoning that removed "fixed prices" from the description above.
       Owner-approved on 2026-11-30. Do not reinstate it, and do not replace it
       with an invented band or a "from" price. currenciesAccepted stays: it
       says what we are paid in, not what anything costs. */
    "currenciesAccepted": "EUR",
    "paymentAccepted": "Cash, Credit Card",
    /* openingHoursSpecification was removed. It declared 00:00 to 23:59 on all
       seven days, which is a machine-readable 24/7 availability claim. The
       owner has confirmed that cover is "subject to availability", so that
       declaration was not true, and it contradicted the pages themselves,
       which describe early and late journeys as requestable rather than
       guaranteed. Do not reinstate it, and do not replace it with invented
       hours — omitting the property says nothing, which is correct here. */
    "areaServed": {
      "@type": "Country",
      "name": "Italy"
    },
    /* Accuracy note for future edits — the following were removed because the
       values were never verified: aggregateRating (4.9 / 500 reviews), the
       street address, locality, region and postal code, the geo coordinates,
       and foundingDate (2013). A self-serving aggregateRating on your own
       organisation is also outside Google's review-snippet policy and risks a
       structured-data manual action. Do not reinstate any of them, and do not
       copy Trustpilot's score in here — the genuine rating belongs in the
       Trustpilot widget and the floating Trustpilot button, which own it.
       addressCountry stays because areaServed already states Italy on its own
       and that is independently true. */
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Italy Private Transfer Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Airport Transfer", "url": "https://www.italytaxiservice.com/services/airport-transfers" }
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "City-to-City Transfer", "url": "https://www.italytaxiservice.com/services/city-to-city" }
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Private Tours", "url": "https://www.italytaxiservice.com/services/private-tours" }
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Business Taxi", "url": "https://www.italytaxiservice.com/services/business-taxi" }
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Cruise Port Transfer", "url": "https://www.italytaxiservice.com/services/cruise-port-transfers" }
        }
      ]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.italytaxiservice.com/#website",
    "url": "https://www.italytaxiservice.com",
    "name": "Italy Taxi Service",
    "description": "Premium private taxi and transfer services across Italy",
    "publisher": {
      "@id": "https://www.italytaxiservice.com/#organization"
    }
    // NOTE: SearchAction/sitelinks-searchbox removed — the site has no /search
    // page, so the template URL (/search?q=…) was being crawled and 404ing.
  };

  // NOTE: WebPage + FAQPage schema used to live here too, but that meant every
  // single page on the site (blog posts, transfer pages, etc.) emitted a
  // hardcoded homepage WebPage entity and 5 generic FAQs alongside its own,
  // correct, page-specific schema — a duplicate/contradictory structured-data
  // bug. Those two are now homepage-only, defined directly in src/app/page.tsx
  // (and its Italian counterpart src/app/it/page.tsx). Organization/
  // LocalBusiness/WebSite are language-neutral entity data, so they stay here,
  // rendered once sitewide via the root layout.

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
};

export default JsonLd;
