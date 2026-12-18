(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(max-width: 760px)').matches;
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.desktop-nav');

  const moveIndicator = (link) => {
    if (!nav || !link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    nav.style.setProperty('--nav-left', `${linkRect.left - navRect.left}px`);
    nav.style.setProperty('--nav-width', `${linkRect.width}px`);
    nav.style.setProperty('--nav-opacity', '1');
  };

  if (nav) {
    const active = nav.querySelector('.is-active') || nav.querySelector('a');
    moveIndicator(active);
    nav.addEventListener('pointerover', (event) => {
      const link = event.target.closest('a');
      if (link) moveIndicator(link);
    });
    nav.addEventListener('pointerleave', () => moveIndicator(nav.querySelector('.is-active') || active));
    window.addEventListener('resize', () => moveIndicator(nav.querySelector('.is-active') || active), { passive: true });
  }

  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 18);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (!finePointer || reducedMotion) return;
  const dot = document.createElement('span');
  const ring = document.createElement('span');
  dot.className = 'custom-cursor-dot';
  ring.className = 'custom-cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  document.body.classList.add('custom-cursor-enabled');
  let pointerX = -100;
  let pointerY = -100;
  let ringX = pointerX;
  let ringY = pointerY;
  let frame;
  const render = () => {
    ringX += (pointerX - ringX) * 0.18;
    ringY += (pointerY - ringY) * 0.18;
    dot.style.transform = `translate3d(${pointerX - 3}px,${pointerY - 3}px,0)`;
    ring.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
    frame = requestAnimationFrame(render);
  };
  const onMove = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    document.body.classList.add('custom-cursor-ready');
    const target = event.target.closest('a,button,input,textarea,select,[role="button"]');
    document.body.classList.toggle('custom-cursor-hover', Boolean(target));
    document.body.classList.toggle('custom-cursor-image', Boolean(event.target.closest('img,.gallery-card')));
  };
  const onDown = () => document.body.classList.add('custom-cursor-click');
  const onUp = () => document.body.classList.remove('custom-cursor-click');
  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerdown', onDown, { passive: true });
  document.addEventListener('pointerup', onUp, { passive: true });
  render();
  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerdown', onDown);
    document.removeEventListener('pointerup', onUp);
  }, { once: true });
})();
