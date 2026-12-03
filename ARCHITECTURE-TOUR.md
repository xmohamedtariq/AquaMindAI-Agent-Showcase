# AquaMind Global V3 - Architecture and product tour

Extract into the existing project, then run `node scripts/activate-architecture-tour.cjs` from its root. The activation script checks the prior Mosaic image assets, updates only App.tsx, and makes a backup. Running again is safe. It preserves Navbar, hero, video IDs, case library, styles and existing identity.

Run `npm.cmd run build` and `npm.cmd run lint`. For a fresh production preview, use `npm.cmd run preview -- --port 4176 --strictPort`, then visit `http://localhost:4176/#technology` or `http://localhost:4176/#product-tour`.

The architecture describes the supplied AquaMind agent_spec.md and docs/REACT_RUNTIME.md. The tour reuses the supplied dashboard and five existing image crops. It does not run the agent or imply live plant telemetry. No dependencies are added.
