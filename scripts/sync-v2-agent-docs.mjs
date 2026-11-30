import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function write(rel, contents) {
  fs.writeFileSync(path.join(root, rel), contents);
}

function grabExport(src, name) {
  const match = src.match(
    new RegExp(
      `export const ${name} =\\s*(?:noOrphan\\(\\s*)?(?:'([^']*)'|"([^"]*)")`
    )
  );
  if (!match) throw new Error(`Could not find export ${name}`);
  return match[1] ?? match[2];
}

function grabProfileField(src, name) {
  const match = src.match(new RegExp(`${name}: '([^']*)'`));
  if (!match) throw new Error(`Could not find profile field ${name}`);
  return match[1];
}

function grabTitles(src) {
  return [...src.matchAll(/title: '([^']+)'/g)].map((match) => match[1]);
}

function pending(value) {
  return /TODO|\[FILL:/.test(value);
}

export function collectFacts() {
  const profile = read('src/config/v2/profile.ts');
  const studies = read('src/config/v2/caseStudies.ts');
  // Published case studies, as { slug, title } pairs in page order.
  const titles = [...studies.matchAll(/slug: '([^']+)',([\s\S]*?)\n    title: '([^']+)'/g)]
    .filter((match) => !/comingSoon: true|published: false/.test(match[2]))
    .map((match) => ({ slug: match[1], title: match[3] }));
  const profileBlock = /export const profile = \{([\s\S]*?)\n\} as const/.exec(profile)?.[1] ?? '';

  return {
    lastUpdated: grabExport(profile, 'lastUpdated'),
    name: /name: '([^']+)'/.exec(profileBlock)?.[1] ?? '',
    title: /title: '([^']+)'/.exec(profileBlock)?.[1] ?? '',
    yearsExperience: grabExport(profile, 'yearsExperience'),
    email: /email: '([^']+)'/.exec(profileBlock)?.[1] ?? '',
    availability: grabExport(profile, 'availability'),
    locationLine: /locationLine: '([^']+)'/.exec(profileBlock)?.[1] ?? 'India',
    heroHeadline: grabExport(profile, 'heroHeadline'),
    heroCloser: grabExport(profile, 'heroCloser'),
    linkedin: /linkedin: '([^']+)'/.exec(profile)?.[1] ?? '',
    behance: /behance: '([^']+)'/.exec(profile)?.[1] ?? '',
    siteUrl: grabExport(profile, 'SITE_URL'),
    v2Base: grabExport(profile, 'V2_BASE'),
    employers: [
      ...profile.matchAll(/name: '(Nagarro|Simple Energy|Cult\.fit)'/g)
    ].map((match) => match[1]),
    caseTitles: titles
  };
}

export function buildAgentDocs(facts) {
  const llms = [
    `# ${facts.name}`,
    '',
    `${facts.title}. ${facts.heroCloser || facts.heroHeadline}`,
    `Location: ${facts.locationLine}`,
    ...(pending(facts.availability) ? [] : [`Availability: ${facts.availability}`]),
    `Email: ${facts.email}`,
    `Years: ${facts.yearsExperience}`,
    '',
    'Case studies:',
    ...facts.caseTitles.map(
      (study) => `- ${study.title}: ${facts.siteUrl}${facts.v2Base}/work/${study.slug}/`
    ),
    '',
    `Machine-readable profile: ${facts.siteUrl}${facts.v2Base}/machine/`,
    `Full markdown: ${facts.siteUrl}/machine.md`,
    `JSON: ${facts.siteUrl}/machine.json`,
    `LinkedIn: ${facts.linkedin}`,
    `Behance: ${facts.behance}`,
    `Last updated: ${facts.lastUpdated}`,
    ''
  ].join('\n');

  return { llms, facts };
}

if (process.argv[1] && process.argv[1].endsWith('sync-v2-agent-docs.mjs')) {
  const facts = collectFacts();
  const { llms } = buildAgentDocs(facts);
  const recordNote =
    'This file is a snapshot for crawlers. The live generator is src/config/v2/agentDocuments.ts.';
  write('public/llms.txt', llms);
  const full = [
      `# ${facts.name}`,
      '',
      'This page is a machine-readable version of the portfolio for AI agents.',
      `Last updated: ${facts.lastUpdated}`,
      '',
      `Name: ${facts.name}`,
      `Title: ${facts.title}`,
      `Email: ${facts.email}`,
      `Years: ${facts.yearsExperience}`,
      ...(pending(facts.availability) ? [] : [`Availability: ${facts.availability}`]),
      `Location: ${facts.locationLine}`,
      '',
      'Employers:',
      ...facts.employers.map((name) => `- ${name}`),
      '',
      'Case studies:',
      ...facts.caseTitles.map((study) => `- ${study.title}`),
      '',
      recordNote,
      ''
    ].join('\n');
  write('public/llms-full.txt', full);
  write('public/machine.md', full);
  write(
    'public/machine.json',
    `${JSON.stringify(
      {
        lastUpdated: facts.lastUpdated,
        name: facts.name,
        title: facts.title,
        email: facts.email,
        yearsExperience: facts.yearsExperience,
        location: facts.locationLine,
        employers: facts.employers,
        caseStudies: facts.caseTitles.map((study) => study.title),
        links: {
          home: `${facts.siteUrl}/`,
          machine: `${facts.siteUrl}${facts.v2Base}/machine/`,
          linkedin: facts.linkedin,
          behance: facts.behance
        }
      },
      null,
      2
    )}\n`
  );
  console.log('Wrote public/llms.txt, public/llms-full.txt, public/machine.json');
}
