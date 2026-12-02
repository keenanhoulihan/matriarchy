# sara-houlihan.com

Astro site for artist Sara A. Houlihan. `public/CNAME` points to sara-houlihan.com.

The `astro-rebuild` branch is the Astro version. `main` is still the old single-page site served by GitHub Pages, so do not merge the Astro branch into `main` until hosting moves to a host with a build step (planned: Vercel).

## Commands
- `npm run dev`: local dev server
- `npm run build`: build to `dist/`

## Where content lives
- `src/content/works/*.md`: one file per artwork. Frontmatter holds title, series, order, image, alt, and optional number, translation, subtitle, colorway, swatch, subject, dims, dedication, detailsComingSoon. The body is the medium/description text.
- `src/assets/works/`: artwork images, named after the piece. Astro optimizes them at build time.
- `src/content/series/*.md`: one file per series tab. The filename is the URL slug, `order` sets nav order. Body is the series statement (empty means the page shows "coming soon" until works are added).
- `src/content/pages/`: welcome, about, contact copy.

## Code
- `src/layouts/Base.astro`: page shell (nav, footer, lightbox, scroll reveal)
- `src/components/`: Nav, Footer, Work (single artwork block), Lightbox
- `src/pages/`: index (Welcome), [series], about-the-artist, contact, catalog
- `src/styles/global.css`: all styles; palette lives in `:root`

Keep Sara's own text verbatim. Planned next: Vercel deploy, then TinaCMS so Sara can edit content herself.
