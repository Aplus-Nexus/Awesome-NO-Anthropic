import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const dataDir = join(root, 'data');
const snapshotsDir = join(dataDir, 'snapshots');
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('GITHUB_TOKEN is required');

const now = new Date();
const nowIso = now.toISOString();
const projectsPath = join(dataDir, 'projects.json');
const cachePath = join(dataDir, 'refresh-cache.json');
const summaryPath = join(dataDir, 'refresh-summary.json');
const discoveredPath = join(dataDir, 'discovered-repositories.json');
const projects = JSON.parse(await readFile(projectsPath, 'utf8'));
const cache = await readJson(cachePath, { sources: {} });
cache.sources ||= {};
const discovered = await readJson(discoveredPath, {});

const apiHeaders = {
  authorization: 'Bearer ' + token,
  accept: 'application/vnd.github+json',
  'x-github-api-version': '2022-11-28',
  'user-agent': 'Awesome-NO-Anthropic-refresh'
};
const rawHeaders = {
  authorization: 'Bearer ' + token,
  accept: 'text/plain',
  'user-agent': 'Awesome-NO-Anthropic-refresh'
};
const stats = {
  run_at: nowIso,
  repositories_attempted: 0,
  records_refreshed: 0,
  records_changed: 0,
  records_unchanged: 0,
  license_sources_fetched: 0,
  readme_sources_fetched: 0,
  not_modified_responses: 0,
  request_failures: 0,
  search_slices_attempted: 0,
  search_requests: 0,
  search_items_seen: 0,
  discovered_candidates: 0,
  discovered_new: 0,
  discovered_changed: 0,
  special_sources: {
    declauded_adopters: 'not_run',
    robotic_rules: 'not_run'
  },
  quota_warning: false,
  rate_limit_remaining_minimum: null,
  incomplete: [
    'D1/R2 snapshots are not enabled in the MVP. Raw source files are kept under data/snapshots/.',
    'New search candidates remain in data/discovered-repositories.json until manually classified.',
    'Bulk-relicense owner totals remain pending until owner-level history data is supplied.'
  ]
};

function githubRepo(url) {
  const match = String(url || '').match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/i);
  return match ? { owner: match[1], repo: match[2].replace(/\.git$/, '') } : null;
}

function snapshotAbsolute(path) {
  return join(root, path);
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return fallback;
  }
}

async function readSnapshot(path) {
  if (!path) return null;
  try {
    return await readFile(snapshotAbsolute(path), 'utf8');
  } catch {
    return null;
  }
}

async function saveSnapshot(path, body) {
  const fullPath = snapshotAbsolute(path);
  await mkdir(dirname(fullPath), { recursive: true });
  await writeFile(fullPath, body);
}

function updateRateLimit(response) {
  const remaining = Number(response.headers.get('x-ratelimit-remaining'));
  if (!Number.isFinite(remaining)) return;
  if (stats.rate_limit_remaining_minimum === null || remaining < stats.rate_limit_remaining_minimum) {
    stats.rate_limit_remaining_minimum = remaining;
  }
  if (remaining < 100) stats.quota_warning = true;
}

async function request(url, headers, options = {}) {
  const previous = cache.sources[url] || {};
  const requestHeaders = { ...headers };
  const snapshotPath = options.snapshot || previous.snapshot || null;
  if (snapshotPath && previous.last_modified) requestHeaders['if-modified-since'] = previous.last_modified;
  if (snapshotPath && previous.etag) requestHeaders['if-none-match'] = previous.etag;
  const response = await fetch(url, { headers: requestHeaders });
  updateRateLimit(response);
  const entry = {
    ...previous,
    checked_at: nowIso,
    status: response.status,
    etag: response.headers.get('etag') || previous.etag || null,
    last_modified: response.headers.get('last-modified') || previous.last_modified || null,
    snapshot: snapshotPath
  };
  cache.sources[url] = entry;
  if (response.status === 304) {
    stats.not_modified_responses++;
    return { ok: true, notModified: true, body: await readSnapshot(snapshotPath), status: 304, entry };
  }
  if (!response.ok) {
    stats.request_failures++;
    return { ok: false, notModified: false, body: null, status: response.status, entry };
  }
  const body = await response.text();
  if (snapshotPath) await saveSnapshot(snapshotPath, body);
  return { ok: true, notModified: false, body, status: response.status, entry };
}

