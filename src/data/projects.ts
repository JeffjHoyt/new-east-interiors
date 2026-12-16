import type { ImageMetadata } from 'astro';
import type { Photo } from './photos';

// Each project gets its own page at /portfolio/<slug>.
// Its photos come from src/assets/projects/<slug>/ in file-name order;
// the first one is the cover. See src/assets/projects/README.md.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** Alt text names the room and the project, e.g. "Kitchen and dining area, Edgewood Residence, Stuart, Florida". */
function photosFor({ slug, title, location }: Pick<Project, 'slug' | 'title' | 'location'>): Photo[] {
  return Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      // "03-kitchen-island-terrazzo.jpg" -> "Kitchen island terrazzo"
      const name = path
        .split('/')
        .pop()!
        .replace(/\.[^.]+$/, '')
        .replace(/^\d+[-_]/, '')
        .replace(/[-_]+/g, ' ');
      return { src: mod.default, alt: `${name.charAt(0).toUpperCase() + name.slice(1)}, ${title}, ${location}` };
    });
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  service: string;
  /** Leave out for finished projects. */
  status?: string;
  description: string[];
  photos: Photo[];
}

const list: Omit<Project, 'photos'>[] = [
  {
    slug: 'kalorama-loft',
    title: 'Kalorama Loft',
    location: 'Washington, D.C.',
    service: 'Interior Design',
    description: [
      "Set within an industrial loft in Washington's Kalorama neighborhood, the design embraces the residence's dramatic ceiling heights, expansive windows, and distinctive architectural geometry. Sculptural furnishings, rich textiles, and custom design elements introduce warmth and individuality while maintaining the openness of the space.",
    ],
  },
  {
    slug: 'the-bubble-house',
    title: 'The Bubble House',
    location: 'Hobe Sound, Florida',
    service: 'Residential Renovation',
    description: [
      "Originally constructed in 1954, this distinctive airform dome residence offers a unique example of experimental mid-century architecture. The renovation celebrates the home's unconventional form and architectural history while thoughtfully adapting its compact footprint for contemporary living.",
    ],
  },
  {
    slug: 'edgewood-residence',
    title: 'Edgewood Residence',
    location: 'Stuart, Florida',
    service: 'Residential Renovation',
    status: 'In Progress',
    description: [
      "A comprehensive residential renovation centered on improving spatial flow and functionality while retaining the home's original character. The design introduces a reconfigured floor plan, updated kitchen and bathrooms, and a considered material palette that complements the existing terrazzo flooring.",
    ],
  },
];

export const projects: Project[] = list.map((p) => ({ ...p, photos: photosFor(p) }));

/** "Stuart, Florida | Residential Renovation — In Progress" */
export function projectLine(p: Project): string {
  return `${p.location} | ${p.service}${p.status ? ` — ${p.status}` : ''}`;
}
