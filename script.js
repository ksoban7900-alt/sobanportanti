const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const themeBtn = document.getElementById("theme-btn");
const yearEl = document.getElementById("year");

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

/* Persist Dark/Light Theme across IT & Interior pages */
const savedTheme = localStorage.getItem("soban_portfolio_theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", "true");
}

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-theme");
        localStorage.setItem("soban_portfolio_theme", isDark ? "dark" : "light");
        themeBtn.setAttribute("aria-pressed", String(isDark));
        themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    });
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
        navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            menuBtn.setAttribute("aria-expanded", "false");
            navLinks.classList.remove("is-open");
        });
    });
}

/* IT Project Details Modal (index.html) */
const itModal = document.getElementById("it-modal");
const itModalClose = document.getElementById("it-modal-close");
const itModalTitle = document.getElementById("it-modal-title");
const itModalEyebrow = document.getElementById("it-modal-eyebrow");
const itModalContent = document.getElementById("it-modal-content");

const IT_DETAILS = {
    devconnect: {
        eyebrow: "REACT 19 · VITE 6 · SPA",
        title: "DevConnect — Developer Community Platform",
        summary: "A frontend developer community platform modeled after clean product tools like Linear, Vercel, and GitHub. Demo data and CRUD actions run directly in the browser using localStorage.",
        points: [
            "Explore Developers & Projects pages with live search, technology filters, availability toggles, and sorting.",
            "Demo Login / Sign Up flow with inline validation, password visibility toggle, and pre-seeded credentials (demo@devconnect.dev / password123).",
            "Protected Creator Dashboard with project metrics, profile editing, and full Add / Edit / Delete project CRUD.",
            "Modular React architecture: reusable components, Context API (Auth, Data, Toast), and modular CSS design tokens."
        ],
        note: "Tip: Because DevConnect uses React Router, running this folder through VS Code Live Server or Vite gives the smoothest multi-route navigation.",
        ctaLabel: "Launch DevConnect ↗",
        ctaHref: "projects/devconnect/index.html"
    }
};

function openItModal(key) {
    const info = IT_DETAILS[key];
    if (!info || !itModal) return;
    itModalEyebrow.textContent = info.eyebrow;
    itModalTitle.textContent = info.title;
    itModalContent.innerHTML = `
        <p style="color:var(--muted);font-size:14.5px;margin-bottom:16px;">${info.summary}</p>
        <ul class="feature-bullets" style="margin-bottom:18px;">
            ${info.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
        <p style="padding:12px 14px;border-radius:8px;background:var(--surface-soft);color:var(--muted);font-size:12.5px;margin-bottom:20px;">${info.note}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a class="btn btn-primary btn-sm" href="${info.ctaHref}" ${info.ctaHref.startsWith("projects/") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${info.ctaLabel}</a>
            <button class="btn btn-secondary btn-sm" type="button" id="it-modal-done">Close</button>
        </div>
    `;
    const doneBtn = document.getElementById("it-modal-done");
    if (doneBtn) doneBtn.addEventListener("click", closeItModal);
    itModal.hidden = false;
    document.body.classList.add("modal-open");
    itModalClose.focus();
}

function closeItModal() {
    if (!itModal) return;
    itModal.hidden = true;
    document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openItModal(btn.dataset.openModal));
});

if (itModalClose) itModalClose.addEventListener("click", closeItModal);
if (itModal) {
    itModal.addEventListener("click", (e) => {
        if (e.target === itModal) closeItModal();
    });
}

/* Before / After Sliders (interior.html) */
document.querySelectorAll("[data-compare]").forEach((slider) => {
    const range = slider.querySelector(".compare-range");
    if (!range) return;
    slider.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", () => {
        slider.style.setProperty("--pos", `${range.value}%`);
    });
});

/* Category Filter Tabs (interior.html) */
const filterBtns = document.querySelectorAll("[data-archive-filter]");
const archiveSections = document.querySelectorAll("[data-archive-group]");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.archiveFilter;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        archiveSections.forEach((sec) => {
            sec.hidden = target !== "all" && sec.dataset.archiveGroup !== target;
        });
    });
});

/* Fullscreen Lightbox (interior.html) */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCaption = document.getElementById("lightbox-caption");
const lbCounter = document.getElementById("lightbox-counter");
const lbClose = document.getElementById("lightbox-close");
const lbPrev = document.getElementById("lightbox-prev");
const lbNext = document.getElementById("lightbox-next");

const lbTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
let lbIndex = 0;

function showLightbox(index) {
    if (!lightbox || !lbTriggers.length) return;
    lbIndex = (index + lbTriggers.length) % lbTriggers.length;
    const el = lbTriggers[lbIndex];
    lbImg.src = el.dataset.lightboxSrc;
    lbImg.alt = el.dataset.lightboxCaption || "Interior photo";
    lbCaption.textContent = el.dataset.lightboxCaption || "";
    lbCounter.textContent = `${lbIndex + 1} / ${lbTriggers.length}`;
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
}

lbTriggers.forEach((el, idx) => {
    el.addEventListener("click", () => showLightbox(idx));
});

if (lbClose) lbClose.addEventListener("click", closeLightbox);
if (lbPrev) lbPrev.addEventListener("click", () => showLightbox(lbIndex - 1));
if (lbNext) lbNext.addEventListener("click", () => showLightbox(lbIndex + 1));
if (lightbox) {
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (lightbox && !lightbox.hidden) closeLightbox();
        if (itModal && !itModal.hidden) closeItModal();
    } else if (lightbox && !lightbox.hidden && e.key === "ArrowLeft") {
        showLightbox(lbIndex - 1);
    } else if (lightbox && !lightbox.hidden && e.key === "ArrowRight") {
        showLightbox(lbIndex + 1);
    }
});
