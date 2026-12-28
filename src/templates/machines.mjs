import { esc, icon } from './helpers.mjs';
import { image, pageHead, breadcrumbs, machineCard, breadcrumbLd, videoFacade, videoSection, quoteButton, whatsappButton } from './components.mjs';

/** Featured models first (in their set order), then the rest in list order. */
const sorted = (machines) => [...machines].sort((a, b) => (a.featured || 99) - (b.featured || 99));

export const machinesIndex = (ctx) => {
  const { root, site, data } = ctx;
  const { machines, families } = data.machines;

  const body = `${pageHead({
    kicker: `${site.principalBrand} / Machine guide`,
    title: 'Find your machine',
    intro: `Browse ${machines.length} HUIXING circular knitting machine configurations by fabric or set-up. Confirm availability and final specifications with ${site.name} before ordering.`,
    crumbs: [{ label: 'Home', href: root }, { label: 'Machines' }],
  })}

<section class="section grey">
<div class="wrap" data-machine-guide>
<label class="search search-wide">${icon('search')}<input type="search" data-machine-search placeholder="Search by fabric, machine, model or gauge (e.g. 24G)" aria-label="Search HUIXING machines"></label>
<div class="tiles" role="group" aria-label="Machine family">
<button type="button" data-family="" aria-pressed="true">${image(ctx, 'machines/hero-studio-960.webp', { alt: '' })}All machines</button>
${families.map((f) => `<button type="button" data-family="${f.slug}" aria-pressed="false">${image(ctx, `machines/${f.image}-560.webp`, { alt: '' })}${esc(f.name)}</button>`).join('\n')}
</div>
<p class="hits" data-machine-hits aria-live="polite">${machines.length} of ${machines.length} configurations · Series photos are illustrative unless identified.</p>
<div class="grid grid-4" data-machine-list>
${sorted(machines).map((m) => machineCard(ctx, m, 'h2')).join('\n')}
</div>
<p class="empty" data-machine-empty hidden>No machine matches that search. <button type="button" class="linkish" data-machine-reset>Clear filters</button> or <a class="linkish" href="${root}contact/#enquiry" data-quote="HUIXING machine enquiry">ask sales</a>.</p>
</div>
</section>

<section class="section">
<div class="wrap split">
<div>
<p class="kicker">Factory expansion</p>
<h2>Planning a new knitting line?</h2>
<p>Discuss your current machine fleet, available floor space and production goals with our sales team. Tell us the fabric construction, yarn count, target GSM and daily output you need, and we will check the available machine configurations.</p>
<div class="buttons">
${quoteButton(ctx, 'Knitting line enquiry', 'Plan a Line')}
${whatsappButton(ctx, `Hello ${site.name}, I would like to discuss machines for a knitting line.`)}
</div>
</div>
<div class="visual">${image(ctx, 'machines/double-jersey.webp', { alt: 'HUIXING circular knitting machine' })}</div>
</div>
</section>

${videoSection(ctx)}`;

  return {
    key: 'machines',
    nav: 'machines',
    path: 'machines/',
    title: 'HUIXING Circular Knitting Machines in Bangladesh',
    description: `Single jersey, double jersey, jacquard, terry, fleece and auto-striping HUIXING circular knitting machines supplied and supported by ${site.name}, Dhaka.`,
    scripts: ['catalog'],
    jsonld: [breadcrumbLd(ctx, [{ label: 'Home', path: '' }, { label: 'Machines', path: 'machines/' }])],
    body,
  };
};

