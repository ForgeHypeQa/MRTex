/* M.R. TEX — runs on every page.
   Navigation, the enquiry list, the enquiry form (WhatsApp / email / optional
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

  /* ---------------------------------------------------------- enquiry list */

  const STORAGE_KEY = 'mrtex-enquiry-list';
  let list = [];
  try {
    list = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    list = []; // storage blocked: the list still works for this page view
  }

  const saveList = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
    renderList();
  };

  const closeIcon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';

  function renderList() {
    for (const button of $$('[data-add]')) {
      const added = list.some((entry) => entry.ref === button.closest('[data-ref]').dataset.ref);
      button.setAttribute('aria-pressed', String(added));
      $('span', button).textContent = added ? 'Added' : 'Add to enquiry';
    }

    const counter = $('.list-button');
    counter.hidden = list.length === 0;
    $('[data-list-count]', counter).textContent = list.length;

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
        qty.value = entry.qty || '';
        qty.placeholder = 'Qty';
        qty.inputMode = 'numeric';
        qty.setAttribute('aria-label', `Quantity for ${entry.name}`);
        qty.addEventListener('input', () => {
          entry.qty = qty.value.trim();
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
          } catch {
            /* ignore */
          }
        });
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.innerHTML = closeIcon;
        remove.setAttribute('aria-label', `Remove ${entry.name}`);
        remove.addEventListener('click', () => {
          list = list.filter((other) => other.ref !== entry.ref);
          saveList();
        });
        li.append(label, qty, remove);
        ul.append(li);
      }
    }
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-add]');
    if (!button) return;
    const { ref, name, page } = button.closest('[data-ref]').dataset;
    list = list.some((entry) => entry.ref === ref) ? list.filter((entry) => entry.ref !== ref) : [...list, { ref, name, page, qty: '' }];
    saveList();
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
      for (const entry of list) lines.push(`- ${entry.ref} ${entry.name} (store list p.${entry.page})${entry.qty ? ` x ${entry.qty}` : ''}`);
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
          saveList();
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

  renderList();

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
