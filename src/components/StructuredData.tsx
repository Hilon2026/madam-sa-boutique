import React from "react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function StructuredData() {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BOUTIQUE_CONFIG.brand.name,
    legalName: BOUTIQUE_CONFIG.legal.legalBusinessName,
    description:
      "Discover timeless fashion inspiration and elegant style at Madam Sa Boutique, located in MCCH Society, Old Panvel, Maharashtra.",
    url: BOUTIQUE_CONFIG.brand.siteUrl,
    image: `${BOUTIQUE_CONFIG.brand.siteUrl}/images/og-image.jpg`,
    taxID: BOUTIQUE_CONFIG.legal.gstin,
    foundingDate: "2019-10-07",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 12, Plot 123, MCCH Society, Opp. MTNL",
      addressLocality: "Old Panvel",
      addressRegion: "Maharashtra",
      postalCode: "410206",
      addressCountry: "IN",
    },
    hasMap: BOUTIQUE_CONFIG.maps.directionsUrl,
  };

  if (BOUTIQUE_CONFIG.contact.phone) {
    jsonLd.telephone = BOUTIQUE_CONFIG.contact.phone;
  }
  if (BOUTIQUE_CONFIG.contact.email) {
    jsonLd.email = BOUTIQUE_CONFIG.contact.email;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
