# Trust Center and grouped navigation

Extract into the existing Showcase root. Requires the Investigation Lab and Architecture/Product Tour updates to be installed and activated. Run `node scripts/activate-trust-center.cjs`, then `npm.cmd run build` and `npm.cmd run lint`. The activation replaces only the old Evidence mount in App.tsx and extends the optional motion section tracking. It makes a backup before editing. No new dependencies. The navbar and its CSS are replaced intentionally. No changes to site.ts, videos, Hero, personal identity, datasets, or agent backend.

Current menu: Product (sample case, case library, product tour), Technology (architecture, trust center, safety), Resources (existing specification, source code, evaluation report), Project films, About, Try AquaMind AI. Future sections will be added to their groups when implemented; no dead placeholders.

Results are sourced from the supplied AquaMindAI-Agent-main(4) archive. They are historical records rather than newly run tests or live service checks; independent field validation remains pending. Original evidence links point to main and may change over time.
