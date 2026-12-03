# AquaMind AI — Editorial redesign

This overlay replaces the old dark homepage with an editorial light design based on the three reference screenshots. It is for the existing Vite React TypeScript project, not the Python agent repository.

1. Back up your existing `src` and `public` or commit the current work.
2. Extract the ZIP at the root of `D:\AquaMindAI-Showcase` (overwrite matching files).
3. Do not replace `package.json`, `package-lock.json` or `node_modules`. Existing `src/main.tsx` is retained.
4. Run `npm.cmd run build`, `npm.cmd run lint`, then open the running dev server or start it with `npm.cmd run dev`.

The site uses Instrument Serif and DM Sans from Google Fonts with system fallbacks. No fonts are bundled. If offline, typography differs slightly. The included photo is a low-resolution crop of the supplied reference. See public/images/PHOTO-CREDIT.txt. To obtain the original locally (if your connection allows):

```powershell
Invoke-WebRequest -Uri 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Reverse_osmosis_desalination_plant.JPG' -OutFile 'public/images/el-prat-plant-original.jpg'
```

Review the image and crop a landscape version before replacing `public/images/el-prat-plant.jpg`; preserve the credited license. The two video IDs in `src/data/site.ts` remain empty intentionally; set them to the published YouTube IDs. The `base: './'` Vite setting supports project subpaths. The local CSV is the project's synthetic data, not real plant telemetry. The linked source_grounded_fouling.jsonl is a recorded trace in the public agent repository. All verification statements refer to recorded evidence, not a current live check.
