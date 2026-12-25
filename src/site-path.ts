export { repositoryUrl } from '../site-config.mjs';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  return base + path;
}

export function pagePath(path: string) {
  return sitePath(base && path !== '/' ? path + '/' : path);
}
