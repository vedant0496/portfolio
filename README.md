# Vedant Kaushik — Portfolio

Personal portfolio website for **Vedant Kaushik**, a Senior AI & Backend Engineer working on agent platforms, retrieval pipelines, and distributed network systems.

**Live stack:** Next.js 14 · React Three Fiber · Framer Motion · Lenis · Tailwind CSS

---

## Features

- **Morphing particle field** — one GPU point cloud (React Three Fiber + custom GLSL) that blends between five tech shapes as you scroll: a microchip, a code editor, a row of server racks, a data bus of moving packets and a `</>` symbol
- **Editorial layout** — monospaced labels, numbered chapters, a full-width wordmark and serif-italic accents on a warm black/gold palette with film grain
- **Selected work** — seven project chapters, each with a scroll-tilting "spec card" showing the system's flow and headline metric
- **Path** — career timeline plus a dual marquee of the stack
- **Contact** — email, links and a live "session telemetry" panel that never leaves the browser
- Smooth scrolling (Lenis), first-visit loader, and full `prefers-reduced-motion` support

Content (projects, metrics, timeline, stack, links) lives in [`src/data/portfolio.js`](src/data/portfolio.js).

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router, static export) |
| 3D / WebGL | Three.js, React Three Fiber, custom GLSL shaders |
| Motion | Framer Motion, Lenis |
| Styling | Tailwind CSS |
| Fonts | Inter Tight, Instrument Serif, JetBrains Mono |

## Getting Started

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build    # export the production site to out/
npx serve out    # preview the static export
```

## Contact

- **Email:** vedant.1610183@gmail.com
- **LinkedIn:** [linkedin.com/in/vedant0496](https://linkedin.com/in/vedant0496)
- **GitHub:** [github.com/vedant0496](https://github.com/vedant0496)
