# EduCore Study — Experiment Games Lab
**Standalone web app — separate from the main EduCore Study website**

Author: Timothy Chrispine Kangola  
Built for: MANEB Curriculum · 🇲🇼 Malawi

---

## Project Structure

```
educore-games/
├── index.html        ← Games Lab page (entry point)
├── css/
│   ├── style.css     ← Shared EduCore theme styles
│   └── games.css     ← Games Lab specific styles
├── js/
│   ├── main.js       ← Floating objects, scroll reveal, navbar
│   └── games.js      ← Subject filter tabs, notify modal, card tilt
├── img/
│   └── logo.png      ← App logo
└── README.md
```

## How to Run

Open `index.html` in any modern browser — no build step needed.

For a local server:
```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Features

- 17 experiment game cards across 7 MANEB subjects
- Subject filter tabs (Biology, Chemistry, Physics, Maths, Geography, History, Computer)
- Animated floating study objects background
- Coming Soon badges with pulsing indicators
- Lease release explainer — games attach to experiment cards when licensed
- Notify Me modal with email capture
- Subtle 3D card tilt on hover

## Game Release System

Each game card is tied to a specific MANEB experiment.  
When a game is built, reviewed, and **leased** (licensed), the Coming Soon pill  
is replaced by a live **▶ Play Now** button on the matching experiment card.
