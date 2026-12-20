# Wildlife Encyclopedia — Source Package

Static site (HTML + CSS + JS). No build step, no dependencies.

## Run locally
Open `wildlife-encyclopedia_v2/index.html` in a browser, or serve the folder:
    cd wildlife-encyclopedia_v2 && python3 -m http.server 8000

## Structure
- index.html      — all chapters, Q&A banks, quiz, Miku stage, mini game
- styles.css      — main site styles
- miku.css        — Miku stage + game styles
- app.js          — navigation, search, quiz, scroll animations
- miku.js         — song player, Miku dance, Firefly Catch game
- images/         — 12 photographs (Wikimedia Commons)
- audio/          — miku_forest_beat.mp3 (original generated song)

## Notes
- The song never autoplays; it starts on the Play button click.
- Firefly Catch best score is stored in localStorage (per browser/device).
