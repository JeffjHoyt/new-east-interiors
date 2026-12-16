// robots.txt: lets every search engine and AI crawler read the whole site,
// and points them to the sitemap and llms.txt.
import { abs } from '../lib/pages';

export function GET() {
  return new Response(
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${abs('/sitemap.xml')}`, `Llms-txt: ${abs('/llms.txt')}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
