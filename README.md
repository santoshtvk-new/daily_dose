# DHRUV — The VedicHero: Guardians of Ancient Wisdom
Version 0.2 · Chapters I–III

## Run
Extract this ZIP, open dhruv-game in VS Code, open a terminal and run:
`python -m http.server 8000` (Windows: `py -m http.server 8000` also works).
Open http://localhost:8000/. No dependencies, build, backend, or API key required.

## Campaign
- I: The Forgotten Spring — Muladhara; Anima & Laghima; Padma.
- II: River of Reflection — Svadhisthana; Mahima; Mahapadma.
- III: The Sun Engine — Manipura; Prapti & Garima; Shankha.
- IV–VII are planned, not playable.

Complete the five main quests and collect five shards in each chapter.
After completion enter the next world using the reward modal, sidebar button,
world map, or portal near the right edge. Revisit unlocked worlds at any time.
Powers and earned treasures carry across chapters. Each chapter keeps its own
quests, shards, checkpoint and focus.

## Controls
Left/right (A/D), Space/Up/W jump, E interact, F activate selected power,
Q rest/focus. Choose powers from sidebar. Touch buttons on mobile.
Mahima must be active when interacting at the broken bridge. Prapti retrieves
the high lens when near the tower; Garima must be active at the unstable crank.
Water and optics labs are interactive.

## Save
LocalStorage key dhruv-guardians-v2 (per browser and origin). A v1 save on the
same origin is automatically migrated with completed Chapter I intact.
Run on the same host/port as before to retain local progress. Pause > Save
backup exports JSON; Pause > Restore backup imports it after confirmation.
Previous v1 storage is retained as a migration fallback; new saves use v2.

## Files
- index.html — HUD and game shell
- game.js — shared runtime, collision, input, rendering and dialogues
- content.js — cultural and scientific journal, chapter/power metadata
- chapters.js — playable world geometry and quest data
- save.js — campaign state, unlocking, reward and migration logic
- puzzles.js — water and optics labs
- style.css — responsive styling
- design.html — updated design document
- assets/ — supplied original character model sheets/portraits
- reference/ — original character brief
- tests/ — dependency-free Node test scripts

With Node.js installed, run `node tests/progression.test.mjs` and
`node tests/puzzles.test.mjs` to verify campaign progression and puzzle outcomes.

## Deploy
Upload the contents of dhruv-game to your static web host's desired folder.
Keep asset and module relative paths intact. No server runtime needed.

Published project: https://dhruv-vedic-guardians.spiffyfreesia256.chatgpt.site
