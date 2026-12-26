# DHRUV — The VedicHero: Guardians of Ancient Wisdom
Version 0.3 · Enhanced Chapter I; Chapters II–III retained

## Run
Extract this ZIP, open dhruv-game in VS Code, open a terminal and run:
`python -m http.server 8000` (Windows: `py -m http.server 8000` also works).
Open http://localhost:8000/. No dependencies, build, backend, or API key required.

## Campaign
- I: The Forgotten Spring — Muladhara; Anima & Laghima; Padma.
- II: River of Reflection — Svadhisthana; Mahima; Mahapadma.
- III: The Sun Engine — Manipura; Prapti & Garima; Shankha.
- IV: Forest of Kindness — Anahata; Ishitva; Makara.
- V–VII are planned, not playable.

Complete all main quests and collect five shards in Chapters I–II and six in Chapters III–IV. Chapter I has six quests, including Laghima wheel transport.
After completion enter the next world using the reward modal, sidebar button,
world map, or portal near the right edge. Revisit unlocked worlds at any time.
Powers and earned treasures carry across chapters. Stage I adds a persisted wheel position and automatic milestone checkpoints. Each chapter keeps its own
quests, shards, checkpoint and focus.

## Stage I — The Forgotten Spring
Meet Acharya Dev, activate Anima, and walk through the tunnel to collect the brass gear automatically. The gear and nearby shard are separate. Help Mira, solve the gate lab, and approach the wheel from the left. Select Laghima (or interact with the wheel to activate it), press F if needed, and hold Right to guide the wheel through the open gate to its mount. The wheel rises only while actively guided. A completion dialogue allows you to fit the gear and restore the spring when all requirements are met.

## Stage III — The Sun Engine (expanded)
Meet Arjun, retrieve the lens with Prapti from the ground, select Laghima and hold Right while just left of the lens to guide it to its cradle. Interact at the cradle while Laghima is active. Use Garima at the crank, help Rohan investigate without blame, align the mirror, and balance the solar energy budget. Restore the beacon after collecting all six shards. Lens delivery position and objective checkpoints persist.

## Stage IV — Forest of Kindness
Meet Vanika to unlock Ishitva. Stand near each dry channel and activate F with Ishitva selected. Help Tara seek a trained wildlife caretaker, then allocate habitat tokens across native flowers, shelter and water. Restore the three channels and collect six shards to earn Makara. Chapter V remains planned.

## Controls
Left/right (A/D), Space/Up/W jump, E interact, F activate selected power,
Q rest/focus. Choose powers from sidebar. Touch buttons on mobile.
Mahima must be active when interacting at the broken bridge. Prapti retrieves
the high lens when near the tower; Garima must be active at the unstable crank.
Water and optics labs are interactive.

## Save
LocalStorage key dhruv-guardians-v2 (per browser and origin). A v1 save on the
same origin is automatically migrated with completed Chapter I intact.
A v0.3 save keeps all completed chapters and rewards; Chapter IV is added automatically.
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
- spring.js — Stage I inventory, wheel transport and migration rules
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
