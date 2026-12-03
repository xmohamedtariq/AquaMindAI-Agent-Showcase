# AquaMind AI - controlled GitHub Pages release

Extract this patch into the existing Showcase folder. It adds a manual-release workflow and a static artifact preflight, and includes the previous Node-compatible QA fix. No source UI, videos, images, Vite config, package.json or package-lock.json are replaced. No new dependency is required.

## Local release candidate (PowerShell)

Run commands individually and stop on any nonzero exit code:

```powershell
node scripts/configure-site-url.cjs https://xmohamedtariq.github.io/AquaMindAI-Showcase/
npm.cmd run build
npm.cmd run lint
node scripts/check-investigation-data.cjs
node scripts/check-launch-readiness.cjs
node scripts/check-public-release.cjs https://xmohamedtariq.github.io/AquaMindAI-Showcase/
npm.cmd audit --audit-level=high
```

Expected launch-readiness count with canonical configured: 19 passed, 0 failed (includes the built artifact check and configured URL check). Static release preflight: 8 passed, 0 failed. These are expected, not observed on your computer. Do not run npm audit fix --force blindly. An advisory result or network error needs review. The preflight detects some common exposed file/key patterns in the built output; it is not a full source/dependency audit and cannot establish security. Review the actual files and Git staging before publishing, especially synthetic trace payloads, local configuration, logs and private data. Never publish keys, tokens or confidential operational data.

## Browser acceptance

Use existing preview at http://localhost:4175/ if working; rebuild and hard refresh. Check desktop and mobile widths, all nav dropdowns and anchors, chart interaction, investigation replay, documentation search, calculator (defaults $3,510), product tour, links, reduced motion, keyboard navigation and console errors. Run Lighthouse Desktop and Mobile in Chrome DevTools. Record actual results. Check both external agent interfaces and complete a synthetic investigation in the real agent. Video placeholders stay until the films are produced.

## First publication

Create an empty public GitHub repository named AquaMindAI-Showcase (do not initialize README or license). Review git status and the ignore file before staging; do not add node_modules, dist, .env files, backup archives, private logs or credentials. Commit only the approved Showcase sources, public assets, scripts and workflow, including package-lock.json. Use main as the default branch. If git already has a remote, verify it before pushing, never overwrite a different remote blindly. In GitHub Settings > Pages > Source choose GitHub Actions. In Actions select Deploy AquaMind Showcase > Run workflow on main. The workflow is manual by design; it uses the actual Pages URL to regenerate SEO, installs locked dependencies, builds, lints, checks data and artifact, audits dependencies, and deploys dist only after passing. Official action revisions are pinned to the Vite documentation example. The proposed URL is not yet verified live. Review Actions log on failure. Browser/Lighthouse and live checks are independent of CI.

## After deployment

Use the URL reported by the deployment. Open it in a private window, check all assets, verify sitemap.xml and images/social-preview.jpg, check both external agent links. Add the Showcase link to your existing portfolio project. Film and upload the Intro and Demo, put their IDs in src/data/site.ts, then rebuild and rerun the deployment workflow. Use the real URL in configure-site-url.cjs if it differs from the proposed one. A project-subpath robots.txt is not a host-root robots.txt; submit the sitemap URL directly where appropriate.
