# PROJECT MASTER PROMPT — Vikram Adhikari Portfolio

> Reference document capturing the approved master specification.
> Milestones are developed in order; each requires approval before proceeding.

## Objective

Immersive, futuristic, elegant personal portfolio — a cohesive **3D visual
identity across every section**, not a flat site with one 3D object.
Premium creative-studio quality. Vanilla HTML5/CSS3/JS only.

## Person

- **Vikram Adhikari** — B.E. Computer Science & Engineering
- Saveetha School of Engineering, Saveetha University — 2024–2028 — CGPA 8.2
- Interests: Software Development, AI, ML, Frontend, Computer Vision,
  Problem Solving, Full-Stack
- GitHub: https://github.com/VikramAdhikari26
- LinkedIn: https://www.linkedin.com/in/r-vikram-adhikari-0b0031388/
- Email: vikramadhikari26@gmail.com · Phone: 8667468109
- **No fabricated information, projects, links or metrics.**

## Stack & restrictions

- HTML5, CSS3, Vanilla JavaScript. **No React/Next/Vue/Angular, no build step.**
- CSS 3D (`perspective`, `preserve-3d`) for interface elements.
- Three.js permitted for major 3D environments only (hybrid architecture).
- Vanilla JS for interactions/navigation. Lightweight, modular, documented.

## Design identity

- Direction: **futuristic + elegant + immersive + premium**
- NOT: gaming, cyberpunk, generic portfolio, flat resume
- Palette: deep midnight graphite bg, dark blue-grey secondary,
  accents = electric blue / refined violet / cool cyan / soft silver /
  subtle lavender. Muted whites & light greys for text.
- Lighting: minimal but effective — soft ambient, controlled rim,
  subtle gradients, natural shadows. No neon, no bloom, no glow overload.

## Global 3D requirement

Every section (entrance, about, skills, projects, experience, education,
achievements, contact) must have a dimensional treatment: layered panels,
floating elements, perspective layouts, depth hovers, spatial backgrounds.
Restrained motion — nothing spins constantly.

## Section requirements

- **Entrance**: cinematic, name/role/tagline, EXPLORE MY WORLD → CTA,
  availability badge, scroll indicator, abstract 3D object, dimensional bg.
- **About**: dimensional profile panel, layered cards, verified facts only.
- **Skills**: floating 3D **recognisable technology logos** (C, C++, Python,
  Java, HTML, CSS, JS, Next.js, Git, GitHub, VS Code, MySQL, OpenCV,
  MediaPipe, Three.js where genuine). Hover → info panel (name, category,
  verified proficiency only). Logo is the primary visual, not text.
  Balanced, intentional arrangement — not chaotic.
- **Projects** (only these three):
  1. **Humanly** — AI humanised-writing platform
  2. **Flux Motion** — OpenCV + MediaPipe hand-gesture particle control
  3. **UrbanWear** — e-commerce, labelled "Currently Under Development"
  Dimensional panels, hover depth, tech list, status, links only if real.
  EXCLUDE: Vari-360, Audio Volume Detector, IDR System, IoT Agriculture.
- **Experience**: KAYNES TECHNOLOGY — Electronic Manufacturing internship,
  30 days. 3D timeline/panel. No invented duties.
- **Education**: B.E. CSE, Saveetha — 2024–2028 — CGPA 8.2. Dimensional panel.
- **Achievements**: HackerRank 100+, LeetCode 150+. Dimensional cards.
- **Contact**: email, phone, GitHub, LinkedIn — working links only,
  no fake forms/buttons.

## Navigation

Clean premium nav matching the 3D identity; smooth transitions, active-section
indicator, responsive, accessible.

## Animation system

Smooth entrances, controlled floats, perspective motion, scroll triggers.
No aggressive loops, no heavy particles, respect `prefers-reduced-motion`.

## Folder structure

```
Vikram-Portfolio/
├── index.html
├── assets/{images/{profile,projects,backgrounds}, icons/technologies, models, fonts}
├── css/{variables,reset,main,entrance,about,skills,projects,experience,
│        education,achievements,contact,animations,responsive}.css
├── js/{main,entrance,animations,interactions,navigation}.js
│   └── 3d/{scene-manager,object-interactions}.js
├── sections/{about,skills,projects,experience,education,achievements,contact}.html
├── documents/resume.pdf
├── README.md, CHANGELOG.md, PROJECT_MASTER_PROMPT.md
```

## Responsiveness & performance

- Desktop/laptop/tablet/Android/iPhone. Keep 3D identity on mobile via
  simplified rendering — don't strip it. No horizontal overflow.
- Optimised geometry, controlled loops, lazy loading, no memory leaks,
  graceful fallback if WebGL unavailable.

## Milestones (approval required between each)

1. Project setup & folder creation
2. Global visual system & colour palette
3. 3D entrance screen
4. About — 3D composition
5. Skills — floating 3D technology logos
6. Projects — dimensional presentations
7. Experience
8. Education
9. Achievements
10. Contact
11. Global transitions & navigation
12. Responsive optimisation
13. Performance & final QA
