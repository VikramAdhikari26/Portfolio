/* ============================================================
   ENTRANCE — Entrance screen interactions
   ============================================================ */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  /* ---------- Staggered entrance reveal ---------- */

  function revealEntrance() {
    // Double rAF ensures the initial styles are painted before
    // transitions run, so the stagger actually animates.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.add("is-loaded");
      });
    });
  }

  /* ---------- Subtle 3D parallax ---------- */

  function initParallax() {
    const scene = document.querySelector(".scene-3d");
    const content = document.querySelector(".entrance__content");
    if (!scene || reducedMotion.matches || !finePointer.matches) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    function onMove(e) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;   // -1..1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 14;   // px
      targetY = ny * -10;
    }

    function tick() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      scene.style.translate = `${currentX}px ${currentY}px`;
      if (content) {
        content.style.translate = `${currentX * -0.25}px ${currentY * -0.25}px`;
      }
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    tick();
  }

  /* ---------- Explore button ---------- */

  function initExploreButton() {
    const btn = document.getElementById("exploreBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const section = document.querySelector("#sections-root section");

      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // No sections implemented yet — brief "soon" affordance
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      btn.classList.add("is-soon");
      setTimeout(() => btn.classList.remove("is-soon"), 1400);
    });
  }

  /* ---------- Boot ---------- */

  function init() {
    revealEntrance();
    initParallax();
    initExploreButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
