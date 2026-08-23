/**
 * Resume Preview & Print Controller
 * Generates an elegant, printable resume view directly from centralized portfolio data
 */

const ResumeModal = {
  init() {
    this.modalBackdrop = document.getElementById('resumeModal');
    this.closeBtn = document.getElementById('closeResumeModal');
    this.printBtn = document.getElementById('printResumeBtn');
    this.resumeBody = document.getElementById('resumeModalBody');

    if (!this.modalBackdrop) return;

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.printBtn) {
      this.printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) {
        this.close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalBackdrop.classList.contains('open')) {
        this.close();
      }
    });
  },

  open() {
    if (!this.modalBackdrop || !this.resumeBody) return;

    const { personal, education, skills, featuredProjects, experience, publications, certifications } = portfolioData;

    let html = `
      <div class="resume-document" style="font-family: var(--font-body); color: #0f172a; line-height: 1.5;">
        <!-- Header -->
        <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 10px;">
            <div>
              <h2 style="font-size: 1.8rem; font-weight: 800; color: #0f172a; margin-bottom: 4px;">${personal.name}</h2>
              <div style="font-size: 0.95rem; font-weight: 600; color: #0284c7; margin-bottom: 4px;">${personal.title}</div>
              <div style="font-size: 0.82rem; color: #64748b; font-family: var(--font-mono);">
                ${personal.infoPanel.institute} | ${personal.infoPanel.university}
              </div>
            </div>
            <div style="font-size: 0.8rem; color: #334155; font-family: var(--font-mono); text-align: right;">
              <div>${personal.socialLinks.emailDisplay}</div>
              <div>${personal.socialLinks.linkedin.replace('https://www.', '')}</div>
              <div>${personal.socialLinks.github.replace('https://', '')}</div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Professional Summary
          </h4>
          <p style="font-size: 0.85rem; color: #334155; margin-bottom: 0;">${personal.heroDescription}</p>
        </div>

        <!-- Education -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Education
          </h4>
          ${education.map(edu => `
            <div style="margin-bottom: 10px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 700; color: #0f172a;">
                <span>${edu.degree}</span>
                <span style="font-family: var(--font-mono); font-size: 0.78rem; color: #0284c7;">${edu.status}</span>
              </div>
              <div style="font-size: 0.82rem; color: #475569;">${edu.institution} (${edu.university})</div>
              <div style="font-size: 0.78rem; color: #64748b;">Key Focus: ${edu.focusAreas}</div>
            </div>
          `).join('')}
        </div>

        <!-- Research Publication -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Published Research
          </h4>
          ${publications.map(pub => `
            <div style="margin-bottom: 8px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 700; color: #0f172a;">
                <span>${pub.title}</span>
                <span style="font-family: var(--font-mono); font-size: 0.78rem; color: #059669;">Published (${pub.metadata.publicationDate})</span>
              </div>
              <div style="font-size: 0.82rem; color: #0284c7; font-weight: 600;">${pub.journal} &bull; ${pub.metadata.volumeIssue}</div>
              <div style="font-size: 0.78rem; color: #64748b; font-family: var(--font-mono);">DOI: ${pub.metadata.doi}</div>
            </div>
          `).join('')}
        </div>

        <!-- Experience / Internship -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Internship &amp; Industry Experience
          </h4>
          ${experience.map(exp => `
            <div style="margin-bottom: 10px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 700; color: #0f172a;">
                <span>${exp.title}</span>
                <span style="font-family: var(--font-mono); font-size: 0.78rem; color: #64748b;">${exp.timeline}</span>
              </div>
              <div style="font-size: 0.82rem; color: #0284c7; font-weight: 600; margin-bottom: 4px;">${exp.role}</div>
              <div style="font-size: 0.82rem; color: #334155;">${exp.description}</div>
              <div style="font-size: 0.78rem; color: #475569; margin-top: 3px;">
                <strong>Core Competencies:</strong> ${exp.skills ? exp.skills.join(', ') : 'Circuit Building, Calculation and Analysis'}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Key Featured Project -->
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Key Engineering Project
          </h4>
          ${featuredProjects.filter(p => p.isFeatured).map(p => `
            <div style="margin-bottom: 10px;">
              <div style="font-size: 0.9rem; font-weight: 700; color: #0f172a;">${p.title}</div>
              <div style="font-size: 0.82rem; color: #334155; margin: 4px 0;">${p.shortDescription}</div>
              <div style="font-size: 0.78rem; font-family: var(--font-mono); color: #0284c7;">
                Hardware: ${p.components.slice(0, 7).join(', ')}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Technical Skills Summary -->
        <div>
          <h4 style="font-size: 0.95rem; font-weight: 700; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">
            Technical Skills
          </h4>
          <div style="font-size: 0.82rem; color: #334155; line-height: 1.6;">
            <strong>Electronics &amp; Embedded:</strong> Arduino, Embedded Systems, Microcontrollers, Sensors, Motor Control, PWM, Circuit Building, Calculation &amp; Analysis.<br>
            <strong>Programming:</strong> Python, C/C++, HTML, CSS, JavaScript.<br>
            <strong>IoT &amp; Robotics:</strong> Obstacle Avoidance Logic, Robotics Architecture, Automation, Telemetry.<br>
            <strong>Tools:</strong> Arduino IDE, Wokwi, Git/GitHub, VS Code.
          </div>
        </div>
      </div>
    `;

    this.resumeBody.innerHTML = html;
    this.modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  close() {
    if (!this.modalBackdrop) return;
    this.modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ResumeModal.init();
});
