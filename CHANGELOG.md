# v1.0 RC · MVP 5 and Sky River

- Added opt-in offline caching for dedicated static paths, release checks, deterministic packages, a local FPS display and hosting guidance.
- Added four airborne passenger rescues, a Lifeline medal, parry streak healing, and telegraphed guardian strikes. Sky River follows the selected profile.

# v0.9 features · MVP 4

- Added three slots, bounded backups, recovery snapshots, mastery collections, running cape colors and replayable medals.
- Added larger text, slower timing, readable objectives and partial Hindi and Telugu UI. See RELEASE.md for acceptance gaps.

# v0.8.3 — Advanced Adventures

- Integrated Sky River into the World map and mobile Adventure menu. The guardian card shows seven chapter marks, Hard difficulty and the Monsoon cape reward.
- Restricted the section selector to a separate localhost development page. Production URLs now check campaign completion and ignore the old preview shortcut.
- Preserved the three save keys and the independent expansion backlog. Updated Flask entry path instructions and dynamic import validation.

# v0.8.2 — Sky River playtest

- Added a separate post-campaign adventure with four traversal sections, three guardian phases, eight powers, interactive experiments and Storm replay.
- Open Sky River from the World map or mobile Adventure menu after completing seven chapters. Use ?storm=preview for isolated testing with a section selector.
- Added simulated route checks at two time steps in both difficulties. This is a short first playable build. Length, encounter variety and physical device tuning remain open.

# v0.8.1 — Mobile play

- Added adaptive camera framing, compact quest and focus HUD, a collapsible menu and safe-area spacing for thumb controls. Portrait keeps controls below the world.
- Added viewport tests. Existing save format and quest progression are unchanged.

# v0.8 — Field trail

- Seven optional field investigations with adjustable experiments, escalating hints, two modes, one-time kindness and saved seals. Added a chapter trail, mission history, practice scenarios, cooperative repair and a checkpoint raft trial.
- Moved hero, score, artwork and design URLs to the module directory. Added a fallback pose, cape accent and shadow. Added Flask export instructions.
- Existing saves default to Explorer. The core quest gates and Nidhi rewards are unchanged.

# v0.7.1 — Pose cleanup

- Removed model sheet labels and neighboring artwork from gameplay and story frames. Restored clearance above the jumping pose. Distinguished the game pause control from scene pause.

# v0.7 — The seven seals

- Added optional 32-second prologue, seven 6.5-second chapter cards and finale with transcripts, replay and reduced motion. Added original music, separate effects and mute.
- Replaced startup model sheet processing with one compressed atlas. Added landing, cast and recovery states, chapter atmosphere and NPC gestures. Paused scenes skip redundant world rendering.
- Added scene tests and Chapter I replay coverage. Campaign storage unchanged.

# v0.6.1 — Siddhi wheel

- R, Wheel and controller north now open a paused eight-slot selector. Added pointer, keyboard, touch, stick and D-pad controls with locked chapter hints. Escape or controller east cancels.

# v0.6 — Responsive controls and traversal

- Unified multi-touch, keyboard and standard gamepad input. Added control preferences, pause on backgrounding and controller loss, fullscreen and collapsible quests.
- Added jump buffering, brief ledge grace, shard streak feedback and power effects. Existing campaign saves retain their schema.
- Added input regression coverage. Physical controller and phone validation remain open.

# v0.5 — Complete seven-world campaign

- Chapter V: Vashitva as voluntary dialogue, Anima duct, Prapti manuscript retrieval, resonance and visual digital-signal labs, evidence choice.
- Chapter VI: fictional coastal survey, float density calibration, powered reef jump and glide, Garima stabilization, Prapti scan, archaeological evidence lab and stewardship.
- Chapter VII: materials prerequisites, Anima and Prapti retrieval, Kamavasayitva fabrication, two geometry braces, Mahima support, moment balancing, three-round microgrid and fair emergency plan.
- Seven shards per final world, seven chakra seals, eight fictional powers, nine Nidhis, campaign finale, chapter revisits and retained prior saves.
- Separate finale data and lab modules, stage-specific environments, satchels, objectives and sourced journal entries.
- Tests cover all new chapters including actual input-driven collection of all 21 late-world shards, powers, labs, gates, decisions and transitions.

# v0.4 — The Sun Engine & Forest of Kindness

- Expanded Chapter III with persistent Laghima lens transport, Garima crank, apprentice evidence mission, optics and energy-storage allocation, six shards and Shankha reward.
- Added Chapter IV, Anahata, Ishitva field powers, three gated water channels, wildlife stewardship, habitat puzzle, six shards and Makara reward.
- Added chapter-specific inventory, objective hints, checkpoints, four-world map and legacy save migration.
- Preserve completed v0.3 rewards; migrate earlier saves without resetting progress.
- Added field mechanics and resource puzzle tests; no existing assets replaced.

# v0.3 — Opening adventure polish
- Brass gear automatically enters inventory while Dhruv passes in Anima form, distinct from the knowledge shard.
- Old v1/v2 saves with the previously overlapping gear shard migrate as having collected the gear; completed chapters retain rewards.
- Water wheel now exists as independent cargo, immovable until the gate is released and the gear recovered.
- Laghima must be active; player approaches from the left while grounded and moves right. Cargo rolls/floats, persists its location, and stops when the power is off or movement stops.
- A delivery scene then allows fitting the gear and turning the wheel. The final reward still requires all quests and five shards.
- New welcoming spring-festival story, Acharya Dev tutorial, distinct shard labels, inventory/transport meter, village details, flowing water and checkpoint recovery.
- Stage II and Stage III kept intact.
- Added unit tests and real input-handler simulation for Chapter I. Runtime simulation pre-seeds four exploration shards; actual browser visual and device playthrough testing remains outstanding.
