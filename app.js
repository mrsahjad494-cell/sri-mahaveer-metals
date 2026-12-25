/* =====================================================================
   Sri Mahaveer Metals — Interactive Application Logic
   IST live shop status · Premium design finish switcher · Searchable
   catalogue · Quote list tray · Lightbox modal · WhatsApp form builder
   ===================================================================== */

(function () {
  "use strict";

  const D = window.SMM_DATA || (typeof SMM_DATA !== "undefined" ? SMM_DATA : null);
  if (!D) return;

  const state = {
    activeDesignCat: "all",
    activeFinishId: "pvd-gold",
    activeCat: "all",
    activeFittingGroup: "all",
    searchQuery: "",
    modalDesignId: null,
    quoteItems: loadQuoteItems()
  };

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function waUrl(number, message) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function getFinish(id) {
    return D.finishes.find(f => f.id === id) || D.finishes[0];
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function loadQuoteItems() {
    try {
      const raw = localStorage.getItem("smm_quote_list");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveQuoteItems() {
    try {
      localStorage.setItem("smm_quote_list", JSON.stringify(state.quoteItems));
    } catch {}
  }

  function normSearch(s) {
    return String(s).toLowerCase().replace(/[×x*]/g, "x").replace(/\s+/g, " ").trim();
  }

  /* Clean CAD-style technical SVG illustrations for the 11 items
     whose original catalogue photos carried third-party watermarks. */
  const CAD_ICONS = {
    "l-base": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="26" y="54" width="68" height="18" rx="4"/><path d="M26 58h68" stroke="#d2b274" stroke-width="1.5"/><rect x="44" y="20" width="32" height="34" rx="2" stroke-dasharray="3 3"/><rect x="49" y="58" width="22" height="9" rx="1" stroke="#d2b274"/></svg>`,
    "sq-conceal-set": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="14" y="22" width="40" height="40" rx="5"/><rect x="25" y="33" width="18" height="18"/><rect x="66" y="22" width="40" height="40" rx="3" stroke="#d2b274"/><circle cx="74" cy="30" r="2.2" fill="#d2b274"/><circle cx="98" cy="30" r="2.2" fill="#d2b274"/><circle cx="74" cy="54" r="2.2" fill="#d2b274"/><circle cx="98" cy="54" r="2.2" fill="#d2b274"/></svg>`,
    "rv-round": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="22" y="32" width="34" height="24" rx="4"/><line x1="56" y1="44" x2="96" y2="44" stroke="#d2b274" stroke-width="3"/><circle cx="38" cy="44" r="6"/><line x1="88" y1="30" x2="88" y2="58" stroke-width="3"/></svg>`,
    "sq-stud": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="40" y="16" width="40" height="58" rx="3"/><rect x="40" y="28" width="40" height="8" fill="rgba(210,178,116,0.22)" stroke="#d2b274"/><line x1="40" y1="54" x2="80" y2="54"/><circle cx="60" cy="64" r="2.5" fill="#cfd6de"/></svg>`,
    "bend": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2.2"><path d="M26 70V46a24 24 0 0 1 24-24h44"/><path d="M44 70V48a8 8 0 0 1 8-8h42"/><ellipse cx="35" cy="70" rx="9" ry="3.5" stroke="#d2b274"/><ellipse cx="94" cy="31" rx="3.5" ry="9" stroke="#d2b274"/></svg>`,
    "fold-bend": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="18" y="36" width="36" height="22" rx="2"/><rect x="66" y="36" width="36" height="22" rx="2" stroke="#d2b274"/><circle cx="60" cy="47" r="10" fill="#141a21" stroke="#d2b274" stroke-width="2"/><circle cx="60" cy="47" r="3" fill="#cfd6de"/></svg>`,
    "l-jhula": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><path d="M28 66h46a8 8 0 0 0 8-8V24" stroke-width="3"/><line x1="20" y1="54" x2="20" y2="76" stroke="#d2b274" stroke-width="3"/><path d="M70 20h24" stroke="#d2b274" stroke-width="3"/></svg>`,
    "cross-jhula": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><line x1="22" y1="62" x2="98" y2="28" stroke-width="3"/><line x1="30" y1="24" x2="90" y2="66" stroke-width="2"/><ellipse cx="98" cy="28" rx="6" ry="12" transform="rotate(-24 98 28)" stroke="#d2b274"/></svg>`,
    "hockey-jhula": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><path d="M32 72V44c0-14 14-20 30-20h24" stroke-width="3.2"/><rect x="20" y="68" width="24" height="6" rx="2" fill="#d2b274" stroke="none"/><circle cx="88" cy="24" r="9" stroke="#d2b274"/></svg>`,
    "wall-jhula-2": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="20" y="20" width="8" height="44" rx="2" stroke="#d2b274"/><path d="M28 42h44a10 10 0 0 1 10 10v10" stroke-width="3"/><ellipse cx="82" cy="64" rx="14" ry="5" stroke="#d2b274"/></svg>`,
    "gate-supporter": `<svg viewBox="0 0 120 90" fill="none" stroke="#cfd6de" stroke-width="2"><rect x="18" y="34" width="84" height="10" rx="2"/><rect x="28" y="22" width="18" height="36" rx="6" stroke="#d2b274"/><rect x="74" y="22" width="18" height="36" rx="6" stroke="#d2b274"/><circle cx="37" cy="40" r="3" fill="#cfd6de"/><circle cx="83" cy="40" r="3" fill="#cfd6de"/></svg>`
  };

  /* ---------- Live Open / Closed Status (IST / Asia/Kolkata) ---------- */
  function updateLiveStatus() {
    const now = new Date();
    // Derive exact day/hour/minute in Asia/Kolkata regardless of user's device timezone
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const dayIdx = dayMap[map.weekday] ?? now.getDay();
    let hour = parseInt(map.hour, 10);
    if (hour === 24) hour = 0;
    const min = parseInt(map.minute, 10) || 0;
    const mins = hour * 60 + min;

    const todayRule = D.business.hours.find(h => h.day === dayIdx);
    const isOpen = todayRule && todayRule.open !== null && mins >= todayRule.open && mins < todayRule.close;

    let statusShort = "";
    let detailMsg = "";
    if (isOpen) {
      statusShort = "Open Now · Closes 8:00 pm IST";
      const left = todayRule.close - mins;
      const hrsLeft = Math.floor(left / 60);
      const minLeft = left % 60;
      detailMsg = left <= 60
        ? `Closing soon (${minLeft} min left · 8:00 pm IST)`
        : `Open today until 8:00 pm IST (${hrsLeft}h ${minLeft}m remaining)`;
    } else if (todayRule && todayRule.open !== null && mins < todayRule.open) {
      statusShort = "Closed · Opens today 10:30 am IST";
      detailMsg = "Opens today at 10:30 am – 8:00 pm IST";
    } else {
      // Find next open day
      const next = (dayIdx === 0 || (dayIdx === 6 && mins >= todayRule.close)) ? "Monday" : "tomorrow";
      statusShort = `Closed · Opens ${next} 10:30 am IST`;
      detailMsg = dayIdx === 0
        ? "Closed on Sunday · Opens Monday at 10:30 am IST"
        : `Closed for the day · Opens ${next} at 10:30 am IST`;
    }

    const topDot = document.getElementById("top-status-dot");
    const topTxt = document.getElementById("top-status-text");
    const drawerTxt = document.getElementById("drawer-status-text");
    const badge = document.getElementById("contact-status-badge");
    const detail = document.getElementById("contact-status-detail");

    if (topDot) topDot.className = "status-dot " + (isOpen ? "is-open" : "is-closed");
    if (topTxt) topTxt.textContent = statusShort;
    if (drawerTxt) drawerTxt.textContent = (isOpen ? "● " : "○ ") + statusShort;
    if (badge) {
      badge.textContent = isOpen ? "Open Now" : "Closed";
      badge.className = "live-status-badge" + (isOpen ? " is-open" : "");
    }
    if (detail) detail.textContent = detailMsg;

    // Render full weekly hours with today highlighted
    const hoursList = document.getElementById("hours-list");
    if (hoursList) {
      hoursList.innerHTML = D.business.hours.map(h => {
        const isToday = h.day === dayIdx;
        return `<li class="${isToday ? "today" : ""}"><span>${h.label}${isToday ? " (Today)" : ""}</span><span class="mono">${h.text}</span></li>`;
      }).join("");
    }
  }

  /* ---------- Premium Designs Section ---------- */
  function renderFinishSwatches() {
    const row = document.getElementById("global-finish-swatches");
    const active = getFinish(state.activeFinishId);
    const nameEl = document.getElementById("global-finish-name");
    const descEl = document.getElementById("global-finish-desc");
    const coatingBtn = document.getElementById("coating-wa-btn");

    if (nameEl) nameEl.textContent = active.name;
    if (descEl) descEl.textContent = active.desc;
    if (coatingBtn) {
      coatingBtn.href = waUrl(
        D.business.defaultWa,
        `Hi Sri Mahaveer Metals, I would like details and pricing for ${active.name} (${active.group}) finish on railings / gates.`
      );
    }

    if (!row) return;
    row.innerHTML = D.finishes.map(f => `
      <button class="swatch-btn ${f.id === state.activeFinishId ? "active" : ""}"
              type="button" role="radio" aria-checked="${f.id === state.activeFinishId}"
              data-finish-id="${f.id}" title="${esc(f.group + ": " + f.name)}">
        <span class="swatch-chip" style="background:${f.swatch}"></span>
        <span>${esc(f.short)}</span>
      </button>
    `).join("");

    row.querySelectorAll("[data-finish-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeFinishId = btn.dataset.finishId;
        renderFinishSwatches();
        renderDesigns();
      });
    });
  }

  function renderDesigns() {
    const grid = document.getElementById("design-grid");
    if (!grid) return;
    const finish = getFinish(state.activeFinishId);
    const list = state.activeDesignCat === "all"
      ? D.premiumDesigns
      : D.premiumDesigns.filter(d => d.category === state.activeDesignCat);

    grid.innerHTML = list.map(d => {
      const msg = `Hi Sri Mahaveer Metals, I am interested in "${d.title}" (${d.categoryLabel}) with ${finish.name} coating. Please share pricing and customisation options.`;
      return `
        <article class="design-card">
          <div class="design-media" data-open-modal="${d.id}" role="button" tabindex="0" aria-label="View details for ${esc(d.title)}">
            <picture>
              <source srcset="${d.webp}" type="image/webp">
              <img src="${d.image}" alt="${esc(d.alt)}" loading="lazy">
            </picture>
            <span class="design-cat-label">${esc(d.categoryLabel)}</span>
            <span class="design-zoom-hint" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
            </span>
          </div>
          <div class="design-body">
            <h3>${esc(d.title)}</h3>
            <p class="design-sub">${esc(d.subtitle)}</p>
            <div class="design-finish-pill">
              <span class="swatch-chip" style="width:14px;height:14px;background:${finish.swatch}"></span>
              <span>Finish: ${esc(finish.name)}</span>
            </div>
            <div class="design-actions">
              <a class="btn btn-wa btn-sm" href="${waUrl(D.business.defaultWa, msg)}" target="_blank" rel="noopener">WhatsApp Enquiry</a>
              <button class="btn btn-outline btn-sm" type="button" data-open-modal="${d.id}">Details</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-modal]").forEach(el => {
      el.addEventListener("click", () => openDesignModal(el.dataset.openModal));
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDesignModal(el.dataset.openModal);
          }
        });
      }
    });
  }

  function setupDesignFilters() {
    const bar = document.getElementById("design-filter-bar");
    if (!bar) return;
    bar.querySelectorAll("[data-design-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeDesignCat = btn.dataset.designCat;
        bar.querySelectorAll("[data-design-cat]").forEach(b => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });
        renderDesigns();
      });
    });
  }

  /* ---------- Design Detail Lightbox Modal ---------- */
  function openDesignModal(designId) {
    const design = D.premiumDesigns.find(d => d.id === designId);
    if (!design) return;
    state.modalDesignId = designId;
    const modal = document.getElementById("design-modal");
    const modalWebp = document.getElementById("modal-webp");
    if (modalWebp) modalWebp.srcset = design.webp || "";
    document.getElementById("modal-img").src = design.image;
    document.getElementById("modal-img").alt = design.alt;
    document.getElementById("modal-cat").textContent = design.categoryLabel;
    document.getElementById("modal-title").textContent = design.title;
    document.getElementById("modal-sub").textContent = design.subtitle;
    document.getElementById("modal-apps").textContent = design.applications;
    document.getElementById("modal-highlights").innerHTML = design.highlights.map(h => `<li>${esc(h)}</li>`).join("");
    updateModalFinishes(design);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateModalFinishes(design) {
    const wrap = document.getElementById("modal-swatches");
    const active = getFinish(state.activeFinishId);
    const list = D.finishes.filter(f => design.compatibleFinishes.includes(f.id));
    wrap.innerHTML = list.map(f => `
      <button class="swatch-btn ${f.id === state.activeFinishId ? "active" : ""}" type="button" data-modal-finish="${f.id}">
        <span class="swatch-chip" style="width:16px;height:16px;background:${f.swatch}"></span>
        <span>${esc(f.short)}</span>
      </button>
    `).join("");
    wrap.querySelectorAll("[data-modal-finish]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeFinishId = btn.dataset.modalFinish;
        renderFinishSwatches();
        renderDesigns();
        updateModalFinishes(design);
      });
    });
    const msg = `Hi Sri Mahaveer Metals, I'm interested in "${design.title}" (${design.categoryLabel}) finished in ${active.name}. Please share quotation, options and lead time.`;
    document.getElementById("modal-wa-sanjay").href = waUrl("919448709657", msg);
    document.getElementById("modal-wa-vighyath").href = waUrl("917760209657", msg);
  }

  function closeDesignModal() {
    const modal = document.getElementById("design-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.modalDesignId = null;
  }

  /* ---------- Fabrication Services ---------- */
  function renderFabrication() {
    const grid = document.getElementById("fab-services-grid");
    if (!grid) return;
    grid.innerHTML = D.fabricationServices.map((s, idx) => `
      <article class="fab-service-card reveal">
        <span class="fab-num">0${idx + 1} · ${esc(s.tag)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
        <a class="fab-link" href="${waUrl(D.business.defaultWa, `Hi Sri Mahaveer Metals, I want to enquire about ${s.title} fabrication work.`)}" target="_blank" rel="noopener">
          Enquire on WhatsApp →
        </a>
      </article>
    `).join("");
  }

  /* ---------- Searchable Product Catalogue ---------- */
  function renderCatFilters() {
    const catWrap = document.getElementById("cat-filter-pills");
    const subWrap = document.getElementById("fitting-sub-pills");
    if (catWrap) {
      catWrap.innerHTML = D.catalogueCategories.map(c => `
        <button class="pill-tab pill-tab-sm ${c.id === state.activeCat ? "active" : ""}" type="button" data-cat="${c.id}" role="tab" aria-selected="${c.id === state.activeCat}">${esc(c.label)}</button>
      `).join("");
      catWrap.querySelectorAll("[data-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeCat = btn.dataset.cat;
          if (state.activeCat !== "fittings") state.activeFittingGroup = "all";
          renderCatFilters();
          renderCatalogue();
        });
      });
    }
    const subContainer = document.getElementById("fitting-sub-wrap");
    if (subContainer) {
      const showSub = state.activeCat === "fittings" || state.activeCat === "all";
      subContainer.classList.toggle("visible", showSub && state.activeCat === "fittings");
    }
    if (subWrap) {
      subWrap.innerHTML = D.fittingGroups.map(g => `
        <button class="pill-tab pill-tab-sm ${g.id === state.activeFittingGroup ? "active" : ""}" type="button" data-fit-group="${g.id}">${esc(g.label)}</button>
      `).join("");
      subWrap.querySelectorAll("[data-fit-group]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeFittingGroup = btn.dataset.fitGroup;
          renderCatFilters();
          renderCatalogue();
        });
      });
    }
  }

  function isInQuote(key) {
    return state.quoteItems.some(i => i.key === key);
  }

  function toggleQuoteItem(productName, sizeLabel) {
    const key = `${productName}::${sizeLabel}`;
    const idx = state.quoteItems.findIndex(i => i.key === key);
    if (idx >= 0) {
      state.quoteItems.splice(idx, 1);
      showToast(`Removed ${productName}${sizeLabel !== "Enquiry" ? " (" + sizeLabel + ")" : ""}`);
    } else {
      state.quoteItems.push({ key, name: productName, size: sizeLabel });
      showToast(`Added to Quote List: ${productName}${sizeLabel !== "Enquiry" ? " (" + sizeLabel + ")" : ""}`);
    }
    saveQuoteItems();
    updateQuoteUI();
    renderCatalogue();
  }

  function updateQuoteUI() {
    const n = state.quoteItems.length;
    const c1 = document.getElementById("quote-count");
    const c2 = document.getElementById("quote-count-inline");
    if (c1) c1.textContent = String(n);
    if (c2) c2.textContent = String(n);

    const listEl = document.getElementById("quote-items-list");
    const sendBtn = document.getElementById("quote-send-wa");
    if (!listEl || !sendBtn) return;

    if (n === 0) {
      listEl.innerHTML = `<div style="padding:32px 12px;text-align:center;color:var(--muted);font-size:0.9rem">Your quote list is empty.<br><br>Click any size chip or “+ Add” button in the catalogue to collect sizes and send them together on WhatsApp.</div>`;
      sendBtn.href = waUrl(D.business.defaultWa, "Hi Sri Mahaveer Metals, I would like a quotation for stainless steel products.");
    } else {
      listEl.innerHTML = state.quoteItems.map((item, i) => `
        <div class="quote-item">
          <div>
            <strong>${esc(item.name)}</strong>
            <span>${esc(item.size)}</span>
          </div>
          <button class="quote-remove" type="button" data-rm-quote="${i}" aria-label="Remove item">×</button>
        </div>
      `).join("");
      listEl.querySelectorAll("[data-rm-quote]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.quoteItems.splice(parseInt(btn.dataset.rmQuote, 10), 1);
          saveQuoteItems();
          updateQuoteUI();
          renderCatalogue();
        });
      });
      const lines = state.quoteItems.map((it, idx) => `${idx + 1}. ${it.name}${it.size !== "Enquiry" ? ` — ${it.size}` : ""}`).join("\n");
      sendBtn.href = waUrl(D.business.defaultWa, `Hi Sri Mahaveer Metals, please share pricing & availability for:\n${lines}`);
    }
  }

  function renderChips(title, sizes) {
    if (!sizes || !sizes.length) return "";
    return `<div class="chips">${sizes.map(sz => {
      const active = isInQuote(`${title}::${sz}`);
      return `<button class="size-chip ${active ? "selected" : ""}" type="button" data-add-prod="${esc(title)}" data-add-size="${esc(sz)}" title="${active ? "Remove from quote list" : "Add to quote list"}">${esc(sz)}</button>`;
    }).join("")}</div>`;
  }

  function renderCatalogue() {
    const out = document.getElementById("catalogue-results");
    const countEl = document.getElementById("cat-result-count");
    const extraBar = document.getElementById("extra-fittings-bar");
    if (!out) return;

    const q = normSearch(state.searchQuery);
    const matchText = (hay) => !q || normSearch(hay).includes(q);

    // Filter core products (sections 1-7 & 9)
    const coreMatched = D.coreProducts.filter(item => {
      if (state.activeCat !== "all" && item.cat !== state.activeCat) return false;
      const hay = `${item.title} ${item.catName} ${item.unitNote || ""} ${item.note || ""} ${item.keywords || ""} ${item.sizes.join(" ")}`;
      return matchText(hay);
    });

    // Filter fittings (section 8)
    const fitMatched = (state.activeCat === "all" || state.activeCat === "fittings")
      ? D.fittings.filter(item => {
          if (state.activeFittingGroup !== "all" && item.group !== state.activeFittingGroup) return false;
          const grpObj = D.fittingGroups.find(g => g.id === item.group);
          const hay = `${item.title} fittings hardware ${grpObj ? grpObj.label : ""} ${item.note || ""} ${item.sizes.join(" ")}`;
          return matchText(hay);
        })
      : [];

    const total = coreMatched.length + fitMatched.length;
    if (countEl) {
      countEl.textContent = q
        ? `${total} match${total === 1 ? "" : "es"}`
        : `${total} product${total === 1 ? "" : "s"} shown`;
    }

    if (extraBar) {
      const showExtra = (state.activeCat === "all" || state.activeCat === "fittings") && (!q || matchText(D.extraFittingsTags.join(" ")));
      extraBar.style.display = showExtra ? "block" : "none";
    }

    if (total === 0) {
      out.innerHTML = `
        <div class="empty-state">
          <h4>No matching items found for “${esc(state.searchQuery)}”</h4>
          <p>We stock many more sizes and custom fittings beyond the online list. Reset filters or ask our team directly on WhatsApp.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-outline btn-sm" type="button" id="reset-cat-btn">Reset Search</button>
            <a class="btn btn-wa btn-sm" href="${waUrl(D.business.defaultWa, `Hi Sri Mahaveer Metals, do you have stock for: ${state.searchQuery}?`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        </div>`;
      const rst = document.getElementById("reset-cat-btn");
      if (rst) rst.addEventListener("click", () => {
        state.searchQuery = "";
        state.activeCat = "all";
        state.activeFittingGroup = "all";
        document.getElementById("cat-search").value = "";
        document.getElementById("cat-search-clear").classList.remove("visible");
        renderCatFilters();
        renderCatalogue();
      });
      return;
    }

    let html = "";

    // Group core products by catName
    if (coreMatched.length) {
      html += `<div class="catalogue-group-title"><h3>Stainless Steel Stock &amp; HPL Catalogue</h3><span>${coreMatched.length} item${coreMatched.length === 1 ? "" : "s"}</span></div>`;
      html += `<div class="catalogue-grid">${coreMatched.map(item => `
        <article class="cat-card">
          <div class="cat-media">
            <picture>
              <source srcset="${item.webp}" type="image/webp">
              <img src="${item.img}" alt="${esc(item.title)}" loading="lazy">
            </picture>
          </div>
          <div class="cat-body">
            <span class="cat-kicker">${esc(item.catName)}</span>
            <h4>${esc(item.title)}</h4>
            <p class="cat-note">${esc(item.note || item.unitNote || "")}</p>
            ${renderChips(item.title, item.sizes)}
            ${item.moreNote ? `<div class="more-note">${esc(item.moreNote)}</div>` : ""}
            <div class="cat-card-foot">
              <a class="mini-link" href="${waUrl(D.business.defaultWa, `I want to enquire about ${item.title}`)}" target="_blank" rel="noopener">WhatsApp →</a>
              <button class="mini-add-btn" type="button" data-add-prod="${esc(item.title)}" data-add-size="Enquiry">+ Add to List</button>
            </div>
          </div>
        </article>
      `).join("")}</div>`;
    }

    // Section 8 Fittings
    if (fitMatched.length) {
      html += `<div class="catalogue-group-title" id="fittings-heading"><h3>8. SS Fittings &amp; Architectural Hardware</h3><span>${fitMatched.length} item${fitMatched.length === 1 ? "" : "s"}</span></div>`;
      html += `<div class="catalogue-grid fittings-grid">${fitMatched.map(item => {
        const media = item.img
          ? `<div class="cat-media"><picture><source srcset="${item.webp}" type="image/webp"><img src="${item.img}" alt="${esc(item.title)}" loading="lazy"></picture></div>`
          : `<div class="cat-media cad-wrap">${CAD_ICONS[item.cad] || ""}<span class="cad-label">Technical Profile</span></div>`;
        const grpLabel = (D.fittingGroups.find(g => g.id === item.group) || {}).label || "SS Fitting";
        return `
          <article class="cat-card">
            ${media}
            <div class="cat-body">
              <span class="cat-kicker">${esc(grpLabel)}</span>
              <h4>${esc(item.title)}</h4>
              ${item.note ? `<p class="cat-note">${esc(item.note)}</p>` : ""}
              ${renderChips(item.title, item.sizes)}
              <div class="cat-card-foot">
                <a class="mini-link" href="${waUrl(D.business.defaultWa, `I want to enquire about ${item.title}`)}" target="_blank" rel="noopener">WhatsApp →</a>
                <button class="mini-add-btn" type="button" data-add-prod="${esc(item.title)}" data-add-size="Enquiry">+ Add</button>
              </div>
            </div>
          </article>
        `;
      }).join("")}</div>`;
    }

    out.innerHTML = html;

    out.querySelectorAll("[data-add-prod]").forEach(btn => {
      btn.addEventListener("click", () => toggleQuoteItem(btn.dataset.addProd, btn.dataset.addSize));
    });
  }

  function renderExtraFittings() {
    const wrap = document.getElementById("extra-fittings-tags");
    if (!wrap) return;
    wrap.innerHTML = D.extraFittingsTags.map(t => `<span class="tag-dark">${esc(t)}</span>`).join("");
  }

  /* ---------- HPL Sheets Section ---------- */
  function renderHPL() {
    const swatches = document.getElementById("hpl-swatch-grid");
    const feats = document.getElementById("hpl-features-list");
    const apps = document.getElementById("hpl-applications");
    const pack = document.getElementById("hpl-packing");

    if (swatches) {
      swatches.innerHTML = D.hpl.swatches.map(s => `
        <article class="hpl-swatch-card">
          <div class="swatch-img">
            <picture>
              <source srcset="${s.webp}" type="image/webp">
              <img src="${s.img}" alt="${esc(s.title)} HPL sheet design" loading="lazy">
            </picture>
          </div>
          <div class="hpl-swatch-meta">
            <b>${esc(s.title)}</b>
            <span>${esc(s.spec)}</span>
          </div>
        </article>
      `).join("");
    }
    if (feats) feats.innerHTML = D.hpl.features.map(f => `<div class="hpl-feat">${esc(f)}</div>`).join("");
    if (apps) apps.innerHTML = D.hpl.applications.map(a => `<li>${esc(a)}</li>`).join("");
    if (pack) pack.innerHTML = D.hpl.packing.map(p => `<li>${esc(p)}</li>`).join("");
  }

  /* ---------- Reviews ---------- */
  function renderReviews() {
    const grid = document.getElementById("reviews-grid");
    const fn = document.getElementById("reviews-footnote");
    if (grid) {
      grid.innerHTML = D.reviews.written.map(r => `
        <article class="review-card reveal">
          <div class="review-who">
            <span class="avatar" aria-hidden="true">${esc(r.initial)}</span>
            <div>
              <b>${esc(r.name)}</b>
              <small>${esc(r.time)}</small>
            </div>
          </div>
          <span class="stars stars-dark" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}</span>
          <p>“${esc(r.text)}”</p>
        </article>
      `).join("");
    }
    if (fn) fn.textContent = D.reviews.othersNote;
  }

  /* ---------- FAQ Accordion ---------- */
  function renderFAQ() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = D.faqs.map((item, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>
          <span>${esc(item.q)}</span>
          <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </summary>
        <div class="faq-answer">${esc(item.a)}</div>
      </details>
    `).join("");
  }

  /* ---------- Event Wiring ---------- */
  function setupEvents() {
    // Header scroll elevation
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });

    // Mobile drawer
    const mobDrawer = document.getElementById("mobile-drawer");
    const openMobBtn = document.getElementById("mobile-menu-open");
    const closeMob = () => {
      mobDrawer.classList.remove("open");
      mobDrawer.setAttribute("aria-hidden", "true");
      openMobBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    openMobBtn.addEventListener("click", () => {
      mobDrawer.classList.add("open");
      mobDrawer.setAttribute("aria-hidden", "false");
      openMobBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    });
    document.getElementById("mobile-menu-close").addEventListener("click", closeMob);
    document.getElementById("mobile-drawer-backdrop").addEventListener("click", closeMob);
    mobDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMob));

    // Quote tray drawer
    const quoteDrawer = document.getElementById("quote-drawer");
    const openQuote = () => {
      quoteDrawer.classList.add("open");
      quoteDrawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const closeQuote = () => {
      quoteDrawer.classList.remove("open");
      quoteDrawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    document.getElementById("quote-tray-btn").addEventListener("click", openQuote);
    document.getElementById("open-quote-inline").addEventListener("click", openQuote);
    document.getElementById("quote-drawer-close").addEventListener("click", closeQuote);
    document.getElementById("quote-drawer-backdrop").addEventListener("click", closeQuote);
    document.getElementById("quote-clear-btn").addEventListener("click", () => {
      state.quoteItems = [];
      saveQuoteItems();
      updateQuoteUI();
      renderCatalogue();
      showToast("Quote list cleared");
    });

    // Lightbox modal close
    document.getElementById("modal-close").addEventListener("click", closeDesignModal);
    document.getElementById("modal-backdrop").addEventListener("click", closeDesignModal);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        if (state.modalDesignId) closeDesignModal();
        if (mobDrawer.classList.contains("open")) closeMob();
        if (quoteDrawer.classList.contains("open")) closeQuote();
      }
    });

    // Catalogue live search
    const searchInput = document.getElementById("cat-search");
    const clearBtn = document.getElementById("cat-search-clear");
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearBtn.classList.toggle("visible", searchInput.value.length > 0);
      renderCatalogue();
    });
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearBtn.classList.remove("visible");
      searchInput.focus();
      renderCatalogue();
    });

    // Footer category jump links
    document.querySelectorAll("[data-jump-cat]").forEach(a => {
      a.addEventListener("click", () => {
        state.activeCat = a.dataset.jumpCat;
        state.activeFittingGroup = "all";
        renderCatFilters();
        renderCatalogue();
      });
    });

    // Copy GSTIN buttons
    document.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          showToast(`Copied GSTIN: ${val}`);
        } catch {
          showToast(`GSTIN: ${val}`);
        }
      });
    });

    // Quick WhatsApp enquiry form
    const form = document.getElementById("wa-enquiry-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("eq-name").value.trim();
        const recipient = document.getElementById("eq-recipient").value;
        const category = document.getElementById("eq-category").value;
        const finish = document.getElementById("eq-finish").value;
        const notes = document.getElementById("eq-notes").value.trim();
        const msg = [
          "Hi Sri Mahaveer Metals,",
          `Name: ${name || "Customer"}`,
          `Requirement: ${category}`,
          `Finish Preference: ${finish}`,
          notes ? `Details: ${notes}` : null,
          "Please share availability and quotation."
        ].filter(Boolean).join("\n");
        window.open(waUrl(recipient, msg), "_blank", "noopener");
      });
    }

    // Dynamic footer year
    const yr = document.getElementById("footer-year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  /* ---------- Reveal on Scroll ---------- */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);
    renderFinishSwatches();
    renderDesigns();
    setupDesignFilters();
    renderFabrication();
    renderCatFilters();
    renderCatalogue();
    renderExtraFittings();
    renderHPL();
    renderReviews();
    renderFAQ();
    updateQuoteUI();
    setupEvents();
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