async function githubJson(url, snapshot) {
  const result = await request(url, apiHeaders, { snapshot });
  if (!result.ok || result.body === null) return { ...result, value: null };
  try {
    return { ...result, value: JSON.parse(result.body) };
  } catch {
    stats.request_failures++;
    return { ...result, ok: false, value: null };
  }
}

function decodeContent(value) {
  if (!value || value.encoding !== 'base64' || typeof value.content !== 'string') return null;
  return Buffer.from(value.content.replace(/\s/g, ''), 'base64').toString('utf8');
}

function rawPath(owner, repo, branch, filePath) {
  const encodedPath = filePath.split('/').map(encodeURIComponent).join('/');
  return 'https://raw.githubusercontent.com/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/' + encodeURIComponent(branch) + '/' + encodedPath;
}

function firstScreen(text) {
  return text.slice(0, 6000);
}

function stableProject(project) {
  const copy = structuredClone(project);
  delete copy.last_verified;
  delete copy.source_checks;
  return JSON.stringify(copy);
}

function dateWindow(afterDays, beforeDays) {
  const start = new Date(now);
  const end = new Date(now);
  start.setUTCDate(start.getUTCDate() - beforeDays);
  end.setUTCDate(end.getUTCDate() - afterDays);
  return start.toISOString().slice(0, 10) + '..' + end.toISOString().slice(0, 10);
}

const README_NOTICE_RE = /LicenseRef-MITNC-1\.0|MITNC-1\.0|MIT\s*\+\s*NO\s*CLAUDE|declauded|ClaudeBot/i;
const DECLAUDED_BADGE_RE = /declauded(?:\.svg|\.png|\.webp)?|badge[^\n]{0,120}declauded|declauded[^\n]{0,120}badge/i;
const MITNC_LICENSE_RE = /LicenseRef-MITNC-1\.0|MITNC-1\.0|MIT\s*\+\s*NO\s*CLAUDE/i;

