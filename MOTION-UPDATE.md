# AquaMind AI | Motion enhancement

This is an additive patch for the Editorial V2 design. It does not replace the hero, site data, videos, logo, developer profile, or existing links.

1. Extract this archive into the project root.
2. In `src/main.tsx`, add `import { MotionEnhancer } from './components/MotionEnhancer'` with the other imports.
3. Add `<MotionEnhancer />` directly after `<App />` within `<StrictMode>`.
4. Run `npm.cmd run build` and `npm.cmd run lint`. Refresh the running development server's page.

Features: subtle one-time section entrances, chart draw on view and metric change, button/link hover feedback, disclosure animations, sticky navigation with current section indication, reading-progress line, reduced-motion support, cleanup on React unmount.

The module uses native browser APIs and CSS, with no new package dependency. Existing content remains visible without enhancement. The animation choices and sticky header are design decisions. Strict DOM TypeScript check and syntax transpilation passed. Isolated Chromium tests passed for desktop (1440px), mobile (360px), and reduced-motion mode, including initial animations, chart metric changes, active navigation, cleanup, and JavaScript errors. The isolated harness invokes the motion engine directly using a locally transpiled reference page; the full React 19 / Vite 8 production build and Oxlint still need verification on the target computer.
