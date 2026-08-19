# Design Decisions

## 1. Product Concept

RoboFlow was conceived as a conceptual robotics platform built around the idea that
intelligent workcells consist of three inseparable layers: **SEE → THINK → MOVE**.

This framing naturally structures the entire site — perception feeds intelligence,
intelligence drives execution. Every section reinforces this flow rather than treating
each technology as an isolated product feature.

## 2. Design Direction

The interface uses a dark, technical visual language inspired by engineering software
(think industrial HMI, CAD tools, and real-time telemetry dashboards) rather than
generic SaaS or AI aesthetics.

Key decisions:
- **No gradients on backgrounds** — the surface stays flat and structured
- **Accent color (`#B7FF3C`) used sparingly** — only for active states, status, and critical metrics
- **`Inter` typeface** — chosen for its technical clarity at small sizes and strong numeric rendering
- **Tight letter-spacing on labels (0.12–0.16em)** — gives the UI an engineered quality

The goal was a site that communicates "serious robotics product" in the first 3 seconds,
without relying on particle effects, glowing blobs, or cyberpunk aesthetics.

## 3. Product Visualization

Instead of stock photography, the hero and dashboard use custom SVG workcell diagrams.
This was a deliberate choice for three reasons:

1. **Honesty** — stock robot photos would imply real hardware deployments that don't exist
2. **Interactivity** — SVG elements can be directly wired to hover/click interactions
3. **Performance** — SVG stays sharp at any resolution with zero additional HTTP requests

The workcell visualization shows a 5-axis robot arm, a conveyor with parts, an overhead
vision camera with scan beam, and a data flow panel connecting VISION → AI ENGINE →
ROBOT CONTROLLER → ROBOT. All of these animate subtly without constant motion.

## 4. Honesty Constraints

This is a concept project. The implementation deliberately avoids:
- Fake customer logos or testimonials
- Fabricated user/revenue metrics
- Real company partnerships or endorsements

Numbers that appear inside the dashboard (97.8%, 8.4s, 18ms) are labelled explicitly as
"illustrative demonstration data" in a visible notice beneath the interface.

## 5. JavaScript Architecture

JavaScript is kept intentionally minimal — seven focused modules in a single `script.js`:

- Mobile navigation (with keyboard and Escape support)
- Navbar scroll state
- Workcell component interaction (hover + click/tap)
- Dashboard tab system (vanilla DOM, no React)
- Scroll reveal (`IntersectionObserver`, no library)
- Workflow line animation (`IntersectionObserver`)
- Easter egg (logo click × 5)

No framework was introduced. Each module is an IIFE to avoid global scope pollution.

## 6. Accessibility

- Full semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- `aria-label`, `aria-expanded`, `aria-pressed`, `aria-live` used throughout
- All interactive SVG components have `role="button"` and `tabindex="0"`
- Keyboard navigation supported everywhere (Enter/Space to activate, Escape to close)
- `prefers-reduced-motion` media query disables all CSS animations
- Visible `:focus-visible` states on all interactive elements

## 7. Trade-offs

Given time constraints, the workcell visualization is a frontend diagram rather than a
connected robotics simulation. With additional development, the interface could consume
real telemetry from a ROS2 node, a simulation environment (Gazebo, Isaac Sim), or an
OPC UA industrial data source.

The conveyor animation uses a CSS `translateX` loop rather than physics — sufficient
to communicate motion without requiring a canvas or WebGL context.

## 8. AI Usage

AI tools were used for implementation assistance, code generation, and exploring design
approaches. All generated code was reviewed, restructured, and manually tested. Final
design decisions, component architecture, accessibility implementation, and visual QA
were performed by the developer before submission.
