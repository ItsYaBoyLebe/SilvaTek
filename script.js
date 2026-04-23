(function () {
  "use strict";

  const LANG_KEY = "silvatek_lang";

  // ---------- SVG ICONS ----------
  const ICONS = {
    wrench:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6a8 8 0 0 1-10.4 10.4l-8.3-8.3A8 8 0 0 1 13.6 5.3L11.3 7.6a4 4 0 0 0 3.4-1.3z"/></svg>',
    person:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>',
    tree:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 L6 10 H9 L5 16 H9 L6 22 H18 L15 16 H19 L15 10 H18 Z"/><path d="M12 14 V22"/></svg>',
    machine:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="14" height="7" rx="1"/><circle cx="7" cy="19" r="2"/><circle cx="14" cy="19" r="2"/><path d="M17 12h3l1 3v2h-4"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15V11l2-4h10l2 4v4"/><rect x="3" y="15" width="18" height="4" rx="1"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/></svg>',
    chipper:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="13" height="9" rx="1"/><path d="M16 11l5-3v9l-5-3z"/><circle cx="7" cy="19" r="1.5"/><circle cx="13" cy="19" r="1.5"/></svg>',
    grinder:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="14" r="5"/><path d="M8 9v5l3 2"/><path d="M13 14h8"/><path d="M19 12v4"/></svg>',
    loader:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17h7l4-3h6"/><rect x="9" y="9" width="6" height="5"/><circle cx="6" cy="19" r="1.5"/><circle cx="14" cy="19" r="1.5"/></svg>',
    excavator:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="15" width="12" height="4" rx="1"/><rect x="6" y="10" width="6" height="5"/><path d="M12 12l5-4 4 3-2 3"/></svg>',
    lift:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="17" width="10" height="3" rx="1"/><path d="M8 17L14 5h5v3"/><rect x="14" y="3" width="7" height="4"/></svg>',
    shears:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L21 20"/><path d="M8.5 16.5L21 4"/></svg>',
    calendar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="12" height="9"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    gear:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    paint:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 11V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v5h16z"/><path d="M19 11h2v4H9v6a2 2 0 1 1-4 0v-6"/></svg>',
    chat:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.3-2 2-2h2V2.1C16.7 2 15.5 2 14.3 2 11.4 2 9.5 3.8 9.5 7v3h-3v4h3v8z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };

  function icon(name) {
    return ICONS[name] || ICONS.star;
  }

  // ---------- CSS VARIABLES ----------
  function injectColors() {
    const c = window.CONFIG.colors;
    const root = document.documentElement.style;
    root.setProperty("--color-primary", c.primary);
    root.setProperty("--color-primary-dark", c.primaryDark);
    root.setProperty("--color-accent", c.accent);
    root.setProperty("--color-accent-dark", c.accentDark);
    root.setProperty("--color-background", c.background);
    root.setProperty("--color-surface", c.surface);
    root.setProperty("--color-text", c.text);
    root.setProperty("--color-text-muted", c.textMuted);
    root.setProperty("--color-border", c.border);
    const f = window.CONFIG.fonts;
    root.setProperty("--font-heading", `"${f.heading}", sans-serif`);
    root.setProperty("--font-body", `"${f.body}", sans-serif`);
  }

  // ---------- GOOGLE FONTS ----------
  function injectFonts() {
    const f = window.CONFIG.fonts;
    const fam = [
      `${encodeURIComponent(f.heading)}:wght@500;600;700;800`,
      `${encodeURIComponent(f.body)}:wght@300;400;500;600`,
    ].join("&family=");
    const pre1 = document.createElement("link");
    pre1.rel = "preconnect";
    pre1.href = "https://fonts.googleapis.com";
    const pre2 = document.createElement("link");
    pre2.rel = "preconnect";
    pre2.href = "https://fonts.gstatic.com";
    pre2.crossOrigin = "";
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${fam}&display=swap`;
    document.head.appendChild(pre1);
    document.head.appendChild(pre2);
    document.head.appendChild(link);
  }

  // ---------- LANGUAGE ----------
  function getLang() {
    return localStorage.getItem(LANG_KEY) || window.CONFIG.brand.defaultLang;
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    applyI18n();
    renderAll();
    updateMeta();
    updateLangToggle();
  }

  function t(path, lang) {
    lang = lang || getLang();
    const parts = path.split(".");
    let cur = window.TRANSLATIONS[lang];
    for (const p of parts) {
      if (cur == null) return "";
      cur = cur[p];
    }
    return cur == null ? "" : cur;
  }

  function applyI18n() {
    const lang = getLang();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const v = t(key, lang);
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const v = t(key, lang);
      if (typeof v === "string") el.setAttribute("placeholder", v);
    });
  }

  function updateMeta() {
    const page = document.body.getAttribute("data-page");
    const lang = getLang();
    const meta = window.CONFIG.meta.pages[page];
    if (!meta) return;
    document.title = meta.title[lang];
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement("meta");
      desc.setAttribute("name", "description");
      document.head.appendChild(desc);
    }
    desc.setAttribute("content", meta.description[lang]);
  }

  function updateLangToggle() {
    const lang = getLang();
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const l = btn.getAttribute("data-lang-btn");
      btn.classList.toggle("is-active", l === lang);
    });
  }

  // ---------- NAV ----------
  function renderNav() {
    const host = document.getElementById("main-nav");
    if (!host) return;
    const current = document.body.getAttribute("data-page");
    const items = [
      { key: "home", href: "index.html", page: "home" },
      { key: "products", href: "products.html", page: "products" },
      { key: "service", href: "service.html", page: "service" },
      { key: "contact", href: "contact.html", page: "contact" },
    ];
    host.innerHTML = `
      <div class="nav-inner">
        <a class="nav-logo" href="index.html" aria-label="${window.CONFIG.brand.name}">
          <span class="logo-mark">${icon("tree")}</span>
          <span class="logo-text">${window.CONFIG.brand.name}</span>
        </a>
        <button class="nav-toggle" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-menu">
          <ul class="nav-links">
            ${items
              .map(
                (it) =>
                  `<li><a href="${it.href}" class="${
                    it.page === current ? "is-active" : ""
                  }" data-i18n="nav.${it.key}"></a></li>`
              )
              .join("")}
          </ul>
          <div class="nav-lang" role="group" aria-label="Language">
            <button class="lang-btn" data-lang-btn="nl">NL</button>
            <span class="lang-sep">/</span>
            <button class="lang-btn" data-lang-btn="en">EN</button>
          </div>
        </div>
      </div>
    `;

    const toggle = host.querySelector(".nav-toggle");
    const menu = host.querySelector(".nav-menu");
    toggle.addEventListener("click", () => {
      const open = host.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        host.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
    host.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang-btn")));
    });
  }

  function bindNavScroll() {
    const nav = document.getElementById("main-nav");
    if (!nav) return;
    const update = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  // ---------- FOOTER ----------
  function renderFooter() {
    const host = document.getElementById("main-footer");
    if (!host) return;
    const c = window.CONFIG.contact;
    const s = window.CONFIG.social;
    const lang = getLang();
    const year = new Date().getFullYear();

    host.innerHTML = `
      <div class="footer-inner">
        <div class="footer-col footer-brand">
          <a class="footer-logo" href="index.html">
            <span class="logo-mark">${icon("tree")}</span>
            <span class="logo-text">${window.CONFIG.brand.name}</span>
          </a>
          <p class="footer-tagline" data-i18n="footer.tagline"></p>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.quickLinksTitle"></h4>
          <ul class="footer-links">
            <li><a href="index.html" data-i18n="nav.home"></a></li>
            <li><a href="products.html" data-i18n="nav.products"></a></li>
            <li><a href="service.html" data-i18n="nav.service"></a></li>
            <li><a href="contact.html" data-i18n="nav.contact"></a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.contactTitle"></h4>
          <ul class="footer-contact">
            <li><span class="fi">${icon("phone")}</span><a href="tel:${c.phone.replace(/\s+/g, "")}">${c.phone}</a></li>
            <li><span class="fi">${icon("mail")}</span><a href="mailto:${c.email}">${c.email}</a></li>
            <li><span class="fi">${icon("pin")}</span><span>${c.address}</span></li>
            <li><span class="fi">${icon("clock")}</span><span>${c.hours[lang]}</span></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer.followTitle"></h4>
          <div class="footer-social">
            <a href="${s.facebook}" aria-label="Facebook" target="_blank" rel="noopener">${icon("facebook")}</a>
            <a href="${s.instagram}" aria-label="Instagram" target="_blank" rel="noopener">${icon("instagram")}</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${window.CONFIG.brand.name}. <span data-i18n="footer.rights"></span>.</span>
      </div>
    `;
  }

  // ---------- HOME ----------
  function renderPillars() {
    const host = document.getElementById("pillars-grid");
    if (!host) return;
    const lang = getLang();
    const items = window.TRANSLATIONS[lang].pillars.items;
    host.innerHTML = items
      .map(
        (it) => `
      <article class="pillar-card">
        <div class="pillar-icon">${icon(it.icon)}</div>
        <h3>${it.title}</h3>
        <p>${it.body}</p>
        <a class="link-arrow" href="${it.link}">
          <span>${it.cta}</span>${icon("arrow")}
        </a>
      </article>`
      )
      .join("");
  }

  function renderValues() {
    const host = document.getElementById("values-grid");
    if (!host) return;
    const lang = getLang();
    const items = window.TRANSLATIONS[lang].values.items;
    host.innerHTML = items
      .map(
        (it) => `
      <div class="value-card">
        <div class="value-icon">${icon(it.icon)}</div>
        <h4>${it.title}</h4>
        <p>${it.body}</p>
      </div>`
      )
      .join("");
  }

  // ---------- PRODUCTS ----------
  function renderProducts() {
    const host = document.getElementById("product-grid");
    if (!host) return;
    const lang = getLang();
    host.innerHTML = window.PRODUCTS.map((p) => {
      const placeholder = p.image
        ? `<img src="${p.image}" alt="${p.name[lang]}">`
        : `<div class="img-placeholder">${icon(p.icon)}</div>`;
      return `
        <article class="product-card">
          <div class="product-media">${placeholder}</div>
          <div class="product-body">
            <span class="product-brand">${p.brand}</span>
            <h3 class="product-name">${p.name[lang]}</h3>
            <p class="product-spec">${p.shortSpec[lang]}</p>
            <p class="product-desc">${p.description[lang]}</p>
            <a class="btn btn-ghost" href="${p.ctaLink}">
              <span>${p.ctaLabel[lang]}</span>${icon("arrow")}
            </a>
          </div>
        </article>`;
    }).join("");
  }

  // ---------- SERVICES ----------
  function renderServices() {
    const lang = getLang();
    const m = document.getElementById("machinery-services");
    if (m) {
      m.innerHTML = window.SERVICES.machinery
        .map(
          (s) => `
        <div class="service-card">
          <div class="service-icon">${icon(s.icon)}</div>
          <h3>${s.title[lang]}</h3>
          <p>${s.body[lang]}</p>
        </div>`
        )
        .join("");
    }
    const o = document.getElementById("oldtimer-services");
    if (o) {
      o.innerHTML = window.SERVICES.oldtimer
        .map(
          (s) => `
        <div class="service-card service-card--warm">
          <div class="service-icon">${icon(s.icon)}</div>
          <h3>${s.title[lang]}</h3>
          <p>${s.body[lang]}</p>
        </div>`
        )
        .join("");
    }
  }

  // ---------- CONTACT ----------
  function renderContactDetails() {
    const host = document.getElementById("contact-details");
    if (!host) return;
    const lang = getLang();
    const c = window.CONFIG.contact;
    const T = window.TRANSLATIONS[lang].contact;
    host.innerHTML = `
      <div class="contact-item">
        <div class="ci-icon">${icon("phone")}</div>
        <div><span class="ci-label">${T.phoneLabel}</span><a href="tel:${c.phone.replace(/\s+/g, "")}">${c.phone}</a></div>
      </div>
      <div class="contact-item">
        <div class="ci-icon">${icon("mail")}</div>
        <div><span class="ci-label">${T.emailLabel}</span><a href="mailto:${c.email}">${c.email}</a></div>
      </div>
      <div class="contact-item">
        <div class="ci-icon">${icon("pin")}</div>
        <div><span class="ci-label">${T.addressLabel}</span><span>${c.address}</span></div>
      </div>
      <div class="contact-item">
        <div class="ci-icon">${icon("clock")}</div>
        <div><span class="ci-label">${T.hoursLabel}</span><span>${c.hours[lang]}</span></div>
      </div>
    `;
  }

  function renderMap() {
    const host = document.getElementById("contact-map");
    if (!host) return;
    const url = window.CONFIG.maps.embedUrl;
    if (url) {
      host.innerHTML = `<iframe src="${url}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    } else {
      host.innerHTML = `<div class="map-placeholder"><span class="ci-icon">${icon("pin")}</span><span data-i18n="contact.mapPlaceholder"></span></div>`;
    }
  }

  function bindContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = form.querySelector(".form-success");
      form.querySelectorAll("input, textarea, button").forEach((el) => (el.disabled = true));
      if (success) success.classList.add("is-visible");
    });
  }

  // ---------- SMOOTH SCROLL ----------
  function bindSmoothScroll() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // ---------- RENDER ALL DYNAMIC ----------
  function renderAll() {
    renderPillars();
    renderValues();
    renderProducts();
    renderServices();
    renderContactDetails();
    renderMap();
    applyI18n();
  }

  // ---------- BOOT ----------
  function boot() {
    injectColors();
    injectFonts();
    const lang = getLang();
    document.documentElement.lang = lang;
    renderNav();
    renderFooter();
    renderAll();
    updateMeta();
    updateLangToggle();
    bindNavScroll();
    bindSmoothScroll();
    bindContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
