# Aprico Line — tdaprico.ru

Static marketing/catalog website for Aprico Line, a wholesale nuts & dried-fruit
distributor. Built as a first working MVP: static content only, no CMS, no backend, no
database.

## Tech stack

- [Astro](https://astro.build) (static output)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`
- [GSAP](https://gsap.com) + ScrollTrigger for scroll-reveal animation
- React, used only for the mobile navigation island
- TypeScript

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
```

Other scripts:

```bash
npm run build      # outputs a static site to ./dist
npm run preview    # preview the production build locally
```

## Project structure

```
src/
  components/     Astro components (Header, Footer, ProductCard, CategoryCard, ...)
  islands/        React components hydrated on the client (MobileNav.tsx)
  layouts/        Layout.astro — shared page shell (head, Header, Footer, global script)
  data/           products.ts (catalog data), site.ts (nav links, contact placeholders)
  pages/          File-based routes (see Pages below)
  scripts/        scroll-reveal.ts — GSAP ScrollTrigger setup, loaded by Layout.astro
  styles/         global.css — Tailwind + theme tokens + base styles
  utils/          url.ts — withBase() helper for GitHub Pages base-path support
public/
  products/       Placeholder product & category images (SVG)
  downloads/      aprico-line-presentation.pdf (placeholder — see TODO in the file)
.github/workflows/deploy.yml   GitHub Actions → GitHub Pages deployment
DEPLOY.md                      How to enable Pages & update the base path/custom domain
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, advantage cards, about blurb |
| `/catalog` | Grid of the 4 product categories |
| `/catalog/[category]` | Product grid for one category (generated from `src/data/products.ts`) |
| `/about` | Company description & advantages |
| `/contact` | Contact form (Formspree) + company details + map placeholder |

## Editing catalog content

All catalog content lives in [src/data/products.ts](src/data/products.ts) — no layout code
needs to change to add, remove or edit products or categories.

```ts
interface Category {
  slug: 'nuts' | 'dried-fruits' | 'candied-fruits' | 'mixes';
  title: string;
  description: string;
  heroImage: string; // path under /public
}

interface Product {
  slug: string;
  name: string;
  category: Category['slug'];
  origin: string; // country
  image: string; // path under /public
}
```

- `/catalog/[category].astro` generates one page per entry in `categories` via
  `getStaticPaths()` — adding a new category to the array (plus its products) is enough to
  get a new page.
- Product and category images are placeholder SVGs under `public/products/`. Swap the
  `image`/`heroImage` paths to real photography when it's available (see the `TODO`
  comments in `src/data/products.ts`).

## Contact form

The form in [src/components/ContactForm.astro](src/components/ContactForm.astro) posts to
a Formspree endpoint placeholder (`https://formspree.io/f/PLACEHOLDER`), set in
[src/data/site.ts](src/data/site.ts). Replace it with your real Formspree form endpoint
before going live.

## Deployment

See [DEPLOY.md](DEPLOY.md) for enabling GitHub Pages and updating the site/base config for
a custom domain.

## Known placeholders (replace before launch)

- Phone, email and address in [src/data/site.ts](src/data/site.ts)
- Formspree endpoint in [src/data/site.ts](src/data/site.ts)
- All product/category images (`public/products/**`) and the map image
  (`public/map-placeholder.svg`)
- `public/downloads/aprico-line-presentation.pdf` (currently a minimal placeholder PDF)
- `REPO_NAME` / `site` in [astro.config.mjs](astro.config.mjs)

