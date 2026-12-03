// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import pageSections from './src/lib/page-sections.mjs';

export default defineConfig({
  site: 'https://saskiathomi.ch',
  trailingSlash: 'ignore',
  markdown: { processor: satteri({ hastPlugins: [pageSections] }) },
  redirects: {
    '/about': '/',
    '/en/about': '/en/',
    '/fr/about': '/fr/',
  },
});
