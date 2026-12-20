(function () {
  /* =========================================================
     1. CERTIFICATE LIGHTBOX (index.html)
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');
  const triggers = document.querySelectorAll('.cert-thumb-btn');
  let lastFocused = null;

  if (lightbox && triggers.length) {
    function openLightbox(btn) {
      lastFocused = btn;
      lightboxImg.src = btn.getAttribute('data-full');
      lightboxImg.alt = btn.getAttribute('data-alt') || 'Certificate';
      lightbox.classList.add('open');
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightboxImg.src = '';
      if (lastFocused) lastFocused.focus();
    }

    triggers.forEach(btn => btn.addEventListener('click', () => openLightbox(btn)));
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  /* =========================================================
     2. CV PDF VIEWER MODAL (index.html)
     ========================================================= */
  const openCvBtn = document.getElementById('openCvBtn');
  const cvModal = document.getElementById('cvModal');
  const closeCvBtn = document.getElementById('closeCvBtn');
  const cvFrame = document.getElementById('cvFrame');
  const CV_PATH = 'assets/docs/Kibuku_Carole_June_CV.pdf';

  if (openCvBtn && cvModal) {
    function openCv() {
      cvFrame.src = CV_PATH;
      cvModal.classList.add('open');
      closeCvBtn.focus();
    }

    function closeCv() {
      cvModal.classList.remove('open');
      cvFrame.src = '';
      openCvBtn.focus();
    }

    openCvBtn.addEventListener('click', openCv);
    closeCvBtn.addEventListener('click', closeCv);
    cvModal.addEventListener('click', (e) => { if (e.target === cvModal) closeCv(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cvModal.classList.contains('open')) closeCv();
    });
  }

   /* =========================================================
     3. ROOM WRITE-UPS RENDERER & READER (writeups.html)
     ========================================================= */
  const writeupList = document.getElementById('writeupList');
  const writeupCount = document.getElementById('writeupCount');
  const filterBar = document.getElementById('filterBar');
  const wuModal = document.getElementById('wuModal');
  const wuReaderContent = document.getElementById('wuReaderContent');
  const closeWuBtn = document.getElementById('closeWuBtn');

  if (writeupList && typeof writeupsData !== 'undefined') {
    const normalizePlatform = (str) => str.toLowerCase().replace(/\s+/g, '');

    function renderWriteups(filter = 'ALL') {
      const filtered = filter === 'ALL'
        ? writeupsData
        : writeupsData.filter(item => normalizePlatform(item.platform) === normalizePlatform(filter));

      writeupCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'entry' : 'entries'}`;

      if (filtered.length === 0) {
        writeupList.innerHTML = `<p style="color:var(--text-dim); font-size:14px;">No write-ups published in this category yet.</p>`;
        return;
      }

      writeupList.innerHTML = filtered.map(wu => {
        const displayTags = [...(wu.techniques || []).slice(0, 2), ...(wu.tools || []).slice(0, 2)];
        return `
          <article class="writeup-card">
            <div class="wu-top">
              <span class="wu-platform">${wu.platform.toUpperCase()} · ${wu.date}</span>
              <span class="wu-diff">${wu.category}</span>
            </div>
            <h3 class="wu-title">${wu.title}</h3>
            <p class="wu-summary">${wu.summary}</p>
            <div class="wu-footer">
              <div class="wu-tags">
                ${displayTags.map(t => `<span class="wu-tag">${t}</span>`).join('')}
              </div>
              <a class="wu-read-btn" href="writeup.html?id=${wu.id}" style="text-decoration:none;">read write-up →</a>
            </div>
          </article>
        `;
      }).join('');

      document.querySelectorAll('.wu-read-btn').forEach(btn => {
        btn.addEventListener('click', () => openWriteup(btn.getAttribute('data-id')));
      });
    }

    function openWriteup(id) {
      const wu = writeupsData.find(item => item.id === id);
      if (!wu) return;

      const allTags = [...(wu.tools || []), ...(wu.techniques || [])];
      const findingsHtml = (wu.keyFindings || []).map(f => `
        <div style="margin-bottom: 18px; padding: 14px; border-left: 2px solid var(--accent, #4FD1C5); background: rgba(255,255,255,0.02);">
          <div style="font-weight: 600; margin-bottom: 4px;">${f.task}</div>
          <div style="font-size: 13px; color: var(--text-dim); margin-bottom: 8px;">${f.objective}</div>
          <pre style="font-family: 'JetBrains Mono', monospace; font-size: 12px; padding: 8px 10px; background: rgba(0,0,0,0.35); border-radius: 4px; overflow-x: auto; margin-bottom: 6px;"><code>${f.payload.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent, #4FD1C5);">Result: ${f.result}</div>
        </div>
      `).join('');

      const challengesHtml = (wu.challengesAndResolutions || []).length
        ? `<h3 style="margin: 24px 0 10px; font-size: 16px;">Challenges &amp; Resolutions</h3>
           <ul style="padding-left: 18px; line-height: 1.6;">
             ${wu.challengesAndResolutions.map(c => `<li style="margin-bottom: 6px;">${c}</li>`).join('')}
           </ul>`
        : '';

      wuReaderContent.innerHTML = `
        <div class="wu-top" style="margin-bottom:12px;">
          <span class="wu-platform">${wu.platform.toUpperCase()} · ${wu.date} ${wu.assignment ? `· ${wu.assignment}` : ''}</span>
          <span class="wu-diff">${wu.category}</span>
        </div>
        <h2 style="font-family:'Source Serif 4', serif; font-size:28px; margin-bottom:10px;">${wu.title}</h2>
        ${wu.achievementUrl ? `<p style="margin-bottom:16px;"><a href="${wu.achievementUrl}" target="_blank" rel="noopener" style="font-family:'JetBrains Mono', monospace; font-size:12px;">verify room completion ↗</a></p>` : ''}
        <div class="wu-tags" style="margin-bottom:24px;">
          ${allTags.map(t => `<span class="wu-tag">${t}</span>`).join('')}
        </div>
        <div class="wu-reader-body">
          <p style="margin-bottom: 20px; line-height: 1.65;">${wu.summary}</p>
          <h3 style="margin: 20px 0 12px; font-size: 16px;">Key Findings &amp; Payloads</h3>
          ${findingsHtml}
          ${challengesHtml}
        </div>
      `;
      wuModal.classList.add('open');
      closeWuBtn.focus();
    }

    function closeWriteup() {
      wuModal.classList.remove('open');
    }

    filterBar.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderWriteups(e.target.getAttribute('data-filter'));
    });

    closeWuBtn.addEventListener('click', closeWriteup);
    wuModal.addEventListener('click', (e) => { if (e.target === wuModal) closeWriteup(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wuModal.classList.contains('open')) closeWriteup();
    });

    // Initial render
    renderWriteups('ALL');
  }

})();
