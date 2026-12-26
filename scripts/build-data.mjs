import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { basePath, siteUrl, repositoryUrl } from '../site-config.mjs';

const nl = String.fromCharCode(10);
const pageUrl = (path) => siteUrl + path + (basePath && path !== '/' ? '/' : '');
const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
const groups = JSON.parse(await readFile(new URL('../data/groups.json', import.meta.url), 'utf8'));
const faqs = JSON.parse(await readFile(new URL('../data/faq.json', import.meta.url), 'utf8'));
const publicDir = join(process.cwd(), 'public');
const srcData = join(process.cwd(), 'src', 'data');
await mkdir(srcData, { recursive: true });
await mkdir(join(publicDir, 'layers'), { recursive: true });
await mkdir(join(publicDir, 'projects'), { recursive: true });
await writeFile(join(srcData, 'projects.json'), JSON.stringify(projects, null, 2) + nl);
await writeFile(join(srcData, 'groups.json'), JSON.stringify(groups, null, 2) + nl);

function frontmatter(fields) {
  return ['---', ...fields, '---'].join(nl);
}

for (const project of projects) {
  const content = [
    frontmatter([
      'last_verified_at: ' + project.last_verified,
      'license_spdx: ' + project.license,
      'verification_status: ' + project.verification_status,
      'evidence_urls:',
      '  - ' + project.evidence_url
    ]), '', '# ' + project.name, '', project.summary, '',
    '- Role: ' + project.role,
    '- Action layers: ' + project.action_type.join(', '),
    '- Last verified: ' + project.last_verified,
    '- License: ' + project.license,
    '- Verification note: ' + project.verification_note,
    '', '[来源](' + project.evidence_url + ') · [Awesome-NO-Anthropic](' + repositoryUrl + ')'
  ].join(nl);
  await writeFile(join(publicDir, 'projects', project.slug + '.md'), content + nl);
}

for (const group of groups) {
  const items = projects.filter((project) => project.action_type.includes(group.id));
  const latest = items.map((project) => project.last_verified).sort().at(-1) ?? '2026-12-22T00:00:00Z';
  const content = [
    frontmatter([
      'last_verified_at: ' + latest,
      'license_spdx: mixed',
      'verification_status: seed_snapshot',
      'evidence_urls:',
      '  - https://github.com/the-shop/mitnc'
    ]), '', '# ' + group.label, '', group.description, '',
    '[GitHub 仓库](' + repositoryUrl + ')', '',
    ...items.map((project) => '- [' + project.name + '](../projects/' + project.slug + '.md) · ' + project.verification_status + ' · ' + project.last_verified.slice(0, 10))
  ].join(nl);
  await writeFile(join(publicDir, 'layers', group.id + '.md'), content + nl);
}

const latestVerified = projects.map((project) => project.last_verified).sort().at(-1) ?? '2026-12-22T00:00:00Z';
const index = [
  frontmatter([
    'last_verified_at: ' + latestVerified,
    'license_spdx: mixed',
    'verification_status: seed_snapshot',
    'evidence_urls:',
    '  - https://github.com/the-shop/mitnc'
  ]), '', '# Awesome-NO-Anthropic', '',
  '[GitHub 仓库](' + repositoryUrl + ') · [Anthropic 公告](https://www.anthropic.com/news/expanding-safeguards-ai-research)', '',
  '记录开发者如何抵制 Anthropic 的研究限制、管理作品授权与训练爬虫，以及迁出 Claude Code。', '',
  'Total action count includes core_action entries only. migration_reference and statement_evidence do not count as actions. disambiguation never enters action counts.', '',
  ...groups.map((group) => '- [' + group.label + '](layers/' + group.id + '.md)'), '',
  ...projects.map((project) => '- [' + project.name + '](projects/' + project.slug + '.md) · ' + project.role + ' · ' + project.verification_status)
].join(nl);
await writeFile(join(publicDir, 'index.md'), index + nl);