const specTable = (ctx, machine) => {
  const { specColumns } = ctx.data.machines;
  if (machine.specRows) {
    const keys = ['diameter', 'feeders', 'gauge', 'rpm', 'power'];
    return `<div class="table-scroll"><table class="spec">
<thead><tr>${specColumns.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>
${machine.specRows.map((row) => `<tr>${keys.map((k) => `<td>${esc(row[k])}</td>`).join('')}</tr>`).join('\n')}
</tbody>
</table></div>
${machine.imageIsExact ? '' : '<p class="fine">— Confirm with sales for this set-up.</p>'}`;
  }
  return `<p>${esc(machine.specSummary || 'Diameter, feeders, gauge, speed and motor power depend on the required configuration. Request a technical sheet with your quotation.')}</p>`;
};

export const machinePage = (ctx, machine) => {
  const { root, site, data } = ctx;
  const { machines } = data.machines;
  const video = data.videos[machine.video];
  const related = sorted(machines.filter((m) => m.family === machine.family && m.slug !== machine.slug)).slice(0, 4);
  const item = `${site.principalBrand} — ${machine.name}`;
  const crumbs = [
    { label: 'Home', href: root },
    { label: 'Machines', href: `${root}machines/` },
    { label: machine.family, href: `${root}machines/?family=${machine.familySlug}` },
    { label: machine.name },
  ];

  const body = `<section class="section detail">
<div class="wrap">
${breadcrumbs(crumbs)}
<div class="duo top">
<figure class="shot">
${image(ctx, `machines/${machine.image}.webp`, { alt: machine.imageIsExact ? `HUIXING ${machine.name}` : `HUIXING ${machine.family.toLowerCase()} circular knitting machine`, eager: true })}
<figcaption>${machine.imageIsExact ? esc(machine.name) : 'Representative HUIXING machine · Actual configuration may differ'}</figcaption>
</figure>
<div>
<p class="kicker">${esc(site.principalBrand)} / ${esc(machine.family)}</p>
<h1>${esc(machine.name)}</h1>
<p>${esc(machine.summary)}</p>
<div class="buttons">
<a class="btn" href="${root}contact/#enquiry" data-quote="${esc(item)}" data-quote-notes="Fabric, gauge, diameter, quantity and factory location">Request a Quote ${icon('ne')}</a>
${whatsappButton(ctx, `Hello ${site.name}, please send details and a quotation for: ${item}.`)}
</div>
<h2 class="h3">Specifications</h2>
${specTable(ctx, machine)}
${machine.fabricSample ? `<h2 class="h3">Fabric sample</h2>\n${image(ctx, `machines/${machine.fabricSample}.webp`, { alt: 'Jacquard sample with contrasting stripes', className: 'sample' })}` : ''}
</div>
</div>
</div>
</section>

<section class="section dark films">
<div class="wrap duo">
<div data-screen>${videoFacade(ctx, video)}</div>
<div>
<p class="kicker">Series video</p>
<h2>${esc(video.title)}</h2>
<p>${esc(video.caption)} · General footage for reference.</p>
<a class="textlink" href="${root}machines/#videos">All videos ${icon('right')}</a>
</div>
</div>
</section>

${
  related.length
    ? `<section class="section grey">
<div class="wrap">
<p class="kicker">${esc(machine.family)}</p>
<div class="heading">
<h2>Related machines</h2>
<a class="textlink" href="${root}machines/?family=${machine.familySlug}">All ${esc(machine.family.toLowerCase())} ${icon('right')}</a>
</div>
<div class="grid grid-4">
${related.map((m) => machineCard(ctx, m)).join('\n')}
</div>
</div>
</section>`
    : ''
}`;

  return {
    key: 'machine',
    nav: 'machines',
    path: `machines/${machine.slug}/`,
    title: `${machine.name} — HUIXING ${machine.family} Knitting Machine`,
    description: `${machine.summary} HUIXING ${machine.family.toLowerCase()} circular knitting machine supplied in Bangladesh by ${site.name}.`,
    jsonld: [
      breadcrumbLd(ctx, [
        { label: 'Home', path: '' },
        { label: 'Machines', path: 'machines/' },
        { label: machine.name, path: `machines/${machine.slug}/` },
      ]),
    ],
    body,
  };
};
