import { esc, icon } from './helpers.mjs';
import { image, machineCard, productCard, videoSection, quoteButton } from './components.mjs';

/** Hero slides. The first one is rendered in the HTML; hero.js swaps the rest in. */
const slides = (ctx) => {
  const product = (slug) => ctx.data.products.products.find((p) => p.slug === slug);
  const partSlide = (slug, title, intro) => {
    const p = product(slug);
    return { title, intro, caption: `${p.tag} • ${p.name}`, image: `assets/img/${p.image}`, alt: p.name, href: `parts/${p.slug}/`, part: true };
  };
  return [
    {
      title: ['Circular', 'Knitting', 'Machines'],
      intro: 'HUIXING machinery, precision parts and on-site service for textile mills across Bangladesh.',
      caption: 'HUIXING / Circular knitting',
      image: 'assets/img/machines/hero-studio.webp',
      alt: 'HUIXING circular knitting machine',
      href: 'machines/',
      part: false,
    },
    partSlide('single-jersey-cylinder', ['Precision', 'Cylinders'], 'Source single jersey, double jersey and jacquard cylinders with on-site measurement support for your machines.'),
    partSlide('hpf-mist-lubricator', ['Machine', 'Lubrication'], 'Explore the HPF-093 mist lubricator, oil pipes and nozzles for your circular knitting equipment.'),
    partSlide('lycra-feeder', ['Yarn', 'Feeding', 'Systems'], 'Discuss Lycra feeders, yarn stoppers and replacement components with our technical team.'),
  ];
};

