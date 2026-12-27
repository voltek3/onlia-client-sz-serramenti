import {
  COMPANY,
  HOME_FAQS,
  SEDI,
  COMUNI_SERVITI,
  SITE_URL,
  type FaqItem,
  type ProductLine,
} from "@/data/site-data";

export function buildOrganizationAndLocationsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY.brandName,
        legalName: COMPANY.legalName,
        vatID: `IT${COMPANY.vatNumber}`,
        url: SITE_URL,
        logo: `${SITE_URL}/media/logos/logo-sz-color.svg`,
        email: COMPANY.email,
        telephone: "+39 0422 870488",
        areaServed: [
          { "@type": "AdministrativeArea", name: "Provincia di Treviso" },
          ...COMUNI_SERVITI.map((comune) => ({
            "@type": "City",
            name: comune,
          })),
        ],
      },
      ...SEDI.map((sede) => ({
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}/#sede-${sede.id}`,
        name: `${COMPANY.brandName} — ${sede.shortName}`,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/showroom`,
        image: `${SITE_URL}${sede.photo}`,
        telephone: sede.phoneHref.replace("tel:", ""),
        email: COMPANY.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: sede.street,
          postalCode: sede.postalCode,
          addressLocality: sede.city,
          addressRegion: sede.province,
          addressCountry: "IT",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: sede.geo.lat,
          longitude: sede.geo.lng,
        },
        hasMap: sede.mapsUrl,
        openingHoursSpecification: sede.openingHoursSpecification.map((oh) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: oh.dayOfWeek,
          opens: oh.opens,
          closes: oh.closes,
        })),
        ...(sede.id === "giavera"
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: COMPANY.googleRatingNumeric,
                reviewCount: COMPANY.googleReviewCount,
                bestRating: 5,
                worstRating: 1,
              },
            }
          : {}),
      })),
    ],
  };
}

export function buildFaqJsonLd(faqs: FaqItem[] = HOME_FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildServiceJsonLd(line: ProductLine) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${line.title} — ${COMPANY.brandName}`,
    description: line.desc,
    provider: { "@id": `${SITE_URL}/#organization` },
    serviceType: line.title,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Provincia di Treviso" },
      ...COMUNI_SERVITI.map((comune) => ({ "@type": "City", name: comune })),
    ],
    url: `${SITE_URL}${line.route}`,
    image: `${SITE_URL}${line.imgDesktop}`,
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
