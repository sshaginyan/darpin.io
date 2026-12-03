# Darpin: darpin.io

Public marketing website for Darpin, built with [Astro](https://astro.build) as a fully static site and deployed to Cloudflare Workers Static Assets.

- **Stack:** Astro 5, TypeScript data modules, hand-written CSS design system, self-hosted fonts (Inter, JetBrains Mono via Fontsource)
- **JavaScript:** one small script (mobile menu). Everything else is static HTML and CSS.
- **Third parties:** none at runtime. No analytics, no tracking, no external fonts or CDNs.
- **Backend:** none. This is a static site with no database, auth, or forms.

> This site is public. It must never collect or display classified information, CUI, export-controlled data, or other sensitive government information.

## Commands

| Command            | What it does                                                     |
| ------------------ | ---------------------------------------------------------------- |
| `npm install`      | Install dependencies                                             |
| `npm run dev`      | Local dev server at http://localhost:4321                        |
| `npm run build`    | Build the site into `dist/`                                      |
| `npm run verify`   | Check the built site (links, banned phrases, placeholders, SEO)  |
| `npm run check`    | Build, then verify. Run this before every push.                  |
| `npm run contrast` | Check the color palette against WCAG AA                          |
| `npm run preview`  | Serve the built site locally                                     |

## Project layout

```
public/                 Served as-is: favicon, robots.txt, _headers, og-image.png
src/
  data/site.ts          ** Company info, navigation, capabilities, credentials **
  styles/global.css     Design tokens and shared styles
  layouts/BaseLayout    <head>, SEO, Open Graph, structured data
  components/           Header, Footer, PageHero, SectionHeading, CtaBand
  components/graphics/  BrandMark (logo) and HeroSchematic (home hero SVG)
  pages/                One file per route
scripts/                verify-build.mjs, check-contrast.mjs
design/                 Source artwork (not deployed)
wrangler.jsonc          Cloudflare deployment config
```

## Updating content

Almost everything is edited in **`src/data/site.ts`**. Save, run `npm run check`, commit, push.

### Company details

Edit the `company` object: `legalName`, `email`, and `location`.

- Set `email` to `null` to hide the address site-wide.
- Make sure the mailbox actually exists before launch.
- `location` is `null` (hidden) until you add one.

### Capabilities

Each entry in the `capabilities` array produces a card on the home page, a row on `/capabilities`, and its own page at `/capabilities/<slug>`.

To add one, append an object with `slug`, `index`, `title`, `short`, `summary`, `problem`, `offerings[]`, `outcomes[]`, and `practices[]`. The page, navigation footer links (add the link under `footerNavigation`), and sitemap entry follow automatically.

Write these as **proposed offerings**, not past performance.

### Mission areas and principles

Edit the `missionAreas` and `principles` arrays. The home page shows the first six of each; `/mission-areas` and `/about` show all of them.

### Contracting credentials

Edit the `credentials` object. **Every field is `null` or empty on purpose.**

```ts
export const credentials: Credentials = {
  uei: null,                 // e.g. "ABCDEFGH1234"
  cageCode: null,            // e.g. "1A2B3"
  samStatus: null,           // e.g. "Active"
  primaryNaics: [],          // e.g. [{ code: "541512", title: "Computer Systems Design Services" }]
  facilityClearance: null,   // e.g. "Secret (FCL)"
  smallBusinessStatuses: [], // e.g. ["Small Business"]
  capabilityStatementUrl: null, // e.g. "/documents/darpin-capability-statement.pdf"
};
```

- A field with a value appears on `/contracting`. A `null`/empty field is hidden.
- While **all** fields are empty, the page shows an honest "early-stage company" message instead of an empty table.
- **Only enter a value once it is real and verifiable** (an active SAM.gov registration, an issued CAGE code, a granted clearance). Do not enter pending or aspirational values.
- To publish a capability statement, put the PDF in `public/documents/` and set `capabilityStatementUrl`.

### Navigation

Edit `navigation` (header) and `footerNavigation` (footer) in `site.ts`.

### Page copy

Page-specific wording (home hero, About, Contracting, Contact) lives in the corresponding file in `src/pages/`. Leadership biographies are intentionally not published yet; add a section to `src/pages/about.astro` when ready.

### Colors, type, and spacing

Design tokens are CSS custom properties at the top of `src/styles/global.css`. If you change a color, update the matching hex in `scripts/check-contrast.mjs` and run `npm run contrast`.

## Content rules

`npm run verify` enforces a few of these automatically and fails the build check if violated:

- No marketing filler ("cutting-edge", "seamless", "unparalleled", "world-class", and similar)
- No placeholder text ("pending", "TBD", "lorem ipsum", "to be determined")
- No broken internal links; every page has a title, description, canonical URL, one `<h1>`, and structured data

By policy, do not add: government contracts or customers, past performance, partnerships, certifications, CMMC claims, employee counts, revenue, years in business, or government/military logos that could imply endorsement.

## Deployment (Cloudflare)

The repository is connected to a Cloudflare Workers project named `darpin-io`. Pushing to `main` builds and deploys to production; other branches get preview builds.

| Setting        | Value                  |
| -------------- | ---------------------- |
| Build command  | `npm run build`        |
| Deploy command | `npx wrangler deploy`  |
| Output         | `dist/` (set in `wrangler.jsonc`) |

Set `NODE_VERSION=22` as a build variable if the build image's default Node is older than the dependencies require.

### Security headers

`public/_headers` is deployed with the site and sets HSTS, a strict Content-Security-Policy, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and long-lived caching for hashed assets.

If you later add a third-party script, font, image host, or form endpoint, update the Content-Security-Policy in that file or the browser will block it.

### Social preview image

`public/og-image.png` (1200 x 630) is the link-preview image. The editable source is `design/og-image.svg`. To regenerate the PNG after editing the SVG:

```sh
node -e "require('sharp')('design/og-image.svg',{density:144}).resize(1200,630).png().toFile('public/og-image.png')"
```

## Before launch checklist

- [ ] The `contact@darpin.io` mailbox exists and is monitored
- [ ] `legalName` in `site.ts` is the registered legal entity name
- [ ] `npm run check` and `npm run contrast` both pass
- [ ] Custom domains `darpin.io` and `www.darpin.io` attached in Cloudflare
- [ ] `www` redirects to the apex domain
