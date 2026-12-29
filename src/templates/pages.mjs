// Services, About, Contact, Privacy and the 404 page.

import { esc, icon, whatsappUrl } from './helpers.mjs';
import { image, pageHead, breadcrumbLd, enquiryForm, quoteButton, whatsappButton } from './components.mjs';

export const servicesPage = (ctx) => {
  const { root, site, data } = ctx;

  const body = `${pageHead({
    kicker: 'Technical services',
    title: 'Support on your<br>factory floor.',
    intro: 'Tell us what your machine needs. Our Dhaka team can arrange an inspection, measure a cylinder or help source a replacement part.',
    crumbs: [{ label: 'Home', href: root }, { label: 'Services' }],
  })}

<section class="section">
<div class="wrap services">
${data.services
  .map(
    (s, i) => `<article id="${s.slug}">
<p class="number">0${i + 1}</p>
<div>
<h2 class="h3">${icon(s.icon)} ${esc(s.name)}</h2>
<p>${esc(s.summary)}</p>
</div>
<div>
<p class="label">Send us</p>
<ul class="checklist">
${s.send.map((line) => `<li>${icon('check')} ${esc(line)}</li>`).join('\n')}
</ul>
<a class="textlink" href="${root}contact/#enquiry" data-quote="${esc(s.name)}">Enquire ${icon('ne')}</a>
</div>
</article>`
  )
  .join('\n')}
</div>
</section>

<section class="section grey">
<div class="wrap">
<p class="kicker">How it works</p>
<h2>From enquiry to site visit</h2>
<ol class="steps">
<li><b>01</b><h3>Tell us the problem</h3><p>Send the machine brand, model and what you need by WhatsApp, phone or the enquiry form.</p></li>
<li><b>02</b><h3>We review it</h3><p>Sales and service check the specification, the fit and what is available before preparing an offer.</p></li>
<li><b>03</b><h3>Visit or supply</h3><p>We arrange an on-site visit where it is needed, or supply the part with delivery options.</p></li>
</ol>
<div class="buttons">
${quoteButton(ctx, 'Technical service visit', 'Request a Visit')}
${whatsappButton(ctx, `Hello ${site.name}, I would like to arrange a technical service visit.`)}
</div>
</div>
</section>`;

  return {
    key: 'services',
    nav: 'services',
    path: 'services/',
    title: 'Knitting Machine Service, Cylinder Measurement & Parts Sourcing',
    description: `On-site cylinder measurement, circular knitting machine troubleshooting, replacement parts sourcing and installation support from ${site.name}, Dhaka.`,
    jsonld: [breadcrumbLd(ctx, [{ label: 'Home', path: '' }, { label: 'Services', path: 'services/' }])],
    body,
  };
};

export const aboutPage = (ctx) => {
  const { root, site, data } = ctx;
  const { machines, families } = data.machines;
  const { items, sections } = data.stock;
  const inStock = items.filter((i) => i.qty !== 0 && i.qty != null).length;

  const body = `${pageHead({
    kicker: `About ${site.name}`,
    title: 'For your textile needs.',
    intro: `Based in Dhaka, ${site.name} supplies HUIXING circular knitting machines and multi-brand spare parts to factories across Bangladesh.`,
    crumbs: [{ label: 'Home', href: root }, { label: 'About' }],
  })}

<section class="section">
<div class="wrap split">
<div class="visual">${image(ctx, 'machines/single-jersey.webp', { alt: 'Circular knitting machine with yarn feed assembly' })}</div>
<div>
<p class="kicker">What we do</p>
<h2>Machines, parts and service from one team.</h2>
<p>From a new production line to a single replacement feeder, our sales and service teams work with your engineers to check specifications, source components and plan a site visit.</p>
<div class="buttons">
<a class="btn" href="${root}contact/">Contact Our Team ${icon('ne')}</a>
<a class="btn btn-outline" href="${root}machines/">See the machines ${icon('right')}</a>
</div>
</div>
</div>
</section>

<section class="section dark">
<div class="wrap">
<p class="kicker">At a glance</p>
<h2>What you can get from us</h2>
<dl class="facts">
<div><dt>${machines.length}</dt><dd>HUIXING machine configurations across ${families.length} families</dd></div>
<div><dt>${inStock}</dt><dd>spare-part lines in stock on the 2026 store list</dd></div>
<div><dt>${sections.filter((s) => s.number).length}</dt><dd>machine sections in the parts finder, from yarn feeding to frame &amp; doors</dd></div>
<div><dt>${data.services.length}</dt><dd>technical services, from cylinder measurement to installation</dd></div>
</dl>
</div>
</section>

<section class="section">
<div class="wrap">
<p class="kicker">Three ways to work with us</p>
<h2>Where to start</h2>
<div class="routes routes-cards">
<a href="${root}machines/">${icon('machine')}<span>New Machinery<small>Single jersey, double jersey, jacquard, terry, fleece and auto-striping</small></span></a>
<a href="${root}parts/#stock">${icon('parts')}<span>Spare Parts<small>Tap the machine in the parts finder, add what you need and send one enquiry</small></span></a>
<a href="${root}services/">${icon('tools')}<span>Technical Service<small>Cylinder measurement, troubleshooting, sourcing and installation</small></span></a>
</div>
</div>
</section>`;

  return {
    key: 'about',
    nav: 'about',
    path: 'about/',
    title: `About ${site.name} — HUIXING Machinery & Spare Parts, Dhaka`,
    description: `${site.name} supplies HUIXING circular knitting machines, multi-brand spare parts and on-site technical service to textile factories across Bangladesh.`,
    jsonld: [breadcrumbLd(ctx, [{ label: 'Home', path: '' }, { label: 'About', path: 'about/' }])],
    body,
  };
};

