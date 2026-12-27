/* ============================================================
   ANIMATIONS — Reusable animation helpers
   ============================================================ */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /**
   * Reveal-on-scroll for any element with `.reveal`.
   * Adds `.is-visible` when the element enters the viewport.
   */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal, .skill-tile, .about__card, .project-card, .edu__card, .contact-card, .achv-card");
    if (!items.length) return;

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /**
   * Re-initialise reveals after dynamically injected sections load.
   * Safe to call multiple times — already-observed elements are skipped.
   */
  function refresh() {
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh);
  } else {
    refresh();
  }

  // Expose for main.js to call after section injection
  window.__portfolioAnimations = { refresh };
})();
