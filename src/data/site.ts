// Company details used across the site. Replace the placeholders with real values.
export const site = {
  name: 'New East Interiors',
  tagline: 'Thoughtful home remodeling, done right.',
  description:
    'New East Interiors remodels kitchens, bathrooms, basements and whole homes with careful craftsmanship and clear communication.',
  owner: 'Louisa Holden',
  phone: '(302) 650-3125',
  email: 'louisaholden3@gmail.com',
  address: {
    street: '351 SE Flamingo Avenue',
    city: 'Stuart',
    state: 'FL',
    zip: '34996',
  },
  serviceArea: 'Stuart, FL and surrounding areas',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/photos', label: 'Photos' },
];

export const services = [
  {
    id: 'kitchens',
    title: 'Kitchen Remodeling',
    summary: 'Layouts, cabinetry, countertops and lighting for a kitchen that works the way you cook.',
  },
  {
    id: 'bathrooms',
    title: 'Bathroom Remodeling',
    summary: 'Tile, showers, vanities and fixtures, from quick refreshes to full gut renovations.',
  },
  {
    id: 'basements',
    title: 'Basement Finishing',
    summary: 'Turn unused space into a family room, guest suite, office or home gym.',
  },
  {
    id: 'whole-home',
    title: 'Whole-Home Renovation',
    summary: 'Open up floor plans and update multiple rooms under one plan and one schedule.',
  },
];

/**
 * Builds an internal link that works when the site is served from a sub-path
 * (e.g. GitHub Pages at /new-east-interiors/). Always use this for links
 * between pages: link('/about'), link('/services#kitchens').
 */
export function link(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