export const contactPage = (ctx) => {
  const { root, site } = ctx;
  const place = [site.streetAddress, site.city, site.country].filter(Boolean).join(', ');

  const body = `${pageHead({
    kicker: 'Sales & service',
    title: 'Talk to our team',
    intro: 'Call, message or send an enquiry. Include the machine model, gauge or part reference and we can answer faster.',
    crumbs: [{ label: 'Home', href: root }, { label: 'Contact' }],
  })}

<section class="section">
<div class="wrap contact">
<div class="channels">
<div class="channel">
${icon('phone')}
<div>
<h2 class="h3">Call sales</h2>
${site.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join('\n')}
</div>
</div>
${
  site.whatsapp
    ? `<div class="channel">
${icon('msg')}
<div>
<h2 class="h3">WhatsApp</h2>
<a href="${esc(whatsappUrl(site, `Hello ${site.name}, I have an enquiry.`))}" target="_blank" rel="noopener">Message sales on WhatsApp</a>
<p>Photos of the part or nameplate help us identify it.</p>
</div>
</div>`
    : ''
}
<div class="channel">
${icon('mail')}
<div>
<h2 class="h3">Email</h2>
<a href="mailto:${site.email}">${site.email}</a>
</div>
</div>
<div class="channel">
${icon('pin')}
<div>
<h2 class="h3">Location</h2>
<p>${esc(place)}</p>
${site.mapUrl ? `<a href="${esc(site.mapUrl)}" target="_blank" rel="noopener">Open in Google Maps</a>` : ''}
${site.openingHours ? `<p>${esc(site.openingHours)}</p>` : ''}
</div>
</div>
</div>
<div class="form-card" id="enquiry">
<p class="kicker">Enquiry</p>
<h2>How can we help?</h2>
${enquiryForm(ctx)}
</div>
</div>
</section>`;

  return {
    key: 'contact',
    nav: 'contact',
    path: 'contact/',
    hideCta: true,
    title: `Contact ${site.name} — Sales & Service, Dhaka`,
    description: `Call ${site.phones[0].display}, message on WhatsApp or send an enquiry to ${site.name} for HUIXING machines, spare parts and technical service.`,
    jsonld: [breadcrumbLd(ctx, [{ label: 'Home', path: '' }, { label: 'Contact', path: 'contact/' }])],
    body,
  };
};

export const privacyPage = (ctx) => {
  const { root, site } = ctx;
  const body = `${pageHead({
    kicker: 'Legal',
    title: 'Privacy',
    crumbs: [{ label: 'Home', href: root }, { label: 'Privacy' }],
  })}

<section class="section">
<div class="wrap prose">
<h2 class="h3">Enquiries</h2>
<p>${
    site.formEndpoint
      ? `When you send the enquiry form, the details you enter are sent to ${esc(site.name)} so that we can reply. `
      : `This website does not store the details you type into the enquiry form. `
  }When you choose WhatsApp or email, the form prepares a message in that app and you send it yourself. ${esc(site.name)} then receives what you sent and uses it only to answer your enquiry.</p>
<h2 class="h3">Enquiry cart</h2>
<p>Parts you add to your cart are saved in your own browser so the cart is still there on the next page. Clear the cart, or your browser data, to remove it.</p>
<h2 class="h3">Videos</h2>
<p>Machine videos are hosted by YouTube. Nothing is loaded from YouTube until you press play; after that, YouTube's own privacy terms apply to the player.</p>
${site.analytics?.googleTagId ? `<h2 class="h3">Analytics</h2>\n<p>We use Google Analytics to count visits and see which pages are useful. It sets cookies in your browser.</p>` : ''}
<h2 class="h3">Brand names</h2>
<p>Machine and component brand names on this site belong to their owners. They are shown to identify machines and compatible parts and do not imply endorsement.</p>
<h2 class="h3">Questions</h2>
<p>Write to <a class="linkish" href="mailto:${site.email}">${site.email}</a>.</p>
</div>
</section>`;

  return {
    key: 'privacy',
    path: 'privacy/',
    title: 'Privacy',
    description: `How ${site.name} handles enquiries sent from this website.`,
    body,
  };
};

export const notFoundPage = (ctx) => {
  const { root } = ctx;
  const body = `${pageHead({ kicker: 'Error 404', title: 'Page not found', intro: 'That page has moved or no longer exists.' })}

<section class="section">
<div class="wrap">
<div class="routes routes-cards">
<a href="${root}machines/">${icon('machine')}<span>Machines<small>HUIXING machine guide</small></span></a>
<a href="${root}parts/">${icon('parts')}<span>Spare Parts<small>Featured parts and stock list</small></span></a>
<a href="${root}contact/">${icon('msg')}<span>Contact<small>Sales and service</small></span></a>
</div>
</div>
</section>`;

  return {
    key: 'not-found',
    path: '404.html',
    noindex: true,
    title: 'Page not found',
    description: 'This page has moved or no longer exists. Browse machines, spare parts or contact sales.',
    body,
  };
};
