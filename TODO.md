# DHRUV — The VedicHero | Development roadmap & production TODO

**Baseline:** v0.5, seven playable worlds, eight fictional Siddhis, nine Nidhis, original character art, interactive science labs, local saves, eight automated test suites.  
**Status** 1.0 release candidate. See RELEASE.md for remaining acceptance work.
**Release strategy:** five independently playable increments from v0.6 to v1.0. Dates are intentionally not promised; estimate after each MVP's discovery and device tests.

## North star

Make children and teenagers want to discover Indian cultural and intellectual traditions, the seven symbolic chakras, Ashta Siddhis and Nava Nidhis through an adventure centered on goodness, inquiry and practical problem-solving. Teach real science by experimentation, observation, prediction, testing and reflection, not lectures. Respect multiple traditions and interpretations. Do not present mythological events, supernatural abilities, chakra anatomy or ancient-modern parallels as experimentally established facts.

Design rules:
- Explore → encounter a problem → choose a power → investigate or build → help someone → see the world visibly change → earn a meaningful reward.
- Label Traditional belief / Epic inspiration / Historical knowledge / Established science / Fictional game mechanic separately, with age-appropriate source notes in the journal.
- Introduce one new mechanic at a time; guided hints first, independent practice later, multi-power mastery at the end.
- Every major release must preserve the seven-world campaign, existing character identity, and progress from prior saves.
- Prefer mastery, exploration and empathy over fighting, punishment, grinding, leaderboards or gambling-like rewards.
- No real-world dangerous experiments or instructions for seeking supernatural abilities; use safe simulations.
- Ages 8–11: visual prompts, generous timing and retries. Ages 12–17: optional calculations, deeper puzzles and greater autonomy. Difficulty can be changed at any time, without loss of progress.

## Release overview

| MVP | Version | Objective | Exit milestone |
|---|---|---|---|
| 1 | v0.6 | Responsive controls and reliable foundations | Chapter I and final chapters playable using keyboard, touch and supported gamepads |
| 2 | v0.7 | Motion graphics, cinematic identity and visual polish | Skip-safe intro, all chakra transition previews, expressive hero and world feedback |
| 3 | v0.8 | Gameplay depth and science mastery | Multi-power missions, side quests, exploration, repeatable labs and difficulty modes |
| 4 | v0.9 | Progression, rewards, storage and accessibility | Robust save migrations, mastery rewards, three-language first pass, privacy-safe offline experience |
| 5 | v1.0 | Production readiness and optional Flask deployment | Full-device QA, performance targets, release package; backend only if justified |

Each MVP has three internal milestones: A — design/prototype, B — implementation and integration, C — QA, documentation, release. Do not begin a dependent MVP before its prerequisites pass. Work can be prototyped on vedichero_* branches; merge to master_vedichero only after tests and review.

## MVP 1 — v0.6: Controls, responsive experience & foundation

### M1-A: Input architecture
- [x] IN-01 (P0) Extract input.js: a single action-state abstraction for move, jump, interact, activate power, focus, cycle power, pause, map and journal. Preserve keyboard aliases and avoid repeated activation while held.
- [x] IN-02 (P0) Handle held and one-shot actions independently, release stuck controls on pointer cancellation, blur, visibility change and gamepad disconnect; prevent game input while dialogs are open.
- [x] IN-03 (P0) Support independent horizontal movement + jump + power via multi-touch Pointer Events, pointer capture and touch-action isolation on controls; keep scrolling available outside the game.
- [x] IN-04 (P0) Implement Gamepad API polling for standard-mapped controllers: configurable dead zone, held vs pressed edges, reconnect and disconnect, keyboard fallback and no unsupported-device promises.
- [ ] IN-05 (P1) Add remapping, configurable sensitivity, left/right-handed touch layouts, controller prompts, action icon + text, persistent input preferences and reset defaults.

