(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Header / mobile nav ---------- */
  function initHeader() {
    const header = $(".site-header");
    const toggle = $(".nav-toggle");
    const mobileNav = $(".mobile-nav");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !mobileNav) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-locked", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", mobileNav).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Active nav ---------- */
  function initActiveNav() {
    let path = location.pathname.split("/").pop() || "index.html";
    if (!path.includes(".")) path = path ? `${path}.html` : "index.html";
    if (path === ".html") path = "index.html";
    $$(".nav a, .mobile-nav a").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const file = href.split("/").pop().split("#")[0];
      if (file === path || (path === "" && file === "index.html")) {
        link.classList.add("is-active");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => io.observe(el));
  }

  /* ---------- Filters ---------- */
  function initFilters(options) {
    const { barSelector, itemSelector, attr = "data-category", emptySelector } = options;
    const bar = $(barSelector);
    if (!bar) return;

    const buttons = $$("[data-filter]", bar);
    const items = $$(itemSelector);
    const empty = emptySelector ? $(emptySelector) : null;

    const apply = (value) => {
      let visible = 0;
      items.forEach((item) => {
        const cat = item.getAttribute(attr);
        const show = value === "all" || cat === value;
        item.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        apply(btn.getAttribute("data-filter"));
      });
    });
  }

  /* ---------- Case modal ---------- */
  function initCaseModal() {
    const modal = $("#case-modal");
    if (!modal || !window.SITE_DATA) return;

    const dialog = $(".modal__dialog", modal);
    const backdrop = $(".modal__backdrop", modal);
    const closeBtn = $(".modal__close", modal);
    const media = $("#case-modal-media");
    const title = $("#case-modal-title");
    const meta = $("#case-modal-meta");
    const text = $("#case-modal-text");
    const gallery = $("#case-modal-gallery");
    const cta = $("#case-modal-cta");

    let lastFocus = null;

    const open = (caseId) => {
      const item = SITE_DATA.cases.find((c) => c.id === caseId);
      if (!item) return;

      lastFocus = document.activeElement;
      media.src = item.gallery[0];
      media.alt = item.title;
      title.textContent = item.title;
      meta.innerHTML = `
        <span>${item.categoryLabel}</span>
        <span>${item.year}</span>
        <span>${item.location}</span>
      `;
      text.textContent = item.concept;
      gallery.innerHTML = item.gallery
        .map(
          (src, i) => `
          <button type="button" data-src="${src}" class="${i === 0 ? "is-active" : ""}" aria-label="Фото ${i + 1}">
            <img src="${src}" alt="" loading="lazy" />
          </button>`
        )
        .join("");

      if (cta) {
        cta.href = `contacts.html?topic=${encodeURIComponent("Кейс: " + item.title)}`;
      }

      modal.classList.add("is-open");
      document.body.classList.add("is-locked");
      closeBtn.focus();
    };

    const close = () => {
      modal.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      if (lastFocus) lastFocus.focus();
    };

    $$("[data-case-id]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        open(el.getAttribute("data-case-id"));
      });
    });

    gallery?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-src]");
      if (!btn) return;
      media.src = btn.getAttribute("data-src");
      $$("button", gallery).forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });

    closeBtn?.addEventListener("click", close);
    backdrop?.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });

    dialog?.addEventListener("click", (e) => e.stopPropagation());
  }

  /* ---------- Forms ---------- */
  function getPrefillTopic() {
    const params = new URLSearchParams(location.search);
    const hashParams = new URLSearchParams(location.hash.replace(/^#/, "").replace(/^\?/, ""));
    const fromUrl =
      params.get("topic") ||
      params.get("package") ||
      params.get("equipment") ||
      params.get("service") ||
      hashParams.get("topic") ||
      hashParams.get("package") ||
      hashParams.get("equipment") ||
      hashParams.get("service");
    if (fromUrl) return fromUrl;
    try {
      const stored = sessionStorage.getItem("prefill_topic");
      if (stored) {
        sessionStorage.removeItem("prefill_topic");
        return stored;
      }
    } catch (_) {
      /* ignore */
    }
    return null;
  }

  function applyTopicToForm(form, topic) {
    if (!topic || !form) return;
    const interest = $("[name='interest']", form);
    const message = $("[name='message']", form);

    if (interest) {
      const options = $$("option", interest);
      const match = options.find((o) => o.value === topic || o.textContent.includes(topic));
      if (match) {
        interest.value = match.value;
      } else {
        const opt = document.createElement("option");
        opt.value = topic;
        opt.textContent = topic;
        opt.selected = true;
        interest.appendChild(opt);
      }
    }

    if (message && !message.value.trim()) {
      message.value = `Здравствуйте! Интересует: ${topic}. `;
    }
  }

  function prefillFromQuery(form) {
    applyTopicToForm(form, getPrefillTopic());
  }

  function validateField(field) {
    const errorEl = field.parentElement.querySelector(".field__error");
    let message = "";

    if (field.required && !String(field.value).trim()) {
      message = "Заполните поле";
    } else if (field.type === "email" && field.value) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      if (!ok) message = "Некорректный email";
    } else if (field.type === "tel" && field.value) {
      const digits = field.value.replace(/\D/g, "");
      if (digits.length < 10) message = "Укажите телефон полностью";
    }

    field.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  function initForms() {
    $$("form[data-form]").forEach((form) => {
      prefillFromQuery(form);

      const fields = $$("input, select, textarea", form).filter((f) => f.name);
      fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
          if (field.classList.contains("is-invalid")) validateField(field);
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const valid = fields.every((f) => validateField(f));
        if (!valid) {
          const firstInvalid = fields.find((f) => f.classList.contains("is-invalid"));
          firstInvalid?.focus();
          return;
        }

        const success = form.parentElement.querySelector(".form-success") || form.nextElementSibling;
        form.classList.add("is-hidden");
        if (success && success.classList.contains("form-success")) {
          success.classList.add("is-visible");
        } else {
          alert("Заявка принята. Мы свяжемся с вами в ближайшее время.");
        }
      });
    });
  }

  /* ---------- Prefill buttons (equipment / packages / services) ---------- */
  function storePrefillTopic(value) {
    if (!value) return;
    try {
      sessionStorage.setItem("prefill_topic", value);
    } catch (_) {
      /* ignore */
    }
  }

  function initRequestLinks() {
    $$("[data-request]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const value = el.getAttribute("data-request");
        if (!value) return;
        storePrefillTopic(value);

        const form = $("form[data-form='contact'], form[data-form='request']");
        if (form && /contacts/i.test(location.pathname + location.href)) {
          e.preventDefault();
          applyTopicToForm(form, value);
          form.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    $$('a[href*="contacts"]').forEach((link) => {
      link.addEventListener("click", () => {
        try {
          const url = new URL(link.getAttribute("href"), location.href);
          const topic =
            url.searchParams.get("topic") ||
            url.searchParams.get("package") ||
            url.searchParams.get("equipment") ||
            url.searchParams.get("service");
          storePrefillTopic(topic);
        } catch (_) {
          /* ignore */
        }
      });
    });
  }

  /* ---------- Render helpers for dynamic sections ---------- */
  function renderCasesGrid() {
    const grid = $("#cases-grid");
    if (!grid || !window.SITE_DATA) return;

    grid.innerHTML = SITE_DATA.cases
      .map(
        (c) => `
      <button type="button" class="case-tile reveal" data-case-id="${c.id}" data-category="${c.category}">
        <div class="case-tile__media">
          <img src="${c.cover}" alt="${c.title}" loading="lazy" width="800" height="600" />
          <span class="case-tile__cat">${c.categoryLabel}</span>
        </div>
        <h3 class="h3">${c.title}</h3>
        <p>${c.short}</p>
      </button>`
      )
      .join("");
  }

  function renderEquipmentGrid() {
    const grid = $("#equipment-grid");
    if (!grid || !window.SITE_DATA) return;

    grid.innerHTML = SITE_DATA.equipment
      .map(
        (item) => `
      <article class="equip-card reveal" data-category="${item.category}">
        <div class="equip-card__media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" width="800" height="600" />
        </div>
        <div class="equip-card__meta">
          <span class="equip-card__cat">${item.categoryLabel}</span>
          <span class="equip-card__price">${item.price}</span>
        </div>
        <h3 class="h3">${item.name}</h3>
        <p>${item.description}</p>
        <a class="btn btn--ghost" href="contacts.html?equipment=${encodeURIComponent(item.name)}" data-request="${item.name}" data-request-type="equipment">Запросить аренду</a>
      </article>`
      )
      .join("");
  }

  function renderPackages() {
    const grid = $("#packages-grid");
    if (!grid || !window.SITE_DATA) return;

    grid.innerHTML = SITE_DATA.packages
      .map(
        (p) => `
      <article class="package-card ${p.featured ? "package-card--featured" : ""} reveal">
        <div>
          <div class="package-card__label">${p.label}</div>
          <h3 class="h3" style="margin-top:0.5rem">${p.name}</h3>
        </div>
        <p class="muted text-sm">${p.description}</p>
        <ul class="package-card__list">
          ${p.includes.map((i) => `<li>${i}</li>`).join("")}
        </ul>
        <div class="package-card__footer">
          <div class="price">${p.price}<span>ориентировочно</span></div>
          <a class="btn ${p.featured ? "btn--primary" : "btn--ghost"}" href="contacts.html?package=${encodeURIComponent("Пакет " + p.name)}" data-request="Пакет ${p.name}" data-request-type="package">Выбрать пакет</a>
        </div>
      </article>`
      )
      .join("");
  }

  function fillInterestOptions() {
    $$("select[name='interest']").forEach((select) => {
      if (select.options.length > 1) return;
      const groups = [
        { label: "Услуги", items: (SITE_DATA?.services || []).map((s) => s.title) },
        { label: "Пакеты", items: (SITE_DATA?.packages || []).map((p) => "Пакет " + p.name) },
        { label: "Прокат", items: ["Аренда оборудования"] },
        { label: "Другое", items: ["Партнёрство", "Общий вопрос"] }
      ];
      select.innerHTML = `<option value="">Выберите тему</option>`;
      groups.forEach((g) => {
        const og = document.createElement("optgroup");
        og.label = g.label;
        g.items.forEach((name) => {
          const opt = document.createElement("option");
          opt.value = name;
          opt.textContent = name;
          og.appendChild(opt);
        });
        select.appendChild(og);
      });
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initActiveNav();
    renderCasesGrid();
    renderEquipmentGrid();
    renderPackages();
    fillInterestOptions();
    initCaseModal();
    initFilters({
      barSelector: "#cases-filters",
      itemSelector: "#cases-grid .case-tile, #cases-grid [data-category]",
      emptySelector: "#cases-empty"
    });
    initFilters({
      barSelector: "#equipment-filters",
      itemSelector: "#equipment-grid .equip-card",
      emptySelector: "#equipment-empty"
    });
    initForms();
    initRequestLinks();
    initReveal();
  });
})();
