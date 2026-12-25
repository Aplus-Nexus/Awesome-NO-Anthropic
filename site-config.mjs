export const siteUrl = (process.env.SITE_URL || 'https://aplus-nexus.github.io/Awesome-NO-Anthropic/').replace(/\/$/, '');
export const basePath = new URL(siteUrl).pathname.replace(/\/$/, '');
export const repositoryUrl = 'https://github.com/Aplus-Nexus/Awesome-NO-Anthropic';
