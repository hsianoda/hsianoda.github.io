document.addEventListener("DOMContentLoaded", () => {
  const UI_LABELS = {
    "en": {
      selectTopic: "Select a topic to ask:",
      exportPdf: "Resume / PDF",
      modalTitle: "A4 Executive Resume Preview",
      printPdf: "🖨️ Print / Save PDF",
      closeModal: "✕ Close",
      reset: "Reset",
      contact: "Contact",
      typing: "Typing...",
      execSummary: "Executive Summary",
      workExp: "Work Experience",
      keyProjects: "Key Projects & Business Impact",
      coreSkills: "Core Competencies",
      education: "Education",
      keyImpact: "Key Impact",
      websiteBtn: "Portfolio / Website",
      linkedinBtn: "LinkedIn Profile",
      emailPrefix: "Email",
      callPrefix: "Call"
    },
    "zh-TW": {
      selectTopic: "請點選您想了解的面試問題：",
      exportPdf: "檢視 / 匯出 PDF",
      modalTitle: "A4 商務履歷即時預覽",
      printPdf: "🖨️ 列印 / 儲存 PDF",
      closeModal: "✕ 關閉",
      reset: "重新對話",
      contact: "聯絡我",
      typing: "輸入中...",
      execSummary: "專業摘要",
      workExp: "工作經歷",
      keyProjects: "代表專案與量化成效",
      coreSkills: "核心專業技能",
      education: "學歷背景",
      keyImpact: "關鍵成效",
      websiteBtn: "個人作品集網站",
      linkedinBtn: "LinkedIn 檔案",
      emailPrefix: "電子信箱",
      callPrefix: "撥打電話"
    },
    "zh-CN": {
      selectTopic: "请点击您想了解的面试问题：",
      exportPdf: "查看 / 导出 PDF",
      modalTitle: "A4 商务简历实时预览",
      printPdf: "🖨️ 打印 / 保存 PDF",
      closeModal: "✕ 关闭",
      reset: "重新对话",
      contact: "联系我",
      typing: "输入中...",
      execSummary: "专业摘要",
      workExp: "工作经历",
      keyProjects: "代表项目与量化成效",
      coreSkills: "核心专业技能",
      education: "学历背景",
      keyImpact: "关键成效",
      websiteBtn: "个人作品集网站",
      linkedinBtn: "LinkedIn 档案",
      emailPrefix: "电子邮箱",
      callPrefix: "拨打电话"
    },
    "ja": {
      selectTopic: "質問したいトピックを選択してください：",
      exportPdf: "履歴書 / PDF出力",
      modalTitle: "A4 職務経歴書プレビュー",
      printPdf: "🖨️ 印刷 / PDF保存",
      closeModal: "✕ 閉じる",
      reset: "リセット",
      contact: "お問い合わせ",
      typing: "入力中...",
      execSummary: "職務要約",
      workExp: "職務経歴",
      keyProjects: "主要プロジェクト・実績",
      coreSkills: "コアスキル・専門領域",
      education: "学歴",
      keyImpact: "主な成果",
      websiteBtn: "ポートフォリオサイト",
      linkedinBtn: "LinkedIn",
      emailPrefix: "メール",
      callPrefix: "電話"
    },
    "es": {
      selectTopic: "Selecciona un tema para preguntar:",
      exportPdf: "Ver / Exportar PDF",
      modalTitle: "Vista Previa de Currículum A4",
      printPdf: "🖨️ Imprimir / Guardar PDF",
      closeModal: "✕ Cerrar",
      reset: "Reiniciar",
      contact: "Contactar",
      typing: "Escribiendo...",
      execSummary: "Resumen Ejecutivo",
      workExp: "Experiencia Laboral",
      keyProjects: "Proyectos Clave e Impacto",
      coreSkills: "Competencias Principales",
      education: "Educación",
      keyImpact: "Impacto Clave",
      websiteBtn: "Portafolio / Sitio Web",
      linkedinBtn: "Perfil de LinkedIn",
      emailPrefix: "Correo",
      callPrefix: "Llamar"
    },
    "de": {
      selectTopic: "Wählen Sie ein Thema für Ihre Frage:",
      exportPdf: "Lebenslauf / PDF",
      modalTitle: "A4 Lebenslauf-Vorschau",
      printPdf: "🖨️ Drucken / PDF speichern",
      closeModal: "✕ Schließen",
      reset: "Zurücksetzen",
      contact: "Kontakt",
      typing: "Schreibt...",
      execSummary: "Zusammenfassung",
      workExp: "Berufserfahrung",
      keyProjects: "Schlüsselprojekte & Ergebnisse",
      coreSkills: "Kernkompetenzen",
      education: "Ausbildung",
      keyImpact: "Wesentlicher Erfolg",
      websiteBtn: "Portfolio / Webseite",
      linkedinBtn: "LinkedIn-Profil",
      emailPrefix: "E-Mail",
      callPrefix: "Anrufen"
    }
  };

  const LANG_NAMES = {
    "en": "🌐 English",
    "zh-TW": "🌐 繁體中文",
    "zh-CN": "🌐 简体中文",
    "ja": "🌐 日本語",
    "es": "🌐 Español",
    "de": "🌐 Deutsch"
  };

  const isMultilingual = SITE_CONFIG.languages && Object.keys(SITE_CONFIG.languages).length > 0;
  const availableLangs = isMultilingual ? Object.keys(SITE_CONFIG.languages) : [SITE_CONFIG.defaultLang || "en"];
  let currentLang = availableLangs.includes(SITE_CONFIG.defaultLang) ? SITE_CONFIG.defaultLang : availableLangs[0];

  const globalTheme = SITE_CONFIG.theme || SITE_CONFIG.profile?.theme || "navy-gold";
  document.documentElement.setAttribute("data-theme", globalTheme);

  const langSelect = document.getElementById("visitor-lang-select");
  if (availableLangs.length > 1) {
    langSelect.style.display = "inline-block";
    langSelect.innerHTML = availableLangs.map(code => `<option value="${code}">${LANG_NAMES[code] || code.toUpperCase()}</option>`).join("");
    langSelect.value = currentLang;
    langSelect.onchange = (e) => {
      currentLang = e.target.value;
      renderPortfolio();
    };
  }

  function getActiveData() {
    if (isMultilingual && SITE_CONFIG.languages[currentLang]) {
      const langData = SITE_CONFIG.languages[currentLang];
      return {
        profile: { ...SITE_CONFIG.sharedProfile, ...langData.profile },
        welcomeMessages: langData.welcomeMessages || [],
        qaFlows: langData.qaFlows || [],
        experience: langData.experience || [],
        projects: langData.projects || [],
        education: langData.education || [],
        skills: langData.skills || []
      };
    }
    return SITE_CONFIG;
  }

  const formatText = (text) => String(text || "").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  const chatStream = document.getElementById("chat-stream");
  const promptButtons = document.getElementById("prompt-buttons");
  const pdfModal = document.getElementById("pdf-modal-backdrop");

  function openResumeModal() {
    pdfModal.classList.add("open");
    pdfModal.setAttribute("aria-hidden", "false");
  }

  function closeResumeModal() {
    pdfModal.classList.remove("open");
    pdfModal.setAttribute("aria-hidden", "true");
  }

  function renderPortfolio() {
    const data = getActiveData();
    const { profile, welcomeMessages, qaFlows, experience, projects, education, skills } = data;
    const labels = UI_LABELS[currentLang] || UI_LABELS["en"];

    document.title = `${profile.name} — Interactive Portfolio`;
    document.getElementById("user-avatar").src = profile.avatar;
    document.getElementById("user-name").textContent = profile.name;
    document.getElementById("user-status").textContent = profile.status;
    document.getElementById("user-title").textContent = `${profile.title} · ${profile.location}`;
    document.getElementById("header-email-btn").href = `mailto:${profile.email}`;
    document.getElementById("header-email-btn").textContent = labels.contact;
    document.getElementById("export-pdf-btn").textContent = labels.exportPdf;
    document.getElementById("pdf-modal-title").textContent = labels.modalTitle;
    document.getElementById("modal-print-btn").textContent = labels.printPdf;
    document.getElementById("modal-close-btn").textContent = labels.closeModal;
    document.getElementById("reset-chat").textContent = labels.reset;
    document.getElementById("dock-label").textContent = labels.selectTopic;

    const printContainer = document.getElementById("print-resume");

    const expHTML = (experience || []).map(exp => `
      <div class="pdf-item">
        <div class="pdf-item-head">
          <span>${exp.role} — ${exp.company}</span>
          <span>${exp.period || ""}</span>
        </div>
        <p>${formatText(exp.highlights)}</p>
      </div>
    `).join("");

    const projectListHTML = (projects || []).map(p => `
      <div class="pdf-item">
        <div class="pdf-item-head">
          <span>${p.title} (${p.role})</span>
          <span>${p.period || ""}</span>
        </div>
        <div class="pdf-item-sub">${labels.keyImpact}: ${p.metric}</div>
        <p>${formatText(p.summary)}</p>
      </div>
    `).join("");

    const eduHTML = (education || []).map(e => `
      <div class="pdf-item">
        <div class="pdf-item-head">
          <span>${e.degree} — ${e.school}</span>
          <span>${e.year || ""}</span>
        </div>
      </div>
    `).join("");

    const skillsHTML = (skills || []).map(s => `<span class="pdf-skill-pill">${s}</span>`).join("");

    const metaParts = [profile.title, profile.location, profile.email, profile.phone];
    if (profile.website) metaParts.push(profile.website);
    if (profile.linkedin) metaParts.push(profile.linkedin);
    const metaLine = metaParts.filter(Boolean).join(" | ");

    const pdfAvatarHTML = (profile.showPhotoInPdf && profile.avatar)
      ? `<img src="${profile.avatar}" alt="${profile.name}" class="pdf-avatar" />`
      : "";

    printContainer.innerHTML = `
      <div class="pdf-header">
        <div class="pdf-header-text">
          <h1>${profile.name}</h1>
          <div class="pdf-meta">${metaLine}</div>
        </div>
        ${pdfAvatarHTML}
      </div>
      <div class="pdf-section">
        <h2>${labels.execSummary}</h2>
        <p style="font-size:9.5pt;">${formatText(profile.summary)}</p>
      </div>
      ${expHTML ? `<div class="pdf-section"><h2>${labels.workExp}</h2>${expHTML}</div>` : ""}
      ${projectListHTML ? `<div class="pdf-section"><h2>${labels.keyProjects}</h2>${projectListHTML}</div>` : ""}
      <div class="pdf-section">
        <h2>${labels.coreSkills}</h2>
        <div class="pdf-skills">${skillsHTML}</div>
      </div>
      <div class="pdf-section">
        <h2>${labels.education}</h2>
        ${eduHTML}
      </div>
    `;

    function appendMessage(sender, htmlContent) {
      const row = document.createElement("div");
      row.className = `msg-row msg-${sender}`;
      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.innerHTML = htmlContent;
      row.appendChild(bubble);
      chatStream.appendChild(row);
      chatStream.scrollTop = chatStream.scrollHeight;
    }

    function renderProjectsHTML() {
      const cards = (projects || []).map(p => `
        <div class="project-card">
          <span class="project-metric">${p.metric}</span>
          <h4>${p.title}</h4>
          <p>${formatText(p.summary)}</p>
          <div class="tags">${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join("")}</div>
        </div>
      `).join("");
      return `<div class="projects-grid">${cards}</div>`;
    }

    function renderContactHTML() {
      const websiteBtn = profile.website
        ? `<a href="${profile.website}" target="_blank" rel="noopener" class="contact-btn contact-secondary">${labels.websiteBtn}</a>`
        : "";
      const linkedinBtn = profile.linkedin
        ? `<a href="${profile.linkedin}" target="_blank" rel="noopener" class="contact-btn contact-secondary">${labels.linkedinBtn}</a>`
        : "";
      return `
        <div class="contact-box">
          <a href="mailto:${profile.email}" class="contact-btn contact-primary">${labels.emailPrefix}: ${profile.email}</a>
          <a href="tel:${profile.phone}" class="contact-btn contact-secondary">${labels.callPrefix}: ${profile.phone}</a>
          ${websiteBtn}
          ${linkedinBtn}
        </div>
      `;
    }

    function renderPrompts(flowIds) {
      promptButtons.innerHTML = "";
      const targetFlows = flowIds ? qaFlows.filter(q => flowIds.includes(q.id)) : qaFlows;
      targetFlows.forEach(flow => {
        const btn = document.createElement("button");
        btn.className = "prompt-btn";
        btn.textContent = flow.question;
        btn.onclick = () => handleUserSelect(flow);
        promptButtons.appendChild(btn);
      });
    }

    function handleUserSelect(flow) {
      appendMessage("user", flow.question);
      promptButtons.innerHTML = `<span style="font-size:0.82rem;color:#888;">${labels.typing}</span>`;
      setTimeout(() => {
        let replyHTML = formatText(flow.answer);
        if (flow.showProjects) replyHTML += renderProjectsHTML();
        if (flow.showContactCard) replyHTML += renderContactHTML();
        appendMessage("bot", replyHTML);
        renderPrompts(flow.followUps);
      }, 300);
    }

    chatStream.innerHTML = "";
    welcomeMessages.forEach(msg => appendMessage("bot", formatText(msg)));
    renderPrompts();
  }

  document.getElementById("reset-chat").onclick = renderPortfolio;
  document.getElementById("export-pdf-btn").onclick = openResumeModal;
  document.getElementById("modal-close-btn").onclick = closeResumeModal;
  document.getElementById("modal-print-btn").onclick = () => window.print();
  pdfModal.onclick = (e) => {
    if (e.target === pdfModal) closeResumeModal();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pdfModal.classList.contains("open")) {
      closeResumeModal();
    }
  });

  renderPortfolio();
});