# Araj Shah — academic website

Personal research website built with Next.js, TypeScript, and Tailwind CSS. The source content lives in `content/site.ts`; reusable sections are in `components/`; supplied assets are in `public/`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run typecheck
npm run build -- --webpack
```

## Vercel

Import `arajshah/arajshah-website` at https://vercel.com/new, keep the framework preset as Next.js, and set the production branch to `main`. Vercel will build and deploy each push to `main` automatically. Set `SITE_URL` to the final production origin if you add a custom domain; this enables the canonical URL, sitemap, and public robots metadata.

## GitHub Pages

The user site uses the root URL https://arajshah.github.io. Rename the repository to `arajshah.github.io` if needed, then select **GitHub Actions** under Settings → Pages → Build and deployment → Source. Run the **Deploy GitHub Pages** workflow from Actions for the first deployment. Subsequent pushes to `main` deploy automatically.

The workflow builds a static export with `GITHUB_PAGES=true` and `SITE_URL=https://arajshah.github.io`. It publishes the `out/` directory, including images, the CV, robots.txt and sitemap.xml. The Vercel build remains unchanged.

To reproduce the static export locally:

```bash
npm ci
GITHUB_PAGES=true SITE_URL=https://arajshah.github.io npm run build -- --webpack
```
