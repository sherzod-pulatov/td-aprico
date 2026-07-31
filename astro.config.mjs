// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// TODO: update `site` and `base` once the real GitHub repo name / custom domain is known.
// For a GitHub Pages *project* page the pattern is:
//   site: 'https://<github-username>.github.io',
//   base: '/<repo-name>',
const REPO_NAME = 'aprico-line-site';

export default defineConfig({
  site: `https://sherzod-pulatov.github.io`,
  base: `/${REPO_NAME}`,
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
