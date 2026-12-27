/* ============================================================
   ROBOT — VIKRAM greeting & persistent assistant
   ------------------------------------------------------------
   - Entrance greeting bubble + wave gesture
   - Fixed mini-assistant that introduces each section once
   - Click for context-aware messages; never blocks browsing
   ============================================================ */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const heroRobot = document.getElementById("heroRobot");
  const greeting = document.getElementById("greeting");
  const greetingCta = document.getElementById("greetingExplore");
  const assistant = document.getElementById("assistant");
  const assistantBubble = document.getElementById("assistantBubble");
  const assistantText = document.getElementById("assistantText");
  const assistantBtn = document.getElementById("assistantRobot");
  const assistantClose = document.getElementById("assistantClose");

  /* ---------- Context lines ---------- */

  const LINES = {
    about: "That's Vikram — the human behind all the code. Scroll on!",
    skills: "These are the tools Vikram builds with. Hover a logo for details!",
    projects: "Three projects — Humanly, Flux Motion and UrbanWear. My personal favourite is Flux Motion.",
    education: "Vikram is pursuing B.E. Computer Science & Engineering at Saveetha University.",
    achievements: "100+ on HackerRank and 150+ on LeetCode — steady practice really pays off.",
    contact: "Everything you need to reach Vikram is right here. Go say hi!",
    default: "Welcome! I'm VIKRAM, Vikram's portfolio assistant. Browse freely!"
  };

  let greeted = false;
  let currentSection = "default";
  const introduced = new Set();
  let hideTimer = null;

  /* ---------- Entrance greeting ---------- */

  function activateAssistant() {
    assistant?.classList.add("is-visible");
  }

  function showGreeting() {
    // Mobile / reduced-motion: skip the hero greeting, go straight
    // to the persistent assistant.
    if (!greeting || reducedMotion.matches || window.innerWidth <= 1020) {
      greeted = true;
      setTimeout(activateAssistant, 800);
      return;
    }
    setTimeout(() => {
      greeting.classList.add("is-show");
      heroRobot?.classList.add("is-waving");
    }, 1100);
  }

  function dismissGreeting() {
    if (greeted) return;
    greeted = true;

    greeting?.classList.remove("is-show");
    heroRobot?.classList.remove("is-waving");
    heroRobot?.classList.add("is-done");

    // Hand over to the persistent assistant
    setTimeout(activateAssistant, 450);
  }

  greetingCta?.addEventListener("click", () => {
    dismissGreeting();
    document.querySelector("#sections-root section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Main hero CTA also counts as "let's explore"
  document.getElementById("exploreBtn")?.addEventListener("click", dismissGreeting);

  /* ---------- Assistant bubble ---------- */

  function showBubble(text, sticky = false) {
    if (!assistantBubble || !assistantText) return;
    clearTimeout(hideTimer);
    assistantText.textContent = text;
    assistantBubble.classList.add("is-open");

    if (!sticky) {
      hideTimer = setTimeout(() => {
        assistantBubble.classList.remove("is-open");
      }, 6500);
    }
  }

  function hideBubble() {
    clearTimeout(hideTimer);
    assistantBubble?.classList.remove("is-open");
  }

  assistantBtn?.addEventListener("click", () => {
    const open = assistantBubble?.classList.contains("is-open");
    if (open) {
      hideBubble();
    } else {
      showBubble(LINES[currentSection] || LINES.default, true);
    }
  });

  // Close button + quick section links inside the bubble
  assistantClose?.addEventListener("click", hideBubble);

  document.querySelectorAll(".assistant__link").forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.getElementById(link.dataset.goto);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      hideBubble();
    });
  });

  // Clicking anywhere else dismisses a pinned bubble
  document.addEventListener("click", (e) => {
    if (!assistant?.contains(e.target)) hideBubble();
  });

  /* ---------- Section-aware intros ---------- */

  function introFor(sectionId) {
    if (!sectionId || sectionId === "top") return LINES.default;
    return LINES[sectionId] || LINES.default;
  }

  function initSectionObserver() {
    const sections = document.querySelectorAll("#sections-root section[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          currentSection = id;

          // Introduce each section once, only after greeting is done
          if (greeted && !introduced.has(id) && assistant?.classList.contains("is-visible")) {
            introduced.add(id);
            showBubble(introFor(id));
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Boot ---------- */

  function init() {
    showGreeting();
    initSectionObserver();
  }

  // Re-observe after async section injection
  window.__portfolioRobot = { refresh: initSectionObserver };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
