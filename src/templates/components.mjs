// Reusable pieces of markup.

import { esc, icon, searchKey, gaugeRanges, stockLabel, stockStatus, whatsappUrl } from './helpers.mjs';

/** <img> with real width/height (no layout shift). `file` is relative to assets/img/. */
export const image = (ctx, file, { alt = '', className = '', eager = false, sizes = '', srcset = '' } = {}) => {
  const { width, height } = ctx.imageSize(file);
  return `<img src="${ctx.root}assets/img/${file}" width="${width}" height="${height}" alt="${esc(alt)}"${className ? ` class="${className}"` : ''}${srcset ? ` srcset="${srcset}"` : ''}${sizes ? ` sizes="${sizes}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};

export const pageHead = ({ kicker, title, intro = '', crumbs = [] }) => `<section class="page-head">
<div class="wrap">
${crumbs.length ? breadcrumbs(crumbs) : ''}
<p class="kicker">${esc(kicker)}</p>
<h1>${title}</h1>
${intro ? `<p>${esc(intro)}</p>` : ''}
</div>
</section>`;

export const breadcrumbs = (crumbs) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map((c) => (c.href ? `<li><a href="${c.href}">${esc(c.label)}</a></li>` : `<li aria-current="page">${esc(c.label)}</li>`))
    .join('')}</ol></nav>`;

export const breadcrumbLd = (ctx, crumbs) =>
  ctx.site.siteUrl
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          ...(c.path !== undefined ? { item: `${ctx.site.siteUrl}/${c.path}` } : {}),
        })),
      }
    : null;

/** Generic catalogue card. */
export const card = ({ href, picture, tag, name, action, className = '', attrs = '', heading = 'h3' }) =>
  `<a class="card${className ? ' ' + className : ''}" href="${href}"${attrs ? ' ' + attrs : ''}>
<div class="pic">${picture}</div>
<p class="tag">${esc(tag)}</p>
<${heading} class="name">${esc(name)}</${heading}>
<span class="go">${action} ${icon('ne')}</span>
</a>`;

export const machineCard = (ctx, machine, heading = 'h3') =>
  card({
    href: `${ctx.root}machines/${machine.slug}/`,
    className: 'card-white',
    picture: image(ctx, `machines/${machine.image}-560.webp`, { alt: '' }),
    tag: machine.family,
    name: machine.name,
    action: 'Details',
    heading,
    attrs: `data-family="${esc(machine.familySlug)}" data-k="${searchKey(['Huixing', machine.family, machine.name, machine.summary, machine.specSummary || ''].join(' '))}" data-g="${gaugeRanges(machine.specSummary)}"`,
  });

export const productCard = (ctx, product, heading = 'h3') =>
  card({
    href: `${ctx.root}parts/${product.slug}/`,
    picture: image(ctx, product.thumb || product.image, { alt: '' }),
    tag: product.tag,
    name: product.name,
    action: 'Explore',
    heading,
    attrs: `data-group="${esc(product.group)}"`,
  });

/**
 * One line of the store list. Filtering reads the data-* attributes;
 * site.js turns the + button into a quantity stepper once the line is in the cart.
 */
export const stockItem = (item) => {
  const status = stockStatus(item.qty);
  const name = esc(item.name);
  const notes = [
    item.sharedDescription ? 'Several entries share this description. Quote the reference when ordering.' : '',
    item.verifyUnit ? 'Verify the recorded unit and size with sales.' : '',
  ].filter(Boolean);
  return `<li class="part" data-section="${esc(item.section)}" data-status="${status}" data-k="${searchKey(`${item.name} ${item.ref} ${item.section}`)}" data-ref="${esc(item.ref)}" data-page="${item.page}" data-name="${name}">