### M1-B: Responsive game shell
- [x] UI-01 (P0) Separate simulation coordinates from rendered canvas; fit viewport, device pixel ratio cap, responsive HUD, stable aspect ratio, resize/orientation handling, no stretched sprites.
- [x] UI-02 (P0) Landscape phone experience with thumb zones, collapsible quest panel and safe-area insets; portrait mode remains playable with compact HUD and controls below scene.
- [ ] UI-03 (P0) Make dialogs and science labs touch-friendly (large hit areas, keyboard focus, scroll without losing action buttons), accessible labels, live status messages.
- [x] UI-04 (P1) Add fullscreen where supported and a clear exit; auto-pause on backgrounding; safe-area / notch support; no forced landscape.
- [ ] UI-05 (P1) Add visual action prompts when a player approaches a station, power selected/active distinction, contextual tutorial, optional hold/toggle focus.

Controller mapping (proposal; configurable):
| Action | Keyboard | Touch | Standard gamepad |
|---|---|---|---|
| Move | arrows / A,D | D-pad or virtual stick | left stick / D-pad |
| Jump | Space / W / Up | Jump button | south face (A / Cross) |
| Interact | E | Interact | west face (X / Square) |
| Activate power | F | Power | east face (B / Circle) |
| Cycle/select power | R or 1–8 inside wheel | Wheel | north face (Y / Triangle), shoulder buttons |
| Focus | Q | Focus | right trigger |
| Pause | Esc / pause button | Pause | Start/Menu |
| Map/journal | buttons / configurable keys | compact HUD | View/Select or pause menu |

### M1-C: Acceptance & release
- [ ] QA-01 Play Chapter I wheel transport, Stage III lens delivery, VI reef jump and VII multi-power mission with keyboard, two-finger touch and at least one standard gamepad; record tested combinations and unsupported cases.
- [ ] QA-02 Test phone portrait/landscape, tablet, desktop; representative Android Chrome, iOS Safari and desktop Chromium/Firefox as available. Gamepad support depends on browser/device.
- [ ] QA-03 Run existing tests and add deterministic input unit tests (held, simultaneous, release, modal, disconnect), responsive visual checks, no lost saves.
- [ ] QA-04 Verify no interaction requires a mouse only. Maintain fallback controls and document controls.
- [ ] REL-06 Update README, CHANGELOG, design, tests; release tested source to master_vedichero and publish identical build.

## MVP 2 — v0.7: Visual identity, cinematics & motion graphics

### M2-A: Visual system and storyboard
Supplement to the storyboard · Six supplied poses share an atlas with 300 × 400 cells. Preserve the blue silhouette, gold cape, OM emblem and original expressions. Anchor at foot centre. Use idle for shrink and growth, fly for glide, power for reach, channel and fabrication, meditation for anchor and empathy. Allow 100 ms preparation, 250 ms cast, 130 ms recovery and 160 ms landing. Only the renderer reads the pose. Keep chapter names alongside their palette. See scripts/atlas.mjs for crop provenance. Further work includes cape animation, bespoke prop art, trails and physical device benchmarks.
- [x] ART-01 Establish art bible from supplied original model sheets: silhouette, blue/gold costume, OM emblem, cape, expressions, color palette, scale and sprite alignment. Do not redesign hero without approval.
- [x] ART-02 Plan frames for idle, running, jump, landing, shrink, glide, grow, reach, anchor, channel, empathy and fabricate; use sprite sheets/atlas; keep source and license/provenance notes.
- [ ] ART-03 Create reusable environment layers (parallax, foliage, water, light, particles, weather, underwater currents, city energy paths), prop sprites and NPC expressions.
- [ ] CIN-01 Approve storyboard below; produce low-resolution animatic first, then polished reusable clips. Keep user-facing text visually concise.

