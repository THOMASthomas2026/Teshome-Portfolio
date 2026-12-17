(function () {
  const gallery = document.querySelector('[data-gallery]');
  const lightbox = document.querySelector('[data-lightbox]');
  if (!gallery || !lightbox) return;
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('[data-lightbox-caption]');
  const close = lightbox.querySelector('[data-lightbox-close]');
  let current = 0;
  const items = () => [...gallery.querySelectorAll('.gallery-card:not([hidden])')];
  const show = (card) => { current = items().indexOf(card); image.src = card.dataset.src; image.alt = card.dataset.alt; caption.textContent = card.dataset.caption; lightbox.classList.add('is-visible'); close.focus(); };
  gallery.addEventListener('click', (event) => { const card = event.target.closest('.gallery-card'); if (card) show(card); });
  const hide = () => lightbox.classList.remove('is-visible');
  close.addEventListener('click', hide);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) hide(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-visible')) return;
    if (event.key === 'Escape') hide();
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { const visible = items(); current = (current + (event.key === 'ArrowRight' ? 1 : -1) + visible.length) % visible.length; show(visible[current]); }
  });
  document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-filter]').forEach((item) => item.classList.remove('is-active')); button.classList.add('is-active'); const value = button.dataset.filter; gallery.querySelectorAll('.gallery-card').forEach((card, index) => { const category = card.dataset.category || (index < 2 ? 'Portraits' : 'Context'); card.hidden = value !== 'All' && category !== value; }); }));
})();
