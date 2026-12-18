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
  document.querySelectorAll('[data-demo-notice], .demo-banner').forEach((element) => element.remove());
  const pageMeta = {
    '/career.html': ['Career — Teshome', 'My professional journey in educational leadership, school administration, and Biology teaching.'],
    '/achievements.html': ['Achievements — Teshome', 'My academic records, professional training, and recognition in education.'],
    '/contributions.html': ['Contributions — Teshome', 'My contribution to students, colleagues, schools, and education in Ethiopia.'],
    '/gallery.html': ['Gallery — Teshome', 'A portrait and professional records from my work in education.'],
    '/publications.html': ['Publications — Teshome', 'My reflections on education, leadership, service, and Ethiopia’s future.']
  };
  const currentMeta = pageMeta[window.location.pathname];
  if (currentMeta) { document.title = currentMeta[0]; document.querySelector('meta[name="description"]')?.setAttribute('content', currentMeta[1]); }
  const phoneIcon = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5 4.8 5.1c-.8.6-.9 1.7-.5 2.6 2.1 5 6 9 11 11 .9.4 2 .2 2.6-.5l1.6-2.4-3.1-2.4-1.9 1.4c-2.2-1.1-4-2.9-5.1-5.1l1.4-1.9-2.4-3.1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const telegramIcon = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m21 4-3.2 15.1c-.2 1.1-.8 1.4-1.7.9l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-8c.4-.3-.1-.5-.6-.2L5.7 12.8 1.1 11.4c-1-.3-1-1 .2-1.5L19.2 3c.9-.3 1.8.2 1.8 1Z" fill="currentColor"/></svg>';
  document.querySelectorAll('[data-person-name]').forEach((element) => element.textContent = data.person.name);
  document.querySelectorAll('[data-person-role]').forEach((element) => element.textContent = data.person.role);
  document.querySelectorAll('[data-person-title]').forEach((element) => element.textContent = data.person.title);
  document.querySelectorAll('[data-person-intro]').forEach((element) => element.textContent = data.person.shortIntro);
  document.querySelectorAll('[data-person-bio]').forEach((element) => element.textContent = data.person.biography);
  document.querySelectorAll('[data-person-vision]').forEach((element) => element.textContent = data.person.vision);
  document.querySelectorAll('[data-person-mission]').forEach((element) => element.textContent = data.person.mission);
  document.querySelectorAll('.site-header .brand-mark').forEach((element) => { element.innerHTML = `<img src="${data.person.portrait}" alt="" aria-hidden="true">`; element.setAttribute('aria-hidden', 'true'); });
  document.querySelectorAll('.hero-note strong').forEach((element) => element.textContent = data.person.title);
  document.querySelectorAll('.hero-note > span:not(.note-line)').forEach((element) => { element.innerHTML = `Current role<br><strong>${data.person.title}</strong>`; });
  document.querySelectorAll('.portrait-frame img, .lightbox img').forEach((element) => { element.src = data.person.portrait; element.alt = `Portrait of ${data.person.name}`; });
  document.querySelectorAll('.gallery-card').forEach((card) => card.remove());
  document.querySelectorAll('[data-gallery]').forEach((gallery) => { gallery.innerHTML = '<p class="gallery-note">I currently present one approved portrait from my professional records. I will add further photographs when authentic images are available and approved.</p>'; });
  document.querySelectorAll('.detail-card .demo-tag').forEach((element) => { if (element.textContent.includes('Demo biography')) element.remove(); });
  if (window.location.pathname.endsWith('/career.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I understand my professional journey as a way to serve students, strengthen institutions, and contribute to Ethiopia’s development through education.');
    const careerList = document.querySelector('.page-list');
    if (careerList) careerList.innerHTML = data.career.map((entry) => `<div class="data-row"><div><span class="demo-tag" hidden>${entry.demo ? 'Demo dates' : ''}</span><p>${entry.period}</p></div><div><h3>${entry.role}</h3><p><strong>${entry.organization}</strong></p><p>${entry.summary}</p></div></div>`).join('');
    if (careerList && !document.querySelector('[data-career-details]')) {
      const responsibilities = document.createElement('section');
      responsibilities.className = 'section-wrap detail-grid career-detail-section';
      responsibilities.dataset.careerDetails = '';
      responsibilities.innerHTML = `<article class="detail-card"><h2>What I carry into leadership</h2><p>I bring my Biology teaching experience into school leadership with a close understanding of classroom learning, student needs, and the daily work of teachers.</p><p>As a school director, I focus on responsible administration, collaboration, communication, and creating conditions in which students and colleagues can do their work well.</p></article><article class="detail-card"><h2>How I continue to grow</h2><p>My academic study, professional training, and work with students and colleagues continue to shape my practice. I learn by listening, sharing ideas, reflecting on responsibility, and recognizing the contribution of others.</p><p>My goal is to keep serving education with integrity, empathy, and a clear sense of purpose.</p></article><article class="detail-card"><h2>Daily leadership practice</h2><p>School leadership is visible in the small decisions that shape a school day: making expectations clear, supporting teachers, responding to students with care, and keeping communication open with families and the wider community.</p><p>I try to connect administration with the human experience of learning so that systems remain useful to the people they serve.</p></article><article class="detail-card"><h2>Strengths built through experience</h2><p>Teaching Biology strengthened my patience, explanation, and observation. School administration has developed my ability to coordinate people, balance priorities, and remain accountable for institutional progress.</p><p>Together, these experiences help me approach challenges with both practical discipline and respect for people.</p></article>`;
      careerList.after(responsibilities);
      const careerReflection = document.createElement('section');
      careerReflection.className = 'section-wrap philosophy-section career-reflection-section';
       careerReflection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Professional reflection</div><h2>Experience becomes meaningful through <em>service.</em></h2></div><p>My career has taught me that educational leadership is a daily practice of attention, courage, patience, and care.</p></div><div class="philosophy-grid"><article class="philosophy-card"><span class="philosophy-index">01</span><h3>In the classroom</h3><p>Teaching Biology gave me the opportunity to help students ask questions, build confidence, and connect knowledge with the world around them.</p></article><article class="philosophy-card"><span class="philosophy-index">02</span><h3>In school leadership</h3><p>Leading a school means working with people and systems at the same time. I value clear responsibility, shared ideas, and a culture in which good work is recognized.</p></article><article class="philosophy-card"><span class="philosophy-index">03</span><h3>Working with colleagues</h3><p>I believe teachers do their best work when they are trusted, supported, and given room to share practical ideas. Collaboration turns individual effort into school-wide progress.</p></article><article class="philosophy-card"><span class="philosophy-index">04</span><h3>Looking forward</h3><p>I want to keep learning and contribute to an educational environment where students, teachers, and communities can move forward together.</p></article></div>`;
      responsibilities.after(careerReflection);
    }
  }
  if (window.location.pathname.endsWith('/about.html')) {
    const detailGrid = document.querySelector('.detail-grid');
    if (detailGrid && !document.querySelector('[data-leadership-perspectives]')) {
      const section = document.createElement('section');
      section.className = 'section-wrap philosophy-section';
      section.dataset.leadershipPerspectives = '';
      section.innerHTML = `<div class="section-heading"><div><div class="section-kicker">02 / Personal perspective</div><h2>What keeps me <em>committed.</em></h2></div><p>I bring these beliefs into my work with students, colleagues, and the school community.</p></div><div class="philosophy-grid"><article class="philosophy-card"><span class="philosophy-index">01</span><h3>Professional Values</h3><p>${data.person.philosophy}</p><p>${data.person.nationalCommitment}</p></article><article class="philosophy-card"><span class="philosophy-index">02</span><h3>What Inspires Me</h3><p>${data.person.inspiration}</p></article><article class="philosophy-card"><span class="philosophy-index">03</span><h3>Leadership Philosophy</h3><p>${data.person.leadershipPhilosophy}</p></article></div>`;
      detailGrid.after(section);
      const aboutDepth = document.createElement('section');
      aboutDepth.className = 'section-wrap detail-grid about-depth-section';
      aboutDepth.innerHTML = `<article class="detail-card"><h2>How I work with people</h2><p>I believe a school becomes stronger when people can share ideas, learn from one another, and take responsibility together. I try to listen carefully, communicate openly, and treat students, teachers, and colleagues with fairness and respect.</p></article><article class="detail-card"><h2>What I want to leave behind</h2><p>I hope my work helps create learners who are knowledgeable, responsible, and capable of contributing to their communities. For me, leadership is measured not only by a position, but by the opportunities I help create for other people.</p></article><article class="detail-card"><h2>My educational foundation</h2><p>My path from Mekoy Primary and Secondary School to Biology studies at Wollo University and School Leadership studies at the University of Gondar gives me a personal connection to learning at every level.</p><p>That experience helps me understand both the hopes of learners and the responsibilities carried by educators.</p></article><article class="detail-card"><h2>Beyond the title</h2><p>I see leadership as stewardship. It means protecting the dignity of students, helping colleagues grow, using resources responsibly, and making decisions that support the long-term health of the school.</p><p>The standard I set for myself is simple: leave people and the institution stronger through my contribution.</p></article>`;
      section.after(aboutDepth);
    }
  }
  if (window.location.pathname.endsWith('/index.html') || window.location.pathname === '/' || window.location.pathname === '') {
    const homeHero = document.querySelector('.hero');
    if (homeHero && !document.querySelector('[data-home-snapshot]')) {
      const snapshot = document.createElement('section');
      snapshot.className = 'section-wrap snapshot-section';
      snapshot.dataset.homeSnapshot = '';
      snapshot.innerHTML = `<div class="section-heading"><div><div class="section-kicker">01 / At a glance</div><h2>A career built around <em>people.</em></h2></div><p>My work brings together classroom experience, school administration, academic study, and a lasting commitment to student growth.</p></div><div class="snapshot-grid"><article><strong>10+</strong><span>years in school leadership</span></article><article><strong>6</strong><span>years teaching Biology</span></article><article><strong>2</strong><span>academic leadership qualifications</span></article><article><strong>1</strong><span>clear purpose: serve through education</span></article></div>`;
      homeHero.after(snapshot);
    }
    const projectGrid = document.querySelector('#contributions .project-grid');
    if (projectGrid) projectGrid.innerHTML = `<article class="project-card project-card-featured"><span class="card-number">01</span><p class="eyebrow">SERVICE THROUGH EDUCATION</p><h3>Supporting people and institutions</h3><p>I work to strengthen learning communities through responsibility, collaboration, and care for students and colleagues.</p><div class="project-meta"><span>EDUCATION</span><span>SERVICE</span></div></article><article class="project-card"><span class="card-number">02</span><p class="eyebrow">A NATIONAL COMMITMENT</p><h3>Investing in Ethiopia’s future</h3><p>My love for Ethiopia inspires me to contribute through education and to help develop knowledgeable, responsible, and capable young people.</p><div class="project-meta"><span>LEADERSHIP</span><span>PEOPLE</span></div></article>`;
    const homePublications = document.querySelector('#publications .publication-list');
    if (homePublications) homePublications.innerHTML = `<article><span>PERSONAL PHILOSOPHY</span><h3>Education is a foundation for national development</h3><a href="about.html" class="text-link">Read my philosophy <span>→</span></a></article><article><span>LEADERSHIP PHILOSOPHY</span><h3>Listening, fairness, and opportunity</h3><a href="about.html" class="text-link">Explore my approach <span>→</span></a></article>`;
  }
  if (window.location.pathname.endsWith('/contributions.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I see educational contribution as service: helping students, supporting schools, and working with communities to create positive change through knowledge and responsibility.');
    const contributionGrid = document.querySelector('.detail-grid');
    if (contributionGrid) contributionGrid.innerHTML = `<article class="detail-card"><h2>Working with people</h2><p>I value the opportunity to work with human minds. In education, I learn through living and working together, sharing ideas, and respecting the experience that each person brings.</p><p>I also believe in recognizing employees who perform their duties exceptionally well. Appreciation helps build a positive environment where people feel trusted and encouraged to do their best.</p></article><article class="detail-card"><h2>Serving through education</h2><p>My greatest motivation comes from seeing students become successful. Their progress gives meaning to my work and reminds me that educational leadership is ultimately about supporting people and expanding opportunity.</p><p>I want my contribution to help students, teachers, and colleagues grow while strengthening the wider educational environment in Ethiopia.</p></article>`;
  }
  if (window.location.pathname.endsWith('/achievements.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I do not see these records as decorations. I see them as reminders of the learning, responsibility, and service that continue to shape the way I work.');
    const achievementList = document.querySelector('.page-list');
    if (achievementList) achievementList.innerHTML = `<div class="data-row"><div><span class="demo-tag">Academic foundation</span><p>Academic qualification</p></div><div><h3>Bachelor’s Degree in Biology</h3><p><strong>Wollo University</strong></p><p>My Biology education continues to shape how I understand learning, curiosity, and responsibility.</p></div></div><div class="data-row"><div><span class="demo-tag">Academic foundation</span><p>Academic qualification</p></div><div><h3>Master’s Degree in School Leadership</h3><p><strong>University of Gondar</strong></p><p>This qualification supports my work in school administration, institutional improvement, and educational leadership.</p></div></div><div class="data-row"><div><span class="demo-tag">Professional experience</span><p>10 years leadership · 6 years Biology</p></div><div><h3>Experience in education</h3><p><strong>Teaching and school leadership</strong></p><p>I value these years because they have allowed me to serve learners, work with colleagues, and keep learning through responsibility.</p></div></div>`;
    if (achievementList && !document.querySelector('[data-achievement-snapshot]')) {
      const snapshot = document.createElement('div');
      snapshot.className = 'section-wrap achievement-snapshot';
      snapshot.dataset.achievementSnapshot = '';
      snapshot.innerHTML = `<div class="achievement-snapshot-grid"><article><strong>2</strong><span>university degrees</span><small>Biology & School Leadership</small></article><article><strong>13</strong><span>records presented</span><small>Academic, training, and recognition documents</small></article><article><strong>2015–2026</strong><span>learning journey</span><small>From academic foundations to professional service</small></article></div>`;
      achievementList.after(snapshot);
    }
    if (achievementList && data.certificates?.length && !document.querySelector('[data-certificate-gallery]')) {
      const certificateSection = document.createElement('section');
      certificateSection.className = 'section-wrap certificate-section';
      certificateSection.dataset.certificateGallery = '';
      certificateSection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Certificates</div><h2>Evidence of continued <em>learning.</em></h2></div><p>Selected certificates and recognition documents supplied directly by Teshome. Open any certificate for a closer view.</p></div><div class="certificate-grid">${data.certificates.map((certificate, index) => `<article class="certificate-card"><a class="certificate-preview" href="${certificate.image}" target="_blank" rel="noreferrer"><img src="${certificate.image}" alt="${certificate.title}" loading="lazy"><span>Open certificate ↗</span></a><div class="certificate-copy"><p class="demo-tag">${certificate.date}</p><h3>${certificate.title}</h3><p><strong>${certificate.issuer}</strong></p><p>${certificate.description}</p><p class="certificate-status">${certificate.status}</p></div></article>`).join('')}</div><p class="certificate-source">The complete six-page source document is available as a <a href="assets/documents/teshome-certificates.pdf" target="_blank" rel="noreferrer">PDF document</a>. Two Amharic certificates are held for translation and title confirmation before publication.</p>`;
      certificateSection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Certificates</div><h2>Evidence of continued <em>learning.</em></h2></div><p>Academic records, certificates, and recognition documents supplied directly by Teshome. Open any document for a closer view.</p></div><div class="certificate-grid">${data.certificates.map((certificate) => `<article class="certificate-card"><a class="certificate-preview" href="${certificate.image}" target="_blank" rel="noreferrer"><span class="certificate-image-frame ${certificate.orientation || ''}"><img src="${certificate.image}" alt="${certificate.title}" loading="lazy"></span><span class="certificate-open-label">Open document ↗</span></a><div class="certificate-copy"><p class="demo-tag">${certificate.date}</p><h3>${certificate.title}</h3><p><strong>${certificate.issuer}</strong></p><p>${certificate.description}</p><p class="certificate-status">${certificate.status}</p></div></article>`).join('')}</div><p class="certificate-source">The complete six-page source document is available as a <a href="assets/documents/teshome-certificates.pdf" target="_blank" rel="noreferrer">PDF document</a>. Repeated scans are represented once; documents with unclear Amharic titles or dates remain marked for confirmation.</p>`;
      certificateSection.innerHTML = `<div class="section-heading"><div><div class="section-kicker">04 / Certificates</div><h2>Evidence of continued <em>learning.</em></h2></div><p>These records show the learning, training, and service experiences that have shaped my work.</p></div><div class="certificate-grid">${data.certificates.map((certificate) => `<article class="certificate-card"><div class="certificate-preview"><div class="certificate-image-frame ${certificate.orientation || ''}"><img src="${certificate.image}" alt="${certificate.title}" loading="lazy"></div></div><div class="certificate-copy"><p class="demo-tag">${certificate.date}</p><h3>${certificate.title}</h3><p><strong>${certificate.issuer}</strong></p><p>${certificate.description}</p></div></article>`).join('')}</div>`;
      certificateSection.querySelector('.certificate-source')?.remove();
      certificateSection.querySelectorAll('.certificate-open-label, .certificate-status').forEach((element) => element.remove());
      certificateSection.querySelectorAll('.certificate-copy .demo-tag').forEach((element) => { if (!element.textContent.trim()) element.remove(); });
      achievementList.after(certificateSection);
    }
  }
  if (window.location.pathname.endsWith('/publications.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'These are the ideas that guide my work in education, leadership, service, and Ethiopia’s future.');
    const publicationList = document.querySelector('.page-list');
    if (publicationList) publicationList.innerHTML = `<div class="data-row"><div><span class="demo-tag">Personal philosophy</span><p>Education and national development</p></div><div><h3>Education is an investment in people</h3><p>I believe that education is one of the strongest foundations for building a better future for Ethiopia.</p></div></div><div class="data-row"><div><span class="demo-tag">Leadership philosophy</span><p>Integrity · empathy · purpose</p></div><div><h3>Leadership begins with listening</h3><p>I believe a good leader creates opportunities for others to learn, grow, contribute, and succeed.</p></div></div><div class="data-row"><div><span class="demo-tag">Vision</span><p>Service through education</p></div><div><h3>Preparing capable generations</h3><p>My vision is to contribute to an educated, responsible, and capable generation that can help build a peaceful and prosperous Ethiopia.</p></div></div>`;
  }
  if (window.location.pathname.endsWith('/gallery.html')) {
    document.querySelectorAll('.page-hero > p:last-child').forEach((element) => element.textContent = 'I currently present one approved portrait from my professional records. I will add further photographs when authentic images are available and approved.');
  }
  document.querySelectorAll('[data-year]').forEach((element) => element.textContent = new Date().getFullYear());
  document.querySelectorAll('.site-footer > p:last-child').forEach((element) => element.textContent = `© ${new Date().getFullYear()} Teshome · Made with ❤️ by Thomas`);
  document.querySelectorAll('[data-back-top]').forEach((button) => button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));
  document.querySelectorAll('[data-social]').forEach((link) => { const value = data.contact.social[link.dataset.social]; if (!value) link.remove(); else { link.href = value; if (link.dataset.social === 'telegram') link.innerHTML = `${telegramIcon}<span>Telegram ↗</span>`; } });
  document.querySelectorAll('[data-email]').forEach((link) => { if (data.contact.email) link.href = `mailto:${data.contact.email}`; else link.remove(); });
  document.querySelectorAll('[data-phone]').forEach((link) => { if (data.contact.phone) { link.href = `tel:${data.contact.phone}`; link.innerHTML = `${phoneIcon}<span>${data.contact.phone}</span>`; } else link.hidden = true; });
  document.querySelectorAll('[data-contact-note]').forEach((element) => element.textContent = data.contact.note);
  if (window.location.pathname.endsWith('/contact.html')) {
    document.querySelector('.page-hero .eyebrow')?.replaceChildren(document.createTextNode('05 / Contact'));
    document.querySelectorAll('.contact-panel .contact-note').forEach((element) => { if (element.textContent.includes('Only configured')) element.textContent = 'You can reach me directly on Telegram for professional communication and educational collaboration.'; });
    const contactPanel = document.querySelector('.contact-panel');
    const contactNote = contactPanel?.querySelector('.contact-note');
    if (contactNote) contactNote.textContent = 'I welcome direct conversations about educational leadership, Biology teaching, school improvement, collaboration, and ways to support students.';
    const contactIntro = document.querySelector('.page-hero > p:last-child');
    if (contactIntro) contactIntro.textContent = 'I welcome thoughtful conversations about education, school leadership, community service, and practical ways to support Ethiopia’s future through people and learning.';
    const contactGrid = document.querySelector('.contact-grid');
    if (contactGrid && !document.querySelector('[data-contact-focus]')) {
      const section = document.createElement('section');
      section.className = 'section-wrap contact-focus-section';
      section.dataset.contactFocus = '';
      section.innerHTML = `<div class="section-heading"><div><div class="section-kicker">06 / What we can discuss</div><h2>Make the next conversation <em>useful.</em></h2></div><p>A good first conversation can clarify the challenge, identify the people involved, and turn a shared concern into a practical next step.</p></div><div class="contact-focus-grid"><article><span>01</span><h3>School improvement</h3><p>Discuss institutional priorities, school culture, planning, and practical ways to support better learning.</p></article><article><span>02</span><h3>Educational leadership</h3><p>Exchange ideas about responsible leadership, teacher support, student wellbeing, and community trust.</p></article><article><span>03</span><h3>Professional collaboration</h3><p>Connect around education, Biology teaching, training, mentorship, and service that creates lasting value.</p></article></div>`;
      contactGrid.after(section);
    }
  }
})();

const interactionScript = document.createElement('script');
interactionScript.src = 'js/interactions.js';
document.body.appendChild(interactionScript);