### M2-B: Motion and presentation
- [ ] MOT-01 Add animation state machine with frame timing, blend/recovery poses, cape motion, ground contact, power-specific anticipation/action/recovery, collision-safe visual alignment.
- [ ] MOT-02 Add restrained screen shake, particles, energy trails, camera easing, world-restoration before/after effects, reward animation and readable quest feedback. No strobe effects; reduced-motion mode disables shake/zoom/trails.
- [ ] MOT-03 Add distinctive lighting and chakra accents, animated NPC idle/gesture, atmospheric background layers, smoother menu/map and HUD transitions. Color is never the sole status cue.
- [x] CIN-02 Implement timeline-driven 30–35 second opening (original artwork, text, optional voice; skippable and replayable).
- [x] CIN-03 Implement 5–8 second transition clips between worlds: preview next power, hero silhouette/pose, one scientific problem, objective and playable handoff. Stage VI previews combinations rather than a new Siddhi.
- [x] CIN-04 Provide captions, pause/skip, transcript, first-visit autoplay only after user consent, no forced motion or sound; fall back to a static card if video unsupported.
- [x] AUD-01 Create original soundtrack and sound effects (calm ambience, power activation, shard, interaction, puzzle feedback, reward, transitions). Use original audio generation or properly licensed assets, no copied melodies. Separate music/effects/voice volume and mute; never require sound to solve a puzzle.
- [ ] PERF-01 Compress sprites and video (WebM plus MP4 fallback if appropriate), lazy-load upcoming world assets, preload essentials, provide low-effects mode. Target smooth animation on representative devices; measure actual frame times and loading.

### M2-C: Acceptance
- [ ] QA-05 Verify first-run intro, skip/return, seven transitions/finale, muted play, captions and reduced motion.
- [ ] QA-06 Check all original hero poses and visual bounds; verify collision is independent of presentation.
- [ ] QA-07 Test on low/mid-tier mobile and desktop; record FPS and loading, ensure no cutscene blocks progression if assets fail.
- [ ] REL-07 Sync and publish v0.7 after regression tests and visual review.

## MVP 3 — v0.8: Deeper gameplay, science and exploration

### M3-A: Design and content validation
- [x] GAME-01 Create per-world encounters with a recognizable teaching goal, required vs optional objectives, one primary skill challenge, science concept, ethical decision, recovery checkpoint and reward.
- [ ] GAME-02 Design reusable mechanics: moving platforms, soft hazards, timed but forgiving gates, carry/push objects, pressure switches, multi-step machines and secret routes. Failure returns to safe checkpoints, not lost progress.
- [x] GAME-03 Design story arcs for recurring NPCs, side quests and optional journal discoveries. Reward kindness through consequential cooperative actions rather than simplistic moral quizzes.
- [ ] EDU-01 Map every science lab to predict → manipulate → observe → explain. Validate units/constraints, randomized parameters and valid solutions; cite reputable educational/cultural references and identify model limitations.

### M3-B: Build and balance
- [x] GAME-04 Stage I: deepen wheel transport with a cooperative repair sequence, secret Anima mechanism and water-flow visualization; preserve corrected gate ordering and save behavior.
- [x] GAME-05 Stage II: Mahima bridge support under changing loads, water routing and ecological trade-offs; Stage III: Prapti/Laghima/Garima sequence, optics paths and energy allocation.
- [ ] GAME-06 Stage IV: Ishitva channels with a simple ecosystem feedback loop; Stage V: resonance, signal encoding with variable patterns, collaborative dialogue.
- [ ] GAME-07 Stage VI: currents, safe glide paths, survey evidence and context; Stage VII: multi-power crafting, measurement, loads and changing microgrid demand.
- [x] GAME-08 Add at least one optional meaningful side quest or hidden science puzzle per world. Allow replay after completion without duplicating Nidhi, kindness or one-time rewards.
- [x] EDU-02 Create replayable lab variants with generated but solvable parameters, explanation after failure, optional challenge and mastery tracking. No hidden math prerequisites for younger players.
- [x] EDU-03 Implement Explorer and Guardian (optional advanced) modes: adjust hints/timing/complexity, never require grind or gate core cultural content.
- [x] GAME-09 Add mini-map, checkpoint markers, objective history and helpful hint escalation; optional practice chamber for each power.

