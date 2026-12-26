import { repositoryUrl } from '../site-config.mjs';

const base = process.argv[2];
if (!base) throw new Error('Usage: node scripts/smoke-test.mjs <base-url>');
const agents = ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'];
const site = new URL(base.endsWith('/') ? base : base + '/');
const routes = ['/', '/faq/', '/layers/license/', '/projects/the-shop-mitnc/'];
let failures = 0;
for (const agent of agents) {
  for (const route of routes) {
    const response = await fetch(new URL(route.slice(1), site), { headers: { 'user-agent': agent } });
    const html = await response.text();
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i)?.[1] ?? '';
    const found = header.includes('href="' + repositoryUrl + '"') && header.includes('Star on GitHub')
      && html.includes('<h1') && (route !== '/' || html.includes('研究双重标准'));
    const tracker = new URL('impact.js', site);
    const passed = response.status === 200 && found && html.includes('src="' + tracker.pathname + '"');
    console.log((passed ? 'PASS ' : 'FAIL ') + agent + ' ' + route + ' status=' + response.status + ' initial_html=' + found);
    if (!passed) failures++;
  }
}
if (failures) process.exitCode = 1;
