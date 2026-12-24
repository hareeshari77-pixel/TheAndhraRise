# TheAndhraRise

The source for [theandhrarise.com](https://theandhrarise.com), an interactive history of the Telugu lands with an Amaravati capital section and a 3D Amaravati story.

## Folders

- **`website/`** is the static site that Netlify publishes. It has no build step.
- **`data-src/amaravati/`** holds the Amaravati log (`log.jsonl`), the status board (`status.json`), the milestones and the scripts that build `website/data/amaravati.json`.
- **`tools/crda/`** has the scripts that turned APCRDA's master plan PDFs into the zoning map and the 3D city data.
- **`tools/3d/`** has the source of the 3D Amaravati story, `website/story3d.js`. To rebuild it: `npm i three@0.170.0 esbuild@0.24.0 && npx esbuild story3d.js --bundle --format=esm --minify --target=es2019 --outfile=../../website/story3d.js`.

## Updating

See [UPDATING.md](UPDATING.md). Weekly updates arrive as pull requests, and merging one into `main` publishes it.

## Born in… and the daily quiz

`website/born.html` and `website/quiz.html` read `website/data/born.json` and `website/data/quiz.json`.
Both are built from the site's own checked data (events, eras, Telugu labels) plus the table of chief
ministers and prime ministers inside the script. After changing events or leaders, rebuild with:

    python3 tools/play/build_play.py website

The quiz is the same for everyone each day (India time); quiz #1 was 10 December 2026.

## Reels

`tools/reels/` records vertical 1080×1920 videos from the 3D Amaravati story
(`plans.py` writes the timing and captions, `rec.py` records frames with Playwright; encode with ffmpeg).

## Home page journey and era chapters

The home page scroll journey reads `website/data/journey.json`; each era also has its own page in `website/era/`
with a share image in `website/og/`. After changing eras, events or the era texts, rebuild them:

    python3 tools/play/build_journey.py website
    python3 tools/play/build_eras.py website
    # share images (needs Playwright and a local server on port 8766 serving website/):
    python3 tools/play/make_og.py