Balance notes · Field missions are optional so existing saves never lose access. Explorer gets a starter hint. Guardian asks for a second solution and narrows the raft timing window. Each miss widens the safe zone and the gate saves the midpoint for the current attempt. Mastery is tracked per chapter and mode, kindness once per chapter. Remaining work includes deeper NPC consequences, world-specific platform physics, a complete pass on older lab references, and end-to-end play with every shard in both modes.

### M3-C: Acceptance
- [ ] QA-08 Run full seven-world campaigns in both modes; test missing prerequisites, order independence where appropriate, repeated missions, recoveries, pause/resume and all shard routes.
- [x] QA-09 Validate puzzle generators across many seeds (solution exists, no impossible state), practical controls and source notes.
- [ ] QA-10 Conduct small consent-based usability sessions where available; review comprehension, frustration, optional exploration and whether children can distinguish tradition from established science.
- [x] REL-08 Release v0.8 after test run and documented balancing decisions.

## MVP 4 — v0.9: Rewards, storage, accessibility and language

### M4-A: Progression and data model
- [x] REW-01 Design meaningful rewards: seven chakra seals, eight abilities, nine Nidhis remain canonical. Add mastery badges, journal discoveries and cosmetic unlocks that recognize service, exploration and puzzle reasoning; no paid or random loot.
- [x] REW-02 Separate campaign completion, optional mastery, collected shards, unique quest completion and achievements; idempotent reward events. Give clear collectible descriptions, unlocked/locked state and replayable celebration.
- [x] STORE-01 Define versioned save schema and migration fixtures. Keep v1/v2 and v0.5 compatibility; preserve existing earned rewards, checkpoints, cargo state, lab completion and selected powers.
- [ ] STORE-02 Introduce storage adapter: localStorage fallback, IndexedDB for larger structured state, atomic snapshots and last-known-good recovery; debounced writes, quota/error handling, save timestamps and restore confirmation.
- [x] STORE-03 Add explicit profile slots without collecting names or personal data, local backup/restore/reset, optional import/export with schema validation, bounded file size, no arbitrary HTML or execution.
- [ ] STORE-04 Plan offline cache/service worker with versioned assets and safe update flow; app remains playable after initial successful cache. Handle storage eviction honestly. No mandatory account or telemetry.

### M4-B: Accessibility and localization
- [ ] LOC-01 Extract all UI, story, puzzle and control strings to locale files; support English, Telugu and Hindi progressively. Human review translations, terms, transliteration and cultural nuance.
- [ ] LOC-02 Ensure Devanagari/Telugu font coverage, wrapping, line breaking, responsive dialogs; keep fallback English when a key is missing.
- [ ] A11Y-01 Test contrast, keyboard navigation, visible focus, touch target sizes, reduced motion, captions, color-independent information and adjustable text size.
- [ ] A11Y-02 Provide non-audio equivalents for all puzzles, optional hints, slower timing and control reassignment. Canvas accessibility: adjacent readable state, objectives and actions.
- [x] PRIV-01 Default local-first and minimal data. No chat, advertising, tracking, social leaderboard or cross-device sync requiring children's personal information by default. Any optional cloud services need appropriate privacy/security review and user consent before launch.

### M4-C: Acceptance
- [ ] QA-11 Test every migration fixture, corrupted/partial saves, duplicate reward prevention, quota exhaustion, profile isolation, backup roundtrip, browser refresh and offline behavior.
- [ ] QA-12 Test language switching mid-game and all long translated strings; reduced motion and mute preferences persist.
- [ ] REL-09 Release v0.9 with migration notes, backup guidance and unsupported device/language disclosures.

## MVP 5 — v1.0: Production readiness & optional Flask integration

