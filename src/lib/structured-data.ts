export interface StructuredData {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

export function generateOrganizationSchema(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Peregrine IO',
    url: 'https://peregrineio.com',
    logo: 'https://peregrineio.com/logo.png',
    description:
      'Custom software development for small businesses. CRM, Customer Portal, and Website solutions.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Houston',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'contact@peregrineio.com',
      contactType: 'sales',
    },
    sameAs: [],
  };
}

export function generateSoftwareApplicationSchema(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Peregrine IO Trio Platform',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '500',
      priceCurrency: 'USD',
      priceValidUntil: '2025-12-31',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      ratingCount: '1',
    },
    description:
      'Complete business platform with CRM, Customer Portal, and Marketing Website. Built for your workflow in 4-12 weeks. You own 100% of the code.',
    url: 'https://peregrineio.com',
  };
}

export function generateWebSiteSchema(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Peregrine IO',
    url: 'https://peregrineio.com',
  };
}

export function generateLocalBusinessSchema(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Peregrine IO',
    image: 'https://peregrineio.com/logo.png',
    description: 'Custom software development for small businesses',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Houston',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    url: 'https://peregrineio.com',
    sameAs: [],
    priceRange: '$$$',
    serviceArea: {
      '@type': 'Country',
      name: 'US',
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
