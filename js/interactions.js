/* ============================================================
   INTERACTIONS — Global interactive elements
   (3D object behaviour lives in js/3d/object-interactions.js)
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Keyboard: Escape returns focus to top ---------- */

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const top = document.getElementById("top");
      if (top) top.focus({ preventScroll: true });
    }
  });

  /* ---------- Smooth in-page anchor scrolling ---------- */

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const id = link.getAttribute("href");
    if (id === "#") return;

    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", id);
  });
})();
