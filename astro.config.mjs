import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

const base = process.env.SITE_BASE || '/';
if (!/^\/(?:[a-zA-Z0-9._-]+\/)*$/.test(base) || base.includes('..')) {
  throw new Error('SITE_BASE must be a path such as /geoagent/');
}

export default defineConfig({
  site: process.env.SITE_ORIGIN || undefined,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [vue()],
});

