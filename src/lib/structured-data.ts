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
      'Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas.',
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Aurora',
        addressRegion: 'CO',
        addressCountry: 'US',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Houston',
        addressRegion: 'TX',
        addressCountry: 'US',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'admin@peregrineio.com',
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
      price: '350',
      priceCurrency: 'USD',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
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
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://peregrineio.com/#aurora',
        name: 'Peregrine IO — Aurora',
        image: 'https://peregrineio.com/logo.png',
        description: 'Custom software and marketing for service businesses in the Aurora and Denver metro area.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Aurora',
          addressRegion: 'CO',
          addressCountry: 'US',
        },
        url: 'https://peregrineio.com',
        priceRange: '$$-$$$$',
        areaServed: [
          { '@type': 'City', name: 'Aurora' },
          { '@type': 'City', name: 'Denver' },
          { '@type': 'AdministrativeArea', name: 'Colorado' },
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://peregrineio.com/#houston',
        name: 'Peregrine IO — Houston',
        image: 'https://peregrineio.com/logo.png',
        description: 'Custom software and marketing for service businesses in the Houston metro area.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Houston',
          addressRegion: 'TX',
          addressCountry: 'US',
        },
        url: 'https://peregrineio.com',
        priceRange: '$$-$$$$',
        areaServed: [
          { '@type': 'City', name: 'Houston' },
          { '@type': 'AdministrativeArea', name: 'Texas' },
        ],
      },
    ],
  } as unknown as StructuredData;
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
