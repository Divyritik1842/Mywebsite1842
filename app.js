(function () {
  const STORAGE_KEY = 'foliocraft_portfolio_v1';
  let state = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const status = $('save-status');
      if (status) status.textContent = 'Saved locally';
    } catch (e) {
      // Ignore quota errors
    }
  }

  function renderPreview() {
    $('portfolio-mount').innerHTML = window.FolioRenderer.renderPortfolioHtml(state);
    updateAvatarPreview();
  }

  function updateAvatarPreview() {
    const img = $('avatar-preview-img');
    const initials = $('avatar-initials');
    initials.textContent = window.FolioRenderer.getInitials(state.name || 'Your Name');
    if (state.avatarUrl) {
      img.src = state.avatarUrl;
      img.hidden = false;
      initials.hidden = true;
    } else {
      img.hidden = true;
      initials.hidden = false;
    }
  }

  function syncFormFromState() {
    $('input-name').value = state.name || '';
    $('input-role').value = state.role || '';
    $('input-bio').value = state.bio || '';
    $('input-location').value = state.location || '';
    $('input-email').value = state.email || '';
    $('input-availability').value = state.availability || '';
    $('input-cta').value = state.ctaText || '';
    $('input-avatar-url').value = state.avatarUrl && !state.avatarUrl.startsWith('data:') ? state.avatarUrl : '';

    $('input-font').value = state.font || 'jakarta';
    $('input-accent-custom').value = state.accentColor || '#6366f1';

    document.querySelectorAll('.theme-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.theme === state.theme);
    });
    document.querySelectorAll('.color-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.color.toLowerCase() === (state.accentColor || '').toLowerCase());
    });

    const socials = state.socials || {};
    $('input-github').value = socials.github || '';
    $('input-linkedin').value = socials.linkedin || '';
    $('input-twitter').value = socials.twitter || '';
    $('input-website').value = socials.website || '';
    $('input-resume').value = socials.resume || '';

    renderSkillsEditor();
    renderProjectsEditor();
    renderExperienceEditor();
    renderPreview();
  }

  function renderSkillsEditor() {
    const container = $('skills-list');
    if (!state.skills.length) {
      container.innerHTML = '<span style="color:#6b7280;font-size:12px;">No skills added yet.</span>';
      return;
    }
    container.innerHTML = state.skills
      .map(
        (skill, i) => `
      <span class="skill-tag">
        ${window.FolioRenderer.escapeHtml(skill)}
        <button type="button" data-remove-skill="${i}" title="Remove">&times;</button>
      </span>`
      )
      .join('');
  }

  function addSkill(raw) {
    const clean = raw.trim().replace(/^,\s*|\s*,$/g, '');
    if (!clean) return;
    if (!state.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      state.skills.push(clean);
      saveState();
      renderSkillsEditor();
      renderPreview();
    }
  }

  function renderProjectsEditor() {
    const container = $('projects-editor-list');
    if (!state.projects.length) {
      container.innerHTML = '<p class="panel-subtitle">No projects yet. Click "+ Add Project" above.</p>';
      return;
    }
    const esc = window.FolioRenderer.escapeHtml;
    container.innerHTML = state.projects
      .map(
        (p, i) => `
      <div class="repeater-card" data-proj-idx="${i}">
        <div class="repeater-card-head">
          <span class="repeater-card-title">Project #${i + 1}</span>
          <button type="button" class="btn-danger-ghost" data-remove-proj="${i}">Remove</button>
        </div>
        <div class="form-group">
          <label>Project Title</label>
          <input type="text" class="input-field" data-proj-field="title" value="${esc(p.title)}" placeholder="e.g. Portfolio Builder" />
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea class="input-field textarea" rows="2" data-proj-field="description" placeholder="What does it do and what impact did it have?">${esc(p.description)}</textarea>
        </div>
        <div class="form-group">
          <label>Tech / Tags (comma-separated)</label>
          <input type="text" class="input-field" data-proj-field="tags" value="${esc(p.tags)}" placeholder="React, Node.js, Tailwind" />
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label>Live Demo URL</label>
            <input type="url" class="input-field" data-proj-field="demoUrl" value="${esc(p.demoUrl)}" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label>GitHub / Repo URL</label>
            <input type="url" class="input-field" data-proj-field="repoUrl" value="${esc(p.repoUrl)}" placeholder="https://github.com/..." />
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  function renderExperienceEditor() {
    const container = $('experience-editor-list');
    if (!state.experience.length) {
      container.innerHTML = '<p class="panel-subtitle">No experience or education added yet. Click "+ Add Item" above.</p>';
      return;
    }
    const esc = window.FolioRenderer.escapeHtml;
    container.innerHTML = state.experience
      .map(
        (item, i) => `
      <div class="repeater-card" data-exp-idx="${i}">
        <div class="repeater-card-head">
          <span class="repeater-card-title">Item #${i + 1}</span>
          <button type="button" class="btn-danger-ghost" data-remove-exp="${i}">Remove</button>
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label>Role / Degree</label>
            <input type="text" class="input-field" data-exp-field="role" value="${esc(item.role)}" placeholder="e.g. Frontend Intern" />
          </div>
          <div class="form-group">
            <label>Duration</label>
            <input type="text" class="input-field" data-exp-field="duration" value="${esc(item.duration)}" placeholder="e.g. 2024 – Present" />
          </div>
        </div>
        <div class="form-group">
          <label>Company / University</label>
          <input type="text" class="input-field" data-exp-field="company" value="${esc(item.company)}" placeholder="e.g. Acme Corp" />
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea class="input-field textarea" rows="2" data-exp-field="description" placeholder="Key achievements or coursework...">${esc(item.description)}</textarea>
        </div>
      </div>`
      )
      .join('');
  }

  function switchTab(tabName) {
    document.querySelectorAll('.form-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === 'tab-' + tabName);
    });
  }

  function setFullscreen(enabled) {
    document.body.classList.toggle('fullscreen-mode', enabled);
    $('fullscreen-controls').hidden = !enabled;
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll('.form-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll('.btn-next-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.next));
    });

    // Presets
    document.querySelectorAll('.preset-chip[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        state = clone(window.FOLIO_PRESETS[key]);
        saveState();
        syncFormFromState();
        showToast('Loaded ' + key + ' template!');
      });
    });

    $('btn-reset-form').addEventListener('click', () => {
      state = clone(window.FOLIO_PRESETS.empty);
      saveState();
      syncFormFromState();
      showToast('Form cleared. Start fresh!');
    });

    // Basic fields
    const basicMap = {
      'input-name': 'name',
      'input-role': 'role',
      'input-bio': 'bio',
      'input-location': 'location',
      'input-email': 'email',
      'input-availability': 'availability',
      'input-cta': 'ctaText',
      'input-avatar-url': 'avatarUrl'
    };
    Object.entries(basicMap).forEach(([id, key]) => {
      $(id).addEventListener('input', (e) => {
        state[key] = e.target.value;
        saveState();
        renderPreview();
      });
    });

    // Avatar file upload with resize
    $('input-avatar-file').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const size = 240;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const min = Math.min(img.width, img.height);
          const sx = (img.width - min) / 2;
          const sy = (img.height - min) / 2;
          ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
          state.avatarUrl = canvas.toDataURL('image/jpeg', 0.82);
          $('input-avatar-url').value = '';
          saveState();
          renderPreview();
          showToast('Profile photo updated!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    $('btn-remove-avatar').addEventListener('click', () => {
      state.avatarUrl = '';
      $('input-avatar-url').value = '';
      saveState();
      renderPreview();
    });

    // Skills
    $('btn-add-skill').addEventListener('click', () => {
      addSkill($('input-skill').value);
      $('input-skill').value = '';
    });
    $('input-skill').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        addSkill($('input-skill').value);
        $('input-skill').value = '';
      }
    });
    $('skills-list').addEventListener('click', (e) => {
      const idx = e.target.dataset.removeSkill;
      if (idx !== undefined) {
        state.skills.splice(Number(idx), 1);
        saveState();
        renderSkillsEditor();
        renderPreview();
      }
    });
    $('skill-suggestions').addEventListener('click', (e) => {
      if (e.target.classList.contains('suggestion-chip')) {
        addSkill(e.target.textContent.replace(/^\+\s*/, ''));
      }
    });

    // Projects
    $('btn-add-project').addEventListener('click', () => {
      state.projects.push({ title: '', description: '', tags: '', demoUrl: '', repoUrl: '' });
      saveState();
      renderProjectsEditor();
      renderPreview();
    });
    $('projects-editor-list').addEventListener('input', (e) => {
      const card = e.target.closest('.repeater-card');
      const field = e.target.dataset.projField;
      if (card && field) {
        state.projects[Number(card.dataset.projIdx)][field] = e.target.value;
        saveState();
        renderPreview();
      }
    });
    $('projects-editor-list').addEventListener('click', (e) => {
      const idx = e.target.dataset.removeProj;
      if (idx !== undefined) {
        state.projects.splice(Number(idx), 1);
        saveState();
        renderProjectsEditor();
        renderPreview();
      }
    });

    // Experience
    $('btn-add-exp').addEventListener('click', () => {
      state.experience.push({ role: '', company: '', duration: '', description: '' });
      saveState();
      renderExperienceEditor();
      renderPreview();
    });
    $('experience-editor-list').addEventListener('input', (e) => {
      const card = e.target.closest('.repeater-card');
      const field = e.target.dataset.expField;
      if (card && field) {
        state.experience[Number(card.dataset.expIdx)][field] = e.target.value;
        saveState();
        renderPreview();
      }
    });
    $('experience-editor-list').addEventListener('click', (e) => {
      const idx = e.target.dataset.removeExp;
      if (idx !== undefined) {
        state.experience.splice(Number(idx), 1);
        saveState();
        renderExperienceEditor();
        renderPreview();
      }
    });

    // Design & Socials
    document.querySelectorAll('.theme-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.theme = card.dataset.theme;
        document.querySelectorAll('.theme-card').forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        saveState();
        renderPreview();
      });
    });

    document.querySelectorAll('.color-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.accentColor = dot.dataset.color;
        $('input-accent-custom').value = dot.dataset.color;
        document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
        saveState();
        renderPreview();
      });
    });

    $('input-accent-custom').addEventListener('input', (e) => {
      state.accentColor = e.target.value;
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      saveState();
      renderPreview();
    });

    $('input-font').addEventListener('change', (e) => {
      state.font = e.target.value;
      saveState();
      renderPreview();
    });

    ['github', 'linkedin', 'twitter', 'website', 'resume'].forEach((key) => {
      $('input-' + key).addEventListener('input', (e) => {
        state.socials = state.socials || {};
        state.socials[key] = e.target.value;
        saveState();
        renderPreview();
      });
    });

    // Viewport switcher
    document.querySelectorAll('.vp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.vp-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const frame = $('preview-frame');
        frame.className = 'preview-frame vp-' + btn.dataset.vp;
      });
    });

    // Fullscreen & Share & Export
    $('btn-fullscreen-preview').addEventListener('click', () => setFullscreen(true));
    $('btn-exit-fullscreen').addEventListener('click', () => setFullscreen(false));

    function triggerDownloadHtml() {
      const html = window.FolioExporter.buildStandaloneHtml(state);
      const slug = (state.name || 'my-portfolio').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      window.FolioExporter.downloadFile((slug || 'portfolio') + '.html', html, 'text/html');
      showToast('Downloaded standalone portfolio HTML!');
    }

    $('btn-download-html').addEventListener('click', triggerDownloadHtml);
    $('btn-fullscreen-download').addEventListener('click', triggerDownloadHtml);

    $('btn-share-link').addEventListener('click', async () => {
      const hash = window.FolioExporter.encodeShareHash(state);
      const url = window.location.origin + window.location.pathname + hash;
      try {
        await navigator.clipboard.writeText(url);
        showToast('Shareable portfolio link copied!');
      } catch (e) {
        window.location.hash = hash;
        showToast('Shareable link updated in URL bar!');
      }
    });

    $('btn-export-json').addEventListener('click', () => {
      window.FolioExporter.downloadFile('portfolio-data.json', JSON.stringify(state, null, 2), 'application/json');
      showToast('Exported JSON backup!');
    });

    $('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          state = Object.assign(clone(window.FOLIO_PRESETS.empty), parsed);
          saveState();
          syncFormFromState();
          showToast('Portfolio imported from JSON!');
        } catch (err) {
          showToast('Invalid JSON file.');
        }
      };
      reader.readAsText(file);
    });

    $('btn-print-pdf').addEventListener('click', () => {
      window.print();
    });
  }

  function init() {
    const shared = window.FolioExporter.decodeShareHash(window.location.hash);
    if (shared) {
      state = Object.assign(clone(window.FOLIO_PRESETS.empty), shared);
      syncFormFromState();
      bindEvents();
      setFullscreen(true);
      return;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      state = saved ? Object.assign(clone(window.FOLIO_PRESETS.empty), JSON.parse(saved)) : clone(window.FOLIO_PRESETS.developer);
    } catch (e) {
      state = clone(window.FOLIO_PRESETS.developer);
    }

    syncFormFromState();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
