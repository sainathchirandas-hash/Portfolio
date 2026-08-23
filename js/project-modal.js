/**
 * Project Detail & Publication Modal Controller
 * Renders technical deep dives, hardware flows, and research abstracts
 */

const ProjectModal = {
  activeModal: null,

  init() {
    this.modalBackdrop = document.getElementById('projectDetailModal');
    this.closeBtn = document.getElementById('closeProjectModal');
    this.modalContent = document.getElementById('projectModalBody');
    this.modalTitle = document.getElementById('projectModalTitle');
    this.modalBadge = document.getElementById('projectModalBadge');

    if (!this.modalBackdrop) return;

    // Close button click
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    // Outside click to close
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) {
        this.close();
      }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalBackdrop.classList.contains('open')) {
        this.close();
      }
    });
  },

  open(projectId) {
    if (!this.modalBackdrop) return;

    const project = portfolioData.featuredProjects.find(p => p.id === projectId);
    if (!project) return;

    this.modalTitle.textContent = project.title;
    this.modalBadge.textContent = project.badges ? project.badges[0] : "Embedded Project";

    // Build rich modal HTML
    let html = `
      <!-- Problem Statement & Objective -->
      <div class="modal-section-block">
        <h4 class="modal-section-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Problem Statement & Objective
        </h4>
        <p class="modal-text" style="margin-bottom: 12px;"><strong>Problem:</strong> ${project.details.problemStatement}</p>
        <p class="modal-text"><strong>Objective:</strong> ${project.details.objective}</p>
      </div>

      <!-- Hardware Components Breakdown -->
      <div class="modal-section-block">
        <h4 class="modal-section-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>
          Hardware & Electronics Architecture
        </h4>
        <div class="modal-hardware-grid">
          ${project.components.map(comp => `<div class="modal-hw-item">${comp}</div>`).join('')}
        </div>
      </div>
    `;

    // Add Working Principle Flow if available (for Auto Clean Bot)
    if (project.details.workingPrinciple) {
      const wp = project.details.workingPrinciple;
      html += `
        <div class="modal-section-block">
          <h4 class="modal-section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Working Principle & Signal Flow
          </h4>
          
          <div class="working-flow-container">
            <div class="flow-title">1. Autonomous Obstacle Avoidance & Drive Loop</div>
            <div class="flow-steps-horizontal">
              <div class="flow-step-box">3 Ultrasonic Sensors</div>
              <span class="flow-step-arrow">➔</span>
              <div class="flow-step-box">Arduino Uno Core</div>
              <span class="flow-step-arrow">➔</span>
              <div class="flow-step-box">Decision Making Logic</div>
              <span class="flow-step-arrow">➔</span>
              <div class="flow-step-box">L298N Motor Driver</div>
              <span class="flow-step-arrow">➔</span>
              <div class="flow-step-box">N20 Gear Motors</div>
            </div>

            <div class="flow-title" style="margin-top: 14px;">2. Active Sweeping Brush Subsystem</div>
            <div class="sub-system-flow">
              <span class="sub-system-tag">Sweeper Control:</span> ${wp.brushControlFlow}
            </div>

            <div class="flow-title" style="margin-top: 14px;">3. Vacuum Suction Impeller Subsystem</div>
            <div class="sub-system-flow">
              <span class="sub-system-tag">Suction Turbofan:</span> ${wp.suctionFlow}
            </div>
          </div>
        </div>
      `;
    }

    // Key Features
    if (project.details.keyFeatures) {
      html += `
        <div class="modal-section-block">
          <h4 class="modal-section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            Key Engineering Highlights
          </h4>
          <div class="modal-features-list">
            ${project.details.keyFeatures.map(feat => `
              <div class="modal-feature-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${feat}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Model Design Section (Physical Prototype Image & Architecture)
    if (project.details.modelDesign) {
      const md = project.details.modelDesign;
      html += `
        <div class="modal-section-block">
          <h4 class="modal-section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            ${md.title}
          </h4>
          <div class="model-design-display">
            <div class="model-image-frame">
              <img src="${encodeURI(md.image)}" alt="Auto Clean Bot Actual Model Design" class="model-design-img" loading="lazy">
              <div class="model-image-overlay-tag">Hardware Prototype</div>
            </div>
            <p class="model-design-caption">${md.description}</p>
          </div>
        </div>
      `;
    }

    this.modalContent.innerHTML = html;
    this.modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  close() {
    if (!this.modalBackdrop) return;
    this.modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
};

// Global publication modal handler
function openPublicationModal() {
  const pub = portfolioData.publications[0];
  if (!pub) return;

  const modalBackdrop = document.getElementById('projectDetailModal');
  const modalTitle = document.getElementById('projectModalTitle');
  const modalBadge = document.getElementById('projectModalBadge');
  const modalContent = document.getElementById('projectModalBody');

  if (!modalBackdrop) return;

  modalTitle.textContent = pub.title;
  modalBadge.textContent = "IRJMETS Research Publication";

  modalContent.innerHTML = `
    <div class="modal-section-block">
      <div style="font-size: 0.85rem; color: #0284c7; font-family: var(--font-mono); font-weight: 600; margin-bottom: 8px;">
        ${pub.journal} &bull; ${pub.metadata.volumeIssue}
      </div>
      <div style="font-size: 0.88rem; color: #334155; margin-bottom: 16px;">
        <strong>Authors:</strong> ${pub.authors}<br>
        <span style="font-size: 0.78rem; color: #64748b;">${pub.affiliation}</span>
      </div>
      
      <h4 class="modal-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        Research Abstract
      </h4>
      <p class="modal-text" style="font-size: 0.95rem; line-height: 1.8; text-align: justify;">
        ${pub.abstract}
      </p>
    </div>

    <div class="modal-section-block">
      <h4 class="modal-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        Publication Metadata &amp; Access
      </h4>
      <div class="publication-meta-grid" style="margin-bottom: 16px;">
        <div class="pub-meta-item">
          <span class="pub-meta-label">Journal</span>
          <span class="pub-meta-val">IRJMETS</span>
        </div>
        <div class="pub-meta-item">
          <span class="pub-meta-label">Status</span>
          <span class="pub-meta-val" style="color: #059669; font-weight: 700;">${pub.metadata.paperStatus}</span>
        </div>
        <div class="pub-meta-item">
          <span class="pub-meta-label">Publication Date</span>
          <span class="pub-meta-val">${pub.metadata.publicationDate}</span>
        </div>
        <div class="pub-meta-item">
          <span class="pub-meta-label">Impact Factor</span>
          <span class="pub-meta-val">8.187 (e-ISSN: 2582-5208)</span>
        </div>
      </div>
      
      <div>
        <a href="${pub.metadata.doi}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          Open DOI Paper Link (${pub.metadata.doi})
        </a>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.addEventListener('DOMContentLoaded', () => {
  ProjectModal.init();
});
