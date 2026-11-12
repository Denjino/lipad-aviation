# Lipad Aviation website

Preview site for Lipad Aviation, an independent private jet and helicopter charter broker in London. Built with [Astro](https://astro.build) as a static site and deployed on Netlify.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Netlify)

1. In Netlify: **Add new site → Import an existing project → GitHub → `lipad-aviation`**.
2. Build settings come from `netlify.toml` (`npm run build`, publish `dist`). Nothing else to set.
3. Every push to `main` redeploys. Forms (`enquiry`, `membership`, `empty-legs`) appear under **Forms** in the Netlify dashboard after the first deploy; turn on email notifications there.

The whole site carries `noindex` until the domain is live. Remove it from `src/layouts/Base.astro` at launch, and update `site` in `astro.config.mjs` once the domain (assumed `lipadaviation.com`) is secured.

## Where things live

| What | Where |
| --- | --- |
| Colours, type, spacing, every component style | `src/styles/global.css` (tokens at the top) |
| Phone numbers, WeChat ID, email, company name | `src/data/site.ts` → `contact` |
| Navigation and footer links | `src/data/site.ts` → `nav`, `footerNav` |
| Routes (distance, block time, aircraft) | `src/data/site.ts` → `routes` |
| Membership tiers and prices | `src/data/site.ts` → `tiers` |
| Chinese interface strings | `src/data/i18n.ts` |
| Chinese homepage copy | `src/components/HomeZh.astro` (Traditional; Simplified is converted at build with OpenCC) |
| Brand guidelines page | `src/pages/brand/index.astro` → `/brand/` |
| Logos (SVG) | `public/brand/logo/` |
| Photography | `public/images/` |

## Pages

`/` · `/membership/` · `/empty-legs/` · `/private-jets/` · `/helicopters/` · `/journey/` · `/routes/` and one page per route · `/standards/` · `/about/` · `/contact/` · `/enquire/` · `/thanks/` · `/zh-hk/` · `/zh-cn/` · `/brand/`

## Design tweaks in Paper

Paper has no GitHub sync. The bridge is the Paper MCP server:

1. Key pages live as artboards in the Paper file **Lipad Aviation · Website**, built from this code with the same tokens (`--hangar`, `--vellum`, `--jade`…).
2. Tweak layout, type and spacing in Paper.
3. Ask Claude (or Claude Code with the Paper MCP connected) to "port the Paper changes on <artboard> into the repo". It reads the artboard with `get_jsx` / `get_computed_styles` and edits the matching Astro page and `global.css`, using the existing classes and tokens rather than pasting inline styles.
4. Push to `main`; Netlify redeploys.

Rule of thumb: change a **token** (colour, font, spacing) in `global.css` once and the whole site follows; change **layout** per page.

## Design rules (v2)

- One large title per page: `display-xl` on the home hero, `display-h1` on inner pages. Section titles are `display-l` (50px).
- No eyebrow labels above titles, no tracked capitals, no arrows. Links are a plain underline (`btn-text`); buttons are sentence case.
- IBM Plex Mono only for flight data: airport codes, distances, times, prices.
- Section headers use `.statement` (title left, one sentence right). Photographs use `.pair` (large and small at the 25px page edge, with captions) or `.plate` (full bleed with one line).
- Grounds: olive by default, `t-bone` and `t-deep` for contrast.

The Paper artboard to edit is **Home · Desktop v2**.

## Still to supply (search the code for `[`)

- Phone, WhatsApp, WeChat ID and QR, broker email, company name and number
- Broker names, portraits and languages
- Patron qualifying threshold, guest privileges and membership terms
- Charter rates for super-midsize, heavy and ultra-long-range jets
- Native review of the Traditional and Simplified Chinese copy
- A commissioned photo shoot to replace the generated images (keep the grade described on `/brand/`)
