// Regenerates llms.txt and sitemap.xml from profile.json.
// No dependencies: run with `node scripts/build.mjs` from the repo root.
import { readFileSync, writeFileSync } from 'node:fs';

const p = JSON.parse(readFileSync('profile.json', 'utf8'));
const link = (name, url) => (url ? `[${name}](${url})` : name);

const llms = [
  `# ${p.name}`,
  '',
  `> ${p.summary}`,
  '',
  '## What I do',
  ...p.whatIDo.map((l) => `- ${l}`),
  '',
  '## Projects',
  ...p.projects.map((x) => `- ${link(x.name, x.url)}: ${x.note}`),
  '',
  '## Education',
  ...p.education.map((e) => `- ${e}`),
  '',
  '## Certifications',
  ...p.certifications.map((c) => `- ${c}`),
  '',
  '## Free resources (Spanish)',
  ...p.resources.map((r) => `- ${link(r.name, p.site + r.path)}`),
  '',
  '## Collaborations',
  p.collaborations,
  '',
  '## Contact',
  `- [LinkedIn](${p.contact.linkedin})`,
  `- Email: ${p.contact.email}`,
  `- Languages: ${p.contact.languages}`,
  '',
].join('\n');
writeFileSync('llms.txt', llms);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...p.pages.map((path) => `  <url><loc>${p.site}${path}</loc><lastmod>${p.updated}</lastmod></url>`),
  '</urlset>',
  '',
].join('\n');
writeFileSync('sitemap.xml', sitemap);

console.log('llms.txt and sitemap.xml written');
