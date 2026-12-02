# sara-houlihan.com

Astro site for artist Sara A. Houlihan, live at sara-houlihan.com (Vercel). `main` is production: every push to `main` (including Sara's saves in the Tina editor) redeploys the live site.

## Commands
- `npm run dev`: Tina + Astro dev server (editor at localhost:4321/admin)
- `npm run dev:site`: Astro only
- `npm run build`: builds the Tina admin when `TINA_CLIENT_ID` and `TINA_TOKEN` are set, then Astro. Without them it skips the admin so previews still build.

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

## Editing (TinaCMS)
- Schema: `tina/config.ts`. Collections mirror `src/content`. Keep both schemas in sync when adding fields.
- Work `series` is a Tina reference stored as `src/content/series/<slug>.md`; `content.config.ts` turns it back into the slug.
- Image paths are stored Astro-style (`../../assets/works/x.jpg`); Tina's `ui.format/parse` converts to `/works/x.jpg` for its media manager (`src/assets`).
- Tina writes `null` for empty fields, so optional fields in `content.config.ts` use `.nullish()`.
- No raw HTML in content (Tina's editor drops it). `src/lib/rehype-sara.mjs` maps plain markdown to styles: all-italic paragraph = signature, all-bold paragraph = callout, ALL-CAPS bullet list = spaced capitals (centered if it has a #hashtag item).

## Hosting
- Vercel project `matriarchy` (team keenan-houlihans-projects). `main` deploys to production at sara-houlihan.com (apex redirects to www). Other branches get preview URLs behind Vercel Authentication.
- DNS is on Cloudflare (DNS only, not proxied): apex A records 216.198.79.1 and 64.29.17.1, `www` CNAME to Vercel.
- Tina Cloud only indexes branches after it finds `tina/` on `main`. If a new branch shows as unindexed, a whitespace change to `tina/tina-lock.json` on that branch triggers indexing.

Keep Sara's own text verbatim.