### M5-A: Architecture decision
- [ ] ARCH-01 Retain HTML/CSS/JavaScript canvas renderer and client-side simulation. Separate input, physics, rendering, scene/timeline, content, lab, save and audio modules; avoid framework churn unless profiling or testability requires it.
- [x] ARCH-02 Assess static site/PWA vs Flask API using local-first requirements, hosting constraints, security, cost and maintenance. Decision record: static remains default unless cloud saves, parent/teacher-managed accounts or curated content justify backend.
- [ ] ARCH-03 If approved, create optional Flask adapter on vedichero_flask: Flask serves built static assets and a small versioned JSON API, not a server-rendered frame loop. Develop SQLite locally, evaluate PostgreSQL for concurrent production. Use migrations, validation, access control and backups. Keep offline/local save fallback and no account requirement for base game.
- [ ] ARCH-04 Optional cloud sync: signed-in user-owned saves, version/revision conflict handling, explicit merge/replace choice, minimal personal data, secure sessions, HTTPS, CSRF protection where applicable, rate limiting and deletion/export controls. Do not deploy before privacy review.
- [x] ARCH-05 Decide hosting after measuring needs: static hosting is sufficient for current client-only game; Flask requires WSGI-capable hosting or VPS, server maintenance and database ops. Existing Pynfinity/Flask experience can be reused, but no migration needed merely to support gamepad or animation.

### M5-B: Production QA and packaging
- [ ] PROD-01 Add CI for tests, static module checks, save fixtures, content link checks and release artifact validation; keep real-device manual QA checklist.
- [ ] PROD-02 Verify all seven stages from clean state, old save state, touch, keyboard and supported gamepad; test slow connection, offline, resume, asset failures and performance.
- [ ] PROD-03 Establish an asset budget and measure frame time; aim for 60 FPS on capable desktop and usable 30 FPS on representative mobile, with reduced-effects fallback. These are targets, not current guarantees.
- [ ] PROD-04 Package release, source, screenshots, controls guide, design/storyboard, known issues, attribution, privacy and content guidance. All assets must be original/properly licensed; no hidden credentials.
- [x] PROD-05 Add optional local diagnostics and error recovery; no cloud analytics by default. If analytics ever approved, avoid identifying children and document consent/retention.

### M5-C: Launch gate
- [ ] QA-13 Review content and sources for age suitability, cultural respect, accurate distinctions and readable translation.
- [ ] QA-14 Verify reproducible release, test reports, accessibility/device limitations, data migration and rollback plan.
- [ ] REL-10 Merge verified release into master_vedichero, update README/CHANGELOG, publish identical frontend, optional backend only after acceptance. Tag a release when verified, no force-push.

## Cinematic storyboard — opening "The Guardian Awakens"

Duration target 32 seconds; original character art from supplied model sheets. Stylized 2D parallax and motion graphics, not a live-action recreation. Camera movement should be purposeful and low-intensity. Story told with visual action; optional narration is captioned. The user can skip at any frame and replay from the journal.

| Time | Shot and motion | Color / power cue | On-screen line or narration |
|---|---|---|---|
| 0–4s | Ancient palm-leaf manuscript opens; dust settles, seven symbolic seals appear in sequence. | warm parchment, subtle gold | "Wisdom begins with a question." |
| 4–8s | Dhruv steps into a dawn-lit gurukul; cape moves gently; village spring is still. | blue/gold hero, red root accent | "A guardian listens before he acts." |
| 8–12s | Anima shrinks to inspect a tiny gear, Laghima raises the wheel after the gate opens. | red → orange, light trail | "Look closer. Lift with care." |
| 12–16s | Mahima supports a bridge; Prapti reaches a lens; Garima anchors a crank. | orange → gold | "Strength. Curiosity. Balance." |
| 16–20s | Ishitva guides water through a grove; Vashitva invites two people to talk. | green → cyan | "Protect life. Listen to others." |
| 20–24s | Dhruv glides in a fictional coastal survey; a manuscript and evidence marker appear. | indigo | "Observe. Test. Understand." |
| 24–28s | Reclaimed materials form a tool; city lights illuminate after a balanced energy plan. | violet/white, restrained gold | "Build a better tomorrow." |
| 28–32s | Seven seals orbit a world map; Dhruv stands beside community members; title settles. | all seven accents + hero blue/gold | "DHRUV — Guardians of Ancient Wisdom. The journey begins." |

