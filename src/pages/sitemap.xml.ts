// sitemap.xml: the list of pages search engines should index,
// including the info page, which isn't linked from the menu.
import { pages, abs } from '../lib/pages';
import { infoUpdated } from '../data/info';

export function GET() {
  const urls = pages
    .map((p) => `  <url><loc>${abs(p.path)}</loc>${p.path === '/info/' ? `<lastmod>${infoUpdated}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
