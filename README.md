# DHRUV — The VedicHero: Guardians of Ancient Wisdom
Version 1.0 RC · Guardian Hall

Choose **Profiles** on the opening screen for three local slots, backups and offline play. **Reading & pace** offers larger text, slower movement and experimental Telugu and Hindi menus and chapter guides. Story and lab text remain in English. Open **Rewards** to see badges, field notes, powers and treasures. Use **Choose a cape** to change the running trail.

In Sky River, jump beside each passenger with Reach selected and tap Use while airborne. Save all four and finish for Lifeline. Deflect three shots in a row for a heart. Move clear of the vertical beam or use Anchor on solid ground.

See [release notes and the device checklist](RELEASE.md) for build, migration and offline limitations.

## Advanced Adventures · Sky River
Complete all seven chapters and select Sky River on the World map or mobile Adventure menu. The card shows chapter progress, difficulty and the Monsoon cape. Finish Sky River to unlock Storm replay. The hosted build requires campaign completion. Preview checkpoints, special adventure checkpoints and campaign saves are separate. Restart replaces only the active special checkpoint.

Use A/D or arrows to move, Space to jump, R or 1–8 to pick a Siddhi, and E to interact or parry away from a station. On a controller use the left stick, A, Y and X. Pause to enable effects or reduce motion.

### Local development

