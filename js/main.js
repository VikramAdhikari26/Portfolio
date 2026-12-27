/* ============================================================
   MAIN — Site initialisation & section loading
   ============================================================ */

(function () {
  "use strict";

  const root = document.getElementById("sections-root");

  /**
   * Ordered list of section partials.
   * Each file lives in sections/ and is injected into #sections-root
   * once implemented. Empty/missing files are skipped silently.
   */
  const SECTIONS = [
    { file: "sections/about.html",      id: "about" },
    { file: "sections/skills.html",     id: "skills" },
    { file: "sections/projects.html",   id: "projects" },
    // Experience section removed — no professional experience yet
    { file: "sections/education.html",  id: "education" },
    { file: "sections/achievements.html", id: "achievements" },
    { file: "sections/contact.html",    id: "contact" }
  ];

  async function loadSections() {
    if (!root) return;

    for (const { file, id } of SECTIONS) {
      try {
        const res = await fetch(file, { cache: "no-cache" });
        if (!res.ok) continue;
        const html = await res.text();
        // Skip files that contain only comments (unimplemented sections)
        const content = html.replace(/<!--[\s\S]*?-->/g, "").trim();
        if (!content) continue;

        const wrapper = document.createElement("section");
        wrapper.id = id;
        wrapper.className = "section";
        wrapper.innerHTML = html;
        root.appendChild(wrapper);
      } catch (err) {
        // file:// or missing file — section simply isn't rendered yet
      }
    }

    document.body.classList.toggle(
      "has-sections",
      Boolean(root.querySelector("section"))
    );

    if (window.__portfolioAnimations) {
      window.__portfolioAnimations.refresh();
    }
    if (window.__portfolioObjectInteractions) {
      window.__portfolioObjectInteractions.refresh();
    }
    if (window.__portfolioRobot) {
      window.__portfolioRobot.refresh();
    }
  }

  function init() {
    loadSections();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
