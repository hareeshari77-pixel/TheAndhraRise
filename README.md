# TheAndhraRise

The source for [theandhrarise.com](https://theandhrarise.com), an interactive history of the Telugu lands with an Amaravati capital section and a 3D Amaravati story.

## Folders

- **`website/`** is the static site that Netlify publishes. It has no build step.
- **`data-src/amaravati/`** holds the Amaravati log (`log.jsonl`), the status board (`status.json`), the milestones and the scripts that build `website/data/amaravati.json`.
- **`tools/crda/`** has the scripts that turned APCRDA's master plan PDFs into the zoning map and the 3D city data.
- **`tools/3d/`** has the source of the 3D Amaravati story, `website/story3d.js`. To rebuild it: `npm i three@0.170.0 esbuild@0.24.0 && npx esbuild story3d.js --bundle --format=esm --minify --target=es2019 --outfile=../../website/story3d.js`.

## Updating

See [UPDATING.md](UPDATING.md). Weekly updates arrive as pull requests, and merging one into `main` publishes it.
