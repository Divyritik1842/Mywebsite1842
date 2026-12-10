(function () {
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url) {
    if (!url) return '';
    const trimmed = url.trim();
    if (/^(https?:|mailto:|data:image\/)/i.test(trimmed)) {
      return trimmed;
    }
    return 'https://' + trimmed;
  }

  function getInitials(name) {
    const clean = (name || '').trim();
    if (!clean) return 'PF';
    const parts = clean.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderPortfolioHtml(data) {
    const name = data.name?.trim() || 'Your Name';
    const role = data.role?.trim() || 'Your Role / Headline';
    const bio = data.bio?.trim() || 'Add a short bio in the form on the left to tell visitors about your work and background.';
    const location = data.location?.trim() || '';
    const email = data.email?.trim() || '';
    const availability = data.availability?.trim() || '';
    const ctaText = data.ctaText?.trim() || 'Get in Touch';
    const theme = data.theme || 'modern-glass';
    const font = data.font || 'jakarta';
    const accent = data.accentColor || '#6366f1';
    const initials = getInitials(name);

    const avatarHtml = data.avatarUrl
      ? `<img src="${escapeHtml(sanitizeUrl(data.avatarUrl))}" alt="${escapeHtml(name)}" />`
      : `<span>${escapeHtml(initials)}</span>`;

    const hasSkills = Array.isArray(data.skills) && data.skills.length > 0;
    const hasProjects = Array.isArray(data.projects) && data.projects.length > 0;
    const hasExp = Array.isArray(data.experience) && data.experience.length > 0;

    const skillsSection = hasSkills
      ? `
      <section id="skills" class="pf-section">
        <h2 class="pf-section-title">Skills &amp; Tools</h2>
        <div class="pf-skills-grid">
          ${data.skills.map((s) => `<span class="pf-skill-pill">${escapeHtml(s)}</span>`).join('')}
        </div>
      </section>`
      : '';

    const projectsSection = hasProjects
      ? `
      <section id="projects" class="pf-section">
        <h2 class="pf-section-title">Featured Projects</h2>
        <div class="pf-projects-grid">
          ${data.projects
            .map((p) => {
              const tags = (p.tags || '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean);
              const demoLink = p.demoUrl
                ? `<a href="${escapeHtml(sanitizeUrl(p.demoUrl))}" target="_blank" rel="noopener noreferrer">Live Demo &rarr;</a>`
                : '';
              const repoLink = p.repoUrl
                ? `<a href="${escapeHtml(sanitizeUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer">Source Code &rarr;</a>`
                : '';

              return `
              <article class="pf-project-card">
                <div>
                  <h3 class="pf-project-title">${escapeHtml(p.title || 'Untitled Project')}</h3>
                  <p class="pf-project-desc">${escapeHtml(p.description || '')}</p>
                  ${
                    tags.length
                      ? `<div class="pf-project-tags">${tags
                          .map((t) => `<span class="pf-project-tag">${escapeHtml(t)}</span>`)
                          .join('')}</div>`
                      : ''
                  }
                </div>
                ${demoLink || repoLink ? `<div class="pf-project-links">${demoLink}${repoLink}</div>` : ''}
              </article>`;
            })
            .join('')}
        </div>
      </section>`
      : '';

    const expSection = hasExp
      ? `
      <section id="experience" class="pf-section">
        <h2 class="pf-section-title">Experience &amp; Education</h2>
        <div class="pf-timeline">
          ${data.experience
            .map(
              (item) => `
            <div class="pf-exp-card">
              <div class="pf-exp-head">
                <h3 class="pf-exp-role">${escapeHtml(item.role || 'Role / Degree')}</h3>
                ${item.duration ? `<span class="pf-exp-duration">${escapeHtml(item.duration)}</span>` : ''}
              </div>
              ${item.company ? `<div class="pf-exp-company">${escapeHtml(item.company)}</div>` : ''}
              ${item.description ? `<p class="pf-exp-desc">${escapeHtml(item.description)}</p>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </section>`
      : '';

    const socials = data.socials || {};
    const socialLinks = [
      { key: 'github', label: 'GitHub' },
      { key: 'linkedin', label: 'LinkedIn' },
      { key: 'twitter', label: 'Twitter / X' },
      { key: 'website', label: 'Website' }
    ]
      .filter((s) => socials[s.key] && socials[s.key].trim())
      .map(
        (s) =>
          `<a class="pf-social-link" href="${escapeHtml(sanitizeUrl(socials[s.key]))}" target="_blank" rel="noopener noreferrer">${s.label}</a>`
      )
      .join('');

    const resumeBtn =
      socials.resume && socials.resume.trim()
        ? `<a class="pf-btn-outline" href="${escapeHtml(sanitizeUrl(socials.resume))}" target="_blank" rel="noopener noreferrer">View Resume</a>`
        : '';

    const ctaBtn = email
      ? `<a class="pf-btn-primary" href="mailto:${escapeHtml(email)}">${escapeHtml(ctaText)}</a>`
      : '';

    return `
      <div class="pf-root theme-${escapeHtml(theme)} font-${escapeHtml(font)}" style="--pf-accent: ${escapeHtml(accent)};">
        <div class="pf-container">
          <nav class="pf-nav">
            <a href="#" class="pf-nav-brand">${escapeHtml(name)}</a>
            <div class="pf-nav-links">
              ${hasSkills ? '<a href="#skills">Skills</a>' : ''}
              ${hasProjects ? '<a href="#projects">Projects</a>' : ''}
              ${hasExp ? '<a href="#experience">Experience</a>' : ''}
              ${email ? `<a href="mailto:${escapeHtml(email)}">Contact</a>` : ''}
            </div>
          </nav>

          <header class="pf-hero">
            <div class="pf-avatar">${avatarHtml}</div>
            <div class="pf-hero-content">
              ${
                availability
                  ? `<div class="pf-badge"><span class="pf-badge-dot"></span>${escapeHtml(availability)}</div>`
                  : ''
              }
              <h1 class="pf-name">${escapeHtml(name)}</h1>
              <div class="pf-role">${escapeHtml(role)}</div>
              <p class="pf-bio">${escapeHtml(bio)}</p>
              <div class="pf-meta-row">
                ${ctaBtn}
                ${resumeBtn}
                ${location ? `<span class="pf-location">&#128205; ${escapeHtml(location)}</span>` : ''}
              </div>
            </div>
          </header>

          ${skillsSection}
          ${projectsSection}
          ${expSection}

          <footer class="pf-footer">
            <div>
              <strong>${escapeHtml(name)}</strong>
              ${email ? `<div class="pf-location">${escapeHtml(email)}</div>` : ''}
            </div>
            <div class="pf-socials">${socialLinks}</div>
          </footer>
        </div>
      </div>
    `;
  }

  window.FolioRenderer = {
    renderPortfolioHtml,
    getInitials,
    escapeHtml
  };
})();
