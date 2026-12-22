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
3. Every push to `main` redeploys. Forms (`enquiry`, `membership`, `empty-legs`, `chauffeur`, `hotel`, `car-hire`, `alerts`) appear under **Forms** in the Netlify dashboard after the first deploy; turn on email notifications there.

The whole site carries `noindex` until the domain is live. Remove it from `src/layouts/Base.astro` at launch, and update `site` in `astro.config.mjs` once the domain (assumed `lipadaviation.com`) is secured.

## Where things live

| What | Where |
| --- | --- |
| Colours, type, spacing, every component style | `src/styles/global.css` (tokens at the top) |
| Phone numbers, WeChat ID, email, company name | `src/data/site.ts` → `contact` |
| Navigation and footer links | `src/data/site.ts` → `nav`, `footerNav` |
| Routes (distance, block time, aircraft) | `src/data/site.ts` → `routes` |
| Membership tiers and prices | `src/data/site.ts` → `tiers` |
| Chauffeur reservation form (on `/transfers/#reserve`, Chinese at `/zh-hk/chauffeur/`, `/zh-cn/chauffeur/`) | `src/components/Reserve.astro`; place suggestions in `src/data/places.ts` |
| Hotel request form (on `/hotels/#book`) | `src/components/HotelBook.astro`; hotel suggestions in `src/data/hotels.ts` |
| Car request form (on `/vehicles/#book`) | `src/components/CarBook.astro`; car suggestions in `src/data/cars.ts` |
| Empty legs listed on `/empty-legs/` | Google Sheet "Lipad empty legs (website)", published as CSV; URL in `src/data/site.ts` → `emptyLegsCsv`. Rows with Show = Yes and a date (dd/mm/yyyy) from today appear within minutes |
| Phone numbers with country code | `src/components/PhoneField.astro`; codes in `src/data/dialling.ts` |
| Title, first name and surname on every form | `src/components/NameFields.astro` |
| Chinese interface strings | `src/data/i18n.ts` |
| Chinese homepage copy | `src/components/HomeZh.astro` (Traditional; Simplified is converted at build with OpenCC) |
| Brand guidelines page | `src/pages/brand/index.astro` → `/brand/` |
| Logos (SVG) | `public/brand/logo/` |
| Photography | `public/images/` |

## Pages

`/` · `/membership/` · `/empty-legs/` · `/private-jets/` · `/helicopters/` · `/journey/` · `/routes/` and one page per route · `/standards/` · `/about/` · `/contact/` · `/enquire/` · `/thanks/` · `/transfers/` · `/vehicles/` · `/hotels/` · `/resorts/` · `/experiences/` · `/business-aviation/` · `/first-time-private-flyers/` · `/airports/` · `/airports/farnborough-airport/` · `/london/` · `/terms/` · `/privacy/` · `/zh-hk/` · `/zh-cn/` · `/brand/`

## Design tweaks in Paper

Paper has no GitHub sync. The bridge is the Paper MCP server:

1. Key pages live as artboards in the Paper file **Lipad Aviation · Website**, built from this code with the same tokens (`--hangar`, `--vellum`, `--jade`…).
2. Tweak layout, type and spacing in Paper.
3. Ask Claude (or Claude Code with the Paper MCP connected) to "port the Paper changes on <artboard> into the repo". It reads the artboard with `get_jsx` / `get_computed_styles` and edits the matching Astro page and `global.css`, using the existing classes and tokens rather than pasting inline styles.
4. Push to `main`; Netlify redeploys.

Rule of thumb: change a **token** (colour, font, spacing) in `global.css` once and the whole site follows; change **layout** per page.

## Design rules (Pine direction, November 2026)

The site is a modern house with a heritage anchor: the crest stays, everything around it is light, quick and specific.

- **System:** `src/styles/pine.css` (tokens and components), `src/layouts/Site.astro` (nav, footer, dock), `src/scripts/site.ts` (motion). Page-specific pieces live in the page file.
- **Type:** Newsreader 300 for display with one italic phrase per heading, Hanken Grotesk for text, IBM Plex Mono for flight data only (codes, times, distances).
- **Colour:** pine `#0F3D30` for heroes and dark bands, chalk `#F6F5F0` ground, bone `#ECEAE1`, live green `#6FD3A0` only for things that are happening now.
- **Still true from v2:** one large title per page, no eyebrows, no tracked caps, no arrows on links, no breadcrumbs.
- **Heroes:** every page opens with something that works, not a title on a band. Home: request line and the crest opening onto sky. Private jets: range dial. Helicopters: air against road. Empty legs: turning board. Membership: card deck. Journey: index with image swap. Routes: great-circle chart. Route pages: the single track. Standards: operator file. About: the word. Contact: three clocks. Business: the working day. Airports and London: the six fields on a mile grid. Journey service pages: split hero plus the journey line.
- **Motion:** headings rise line by line, text fades up in a stagger, images wipe open, rules draw. All of it is switched off for `prefers-reduced-motion`. Add `data-norv` to opt a block out.
- **Photography:** daylight, cool and neutral. `scripts/images.mjs` fetches the set at build time into `public/images/n/` and falls back to the older local photos if a download fails. To make an image permanent, commit the file into `public/images/n/` (and remove that folder from `.gitignore`).
- **Old URLs:** `public/_redirects` keeps the previous site's addresses alive.
- **Brand guide (`/brand/`):** still documents the earlier olive and Bodoni direction and runs on the old `Base.astro` and `global.css`. Update it before sharing.

## Still to supply (search the code for `[`)

- Phone, WhatsApp, WeChat ID and QR, broker email, company name and number
- Broker names, portraits and languages
- Patron qualifying threshold, guest privileges and membership terms
- Charter rates for super-midsize, heavy and ultra-long-range jets
- Native review of the Traditional and Simplified Chinese copy
- A commissioned photo shoot to replace the generated images (keep the grade described on `/brand/`)
