# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased] — Master spec v2 (immersive 3D)

### Added
- `PROJECT_MASTER_PROMPT.md` — condensed master specification
- Per-section stylesheets: `about.css`, `skills.css`, `projects.css`,
  `experience.css`, `education.css`, `achievements.css`, `contact.css`
  (section styles moved out of `main.css`; stubs pending their milestones)
- `sections/achievements.html` stub (HackerRank 100+, LeetCode 150+ — pending)
- `js/navigation.js` — navigation scaffold (phase 11)
- `js/3d/scene-manager.js` — shared `Portfolio3D.extrude/extrudeAll` helper
  for CSS-3D extruded blocks
- `js/3d/object-interactions.js` — cursor tilt + extrusion rebuilds
  (moved out of `interactions.js`)
- `assets/icons/technologies/` — icons relocated per new structure
- `assets/models/` — reserved for future WebGL assets

### Changed
- **Colour system v2**: brass accent replaced with midnight graphite bg
  (`#0b0e15`), dark blue-grey surfaces, electric blue `#5b8cff`,
  violet `#8b5cf6`, cyan `#43d9e8` accents; richer centred background glows
- Entrance recoloured to blue/violet; crystal faces now blue→violet gradient,
  outer ring violet, glow layered blue+violet
- `main.js` section order now includes achievements before contact
- `interactions.js` slimmed to global concerns only

### Added (Phase 4 — About 3D)
- `.about` perspective stage; profile card is now a dimensional panel:
  permanent subtle tilt, cursor-tracked tilt via `data-tilt`, hover lift,
  two layered depth planes (`::before`/`::after` at −18px/−40px)
- Floating geometric accents: dashed orbit ring (blue, slow spin) and a
  violet shard (floating gem) — hidden on small phones, dimmed on tablets
- `data-tilt` support added to `object-interactions.js` (generic 3D hover)
- `.about__card` scroll-reveal via IntersectionObserver (opacity-only,
  preserves 3D transform)
- `accentSpin` / `shardFloat` keyframes

### Added (Phase 5 — Skills 3D logos)
- Skills rebuilt as logo-only floating 3D tiles grouped into four category
  clusters (Languages, Web Development, Tools, Vision & 3D) inside one
  shared perspective stage
- 15 brand-colour SVG logos self-hosted in `assets/icons/technologies/`
  (added C, C++, Java, MySQL, Next.js, Three.js)
- Hover/focus info panel per tile: technology name + category
  (no proficiency claims — none verified)
- Tiles are keyboard-focusable (`tabindex`, `aria-label`)
- Category labels, larger 44px icons, tip panel at translateZ(48px)
- Skills rows respaced: horizontal bands with divider lines and larger gaps

### Added (Phase 6 — Projects)
- `sections/projects.html`: Humanly, Flux Motion, UrbanWear — the only
  approved projects; UrbanWear badged "Currently Under Development"
- `css/projects.css`: dimensional project panels — permanent tilt,
  cursor-tracked tilt, layered depth planes, per-project CSS visual motifs
  (text-lines/caret for Humanly, drifting particle field for Flux Motion,
  product grid for UrbanWear)
- Tech chips use verified stacks: Humanly = Next.js/React/TypeScript/
  Tailwind (from package.json); Flux Motion = OpenCV/MediaPipe/CV;
  UrbanWear = HTML/CSS/JS
- `.project-card` added to scroll-reveal observer; `particleDrift` keyframes
- Note: no project links added — none verified yet

### Changed (Refinement pass)
- **Robot realism**: sleeker head with embedded dark visor, glowing eye
  slits, chest seam paneling, slimmer arms, thruster lights on base,
  subtle head-look idle animation
- **Assistant panel upgraded**: close button (×), quick-nav links
  (About/Skills/Projects/Contact), pinned-bubble dismiss on outside click
- **Mobile fix**: greeting skipped ≤1020px — assistant now activates
  automatically on mobile/reduced-motion instead of never appearing
- **Removed decorative floats**: About ring+shard accents and Education
  ring+shard accents deleted (CSS + markup + responsive rules)
- Particle drift animation disabled on ≤640px for lighter mobile load
- Education: removed floating graduation-cap element (user request)
- Contact: LinkedIn URL updated to linkedin.com/in/vikramadhikari26

### Added (VIKRAM robot + full 3D pass)
- `css/robot.css` + `js/robot.js`: VIKRAM — a CSS-built 3D robot character
  (LED eyes, antenna, glowing core, waving arm) with:
  - Entrance greeting bubble ("Hey there! 👋 ... I'm VIKRAM") +
    "Let's Explore →" CTA that dismisses it and starts the tour
  - Persistent fixed assistant widget (bottom-right) that appears after
    the greeting and introduces each section once via context-aware
    messages; click for the current section's line
