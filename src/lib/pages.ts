// Every public page, for sitemap.xml and llms.txt.
// Paths end in "/" because that's the address GitHub Pages serves.
import { site } from '../data/site';
import { projects } from '../data/projects';

export interface PageEntry {
  path: string;
  title: string;
  summary: string;
}

export const pages: PageEntry[] = [
  { path: '/', title: 'Home', summary: `${site.name}: residential interior design and renovations in Stuart, Florida.` },
  { path: '/about/', title: 'About', summary: `The studio, founder ${site.founder.name}, and how projects work.` },
  { path: '/services/', title: 'Services', summary: 'Interior design, residential renovations, kitchen and bath design, and custom window treatments.' },
  { path: '/portfolio/', title: 'Portfolio', summary: 'Selected projects.' },
  ...projects.map((p) => ({ path: `/portfolio/${p.slug}/`, title: p.title, summary: p.description[0] })),
  { path: '/contact/', title: 'Contact', summary: `Phone ${site.phone}, email ${site.email}.` },
  { path: '/info/', title: 'FAQ', summary: `Questions and answers about ${site.name}.` },
];

export const abs = (path: string) => new URL(path, site.url).href;
