/* ============================================================
   OBJECT INTERACTIONS — Pointer behaviour for 3D objects
   ------------------------------------------------------------
   - Cursor tilt for extruded tiles/blocks
   - Rebuilds extrusions after async section injection & resize
   ============================================================ */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  /* ---------- Build extrusions for all 3D tiles ---------- */

  function buildAll() {
    if (!window.Portfolio3D) return;
    window.Portfolio3D.extrudeAll(".skill-tile", {
      depth: 16,
      sideClass: "skill-tile__face skill-tile__side",
      genClass: "skill-tile__face--js"
    });
    window.Portfolio3D.extrudeAll(".contact-tile", {
      depth: 10,
      sideClass: "contact-tile__face contact-tile__side",
      genClass: "contact-tile__face--js"
    });
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildAll, 200);
  });

  /* ---------- Cursor tilt (delegated — works for injected content) ---------- */

  if (!reducedMotion.matches && finePointer.matches) {
    let activeTile = null;

    const clearTilt = () => {
      if (!activeTile) return;
      activeTile.style.removeProperty("--tilt-x");
      activeTile.style.removeProperty("--tilt-y");
      activeTile = null;
    };

    document.addEventListener("pointermove", (e) => {
      const tile = e.target.closest(".skill-tile, [data-tilt]");

      if (tile !== activeTile) {
        clearTilt();
        activeTile = tile;
      }
      if (!tile) return;

      const r = tile.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tile.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
      tile.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
    }, { passive: true });

    document.addEventListener("pointerleave", clearTilt);
    window.addEventListener("blur", clearTilt);
  }

  /* ---------- Public API ---------- */

  window.__portfolioObjectInteractions = { refresh: buildAll };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildAll);
  } else {
    buildAll();
  }
})();
