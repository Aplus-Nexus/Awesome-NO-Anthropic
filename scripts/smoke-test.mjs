const base = process.argv[2];
if (!base) throw new Error('Usage: node scripts/smoke-test.mjs <base-url>');
const agents = ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'];
const site = new URL(base.endsWith('/') ? base : base + '/');
const routes = ['/', '/faq'];
let failures = 0;
for (const agent of agents) {
  for (const route of routes) {
    const response = await fetch(new URL(route.slice(1), site), { headers: { 'user-agent': agent } });
    const html = await response.text();
    const expected = route === '/' ? 'Track the' : 'MITNC-1.0';
    const found = html.includes(expected);
    const passed = response.status === 200 && found;
    console.log((passed ? 'PASS ' : 'FAIL ') + agent + ' ' + route + ' status=' + response.status + ' initial_html=' + found);
    if (!passed) failures++;
  }
}
if (failures) process.exitCode = 1;
