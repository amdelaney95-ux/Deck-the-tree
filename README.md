# Deck the Tree

A Christmas patterns game for ages 3 to 6. Children decorate a tree by copying, continuing and fixing repeating patterns, and make patterns for each other.

**Play:** https://amdelaney95-ux.github.io/Deck-the-tree/

## Install on the tablet
1. Open the link above in Chrome on the tablet.
2. Tap the ⋮ menu, then **Install app** (or **Add to Home screen**).
3. Open Deck the Tree from its icon. It runs full screen in landscape and works offline after the first visit.

Progress saves on each device, inside the installed app. Children added in another browser or in the test build are not carried over.

## Files
- `index.html`: the whole game in one file.
- `manifest.webmanifest`, `icons/`: the app's name, icon and full-screen landscape setting.
- `sw.js`: keeps a copy of the game for offline play.

## Releasing an update
1. Replace `index.html` and bump `APP_VERSION` in it.
2. Change `VERSION` at the top of `sw.js` to match, so tablets drop the old copy.
3. Add a `## v...` entry to `CHANGELOG.md` and push to `main`. GitHub Pages publishes within a minute or two; the tablet picks it up the next time the app opens online.
