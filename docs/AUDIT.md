# M.R. TEX website audit

Date: 29 December 2026. Covers the single-page site first imported to this repository and the rebuilt site on the `restructure-sellable-site` branch.

## Summary

The original site looked finished but was hard to sell from and hard to hand over: one long page, enquiries only through the visitor's email app, no WhatsApp, no page that a search engine could land a buyer on for a specific machine or part, and a repository of 31 loose files with minified code.

The rebuild keeps the look and all the content, splits it into 46 real pages, adds WhatsApp, a parts finder and an enquiry cart, and puts the code and content in a structure another developer can pick up.

Twelve items still need information or a decision from the business. They are listed under [Open items](#open-items).

## Measured results

Lighthouse, mobile profile, run on a local server. YouTube was not reachable from the test machine, so the original site's real load is heavier than shown.

| | Original home | New home | New parts | New machine page |
| --- | --- | --- | --- | --- |
| Performance | 85 | 98 | 98 | 99 |
| Accessibility | 96 | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 | 100 |
| SEO (basic checks) | 100 | 100 | 100 | 100 |
| Largest contentful paint | 4.2 s | 2.4 s | 2.0 s | 2.2 s |
| Layout shift | 0.045 | 0 | 0 | 0 |
| Page weight | 2,357 KB | 458 KB | 456 KB | 299 KB |

The automated accessibility scan (axe-core, WCAG 2.1 AA, desktop and phone widths) reports no violations on the nine page types checked. It found six contrast failures on the original at phone width. Automated scans do not replace a manual check with a screen reader.

Lighthouse's SEO score only covers basics such as a title and a crawlable page. It does not measure the main SEO problem of the original, which was that machines and parts had no pages of their own.

## What was found and what was done

### Structure and code

| Finding | Action |
| --- | --- |
| 31 files in the repository root. Images named `71.webp`, `78.webp`, `poster91.webp`. | Folders for data, templates, styles, scripts and assets. Images renamed for what they show. |
| HTML and JavaScript minified by hand onto single lines. CSS was a blue theme with an orange theme appended on top, with unused rules. | Readable source. One clean stylesheet in four files with named colour and type tokens. |
| Content lived inside JavaScript as unnamed arrays, e.g. `[57,"Fleece Sinker-0.28mm",46500,6,…]`. | Content in JSON files with named fields. The build checks them and stops on duplicates or missing images. |
| Inline `onclick` handlers and global variables. | Three small scripts using event listeners. |
| No README, no ignore file, no build or check commands. | README, `npm run build`, `preview` and `check`, Vercel and Netlify config. |

### Selling and enquiries

| Finding | Action |
| --- | --- |
| The only enquiry route was a form that opened the visitor's email app. Many phone users have no mail app set up. | The form now sends by WhatsApp or email. An optional form service can deliver straight to the inbox (`formEndpoint`). |
| No WhatsApp anywhere. | WhatsApp on the form, machine and part pages, contact page, footer and a fixed call / WhatsApp / quote bar on phones. |
| A buyer needing several parts had to enquire one line at a time. | Enquiry cart: **+** adds a stock line and each further press adds one more. Lines in the cart are marked, and one message carries every quantity, reference and store-list page. |
| Stock was grouped under store-room headings such as "Auxiliary" and "Transmission". | Parts finder: seven numbered points on a machine photo open the parts for that section. 26 lines were moved out of the catch-all group into the section they belong to. |
| One page of about 7,700 px (9,900 px on a phone) mixing machines, parts, stock, videos and services. "Products", "Machines" and "Stock" overlapped. | Five sections: Machines, Spare Parts, Services, About, Contact. The home page is a short route into each. |
| A four-link strip for machinery, parts, cylinders and service existed in the page but was hidden. | Shown under the hero, with live counts. |
| Machine pages ended without a next step. | Each machine page has quote and WhatsApp buttons, a video, related machines and a closing call-to-action band. |
| Part pages were pop-ups with no link to stock. | Each featured part has a page listing matching lines in stock. |

### Search and sharing

| Finding | Action |
| --- | --- |
| Machine details lived at `#machine-8` style addresses, which search engines treat as the home page. | 26 machine pages and 12 part pages with their own address, title and description. Old addresses redirect. |
| All catalogue and stock content was drawn by JavaScript. | Every machine, part and stock line is in the HTML. Filters only show and hide. |
| No canonical link, share preview, sitemap, robots file or business schema. | All generated once `siteUrl` is set. Share image included. |
| Favicon was a 1536 px, 48 KB image. No touch icon or manifest. | Proper favicon, touch icon, manifest icons. |

### Speed

| Finding | Action |
| --- | --- |
| Photos of 1,400 to 1,500 px used as 95 px thumbnails. Images had no width or height, causing layout shift. | Resized copies and thumbnails, explicit dimensions, lazy loading below the fold. |
| Two font files, 211 KB together. | Converted to WOFF2 and subset: 37 KB together. |
| The YouTube player loaded on every visit. | A local poster loads instead. YouTube loads only when the visitor presses play. |
| Hero image not prioritised. | Preloaded, with a smaller version for phones. |

### Accessibility

| Finding | Action |
| --- | --- |
| Orange text on white at 3.1:1 contrast (stock counts). | Darker orange for small text on white. |
| Two `<main>` elements and no skip link. | One main landmark, skip link, one `<h1>` per page, breadcrumbs. |
| On a machine detail view the menu highlighted "About". | Each page marks its own section. |
| Decorative "/" before headings was read aloud. | Given empty alternative text. |

### Trust and legal

| Finding | Action |
| --- | --- |
| No privacy information. | Privacy page describing exactly what the form, enquiry cart and videos do. |
| Third-party brand names (ABB, Memminger, Groz-Beckert and others) used without a notice. | Trademark line in the footer and on the privacy page. |
| Location given only as "Dhaka, Bangladesh". | Fields for street address, hours, map link and Facebook, shown once filled in. See open items. |

## Open items

These need the business. Nothing here was invented or assumed on the site.

1. **WhatsApp number.** WhatsApp buttons use +880 1911 677701, the first sales number. Confirm it is on WhatsApp or give the right one (`whatsapp` in `site.json`). Until confirmed, treat WhatsApp enquiries as untested.
2. **Site address.** `siteUrl` is empty, so canonical links, share previews, sitemap and business schema are switched off. The flyers show `www.mrtexbd.com`, which did not respond when checked.
3. **Street address, opening hours, map link, Facebook page.** Empty. A flyer shows the handle `@mrtexbdhuixingbrand`.
4. **"Exclusive Sole Agent in Bangladesh".** The Lycra feeder flyer says this about HUIXING. The site does not. If it is current, it belongs in the hero and on the About page; it is the strongest trust statement available.
5. **Proof.** No years in business, customer names, installations, testimonials or warranty terms. Add real ones.
6. **Photos.** Cylinder, cleaner, spring and needle photos are about 300 px wide and blur at hero size. The yarn stopper, lubricator and ABB photos carry watermarks or cropped flyer artwork. Most machines share a representative photo.
7. **Flyers.** The archived flyers show a phone number (01911-677669) and an email (mrtexnazmul@gmail.com) that are not on the site. Confirm or replace.
8. **Stock list.** It is a 2026 snapshot and shows exact quantities to anyone, competitors included. Decide whether to show quantities or only "In stock", and who updates `stock.json`.
9. **Stock names.** Names follow the store list, including spellings such as "Taplon Rad", "Timingi Belt", "Wirebering", "Knot Cather", "Needle Detetor", "Panel Board Degital", "Groz Backert". One obvious slip, "9Germany)", was corrected to "(Germany)". The rest need someone who knows the parts.
10. **Enquiry delivery and tracking.** Add a form service so enquiries arrive without relying on the visitor's apps, and an analytics ID to see which pages bring enquiries.
11. **Email address.** A Gmail address reads as less established than one on the company domain.
12. **Videos.** The three YouTube videos could not be played from the test machine. Check they still play.

Also worth considering: a Bangla version, and a Google Business Profile linked to the site.
