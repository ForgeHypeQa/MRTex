// Small helpers shared by every template. No dependencies.

export const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Normalised text used for client-side search (same rules as assets/js/catalog.js). */
export const searchKey = (text) =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/colour/g, 'color')
    .replace(/[^a-z0-9]/g, '');

/** Gauge ranges found in a spec string, e.g. "7–42G … 12–32G" -> "7-42,12-32". */
export const gaugeRanges = (text) =>
  [...String(text ?? '').matchAll(/([0-9]+)(?:–([0-9]+))?G/g)]
    .map((m) => `${m[1]}-${m[2] || m[1]}`)
    .join(',');

const ICONS = {
  right: 'M3 12h18m-7-7 7 7-7 7',
  left: 'M21 12H3m7-7-7 7 7 7',
  down: 'M5 9l7 7 7-7',
  ne: 'M5 19 19 5M5 5h14v14',
  msg: 'M21 11a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11ZM8 10h8M8 14h5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
  pin: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  cart: 'M3 4h2.5l2.2 10.5h9.8L20 7H6.5M9 19.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  check: 'M4 12l5 5L20 6',
  play: 'M7 4l13 8-13 8Z',
  machine: 'M2 5l10-3 10 3v2H2ZM5 7v5h14V7M9 7v5m6-5v5M3 21l2-9h14l2 9H3Zm4 0 1-6h8l1 6',
  parts: 'M10 2h4l.6 2.6 2 .9 2.4-1.2 2.7 3-1.4 2 .6 1.8L23 12l-1 4-2.6.1-1.4 2 .5 2-3.4 2-1.8-2h-2.6l-1.8 2-3.4-2 .5-2-1.4-2L2 16l-1-4 2.1-.9.6-1.8-1.4-2 2.7-3 2.4 1.2 2-.9ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  cylinder: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 6v12a9 3 0 0 0 18 0V6M3 14a9 3 0 0 0 18 0',
  tools: 'M21 4a6 6 0 0 1-7 8L6 21a2.5 2.5 0 0 1-3-4l9-8a6 6 0 0 1 8-7l-4 4 2 2Z',
};

export const icon = (name, className = '') => {
  if (!ICONS[name]) throw new Error(`Unknown icon "${name}"`);
  return `<svg class="i${className ? ' ' + className : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name]}"/></svg>`;
};

export const formatQty = (qty) => (typeof qty === 'number' ? qty.toLocaleString('en-US') : qty);

/** "In stock · 46,500", "Out of stock", "Confirm quantity" */
export const stockLabel = (qty) =>
  qty == null ? 'Confirm quantity' : qty === 0 ? 'Out of stock' : `In stock · ${formatQty(qty)}`;

/** 1 = in stock, 0 = zero stock, -1 = quantity unknown */
export const stockStatus = (qty) => (qty == null ? -1 : qty === 0 ? 0 : 1);

export const whatsappUrl = (site, text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
