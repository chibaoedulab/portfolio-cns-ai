// =========================================================================
// LOGIC GIAO DIỆN CHUNG CHO TẤT CẢ CÁC TRANG (Đọc từ data.js)
// =========================================================================
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // Escape HTML để tránh lỗi khi sinh viên gõ ký tự < > & trong data.js
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Tạo chữ viết tắt cho avatar dự phòng
  function getInitials(name) {
    const clean = String(name || "").replace(/\[|\]/g, "").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PF";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Theme sáng/tối
  const savedTheme = localStorage.getItem("pf_theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  function renderHeaderFooter(activePage) {
    const headerEl = document.getElementById("site-header");
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="progress-bar" id="progress-bar"></div>
        <div class="container nav-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">PF</span>
            <span>${esc(DATA.siteTitle)}</span>
          </a>
          <nav class="nav-links" id="nav-links" aria-label="Điều hướng chính">
            <a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">Giới thiệu</a>
            <a href="du-an.html" class="nav-link ${activePage === "projects" ? "active" : ""}">Dự án (6 NV)</a>
            <a href="tong-ket.html" class="nav-link ${activePage === "reflection" ? "active" : ""}">Tổng kết</a>
            <a href="xuat-pdf.html" class="nav-link ${activePage === "print" ? "active" : ""}">Xuất PDF</a>
          </nav>
          <div class="nav-actions">
            <button type="button" class="icon-btn" id="theme-toggle" title="Đổi giao diện sáng/tối" aria-label="Đổi giao diện sáng/tối">
              ${document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙"}
            </button>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Mở menu">☰</button>
          </div>
        </div>
      `;

      document.getElementById("theme-toggle").addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem("pf_theme", "light");
          document.getElementById("theme-toggle").textContent = "🌙";
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          localStorage.setItem("pf_theme", "dark");
          document.getElementById("theme-toggle").textContent = "☀️";
        }
      });

      document.getElementById("mobile-menu-btn").addEventListener("click", () => {
        document.getElementById("nav-links").classList.toggle("open");
      });

      window.addEventListener("scroll", () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        const bar = document.getElementById("progress-bar");
        if (bar) bar.style.width = pct + "%";
      });
    }

    const footerEl = document.getElementById("site-footer");
    if (footerEl) {
      footerEl.innerHTML = `
        <div class="container footer-inner">
          <div>
            <strong>${esc(DATA.profile.fullName)}</strong> · ${esc(DATA.courseName)} (${esc(DATA.academicTerm)})
          </div>
          <div>
            <a href="xuat-pdf.html">Bản in PDF lưu trữ</a>
          </div>
        </div>
      `;
    }
  }

  // Lightbox xem ảnh phóng to
  function setupLightbox() {
    if (document.getElementById("lightbox")) return;
    const modal = document.createElement("div");
    modal.id = "lightbox";
    modal.className = "lightbox";
    modal.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Đóng">×</button>
      <div class="lightbox-inner">
        <img src="" alt="" id="lightbox-img" />
        <div class="lightbox-caption" id="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.classList.remove("open");
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("lightbox-close")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    document.addEventListener("click", (e) => {
      const img = e.target.closest("img[data-zoomable='true']");
      if (!img) return;
      document.getElementById("lightbox-img").src = img.src;
      document.getElementById("lightbox-img").alt = img.alt || "";
      document.getElementById("lightbox-caption").textContent = img.getAttribute("data-caption") || "";
      modal.classList.add("open");
    });
  }

  // Helper hiển thị ảnh + placeholder thân thiện nếu người dùng chưa tải ảnh lên
  function renderMediaGrid(images) {
    if (!images || images.length === 0) return "";
    return `
      <div class="media-grid">
        ${images.map((img) => `
          <figure class="media-item" style="margin:0;">
            <img
              src="${esc(img.src)}"
              alt="${esc(img.caption)}"
              data-zoomable="true"
              data-caption="${esc(img.caption)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="media-placeholder" style="display:none;">
              <strong>🖼️ Chưa có ảnh minh chứng</strong>
              <span>Hãy đặt ảnh thật vào đúng đường dẫn:</span>
              <code class="inline-code">${esc(img.src)}</code>
            </div>
            <figcaption class="media-caption">${esc(img.caption)}</figcaption>
          </figure>
        `).join("")}
      </div>
    `;
  }

  function renderAttachments(attachments) {
    if (!attachments || attachments.length === 0) return "";
    return `
      <div class="sub-block">
        <h4>Tài liệu / Liên kết đính kèm</h4>
        <div class="hero-actions" style="margin-top:0.5rem;">
          ${attachments.map((att) => `
            <a class="btn btn-outline btn-sm" href="${esc(att.url)}" target="_blank" rel="noopener noreferrer">📎 ${esc(att.label)}</a>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ---------------- TRANG GIỚI THIỆU (index.html) ----------------
  function renderHomePage() {
    document.title = `Giới thiệu | ${DATA.siteTitle}`;
    const root = document.getElementById("app-home");
    if (!root) return;
    const p = DATA.profile;

    root.innerHTML = `
      <section class="hero">
        <div>
          <span class="eyebrow">🎓 ${esc(DATA.courseName)}</span>
          <h1>${esc(p.fullName)}</h1>
          <div class="hero-meta">
            ${esc(p.major)} · ${esc(p.university)}<br />
            ${esc(DATA.academicTerm)}${p.studentId ? " · " + esc(p.studentId) : ""}${p.email && !p.email.startsWith("[") ? `<br /><a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ""}
          </div>
          <p class="hero-bio">${esc(p.shortBio)}</p>
          <div class="hero-actions">
            <a href="du-an.html" class="btn btn-primary">Khám phá 6 Nhiệm vụ →</a>
            <a href="tong-ket.html" class="btn btn-outline">Xem Trang Tổng kết</a>
            <a href="xuat-pdf.html" class="btn btn-outline">🖨️ Xuất bản PDF</a>
          </div>
        </div>
        <div class="avatar-card">
          <div class="avatar-frame">
            <img
              src="${esc(p.avatar)}"
              alt="Ảnh đại diện ${esc(p.fullName)}"
              data-zoomable="true"
              data-caption="${esc(p.fullName)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="avatar-fallback" style="display:none;">
              <div class="initials">${esc(getInitials(p.fullName))}</div>
              <div>Đặt ảnh cá nhân tại<br /><code class="inline-code">${esc(p.avatar)}</code></div>
            </div>
          </div>
          <div class="avatar-caption">${esc(p.tagline)}</div>
        </div>
      </section>

      <section class="section-block">
        <div class="grid-3">
          <article class="card">
            <h3>Sở thích & Mối quan tâm</h3>
            <div class="tag-list">
              ${p.interests.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
            </div>
          </article>
          <article class="card">
            <h3>Mục tiêu học tập & Định hướng</h3>
            <p>${esc(p.learningGoals)}</p>
          </article>
          <article class="card">
            <h3>Mục tiêu của Portfolio</h3>
            <p>${esc(p.portfolioPurpose)}</p>
          </article>
        </div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2>Lộ trình 6 nhiệm vụ thực hành</h2>
            <p>Bấm vào từng nhiệm vụ để xem mục tiêu, quy trình thực hiện, minh chứng và phân tích chi tiết.</p>
          </div>
          <a href="du-an.html" class="btn btn-outline btn-sm">Xem tất cả →</a>
        </div>
        <div class="grid-3">
          ${DATA.tasks.map((t) => `
            <a href="du-an.html#${esc(t.id)}" class="task-preview-card">
              <div>
                <div class="task-preview-num">${esc(t.shortLabel)} · ${esc(t.module)}</div>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.objective)}</p>
              </div>
              <div class="task-preview-footer">Xem chi tiết nhiệm vụ →</div>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  // ---------------- TRANG DỰ ÁN (du-an.html) ----------------
  function renderTaskDetails(task) {
    let specificHtml = "";

    // NV1: Cây thư mục & Quy tắc đặt tên
    if (task.folderTree) {
      specificHtml += `
        <div class="sub-block">
          <h4>Cấu trúc thư mục đã thiết kế</h4>
          <pre class="code-box">${esc(task.folderTree)}</pre>
        </div>
        <div class="sub-block">
          <h4>${esc(task.namingRuleTitle)}: <code class="inline-code">${esc(task.namingRulePattern)}</code></h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Thành phần</th><th>Ý nghĩa & lý do sử dụng</th></tr></thead>
              <tbody>
                ${task.namingRules.map((r) => `
                  <tr><td><code class="inline-code">${esc(r.part)}</code></td><td>${esc(r.meaning)}</td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="callout"><strong>Lý do thiết kế & hiểu biết tổ chức dữ liệu:</strong> ${esc(task.designRationale)}</div>
      `;
    }

    // NV2: Toán tử tìm kiếm & Bảng đánh giá
    if (task.operators) {
      specificHtml += `
        <div class="sub-block">
          <h4>Chiến lược, từ khóa và toán tử tìm kiếm</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cách tra cứu</th><th>Tác dụng</th><th>Từ khóa hoặc câu lệnh</th></tr></thead>
              <tbody>
                ${task.operators.map((o) => `
                  <tr>
                    <td><code class="inline-code">${esc(o.op)}</code></td>
                    <td>${esc(o.purpose)}</td>
                    <td>${esc(o.queryExample)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="sub-block">
          <h4>Bảng đánh giá nguồn tin học thuật</h4>
          <div class="table-wrap">
            <table>
              <thead><tr>${task.evaluationTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${task.evaluationTable.rows.map((row) => `
                  <tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="callout"><strong>Phân tích chiến lược tìm kiếm & đánh giá:</strong> ${esc(task.analysis)}</div>
      `;
    }

    // NV3: So sánh Prompt
    if (task.promptComparison) {
      const pc = task.promptComparison;
      specificHtml += `
        <div class="sub-block">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
            <h4 style="margin:0;">So sánh Prompt & Kết quả (${esc(pc.toolUsed)})</h4>
            <div class="prompt-tabs" data-prompt-switch>
              <button type="button" class="prompt-tab active" data-mode="compare">Song song</button>
              <button type="button" class="prompt-tab" data-mode="initial">Chỉ bản đầu</button>
              <button type="button" class="prompt-tab" data-mode="improved">Cải tiến & nâng cao</button>
            </div>
          </div>
          <div class="grid-2" id="prompt-grid">
            <div class="prompt-box" data-box="initial">
              <div class="prompt-label">Prompt ban đầu</div>
              <div class="prompt-text">${esc(pc.initialPrompt)}</div>
              <div class="prompt-result"><strong>Nhận xét đầu ra:</strong> ${esc(pc.initialOutputSummary)}</div>
            </div>
            <div class="prompt-box improved" data-box="improved">
              <div class="prompt-label">Prompt cải tiến & nâng cao</div>
              <div class="prompt-text">${esc(pc.improvedPrompt)}</div>
              <div class="prompt-result"><strong>Nhận xét đầu ra:</strong> ${esc(pc.improvedOutputSummary)}</div>
            </div>
          </div>
        </div>
        <div class="sub-block">
          <h4>Nguyên tắc Prompt Engineering đã áp dụng</h4>
          <div class="tag-list">
            ${pc.techniquesApplied.map((t) => `<span class="tag tag-accent">${esc(t)}</span>`).join("")}
          </div>
        </div>
        <div class="callout"><strong>Giải thích logic & cơ chế AI:</strong> ${esc(pc.mechanismAnalysis)}</div>
      `;
    }

    // NV4: Hợp tác trực tuyến
    if (task.collaboration) {
      const col = task.collaboration;
      specificHtml += `
        <div class="sub-block">
          <h4>Công cụ & Quy trình phối hợp (${esc(col.toolName)} · ${esc(col.teamSize)})</h4>
          <ul class="clean-list">
            ${col.workflowSteps.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </div>
        <div class="sub-block">
          <h4>Phân công & theo dõi tiến độ</h4>
          <div class="table-wrap">
            <table>
              <thead><tr>${col.rolesTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${col.rolesTable.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="callout"><strong>Tối ưu hóa làm việc nhóm:</strong> ${esc(col.optimizationAnalysis)}</div>
      `;
    }

    // NV5: Sáng tạo nội dung với AI
    if (task.creativeProduct) {
      const cp = task.creativeProduct;
      specificHtml += `
        <div class="sub-block">
          <div class="tag-list" style="margin-top:0;">
            <span class="tag tag-accent">Định dạng: ${esc(cp.format)}</span>
            <span class="tag tag-amber">Công cụ: ${esc(cp.toolsUsed)}</span>
          </div>
          ${cp.embedUrl ? `
            <div class="video-embed">
              <iframe src="${esc(cp.embedUrl)}" title="Video sản phẩm" allowfullscreen loading="lazy"></iframe>
            </div>
          ` : ""}
          ${cp.externalProductUrl ? `
            <div style="margin-top:0.75rem;">
              <a href="${esc(cp.externalProductUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🔗 ${esc(cp.externalProductLabel)}</a>
            </div>
          ` : ""}
        </div>
        <div class="sub-block">
          <h4>Quy trình sản xuất</h4>
          <ol class="clean-list">
            ${cp.productionSteps.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ol>
        </div>
        <div class="callout"><strong>Vai trò của AI & biên tập cá nhân:</strong> ${esc(cp.aiRoleReflection)}</div>
      `;
    }

    // NV6: AI có trách nhiệm
    if (task.principles) {
      specificHtml += `
        <div class="sub-block">
          <h4>Bộ nguyên tắc cá nhân (${task.principles.length} điều)</h4>
          <div class="grid-2" style="margin-top:0.6rem;">
            ${task.principles.map((pr, idx) => `
              <div class="principle-card">
                <div class="principle-num">${idx + 1}</div>
                <div>
                  <h5>${esc(pr.title)}</h5>
                  <p>${esc(pr.desc)}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="callout"><strong>Liên kết chính sách & giải pháp đạo đức AI:</strong> ${esc(task.policyLinkAndSolutions)}</div>
      `;
    }

    return specificHtml;
  }

  function renderProjectsPage() {
    document.title = `Dự án (6 Nhiệm vụ) | ${DATA.siteTitle}`;
    const root = document.getElementById("app-projects");
    if (!root) return;

    root.innerHTML = `
      <section class="page-banner">
        <span class="eyebrow">📂 Trang Dự án</span>
        <h1>6 Nhiệm vụ thực hành</h1>
        <p>Tổng hợp mục tiêu, quy trình thực hiện, sản phẩm cuối cùng và ảnh chụp minh chứng thật của từng bài tập từ Chương 1 đến Chương 6. Bấm vào ảnh để phóng to.</p>
        <div class="filter-bar" id="filter-bar">
          <button type="button" class="filter-pill active" data-filter="all">Tất cả (6)</button>
          ${DATA.tasks.map((t) => `
            <button type="button" class="filter-pill" data-filter="${esc(t.id)}">${esc(t.shortLabel)}: ${esc(t.title)}</button>
          `).join("")}
        </div>
      </section>

      <div id="tasks-container">
        ${DATA.tasks.map((task) => `
          <article class="task-card" id="${esc(task.id)}" data-task-id="${esc(task.id)}">
            <div class="task-card-header">
              <div>
                <div class="task-kicker">${esc(task.shortLabel)} · ${esc(task.module)}</div>
                <h2>${esc(task.title)}</h2>
                <div class="task-subtitle">${esc(task.subtitle)}</div>
              </div>
              <a href="#top" class="btn btn-outline btn-sm no-print">↑ Lên đầu</a>
            </div>
            <div class="sub-block" style="margin-top:0;">
              <h4>Mục tiêu bài tập</h4>
              <p>${esc(task.objective)}</p>
            </div>
            <div class="sub-block">
              <h4>Tóm tắt quá trình thực hiện</h4>
              <p>${esc(task.summary)}</p>
            </div>
            ${renderTaskDetails(task)}
            ${task.images && task.images.length ? `
              <div class="sub-block">
                <h4>Ảnh chụp minh chứng</h4>
                ${renderMediaGrid(task.images)}
              </div>
            ` : ""}
            ${renderAttachments(task.attachments)}
          </article>
        `).join("")}
      </div>

      <div class="page-nav-bottom">
        <a href="index.html" class="btn btn-outline">← Về Trang Giới thiệu</a>
        <a href="tong-ket.html" class="btn btn-primary">Sang Trang Tổng kết →</a>
      </div>
    `;

    // Bộ lọc nhiệm vụ
    const pills = root.querySelectorAll(".filter-pill");
    const cards = root.querySelectorAll(".task-card");
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const filter = pill.getAttribute("data-filter");
        cards.forEach((card) => {
          card.style.display = (filter === "all" || card.getAttribute("data-task-id") === filter) ? "block" : "none";
        });
      });
    });

    // Chuyển chế độ xem Prompt NV3
    const switchWrap = root.querySelector("[data-prompt-switch]");
    if (switchWrap) {
      const tabs = switchWrap.querySelectorAll(".prompt-tab");
      const grid = root.querySelector("#prompt-grid");
      const boxInit = root.querySelector("[data-box='initial']");
      const boxImp = root.querySelector("[data-box='improved']");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          tabs.forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          const mode = tab.getAttribute("data-mode");
          if (mode === "compare") {
            grid.style.gridTemplateColumns = "";
            boxInit.style.display = "block";
            boxImp.style.display = "block";
          } else if (mode === "initial") {
            grid.style.gridTemplateColumns = "1fr";
            boxInit.style.display = "block";
            boxImp.style.display = "none";
          } else {
            grid.style.gridTemplateColumns = "1fr";
            boxInit.style.display = "none";
            boxImp.style.display = "block";
          }
        });
      });
    }
    // Tự cuộn đúng vị trí khi bấm liên kết từ trang chủ (ví dụ du-an.html#nv-3)
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }

  // ---------------- TRANG TỔNG KẾT (tong-ket.html) ----------------
  function renderReflectionPage() {
    document.title = `Tổng kết & Đánh giá | ${DATA.siteTitle}`;
    const root = document.getElementById("app-reflection");
    if (!root) return;
    const r = DATA.reflection;

    root.innerHTML = `
      <section class="page-banner">
        <span class="eyebrow">🏁 Trang Tổng kết</span>
        <h1>Tổng kết & Đánh giá bản thân</h1>
        <p>Nhìn lại trải nghiệm thực hiện Digital Portfolio, những kiến thức/kỹ năng cốt lõi đã đúc kết, thách thức đã vượt qua và định hướng vận dụng lâu dài.</p>
      </section>

      <div class="grid-2">
        <article class="card">
          <h3>Trải nghiệm thực hiện dự án</h3>
          <p>${esc(r.overallExperience)}</p>
        </article>
        <article class="card">
          <h3>Điểm tâm đắc nhất</h3>
          <p>${esc(r.proudestMoment)}</p>
        </article>
      </div>

      <section class="section-block card">
        <h3>Kiến thức & kỹ năng quan trọng nhất đã học</h3>
        <ul class="clean-list">
          ${r.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join("")}
        </ul>
      </section>

      <section class="section-block card">
        <h3>Thách thức & bài học kinh nghiệm</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Thách thức gặp phải</th><th>Cách vượt qua & bài học rút ra</th></tr></thead>
            <tbody>
              ${r.challengesAndLessons.map((item) => `
                <tr><td>${esc(item.challenge)}</td><td>${esc(item.lesson)}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section-block card">
        <h3>Sự trưởng thành & định hướng áp dụng trong tương lai</h3>
        <p>${esc(r.futureGrowth)}</p>
      </section>

      <section class="section-block card no-print">
        <h3>Bảng tự rà soát theo Rubric (công cụ nội bộ để kiểm tra trước khi nộp)</h3>
        <p style="margin-bottom:0.75rem;">Chọn mức độ bạn tự đánh giá cho từng tiêu chí (Mức 1 = 25%, Mức 2 = 50%, Mức 3 = 75%, Mức 4 = 100% điểm tối đa) để ước lượng nhanh chất lượng bài làm.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>STT</th><th>Tiêu chí đánh giá</th><th>Điểm tối đa</th><th>Mức tự chọn</th><th>Điểm ước tính</th></tr></thead>
            <tbody id="rubric-body">
              ${DATA.rubricItems.map((item) => `
                <tr>
                  <td>${item.id}</td>
                  <td>${esc(item.name)}</td>
                  <td>${item.max}</td>
                  <td>
                    <select class="score-select" data-max="${item.max}" data-id="${item.id}">
                      <option value="">Chưa chọn</option>
                      <option value="0.25">Mức 1</option>
                      <option value="0.5">Mức 2</option>
                      <option value="0.75">Mức 3</option>
                      <option value="1">Mức 4</option>
                    </select>
                  </td>
                  <td id="est-${item.id}" style="font-family:var(--font-mono);font-weight:600;">—</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="score-summary">
          <span>Tổng điểm tự ước lượng theo Rubric</span>
          <span class="score-big" id="score-total">Chưa tự đánh giá</span>
        </div>
      </section>

      <div class="page-nav-bottom">
        <a href="du-an.html" class="btn btn-outline">← Quay lại 6 Nhiệm vụ</a>
        <a href="xuat-pdf.html" class="btn btn-primary">🖨️ Mở bản xuất PDF lưu trữ</a>
      </div>
    `;

    const selects = root.querySelectorAll(".score-select");
    function updateScore() {
      let total = 0;
      let complete = true;
      selects.forEach((sel) => {
        const max = parseFloat(sel.getAttribute("data-max"));
        const val = max * Number(sel.value);
        total += val;
        if (sel.value === "") complete = false;
        const cell = document.getElementById("est-" + sel.getAttribute("data-id"));
        if (cell) cell.textContent = sel.value === "" ? "—" : val.toFixed(2);
      });
      document.getElementById("score-total").textContent = complete ? `${total.toFixed(2)} / 10` : "Chưa tự đánh giá";
    }
    selects.forEach((sel) => sel.addEventListener("change", updateScore));
    updateScore();
  }

  // ---------------- TRANG XUẤT PDF (xuat-pdf.html) ----------------
  function renderPrintPage() {
    document.title = `Bản in PDF | ${DATA.siteTitle}`;
    const root = document.getElementById("app-print");
    if (!root) return;
    const p = DATA.profile;
    const r = DATA.reflection;

    root.innerHTML = `
      <div class="print-toolbar">
        <div>
          <strong>Bản tổng hợp khổ A4 (dùng để lưu PDF nộp kèm URL)</strong><br />
          <span style="font-size:0.86rem;color:var(--text-muted);">Mẹo: Khi hộp thoại in mở ra, chọn <em>Save as PDF</em> và bật tùy chọn <em>Background graphics</em>.</span>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <a href="index.html" class="btn btn-outline btn-sm">← Quay lại</a>
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-now">🖨️ In / Lưu PDF</button>
        </div>
      </div>

      <article class="print-doc">
        <div class="print-cover">
          <div style="font-size:0.88rem;font-weight:700;color:#0f766e;text-transform:uppercase;">${esc(DATA.courseName)}</div>
          <h1 style="margin:0.35rem 0 0.25rem;font-size:1.95rem;">BÁO CÁO DỰ ÁN CÁ NHÂN — DIGITAL PORTFOLIO</h1>
          <div style="font-size:0.95rem;color:#334155;">
            <strong>Sinh viên:</strong> ${esc(p.fullName)} ${p.studentId ? `(${esc(p.studentId)})` : ""}<br />
            <strong>Ngành / Trường:</strong> ${esc(p.major)} — ${esc(p.university)}<br />
            <strong>Học kỳ:</strong> ${esc(DATA.academicTerm)}
          </div>
        </div>

        <section class="print-section">
          <h2 style="color:#0f766e;margin:0 0 0.6rem;">I. Giới thiệu bản thân & Mục tiêu Portfolio</h2>
          <p>${esc(p.shortBio)}</p>
          <p><strong>Sở thích:</strong> ${p.interests.map(esc).join(" · ")}</p>
          <p><strong>Mục tiêu học tập & định hướng:</strong> ${esc(p.learningGoals)}</p>
          <p><strong>Mục tiêu của Portfolio:</strong> ${esc(p.portfolioPurpose)}</p>
        </section>

        <section class="print-section page-break">
          <h2 style="color:#0f766e;margin:0 0 0.85rem;">II. Hệ thống 6 nhiệm vụ thực hành</h2>
          ${DATA.tasks.map((t) => `
            <div class="print-task">
              <div style="font-family:var(--font-mono);font-size:0.8rem;color:#0f766e;font-weight:700;">${esc(t.shortLabel)} · ${esc(t.module)}</div>
              <h3 style="margin:0.2rem 0 0.45rem;">${esc(t.title)}</h3>
              <p><strong>Mục tiêu:</strong> ${esc(t.objective)}</p>
              <p><strong>Quy trình thực hiện:</strong> ${esc(t.summary)}</p>
              ${renderTaskDetails(t)}
              ${t.images && t.images.length ? `
                <div style="margin-top:0.75rem;">
                  <strong>Minh chứng hình ảnh:</strong>
                  ${renderMediaGrid(t.images)}
                </div>
              ` : ""}
              ${renderAttachments(t.attachments)}
            </div>
          `).join("")}
        </section>

        <section class="print-section page-break">
          <h2 style="color:#0f766e;margin:0 0 0.65rem;">III. Tổng kết & Đánh giá bản thân</h2>
          <p><strong>Trải nghiệm tổng thể:</strong> ${esc(r.overallExperience)}</p>
          <p><strong>Điểm tâm đắc nhất:</strong> ${esc(r.proudestMoment)}</p>
          <h4 style="margin:0.75rem 0 0.3rem;">Kiến thức & kỹ năng quan trọng nhất</h4>
          <ul>${r.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
          <h4 style="margin:0.75rem 0 0.3rem;">Thách thức & bài học kinh nghiệm</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Thách thức</th><th>Bài học rút ra</th></tr></thead>
              <tbody>${r.challengesAndLessons.map((c) => `<tr><td>${esc(c.challenge)}</td><td>${esc(c.lesson)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
          <p style="margin-top:0.85rem;"><strong>Sự trưởng thành & định hướng tương lai:</strong> ${esc(r.futureGrowth)}</p>
        </section>
      </article>
    `;

    document.getElementById("btn-print-now").addEventListener("click", () => window.print());
  }

  // Khởi chạy theo trang hiện tại
  const page = document.body.getAttribute("data-page");
  renderHeaderFooter(page);
  setupLightbox();
  if (page === "home") renderHomePage();
  if (page === "projects") renderProjectsPage();
  if (page === "reflection") renderReflectionPage();
  if (page === "print") renderPrintPage();
})();
