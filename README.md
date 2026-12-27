# Vikram Adhikari — Personal Portfolio

A premium, minimal-futuristic personal developer portfolio built with
**plain HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step.

## Project structure

```
Vikram-Portfolio/
├── index.html              # Main entry point
├── assets/
│   ├── images/             # profile/, projects/, backgrounds/
│   ├── icons/technologies/ # Brand SVG logos (self-hosted)
│   ├── models/             # Future WebGL assets
│   └── fonts/
├── css/
│   ├── variables.css       # Design tokens (colour, type, spacing, motion)
│   ├── reset.css           # Normalised baseline
│   ├── main.css            # Global layout, body atmosphere, base styles
│   ├── entrance.css        # Entrance screen styling + 3D element
│   ├── about.css … contact.css  # Per-section styles
│   ├── robot.css                # VIKRAM robot character & assistant
│   ├── animations.css      # Reusable keyframes & reveal helpers
│   └── responsive.css      # Breakpoints, mobile & reduced-motion
├── js/
│   ├── main.js             # Init + section loading
│   ├── entrance.js         # Entrance reveal, parallax, Explore button
│   ├── animations.js       # Scroll-reveal (IntersectionObserver)
│   ├── interactions.js     # Anchors, keyboard helpers
│   ├── navigation.js       # Nav scaffold (phase 11)
│   ├── robot.js            # VIKRAM greeting & assistant logic
│   └── 3d/
│       ├── scene-manager.js        # Shared CSS-3D extrusion helper
│       └── object-interactions.js  # Tile tilt + extrusion rebuilds
├── sections/               # Section partials injected into #sections-root
├── documents/              # resume.pdf
├── PROJECT_MASTER_PROMPT.md
└── README.md / CHANGELOG.md
```

## Running locally

Because sections are loaded via `fetch()`, serve the folder with any static
server (opening `index.html` directly via `file://` will not load sections):

```powershell
# Option 1 — Python
python -m http.server 8000

# Option 2 — Node
npx serve .
```

Then open http://localhost:8000

The entrance screen works standalone; future sections in `sections/` are
injected automatically by `js/main.js` once implemented.

## Technologies

- HTML5 (semantic markup)
- CSS3 (custom properties, 3D transforms, grid, masks)
- Vanilla JavaScript (ES2020+, no dependencies)
- Google Fonts: Space Grotesk + Inter (CDN)

## Design notes

- Midnight graphite palette with electric-blue / violet / cyan accents
- CSS-only 3D throughout (extruded blocks via `js/3d/scene-manager.js`)
- `prefers-reduced-motion` fully respected
- Keyboard accessible (skip link, visible focus)

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
