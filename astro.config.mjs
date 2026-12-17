import { defineConfig } from 'astro/config';
// Hosted on GitHub Pages at https://kodihusbands.github.io/the-chattel-studio/.
// When a custom domain is connected: set `site` to it, set `base` to '/', and add public/CNAME.
export default defineConfig({
  site: 'https://kodihusbands.github.io',
  base: '/the-chattel-studio',
  trailingSlash: 'always',
});
