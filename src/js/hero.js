/* M.R. TEX — home page hero slider.
   Slide 1 is in the HTML; the rest come from the data-slides attribute. */
(() => {
  'use strict';

  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const { root } = JSON.parse(document.getElementById('site-config').textContent);
  const slides = JSON.parse(hero.dataset.slides);
  const part = (name) => hero.querySelector(`[data-hero-${name}]`);
  const image = part('image');
  const firstSrcset = image.srcset;
  const firstSizes = image.sizes;
  let index = 0;

  const show = (next) => {
    index = (next + slides.length) % slides.length;
    const slide = slides[index];

    const title = part('title');
    title.textContent = '';
    slide.title.forEach((line) => title.append(line, document.createElement('br')));
    const dot = document.createElement('em');
    dot.textContent = '.';
    title.lastChild.replaceWith(dot);

    part('intro').textContent = slide.intro;
    part('caption').textContent = slide.caption;
    part('link').href = root + slide.href;
    part('number').textContent = String(index + 1).padStart(2, '0');
    part('track').style.width = `${(100 / slides.length) * (index + 1)}%`;

    hero.classList.toggle('is-part', slide.part);
    image.srcset = index === 0 ? firstSrcset : '';
    image.sizes = index === 0 ? firstSizes : '';
    image.src = root + slide.image;
    image.alt = slide.alt;
  };

  part('prev').addEventListener('click', () => show(index - 1));
  part('next').addEventListener('click', () => show(index + 1));

  // Swipe on touch screens
  const display = part('display');
  let startX = 0;
  display.addEventListener('touchstart', (event) => (startX = event.touches[0].clientX), { passive: true });
  display.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 55) show(index + (distance < 0 ? 1 : -1));
  });
})();
