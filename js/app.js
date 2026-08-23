/**
 * Main Application Script
 * Handles data binding, UI interactivity, navigation, scroll-spy, and animations
 */

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
  initNavigation();
  initScrollSpy();
  initSkillFilters();
  initScrollAnimations();
  initBackToTop();
});

/**
 * Render all content from portfolioData into the DOM
 */
function renderPortfolio() {
  const { personal, skillCategories, skills, currentlyLearning, featuredProjects, experience, education, publications, certifications, interests, contact } = portfolioData;

  // 1. Personal & Hero Info
  const heroGreeting = document.getElementById('heroGreeting');
  if (heroGreeting) heroGreeting.textContent = "HELLO, I'M";

  const heroName = document.getElementById('heroName');
  if (heroName) heroName.textContent = personal.name;

  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.textContent = personal.title;

  const heroTagline = document.getElementById('heroTagline');
  if (heroTagline) heroTagline.textContent = personal.tagline;

  const heroDesc = document.getElementById('heroDesc');
  if (heroDesc) heroDesc.textContent = personal.heroDescription;

  // 2. About Me Info Panel
  const aboutTextContainer = document.getElementById('aboutTextContainer');
  if (aboutTextContainer) {
    aboutTextContainer.innerHTML = personal.aboutDescription.map(p => `<p>${p}</p>`).join('');
  }

  const infoEdu = document.getElementById('infoEdu');
  if (infoEdu) infoEdu.textContent = personal.infoPanel.education;

  const infoInst = document.getElementById('infoInst');
  if (infoInst) infoInst.textContent = personal.infoPanel.institute;

  const infoUniv = document.getElementById('infoUniv');
  if (infoUniv) infoUniv.textContent = personal.infoPanel.university;

  const infoStatus = document.getElementById('infoStatus');
  if (infoStatus) infoStatus.textContent = personal.infoPanel.currentStatus;

  const infoInterests = document.getElementById('infoInterests');
  if (infoInterests) infoInterests.textContent = personal.infoPanel.interests;

  // 3. Technical Skills & Categories
  const filterWrap = document.getElementById('skillsFilterWrap');
  if (filterWrap) {
    filterWrap.innerHTML = skillCategories.map((cat, idx) => `
      <button class="filter-btn ${idx === 0 ? 'active' : ''}" data-filter="${cat.id}">
        ${cat.label}
      </button>
    `).join('');
  }

  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = skills.map(skill => {
      const levelClass = skill.level.toLowerCase();
      return `
        <div class="skill-card reveal-on-scroll" data-category="${skill.category}">
          <div class="skill-card-left">
            <div class="skill-icon-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
              </svg>
            </div>
            <div class="skill-name">${skill.name}</div>
          </div>
          <span class="badge badge-level ${levelClass}">${skill.level}</span>
        </div>
      `;
    }).join('');
  }

  // 4. Currently Learning
  const learningGrid = document.getElementById('learningGrid');
  if (learningGrid) {
    learningGrid.innerHTML = currentlyLearning.map(item => `
      <div class="learning-card reveal-on-scroll">
        <div class="learning-card-header">
          <div class="learning-icon-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <span class="learning-badge">${item.badge}</span>
        </div>
        <h4 class="learning-title">${item.title}</h4>
        <p class="learning-desc">${item.description}</p>
      </div>
    `).join('');
  }

  // 5. Featured Projects
  const featured = featuredProjects.find(p => p.isFeatured);
  const featuredContainer = document.getElementById('featuredProjectContainer');
  if (featured && featuredContainer) {
    featuredContainer.innerHTML = `
      <div class="featured-project-card reveal-on-scroll">
        <div class="project-card-content">
          <div class="project-card-header">
            <div class="project-top-meta">
              <span class="badge badge-featured">Featured Engineering Project</span>
              ${featured.badges.map(b => `<span class="badge badge-tech">${b}</span>`).join('')}
            </div>
            <h3 class="project-title">${featured.title}</h3>
            <p class="project-description">${featured.shortDescription}</p>
          </div>

          <div class="project-components-box">
            <div class="components-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              Key Components & Hardware Modules
            </div>
            <div class="components-pills-list">
              ${featured.components.map(c => `<span class="component-pill">${c}</span>`).join('')}
            </div>
          </div>

          <div class="project-actions">
            <button class="btn btn-primary" onclick="ProjectModal.open('${featured.id}')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              View Full Model Details & Design
            </button>
            <button class="btn btn-secondary" onclick="ProjectModal.open('${featured.id}')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              Hardware Working Flow
            </button>
          </div>
        </div>

        <div class="project-card-visual">
          <div class="project-visual-circuit-bg"></div>
          <div class="bot-model-card">
            <div class="bot-model-img-wrapper" onclick="ProjectModal.open('${featured.id}')" style="cursor: pointer;" title="Click to view full design details">
              <img src="${encodeURI(featured.image)}" alt="Auto Clean Bot Model Design" class="bot-featured-img">
              <div class="bot-model-badge">
                <span class="pulse-indicator"></span>
                Fabricated Model Prototype
              </div>
            </div>
            <div class="bot-model-caption">
              <div class="bot-model-title">Auto Clean Bot Model Design</div>
              <div class="bot-model-specs">Tri-Ultrasonic + IR Cliff Detection &bull; L298N Drive &bull; BLDC Suction</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Secondary Projects (Coming Soon)
  const secondaryProjects = featuredProjects.filter(p => !p.isFeatured);
  const secondaryContainer = document.getElementById('secondaryProjectsGrid');
  if (secondaryContainer) {
    secondaryContainer.innerHTML = secondaryProjects.map(proj => `
      <div class="secondary-project-card reveal-on-scroll">
        <div>
          <div class="project-top-meta">
            <span class="coming-soon-badge">Coming Soon</span>
            ${proj.badges.slice(0, 2).map(b => `<span class="badge badge-tech">${b}</span>`).join('')}
          </div>
          <h4 class="project-title" style="font-size: 1.25rem;">${proj.title}</h4>
          <p class="project-description" style="font-size: 0.9rem;">${proj.shortDescription}</p>
        </div>
        
        <div>
          <div class="components-pills-list" style="margin-bottom: 20px;">
            ${proj.components.map(c => `<span class="component-pill">${c}</span>`).join('')}
          </div>
          <button class="btn btn-outline btn-sm" style="width: 100%;" disabled>
            <span>In Active Development</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  // 6. Experience Timeline
  const timelineWrap = document.getElementById('experienceTimeline');
  if (timelineWrap) {
    timelineWrap.innerHTML = experience.map(exp => `
      <div class="timeline-item reveal-on-scroll">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-card-header">
            <div>
              <h4 class="timeline-title">${exp.title}</h4>
              <div class="timeline-role">${exp.role} &bull; ${exp.timeline}</div>
            </div>
            <span class="badge badge-tech">${exp.badge}</span>
          </div>
          <p class="timeline-desc">${exp.description}</p>
          
          ${exp.skills ? `
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;">
              ${exp.skills.map(s => `<span class="badge badge-level" style="font-size: 0.72rem;">${s}</span>`).join('')}
            </div>
          ` : ''}

          <div class="timeline-highlights-list">
            ${exp.highlights.map(h => `
              <div class="timeline-highlight-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${h}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  // 7. Education Timeline
  const educationGrid = document.getElementById('educationGrid');
  if (educationGrid) {
    educationGrid.innerHTML = education.map(edu => `
      <div class="education-card ${edu.isCurrent ? 'current' : ''} reveal-on-scroll">
        <div>
          <div class="edu-icon-wrap">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
            <h4 class="edu-degree">${edu.degree}</h4>
            <span class="badge ${edu.isCurrent ? 'badge-tech' : 'badge-level familiar'}">${edu.status}</span>
          </div>
          <div class="edu-institution">${edu.institution}</div>
          <div class="edu-university">${edu.university}</div>
        </div>
        <div class="edu-focus">
          <strong>Key Focus:</strong> ${edu.focusAreas}
        </div>
      </div>
    `).join('');
  }

  // 8. Research Publications
  const pub = publications[0];
  const pubCard = document.getElementById('publicationCardContainer');
  if (pub && pubCard) {
    pubCard.innerHTML = `
      <div class="publication-card reveal-on-scroll">
        <div class="publication-top">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
              <span class="badge badge-featured">Peer-Reviewed International Publication</span>
              <span class="badge badge-level" style="background: #ecfdf5; color: #047857;">${pub.metadata.paperStatus}</span>
            </div>
            <h3 class="publication-title">${pub.title}</h3>
            <div class="publication-domain">
              ${pub.journal} &bull; ${pub.metadata.volumeIssue} (${pub.metadata.publicationDate})
            </div>
          </div>
        </div>
        <p class="publication-desc">${pub.description}</p>
        <div class="publication-meta-grid">
          <div class="pub-meta-item">
            <span class="pub-meta-label">Journal</span>
            <span class="pub-meta-val">IRJMETS</span>
          </div>
          <div class="pub-meta-item">
            <span class="pub-meta-label">Status</span>
            <span class="pub-meta-val" style="color: #047857; font-weight: 700;">${pub.metadata.paperStatus}</span>
          </div>
          <div class="pub-meta-item">
            <span class="pub-meta-label">Published Date</span>
            <span class="pub-meta-val">${pub.metadata.publicationDate}</span>
          </div>
          <div class="pub-meta-item">
            <span class="pub-meta-label">DOI Identifier</span>
            <span class="pub-meta-val" style="font-family: var(--font-mono); font-size: 0.78rem;">10.56726/IRJMETS99637</span>
          </div>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="openPublicationModal()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            Read Paper Abstract & Overview
          </button>
          <a href="${pub.metadata.doi}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Open DOI Link
          </a>
        </div>
      </div>
    `;
  }

  // 9. Certifications & Achievements
  const certGrid = document.getElementById('certificationsGrid');
  if (certGrid) {
    certGrid.innerHTML = certifications.map(cert => `
      <div class="cert-card reveal-on-scroll">
        <div>
          <div class="cert-header">
            <div class="cert-icon-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            </div>
            <span class="badge badge-tech">${cert.badge}</span>
          </div>
          <h4 class="cert-title">${cert.title}</h4>
          <div class="cert-issuer">${cert.issuer}</div>
          <p class="cert-desc">${cert.description}</p>
        </div>
      </div>
    `).join('');
  }

  // 10. Interests Section
  const interestsGrid = document.getElementById('interestsGrid');
  if (interestsGrid) {
    interestsGrid.innerHTML = interests.map(item => `
      <div class="interest-card reveal-on-scroll">
        <div class="interest-icon-box">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        <h4 class="interest-title">${item.name}</h4>
        <p class="interest-desc">${item.desc}</p>
      </div>
    `).join('');
  }

  // 11. Contact Info Cards
  const contactCardsWrap = document.getElementById('contactCardsWrap');
  if (contactCardsWrap) {
    contactCardsWrap.innerHTML = contact.cards.map(card => `
      <div class="contact-card reveal-on-scroll">
        <div class="contact-card-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <div class="contact-card-details">
          <span class="contact-card-type">${card.type}</span>
          <span class="contact-card-value">${card.displayValue}</span>
          <a href="${card.actionUrl}" class="contact-card-link" onclick="if(this.getAttribute('href')==='#') { showToast('Add your actual ${card.type} link in js/data.js'); return false; }">
            ${card.actionLabel} &rarr;
          </a>
        </div>
      </div>
    `).join('');
  }
}

/**
 * Sticky Navbar & Mobile Drawer
 */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile drawer toggle
  function toggleDrawer() {
    navToggle.classList.toggle('open');
    mobileDrawer.classList.toggle('open');
    drawerBackdrop.classList.toggle('active');
    document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', toggleDrawer);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        toggleDrawer();
      }
    });
  });
}

/**
 * Scroll Spy for Active Navigation Link
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    mobileLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Skill Category Filter Tabs
 */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/**
 * IntersectionObserver Scroll Animations
 */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/**
 * Back to Top Floating Button
 */
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
