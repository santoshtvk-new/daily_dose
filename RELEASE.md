# DHRUV 1.0 RC · Guardian Hall

## What this build covers

Three numbered browser slots, mastery and field collections, reading settings, Sky River rescue challenges and optional offline files. The main campaign uses the seven chakra colors as cultural symbols. Siddhis are fictional game abilities. The gear, echo and reflection puzzles use simplified physical models. Do not present the powers as experimentally demonstrated science.

## Save migration and privacy

Slot 1 retains the v2 campaign key. Older single-world and shorter campaigns are normalized into seven chapters. Slot 1 reads the previous standalone Sky River checkpoint on migration. Future backups contain an optional river record alongside the campaign. The two other slots use suffixed keys. The preview remains separate. Use one tab at a time. If another tab saves first, export any unsaved work and reload before continuing.

Pause → Profiles shows timestamps, current slot, manual JSON backups, restore confirmation, local recovery and reset. Imports are capped at 1 MB. Switching slots reloads the page. One prior readable copy in local storage can recover a malformed primary. IndexedDB holds a best-effort delayed mirror on supported browsers. Browser eviction can remove both. Export the slot before clearing site data, switching origin, or replacing a save. Treat reset as permanent. No names, accounts, telemetry or cloud transfers are required by the game.

## Architecture and hosting

Use static HTTPS hosting for the client-side simulation. Flask can serve the same files under a dedicated folder using [the export guide](FLASK.md). No paid service, database or VPS upgrade is required by these features. Consider an authenticated backend only after a reviewed requirement for device sync, data deletion and conflict resolution.

From a dedicated static game URL choose Profiles → Enable offline. Installation caches the release inventory including hero artwork and audio. Close all game tabs to activate updates. This option is unavailable when a Flask template and its static files have different directory scopes. Browser policy, private hosts, storage limits and clearing data may prevent offline use. External journal references require internet access.

## Build and rollback

1. Use Node 24, Git and Python 3. Run `python scripts/release.py` in a clean checkout. The check validates syntax, simulation and input tests, local module paths, the offline inventory, HTML links and the 8 MiB uncompressed static budget. Compare two builds with `sha256sum build/*.zip` on the same toolchain.
2. Serve the contents of `build/guardian-static.zip` together. The separate source archive contains tracked files including the campaign guide, design, storyboard and tests. Keep the developer section selector out of static deployments.
3. Change the worker cache version on every subsequent deploy. If reverting, export all slots, restore the previous static package and ship an updated worker with the matching old inventory and a new cache name. Close all tabs. Returning to pre-worker v0.8.3 also requires unregistering the game worker and removing only its static caches. Preserve local storage and IndexedDB. Older releases only understand slot 1 and may drop newer fields.

## Checks before a public launch

- [ ] Test first install, disconnected restart, worker update and rollback on physical Android and iOS devices. Exercise storage denial, browser eviction and device rotation.
- [ ] Play all chapters and both Sky River difficulties with touch and a physical controller. Verify all rescue positions and parry timings. Record FPS in Profiles during representative runs. Target 30 FPS on phones and 60 on desktop.
- [ ] Check keyboard-only play, focus, color contrast, screen readers and enlarged text. Reduced motion and audio-off gameplay are available. Canvas gameplay still requires visual cues.
- [ ] Finish Telugu and Hindi dialogue, puzzle and story localization. Have native speakers and a cultural reviewer check terms, sources and age suitability. Collect supervised playtest feedback.
- [ ] Capture approved screenshots, verify distribution rights for the supplied Dhruv artwork and existing audio, and approve final release tagging.

The supplied model sheets and hero portraits are the basis of the character. Sky River scenery and attack effects use procedural canvas art. The existing local Dawn score remains optional.
