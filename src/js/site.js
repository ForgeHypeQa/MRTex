/* M.R. TEX — runs on every page.
   Navigation, the enquiry cart, the enquiry form (WhatsApp / email / optional
   form endpoint) and click-to-load videos. No dependencies. */
(() => {
  'use strict';

  const config = JSON.parse(document.getElementById('site-config').textContent);
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* ------------------------------------------------------------ navigation */

  const nav = $('#nav');
  const menu = $('.menu');
  const setNav = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', (event) => event.target.closest('a') && setNav(false));
  document.addEventListener('keydown', (event) => event.key === 'Escape' && setNav(false));

  /* ----------------------------------------------- old single-page addresses */

  const legacy = $('#legacy-routes');
  if (legacy && location.hash) {
    const routes = JSON.parse(legacy.textContent);
    const machine = /^#machine-(\d+)$/.exec(location.hash);
    const target = machine ? routes.machines[+machine[1]] && `machines/${routes.machines[+machine[1]]}/` : routes.sections[location.hash];
    if (target) location.replace(config.root + target);
  }

  /* ---------------------------------------------------------- enquiry cart */
  // Lines the visitor wants a price for: [{ ref, name, page, qty }]. Kept in this browser only.

  const STORAGE_KEY = 'mrtex-enquiry-list';
  let list = [];
  try {
    list = (JSON.parse(localStorage.getItem(STORAGE_KEY)) || []).map((entry) => ({ ...entry, qty: Math.max(1, parseInt(entry.qty, 10) || 1) }));
  } catch {
    list = []; // storage blocked: the cart still works for this page view
  }

  const store = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  };
  const find = (ref) => list.find((entry) => entry.ref === ref);

  /** Set a line's quantity. Zero or less takes it out of the cart. */
  const setQty = (line, qty) => {
    const entry = find(line.ref);
    if (qty <= 0) list = list.filter((other) => other.ref !== line.ref);
    else if (entry) entry.qty = qty;
    else list.push({ ref: line.ref, name: line.name, page: line.page, qty });
    store();
  };

  const closeIcon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';

  /** Stock cards: show the stepper and the "In cart" flag for lines that are in the cart. */
  function renderCards() {
    for (const card of $$('.part[data-ref]')) {
      const entry = find(card.dataset.ref);
      const input = $('[data-qty]', card);
      card.classList.toggle('in-cart', Boolean(entry));
      $('.in-cart-flag', card).hidden = !entry;
      $('[data-step="-1"]', card).hidden = !entry;
      input.hidden = !entry;
      if (document.activeElement !== input) input.value = entry ? entry.qty : '';
    }
  }

  function renderCounts() {
    for (const counter of $$('[data-cart-count]')) counter.textContent = list.length;
  }

  /** The cart inside each enquiry form. */
  function renderBaskets() {
    for (const form of $$('[data-enquiry]')) {
      const basket = $('[data-basket]', form);
      basket.hidden = list.length === 0;
      form.elements.product.required = list.length === 0;
      const ul = $('ul', basket);
      ul.textContent = '';
      for (const entry of list) {
        const li = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = entry.name;
        const ref = document.createElement('small');
        ref.textContent = `${entry.ref} · store list p.${entry.page}`;
        label.append(ref);
        const qty = document.createElement('input');
        qty.value = entry.qty;
        qty.inputMode = 'numeric';
        qty.setAttribute('aria-label', `Quantity for ${entry.name}`);
        qty.addEventListener('input', () => {
          const value = parseInt(qty.value, 10);
          if (value > 0) {
            setQty(entry, value);
            renderCards();
          }
        });
        qty.addEventListener('change', () => {
          if (!(parseInt(qty.value, 10) > 0)) qty.value = entry.qty;
        });
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.innerHTML = closeIcon;
        remove.setAttribute('aria-label', `Remove ${entry.name}`);
        remove.addEventListener('click', () => {
          setQty(entry, 0);
          renderCart();
        });
        li.append(label, qty, remove);
        ul.append(li);
      }
    }
  }

  function renderCart() {
    renderCards();
    renderCounts();
    renderBaskets();
  }

  /* A short confirmation after each change, with a way into the cart. */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.hidden = true;
  const toastText = document.createElement('span');
  const toastLink = document.createElement('button');
  toastLink.type = 'button';
  toastLink.dataset.quote = '';
  toastLink.textContent = 'View cart';
  toast.append(toastText, toastLink);
  document.body.append(toast);
  let toastTimer;
  const announce = (message) => {
    toastText.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 3500);
    const button = $('[data-cart-button]');
    button.classList.remove('bump');
    void button.offsetWidth; // restart the animation
    button.classList.add('bump');
  };

  const lineOf = (element) => {
    const { ref, name, page } = element.closest('[data-ref]').dataset;
    return { ref, name, page };
  };

  // + and − on a stock card: every press of + adds one more
  document.addEventListener('click', (event) => {
    const step = event.target.closest('[data-step]');
    if (step) {
      const line = lineOf(step);
      const qty = (find(line.ref)?.qty || 0) + Number(step.dataset.step);
      setQty(line, qty);
      renderCart();
      announce(qty > 0 ? `In cart: ${line.name} × ${qty}` : `Removed from cart: ${line.name}`);
      return;
    }
    if (event.target.closest('[data-clear-cart]')) {
      list = [];
      store();
      renderCart();
    }
  });

  // Typing a quantity on a stock card
  document.addEventListener('change', (event) => {
    if (!event.target.matches('.part [data-qty]')) return;
    const line = lineOf(event.target);
    const qty = parseInt(event.target.value, 10) || 0;
    setQty(line, qty);
    renderCart();
    announce(qty > 0 ? `In cart: ${line.name} × ${qty}` : `Removed from cart: ${line.name}`);
  });

  /* ---------------------------------------------------------- enquiry form */

  const dialog = $('#quote-dialog');
  const inlineForm = $('main [data-enquiry]'); // contact page
  const dialogForm = $('[data-enquiry]', dialog);

  const openQuote = (item = '', notesHint = '') => {
    const form = inlineForm || dialogForm;
    if (item) form.elements.product.value = item;
    form.elements.notes.placeholder = notesHint || 'Quantity, machine model, site location…';
    $('.status', form).textContent = '';
    if (inlineForm) inlineForm.scrollIntoView({ block: 'start' });
    else if (!dialog.open) dialog.showModal();
    // Put the cursor in the first thing still to fill in.
    const fields = [form.elements.product, form.elements.person, form.elements.contact];
    const next = fields.find((field) => !field.value && !(field.name === 'product' && list.length)) || form.elements.notes;
    next.focus();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-quote]');
    if (trigger) {
      event.preventDefault();
      openQuote(trigger.dataset.quote, trigger.dataset.quoteNotes);
    }
    if (event.target.closest('[data-close]') || event.target === dialog) dialog.close();
  });

  const buildMessage = (form) => {
    const value = (name) => form.elements[name].value.trim();
    const lines = [`Enquiry for ${config.name}`, ''];
    if (value('product')) lines.push(`Product / service: ${value('product')}`);
    if (list.length) {
      lines.push('Parts:');
      for (const entry of list) lines.push(`- ${entry.qty} x ${entry.name} [${entry.ref}, store list p.${entry.page}]`);
    }
    if (value('notes')) lines.push(`Requirements: ${value('notes')}`);
    lines.push('', `Name: ${value('person')}`);
    if (value('company')) lines.push(`Company: ${value('company')}`);
    lines.push(`Contact: ${value('contact')}`);
    return lines.join('\n');
  };

  const subjectFor = (form) => `Enquiry — ${form.elements.product.value.trim() || `${list.length} spare part line${list.length === 1 ? '' : 's'}`}`;

  for (const form of $$('[data-enquiry]')) {
    const status = $('.status', form);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const via = event.submitter?.dataset.via || 'email';
      const message = buildMessage(form);

      if (via === 'whatsapp') {
        window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
        status.textContent = 'WhatsApp opened with your message. Press send there to reach sales.';
      } else if (via === 'email') {
        location.href = `mailto:${config.email}?subject=${encodeURIComponent(subjectFor(form))}&body=${encodeURIComponent(message)}`;
        status.textContent = `Your email app opened with the message. Press send there, or write to ${config.email}.`;
      } else {
        status.textContent = 'Sending…';
        try {
          const body = new FormData(form);
          body.append('subject', subjectFor(form));
          body.append('message', message);
          const response = await fetch(config.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body });
          if (!response.ok) throw new Error(String(response.status));
          form.reset();
          list = [];
          store();
          renderCart();
          status.textContent = 'Sent. Sales will reply shortly.';
        } catch {
          status.textContent = `Could not send right now. Please use WhatsApp, email or call ${config.phone.display}.`;
        }
      }
    });

    $('[data-copy]', form).addEventListener('click', async () => {
      if (!form.reportValidity()) return;
      try {
        await navigator.clipboard.writeText(buildMessage(form));
        status.textContent = 'Message copied.';
      } catch {
        status.textContent = 'Could not copy automatically. Use WhatsApp or email instead.';
      }
    });
  }

  renderCart();

  /* ---------------------------------------------------------------- videos */

  const player = (id, title) => {
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    return frame;
  };

  document.addEventListener('click', (event) => {
    const poster = event.target.closest('[data-video]');
    if (poster) {
      poster.replaceWith(player(poster.dataset.video, poster.dataset.title));
      return;
    }
    const choice = event.target.closest('[data-play]');
    if (choice) {
      const section = choice.closest('section');
      for (const button of $$('[data-play]', section)) button.setAttribute('aria-pressed', String(button === choice));
      $('[data-screen]', section).replaceChildren(player(choice.dataset.play, choice.dataset.title));
    }
  });
})();
