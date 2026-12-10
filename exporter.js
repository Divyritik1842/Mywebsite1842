(function () {
  const STANDALONE_CSS = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { margin: 0; }
    .pf-root {
      --pf-accent: #6366f1;
      --pf-bg: #0b1120;
      --pf-surface: rgba(255, 255, 255, 0.04);
      --pf-border: rgba(255, 255, 255, 0.1);
      --pf-text: #f8fafc;
      --pf-muted: #94a3b8;
      --pf-font-body: 'Plus Jakarta Sans', 'Inter', sans-serif;
      --pf-font-heading: 'Plus Jakarta Sans', 'Inter', sans-serif;
      background: var(--pf-bg);
      color: var(--pf-text);
      font-family: var(--pf-font-body);
      line-height: 1.65;
      min-height: 100vh;
    }
    .pf-root.font-jakarta { --pf-font-body: 'Plus Jakarta Sans', sans-serif; --pf-font-heading: 'Plus Jakarta Sans', sans-serif; }
    .pf-root.font-space { --pf-font-body: 'Inter', sans-serif; --pf-font-heading: 'Space Grotesk', sans-serif; }
    .pf-root.font-playfair { --pf-font-body: 'Inter', sans-serif; --pf-font-heading: 'Playfair Display', serif; }
    .pf-root.font-mono { --pf-font-body: 'JetBrains Mono', monospace; --pf-font-heading: 'JetBrains Mono', monospace; }
    .pf-root.theme-modern-glass {
      --pf-bg: #090d16; --pf-surface: rgba(255,255,255,0.04); --pf-border: rgba(255,255,255,0.1); --pf-text: #f8fafc; --pf-muted: #94a3b8;
      background-image: radial-gradient(circle at 15% 15%, color-mix(in srgb, var(--pf-accent) 18%, transparent), transparent 40%),
                        radial-gradient(circle at 85% 80%, color-mix(in srgb, var(--pf-accent) 12%, transparent), transparent 40%);
    }
    .pf-root.theme-minimal-editorial { --pf-bg: #fafafa; --pf-surface: #ffffff; --pf-border: #e5e7eb; --pf-text: #111827; --pf-muted: #4b5563; }
    .pf-root.theme-creative-gradient {
      --pf-bg: #0f0720; --pf-surface: rgba(255,255,255,0.06); --pf-border: rgba(255,255,255,0.14); --pf-text: #ffffff; --pf-muted: #cbd5e1;
      background-image: linear-gradient(135deg, #0f0720 0%, #1e113a 50%, #0b1630 100%);
    }
    .pf-root.theme-dev-terminal { --pf-bg: #0a0e14; --pf-surface: #111722; --pf-border: #1e293b; --pf-text: #e2e8f0; --pf-muted: #94a3b8; }
    .pf-container { max-width: 980px; margin: 0 auto; padding: 0 24px; }
    .pf-nav { display: flex; justify-content: space-between; align-items: center; padding: 22px 0; border-bottom: 1px solid var(--pf-border); flex-wrap: wrap; gap: 12px; }
    .pf-nav-brand { font-family: var(--pf-font-heading); font-weight: 800; font-size: 18px; color: var(--pf-text); text-decoration: none; }
    .pf-nav-links { display: flex; gap: 20px; flex-wrap: wrap; }
    .pf-nav-links a { color: var(--pf-muted); text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.15s; }
    .pf-nav-links a:hover { color: var(--pf-accent); }
    .pf-hero { padding: 64px 0 48px; display: flex; align-items: center; gap: 36px; flex-wrap: wrap; }
    .pf-avatar {
      width: 112px; height: 112px; border-radius: 28px;
      background: linear-gradient(135deg, var(--pf-accent), color-mix(in srgb, var(--pf-accent) 60%, #ec4899));
      display: grid; place-items: center; font-size: 36px; font-weight: 800; color: #fff; overflow: hidden; flex-shrink: 0;
      box-shadow: 0 16px 35px color-mix(in srgb, var(--pf-accent) 30%, transparent);
    }
    .pf-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .pf-hero-content { flex: 1; min-width: 260px; }
    .pf-badge {
      display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border-radius: 999px;
      background: color-mix(in srgb, var(--pf-accent) 14%, transparent); color: var(--pf-accent);
      border: 1px solid color-mix(in srgb, var(--pf-accent) 35%, transparent); font-size: 12.5px; font-weight: 600; margin-bottom: 14px;
    }
    .pf-badge-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--pf-accent); }
    .pf-name { font-family: var(--pf-font-heading); font-size: clamp(32px, 5vw, 48px); font-weight: 800; line-height: 1.12; margin-bottom: 8px; letter-spacing: -0.02em; }
    .pf-role { font-size: clamp(17px, 2.5vw, 22px); color: var(--pf-accent); font-weight: 600; margin-bottom: 14px; }
    .pf-bio { color: var(--pf-muted); font-size: 16px; max-width: 640px; margin-bottom: 22px; }
    .pf-meta-row { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
    .pf-btn-primary {
      display: inline-flex; align-items: center; gap: 8px; background: var(--pf-accent); color: #fff;
      padding: 11px 22px; border-radius: 10px; font-weight: 600; font-size: 14px; text-decoration: none;
    }
    .pf-btn-outline {
      display: inline-flex; align-items: center; gap: 8px; background: var(--pf-surface); color: var(--pf-text);
      border: 1px solid var(--pf-border); padding: 11px 20px; border-radius: 10px; font-weight: 600; font-size: 14px; text-decoration: none;
    }
    .pf-location { font-size: 14px; color: var(--pf-muted); }
    .pf-section { padding: 44px 0; border-top: 1px solid var(--pf-border); }
    .pf-section-title { font-family: var(--pf-font-heading); font-size: 24px; font-weight: 700; margin-bottom: 22px; }
    .pf-skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
    .pf-skill-pill { background: var(--pf-surface); border: 1px solid var(--pf-border); padding: 8px 15px; border-radius: 10px; font-size: 14px; font-weight: 600; color: var(--pf-text); }
    .pf-projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 18px; }
    .pf-project-card {
      background: var(--pf-surface); border: 1px solid var(--pf-border); border-radius: 14px; padding: 20px;
      display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
    }
    .pf-project-title { font-family: var(--pf-font-heading); font-size: 18px; font-weight: 700; margin-bottom: 6px; }
    .pf-project-desc { font-size: 14px; color: var(--pf-muted); margin-bottom: 12px; }
    .pf-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .pf-project-tag { font-size: 11.5px; font-weight: 600; padding: 3px 9px; border-radius: 999px; background: color-mix(in srgb, var(--pf-accent) 14%, transparent); color: var(--pf-accent); }
    .pf-project-links { display: flex; gap: 14px; padding-top: 10px; border-top: 1px solid var(--pf-border); }
    .pf-project-links a { font-size: 13px; font-weight: 600; color: var(--pf-text); text-decoration: none; }
    .pf-timeline { display: flex; flex-direction: column; gap: 16px; }
    .pf-exp-card { background: var(--pf-surface); border: 1px solid var(--pf-border); border-left: 3px solid var(--pf-accent); border-radius: 12px; padding: 18px 20px; }
    .pf-exp-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; margin-bottom: 4px; }
    .pf-exp-role { font-family: var(--pf-font-heading); font-size: 17px; font-weight: 700; }
    .pf-exp-duration { font-size: 13px; color: var(--pf-accent); font-weight: 600; }
    .pf-exp-company { font-size: 14px; color: var(--pf-muted); font-weight: 600; margin-bottom: 8px; }
    .pf-exp-desc { font-size: 14px; color: var(--pf-muted); }
    .pf-footer { padding: 44px 0 60px; border-top: 1px solid var(--pf-border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
    .pf-socials { display: flex; gap: 12px; flex-wrap: wrap; }
    .pf-social-link { padding: 8px 14px; border-radius: 8px; background: var(--pf-surface); border: 1px solid var(--pf-border); color: var(--pf-text); text-decoration: none; font-size: 13px; font-weight: 600; }
    @media print { .pf-root { background: #fff !important; color: #000 !important; } }
  `;

  function buildStandaloneHtml(data) {
    const bodyHtml = window.FolioRenderer.renderPortfolioHtml(data);
    const title = window.FolioRenderer.escapeHtml((data.name || 'My') + ' — Portfolio');
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
  <style>${STANDALONE_CSS}</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function encodeShareHash(data) {
    // Strip large base64 avatar if huge to keep URL manageable, or keep if small
    const clone = JSON.parse(JSON.stringify(data));
    if (clone.avatarUrl && clone.avatarUrl.startsWith('data:') && clone.avatarUrl.length > 25000) {
      clone.avatarUrl = '';
    }
    const json = JSON.stringify(clone);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return '#p=' + encodeURIComponent(btoa(bin));
  }

  function decodeShareHash(hash) {
    if (!hash || !hash.startsWith('#p=')) return null;
    try {
      const b64 = decodeURIComponent(hash.slice(3));
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      return JSON.parse(json);
    } catch (e) {
      return null;
    }
  }

  window.FolioExporter = {
    buildStandaloneHtml,
    downloadFile,
    encodeShareHash,
    decodeShareHash
  };
})();
