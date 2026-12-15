// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE let the same code deploy to a custom domain (BASE unset)
// or to a GitHub Pages project URL (BASE=/astro-robusta).
export default defineConfig({
  site: process.env.SITE ?? 'https://example.com',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
  i18n: {
    locales: ['vi', 'en'],
    defaultLocale: 'vi',
    routing: { prefixDefaultLocale: false },
  },
});