<p class="meta"><span>${esc(item.ref)} / ${esc(item.section)}</span><span class="in-cart-flag" hidden>${icon('check')} In cart</span></p>
<h3>${name}</h3>
${notes.map((n) => `<p class="note">${n}</p>`).join('')}
<div class="row"><span class="avail s${status}">${esc(stockLabel(item.qty))}</span><div class="stepper"><button type="button" class="step" data-step="-1" aria-label="One fewer: ${name}" hidden>${icon('minus')}</button><input data-qty inputmode="numeric" autocomplete="off" aria-label="Quantity: ${name}" hidden><button type="button" class="step add" data-step="1" aria-label="Add one to cart: ${name}">${icon('plus')}<span>Add</span></button></div></div>
</li>`;
};

/**
 * Enquiry form. Used in the dialog on every page and inline on the contact page.
 * Without a form endpoint it hands the message to WhatsApp or the visitor's mail app.
 */
export const enquiryForm = (ctx, { id = '' } = {}) => {
  const { site } = ctx;
  return `<form class="enquiry"${id ? ` id="${id}"` : ''} data-enquiry>
<div class="basket" data-basket hidden>
<div class="basket-head"><h3>Your cart</h3><button type="button" class="linkish" data-clear-cart>Clear cart</button></div>
<ul></ul>
</div>
<label>Product or service<input name="product" required placeholder="Machine, part or service"></label>
<label>Your name<input name="person" required autocomplete="name"></label>
<label>Company or factory<input name="company" autocomplete="organization"></label>
<label>Phone or email<input name="contact" required inputmode="email"></label>
<label>Requirements<textarea name="notes" rows="3" placeholder="Quantity, machine model, site location…"></textarea></label>
<div class="send">
${site.formEndpoint ? `<button class="btn" type="submit" data-via="form">Send enquiry ${icon('right')}</button>` : ''}
${site.whatsapp ? `<button class="btn${site.formEndpoint ? ' btn-outline' : ''}" type="submit" data-via="whatsapp">${icon('msg')} Send on WhatsApp</button>` : ''}
<button class="btn${site.formEndpoint || site.whatsapp ? ' btn-outline' : ''}" type="submit" data-via="email">${icon('mail')} Send by email</button>
</div>
<p class="fine">${site.formEndpoint ? 'Or send it yourself: ' : ''}WhatsApp and email open with your message ready, and nothing is sent until you press send there. <button type="button" class="linkish" data-copy>Copy the message instead</button></p>
<p class="status" role="status" aria-live="polite"></p>
<a class="textlink" href="tel:${site.phones[0].tel}">${icon('phone')} Call ${site.phones[0].display}</a>
</form>`;
};

/** Click-to-load YouTube player: nothing is requested from YouTube until the visitor presses play. */
export const videoFacade = (ctx, video) =>
  `<button class="video" type="button" data-video="${esc(video.id)}" data-title="${esc(video.title)}">${image(ctx, 'machines/hero-studio-960.webp', { alt: '' })}<span class="play">${icon('play')}</span><span class="video-title">${esc(video.title)}</span><span class="sr-only">Play video</span></button>`;

export const videoSection = (ctx) => {
  const { videos } = ctx.data;
  return `<section class="section dark films" id="videos">
<div class="wrap">
<p class="kicker">${esc(ctx.site.principalBrand)} / Video</p>
<h2>Machines in action</h2>
<div class="duo">
<div data-screen>${videoFacade(ctx, videos[0])}</div>
<div class="playlist">
${videos
  .map(
    (v, i) =>
      `<button type="button" data-play="${esc(v.id)}" data-title="${esc(v.title)}" aria-pressed="${i === 0}"><strong>0${i + 1} ${icon('play')}</strong><span>${esc(v.title)}<small>${esc(v.caption)}</small></span></button>`
  )
  .join('\n')}
</div>
</div>
</div>
</section>`;
};

export const quoteButton = (ctx, item, label = 'Request a Quote', className = 'btn') =>
  `<a class="${className}" href="${ctx.root}contact/#enquiry" data-quote="${esc(item)}">${label} ${icon('ne')}</a>`;

export const whatsappButton = (ctx, text, label = 'WhatsApp sales') =>
  ctx.site.whatsapp
    ? `<a class="btn btn-outline" href="${esc(whatsappUrl(ctx.site, text))}" target="_blank" rel="noopener">${icon('msg')} ${label}</a>`
    : '';
