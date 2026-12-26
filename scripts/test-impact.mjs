import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../public/impact.js', import.meta.url), 'utf8');
const project = 'https://aplus-nexus.github.io/Awesome-NO-Anthropic/';
function collect(url, referrer = '', navigator = {}) {
  const events = [];
  runInNewContext(source, {
    location: new URL(url), URL, document: { referrer }, navigator, window: {},
    fetch: async (endpoint, options) => { events.push({ endpoint, options }); }
  });
  return events;
}
const [hit] = collect(project + 'faq/?utm_source=bing#x', 'https://www.google.com/search?q=private');
assert.equal(hit.endpoint, 'https://eminder.yunchengai.site/api/impact/collect');
assert.equal(hit.options.credentials, 'omit');
assert.equal(hit.options.referrerPolicy, 'origin');
assert.deepEqual(JSON.parse(hit.options.body), {
  site: 'awesome-no-anthropic', event: 'pageview', path: '/Awesome-NO-Anthropic/faq/', referrer: 'https://www.google.com'
});
assert.equal(JSON.parse(collect(project + '?utm_source=google')[0].options.body).referrer, '');
assert.equal(collect(project, '', { doNotTrack: '1' }).length, 0);
assert.equal(collect(project, '', { globalPrivacyControl: true }).length, 0);
for (const other of ['https://aplus-nexus.github.io/', 'https://aplus-nexus.github.io/another/', 'http://localhost:4321/Awesome-NO-Anthropic/']) {
  assert.equal(collect(other).length, 0);
}
