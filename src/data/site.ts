// Company details used across the site. Replace the placeholders with real values.
export const site = {
  name: 'New East Interiors',
  tagline: 'Residential Interior Design & Renovations in Stuart, FL',
  description:
    'New East Interiors is an independent interior design studio in Stuart, Florida, specializing in residential interiors, kitchen and bath design, custom window treatments, and residential renovations.',
  phone: '(302) 650-3125',
  email: 'contact@neweastinteriors.com',
  serviceArea: 'Stuart, FL and surrounding areas',
  url: 'https://www.neweastinteriors.com',
  founder: { name: 'Louisa Holden', title: 'Founder & Principal Designer' },
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Builds an internal link that works when the site is served from a sub-path
 * (set with `base` in astro.config.mjs). Always use this for links
 * between pages: link('/about'), link('/services#interior-design').
 */
export function link(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** Subject line filled in whenever someone clicks an email link on the site. */
export const emailSubject = 'General inquiry for New East Interiors';

/** Email link with the subject already filled in. Use this for every email link. */
export const mailto = `mailto:${site.email}?subject=${encodeURIComponent(emailSubject)}`;
