# M.R. TEX website

Website for **M.R. TEX** (Dhaka, Bangladesh): HUIXING circular knitting machines, spare parts and on-site technical service.

A static site: 46 pages generated from JSON data by one small build script. No framework and no dependencies; Node 18+ is all it needs.

## Quick start

```bash
npm run build      # writes the site to dist/
npm run preview    # build, then serve dist/ at http://localhost:4173
npm run check      # build, then check links, images, titles and headings
```

## What is where

```
src/
  data/            ← edit these to change content
    site.json        company name, phones, WhatsApp, email, address, site address
    machines.json    HUIXING families and the 26 machine configurations
    products.json    featured parts (cylinders, feeders, lubrication, electrical…)
    stock.json       the 2026 store list and the parts finder sections
    services.json    the four technical services
    videos.json      YouTube videos
  templates/       page templates (plain JavaScript template strings)
    layout.mjs       head, header, footer, call-to-action band, enquiry dialog
    components.mjs   cards, stock line, enquiry form, video player
    home.mjs  machines.mjs  parts.mjs  pages.mjs
  css/             styles, joined in file-name order into one site.css
  js/              browser scripts
    site.js          menu, enquiry cart, enquiry form, videos (every page)
    catalog.js       filters for machines, parts and the parts finder
    hero.js          home page slider
public/            copied as-is: images, fonts, icons
tools/
  build.mjs          the build
  serve.mjs          local preview server
  check-links.mjs    link and page checks
  optimize-images.py resize a new photo to WebP
docs/AUDIT.md      site audit: what was fixed and what is still open
dist/              build output (not committed)
```

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/machines/` | Machine guide with family filter and search |
| `/machines/<machine>/` | One page per machine configuration (26) |
| `/parts/` | Featured parts and the parts finder (tap a machine section, search the stock list) |
| `/parts/<part>/` | One page per featured part (12) |
| `/services/` | Technical services |
| `/about/`, `/contact/`, `/privacy/` | Company, contact and enquiry form, privacy |
| `/404.html` | Not-found page |

Old single-page addresses such as `/#machine-8` or `/#stock` redirect to the new pages.

## Common edits

**Contact details** — `src/data/site.json`. Empty fields are left out of the site.

| Field | Used for |
| --- | --- |
| `siteUrl` | Public address, e.g. `https://www.example.com`. Needed for canonical links, share previews, `sitemap.xml` and business schema. Can also be set with a `SITE_URL` environment variable. |
| `phones`, `email` | Header, footer, contact page, call buttons |
| `whatsapp` | Number in international format without `+`. Leave empty to remove every WhatsApp button. |
| `streetAddress`, `postalCode`, `mapUrl`, `openingHours`, `facebookUrl` | Contact page, footer and business schema |
| `formEndpoint` | Optional form service URL (Formspree, Web3Forms or similar). When set, the enquiry form gets a "Send enquiry" button that delivers straight to the inbox. |
| `analytics.googleTagId` | Optional Google Analytics ID |

**Stock list** — `src/data/stock.json`, one line per record:

```json
{"ref":"MR26-003","page":57,"name":"Fleece Sinker-0.28mm","qty":46500,"section":"Knitting head","item":"Fleece Sinker","spec":"0.28mm"}
```

`qty` is a number, a text such as `"3 rolls"`, `0` for out of stock, or `null` when the quantity is not known. `section` must be one of the names in `sections` at the top of the file.

**Parts finder** — the numbered points on the machine photo come from `sections` in the same file. `number` is the label, and `spot` is the position on the photo as a percentage from the left (`x`) and from the top (`y`). A section without a `spot` (such as "Other parts & tools") appears only in the list. `finderImage` is the photo.

**Add a machine** — add an entry to `machines` in `src/data/machines.json`. The `slug` becomes the page address and must be unique. `family` must match a family name. `specRows` is optional.

**Add a featured part** — add an entry to `products` in `src/data/products.json`. `stockSearch` (optional) lists matching store-list lines on the part's page.

The build stops with a clear message if a slug is duplicated or a family, group, section or image is missing.

## Images

Photos live in `public/assets/img/` as WebP. Sizes used:

| Use | Size |
| --- | --- |
| Hero | 1536 px wide, plus a 960 px copy |
| Machine photo | 1200 px wide, plus a `-560` thumbnail |
| Part photo | 900 px wide, plus a `-480` thumbnail |

```bash
python3 tools/optimize-images.py new-photo.jpg public/assets/img/parts/new-part.webp 900
python3 tools/optimize-images.py new-photo.jpg public/assets/img/parts/new-part-480.webp 480
```

## Enquiries

Every "Get a quote" button opens the same enquiry form. In the parts finder, **+** adds a stock line to the cart and each further press adds one more; the line is marked "In cart" and the quantity can also be typed. The cart is kept in the visitor's browser and goes out as one message.

- **WhatsApp** opens a chat with the sales number and the message filled in.
- **Email** opens the visitor's mail app with the message filled in.
- **Form endpoint** (optional, see `formEndpoint`) sends the enquiry without leaving the site.

## Deploy

The deployable site is the `dist/` folder.

- **Vercel** — import the repository. `vercel.json` sets the build command and output folder.
- **Netlify** — import the repository. `netlify.toml` does the same.
- **GitHub Pages** — build with a GitHub Actions workflow that runs `node tools/build.mjs` and publishes `dist/`.
- **Any other host (cPanel, shared hosting)** — run `npm run build` and upload the contents of `dist/`.

All links are relative, so the site also works from a sub-folder. The one exception is `404.html`, which assumes the site sits at the domain root.

Set `siteUrl` before going live.

## Licences

Barlow Condensed is used under the SIL Open Font License (`public/assets/fonts/OFL.txt`).
