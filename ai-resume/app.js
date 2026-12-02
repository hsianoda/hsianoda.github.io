document.addEventListener("DOMContentLoaded", () => {
  const { profile, welcomeMessages, qaFlows, experience, projects, education, skills } = SITE_CONFIG;

  // 1. Apply Selected Theme & Header Profile
  document.documentElement.setAttribute("data-theme", profile.theme || "navy-gold");
  document.title = `${profile.name} — Interactive Portfolio`;
  document.getElementById("user-avatar").src = profile.avatar;
  document.getElementById("user-name").textContent = profile.name;
  document.getElementById("user-status").textContent = profile.status;
  document.getElementById("user-title").textContent = `${profile.title} · ${profile.location}`;
  document.getElementById("header-email-btn").href = `mailto:${profile.email}`;

  const formatText = (text) => String(text || "").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // 2. Build Executive PDF Resume Layout
  function buildPrintResume() {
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
        <div class="pdf-item-sub">Key Impact: ${p.metric}</div>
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
        <h2>Executive Summary</h2>
        <p style="font-size:9.5pt;">${formatText(profile.summary)}</p>
      </div>
      ${expHTML ? `<div class="pdf-section"><h2>Work Experience</h2>${expHTML}</div>` : ""}
      ${projectListHTML ? `<div class="pdf-section"><h2>Key Projects &amp; Business Impact</h2>${projectListHTML}</div>` : ""}
      <div class="pdf-section">
        <h2>Core Competencies</h2>
        <div class="pdf-skills">${skillsHTML}</div>
      </div>
      <div class="pdf-section">
        <h2>Education</h2>
        ${eduHTML}
      </div>
    `;
  }

  const chatStream = document.getElementById("chat-stream");
  const promptButtons = document.getElementById("prompt-buttons");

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
      ? `<a href="${profile.website}" target="_blank" rel="noopener" class="contact-btn contact-secondary">Portfolio / Website</a>`
      : "";
    const linkedinBtn = profile.linkedin
      ? `<a href="${profile.linkedin}" target="_blank" rel="noopener" class="contact-btn contact-secondary">LinkedIn Profile</a>`
      : "";
    return `
      <div class="contact-box">
        <a href="mailto:${profile.email}" class="contact-btn contact-primary">Email: ${profile.email}</a>
        <a href="tel:${profile.phone}" class="contact-btn contact-secondary">Call: ${profile.phone}</a>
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
    promptButtons.innerHTML = `<span style="font-size:0.82rem;color:#888;">Typing...</span>`;
    setTimeout(() => {
      let replyHTML = formatText(flow.answer);
      if (flow.showProjects) replyHTML += renderProjectsHTML();
      if (flow.showContactCard) replyHTML += renderContactHTML();
      appendMessage("bot", replyHTML);
      renderPrompts(flow.followUps);
    }, 300);
  }

  function initChat() {
    chatStream.innerHTML = "";
    welcomeMessages.forEach(msg => appendMessage("bot", formatText(msg)));
    renderPrompts();
  }

  document.getElementById("reset-chat").onclick = initChat;
  document.getElementById("export-pdf-btn").onclick = () => window.print();

  buildPrintResume();
  initChat();
});