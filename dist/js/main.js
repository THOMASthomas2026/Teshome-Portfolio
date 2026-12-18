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
  document.querySelectorAll('.gallery-card').forEach((card) => card.remove());
  document.querySelectorAll('[data-gallery]').forEach((gallery) => { gallery.innerHTML = '<p class="gallery-note">The portfolio currently presents one approved portrait in the home introduction. Additional photography will be added only when authentic images are available and approved.</p>'; });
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
  if (window.location.pathname.endsWith('/index.html') || window.location.pathname === '/' || window.location.pathname === '') {
    const projectGrid = document.querySelector('#contributions .project-grid');
    if (projectGrid) projectGrid.innerHTML = `<article class="project-card project-card-featured"><span class="card-number">01</span><p class="eyebrow">SERVICE THROUGH EDUCATION</p><h3>Supporting people and institutions</h3><p>I work to strengthen learning communities through responsibility, collaboration, and care for students and colleagues.</p><div class="project-meta"><span>EDUCATION</span><span>SERVICE</span></div></article><article class="project-card"><span class="card-number">02</span><p class="eyebrow">A NATIONAL COMMITMENT</p><h3>Investing in Ethiopia’s future</h3><p>My love for Ethiopia inspires me to contribute through education and to help develop knowledgeable, responsible, and capable young people.</p><div class="project-meta"><span>LEADERSHIP</span><span>PEOPLE</span></div></article>`;
    const homePublications = document.querySelector('#publications .publication-list');
    if (homePublications) homePublications.innerHTML = `<article><span>PERSONAL PHILOSOPHY</span><h3>Education is a foundation for national development</h3><a href="about.html" class="text-link">Read my philosophy <span>→</span></a></article><article><span>LEADERSHIP PHILOSOPHY</span><h3>Listening, fairness, and opportunity</h3><a href="about.html" class="text-link">Explore my approach <span>→</span></a></article>`;
  }
  if (window.location.pathname.endsWith('/contributions.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I see educational contribution as service: helping students, supporting schools, and working with communities to create positive change through knowledge and responsibility.');
  }
  if (window.location.pathname.endsWith('/achievements.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I view progress with humility. Every achievement should reflect responsible service, meaningful learning, and a contribution that can benefit students, schools, or society.');
    const achievementList = document.querySelector('.page-list');
    if (achievementList) achievementList.innerHTML = `<div class="data-row"><div><span class="demo-tag">Academic foundation</span><p>Verified qualification</p></div><div><h3>Bachelor’s Degree in Biology</h3><p><strong>Wollo University</strong></p><p>My Biology education continues to shape how I understand learning, curiosity, and responsibility.</p></div></div><div class="data-row"><div><span class="demo-tag">Academic foundation</span><p>Verified qualification</p></div><div><h3>Master’s Degree in School Leadership</h3><p><strong>University of Gondar</strong></p><p>This qualification supports my work in school administration, institutional improvement, and educational leadership.</p></div></div><div class="data-row"><div><span class="demo-tag">Professional experience</span><p>10 years leadership · 6 years Biology</p></div><div><h3>Experience in education</h3><p><strong>Teaching and school leadership</strong></p><p>I value these years because they have allowed me to serve learners, work with colleagues, and keep learning through responsibility.</p></div></div>`;
    if (achievementList && data.certificates?.length && !document.querySelector('[data-certificate-gallery]')) {
      const certificateSection = document.createElement('section');
      certificateSection.className = 'section-wrap certificate-section';
      certificateSection.dataset.certificateGallery = '';
      certificateSection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Certificates</div><h2>Evidence of continued <em>learning.</em></h2></div><p>Selected certificates and recognition documents supplied directly by Teshome. Open any certificate for a closer view.</p></div><div class="certificate-grid">${data.certificates.map((certificate, index) => `<article class="certificate-card"><a class="certificate-preview" href="${certificate.image}" target="_blank" rel="noreferrer"><img src="${certificate.image}" alt="${certificate.title}" loading="lazy"><span>Open certificate ↗</span></a><div class="certificate-copy"><p class="demo-tag">${certificate.date}</p><h3>${certificate.title}</h3><p><strong>${certificate.issuer}</strong></p><p>${certificate.description}</p><p class="certificate-status">${certificate.status}</p></div></article>`).join('')}</div><p class="certificate-source">The complete six-page source document is available as a <a href="assets/documents/teshome-certificates.pdf" target="_blank" rel="noreferrer">PDF document</a>. Two Amharic certificates are held for translation and title confirmation before publication.</p>`;
      certificateSection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Certificates</div><h2>Evidence of continued <em>learning.</em></h2></div><p>Academic records, certificates, and recognition documents supplied directly by Teshome. Open any document for a closer view.</p></div><div class="certificate-grid">${data.certificates.map((certificate) => `<article class="certificate-card"><a class="certificate-preview" href="${certificate.image}" target="_blank" rel="noreferrer"><span class="certificate-image-frame ${certificate.orientation || ''}"><img src="${certificate.image}" alt="${certificate.title}" loading="lazy"></span><span class="certificate-open-label">Open document ↗</span></a><div class="certificate-copy"><p class="demo-tag">${certificate.date}</p><h3>${certificate.title}</h3><p><strong>${certificate.issuer}</strong></p><p>${certificate.description}</p><p class="certificate-status">${certificate.status}</p></div></article>`).join('')}</div><p class="certificate-source">The complete six-page source document is available as a <a href="assets/documents/teshome-certificates.pdf" target="_blank" rel="noreferrer">PDF document</a>. Repeated scans are represented once; documents with unclear Amharic titles or dates remain marked for confirmation.</p>`;
      certificateSection.querySelector('.certificate-source')?.remove();
      achievementList.after(certificateSection);
    }
  }
  if (window.location.pathname.endsWith('/publications.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'These are the ideas that guide my work in education, leadership, service, and Ethiopia’s future.');
    const publicationList = document.querySelector('.page-list');
    if (publicationList) publicationList.innerHTML = `<div class="data-row"><div><span class="demo-tag">Personal philosophy</span><p>Education and national development</p></div><div><h3>Education is an investment in people</h3><p>I believe that education is one of the strongest foundations for building a better future for Ethiopia.</p></div></div><div class="data-row"><div><span class="demo-tag">Leadership philosophy</span><p>Integrity · empathy · purpose</p></div><div><h3>Leadership begins with listening</h3><p>I believe a good leader creates opportunities for others to learn, grow, contribute, and succeed.</p></div></div><div class="data-row"><div><span class="demo-tag">Vision</span><p>Service through education</p></div><div><h3>Preparing capable generations</h3><p>My vision is to contribute to an educated, responsible, and capable generation that can help build a peaceful and prosperous Ethiopia.</p></div></div>`;
  }
  if (window.location.pathname.endsWith('/gallery.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'This gallery currently presents one verified portrait. I will add further images only when they are authentic and approved for publication.');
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
