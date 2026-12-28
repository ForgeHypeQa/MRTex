/* M.R. TEX — filters for the machine guide, the featured parts and the stock list.
   Everything is already in the HTML; these filters only show and hide it. */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const params = new URLSearchParams(location.search);

  // Same normalisation as searchKey() in src/templates/helpers.mjs
  const clean = (text) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/colour/g, 'color')
      .replace(/[^a-z0-9]/g, '');
  const words = (text) => text.trim().split(/\s+/).filter(Boolean);
  const press = (buttons, active) => buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === active)));

  /* --------------------------------------------------------- machine guide */

  const guide = $('[data-machine-guide]');
  if (guide) {
    const search = $('[data-machine-search]', guide);
    const tiles = $$('[data-family]', $('.tiles', guide));
    const cards = $$('[data-machine-list] > *', guide);
    const hits = $('[data-machine-hits]', guide);
    const empty = $('[data-machine-empty]', guide);
    let family = '';

    // "24G" matches machines whose gauge range includes 24
    const matches = (card, word) => {
      const gauge = /^([0-9]+)g$/i.exec(word);
      if (gauge) {
        return card.dataset.g.split(',').some((range) => {
          const [low, high] = range.split('-').map(Number);
          return range && +gauge[1] >= low && +gauge[1] <= high;
        });
      }
      return card.dataset.k.includes(clean(word));
    };

    const apply = () => {
      const query = words(search.value);
      let shown = 0;
      for (const card of cards) {
        const visible = (!family || card.dataset.family === family) && query.every((word) => matches(card, word));
        card.hidden = !visible;
        if (visible) shown += 1;
      }
      press(tiles, tiles.find((tile) => tile.dataset.family === family));
      hits.textContent = `${shown} of ${cards.length} configurations · Series photos are illustrative unless identified.`;
      empty.hidden = shown > 0;
    };

    tiles.forEach((tile) =>
      tile.addEventListener('click', () => {
        family = tile.dataset.family;
        apply();
      })
    );
    search.addEventListener('input', apply);
    $('[data-machine-reset]', guide).addEventListener('click', () => {
      family = '';
      search.value = '';
      apply();
    });

    if (tiles.some((tile) => tile.dataset.family === params.get('family'))) family = params.get('family');
    if (params.get('q')) search.value = params.get('q');
    apply();
  }

  /* -------------------------------------------------------- featured parts */

  const products = $('[data-product-guide]');
  if (products) {
    const chips = $$('[data-group]', $('.chips', products));
    const cards = $$('[data-product-list] > *', products);
    chips.forEach((chip) =>
      chip.addEventListener('click', () => {
        press(chips, chip);
        for (const card of cards) card.hidden = Boolean(chip.dataset.group) && card.dataset.group !== chip.dataset.group;
      })
    );
  }

  /* ------------------------------------------------------------ stock list */

  const stock = $('[data-stock]');
  if (stock) {
    const PAGE = 24;
    const search = $('[data-stock-search]', stock);
    const status = $('[data-stock-status]', stock);
    const departments = $$('[data-dept]', $('.departments', stock));
    const items = $$('[data-stock-list] > *', stock);
    const hits = $('[data-stock-hits]', stock);
    const empty = $('[data-stock-empty]', stock);
    const more = $('[data-stock-more]', stock);
    let department = '';
    let limit = PAGE;

    const apply = (keepLimit = false) => {
      if (!keepLimit) limit = PAGE;
      const query = words(search.value).map(clean);
      const matched = items.filter(
        (item) => (status.value === 'all' || item.dataset.status === status.value) && query.every((word) => item.dataset.k.includes(word))
      );
      for (const button of departments) {
        const name = button.dataset.dept;
        $('strong', button).textContent = matched.filter((item) => !name || item.dataset.dept === name).length;
      }
      press(departments, departments.find((button) => button.dataset.dept === department));

      const inDepartment = matched.filter((item) => !department || item.dataset.dept === department);
      const visible = new Set(inDepartment.slice(0, limit));
      for (const item of items) item.hidden = !visible.has(item);

      hits.textContent = `${inDepartment.length} records · ${department || 'All parts'}`;
      empty.hidden = inDepartment.length > 0;
      more.hidden = inDepartment.length <= limit;
    };

    departments.forEach((button) =>
      button.addEventListener('click', () => {
        department = button.dataset.dept;
        apply();
      })
    );
    search.addEventListener('input', () => apply());
    status.addEventListener('change', () => apply());
    more.addEventListener('click', () => {
      limit += PAGE;
      apply(true);
    });
    $('[data-stock-reset]', stock).addEventListener('click', () => {
      department = '';
      search.value = '';
      status.value = 'all';
      apply();
    });

    if (params.get('q')) search.value = params.get('q');
    if (departments.some((button) => button.dataset.dept === params.get('dept'))) department = params.get('dept');
    apply();
  }
})();
