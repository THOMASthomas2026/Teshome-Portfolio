(function () {
  const pages = [['home','Home','index.html'],['about','About','about.html'],['career','Career','career.html'],['achievements','Achievements','achievements.html'],['contributions','Contributions','contributions.html'],['gallery','Gallery','gallery.html'],['publications','Publications','publications.html'],['contact','Contact','contact.html']];
  const currentPage = ((window.location.pathname.split('/').pop() || 'index.html').replace('.html','')) || 'home';
  const stylesheet = document.createElement('link'); stylesheet.rel = 'stylesheet'; stylesheet.href = 'css/navigation.css'; document.head.appendChild(stylesheet);
  const linkFor = ([key,label,href]) => { const link = document.createElement('a'); link.href = href; link.dataset.nav = key; link.textContent = label; return link; };
  const desktopNav = document.querySelector('.desktop-nav');
  if (desktopNav) desktopNav.replaceChildren(...pages.slice(0,4).map(linkFor), linkFor(pages[7]));
  const drawer = document.querySelector('[data-drawer]'); const backdrop = document.querySelector('[data-backdrop]'); const menuButton = document.querySelector('[data-menu-button]'); const closeButton = document.querySelector('[data-drawer-close]');
  if (!drawer || !menuButton) return;
  const drawerLinks = drawer.querySelector('.drawer-links');
  if (drawerLinks) drawerLinks.replaceChildren(...pages.slice(0,4).map(linkFor), linkFor(pages[7]));
  if (!drawer.querySelector('[data-theme-toggle]')) { const themeButton=document.createElement('button'); themeButton.className='drawer-theme icon-button'; themeButton.dataset.themeToggle=''; themeButton.innerHTML='<span class="theme-icon">☼</span><span class="theme-label">Light mode</span>'; drawer.appendChild(themeButton); }
  const footer = document.querySelector('.site-footer'); const footerNav = document.querySelector('.footer-nav');
  if (footerNav) { footerNav.replaceChildren(...pages.slice(0,4).map(linkFor), linkFor(pages[7])); }
  if (footer && footerNav && !footer.querySelector('.footer-top')) {
    const identity = footer.querySelector(':scope > div:first-child'); const credit = footer.querySelector(':scope > p:last-child'); const contact = document.createElement('div'); contact.className='footer-contact'; contact.innerHTML='<span class="footer-group-title">Contact</span>';
    const contactData = window.portfolioContent?.contact || {};
    if (contactData.phone) { const phone=document.createElement('a'); phone.href=`tel:${contactData.phone}`; phone.textContent=contactData.phone; contact.appendChild(phone); }
    if (contactData.email) { const email=document.createElement('a'); email.href=`mailto:${contactData.email}`; email.textContent=contactData.email; contact.appendChild(email); }
    if (!contactData.phone && !contactData.email) { const pending=document.createElement('span'); pending.textContent='Contact details pending verification'; contact.appendChild(pending); }
    const top=document.createElement('div'); top.className='footer-top'; top.append(identity,footerNav,contact); const bottom=document.createElement('div'); bottom.className='footer-bottom'; if(credit) { credit.textContent=`© ${new Date().getFullYear()} Teshome · Made with ❤️ by Thomas`; bottom.appendChild(credit); } footer.replaceChildren(top,bottom);
  }
  if (currentPage === 'contact' && !document.querySelector('[data-contact-form]')) {
    const form=document.createElement('form'); form.className='contact-form'; form.dataset.contactForm=''; form.innerHTML='<div class="form-field"><label for="contact-name">Name</label><input id="contact-name" name="name" type="text" autocomplete="name" required></div><div class="form-field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div><div class="form-field"><label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="6" required></textarea></div><button class="button button-primary" type="submit">Prepare message <span>↗</span></button><p class="form-status" role="status"></p>';
    form.classList.add('contact-panel'); const grid=document.querySelector('.contact-grid'); const panels=grid?.querySelectorAll('.contact-panel'); if(grid && panels?.length > 1) grid.insertBefore(form, panels[1]); else if(panels?.[0]) panels[0].appendChild(form); form.addEventListener('submit',(event)=>{event.preventDefault();const values=new FormData(form);const address=window.portfolioContent?.contact?.email;const status=form.querySelector('.form-status');if(!address){status.textContent='Demo mode: add a verified email in js/content.js before sending.';return;}const subject=encodeURIComponent(`Portfolio enquiry from ${values.get('name')}`);const body=encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`);window.location.href=`mailto:${address}?subject=${subject}&body=${body}`;});
  }
  document.querySelectorAll('[data-nav]').forEach((link)=>link.classList.toggle('is-active',link.dataset.nav===currentPage));
  const setOpen=(open)=>{drawer.classList.toggle('is-open',open);backdrop?.classList.toggle('is-visible',open);menuButton.setAttribute('aria-expanded',String(open));document.body.classList.toggle('drawer-open',open);if(open)closeButton?.focus();else menuButton.focus();};
  menuButton.addEventListener('click',()=>setOpen(true)); closeButton?.addEventListener('click',()=>setOpen(false)); backdrop?.addEventListener('click',()=>setOpen(false)); drawer.querySelectorAll('a').forEach((link)=>link.addEventListener('click',()=>setOpen(false))); document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&drawer.classList.contains('is-open'))setOpen(false);}); document.querySelectorAll('[data-theme-toggle]').forEach((button)=>button.addEventListener('click',window.toggleTheme));
})();
