(() => {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TOP_VENUES = ["AAAI", "ICML", "NeurIPS", "ACM MM", "IROS", "IEEE TMM", "IEEE TIP", "EMNLP"];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateShort(iso) {
    if (!iso) return "";
    const parts = String(iso).split("-");
    if (parts.length < 2) return iso;
    const m = parseInt(parts[1], 10) - 1;
    return `${MONTHS[m] || ""} ${parts[0]}`.trim();
  }

  function photoLabel(p) {
    return (p && p.location && p.location.trim()) ? p.location.trim() : formatDateShort(p && p.date);
  }

  function photoAlt(p) {
    const loc = (p && p.location && p.location.trim()) ? p.location.trim() : "Photograph";
    const dt = formatDateShort(p && p.date);
    return dt ? `${loc} (${dt})` : loc;
  }

  function formatAuthors(authorsStr) {
    return escapeHtml(authorsStr).replace(/(Yixuan Yang\*?)/g, "<strong>$1</strong>");
  }

  function isTopVenue(venue) {
    return TOP_VENUES.some((v) => venue.includes(v));
  }

  /* ========================================================================
     Toast & Clipboard
     ======================================================================== */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2000);
  }

  async function copyText(text, toastMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(toastMsg || "Copied to clipboard");
    } catch {
      showToast("Copy unavailable");
    }
  }

  /* ========================================================================
     Theme Toggle + Live Clock + Global Copy Triggers
     ======================================================================== */
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("yy-theme-v2", theme); } catch {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("title", theme === "dark" ? "Switch to light mode (d)" : "Switch to dark mode (d)");
    });
  }

  function initGlobalChrome() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(current);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "d" || e.key === "D") {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
      }
    });

    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(DATA.profile.email, "Email copied"));
    });

    document.querySelector("[data-copy-post]")?.addEventListener("click", () => {
      copyText(location.origin + location.pathname, "Link copied");
    });

    document.querySelectorAll("[data-photo-total]").forEach((el) => {
      el.textContent = String(DATA.photos.length);
    });

    const clockEl = document.getElementById("footer-clock");
    if (clockEl) {
      const updateClock = () => {
        try {
          const str = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Shanghai",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
          }).format(new Date());
          clockEl.textContent = `shanghai ${str}`;
        } catch {
          clockEl.textContent = "";
        }
      };
      updateClock();
      setInterval(updateClock, 1000);
    }
  }

  /* ========================================================================
     Clean Minimalist Technical SVGs for Earlier Papers Without Preprint Figures
     ======================================================================== */
  function renderSchematicSvg(kind) {
    if (kind === "pedestrian") {
      return `
        <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Conditional diffusion trajectory schematic">
          <g stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 4">
            <line x1="20" y1="40" x2="340" y2="40"/><line x1="20" y1="100" x2="340" y2="100"/><line x1="20" y1="160" x2="340" y2="160"/>
            <line x1="140" y1="20" x2="140" y2="180"/>
          </g>
          <path d="M36 132 Q88 124 140 102" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M140 102 C190 80 245 50 318 44" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.4" stroke-dasharray="4 4"/>
          <path d="M140 102 C195 88 250 78 324 76" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.6"/>
          <path d="M140 102 C198 102 256 108 320 118" stroke="currentColor" stroke-opacity="0.92" stroke-width="2"/>
          <path d="M140 102 C192 122 246 144 312 158" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4" stroke-dasharray="4 4"/>
          <circle cx="36" cy="132" r="3.5" fill="currentColor" fill-opacity="0.5"/>
          <circle cx="88" cy="120" r="3.5" fill="currentColor" fill-opacity="0.7"/>
          <circle cx="140" cy="102" r="5" fill="currentColor"/>
          <circle cx="320" cy="118" r="3.5" fill="currentColor"/>
          <circle cx="324" cy="76" r="3" fill="currentColor" fill-opacity="0.65"/>
          <text x="26" y="182" fill="currentColor" fill-opacity="0.5" font-family="monospace" font-size="10">OBSERVED t-k..t</text>
          <text x="200" y="182" fill="currentColor" fill-opacity="0.5" font-family="monospace" font-size="10">DIFFUSION FORECAST t+1..T</text>
        </svg>`;
    }
    if (kind === "origin") {
      return `
        <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hexagonal spatial graph schematic">
          <g stroke="currentColor" stroke-opacity="0.22" stroke-width="1.1">
            <polygon points="95,55 118,42 141,55 141,81 118,94 95,81"/>
            <polygon points="141,55 164,42 187,55 187,81 164,94 141,81"/>
            <polygon points="187,55 210,42 233,55 233,81 210,94 187,81"/>
            <polygon points="118,94 141,81 164,94 164,120 141,133 118,120"/>
            <polygon points="164,94 187,81 210,94 210,120 187,133 164,120"/>
            <polygon points="210,94 233,81 256,94 256,120 233,133 210,120"/>
            <polygon points="141,133 164,120 187,133 187,159 164,172 141,159"/>
            <polygon points="187,133 210,120 233,133 233,159 210,172 187,159"/>
          </g>
          <polygon points="118,94 141,81 164,94 164,120 141,133 118,120" fill="currentColor" fill-opacity="0.08"/>
          <polygon points="210,94 233,81 256,94 256,120 233,133 210,120" fill="currentColor" fill-opacity="0.1"/>
          <polygon points="187,55 210,42 233,55 233,81 210,94 187,81" fill="currentColor" fill-opacity="0.07"/>
          <path d="M141 107 Q187 72 233 107" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M141 107 Q175 68 210 68" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.4" stroke-dasharray="3 3"/>
          <path d="M210 68 Q228 84 233 107" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
          <circle cx="141" cy="107" r="4.5" fill="currentColor"/>
          <circle cx="210" cy="68" r="3.8" fill="currentColor" fill-opacity="0.75"/>
          <circle cx="233" cy="107" r="4.5" fill="currentColor"/>
          <text x="108" y="188" fill="currentColor" fill-opacity="0.5" font-family="monospace" font-size="10">HEXAGONAL OD FLOW GRAPH</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Shallow ResNet feature enhancement schematic">
        <rect x="34" y="64" width="44" height="62" rx="5" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
        <rect x="106" y="56" width="32" height="78" rx="5" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.06"/>
        <rect x="156" y="64" width="32" height="62" rx="5" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.09"/>
        <rect x="206" y="72" width="32" height="46" rx="5" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.12"/>
        <path d="M78 95 H106 M138 95 H156 M188 95 H206 M238 95 H270" stroke="currentColor" stroke-width="1.5"/>
        <path d="M92 95 V38 H254 V95" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="254" cy="95" r="7" fill="var(--bg-subtle)" stroke="currentColor" stroke-width="1.5"/>
        <path d="M251 95 H257 M254 92 V98" stroke="currentColor" stroke-width="1.3"/>
        <rect x="274" y="72" width="52" height="46" rx="5" stroke="currentColor" stroke-width="1.6"/>
        <line x1="286" y1="106" x2="286" y2="92" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="296" y1="106" x2="296" y2="84" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="306" y1="106" x2="306" y2="96" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="316" y1="106" x2="316" y2="88" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <text x="92" y="176" fill="currentColor" fill-opacity="0.5" font-family="monospace" font-size="10">RESIDUAL ENHANCEMENT · PM ESTIMATE</text>
      </svg>`;
  }

  /* ========================================================================
     Research Card / Media Modal Helpers
     ======================================================================== */
  function buildMediaMarkup(pub) {
    const zoomIcon = `<span class="media-zoom-hint" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg></span>`;

    if (pub.mediaType === "video") {
      return `
        <div class="pub-media is-fullbleed" data-inspect-pub="${pub.id}" role="button" tabindex="0" aria-label="Inspect demo video for ${escapeHtml(pub.name)}">
          <video src="${pub.media}" poster="${pub.poster}" muted loop playsinline preload="none"></video>
          <span class="media-pill"><span class="play-dot"></span>demo</span>
          ${zoomIcon}
        </div>`;
    }
    if (pub.mediaType === "schematic") {
      return `
        <div class="pub-media is-schematic" aria-label="Schematic diagram for ${escapeHtml(pub.name)}">
          ${renderSchematicSvg(pub.schematic)}
        </div>`;
    }
    const cls = pub.darkMedia ? "is-fullbleed" : "is-diagram";
    return `
      <div class="pub-media ${cls}" data-inspect-pub="${pub.id}" role="button" tabindex="0" aria-label="Inspect figure for ${escapeHtml(pub.name)}">
        <img src="${pub.media}" alt="${escapeHtml(pub.name)} figure" loading="lazy" decoding="async">
        ${zoomIcon}
      </div>`;
  }

  function buildPubCard(pub, compact) {
    const primaryUrl = (pub.links[0] && pub.links[0].url) || "#";
    const venueCls = isTopVenue(pub.venue) ? "venue-pill is-top" : "venue-pill";
    const linksHtml = pub.links
      .map((l) => `<a class="mini-chip" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`)
      .join("");
    const bibBtn = `<button type="button" class="mini-chip" data-copy-bib="${pub.id}" title="Copy BibTeX">BibTeX</button>`;
    const tagsHtml = !compact && pub.tags
      ? `<div class="pub-tags">${pub.tags.map((t) => `<span class="tag-badge">${escapeHtml(t)}</span>`).join("")}</div>`
      : "";

    return `
      <article class="pub-card" id="${pub.id}">
        ${buildMediaMarkup(pub)}
        <div class="pub-body">
          <div class="pub-meta-row">
            <span class="${venueCls}">${escapeHtml(pub.venue)}</span>
            <span class="pub-topic-label">${escapeHtml(pub.topic)}</span>
          </div>
          <h3 class="pub-title"><a href="${primaryUrl}" target="_blank" rel="noopener">${escapeHtml(compact ? pub.name : pub.title)}</a></h3>
          ${compact ? "" : `<p class="pub-authors">${formatAuthors(pub.authors)}</p>`}
          <p class="pub-summary">${escapeHtml(pub.summary)}</p>
          ${tagsHtml}
          <div class="pub-footer">
            <div class="pub-links">${linksHtml}</div>
            ${compact ? "" : bibBtn}
          </div>
        </div>
      </article>`;
  }

  function buildPubRow(pub) {
    const primaryUrl = (pub.links[0] && pub.links[0].url) || "#";
    const venueCls = isTopVenue(pub.venue) ? "venue-pill is-top" : "venue-pill";
    const linksHtml = pub.links
      .map((l) => `<a class="mini-chip" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`)
      .join("");
    return `
      <article class="pub-row" id="${pub.id}">
        ${buildMediaMarkup(pub)}
        <div class="pub-row-body">
          <div class="pub-meta-row">
            <span class="${venueCls}">${escapeHtml(pub.venue)}</span>
            <span class="pub-topic-label">${escapeHtml(pub.topic)}</span>
          </div>
          <h3 class="pub-title"><a href="${primaryUrl}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a></h3>
          <p class="pub-authors">${formatAuthors(pub.authors)}</p>
          <p class="pub-summary">${escapeHtml(pub.summary)}</p>
          <div class="pub-links">
            ${linksHtml}
            <button type="button" class="mini-chip" data-copy-bib="${pub.id}">BibTeX</button>
          </div>
        </div>
      </article>`;
  }

  function wirePubInteractions(container) {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    container.querySelectorAll(".pub-card, .pub-row").forEach((card) => {
      const video = card.querySelector("video");
      if (!video || reduceMotion) return;
      card.addEventListener("mouseenter", () => {
        video.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        video.pause();
      });
    });

    container.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const pub = DATA.publications.find((p) => p.id === btn.dataset.copyBib);
        if (pub && pub.bibtex) copyText(pub.bibtex, `BibTeX copied (${pub.name})`);
      });
    });

    container.querySelectorAll("[data-inspect-pub]").forEach((el) => {
      const open = () => {
        const pub = DATA.publications.find((p) => p.id === el.dataset.inspectPub);
        if (pub) openMediaModal(pub);
      };
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  /* Media Modal for Research Figures / Videos */
  function openMediaModal(pub) {
    let modal = document.getElementById("media-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "media-modal";
      modal.className = "media-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `
        <div class="media-modal-box">
          <div class="media-modal-head">
            <h3 class="media-modal-title" id="mm-title"></h3>
            <button type="button" class="icon-btn" id="mm-close" aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="media-modal-content" id="mm-content"></div>
        </div>`;
      document.body.appendChild(modal);

      const closeModal = () => {
        const vid = modal.querySelector("video");
        if (vid) vid.pause();
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
      };
      modal.querySelector("#mm-close").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
      });
    }

    modal.querySelector("#mm-title").textContent = `${pub.name} · ${pub.venue}`;
    const content = modal.querySelector("#mm-content");
    if (pub.mediaType === "video") {
      content.innerHTML = `<video src="${pub.media}" poster="${pub.poster}" controls autoplay loop muted playsinline></video>`;
    } else {
      content.innerHTML = `<img src="${pub.media}" alt="${escapeHtml(pub.title)}">`;
    }
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  /* ========================================================================
     Cinema Darkroom Lightbox (Shared between Home Bento & Photography Page)
     ======================================================================== */
  let lbPhotos = [];
  let lbIndex = 0;
  let lbZoomed = false;

  function ensureLightbox() {
    let lb = document.getElementById("photo-lightbox");
    if (lb) return lb;

    lb = document.createElement("div");
    lb.id = "photo-lightbox";
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Photograph viewer");
    lb.innerHTML = `
      <div class="lb-top">
        <div class="lb-info">
          <span class="lb-counter" id="lb-counter"></span>
          <span class="lb-title" id="lb-title"></span>
          <span class="lb-date" id="lb-date"></span>
        </div>
        <div class="lb-actions">
          <button type="button" class="lb-btn" id="lb-zoom" title="Toggle 1:1 zoom">1:1</button>
          <button type="button" class="lb-btn" id="lb-close" aria-label="Close lightbox">Esc ✕</button>
        </div>
      </div>
      <div class="lb-stage" id="lb-stage">
        <button type="button" class="lb-nav lb-prev" id="lb-prev" aria-label="Previous photo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <img class="lb-img" id="lb-img" alt="">
        <button type="button" class="lb-nav lb-next" id="lb-next" aria-label="Next photo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      <div class="lb-strip" id="lb-strip" aria-label="Photo filmstrip"></div>
    `;
    document.body.appendChild(lb);

    const close = () => {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      lbZoomed = false;
      lb.querySelector("#lb-stage").classList.remove("is-zoomed");
      if (location.hash && document.body.dataset.page === "photography") {
        history.replaceState(null, "", location.pathname + location.search);
      }
    };

    const toggleZoom = () => {
      lbZoomed = !lbZoomed;
      lb.querySelector("#lb-stage").classList.toggle("is-zoomed", lbZoomed);
      lb.querySelector("#lb-zoom").textContent = lbZoomed ? "Fit" : "1:1";
    };

    lb.querySelector("#lb-close").addEventListener("click", close);
    lb.querySelector("#lb-zoom").addEventListener("click", toggleZoom);
    lb.querySelector("#lb-img").addEventListener("click", toggleZoom);
    lb.querySelector("#lb-prev").addEventListener("click", () => showLightboxIndex(lbIndex - 1));
    lb.querySelector("#lb-next").addEventListener("click", () => showLightboxIndex(lbIndex + 1));

    lb.querySelector("#lb-stage").addEventListener("click", (e) => {
      if (e.target.id === "lb-stage") close();
    });

    // Touch swipe support
    let touchStartX = 0;
    lb.querySelector("#lb-stage").addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lb.querySelector("#lb-stage").addEventListener("touchend", (e) => {
      if (lbZoomed) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        showLightboxIndex(dx < 0 ? lbIndex + 1 : lbIndex - 1);
      }
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") showLightboxIndex(lbIndex + 1);
      else if (e.key === "ArrowLeft") showLightboxIndex(lbIndex - 1);
    });

    return lb;
  }

  function showLightboxIndex(idx) {
    if (!lbPhotos.length) return;
    lbIndex = (idx + lbPhotos.length) % lbPhotos.length;
    const p = lbPhotos[lbIndex];
    const lb = ensureLightbox();

    lbZoomed = false;
    lb.querySelector("#lb-stage").classList.remove("is-zoomed");
    lb.querySelector("#lb-zoom").textContent = "1:1";

    lb.querySelector("#lb-counter").textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbPhotos.length).padStart(2, "0")}`;
    lb.querySelector("#lb-title").textContent = photoLabel(p);
    lb.querySelector("#lb-date").textContent = p.location ? formatDateShort(p.date) : "";

    const img = lb.querySelector("#lb-img");
    img.src = `assets/photos/${p.slug}-3200.webp`;
    img.alt = photoAlt(p);

    // Preload neighbors
    const prevP = lbPhotos[(lbIndex - 1 + lbPhotos.length) % lbPhotos.length];
    const nextP = lbPhotos[(lbIndex + 1) % lbPhotos.length];
    [prevP, nextP].forEach((np) => {
      const preload = new Image();
      preload.src = `assets/photos/${np.slug}-3200.webp`;
    });

    // Update strip active state
    const thumbs = lb.querySelectorAll(".lb-thumb");
    thumbs.forEach((t, i) => t.classList.toggle("is-active", i === lbIndex));
    if (thumbs[lbIndex]) {
      thumbs[lbIndex].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    if (document.body.dataset.page === "photography") {
      history.replaceState(null, "", `#${p.slug}`);
    }
  }

  function openLightbox(photoList, startSlug) {
    lbPhotos = photoList;
    const lb = ensureLightbox();
    const strip = lb.querySelector("#lb-strip");
    strip.innerHTML = photoList
      .map((p, i) => `<button type="button" class="lb-thumb" data-lb-idx="${i}" aria-label="${escapeHtml(photoAlt(p))}"><img src="assets/photos/${p.slug}-460.webp" alt="" loading="lazy"></button>`)
      .join("");
    strip.querySelectorAll(".lb-thumb").forEach((btn) => {
      btn.addEventListener("click", () => showLightboxIndex(parseInt(btn.dataset.lbIdx, 10)));
    });

    const startIndex = Math.max(0, photoList.findIndex((p) => p.slug === startSlug));
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    showLightboxIndex(startIndex);
  }

  /* ========================================================================
     Home Page Initialization (Proposal A + No-Repeat Diverse Random Roll)
     ======================================================================== */
  function cryptoRandomFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
    return Math.random();
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(cryptoRandomFloat() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function initHomePage() {
    // 1. Editorial 3:2 Exhibition Plate with Persistent No-Repeat + Location-Diverse 5-Photo Deck
    const plateEl = document.getElementById("hero-plate");
    const slotsEl = document.getElementById("hero-plate-slots");
    const titleEl = document.getElementById("hero-plate-title");
    const dateEl = document.getElementById("hero-plate-date");
    const rollBtn = document.getElementById("hero-roll-btn");

    if (plateEl && slotsEl) {
      // Include high-res photographs (landscape, portrait, and panoramic), skipping low-res full-bleed landscapes
      const allPool = DATA.photos.filter((p) => !(p.width / p.height >= 1.15 && p.width < 900));
      const bySlug = new Map(allPool.map((p) => [p.slug, p]));
      const ROLL_COUNT = 5;
      const DECK_KEY = "yy-hero-deck-v3";
      const LAST_KEY = "yy-hero-last-v3";
      let rolled = [];
      let activeIdx = 0;
      let paused = false;

      function getFormatKind(p) {
        const r = p.width / p.height;
        if (r < 1.15) return "portrait";
        if (r >= 2.3) return "panorama";
        return "landscape";
      }

      function loadSlugs(key) {
        try {
          const parsed = JSON.parse(sessionStorage.getItem(key) || "[]");
          return Array.isArray(parsed) ? parsed.filter((s) => bySlug.has(s)) : [];
        } catch {
          return [];
        }
      }

      function saveSlugs(key, slugs) {
        try { sessionStorage.setItem(key, JSON.stringify(slugs)); } catch {}
      }

      function dealHand() {
        let deck = loadSlugs(DECK_KEY);
        const lastHand = new Set(loadSlugs(LAST_KEY));

        const refillDeck = (excludeSet) => {
          const allSlugs = allPool.map((p) => p.slug);
          const fresh = shuffleArray(allSlugs.filter((s) => !excludeSet.has(s)));
          const deferred = shuffleArray(allSlugs.filter((s) => excludeSet.has(s)));
          return fresh.concat(deferred);
        };

        if (deck.length < ROLL_COUNT) {
          const carry = new Set([...deck, ...lastHand]);
          deck = deck.concat(refillDeck(carry).filter((s) => !deck.includes(s)));
        }

        // Deal 5 cards preferring distinct locations so one city never clumps in a single roll
        const hand = [];
        const usedLocations = new Set();
        const usedSlugs = new Set();

        const takeFromDeck = (requireDistinctLocation) => {
          for (let i = 0; i < deck.length && hand.length < ROLL_COUNT; i++) {
            const slug = deck[i];
            if (usedSlugs.has(slug)) continue;
            const photo = bySlug.get(slug);
            const locKey = (photo.location || photo.slug).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
            if (requireDistinctLocation && usedLocations.has(locKey)) continue;
            hand.push(photo);
            usedSlugs.add(slug);
            usedLocations.add(locKey);
            deck.splice(i, 1);
            i--;
          }
        };

        takeFromDeck(true);
        if (hand.length < ROLL_COUNT) takeFromDeck(false);

        saveSlugs(DECK_KEY, deck);
        saveSlugs(LAST_KEY, hand.map((p) => p.slug));
        return hand;
      }

      function renderRoll(hand, animateToast) {
        rolled = hand;
        activeIdx = 0;

        // Replace slide wrappers while preserving the hover hint span
        plateEl.querySelectorAll(".hero-slide-wrap").forEach((el) => el.remove());
        const slidesHtml = rolled
          .map((p, i) => {
            const kind = getFormatKind(p);
            const isMatted = kind !== "landscape";
            const cls = isMatted ? "is-matted" : "is-landscape";
            const tag = kind === "panorama" ? `<span class="hero-format-tag">Panorama</span>` : kind === "portrait" ? `<span class="hero-format-tag">Portrait</span>` : "";
            return `
              <div class="hero-slide-wrap ${cls} ${i === 0 ? "is-active" : ""}">
                ${tag}
                <img class="hero-slide-img" src="assets/photos/${p.slug}-3200.webp" alt="${escapeHtml(photoAlt(p))}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
              </div>`;
          })
          .join("");
        plateEl.insertAdjacentHTML("afterbegin", slidesHtml);

        slotsEl.innerHTML = rolled
          .map(
            (p, i) =>
              `<button type="button" class="plate-slot ${i === 0 ? "is-active" : ""}" data-slot-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" title="${escapeHtml(photoAlt(p))}">${String(i + 1).padStart(2, "0")}</button>`
          )
          .join("");

        slotsEl.querySelectorAll(".plate-slot").forEach((btn) => {
          const idx = parseInt(btn.dataset.slotIdx, 10);
          btn.addEventListener("click", () => showSlide(idx));
          btn.addEventListener("mouseenter", () => showSlide(idx));
        });

        updateCaption();
        if (animateToast) {
          showToast(`Rolled 5 frames · ${photoLabel(rolled[0])}`);
        }
      }

      function updateCaption() {
        const p = rolled[activeIdx];
        if (!p) return;
        if (titleEl) titleEl.textContent = photoLabel(p);
        if (dateEl) dateEl.textContent = p.location ? formatDateShort(p.date) : "";
      }

      function showSlide(idx) {
        if (!rolled.length) return;
        activeIdx = (idx + rolled.length) % rolled.length;
        plateEl.querySelectorAll(".hero-slide-wrap").forEach((s, i) => s.classList.toggle("is-active", i === activeIdx));
        slotsEl.querySelectorAll(".plate-slot").forEach((b, i) => {
          const active = i === activeIdx;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        updateCaption();
      }

      function triggerRoll() {
        if (rollBtn) {
          rollBtn.classList.remove("is-rolling");
          void rollBtn.offsetWidth;
          rollBtn.classList.add("is-rolling");
          setTimeout(() => rollBtn.classList.remove("is-rolling"), 480);
        }
        renderRoll(dealHand(), true);
      }

      renderRoll(dealHand(), false);

      plateEl.addEventListener("mouseenter", () => { paused = true; });
      plateEl.addEventListener("mouseleave", () => { paused = false; });
      slotsEl.addEventListener("mouseenter", () => { paused = true; });
      slotsEl.addEventListener("mouseleave", () => { paused = false; });

      plateEl.addEventListener("click", () => {
        if (rolled[activeIdx]) openLightbox(DATA.photos, rolled[activeIdx].slug);
      });
      plateEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (rolled[activeIdx]) openLightbox(DATA.photos, rolled[activeIdx].slug);
        }
      });

      if (rollBtn) rollBtn.addEventListener("click", triggerRoll);

      // Keyboard shortcut 'r' to roll a new set of 5 photographs
      document.addEventListener("keydown", (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        const lb = document.getElementById("photo-lightbox");
        if (lb && lb.classList.contains("is-open")) return;
        if (e.key === "r" || e.key === "R") triggerRoll();
      });

      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduceMotion) {
        setInterval(() => {
          const lb = document.getElementById("photo-lightbox");
          if (!paused && !(lb && lb.classList.contains("is-open"))) {
            showSlide(activeIdx + 1);
          }
        }, 5500);
      }
    }

    // 2. News List
    const newsEl = document.getElementById("home-news-list");
    const newsToggle = document.getElementById("news-toggle-btn");
    if (newsEl) {
      newsEl.innerHTML = DATA.news
        .map(
          (item) => `
          <li class="news-item ${item.earlier ? "is-earlier" : ""}">
            <span class="news-date">${escapeHtml(item.date)}</span>
            <div class="news-body">
              <span class="news-badge">${escapeHtml(item.badge)}</span>
              <a class="news-link" href="${item.href}" ${item.external ? 'target="_blank" rel="noopener"' : ""}>${escapeHtml(item.text)}</a>
            </div>
          </li>`
        )
        .join("");

      if (newsToggle) {
        const earlierCount = DATA.news.filter((n) => n.earlier).length;
        newsToggle.textContent = `Show earlier (${earlierCount}) ↓`;
        newsToggle.addEventListener("click", () => {
          const expanded = newsEl.classList.toggle("show-all");
          newsToggle.textContent = expanded ? "Show less ↑" : `Show earlier (${earlierCount}) ↓`;
        });
      }
    }

    // 3. Selected Research Cards (6 Featured)
    const researchGrid = document.getElementById("home-research-grid");
    if (researchGrid) {
      const featured = DATA.publications.filter((p) => p.featured);
      researchGrid.innerHTML = featured.map((p) => buildPubCard(p, true)).join("");
      wirePubInteractions(researchGrid);
    }

    // 4. Panoramic Feature Button -> Cinema Lightbox (synced dynamically with photos-data.js)
    const panoBtn = document.getElementById("home-pano-btn");
    if (panoBtn) {
      const panoPhoto = DATA.photos.find((p) => p.slug === "new-18") || DATA.photos.find((p) => p.slug === "across-the-lake") || DATA.photos[0];
      if (panoPhoto) {
        const img = panoBtn.querySelector("img");
        const t = panoBtn.querySelector(".pano-feature-title");
        const m = panoBtn.querySelector(".pano-feature-meta");
        if (img) {
          img.src = `assets/photos/${panoPhoto.slug}-3200.webp`;
          img.alt = photoAlt(panoPhoto);
        }
        if (t) t.textContent = photoLabel(panoPhoto);
        if (m) m.textContent = `Panorama · ${formatDateShort(panoPhoto.date)} · click to inspect`;
        panoBtn.addEventListener("click", () => openLightbox(DATA.photos, panoPhoto.slug));
      }
    }

    // Sync dynamic total photo counts
    const total = DATA.photos.length;
    document.querySelectorAll("[data-photo-total]").forEach((el) => {
      el.textContent = String(total);
    });
  }

  /* ========================================================================
     Research Page Initialization
     ======================================================================== */
  function initResearchPage() {
    const filterBar = document.getElementById("research-filters");
    const container = document.getElementById("research-container");
    const searchInput = document.getElementById("research-search");
    const countEl = document.getElementById("research-count");
    const viewButtons = document.querySelectorAll("[data-research-view]");
    if (!filterBar || !container) return;

    const topics = ["All", "Scene Generation", "Robotics & Dynamics", "Vision & Learning"];
    let activeTopic = "All";
    let query = "";
    let viewMode = "cards";

    // Build pills
    filterBar.innerHTML = topics
      .map((t) => {
        const n = t === "All" ? DATA.publications.length : DATA.publications.filter((p) => p.topic === t).length;
        return `<button type="button" class="filter-pill ${t === "All" ? "is-active" : ""}" data-topic="${escapeHtml(t)}">${escapeHtml(t)}<span class="count">${n}</span></button>`;
      })
      .join("");

    const render = () => {
      const q = query.trim().toLowerCase();
      const items = DATA.publications.filter((p) => {
        if (activeTopic !== "All" && p.topic !== activeTopic) return false;
        if (!q) return true;
        const hay = `${p.name} ${p.title} ${p.venue} ${p.authors} ${p.summary} ${p.topic} ${(p.tags || []).join(" ")} ${p.year}`.toLowerCase();
        return hay.includes(q);
      });

      if (countEl) {
        countEl.textContent = `${items.length} of ${DATA.publications.length} papers`;
      }

      if (!items.length) {
        container.innerHTML = `<div class="empty-state">No publications match “${escapeHtml(query)}”.</div>`;
        return;
      }

      if (viewMode === "cards") {
        container.innerHTML = `<div class="cards-grid-3">${items.map((p) => buildPubCard(p, false)).join("")}</div>`;
      } else {
        const years = [...new Set(items.map((p) => p.year))].sort((a, b) => b - a);
        container.innerHTML = `<div class="pub-list">${years
          .map((yr) => {
            const yrItems = items.filter((p) => p.year === yr);
            return `<h2 class="year-heading">${yr}</h2>${yrItems.map((p) => buildPubRow(p)).join("")}`;
          })
          .join("")}</div>`;
      }
      wirePubInteractions(container);
    };

    filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.topic;
        filterBar.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        render();
      });
    }

    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.researchView;
        viewButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    render();

    // Smooth scroll to anchor hash if coming from homepage news/card
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      }
    }
  }

  /* ========================================================================
     Photography Page Initialization (Randomized Balanced Masonry + Contact Sheet)
     ======================================================================== */
  function initPhotographyPage() {
    const filterBar = document.getElementById("photo-filters");
    const stage = document.getElementById("photo-gallery-root");
    const countEl = document.getElementById("photo-count");
    const viewButtons = document.querySelectorAll("[data-photo-view]");
    const sortButtons = document.querySelectorAll("[data-photo-sort]");
    const shuffleBtn = document.getElementById("photo-shuffle-btn");
    if (!filterBar || !stage) return;

    const categories = [
      { key: "all", label: "All" },
      { key: "favorite", label: "Selected" },
      { key: "land", label: "Land & Water" },
      { key: "street", label: "Street & City" },
      { key: "details", label: "Interiors & Details" }
    ];

    let activeCat = "all";
    let viewMode = "editorial";
    let sortMode = "random";
    let randomOrder = shuffleArray(DATA.photos);
    let visibleSequence = [];

    const getFiltered = () => {
      const base = sortMode === "random" ? randomOrder : [...DATA.photos];
      if (activeCat === "all") return base;
      if (activeCat === "favorite") return base.filter((p) => p.favorite);
      return base.filter((p) => p.theme === activeCat);
    };

    filterBar.innerHTML = categories
      .map((c) => {
        const n =
          c.key === "all"
            ? DATA.photos.length
            : c.key === "favorite"
            ? DATA.photos.filter((p) => p.favorite).length
            : DATA.photos.filter((p) => p.theme === c.key).length;
        return `<button type="button" class="filter-pill ${c.key === "all" ? "is-active" : ""}" data-cat="${c.key}">${c.label}<span class="count">${n}</span></button>`;
      })
      .join("");

    function getColCount() {
      const w = window.innerWidth || 1280;
      if (w <= 720) return 1;
      if (w <= 1020) return 2;
      return 3;
    }

    function renderCardHtml(p, isPano) {
      const src = isPano ? `assets/photos/${p.slug}-3200.webp` : `assets/photos/${p.slug}-960.webp`;
      const loc = photoLabel(p);
      const dt = p.location ? formatDateShort(p.date) : "";
      const ratioStyle = isPano ? "" : `style="aspect-ratio:${p.width} / ${p.height}"`;
      return `
        <button type="button" class="photo-card ${isPano ? "is-pano" : ""}" ${ratioStyle} data-photo-slug="${p.slug}" aria-label="Open ${escapeHtml(photoAlt(p))}">
          <img src="${src}" width="${p.width}" height="${p.height}" alt="${escapeHtml(photoAlt(p))}" loading="lazy" decoding="async">
          ${isPano ? `<span class="pano-tag">Panorama</span>` : ""}
          ${p.favorite ? `<span class="fav-star" aria-label="Selected work">★</span>` : ""}
          <span class="photo-overlay">
            <span class="photo-overlay-title">${escapeHtml(loc)}</span>
            <span class="photo-overlay-meta">${escapeHtml(dt)}</span>
          </span>
        </button>`;
    }

    function balanceTailPortraits(items, cols) {
      if (cols <= 1 || items.length <= cols + 2) return items;
      const arr = [...items];
      const tailStart = arr.length - cols;
      // Avoid leaving tall portraits as the very last items so all columns finish level
      for (let i = tailStart; i < arr.length; i++) {
        if (arr[i].height / arr[i].width > 1.05) {
          for (let j = tailStart - 1; j >= 0; j--) {
            if (arr[j].height / arr[j].width <= 0.9) {
              [arr[i], arr[j]] = [arr[j], arr[i]];
              break;
            }
          }
        }
      }
      return arr;
    }

    function buildBalancedCluster(items, cols) {
      if (cols === 1) {
        return `<div class="masonry-cluster"><div class="masonry-col">${items.map((p) => renderCardHtml(p, false)).join("")}</div></div>`;
      }
      const ordered = balanceTailPortraits(items, cols);
      const columns = Array.from({ length: cols }, () => []);
      const heights = new Array(cols).fill(0);

      for (const p of ordered) {
        let minCol = 0;
        for (let c = 1; c < cols; c++) {
          if (heights[c] < heights[minCol]) minCol = c;
        }
        columns[minCol].push(p);
        heights[minCol] += (p.height / p.width) + 0.045;
      }

      // 2-opt micro-balance: swap a pair between tallest & shortest columns to make bottom edge flush
      const itemH = (p) => (p.height / p.width) + 0.045;
      for (let iter = 0; iter < 6; iter++) {
        let maxC = 0, minC = 0;
        for (let c = 1; c < cols; c++) {
          if (heights[c] > heights[maxC]) maxC = c;
          if (heights[c] < heights[minC]) minC = c;
        }
        const diff = heights[maxC] - heights[minC];
        if (diff < 0.08) break;
        let bestGain = 0, bestI = -1, bestJ = -1;
        for (let i = 0; i < columns[maxC].length; i++) {
          for (let j = 0; j < columns[minC].length; j++) {
            const delta = itemH(columns[maxC][i]) - itemH(columns[minC][j]);
            const newDiff = Math.abs(diff - 2 * delta);
            const gain = diff - newDiff;
            if (gain > bestGain) {
              bestGain = gain;
              bestI = i;
              bestJ = j;
            }
          }
        }
        if (bestGain <= 0.01) break;
        const a = columns[maxC][bestI];
        const b = columns[minC][bestJ];
        columns[maxC][bestI] = b;
        columns[minC][bestJ] = a;
        const d = itemH(a) - itemH(b);
        heights[maxC] -= d;
        heights[minC] += d;
      }

      return `<div class="masonry-cluster">${columns
        .map((colItems) => `<div class="masonry-col">${colItems.map((p) => renderCardHtml(p, false)).join("")}</div>`)
        .join("")}</div>`;
    }

    function renderMasonry(photos) {
      const cols = getColCount();
      const panos = photos.filter((p) => p.width / p.height >= 2.7);
      const regulars = photos.filter((p) => p.width / p.height < 2.7);

      const blocks = [];
      visibleSequence = [];

      if (regulars.length) {
        blocks.push(buildBalancedCluster(regulars, cols));
        visibleSequence.push(...regulars);
      }

      if (panos.length) {
        blocks.push(`
          <div class="pano-section">
            <div class="pano-section-head">
              <span>Panoramas</span>
              <span>${panos.length} wide frames</span>
            </div>
            ${panos.map((p) => renderCardHtml(p, true)).join("")}
          </div>`);
        visibleSequence.push(...panos);
      }

      stage.innerHTML = `<div class="masonry-flow">${blocks.join("")}</div>`;
      wirePhotoClicks(visibleSequence);
    }

    function renderContactSheet(photos) {
      visibleSequence = photos;
      stage.innerHTML = `<div class="contact-grid">${photos
        .map(
          (p, idx) => `
          <button type="button" class="contact-card" data-photo-slug="${p.slug}" aria-label="Open ${escapeHtml(photoAlt(p))}">
            <div class="contact-frame">
              <img src="assets/photos/${p.slug}-960.webp" alt="${escapeHtml(photoAlt(p))}" loading="lazy" decoding="async">
            </div>
            <div class="contact-meta">
              <span class="contact-title">${escapeHtml(photoLabel(p))}</span>
              <span class="contact-index">${String(idx + 1).padStart(2, "0")} · ${escapeHtml(formatDateShort(p.date))}</span>
            </div>
          </button>`
        )
        .join("")}</div>`;
      wirePhotoClicks(visibleSequence);
    }

    function wirePhotoClicks(photos) {
      stage.querySelectorAll("[data-photo-slug]").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(photos, btn.dataset.photoSlug));
      });
    }

    function render() {
      const filtered = getFiltered();
      if (countEl) {
        countEl.textContent = `${filtered.length} photographs`;
      }
      if (viewMode === "editorial") {
        renderMasonry(filtered);
      } else {
        renderContactSheet(filtered);
      }
    }

    function triggerShuffle() {
      randomOrder = shuffleArray(DATA.photos);
      sortMode = "random";
      sortButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.photoSort === "random"));
      if (shuffleBtn) {
        shuffleBtn.classList.remove("is-rolling");
        void shuffleBtn.offsetWidth;
        shuffleBtn.classList.add("is-rolling");
        setTimeout(() => shuffleBtn.classList.remove("is-rolling"), 480);
      }
      render();
      showToast("Shuffled gallery order");
    }

    filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        filterBar.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.photoView;
        viewButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    sortButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        sortMode = btn.dataset.photoSort;
        sortButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", triggerShuffle);
    }

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const lb = document.getElementById("photo-lightbox");
      if (lb && lb.classList.contains("is-open")) return;
      if (e.key === "r" || e.key === "R") triggerShuffle();
    });

    render();

    // Re-balance masonry columns if viewport crosses breakpoint (desktop <-> tablet <-> mobile)
    let lastCols = getColCount();
    window.addEventListener("resize", () => {
      const nextCols = getColCount();
      if (viewMode === "editorial" && nextCols !== lastCols) {
        lastCols = nextCols;
        render();
      }
    });

    // Open directly if URL has hash (e.g., photography.html#blue-hour)
    if (location.hash) {
      const slug = location.hash.slice(1).replace(/^photo-/, "");
      if (DATA.photos.some((p) => p.slug === slug)) {
        openLightbox(DATA.photos, slug);
      }
    }
  }

  /* ========================================================================
     Minimalist Dotted World Map & Live Cloudflare Worker Visitor Tracker
     ======================================================================== */
  // Only count visible pages on the published site. A read never counts as a hit.
  function trackingDisabled() {
    const optKey = "yy-visits-disabled";
    const url = new URL(location.href);
    const setting = url.searchParams.get("visits");
    const change = setting === "off" || setting === "on";
    let disabled = setting === "off";
    try {
      if (change) {
        if (disabled) localStorage.setItem(optKey, "1");
        else localStorage.removeItem(optKey);
        url.searchParams.delete("visits");
        history.replaceState(history.state, "", url);
        showToast(disabled ? "This browser is excluded from visitor counts" : "Visitor counting restored");
      }
      disabled = localStorage.getItem(optKey) === "1";
    } catch {
      if (change) showToast("Browser storage unavailable. This setting applies to this page only.");
    }
    return disabled;
  }

  function dailyBrowserId() {
    // Rotate at midnight in Shanghai. No cross-day identifier or fingerprint.
    const day = Math.floor((Date.now() + 8 * 3600000) / 86400000);
    const key = "yy-browser-day";
    try {
      const saved = localStorage.getItem(key) || "";
      if (saved.startsWith(day + ":")) return saved.slice(saved.indexOf(":") + 1);
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      const id = Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(key, day + ":" + id);
      return id;
    } catch {
      // The Worker can still estimate daily visits when storage is unavailable.
      return null;
    }
  }

  async function fetchVisitors(endpoint, hit) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(endpoint + (hit ? "/api/hit" : "/api/stats"), {
        method: hit ? "POST" : "GET",
        // A simple text/plain POST avoids a preflight when a reader navigates away.
        body: hit ? JSON.stringify(hit) : undefined,
        keepalive: Boolean(hit),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: controller.signal
      });
      if (!response.ok) throw new Error("Visitor service unavailable");
      const data = await response.json();
      if (!data.ok) throw new Error("Visitor service unavailable");
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }

  function initVisitorTracker() {
    const endpoint = (DATA.visitorEndpoint || "").trim().replace(/\/+$/, "");
    const page = document.body.dataset.page;
    const pagePath = page === "post"
      ? "/posts/" + document.body.dataset.slug
      : { home: "/", research: "/research", photography: "/photography", blog: "/blog" }[page];
    const mapStage = document.getElementById("visitor-map-stage");
    const published = location.origin === "https://yxuanar.github.io";
    let excluded = published && trackingDisabled();
    const canCount = published && pagePath && !navigator.webdriver;

    async function update(count) {
      if (count) {
        // A second tab may have opted out while this one was in the background.
        excluded = excluded || trackingDisabled();
        count = !excluded;
      }
      if (count) {
        // Serialize creation of the first ID when several tabs open together.
        let browserId;
        try {
          browserId = navigator.locks
            ? await navigator.locks.request("yy-browser-day", dailyBrowserId)
            : dailyBrowserId();
        } catch { browserId = dailyBrowserId(); }
        const hit = { page: pagePath, browserId };
        // The server deduplicates retries, refreshes and parallel tabs together.
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const data = await fetchVisitors(endpoint, hit);
            if (mapStage) applyVisitorPayload(data, true);
            return;
          } catch {
            if (!attempt) await new Promise(resolve => setTimeout(resolve, 1200));
          }
        }
      }
      if (!mapStage) return;
      try {
        applyVisitorPayload(await fetchVisitors(endpoint), true);
        if (count && statusText) statusText.textContent = "Read only";
      } catch {
        if (statusText) statusText.textContent = "Offline";
      }
    }

    function start() {
      if (document.visibilityState === "hidden" || document.prerendering) return;
      document.removeEventListener("visibilitychange", start);
      document.removeEventListener("prerenderingchange", start);
      update(canCount && !excluded);
    }

    if (endpoint && (mapStage || canCount)) {
      document.addEventListener("visibilitychange", start);
      document.addEventListener("prerenderingchange", start);
      // Allow the map controls to initialize before starting any requests.
      queueMicrotask(start);
    }
    if (!mapStage) return;

    const statusEl = document.getElementById("visitor-status");
    const statusText = document.getElementById("visitor-status-text");
    const tooltipEl = document.getElementById("visitor-tooltip");
    const visitsEl = document.getElementById("v-stat-visits");
    const uniqueEl = document.getElementById("v-stat-unique");
    const countriesEl = document.getElementById("v-stat-countries");

    let regionNames = null;
    try {
      regionNames = new Intl.DisplayNames(["en"], { type: "region" });
    } catch {}

    function countryName(code) {
      if (!code) return "";
      const shortMap = { US: "USA", GB: "UK", CN: "China", HK: "Hong Kong", SG: "Singapore" };
      if (shortMap[code]) return shortMap[code];
      try { return (regionNames && regionNames.of(code)) || code; } catch { return code; }
    }

    function formatPlace(item) {
      if (!item) return "—";
      const cName = countryName(item.country);
      if (item.city && cName && item.city !== cName) return `${item.city}, ${cName}`;
      return item.city || cName || "Unknown";
    }

    function renderDottedMap(places) {
      const world = window.WORLD_DOT_MAP;
      if (!world) return;
      const W = 648;
      const H = 276;
      const padX = 8;
      const padY = 8;
      const mw = W - padX * 2;
      const mh = H - padY * 2;
      const { cols, rows, latMin, latMax, lonMin, lonMax, hexRows } = world;

      const landDots = [];
      for (let r = 0; r < rows; r++) {
        const hex = hexRows[r] || "";
        const y = (padY + ((r + 0.5) / rows) * mh).toFixed(1);
        for (let hIdx = 0; hIdx < hex.length; hIdx++) {
          const nibble = parseInt(hex[hIdx], 16);
          if (!nibble) continue;
          for (let bit = 0; bit < 4; bit++) {
            if (nibble & (8 >> bit)) {
              const c = hIdx * 4 + bit;
              const x = (padX + ((c + 0.5) / cols) * mw).toFixed(1);
              landDots.push(`<circle class="map-land-dot" cx="${x}" cy="${y}" r="1.25"/>`);
            }
          }
        }
      }

      const maxCount = Math.max(1, ...places.map((p) => p.count || 1));
      const beacons = places
        .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon))
        .map((p) => {
          const clampedLat = Math.max(latMin, Math.min(latMax, p.lat));
          const x = padX + ((p.lon - lonMin) / (lonMax - lonMin)) * mw;
          const y = padY + ((latMax - clampedLat) / (latMax - latMin)) * mh;
          const ratio = Math.log1p(p.count || 1) / Math.log1p(maxCount);
          const coreR = 2.4 + ratio * 2.1;
          const haloR = coreR + 3.4;
          const label = `${formatPlace(p)} · ${p.count} ${p.count === 1 ? "view" : "views"}`;
          return `
            <g class="map-beacon-hit" tabindex="0" data-tip="${escapeHtml(label)}" data-px="${(x / W) * 100}" data-py="${(y / H) * 100}" aria-label="${escapeHtml(label)}">
              <circle class="map-beacon-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${haloR.toFixed(1)}"/>
              <circle class="map-beacon-core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${coreR.toFixed(1)}"/>
              <circle class="map-beacon-center" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(coreR * 0.38).toFixed(1)}"/>
            </g>`;
        });

      mapStage.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Dotted world map showing visitor locations">${landDots.join("")}${beacons.join("")}</svg>`;

      if (tooltipEl) {
        const showTip = (g) => {
          tooltipEl.textContent = g.dataset.tip || "";
          tooltipEl.style.left = `${g.dataset.px}%`;
          tooltipEl.style.top = `${g.dataset.py}%`;
          tooltipEl.classList.add("is-visible");
        };
        const hideTip = () => tooltipEl.classList.remove("is-visible");
        mapStage.querySelectorAll(".map-beacon-hit").forEach((g) => {
          g.addEventListener("mouseenter", () => showTip(g));
          g.addEventListener("focus", () => showTip(g));
          g.addEventListener("mouseleave", hideTip);
          g.addEventListener("blur", hideTip);
        });
      }
    }

    function applyVisitorPayload(payload, isLive) {
      const places = Array.isArray(payload.places) ? payload.places : [];
      renderDottedMap(places);

      if (statusEl && statusText) {
        statusEl.classList.toggle("is-live", Boolean(isLive));
        statusText.textContent = excluded ? "Excluded" : isLive ? "Live" : "Preview";
      }
      if (visitsEl) visitsEl.textContent = Number(payload.totalVisits || 0).toLocaleString();
      if (uniqueEl) uniqueEl.textContent = Number.isInteger(payload.todayVisitors) ? payload.todayVisitors.toLocaleString() : "—";
      if (countriesEl) countriesEl.textContent = String(payload.countryCount || 0);
    }

    const LOCAL_PREVIEW_SAMPLE = {
      totalVisits: 128,
      todayVisitors: 8,
      countryCount: 7,
      places: [
        { city: "Shanghai", country: "CN", lat: 31.23, lon: 121.47, count: 36 },
        { city: "London", country: "GB", lat: 51.51, lon: -0.13, count: 22 },
        { city: "San Diego", country: "US", lat: 32.72, lon: -117.16, count: 18 },
        { city: "Tokyo", country: "JP", lat: 35.68, lon: 139.69, count: 15 },
        { city: "New York", country: "US", lat: 40.71, lon: -74.01, count: 12 },
        { city: "Zurich", country: "CH", lat: 47.37, lon: 8.54, count: 9 },
        { city: "Singapore", country: "SG", lat: 1.35, lon: 103.82, count: 9 },
        { city: "Rome", country: "IT", lat: 41.9, lon: 12.5, count: 7 }
      ]
    };

    if (!endpoint) {
      if (!published) {
        applyVisitorPayload(LOCAL_PREVIEW_SAMPLE, false);
      } else {
        renderDottedMap([]);
        if (statusText) statusText.textContent = "Awaiting Worker";
      }
      return;
    }

    renderDottedMap([]);
    // Returning from another page via the back/forward cache needs fresh totals only.
    window.addEventListener("pageshow", (event) => {
      if (!event.persisted) return;
      excluded = published && trackingDisabled();
      update(false);
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  initGlobalChrome();
  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  else if (page === "research") initResearchPage();
  else if (page === "photography") initPhotographyPage();
  initVisitorTracker();
})();
