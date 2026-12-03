# AquaMind AI - Launch readiness update

Install after the Trust Center update. Extract this ZIP into the existing AquaMindAI-Showcase project. It adds new files and does not replace App.tsx, Navbar.tsx, site.ts, videos, branding, or package.json. Activation modifies only App.tsx, Navbar.tsx, index.html and optionally siteMotion.ts after checking the expected previous structure; backups are saved in the system temporary directory. No additional dependencies are needed.

```powershell
node scripts/activate-launch-readiness.cjs
npm.cmd run build
npm.cmd run lint
node scripts/check-launch-readiness.cjs
```

Use the existing development server, or run `npm.cmd run preview -- --port 4175 --strictPort` after stopping any previous preview on that port. Open `/#documentation`, `/#impact`, and `/#collaboration` on the appropriate local port. The preview server serves the last successful production build, so rebuild after changing files.

## Public URL and SEO

Once the official public URL has been chosen, configure it with:

```powershell
node scripts/configure-site-url.cjs https://xmohamedtariq.github.io/AquaMindAI-Showcase/
npm.cmd run build
node scripts/check-launch-readiness.cjs
```

The URL above is proposed, not a verified published address. Substitute the actual deployment URL if different. The script generates canonical and Open Graph image URLs, a sitemap, and robots.txt. On a project subpath, crawlers look for robots.txt at the host root, so submit the sitemap directly if necessary. Verify the image and sitemap after deployment. The share image uses the supplied AquaMind dashboard screenshot and brand mark.

## Final acceptance checklist (run on the real website)

- Build and lint pass; launch-readiness checks pass; earlier investigation-data checks pass.
- Desktop and mobile navigation: Product -> Impact calculator, Resources -> Documentation / Collaboration. Check all internal sections and actual external destinations.
- Documentation: search CSV and MCP; category filters; expand guides; open pinned source links; download the synthetic sample CSV.
- Calculator: defaults 1000 m3/day, 18%, $0.65/m3, 30 days -> $3,510 gross production value lost. Try 0% and 100% decline, blank and invalid values, then Reset. This is an illustrative calculation, not measured savings or net ROI.
- Collaboration: LinkedIn and portfolio links open. No plant data or confidential information is submitted through this section.
- Previous functionality: case library, replay, architecture, product tour, trust records, dashboard mosaic, motion, MT links, video placeholders.
- View at widths 360, 768, 1024 and 1440 px; test keyboard, focus, reduced motion, readable color contrast and no horizontal scroll.
- Run Lighthouse on the deployed production build. Record actual scores; do not use targets as results.
- Check both real AquaMind websites and complete one synthetic investigation. The website showcase does not perform live diagnosis.
- After the official public URL is live, check metadata, social preview, sitemap and HTTP links. Upload the two films last.

## Verification scope

Activation and repeat activation succeeded on a reconstruction of previous patches. 17 local code/data checks passed before setting the URL; 18 after configuring the proposed URL in the test copy. Production dist checks were skipped because the user's dependency installation is not available here. Browser navigation to local HTTP and local files was blocked by the environment; the available isolated React runtime was too old to render the hooks-based project. No full browser or Lighthouse result is claimed. The actual user's current local source files have not been inspected. Check the above locally before publication.

Documentation is grounded in the supplied agent archive at revision 13ecd0c071bcea83188a5e8a4a9b5cf5f076292f. Source links are pinned to that revision; verify their online availability before launch.
