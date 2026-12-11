/* ==========================================================================
   Shlok Talhar — Front Page Script (Theme Toggle & Mobile Menu)
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const themeButtons = [
    document.getElementById("themeToggle"),
    document.getElementById("themeToggleMobile"),
    document.getElementById("switchTheme"),
  ].filter(Boolean);

  function setTheme(mode) {
    root.classList.toggle("dark", mode === "dark");
    try {
      localStorage.setItem("portfolio-theme", mode);
    } catch {
      // Ignore storage access errors
    }
  }

  try {
    const saved = localStorage.getItem("portfolio-theme");
    setTheme(saved === "light" ? "light" : "dark");
  } catch {
    setTheme("dark");
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(root.classList.contains("dark") ? "light" : "dark");
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Projects Page — Lightbox Preview
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxCloseBg = document.getElementById("lightboxCloseBg");
  const photoTriggers = document.querySelectorAll("[data-lightbox-src]");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute("hidden", "");
    if (lightboxImg) lightboxImg.src = "";
  }

  if (lightbox && lightboxImg && photoTriggers.length) {
    photoTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lightboxImg.src = trigger.dataset.lightboxSrc || "";
        lightboxImg.alt = trigger.dataset.lightboxTitle || "Project visual";
        if (lightboxTitle) {
          lightboxTitle.textContent = trigger.dataset.lightboxTitle || "Project Visual";
        }
        lightbox.removeAttribute("hidden");
      });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxCloseBg) lightboxCloseBg.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hasAttribute("hidden")) {
        closeLightbox();
      }
    });
  }

  // Read More Toggle for Project Details
  document.querySelectorAll(".read-more-btn[data-read-more]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.readMore;
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Show less";
      } else {
        panel.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Read more";
      }
    });
  });
})();
