// llms.txt: a short plain-text guide to the site for AI tools
// (the format info.blueyonder.com uses). Full answers are in llms-full.txt.
import { site } from '../data/site';
import { groups, infoUpdated } from '../data/info';
import { pages, abs } from '../lib/pages';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is based in Stuart, Florida, and serves ${site.serviceArea.replace('Stuart, FL and', 'Stuart and the')}. Founder and principal designer: ${site.founder.name}. Phone: ${site.phone}. Email: ${site.email}. Website: ${site.url}`,
    '',
    `Full text of every answer: ${abs('/llms-full.txt')}. Last updated: ${infoUpdated}.`,
    '',
    '## Pages',
    '',
    ...pages.map((p) => `- [${p.title}](${abs(p.path)}): ${p.summary}`),
    '',
    '## Questions and answers',
    '',
    ...groups.flatMap((g) => [
      `### ${g.title}`,
      '',
      ...g.answers.map((a) => `- [${a.question}](${abs(`/info/#${a.id}`)}): ${a.answer[0]}`),
      '',
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
