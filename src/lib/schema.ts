// Structured data (schema.org JSON-LD) shared by every page.
// Search engines and AI tools read this to learn who the business is, where it
// works and who runs it. Each thing has an @id so pages can point to it
// instead of repeating it. Only state facts that are already on the site.
import { site } from '../data/site';
import { services } from '../data/services';

export const ids = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
  founder: `${site.url}/about/#louisa-holden`,
};

/** "(302) 650-3125" -> "+1-302-650-3125" */
export const telephone = `+1-${site.phone.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`;

export function business(logo?: string) {
  return {
    '@type': ['HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': ids.business,
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: `${site.url}/`,
    email: site.email,
    telephone,
    ...(logo ? { image: logo, logo } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Stuart',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    founder: { '@id': ids.founder },
    employee: { '@id': ids.founder },
    knowsAbout: [
      'Residential interior design',
      ...services.map((s) => s.title),
      'Space planning',
      'Custom millwork',
      'Mid-century architecture',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Residential design services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.summary,
          url: `${site.url}/services/#${s.id}`,
          provider: { '@id': ids.business },
        },
      })),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone,
      email: site.email,
      availableLanguage: 'English',
    },
  };
}

export function founder(image?: string) {
  return {
    '@type': 'Person',
    '@id': ids.founder,
    name: site.founder.name,
    jobTitle: site.founder.title,
    url: `${site.url}/about/`,
    ...(image ? { image } : {}),
    worksFor: { '@id': ids.business },
    homeLocation: { '@type': 'Place', name: 'South Florida' },
    birthPlace: { '@type': 'Place', name: 'Wilmington, Delaware' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'New York School of Interior Design' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Bachelor of Fine Arts in Interior Design',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'New York School of Interior Design' },
    },
    knowsAbout: ['Interior design', 'Classical architecture', 'Real estate', 'Residential development'],
  };
}

export const website = {
  '@type': 'WebSite',
  '@id': ids.website,
  url: `${site.url}/`,
  name: site.name,
  description: site.description,
  publisher: { '@id': ids.business },
  inLanguage: 'en-US',
};

/** Breadcrumb trail, e.g. [['Portfolio', '/portfolio/'], ['Kalorama Loft', '/portfolio/kalorama-loft/']]. */
export function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, site.url).href,
    })),
  };
}
