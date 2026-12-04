# Marrow Desk

A study site for Part 4 of *Harrison's Principles of Internal Medicine*, 22nd edition: Oncology and Hematology, chapters 73–123.

The notes are original prose built from that part. They are not the textbook. Counts and classifications follow the 22nd edition. The drawings are original schematics.

## Run it

```bash
npm install
npm run dev
```

## GitHub Pages

This folder is the repository. It is not a subfolder of another site. The repository name has to stay `harrisions-internal-med-p4`, because the built asset URLs start with that path.

Published address: `https://<user>.github.io/harrisions-internal-med-p4/`

In the repository settings, set Pages to deploy from GitHub Actions, then push `main`. The workflow builds `dist/` and publishes that. Do not point Pages at the branch root. The source `index.html` is the Vite entry, and GitHub will not compile it.

Routing is in the URL hash (`#/chapter/083`), so chapter links do not need a server rewrite. `404.html` is a copy of the app, and `.nojekyll` is included so Pages does not run Jekyll on the build.

## Devices the layout is written for

- Samsung Galaxy S26 Ultra, portrait and landscape
- Samsung Galaxy Tab S9 11 inch, portrait and landscape
- MSI Bravo 15 at 125% and 150% scale
- A 24 inch 1080p monitor at 100% scale
- iPhone 12, portrait and landscape

## What this is not

It is not a copy of the book, and it is not advice for a specific patient. Doses in the notes appear only when the chapter states them. Check a current source before you order anything.
