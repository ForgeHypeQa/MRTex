// Page shell: <head>, header, footer, call-to-action band, mobile contact dock
// and the shared enquiry dialog. Every page is rendered through layout().

import { esc, icon, whatsappUrl } from './helpers.mjs';
import { enquiryForm } from './components.mjs';

export const NAV = [
  { key: 'machines', href: 'machines/', label: 'Machines' },
  { key: 'parts', href: 'parts/', label: 'Spare Parts' },
  { key: 'services', href: 'services/', label: 'Services' },
  { key: 'about', href: 'about/', label: 'About' },
  { key: 'contact', href: 'contact/', label: 'Contact' },
];

const brand = (ctx) =>
  `<a class="brand" href="${ctx.root}" aria-label="${esc(ctx.site.name)} home"><img src="${ctx.root}assets/img/brand/logo.webp" width="40" height="40" alt="">${esc(ctx.site.name)}<span aria-hidden="true">//</span></a>`;

const head = (ctx, page) => {
  const { site, root } = ctx;
  const title = page.title.includes(site.name) ? page.title : `${page.title} | ${site.name}`;
  const url = site.siteUrl ? site.siteUrl + '/' + page.path : '';
  const image = site.siteUrl ? `${site.siteUrl}/assets/img/og-image.jpg` : '';
  const jsonld = (page.jsonld || []).filter(Boolean);
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">\n' : ''}${url && !page.noindex ? `<link rel="canonical" href="${esc(url)}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
${url ? `<meta property="og:url" content="${esc(url)}">\n` : ''}${image ? `<meta property="og:image" content="${esc(image)}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n` : ''}<meta name="theme-color" content="#090909">
<link rel="icon" href="${root}favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="${root}favicon-32.png">
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="preload" href="${root}assets/fonts/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/barlow-condensed-700-italic.woff2" as="font" type="font/woff2" crossorigin>
${page.preload || ''}<link rel="stylesheet" href="${root}assets/css/site.css?v=${ctx.version}">
${jsonld.map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>`;
};

const header = (ctx, page) => `<header class="site-header">
<div class="wrap bar">
${brand(ctx)}
<nav id="nav" aria-label="Main">
${NAV.map((item) => `<a href="${ctx.root}${item.href}"${page.nav === item.key ? ' aria-current="page"' : ''}>${item.label}</a>`).join('\n')}
</nav>
<button class="cart-button" type="button" data-quote data-cart-button><span class="sr-only">Enquiry cart, items:</span>${icon('cart')}<b data-cart-count>0</b></button>
<a class="btn btn-sm" href="${ctx.root}contact/#enquiry" data-quote>Get a Quote ${icon('ne')}</a>
<button class="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
</div>
</header>`;

const ctaBand = (ctx) => {
  const { site, root } = ctx;
  const phone = site.phones[0];
  return `<section class="cta-band" aria-labelledby="cta-title">
<div class="wrap">
<div>
<h2 id="cta-title">Need a machine, a part or a site visit?</h2>
<p>Tell us the machine model, the fabric or the part number. Sales replies with availability and next steps.</p>
</div>
<div class="buttons">
${site.whatsapp ? `<a class="btn btn-dark" href="${esc(whatsappUrl(site, `Hello ${site.name}, I have an enquiry.`))}" target="_blank" rel="noopener">${icon('msg')} WhatsApp</a>` : ''}
<a class="btn btn-dark" href="${root}contact/#enquiry" data-quote>Get a Quote ${icon('ne')}</a>
<a class="btn btn-line" href="tel:${phone.tel}">${icon('phone')} ${phone.display}</a>
</div>
</div>
</section>`;
};

const footer = (ctx) => {
  const { site, root } = ctx;
  const place = [site.streetAddress, site.city, site.country].filter(Boolean).join(', ');
  return `<footer class="site-footer">
<div class="wrap">
<div class="foot">
<div>
${brand(ctx)}
<p>${esc(site.principalBrand)} circular knitting machines, spare parts and on-site service.</p>
<p>${esc(place)}</p>
${site.openingHours ? `<p>${esc(site.openingHours)}</p>` : ''}
</div>
<div>
<h2>Explore</h2>
${NAV.map((item) => `<a href="${root}${item.href}">${item.label}</a>`).join('\n')}
<a href="${root}parts/#stock">Stock list</a>
</div>
<div>
<h2>Sales enquiries</h2>
${site.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join('\n')}
</div>
<div>
<h2>Write to us</h2>
<a href="mailto:${site.email}">${site.email}</a>
${site.whatsapp ? `<a href="${esc(whatsappUrl(site, `Hello ${site.name}, I have an enquiry.`))}" target="_blank" rel="noopener">WhatsApp sales</a>` : ''}
${site.facebookUrl ? `<a href="${esc(site.facebookUrl)}" target="_blank" rel="noopener">Facebook</a>` : ''}
</div>
</div>
<div class="end">
<p>© ${ctx.year} ${esc(site.name)}. Brand and model names belong to their owners and are used only to identify machines and compatible parts.</p>
<p><a href="${root}privacy/">Privacy</a> <a href="#top">Back to top ↑</a></p>
</div>
</div>
</footer>`;
};

/** Fixed bottom bar on phones: call, WhatsApp, quote. */
const dock = (ctx) => {
  const { site, root } = ctx;
  return `<nav class="dock" aria-label="Quick contact">
<a href="tel:${site.phones[0].tel}">${icon('phone')} Call</a>
${site.whatsapp ? `<a href="${esc(whatsappUrl(site, `Hello ${site.name}, I have an enquiry.`))}" target="_blank" rel="noopener">${icon('msg')} WhatsApp</a>` : ''}
<a class="primary" href="${root}contact/#enquiry" data-quote>Quote ${icon('ne')}</a>
</nav>`;
};

const quoteDialog = (ctx) => `<dialog id="quote-dialog" aria-labelledby="quote-title">
<button class="close" type="button" aria-label="Close" data-close>${icon('close')}</button>
<div class="dialog-body">
<p class="kicker">Sales &amp; service</p>
<h2 id="quote-title">How can we help?</h2>
${enquiryForm(ctx)}
</div>
</dialog>`;

/** Values the browser scripts need. Kept as JSON so no inline script runs. */
const clientConfig = (ctx) => {
  const { site } = ctx;
  return JSON.stringify({
    name: site.name,
    whatsapp: site.whatsapp,
    email: site.email,
    phone: site.phones[0],
    formEndpoint: site.formEndpoint,
    root: ctx.root,
  }).replace(/</g, '\\u003c');
};

const analytics = (site) =>
  site.analytics?.googleTagId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(site.analytics.googleTagId)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(site.analytics.googleTagId)}');</script>`
    : '';

export const layout = (ctx, page) => `<!doctype html>
<html lang="${ctx.site.language}">
${head(ctx, page)}
<body id="top" data-page="${page.key}">
<a class="skip" href="#main">Skip to content</a>
${header(ctx, page)}
<main id="main">
${page.body}
</main>
${page.hideCta ? '' : ctaBand(ctx)}
${footer(ctx)}
${dock(ctx)}
${quoteDialog(ctx)}
<script type="application/json" id="site-config">${clientConfig(ctx)}</script>
${['site', ...(page.scripts || [])].map((name) => `<script defer src="${ctx.root}assets/js/${name}.js?v=${ctx.version}"></script>`).join('\n')}
${analytics(ctx.site)}
</body>
</html>
`;