Production deliverables (TODO, not created): storyboard keyframes; layered original backgrounds; hero pose atlas; captions and narration script; 16:9 and mobile-safe framing; MP4/WebM or in-engine timeline; reduced-motion stills; original music/SFX stems. No existing copyrighted soundtrack or cinematic is reconstructed. The game must remain fully functional without media.

## Chakra palette and inter-world transition clips

Colors below are the game's chosen symbolic design system, not scientifically established bodily energy measurements. Each 5–8 second clip uses: 0–2s previous world visibly restored; 2–5s next world/problem and ability preview; 5–8s control prompt + actionable first objective. Skip instantly; unlock only through existing quest rules; animation itself does not grant rewards.

| Entry | Chakra / palette | Next-power clip and gameplay handoff | Learning goal |
|---|---|---|---|
| I, opening | Muladhara · red #E56969 | Anima shrinks at a narrow aqueduct; Laghima lifts the wheel only after release | density, buoyancy, discipline |
| I→II | Svadhisthana · orange #F29B54 | Mahima steadies broken bridge; water flows through separated channels | supports, water distribution, cooperation |
| II→III | Manipura · gold #F4D165 | Prapti reaches lens; Garima anchors wind crank; light beam lands on receiver | optics, balance, energy |
| III→IV | Anahata · green #73CD91 | Ishitva redirects fictional water flow; native plants recover | ecology, biodiversity, compassion |
| IV→V | Vishuddha · cyan #68C8E5 | Vashitva invites voluntary dialogue; visual pulse pattern animates | acoustics, communication, consent |
| V→VI | Ajna · indigo #9B9BEF | Laghima glide + Garima anchor + Prapti remote scan; no new Siddhi | buoyancy, archaeology, uncertainty |
| VI→VII | Sahasrara · violet #D4A3EF | Kamavasayitva forms a tool from two collected materials; network lights turn on | geometry, energy storage, reuse, fair access |
| VII finale | seven colors + warm gold | city works, previous worlds appear restored, nine Nidhis and seven seals displayed | knowledge in service of others |

Cutscene state: store seen/unseen and preferences separately from completion; play once by default after user start, replay from journal, allow skip and captions. Never lock controls on missing media; pause simulation and clear held inputs during a clip, restore after it ends. Provide static text/pose alternative. No bodily chakra activation or health claims; powers are fictional.

## Development guardrails and release checklist

- [ ] Define acceptance tests before implementation of each task; add unit and actual input-handler tests, plus real device/visual QA where available. Record gaps honestly.
- [ ] Keep each MVP independently deployable, feature-flag experimental mechanics, commit focused work, update task IDs and status only after evidence.
- [ ] Protect master_vedichero as canonical; use vedichero_controls, vedichero_motion, vedichero_gameplay, vedichero_storage, vedichero_flask or other vedichero_* branches when useful. No changes to unrelated daily_dose branches, no force-push.
- [ ] On release: check remote head, reconcile user edits, run regression tests, verify save migration and build, update docs and changelog, sync GitHub, publish matching Site build. Keep planned work distinct from released features.
- [ ] Review the scope with the user after each MVP. Prioritize player engagement and educational quality over implementing everything at once.

## Current priority

The RC adds local slots, recovery, optional cached static hosting, a repeatable package check and partial localization. Open items include full translation and review, real-device acceptance, offline restart, public release assets and tagging. Keep the Flask API and account sync optional. See RELEASE.md and TODO_SPECIAL_ADVENTURE.md.

