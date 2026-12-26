# DHRUV — The VedicHero: Guardians of Ancient Wisdom

Version 0.1 — The Forgotten Spring (playable prototype).

## Start locally

1. Extract the ZIP and open the dhruv-game folder in VS Code.
2. Open a terminal in that folder.
3. On Windows, run:

   `py -m http.server 8000`

   On Linux/macOS, run:

   `python3 -m http.server 8000`

4. Navigate to http://localhost:8000/ in your browser.
5. Ctrl+C stops the server.

The project uses native JavaScript ES modules; serve it via HTTP instead of
double-clicking index.html. No pip packages, Node packages, database, or build
step are needed. VS Code Live Server is another option.

## Files

- index.html — main game screen and HUD
- game.js — canvas renderer, physics, input, gameplay, puzzles and save logic
- content.js — reusable chapter, chakra, ability, quest and journal definitions
- style.css — responsive styling
- design.html — comprehensive design blueprint
- assets/ — model-sheet artwork and portraits
- reference/hero_character_traits_backup.md — supplied creative character brief

## Controls

Left/Right or A/D: move; Space/Up/W: jump; E: interact; F: activate selected
Siddhi; Q: focus. On-screen buttons also support touch input.

The prototype implements the introductory chapter and two Siddhis. Other
chapters, powers and treasures are specified in the roadmap, not playable yet.
Progress uses browser localStorage and is specific to the browser and site
origin. Progress from the hosted site is not automatically synced locally.

## Deployment

Upload the contents of this folder (not the enclosing directory, unless
desired) to a static web host's document root or subdirectory. No backend is
required. Keep assets/ and other files in their relative paths.

Original hosted preview:
https://dhruv-vedic-guardians.spiffyfreesia256.chatgpt.site