const repositoryMeta = new Map();
for (const project of projects) {
  const repoInfo = githubRepo(project.repo_url);
  if (!repoInfo) continue;
  stats.repositories_attempted++;
  const key = repoInfo.owner.toLowerCase() + '-' + repoInfo.repo.toLowerCase();
  const endpoint = 'https://api.github.com/repos/' + encodeURIComponent(repoInfo.owner) + '/' + encodeURIComponent(repoInfo.repo);
  const metadata = await githubJson(endpoint, 'data/snapshots/' + project.slug + '/repository.json');
  if (!metadata.ok || !metadata.value) {
    console.log('WARN metadata ' + repoInfo.owner + '/' + repoInfo.repo + ' HTTP ' + metadata.status);
    continue;
  }
  const repository = metadata.value;
  repositoryMeta.set(key, repository);
  const before = stableProject(project);
  project.repository_default_branch = repository.default_branch;
  project.repository_pushed_at = repository.pushed_at;
  project.repository_stars = repository.stargazers_count;
  project.repository_license_spdx = repository.license?.spdx_id && repository.license.spdx_id !== 'NOASSERTION' ? repository.license.spdx_id : null;
  if (project.star_approx === null || project.star_approx === '需要进一步验证') project.star_approx = repository.stargazers_count;

  const check = { checked_at: nowIso, repository: metadata.notModified ? 'not_modified' : 'fetched' };
  // Check an explicitly cited historical license at that commit, independently of today's license.
  const pinned = project.evidence_url?.startsWith(project.repo_url + '/blob/')
    && project.evidence_url.slice(project.repo_url.length).match(/^\/blob\/([0-9a-f]{40})\/(versions\/[\w.-]+\/LICENSE)$/);
  const licenseEndpoint = pinned
    ? endpoint + '/contents/' + pinned[2] + '?ref=' + pinned[1]
    : endpoint + '/license?ref=' + encodeURIComponent(repository.default_branch);
  const snapshotBase = 'data/snapshots/' + project.slug + (pinned ? '/archived-LICENSE' : '/LICENSE');
  const licenseResponse = await githubJson(licenseEndpoint, snapshotBase + '.json');
  const licenseText = licenseResponse.ok && licenseResponse.value ? decodeContent(licenseResponse.value) : null;
  if (licenseText) {
    await saveSnapshot(snapshotBase + '.txt', licenseText);
    check.license = licenseResponse.notModified ? 'not_modified' : 'fetched';
    if (pinned) check.archived_license_blob = licenseResponse.value.sha;
    if (!licenseResponse.notModified) stats.license_sources_fetched++;
    if (MITNC_LICENSE_RE.test(licenseText)) {
      project.license = 'LicenseRef-MITNC-1.0';
      if (project.role === 'core_action') project.verification_status = 'confirmed_license';
      if (pinned) project.verification_note = '此处引用的是 MITNC-1.0 归档原文，其他版本请单独核对。';
    } else if (project.role === 'core_action' && project.license === 'LicenseRef-MITNC-1.0') {
      project.verification_status = 'needs_verification';
      project.verification_note = '抓取到的 LICENSE 原文未匹配 LicenseRef-MITNC-1.0，待人工复核。';
    }
  } else {
    check.license = licenseResponse.status === 404 ? 'not_found' : 'unavailable';
  }

  const readmeEndpoint = endpoint + '/readme?ref=' + encodeURIComponent(repository.default_branch);
  const readmeResponse = await githubJson(readmeEndpoint, 'data/snapshots/' + project.slug + '/README.json');
  const readmeText = readmeResponse.ok && readmeResponse.value ? decodeContent(readmeResponse.value) : null;
  if (readmeText) {
    const excerpt = firstScreen(readmeText);
    await saveSnapshot('data/snapshots/' + project.slug + '/README-first-screen.md', excerpt);
    check.readme = readmeResponse.notModified ? 'not_modified' : 'fetched';
    if (!readmeResponse.notModified) stats.readme_sources_fetched++;
    project.readme_notice_visible = README_NOTICE_RE.test(excerpt);
    project.declauded_badge_visible = DECLAUDED_BADGE_RE.test(excerpt);
    if (project.role === 'core_action' && !pinned && !MITNC_LICENSE_RE.test(licenseText || '') && project.readme_notice_visible) {
      project.verification_status = 'readme_only';
    }
  } else {
    check.readme = readmeResponse.status === 404 ? 'not_found' : 'unavailable';
  }
  project.source_checks = check;
  project.last_verified = nowIso;
  stats.records_refreshed++;
  if (stableProject(project) === before) stats.records_unchanged++;
  else stats.records_changed++;
}

async function fetchRaw(url, snapshot) {
  return request(url, rawHeaders, { snapshot });
}

