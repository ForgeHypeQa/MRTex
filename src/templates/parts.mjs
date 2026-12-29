import { esc, icon, searchKey } from './helpers.mjs';
import { image, pageHead, breadcrumbs, breadcrumbLd, productCard, stockItem, quoteButton, whatsappButton } from './components.mjs';

const isAvailable = (item) => item.qty !== 0 && item.qty != null;

export const partsIndex = (ctx) => {
  const { root, site, data } = ctx;
  const { products, groups } = data.products;
  const { items, sections, list, finderImage } = data.stock;
  const count = (name) => available.filter((i) => i.section === name).length;
  const available = items.filter(isAvailable);

  const body = `${pageHead({
    kicker: `${site.name} / Catalogue`,
    title: 'Spare parts',
    intro: `Cylinders, feeders, lubrication, electrical and knitting parts for circular knitting machines. Tap the machine in the parts finder to browse ${available.length} lines in stock.`,
    crumbs: [{ label: 'Home', href: root }, { label: 'Spare Parts' }],
  })}

<section class="section">
<div class="wrap" data-product-guide>
<p class="kicker">Featured parts</p>
<div class="heading">
<h2>Parts we supply</h2>
<a class="textlink" href="#stock">Open the parts finder ${icon('down')}</a>
</div>
<div class="chips" role="group" aria-label="Part group">
<button type="button" data-group="" aria-pressed="true">All parts</button>
${groups.map((g) => `<button type="button" data-group="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('\n')}
</div>
<div class="grid grid-4" data-product-list>
${products.map((p) => productCard(ctx, p)).join('\n')}
</div>
</div>
</section>

<section class="section grey" id="stock">
<div class="wrap" data-stock>
<p class="kicker">${esc(site.name)} / ${esc(list)}</p>
<h2>Parts finder</h2>
<p class="lead">Tap a number to see parts for that section. Use + to add an item to your price enquiry.</p>
<div class="finder">
<figure class="finder-map">
${image(ctx, finderImage, { alt: 'Circular knitting machine with numbered sections' })}
${sections
  .filter((s) => s.spot)
  .map(
    (s) =>
      `<button type="button" class="spot" style="left:${s.spot.x}%;top:${s.spot.y}%" data-section="${esc(s.name)}" aria-pressed="false"><span aria-hidden="true">${s.number}</span><span class="sr-only">${esc(s.name)}</span></button>`
  )
  .join('\n')}
</figure>
<div>
<p class="label">Machine sections</p>
<div class="sections" role="group" aria-label="Machine section">
<button type="button" class="all" data-section="" aria-pressed="true"><b>${icon('ne')}</b><span>All parts</span><strong>${available.length}</strong></button>
${sections.map((s) => `<button type="button" data-section="${esc(s.name)}" aria-pressed="false"><b>${s.number || '…'}</b><span>${esc(s.name)}</span><strong>${count(s.name)}</strong></button>`).join('\n')}
</div>
<p class="fine">Approximate locations · Confirm compatibility with your machine model. Stock reflects the 2026 store list.</p>
</div>
</div>
<div class="list-head" id="parts-list">
<h3 data-stock-title>All parts</h3>
<button class="btn" type="button" data-quote>${icon('cart')}<span>View cart (<b data-cart-count>0</b>)</span></button>
</div>
<div class="tools">
<label class="search">${icon('search')}<input type="search" data-stock-search placeholder="Part, size, model or reference" aria-label="Find a part"></label>
<select data-stock-status aria-label="Stock status">
<option value="1">In stock</option>
<option value="all">All records</option>
<option value="0">Zero stock</option>
<option value="-1">Quantity unknown</option>
</select>
</div>
<p class="hits" data-stock-hits aria-live="polite">${items.length} records</p>
<ul class="stock" data-stock-list>
${items.map(stockItem).join('\n')}
</ul>
<p class="empty" data-stock-empty hidden>No parts match. <button type="button" class="linkish" data-stock-reset>Reset filters</button> or <a class="linkish" href="${root}contact/#enquiry" data-quote="Spare part enquiry">ask sales about another part</a>.</p>
<button class="btn btn-outline" type="button" data-stock-more hidden>More parts ${icon('down')}</button>
</div>
</section>

<section class="section">
<div class="wrap split">
<div>
<p class="kicker">Not on the list?</p>
<h2>We can source it.</h2>
<p>Send a part number or describe the existing component. We check fit, availability and delivery options before preparing an offer.</p>
<div class="buttons">
${quoteButton(ctx, 'Replacement parts sourcing', 'Source a Part')}
${whatsappButton(ctx, `Hello ${site.name}, I am looking for a spare part.`)}
</div>
</div>
<ul class="checklist">
<li>${icon('check')} Part number, or a photo of the existing part</li>
<li>${icon('check')} Machine brand, model and gauge</li>
<li>${icon('check')} Quantity required and factory location</li>
</ul>
</div>
</section>`;

  return {
    key: 'parts',
    nav: 'parts',
    path: 'parts/',
    title: 'Circular Knitting Machine Spare Parts in Stock, Dhaka',
    description: `Cylinders, sinkers, needles, cams, feeders, belts, bearings, inverters and lubrication parts for circular knitting machines. Search ${items.length} lines on the ${site.name} store list.`,
    scripts: ['catalog'],
    jsonld: [breadcrumbLd(ctx, [{ label: 'Home', path: '' }, { label: 'Spare Parts', path: 'parts/' }])],
    body,
  };
};

export const productPage = (ctx, product) => {
  const { root, site, data } = ctx;
  const { products, flyerNote } = data.products;
  const service = product.service && data.services.find((s) => s.slug === product.service);
  const words = (product.stockSearch || '').split(/\s+/).filter(Boolean).map(searchKey);
  const matches = words.length
    ? data.stock.items.filter((i) => isAvailable(i) && words.every((w) => searchKey(`${i.name} ${i.ref} ${i.section}`).includes(w)))
    : [];
  const others = products.filter((p) => p.slug !== product.slug);
  // Same group first, then the rest of the range, four cards in all.
  const related = [...others.filter((p) => p.group === product.group), ...others.filter((p) => p.group !== product.group)].slice(0, 4);
  const crumbs = [{ label: 'Home', href: root }, { label: 'Spare Parts', href: `${root}parts/` }, { label: product.name }];

  const body = `<section class="section detail">
<div class="wrap">
${breadcrumbs(crumbs)}
<div class="duo top">
<figure class="shot shot-part">
${image(ctx, product.image, { alt: product.name, eager: true })}
</figure>
<div>
<p class="kicker">${esc(product.group)} / ${esc(product.tag)}</p>
<h1>${esc(product.name)}</h1>
<p>${esc(product.summary)}</p>
<div class="buttons">
${quoteButton(ctx, product.name)}
${whatsappButton(ctx, `Hello ${site.name}, please quote: ${product.name}.`)}
</div>
${service ? `<p class="aside">${icon('cylinder')} <span><a class="linkish" href="${root}services/#${service.slug}">${esc(service.name)}</a>: ${esc(service.summary)}</span></p>` : ''}
${product.flyer ? `<p class="aside">${icon('ne')} <span><a class="linkish" href="${root}assets/img/flyers/${product.flyer}.webp" target="_blank" rel="noopener">View product flyer</a>. ${esc(flyerNote)}</span></p>` : ''}
</div>
</div>
</div>
</section>

${
  matches.length
    ? `<section class="section grey">
<div class="wrap">
<p class="kicker">${esc(data.stock.list)}</p>
<div class="heading">
<h2>Related lines in stock</h2>
<a class="textlink" href="${root}parts/?q=${encodeURIComponent(product.stockSearch)}#stock">Open in stock list ${icon('right')}</a>
</div>
<ul class="stock">
${matches.slice(0, 9).map(stockItem).join('\n')}
</ul>
${matches.length > 9 ? `<p class="fine">${matches.length - 9} more matching lines in the stock list.</p>` : ''}
</div>
</section>`
    : ''
}

${
  related.length
    ? `<section class="section${matches.length ? '' : ' grey'}">
<div class="wrap">
<p class="kicker">${esc(site.name)} / Catalogue</p>
<div class="heading">
<h2>More parts</h2>
<a class="textlink" href="${root}parts/">All parts ${icon('right')}</a>
</div>
<div class="grid grid-4">
${related.map((p) => productCard(ctx, p)).join('\n')}
</div>
</div>
</section>`
    : ''
}`;

  return {
    key: 'product',
    nav: 'parts',
    path: `parts/${product.slug}/`,
    title: `${product.name} for Circular Knitting Machines`,
    description: `${product.name} (${product.tag}) supplied in Bangladesh by ${site.name}. ${product.summary}`,
    jsonld: [
      breadcrumbLd(ctx, [
        { label: 'Home', path: '' },
        { label: 'Spare Parts', path: 'parts/' },
        { label: product.name, path: `parts/${product.slug}/` },
      ]),
    ],
    body,
  };
};