- Education rebuilt as immersive 3D environment: CSS mortarboard
  graduation cap, floating Duration/CGPA panels at varied depths,
  main dimensional card — timeline removed per new spec
- `sections/contact.html` + `contact.css`: four dimensional contact
  panels (email, phone, GitHub, LinkedIn) — all working links, extruded
  icon tiles via `Portfolio3D.extrude`
- `sections/achievements.html` + `achievements.css`: dimensional badge
  cards — HackerRank 100+, LeetCode 150+ with brand icons
- Skills regrouped per spec: Programming Languages / Web Technologies /
  Development Tools / Computer Vision / Additional Technology; tooltip
  now shows name + category + short description
- New icons: c, cplusplus, java, mysql, nextdotjs, threedotjs, linkedin,
  hackerrank, leetcode

### Changed
- Contact icon tiles (64px, 10px depth) extruded via shared scene-manager
- `.contact-card`, `.achv-card` added to scroll-reveal observer

### Added (Phase 8 — Education)
- `sections/education.html` + `css/education.css`: dimensional timeline rail
  (gradient line, diamond nodes, 2024/2028 markers) beside a 3D education
  panel — permanent tilt, cursor tilt, layered depth planes
- Verified content only: B.E. CSE, Saveetha School of Engineering,
  Saveetha University, 2024–2028, CGPA 8.2
- `.edu__card` added to scroll-reveal observer; responsive rail collapse

### Removed
- Experience section — user confirmed no professional experience yet
  (Kaynes internship not done). Removed from `main.js` section loader;
  `sections/experience.html` and `experience.css` kept as stubs

---

## [Unreleased] — v1 (initial build)

### Added
- About section (`sections/about.html`): intro copy, profile card with monogram, verified facts (degree, institution, duration, CGPA) and focus-area chips
- About styles in `main.css`, reveal stagger helpers in `animations.css`, responsive rules in `responsive.css`
- Scroll indicator now appears automatically once sections exist; Explore button scrolls to the first section
- Skills section (`sections/skills.html`): reimagined as a 3D tile field — 13 floating CSS-3D tiles at varied depths with brand SVG icons (self-hosted in `assets/icons/`) and typographic tiles for non-brand skills; cursor-tilt interaction, staggered float, scroll-reveal
- `tileFloat` keyframes (animations.css), delegated tilt handler (interactions.js), `.skill-tile` reveal observer (animations.js)
- Skill tiles are now true extruded 3D blocks — JS-generated side/top/bottom/back faces (16px depth) in `interactions.js`, rebuilt on resize
- Icons switched to brand-coloured SVGs (self-hosted in `assets/icons/`)
- Complete project folder structure (`assets/`, `css/`, `js/`, `sections/`, `documents/`)
- Global design system: `variables.css` (colour, typography, spacing, motion tokens), `reset.css`, `main.css`
- Entrance screen (`index.html` + `entrance.css`):
  - Hero typography: name, role, tagline, availability badge
  - "EXPLORE MY WORLD" CTA button with hover sweep
  - Scroll indicator
  - Understated CSS-only 3D element (crystal + orbital rings) with float/spin animation
  - Staggered entrance reveal, ambient grid drift, soft glow
  - Subtle mouse parallax (desktop pointers only)
- `animations.css` — reusable keyframes and `.reveal` scroll-reveal helper
- `responsive.css` — tablet/mobile breakpoints, overflow guard, `prefers-reduced-motion`
- `js/main.js` — init + fetch-based section loader for `sections/*.html`
- `js/entrance.js` — entrance reveal, parallax, Explore button scroll
- `js/animations.js` — IntersectionObserver scroll reveals
- `js/interactions.js` — smooth anchors, Escape-key helper
- `sections/` stubs for about, skills, projects, experience, education, contact
- README with structure, run instructions and tech list

### Fixed
- 3D crystal: top face was missing (duplicated front face transform), breaking the cube edges — now a proper closed cube
- Ring satellite dot repositioned onto the ring's orbit path
- Scroll indicator hidden until real sections exist (was implying scrollable content)
- Explore button shows a brief "soon" state when no sections are loaded yet
- `overflow-x: hidden` applied globally on body (was mobile-only)
- Removed body background gradients — they tinted viewport edges in fullscreen; entrance keeps its own centered glow/grid for depth
- 3D crystal moved to centre stage, behind the hero name (was right-of-centre), slightly larger

### Notes
- Entrance milestone only — awaiting approval before About section.
- No dependencies added. No frameworks.
