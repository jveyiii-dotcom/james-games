# James' Games — Version 4

A static, browser-based spelling and typing game for kids. The site has no build step or external runtime dependencies; GitHub Pages serves `index.html`, `styles.css`, and `app.js`.

## What is included

- Four different rounds: Wonder Woods story, missing-letter Word Builder, timed Rhythm Keys, and a five-minute Word Dash.
- Three age-banded word lists and three difficulty settings.
- Animated, interactive companion with selectable fox, robot, and dragon buddies.
- A persistent roaming buddy with care, playful reactions, help, songs, jokes, and locally saved teachable phrases.
- A typing mission dashboard with a live word/sentence practice pad, speed and accuracy gauges, a 30-round growth chart, and a personalized missed-letter heat map.
- A timed, same-device Family Arena for two players to take turns in a friendly live typing duel.
- Saved local progress, daily word goal, stars, levels, streaks, and achievement badges.
- Theme, sound, font, contrast, text-size, and motion preferences.
- Family dashboard with local progress and PIN controls.

## Run and check locally

Open `index.html` in a modern browser or serve the folder with any static web server. Try the four game modes and the dashboard's live word/sentence practice pad, change the age and difficulty, use both the on-screen and physical keyboards, and refresh to confirm local progress and settings persist.

Progress is stored in the browser's local storage; it is not synced or backed up. Family Arena is local pass-and-play, not remote multiplayer; online matches would require a backend. The family PIN is an accidental-access gate only, not secure authentication. Its initial value is `1234`.

When opening Version 4 with an older save, stars and level carry forward. The previous daily counter counted correct letters rather than completed words, so the Version 4 daily word goal starts fresh instead of showing an inaccurate total.

## Publishing

The site has no automated test suite or build pipeline. Changes in a worktree are previews only; they do not update the public GitHub Pages site until they are merged to the deployment branch. Verify the deployed URL after publishing.
