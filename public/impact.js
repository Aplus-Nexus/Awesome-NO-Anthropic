// Only count the published project, never the profile or a development preview.
(() => {
  if (location.origin !== 'https://aplus-nexus.github.io' ||
      !location.pathname.startsWith('/Awesome-NO-Anthropic/') ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  let referrer = '';
  try {
    const source = new URL(document.referrer);
    if (['https:', 'http:'].includes(source.protocol)) referrer = source.origin;
  } catch { /* No usable referring origin. */ }

  fetch('https://eminder.yunchengai.site/api/impact/collect', {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'origin',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({ site: 'awesome-no-anthropic', event: 'pageview', path: location.pathname, referrer })
  }).catch(() => {});
})();
