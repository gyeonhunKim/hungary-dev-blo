import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://gyeonhunkim.github.io/hungary-dev-blo/
export default defineConfig({
  site: 'https://gyeonhunkim.github.io',
  base: '/hungary-dev-blo',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