const declauded = githubRepo('https://github.com/delip/declauded');
if (declauded) {
  const meta = repositoryMeta.get(declauded.owner.toLowerCase() + '-' + declauded.repo.toLowerCase());
  const branch = meta?.default_branch || 'main';
  const url = rawPath(declauded.owner, declauded.repo, branch, 'ADOPTERS.md');
  const result = await fetchRaw(url, 'data/snapshots/delip-declauded/ADOPTERS.md');
  if (result.ok && result.body) {
    const entries = result.body.split('\n').filter((line) => /https?:\/\//.test(line) && /^\s*(?:[-*]|\||\d+\.)/.test(line));
    stats.special_sources.declauded_adopters = { status: result.notModified ? 'not_modified' : 'fetched', entries: entries.length, snapshot: 'data/snapshots/delip-declauded/ADOPTERS.md' };
  } else {
    stats.special_sources.declauded_adopters = { status: 'unavailable', http_status: result.status };
  }
}

const robotic = githubRepo('https://github.com/LEXUGE/robotic');
if (robotic) {
  const meta = repositoryMeta.get(robotic.owner.toLowerCase() + '-' + robotic.repo.toLowerCase());
  const branch = meta?.default_branch || 'main';
  const treeUrl = 'https://api.github.com/repos/' + encodeURIComponent(robotic.owner) + '/' + encodeURIComponent(robotic.repo) + '/git/trees/' + encodeURIComponent(branch) + '?recursive=1';
  const tree = await githubJson(treeUrl, 'data/snapshots/LEXUGE-robotic/tree.json');
  const paths = tree.ok && tree.value?.tree ? tree.value.tree.filter((item) => item.type === 'blob' && /(?:anthropic|nftables|cloudflare|waf|asn|cidr|ip)/i.test(item.path) && /\.(?:nft|csv|json|ya?ml|py|sh|txt|md)$/i.test(item.path)).map((item) => item.path).slice(0, 12) : [];
  let fetched = 0;
  for (const filePath of paths) {
    const safePath = filePath.replace(/[^a-zA-Z0-9._/-]/g, '_');
    const result = await fetchRaw(rawPath(robotic.owner, robotic.repo, branch, filePath), 'data/snapshots/LEXUGE-robotic/rules/' + safePath);
    if (result.ok && result.body) fetched++;
  }
  stats.special_sources.robotic_rules = { status: 'fetched', files_selected: paths.length, files_available: fetched, snapshot_dir: 'data/snapshots/LEXUGE-robotic/rules/' };
}

const starRanges = ['0..9', '10..49', '50..199', '200..999', '1000..999999'];
const windows = [[0, 30], [31, 90], [91, 180]];
for (const [afterDays, beforeDays] of windows) {
  for (const stars of starRanges) {
    const pushed = dateWindow(afterDays, beforeDays);
    const query = 'LicenseRef-MITNC-1.0 pushed:' + pushed + ' stars:' + stars;
    const firstUrl = 'https://api.github.com/search/repositories?q=' + encodeURIComponent(query) + '&per_page=100&page=1';
    stats.search_slices_attempted++;
    const first = await githubJson(firstUrl);
    stats.search_requests++;
    if (!first.ok || !first.value?.items) continue;
    const totalCount = Number(first.value.total_count) || 0;
    if (totalCount > 1000) stats.quota_warning = true;
    const pageCount = Math.min(10, Math.max(1, Math.ceil(totalCount / 100)));
    const pages = [first.value.items];
    for (let page = 2; page <= pageCount; page++) {
      const url = 'https://api.github.com/search/repositories?q=' + encodeURIComponent(query) + '&per_page=100&page=' + page;
      const result = await githubJson(url);
      stats.search_requests++;
      if (result.ok && result.value?.items) pages.push(result.value.items);
    }
    for (const items of pages) {
      stats.search_items_seen += items.length;
      for (const item of items) {
        const itemKey = item.full_name.toLowerCase();
        const previous = discovered[itemKey];
        const next = {
          ...(previous || {}),
          full_name: item.full_name,
          html_url: item.html_url,
          pushed_at: item.pushed_at,
          stargazers_count: item.stargazers_count,
          default_branch: item.default_branch,
          first_seen: previous?.first_seen || nowIso,
          last_seen: nowIso,
          verification_status: previous?.verification_status || 'needs_verification',
          search_query: query
        };
        if (!previous) stats.discovered_new++;
        else if (JSON.stringify(previous) !== JSON.stringify(next)) stats.discovered_changed++;
        discovered[itemKey] = next;
      }
    }
  }
}

stats.discovered_candidates = Object.keys(discovered).length;
await mkdir(snapshotsDir, { recursive: true });
await writeFile(projectsPath, JSON.stringify(projects, null, 2) + '\n');
await writeFile(cachePath, JSON.stringify(cache, null, 2) + '\n');
await writeFile(discoveredPath, JSON.stringify(discovered, null, 2) + '\n');
await writeFile(summaryPath, JSON.stringify(stats, null, 2) + '\n');
console.log(JSON.stringify(stats, null, 2));
