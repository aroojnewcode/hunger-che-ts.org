# Submitting this project (under 100 MB)

Zip **source only**—do not include:

- `node_modules/` (reinstall with `npm install`)
- `dist/` (rebuild with `npm run build`)
- `.astro/`

Typical source tree is under **15 MB**. No single project file exceeds 100 MB.

```powershell
cd "c:\Users\DELL 7280\Downloads\hunger-che-ts.org-main (1)\hunger-cheats-site"
npm install
npm run build
npm run dev   # local preview at http://localhost:4321/
```

Verify size before upload:

```powershell
npm run submission:check
```

**Production deploy (SEO):** ship the full `dist/` output, including `sitemap-index.xml`, `sitemap-pages.xml`, `sitemap-blog.xml`, `robots.txt`, and `dist/go/*/index.html` checkout bridges. After `npm run build`, the same sitemap files are mirrored to `public/` for safety.

Set `PUBLIC_GA_MEASUREMENT_ID` and `INDEXNOW_KEY` in the host environment before build (see `.env.example`).

Checkout URLs live in `src/config/checkout-redirects.mjs` (HUNGER main product + HWID, UGC, skin changer, cloud DMA).