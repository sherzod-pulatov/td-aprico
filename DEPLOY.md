# Deploying to GitHub Pages

This project deploys automatically via GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml))
using the official [`withastro/action`](https://github.com/withastro/action).

## 1. Enable GitHub Pages

1. Push this repository to GitHub (e.g. as `aprico-line-site` under your account/org).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push (or re-run the workflow) on `main` — the site will build and deploy automatically.
   You can watch progress under the **Actions** tab.

Once deployed, your site will be available at:

```
https://<github-username>.github.io/aprico-line-site/
```

## 2. Update the repo name / base path

This is a GitHub Pages **project page** (not a user/org page), so Astro needs to know the
`base` path the site is served under. Both values are set in [astro.config.mjs](astro.config.mjs):

```js
const REPO_NAME = 'aprico-line-site'; // TODO: edit this if your repo is named differently

export default defineConfig({
  site: `https://sherzod-pulatov.github.io`, // TODO: update to your GitHub username/org
  base: `/${REPO_NAME}`,
  // ...
});
```

If you rename the repository or deploy under a different account, update `REPO_NAME` and
the `site` URL accordingly, then rebuild.

## 3. Using a custom domain later

When you're ready to point a custom domain (e.g. `tdaprico.ru`) at the site:

1. Add a `CNAME` file to `public/` containing just your domain, e.g. `tdaprico.ru`. Astro
   copies everything in `public/` to the build output, so it will end up at `dist/CNAME`.
2. Update `astro.config.mjs`:
   ```js
   export default defineConfig({
     site: 'https://tdaprico.ru',
     base: '/', // project pages under a custom (apex) domain don't need a base path
   });
   ```
3. In **Settings → Pages → Custom domain**, enter your domain and follow GitHub's DNS
   instructions (A/AAAA records for an apex domain, or a CNAME record for a subdomain).
4. Update all internal links/images: they already use the `withBase()` helper
   ([src/utils/url.ts](src/utils/url.ts)), which reads `import.meta.env.BASE_URL`, so no
   further code changes are needed once `base` is updated.
