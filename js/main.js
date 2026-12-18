const interactionStyles = document.createElement('link');
interactionStyles.rel = 'stylesheet';
interactionStyles.href = 'css/interactions.css';
document.head.appendChild(interactionStyles);
const contentSectionStyles = document.createElement('link');
contentSectionStyles.rel = 'stylesheet';
contentSectionStyles.href = 'css/content-sections.css';
document.head.appendChild(contentSectionStyles);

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
  document.querySelectorAll('.site-header .brand-mark').forEach((element) => { element.innerHTML = `<img src="${data.person.portrait}" alt="" aria-hidden="true">`; element.setAttribute('aria-hidden', 'true'); });
  document.querySelectorAll('.hero-note strong').forEach((element) => element.textContent = data.person.title);
  document.querySelectorAll('.portrait-frame img').forEach((element) => { element.src = data.person.portrait; element.alt = `Portrait of ${data.person.name}`; });
  document.querySelectorAll('.gallery-card').forEach((card, index) => { if (index > 0) card.remove(); });
  const verifiedGalleryPortrait = document.querySelector('.gallery-card');
  if (verifiedGalleryPortrait) {
    verifiedGalleryPortrait.dataset.src = data.person.portrait;
    verifiedGalleryPortrait.dataset.alt = `Portrait of ${data.person.name}`;
    verifiedGalleryPortrait.dataset.caption = 'Verified portrait provided by Teshome Awulachew Wondmneh.';
    const image = verifiedGalleryPortrait.querySelector('img');
    if (image) { image.src = data.person.portrait; image.alt = `Portrait of ${data.person.name}`; }
    const label = verifiedGalleryPortrait.querySelector('span');
    if (label) label.textContent = '01 / Teshome portrait';
  }
  document.querySelectorAll('.detail-card .demo-tag').forEach((element) => { if (element.textContent.includes('Demo biography')) element.hidden = true; });
  if (window.location.pathname.endsWith('/career.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I understand my professional journey as a way to serve students, strengthen institutions, and contribute to Ethiopia’s development through education.');
    const careerList = document.querySelector('.page-list');
    if (careerList) careerList.innerHTML = data.career.map((entry) => `<div class="data-row"><div><span class="demo-tag" hidden>${entry.demo ? 'Demo dates' : ''}</span><p>${entry.period}</p></div><div><h3>${entry.role}</h3><p><strong>${entry.organization}</strong></p><p>${entry.summary}</p></div></div>`).join('');
  }
  if (window.location.pathname.endsWith('/about.html')) {
    const detailGrid = document.querySelector('.detail-grid');
    if (detailGrid && !document.querySelector('[data-leadership-perspectives]')) {
      const section = document.createElement('section');
      section.className = 'section-wrap philosophy-section';
      section.dataset.leadershipPerspectives = '';
      section.innerHTML = `<div class="section-heading"><div><div class="section-kicker">02 / Personal perspective</div><h2>What keeps me <em>committed.</em></h2></div><p>I bring these beliefs into my work with students, colleagues, and the school community.</p></div><div class="philosophy-grid"><article class="philosophy-card"><span class="philosophy-index">01</span><h3>Professional Values</h3><p>${data.person.philosophy}</p><p>${data.person.nationalCommitment}</p></article><article class="philosophy-card"><span class="philosophy-index">02</span><h3>What Inspires Me</h3><p>${data.person.inspiration}</p></article><article class="philosophy-card"><span class="philosophy-index">03</span><h3>Leadership Philosophy</h3><p>${data.person.leadershipPhilosophy}</p></article></div>`;
      detailGrid.after(section);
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