Run `python -m http.server 8000 --bind 127.0.0.1` in the repository and open [the local section selector](http://127.0.0.1:8000/scripts/preview.html?storm=preview). The developer page is excluded from production builds. Use [the separate adventure backlog](TODO_SPECIAL_ADVENTURE.md) to track expansion work.

## Mobile play
In landscape, use the thumb controls over the scenery. In portrait, controls sit below the world. Tap Dhruv for quests or open the menu for the map, journal, fullscreen and control settings.

## Field trail
Press T or select Trail. Find the star marker, equip the indicated power and interact. In Chapter I, stay tiny after collecting the brass gear and press E inside the aqueduct. Guardian adds a second challenge and reduces hints. Both modes share one kindness reward per world. Use Trail for practice, the raft challenge and field notes.

See [FLASK.md](FLASK.md) for the static export script and nested URL setup.

## Development roadmap
See [TODO.md](TODO.md) for milestone status and outstanding device validation.

## Story and sound
Select Watch opening or use Story to replay unlocked chapters. Auto previews are optional per session. Reduced motion switches to manual cards. Sound starts muted. Enable music and effects in Sound and adjust them independently. Returning from a hidden tab requires enabling sound again. The pause menu also offers Story and Sound.

The original score Dawn was generated for this game using Sound. Effects are local synthesized cues. Run `node scripts/atlas.mjs` with ImageMagick to rebuild the WebP pose atlas from the original sheets.

## Run
Extract this ZIP, open dhruv-game in VS Code, open a terminal and run:
`python -m http.server 8000` (Windows: `py -m http.server 8000` also works).
Open http://localhost:8000/. No dependencies, build, backend, or API key required.

## Campaign
- I: The Forgotten Spring — Muladhara; Anima & Laghima; Padma.
- II: River of Reflection — Svadhisthana; Mahima; Mahapadma.
- III: The Sun Engine — Manipura; Prapti & Garima; Shankha.
- IV: Forest of Kindness — Anahata; Ishitva; Makara.
- V: The Echoing Library — Vishuddha; Vashitva; Kachchhapa.
- VI: The City Beneath — Ajna; reuse earlier powers; Mukunda & Nanda.
- VII: The Bridge of Ages — Sahasrara; Kamavasayitva; Nila & Kharva.

Complete all main quests and collect five shards in Chapters I–II six in Chapters III–IV and seven in Chapters V–VII. Chapter I has six quests, including Laghima wheel transport.
After completion enter the next world using the reward modal, sidebar button,
world map, or portal near the right edge. Revisit unlocked worlds at any time.
Powers and earned treasures carry across chapters. Stage I adds a persisted wheel position and automatic milestone checkpoints. Each chapter keeps its own
quests, shards, checkpoint and focus.

## Stage I — The Forgotten Spring
Meet Acharya Dev, activate Anima, and walk through the tunnel to collect the brass gear automatically. The gear and nearby shard are separate. Help Mira, solve the gate lab, and approach the wheel from the left. Select Laghima (or interact with the wheel to activate it), press F if needed, and hold Right to guide the wheel through the open gate to its mount. The wheel rises only while actively guided. A completion dialogue allows you to fit the gear and restore the spring when all requirements are met.

## Stage III — The Sun Engine (expanded)
Meet Arjun, retrieve the lens with Prapti from the ground, select Laghima and hold Right while just left of the lens to guide it to its cradle. Interact at the cradle while Laghima is active. Use Garima at the crank, help Rohan investigate without blame, align the mirror, and balance the solar energy budget. Restore the beacon after collecting all six shards. Lens delivery position and objective checkpoints persist.

## Stage IV — Forest of Kindness
Meet Vanika to unlock Ishitva. Stand near each dry channel and activate F with Ishitva selected. Help Tara seek a trained wildlife caretaker, then allocate habitat tokens across native flowers, shelter and water. Restore the three channels and collect six shards to earn Makara. Chapter V unlocks on completion.

## Stage V — The Echoing Library
Unlock Vashitva as voluntary dialogue (F near the caretakers), then use Anima to cross the duct and Prapti to recover the record. Tune the wavelength, reproduce the visual pulse message, and discuss evidence responsibly. Seven shards unlock Kachchhapa.

## Stage VI — The City Beneath
Trim the survey float using mass and volume, then select Laghima and jump while moving right across the reef. Use Garima to stabilize the frame (F then E), Prapti for the remote scan, and compare archaeological observations. Preserve context rather than taking artifacts. Seven shards earn Mukunda and Nanda.

## Stage VII — The Bridge of Ages
Recover a beam with Prapti and a fastener with Anima (F then E). Use Kamavasayitva at the fabrication bench only after both materials are collected. Apply right-triangle geometry to two braces, support the span using Mahima (F then E), balance moments and run three microgrid rounds. Choose a fair emergency plan. Seven shards earn Nila and Kharva and complete the campaign. All worlds can be revisited.

## Controls
Left/right (A/D), Space/Up/W jump, E interact, F activate selected power,
Q rest/focus. Choose powers from sidebar. Touch buttons on mobile.
R opens the Siddhi wheel, brackets cycle, M opens the map and J the journal. Controls saves additional letter shortcuts, reduced motion, left-handed layout, a touch stick and controller dead zone locally. On a standard gamepad press a button to connect. A jumps or confirms, X interacts, B activates or closes, Y selects, shoulders cycle, RT focuses, LT opens the journal, View opens the map and Start pauses. Browser and hardware support vary.
In the wheel, use arrows or scroll then Enter, click or tap a slot, or press 1–8 clockwise from the top. Gamepad Y opens, left stick aims, D-pad steps, A confirms and B cancels. Escape or R cancels on keyboard. Equip first, then activate with F, Power or controller B.
Mahima must be active when interacting at the broken bridge. Prapti retrieves
the high lens when near the tower; Garima must be active at the unstable crank.
All labs are interactive. F activates selected powers; E interacts with stations. Q while stationary recovers focus when no power is active.

## Save
LocalStorage key dhruv-guardians-v2 (per browser and origin). A v1 save on the
same origin is automatically migrated with completed Chapter I intact.
A v0.3 save keeps all completed chapters and rewards; Chapter IV is added automatically. A v0.4 save gains the last three worlds without resetting previous progress.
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
- finale.js — final chapter geometry, gated passages and power prerequisites
- finale-labs.js — waves, signals, buoyancy, archaeology, geometry, mechanics and energy simulations
- advanced.js — field power and lens mechanics
- spring.js — Stage I inventory, wheel transport and migration rules
- style.css — responsive styling
- design.html — updated design document
- assets/ — supplied original character model sheets/portraits
- reference/ — original character brief
- tests/ — dependency-free Node test scripts

With Node.js installed, run `node --test tests/*.test.mjs` to verify campaign progression, runtime inputs, save migrations, puzzles and all late-world shards.

## Deploy
Upload the contents of dhruv-game to your static web host's desired folder.
Keep asset and module relative paths intact. No server runtime needed.

Published project: https://dhruv-vedic-guardians.spiffyfreesia256.chatgpt.site
