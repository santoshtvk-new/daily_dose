# DHRUV — The Night the River Climbed the Sky

**Advanced Adventures • v1.0 RC • Sky River**

Keep this backlog independent of MVP-4 and MVP-5. The items below describe the target experience. Partially implemented items stay open. Additional Season 2 levels are out of scope.

## Playtest progress

- [x] Four optional midair rescues, a Lifeline medal for finishing with all four, healing on a parry streak and a guardian beam countered by dodging or anchoring.
- [x] Per-profile river progress with separate development preview saves.

- [x] Access from Adventure and World map after all seven chapters, with an illustrated difficulty, progress and reward card. The section selector is isolated in the local development page.
- [x] Playable route through boats, gears, mirrors, bell and all three guardian phases. Early version includes all eight powers, projectile parries, adjustable diagrams and timed reservoir management.
- [x] Section saves, retry, cape, harder replay, gamepad mapping and reduced motion option. Normal and Storm routes exercised by automated simulation.
- [ ] Expand this short prototype toward the intended duration. Add more paths, branching rescue outcomes, shuffled Storm routes and distinct scenery. Validate on real phones and controllers. Review cultural sources before including attributed text.

## The hook

The brass wheel Dhruv repaired in Gurukul Valley begins turning backwards. Fish, boats and an entire bridge rise into the monsoon sky. A runaway flying observatory is pulling the river uphill. Its bronze guardian is following its last instruction to save every drop. By dawn the valley will be dry.

Dhruv catches a drifting boat. “Good news. The wheel works. Slight problem with the sky.”

## Entry and scope

- [ ] Add one Adventure menu card with a seven-chapter progress indicator. Unlock direct entry when all seven campaign chapters are complete, including on existing saves. Require no optional collectibles, perfect scores or finale replay.
- [ ] Offer Start, Resume and Replay as appropriate. Equip all eight Siddhis from the first second through the existing radial menu. Keep their campaign meanings and give each a memorable use.
- [ ] Target 35–50 minutes on a first run. Connect the five sequences below without a world-map break. Save at each transition and before each boss phase. Retry the current challenge immediately.
- [ ] Confirm the original term “NFC” before implementation. This draft assumes challenging NPC opponents. No phone hardware dependency is planned.

## Playable sequence

- [ ] **1 · The upside-down river.** Open in motion. Jump across rising boats, use Garima to hold a tilting deck level and Laghima to glide through a break in the spray. Reach a stranded ferryman with Prapti. His boat becomes a mobile checkpoint. Let players try different positions on the pivoting deck and see how distance from the pivot affects torque.
- [ ] **2 · Inside the wheel.** Shrink with Anima and sprint between moving teeth. Swap the driven gear to trade speed for torque. A high-speed setting opens a shortcut but stalls under the loaded rescue lift. Let players see the stalled gear, back out and try a larger driven gear. Expand with Mahima to brace the lift while passengers escape.
- [ ] **3 · The mirror hunt.** Two bronze sentries flank Dhruv across rotating terraces. Dodge a marked charge, swing a mirror and redirect a search beam onto the sentry's shield receiver. Show the incoming ray, surface normal and reflected ray in the rain. A second solution uses two reflections from cover. A rescued keeper can reveal the safe flank.
- [ ] **4 · The drowned bell.** Follow visible echo pulses through a flooded chamber. Compare return times to locate a hidden wall in the same medium. Guide water with Ishitva to expose a workshop. Use Vashitva to hear the keeper's account and invite help. Use Kamavasayitva to build a bypass valve from salvaged parts. Provide a solo route if the keeper declines.
- [ ] **5 · The guardian of the last drop.** Fight across the spinning observatory as the landscape rotates behind a stable play surface. Break three shield locks, ride the wheel to the core and return the river without flooding the village. Finish on the original spring as the wheel finally turns forward.

## Final encounter

| Phase | Opponent behavior | Player counterplay |
| --- | --- | --- |
| Pursuit | A bronze guardian predicts repeated dodges and sweeps the landing zone after a visible windup. | Feint, anchor against a gust or glide over the sweep. Bait a strike into the first lock. |
| Eclipse | Orbiting mirrors split the arena into moving lanes. A decoy beam flashes before the real sweep. | Read the ray path, reach a mirror latch and reflect the sweep into the second lock. |
| Cloudburst | A rising reservoir pushes the arena apart. The guardian shields its damaged pump. | Fit the bypass, brace the gate and release water in pulses. Balance inflow and outflow to disengage the final lock and save the guardian. |

- [ ] Make each attack readable by shape, motion and sound. Include recovery windows, fair invulnerability after a hit, and a safe place to learn each counter. Keep combat intense and non-graphic.
- [ ] Award a cosmetic monsoon cape for completion and a separate rescue emblem for protecting every passenger. Offer an optional storm replay with shuffled safe routes and faster attack combinations. Never take away earned rewards.

## Art, culture and science

- [ ] Stage the climb through layered rain, silhouetted temples, lightning behind clouds and a sky full of floating boats. Use seven familiar chakra colors with distinct symbols as navigation cues. Keep hazards legible over effects.
- [ ] Frame the guardian's dilemma around the difference between keeping water and caring for life. Explore the Rigveda's hymn to the waters (10.9) as a possible thematic reference. Verify the passage and translation before writing any attributed text.
- [ ] Label the flying observatory and powers as fiction, chakra symbolism as tradition, and measurable effects as science. Let players predict, try and observe before offering an optional journal explanation. Never present a supernatural effect as proof of a physical law.

## Delivery checklist for a future session

1. [ ] Prototype the boat chase and one guardian attack on a separate vedichero_special_adventure branch. Review feel on a small phone before producing the remaining scenes.
2. [ ] Build a lazy-loaded level with its own assets, encounter logic and versioned checkpoint storage per save slot. Read campaign completion only. Isolate rewards, timers, audio and input listeners. Unload cleanly on exit.
3. [ ] Connect all five sequences. Support touch, keyboard and gamepad, pause during power selection, reduced motion, muted play and a low-effects option. Keep critical cues clear of thumbs and screen cutouts.
4. [ ] Test locked entry at six chapters, direct entry at seven, older saves, reload during each phase, replay, interrupted storage and exit back to Adventure. Verify the campaign save remains identical, existing tests pass and no special assets load during ordinary play.
5. [ ] Playtest with younger and teenage players. Review difficulty, science comprehension, mobile performance and the ending before deciding on Season 2.