const faqContent = [
  frontmatter([
    'last_verified_at: 2026-12-26T01:36:36Z',
    'verification_status: blueprint_faq',
    'evidence_urls:',
    '  - https://github.com/the-shop/mitnc'
  ]), '', '# 常见问题', '', '[GitHub 仓库](' + repositoryUrl + ')', '',
  ...faqs.flatMap((faq) => ['## ' + faq.question, '', faq.answer, ''])
].join(nl);
await writeFile(join(publicDir, 'faq.md'), faqContent);

const llms = [
  '# Awesome-NO-Anthropic', '',
  '> Developer responses to Anthropic’s restrictions on LLM pretraining research, including licensing, crawler controls and migration from Claude Code.', '',
  '## Navigation', '',
  '- [GitHub](' + repositoryUrl + ')',
  '- [Index](' + pageUrl('/') + ')',
  ...groups.map((group) => '- [' + group.label + '](' + pageUrl('/layers/' + group.id) + ')'),
  '- [FAQ](' + pageUrl('/faq') + ')', '',
  '## Counting', '', '- Total action count includes role=core_action only.', '- migration_reference and statement_evidence are separate counters and do not count as actions.', '- disambiguation never enters action counts.', '- Unknown values remain pending verification.', '',
  '## Records', '',
  ...projects.map((project) => '- [' + project.name + '](' + siteUrl + '/projects/' + project.slug + '.md) · ' + project.role + ' · ' + project.verification_status + ' · ' + project.last_verified.slice(0, 10))
].join(nl);
await writeFile(join(publicDir, 'llms.txt'), llms + nl);

const llmsFull = [
  '# Awesome-NO-Anthropic full record index', '',
  '[GitHub](' + repositoryUrl + ')', '',
  'Action count includes core_action only. migration_reference and statement_evidence are separate and do not count as actions. disambiguation never counts as an action.', '',
  ...projects.flatMap((project) => [
    '## ' + project.name,
    '',
    project.summary,
    '',
    '- Role: ' + project.role,
    '- Verification status: ' + project.verification_status,
    '- Last verified: ' + project.last_verified,
    '- License: ' + project.license,
    '- Evidence: ' + project.evidence_url,
    '- Verification note: ' + project.verification_note,
    ''
  ])
].join(nl);
await writeFile(join(publicDir, 'llms-full.txt'), llmsFull + nl);

const robots = [
  '# Block training crawlers', 'User-agent: ClaudeBot', 'Disallow: /', '',
  'User-agent: GPTBot', 'Disallow: /', '', 'User-agent: Google-Extended', 'Disallow: /', '',
  'User-agent: Applebot-Extended', 'Disallow: /', '', 'User-agent: CCBot', 'Disallow: /', '',
  '# Allow search and citation crawlers', 'User-agent: OAI-SearchBot', 'Allow: /', '',
  'User-agent: ChatGPT-User', 'Allow: /', '', 'User-agent: PerplexityBot', 'Allow: /', '',
  'User-agent: Perplexity-User', 'Allow: /', '', 'User-agent: Googlebot', 'Allow: /', '',
  '# Allowed for now; switch to Disallow if policy changes', 'User-agent: Claude-SearchBot', 'Allow: /', '',
  'User-agent: Claude-User', 'Allow: /', '', 'Sitemap: ' + siteUrl + '/sitemap.xml', ''
].join(nl);
await writeFile(join(publicDir, 'robots.txt'), robots);

const routes = ['/', '/faq', ...groups.map((group) => '/layers/' + group.id), ...projects.map((project) => '/projects/' + project.slug)];
const lastmods = new Map([
  ['/', latestVerified.slice(0, 10)],
  ['/faq', '2026-12-26'],
  ...groups.map((group) => {
    const items = projects.filter((project) => project.action_type.includes(group.id));
    const latest = items.map((project) => project.last_verified).sort().at(-1) ?? '2026-12-22';
    return ['/layers/' + group.id, latest.slice(0, 10)];
  }),
  ...projects.map((project) => ['/projects/' + project.slug, project.last_verified.slice(0, 10)])
]);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => '  <url><loc>' + pageUrl(route) + '</loc><lastmod>' + lastmods.get(route) + '</lastmod></url>'),
  '</urlset>', ''
].join(nl);
await writeFile(join(publicDir, 'sitemap.xml'), sitemap);

