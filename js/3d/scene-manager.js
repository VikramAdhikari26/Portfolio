/* ============================================================
   SCENE MANAGER — Shared CSS-3D construction helpers
   ------------------------------------------------------------
   Builds real extruded blocks: a front face plus generated
   side/top/bottom/back faces, using the same transform math
   as the hero crystal. No WebGL — pure CSS 3D transforms.
   ============================================================ */

window.Portfolio3D = (function () {
  "use strict";

  /**
   * Extrude an element into a 3D block.
   *
   * @param {HTMLElement} el        Tile/block element (position:relative,
   *                                transform-style:preserve-3d)
   * @param {object}      options
   * @param {number}      options.depth      Block thickness in px
   * @param {string}      options.sideClass  Class for generated faces
   * @param {string}      options.genClass   Marker class for generated faces
   */
  function extrude(el, { depth = 16, sideClass = "block__side", genClass = "block__face--js" } = {}) {
    // Remove previously generated faces so resize can rebuild cleanly
    el.querySelectorAll(`.${genClass}`).forEach((f) => f.remove());

    const W = el.clientWidth;
    const H = el.clientHeight;
    const T = depth;
    if (!W || !H) return;

    el.style.setProperty("--td", `${T}px`);

    const half = T / 2;

    // Every face is centred on the element, then rotated/translated
    // into place — the front face is lifted by translateZ(--td / 2)
    // via CSS, so only the other five faces are generated here.
    const faces = [
      { w: T, h: H, x: `rotateY(90deg) translateZ(${W / 2}px)` },    // right
      { w: T, h: H, x: `rotateY(-90deg) translateZ(${W / 2}px)` },   // left
      { w: W, h: T, x: `rotateX(90deg) translateZ(${H / 2}px)` },    // top
      { w: W, h: T, x: `rotateX(-90deg) translateZ(${H / 2}px)` },   // bottom
      { w: W, h: H, x: `rotateY(180deg) translateZ(${half}px)` }     // back
    ];

    faces.forEach((f) => {
      const d = document.createElement("div");
      d.className = `${sideClass} ${genClass}`;
      d.style.width = `${f.w}px`;
      d.style.height = `${f.h}px`;
      d.style.left = `${(W - f.w) / 2}px`;
      d.style.top = `${(H - f.h) / 2}px`;
      d.style.transform = f.x;
      el.appendChild(d);
    });
  }

  /**
   * Extrude every element matching `selector`.
   */
  function extrudeAll(selector, options) {
    document.querySelectorAll(selector).forEach((el) => extrude(el, options));
  }

  return { extrude, extrudeAll };
})();
