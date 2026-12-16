// Questions and answers for the info page (/info), llms.txt and llms-full.txt.
// The info page isn't linked from the menu; search engines and AI tools find it
// through the sitemap and llms.txt. It follows the info.blueyonder.com pattern:
// question headings, a direct one-sentence answer first, then detail.
//
// Only put facts here that are true and already stated on the site.
import { site } from './site';
import { services } from './services';
import { projects, projectLine } from './projects';

/** Bump this whenever the answers change. */
export const infoUpdated = '2026-12-15';

export interface Answer {
  id: string;
  question: string;
  /** First paragraph: the direct answer. Further paragraphs: detail. */
  answer: string[];
  /** Optional bullet list shown after the answer. */
  list?: string[];
  /** Page on the main site to read more. */
  more?: { label: string; path: string };
}

export interface Group {
  id: string;
  title: string;
  answers: Answer[];
}

const serviceNames = services.map((s) => s.title.toLowerCase());
const serviceList = `${serviceNames.slice(0, -1).join(', ')}, and ${serviceNames.at(-1)}`;

export const groups: Group[] = [
  {
    id: 'about',
    title: `About ${site.name}`,
    answers: [
      {
        id: 'what-is-new-east-interiors',
        question: `What is ${site.name}?`,
        answer: [
          `${site.name} is an independent interior design studio based in Stuart, Florida, specializing in residential interiors, kitchen and bath design, custom window treatments, and residential renovations.`,
          'The studio combines creative design with technical expertise, emphasizing architectural character, functionality, and thoughtful material selections.',
        ],
        more: { label: 'About', path: '/about' },
      },
      {
        id: 'where-is-new-east-interiors-located',
        question: `Where is ${site.name} located, and what areas does it serve?`,
        answer: [
          `${site.name} is based in Stuart, Florida, and serves ${site.serviceArea.replace('Stuart, FL and', 'Stuart and the')} on Florida's Treasure Coast.`,
          'Its portfolio also includes work outside Florida, such as the Kalorama Loft in Washington, D.C.',
        ],
      },
      {
        id: 'who-founded-new-east-interiors',
        question: `Who founded ${site.name}?`,
        answer: [
          `${site.name} was founded by ${site.founder.name}, its ${site.founder.title}.`,
          `Originally from Wilmington, Delaware, ${site.founder.name.split(' ')[0]} spent several years in New York City, where she earned her Bachelor of Fine Arts in Interior Design from the New York School of Interior Design. Her professional background spans interior design, classical architecture, real estate, and residential development.`,
          'Since relocating to South Florida, she has focused on residential design and renovation, combining her formal design education with hands-on experience in property investment, construction planning, and project coordination.',
        ],
        more: { label: 'About', path: '/about' },
      },
      {
        id: 'design-approach',
        question: `What is ${site.name}' design approach?`,
        answer: [
          `${site.name}' approach balances creative expression with practical considerations, with an appreciation for design history, craftsmanship, and the relationship between old and new.`,
          'The studio believes successful interiors should feel distinctive, functional, and authentic to both the architecture and the people who inhabit them.',
        ],
      },
    ],
  },
  {
    id: 'services',
    title: 'Services',
    answers: [
      {
        id: 'what-services',
        question: `What services does ${site.name} offer?`,
        answer: [
          `${site.name} offers four residential design services: ${serviceList}.`,
          'From comprehensive interiors and renovations to specialized kitchen, bath, and window treatment design, services are tailored to the individual needs of each project.',
        ],
        list: services.map((s) => s.title),
        more: { label: 'Services', path: '/services' },
      },
      ...services.map(
        (s): Answer => ({
          id: s.id,
          question: `What does ${site.name}' ${s.title.toLowerCase()} service include?`,
          answer: [
            `${site.name}' ${s.title.toLowerCase()} service covers ${s.items
              .map((i) => i.charAt(0).toLowerCase() + i.slice(1))
              .join('; ')}.`,
            s.summary,
          ],
          list: s.items,
          more: { label: s.title, path: `/services#${s.id}` },
        }),
      ),
    ],
  },
  {
    id: 'process',
    title: 'Process',
    answers: [
      {
        id: 'how-does-a-project-work',
        question: `How does a project with ${site.name} work?`,
        answer: [
          'Every project moves through four phases: Discovery, Concept & Design, Design Development, and Implementation.',
          'Each project begins with an understanding of the client, the property, and the vision for the space. The process is collaborative and tailored to the scale, scope, and individual requirements of each project.',
        ],
        list: [
          "Discovery: establishing the project's objectives, aesthetic direction, functional requirements, budget, and scope of work.",
          'Concept & Design: developing a cohesive design direction through space planning, material exploration, furnishings, and architectural considerations.',
          'Design Development: refining selections, preparing drawings and specifications, and coordinating with vendors, contractors, and trades.',
          'Implementation: overseeing the design-related aspects of procurement, fabrication, and installation so the details align with the design intent.',
        ],
        more: { label: 'About', path: '/about' },
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    answers: [
      {
        id: 'what-projects',
        question: `What projects has ${site.name} worked on?`,
        answer: [
          `${site.name}' portfolio includes ${projects.map((p) => p.title).join(', ').replace(/, ([^,]*)$/, ', and $1')}.`,
        ],
        list: projects.map((p) => `${p.title}: ${projectLine(p)}`),
        more: { label: 'Portfolio', path: '/portfolio' },
      },
      ...projects.map(
        (p): Answer => ({
          id: p.slug,
          question: `What is the ${p.title.replace(/^The /, '')} project?`,
          answer: [
            `${p.title} is a ${p.service.toLowerCase()} project by ${site.name} in ${p.location}${p.status ? ', currently in progress' : ''}.`,
            ...p.description,
          ],
          more: { label: p.title, path: `/portfolio/${p.slug}` },
        }),
      ),
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    answers: [
      {
        id: 'how-to-contact',
        question: `How do I contact ${site.name} or start a project?`,
        answer: [
          `Call ${site.phone} or email ${site.email} to discuss your project with ${site.name}.`,
        ],
        more: { label: 'Contact', path: '/contact' },
      },
    ],
  },
];

export const allAnswers = groups.flatMap((g) => g.answers);
