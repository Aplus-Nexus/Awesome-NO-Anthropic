import { defineConfig } from 'astro/config';
import { basePath, siteUrl } from './site-config.mjs';

export default defineConfig({
  site: new URL(siteUrl).origin,
  base: basePath || '/',
  output: 'static',
  trailingSlash: basePath ? 'always' : 'never'
});
