# AquaMind AI - Interactive Investigation Lab

A scoped update for the existing Editorial Showcase, following the dashboard mosaic and motion updates. No new dependencies or changes to the product backend. Extract at the project root, then run:

```powershell
node scripts/activate-investigation-lab.cjs
node scripts/check-investigation-data.cjs
npm.cmd run build
npm.cmd run lint
```

The installer inserts the section after `CaseStudy` and a Case library navigation entry. It checks the expected anchors before writing, keeps backups of App.tsx and Navbar.tsx in the operating-system temporary folder, and can be run repeatedly. It does not change Hero.tsx, site.ts, video settings, motion, logos, or existing images. If the expected anchors are missing it exits without editing existing files. Open `http://localhost:5173/#investigation-lab` in the existing Vite server. Do not start a second dev process.

## Data and interpretation

Derived from the provided `AquaMindAI-Agent-main(4).zip`:
- `data/scenario_manifest.json` and 8 original CSVs, 2,016 readings each (16,128 total across datasets, including the compatibility case). Arithmetic daily means group UTC dates and use 288 readings/day; salt-rejection change is expressed in percentage points, flow and pressure drop in relative percent.
- `evidence/diagnostic_scenario_evaluation.txt`: all 8 recorded results, counts and audit status. 7 outcome labels; `membrane_fouling.csv` is a compatibility case, not a new diagnosis. `unclassified_abnormal.csv` is evaluation replay, not a live runtime observation.
- `traces/source_grounded_fouling.jsonl`, `traces/normal_operation.jsonl`, `traces/membrane_integrity.jsonl`: actual recorded tool observations and report recommendations. Playback timing is a presentation animation, not recorded execution duration. Five cases without matching detailed traces are shown as evaluation summaries only.
- No field deployment or independently established field diagnostic accuracy is claimed. The lab is static and requires no API key or operational data upload. Live investigations remain in the linked websites.

## QA

Verified source-derived labels, CSV rows and daily means, trace ordering, installer idempotency, and TypeScript transpilation. Interactive QA used an isolated Chromium render with React 18, not the target Vite/React 19 toolchain. Tested 8 cases, 24 metric views, seven-step manual replay, automatic play/pause, reset, filtering, and the insufficient-evidence boundary at desktop and mobile widths. The full target production build and Oxlint must be run locally. External links and actual live service availability were not tested.
