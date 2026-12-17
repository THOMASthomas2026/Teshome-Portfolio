const interactionStyles = document.createElement('link');
interactionStyles.rel = 'stylesheet';
interactionStyles.href = 'css/interactions.css';
document.head.appendChild(interactionStyles);

(function () {
  const data = window.portfolioContent;
  document.querySelectorAll('[data-demo-notice]').forEach((element) => element.textContent = data.demoNotice);
  document.querySelectorAll('[data-person-name]').forEach((element) => element.textContent = data.person.name);
  document.querySelectorAll('[data-person-role]').forEach((element) => element.textContent = data.person.role);
  document.querySelectorAll('[data-person-title]').forEach((element) => element.textContent = data.person.title);
  document.querySelectorAll('[data-person-intro]').forEach((element) => element.textContent = data.person.shortIntro);
  document.querySelectorAll('[data-person-bio]').forEach((element) => element.textContent = data.person.biography);
  document.querySelectorAll('[data-person-vision]').forEach((element) => element.textContent = data.person.vision);
  document.querySelectorAll('[data-person-mission]').forEach((element) => element.textContent = data.person.mission);
  document.querySelectorAll('.hero-note strong').forEach((element) => element.textContent = data.person.title);
  document.querySelectorAll('.detail-card .demo-tag').forEach((element) => { if (element.textContent.includes('Demo biography')) element.hidden = true; });
  if (window.location.pathname.endsWith('/career.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I understand my professional journey as a way to serve students, strengthen institutions, and contribute to Ethiopia’s development through education.');
    const careerList = document.querySelector('.page-list');
    if (careerList) careerList.innerHTML = data.career.map((entry) => `<div class="data-row"><div><span class="demo-tag" hidden>${entry.demo ? 'Demo dates' : ''}</span><p>${entry.period}</p></div><div><h3>${entry.role}</h3><p><strong>${entry.organization}</strong></p><p>${entry.summary}</p></div></div>`).join('');
  }
  if (window.location.pathname.endsWith('/about.html')) {
    const detailGrid = document.querySelector('.detail-grid');
    if (detailGrid && !detailGrid.querySelector('[data-philosophy]')) {
      const philosophy = document.createElement('article');
      philosophy.className = 'detail-card philosophy-card';
      philosophy.dataset.philosophy = '';
      philosophy.innerHTML = `<h2>My Philosophy and Love for Ethiopia</h2><p>${data.person.philosophy}</p><p>${data.person.nationalCommitment}</p><p>${data.person.leadershipPhilosophy}</p>`;
      detailGrid.appendChild(philosophy);
    }
  }
  if (window.location.pathname.endsWith('/contributions.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I see educational contribution as service: helping students, supporting schools, and working with communities to create positive change through knowledge and responsibility.');
  }
  if (window.location.pathname.endsWith('/achievements.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I view progress with humility. Every achievement should reflect responsible service, meaningful learning, and a contribution that can benefit students, schools, or society.');
  }
  document.querySelectorAll('[data-year]').forEach((element) => element.textContent = new Date().getFullYear());
  document.querySelectorAll('.site-footer > p:last-child').forEach((element) => element.textContent = `© ${new Date().getFullYear()} Teshome · Made with ❤️ by Thomas`);
  document.querySelectorAll('[data-back-top]').forEach((button) => button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));
  document.querySelectorAll('[data-social]').forEach((link) => { const value = data.contact.social[link.dataset.social]; if (!value) link.hidden = true; else link.href = value; });
  document.querySelectorAll('[data-email]').forEach((link) => { if (data.contact.email) link.href = `mailto:${data.contact.email}`; else link.hidden = true; });
  document.querySelectorAll('[data-phone]').forEach((link) => { if (data.contact.phone) link.href = `tel:${data.contact.phone}`; else link.hidden = true; });
  document.querySelectorAll('[data-contact-note]').forEach((element) => element.textContent = data.contact.note);
  if (window.location.pathname.endsWith('/contact.html')) {
    const contactPanel = document.querySelector('.contact-panel');
    const contactNote = contactPanel?.querySelector('.contact-note');
    if (contactNote) contactNote.textContent = 'Call directly for professional enquiries, educational collaboration, and school leadership conversations.';
    const contactIntro = document.querySelector('.page-hero > p:last-child');
    if (contactIntro) contactIntro.textContent = 'I welcome thoughtful conversations about education, school leadership, community service, and practical ways to support Ethiopia’s future through people and learning.';
  }
})();

const interactionScript = document.createElement('script');
interactionScript.src = 'js/interactions.js';
document.body.appendChild(interactionScript);
