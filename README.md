# Tyre Digital

Marketing site for Tyre Digital — free websites for tyre companies. Astro + Netlify Forms.

## Dev

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built dist/
```

## Deploy

Hosted on Netlify. `netlify.toml` declares `npm run build` → `dist/`. Push to the connected branch and Netlify rebuilds.

## Forms

The intake form is named `intake` (see `src/pages/get-started.astro`). Submissions land in the Netlify dashboard under **Forms → intake**. A static fallback at `public/__forms.html` keeps Netlify's form-detection bot happy when the form is processed by Astro.

## Pricing and policy

Baked into copy — keep these consistent if they ever change:

- **£25 / month** hosting, no tie-in, cancel any time
- **£150 one-off** to release source files if a customer wants to walk off with the build
- Target audience: new or small tyre businesses — not national chains

Search the repo for the figure or the policy phrase and update everywhere it appears.

## Structure

- `src/pages/index.astro` — homepage (hero, how it works, why free, pricing, case study, FAQ, CTA)
- `src/pages/get-started.astro` — Netlify intake form
- `src/pages/thanks.astro` — submission confirmation
- `src/layouts/Layout.astro` — page shell, head, fonts
- `src/components/` — Header, Footer
- `src/styles/global.css` — palette, typography, shared utilities
