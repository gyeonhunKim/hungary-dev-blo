import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://gyeonhunkim.github.io/hungary-dev-blog/
export default defineConfig({
  site: 'https://gyeonhunkim.github.io',
  base: '/hungary-dev-blog',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
