import { defineConfig } from 'astro/config';
// Hosted on GitHub Pages at https://thechattelstudio.github.io/thechattel/.
// When a custom domain is connected: set `site` to it, set `base` to '/', and add public/CNAME.
export default defineConfig({
  site: 'https://thechattelstudio.github.io',
  base: '/thechattel',
  trailingSlash: 'always',
});
