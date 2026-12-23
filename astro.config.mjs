import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://awesome-no-anthropic.pages.dev';

export default defineConfig({ site, output: 'static', trailingSlash: 'never' });
