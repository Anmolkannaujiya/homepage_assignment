# RoboFlow

A conceptual premium landing page for an intelligent robotic workcell platform.

## Overview

RoboFlow explores how robotics, computer vision, AI, and industrial automation
can be represented through a modern, production-quality product interface.

The conceptual product story is **SEE → THINK → MOVE**:

- **SEE** — Cameras and sensors understand the physical environment
- **THINK** — AI and planning systems interpret information and make decisions
- **MOVE** — Controllers and robots execute the resulting action

## Tech Stack

- HTML5 (semantic)
- CSS3 (custom properties, animations, responsive design)
- Vanilla JavaScript (no frameworks)

## Features

- Responsive landing page (390px mobile — 1440px desktop)
- Interactive robotic workcell visualization (SVG + CSS + JS)
- Interactive product dashboard with pipeline tabs
- Mobile navigation with keyboard and Escape support
- Scroll-based reveal animations (IntersectionObserver)
- Workflow line animation
- Navbar scroll behaviour with backdrop blur
- Accessibility: ARIA labels, keyboard navigation, reduced-motion support
- Easter egg (click the logo 5 times)
- Zero horizontal scrolling at any viewport

## Project Structure

```
roboflow/
├── index.html         Main HTML document
├── style.css          All styles, organised by section
├── script.js          Vanilla JS modules
├── DECISIONS.md       Design and implementation decisions
├── README.md          This file
└── assets/
    └── logo.svg       SVG logo mark
```

## Running Locally

Open `index.html` directly in any modern browser — no build step required.

Alternatively, use any static file server:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deployment

The site is a static build with no dependencies.

Deploy to **Vercel**, **Netlify**, or any static hosting:

```bash
# Vercel
npx vercel --prod

# Netlify
netlify deploy --prod --dir .
```

## Honesty Note

This is a concept project. RoboFlow has no real customers, deployments, or
commercial partnerships. Numbers shown in the dashboard are illustrative
demonstration data only, clearly labelled as such in the interface.
