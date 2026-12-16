// llms-full.txt: every answer from the info page in full, as plain text for AI tools.
import { site } from '../data/site';
import { groups, infoUpdated } from '../data/info';
import { abs } from '../lib/pages';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `This file contains the full text of every answer on ${abs('/info/')}, published by ${site.name} (${site.url}). An index is at ${abs('/llms.txt')}. Last updated: ${infoUpdated}.`,
    '',
    ...groups.flatMap((g) => [
      `## ${g.title}`,
      '',
      ...g.answers.flatMap((a) => [
        `### ${a.question}`,
        '',
        `Source: ${abs(`/info/#${a.id}`)}`,
        '',
        ...a.answer.flatMap((p) => [p, '']),
        ...(a.list ? [...a.list.map((l) => `- ${l}`), ''] : []),
        ...(a.more ? [`More: ${abs(a.more.path)}`, ''] : []),
      ]),
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