export const home = (ctx) => {
  const { root, site, data } = ctx;
  const { machines, families } = data.machines;
  const all = slides(ctx);
  const first = all[0];
  const featuredMachines = machines.filter((m) => m.featured).sort((a, b) => a.featured - b.featured);
  const featuredProducts = data.products.products.slice(0, 8);
  const inStock = data.stock.items.filter((i) => i.qty !== 0 && i.qty != null).length;

  const body = `<section class="hero" data-hero data-slides="${esc(JSON.stringify(all))}">
<div class="wrap stage">
<div class="copy">
<p class="kicker">${esc(site.principalBrand)} &nbsp;/&nbsp; ${esc(site.country)}</p>
<h1 data-hero-title>${first.title.join('<br>')}<em>.</em></h1>
<p data-hero-intro>${esc(first.intro)}</p>
<div class="buttons">
<a class="btn" href="${root}machines/">Explore Machines ${icon('ne')}</a>
<a class="btn btn-outline" href="${root}contact/#enquiry" data-quote>${icon('msg')} Talk to Sales</a>
</div>
</div>
<div class="display" data-hero-display>
<img data-hero-image src="${root}${first.image}" srcset="${root}assets/img/machines/hero-studio-960.webp 960w, ${root}${first.image} 1536w" sizes="(max-width: 860px) 110vw, 73vw" width="1536" height="1024" alt="${esc(first.alt)}" fetchpriority="high">
</div>
<div class="controls">
<button type="button" data-hero-prev aria-label="Previous slide">${icon('left')}</button>
<button type="button" data-hero-next aria-label="Next slide">${icon('right')}</button>
<b data-hero-number>01</b><span class="track"><span data-hero-track></span></span><span>0${all.length}</span>
</div>
<a class="caption" data-hero-link href="${root}${first.href}"><span data-hero-caption>${esc(first.caption)}</span> ${icon('ne')}</a>
</div>
</section>

<nav class="wrap routes" aria-label="What we supply">
<a href="${root}machines/">${icon('machine')}<span>New Machinery<small>${machines.length} HUIXING configurations</small></span></a>
<a href="${root}parts/">${icon('parts')}<span>Spare Parts<small>${inStock} lines in stock</small></span></a>
<a href="${root}services/#cylinder-measurement">${icon('cylinder')}<span>Custom Cylinders<small>Measurement &amp; supply</small></span></a>
<a href="${root}services/">${icon('tools')}<span>Technical Service<small>On-site support</small></span></a>
</nav>

<section class="section grey" id="machines">
<div class="wrap">
<p class="kicker">${esc(site.principalBrand)} / Machine guide</p>
<div class="heading">
<h2>Find your machine</h2>
<a class="textlink" href="${root}machines/">All ${machines.length} configurations ${icon('right')}</a>
</div>
<p class="lead">Browse HUIXING machines by fabric or configuration. Confirm availability and final specifications with ${esc(site.name)} before ordering.</p>
<div class="tiles tiles-5">
${families.map((f) => `<a href="${root}machines/?family=${f.slug}">${image(ctx, `machines/${f.image}-560.webp`, { alt: '' })}${esc(f.name)}</a>`).join('\n')}
</div>
<div class="grid grid-4">
${featuredMachines.map((m) => machineCard(ctx, m)).join('\n')}
</div>
</div>
</section>

<section class="section" id="parts">
<div class="wrap">
<p class="kicker">${esc(site.name)} / Catalogue</p>
<div class="heading">
<h2>Parts and accessories</h2>
<form class="search" action="${root}parts/" method="get" role="search">
${icon('search')}<input type="search" name="q" placeholder="Search the stock list" aria-label="Search the spare parts stock list"><button class="sr-only" type="submit">Search</button>
</form>
</div>
<p class="lead">Cylinders, feeders, lubrication and electrical parts for circular knitting machines, plus ${data.stock.items.length} lines on the 2026 store list.</p>
<div class="grid grid-4">
${featuredProducts.map((p) => productCard(ctx, p)).join('\n')}
</div>
<div class="buttons center">
<a class="btn btn-outline" href="${root}parts/">All parts ${icon('right')}</a>
<a class="btn btn-outline" href="${root}parts/#stock">Search parts in stock ${icon('search')}</a>
</div>
</div>
</section>

${videoSection(ctx)}

<section class="section" id="about">
<div class="wrap split">
<div class="visual">${image(ctx, 'machines/single-jersey.webp', { alt: 'Circular knitting machine with yarn feed assembly' })}</div>
<div>
<p class="kicker">About ${esc(site.name)}</p>
<h2>For your textile needs.</h2>
<p>Based in Dhaka, ${esc(site.name)} supplies HUIXING circular knitting machines and multi-brand spare parts to factories across Bangladesh.</p>
<p>From a new production line to a single replacement feeder, our sales and service teams work with your engineers to check specifications, source components and plan a site visit.</p>
<a class="textlink" href="${root}about/">More about us ${icon('right')}</a>
</div>
</div>
</section>

<section class="section dark" id="services">
<div class="wrap split">
<div>
<p class="kicker">Technical services</p>
<h2 class="italic">Support on your<br>factory floor.</h2>
<p>Tell us what your machine needs. Our Dhaka team can arrange an inspection, measure a cylinder or help source a replacement part.</p>
<div class="buttons">
${quoteButton(ctx, 'Technical service visit', 'Request a Visit')}
<a class="btn btn-outline" href="${root}services/">All services ${icon('right')}</a>
</div>
</div>
<div class="accordion">
${data.services
  .map(
    (s, i) =>
      `<details${i === 0 ? ' open' : ''}><summary>${esc(s.name)}</summary><p>${esc(s.summary)}</p><a class="textlink" href="${root}contact/#enquiry" data-quote="${esc(s.name)}">Enquire ${icon('ne')}</a></details>`
  )
  .join('\n')}
</div>
</div>
</section>

<script type="application/json" id="legacy-routes">${JSON.stringify({
    machines: [...machines].sort((a, b) => a.legacyIndex - b.legacyIndex).map((m) => m.slug),
    sections: { '#products': 'parts/', '#stock': 'parts/#stock', '#series': 'machines/', '#films': 'machines/#videos', '#service': 'services/', '#contact': 'contact/' },
  })}</script>`;

  const organization = site.siteUrl
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${site.siteUrl}/#business`,
        name: site.name,
        description: site.description,
        url: `${site.siteUrl}/`,
        image: `${site.siteUrl}/assets/img/og-image.jpg`,
        logo: `${site.siteUrl}/icon-512.png`,
        telephone: site.phones[0].tel,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
          ...(site.postalCode ? { postalCode: site.postalCode } : {}),
          addressLocality: site.city,
          addressCountry: site.countryCode,
        },
        areaServed: site.country,
        contactPoint: site.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.tel, contactType: 'sales', areaServed: site.countryCode })),
        ...(site.facebookUrl ? { sameAs: [site.facebookUrl] } : {}),
      }
    : null;

  return {
    key: 'home',
    path: '',
    title: `${site.name} — Circular Knitting Machinery & Spare Parts in Bangladesh`,
    description: site.description,
    preload: `<link rel="preload" as="image" href="${root}assets/img/machines/hero-studio.webp" imagesrcset="${root}assets/img/machines/hero-studio-960.webp 960w, ${root}assets/img/machines/hero-studio.webp 1536w" imagesizes="(max-width: 860px) 110vw, 73vw" fetchpriority="high">\n`,
    scripts: ['hero'],
    jsonld: [organization],
    body,
  };
};
