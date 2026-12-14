export function GlobalJsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://drcleanx.com/#organization",
    name: "drcleanx",
    legalName: "drcleanx",
    alternateName: ["drcleanx.com", "DrCleanX", "Dr Cleanx", "Dr Clean X"],
    url: "https://drcleanx.com",
    logo: "https://drcleanx.com/drcleanx-logo.png",
    image: "https://drcleanx.com/drcleanx-hero-blue.png",
    description:
      "drcleanx is an Indian home care and cleaning products brand based in Tarakeswar, Hooghly, West Bengal, offering floor cleaners, streak-free glass cleaners, toilet cleaners, citrus dishwash gels, kitchen degreasers, bathroom descalers, and fabric fresheners.",
    knowsAbout: [
      "Floor Cleaner Liquid",
      "Triple Action Floor Cleaner",
      "Streak-Free Glass Cleaner Spray",
      "Toilet Bowl Cleaner",
      "Citrus Dishwash Gel",
      "Kitchen Degreaser Spray",
      "Bathroom Descaler",
      "Multi-Surface Cleaner",
      "Fabric Freshener Mist",
      "Home Cleaning Supplies",
      "Cleaning Accessories",
      "Baby Safe Cleaners",
      "Pet Safe Cleaners",
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    founder: {
      "@type": "Person",
      name: "Arnab Patra",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tarakeswar",
      addressLocality: "Hooghly",
      addressRegion: "West Bengal",
      postalCode: "712410",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+913212458807",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["en", "hi", "bn"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+917865913249",
        contactType: "WhatsApp support",
        areaServed: "IN",
        availableLanguage: ["en", "hi", "bn"],
      },
    ],
    email: "info@drcleanx.com",
    sameAs: [
      "https://www.facebook.com/profile.php?id=61593675178062",
      "https://www.instagram.com/drcleanx_official/?hl=en",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://drcleanx.com/#website",
    url: "https://drcleanx.com",
    name: "drcleanx",
    alternateName: "drcleanx Home Care",
    description:
      "Buy floor cleaner, glass cleaner, toilet cleaner, dishwash gel, and everyday home cleaning essentials online in India from drcleanx.",
    publisher: {
      "@id": "https://drcleanx.com/#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://drcleanx.com/shop?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        id="schema-org"
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        id="schema-website"
        type="application/ld+json"
      />
    </>
  );
}
