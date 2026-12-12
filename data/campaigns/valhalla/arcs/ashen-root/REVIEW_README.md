# Ashroot Act 3 — Reviewed Alpha

## Audit of uploaded `ashen-root.zip`
- Most content slots were empty: actors, locations, scenes, factions. No arc index or fireable moments.
- `arc_config.js` was an `arc_ashen_root` placeholder, while populated cards targeted `arc_ashroot` (ID mismatch).
- The original Fake NPC system defined Echo NPCs as "never real", contradicting the newer authoritative Act 3 dossier, where they were previously valid states.
- The old Trust +/- tracker, 60/30/10 NPC mix, and forced hallucination effects are superseded or deferred. Preserved under `library/legacy/`, **not included in active cards**.

## Added
- Canon-consistent config and aggregator `index.js`; actors 7, locations 7, scenes 10, fireable moments 9, references 7, tables 2, threads 4, ambient cast 2.
- Playable four-session scene spine, Silver Quiet keys tutorial, Loki / Chirp hook, Echo Self/Eldri handoff.
- GM-only version truth and Valhalla intermission transition notes.
- Fully retained comprehensive dossier in library.

## Installation
Copy folder `ashen-root` into `data/campaigns/valhalla/arcs/`. **It will not show in the campaign selector until the Valhalla campaign registry imports/registers it.** See `INTEGRATION.md`.

## Not yet finalized
- Exact Act 3 5e combat stats, version selection DCs, coherence mechanics and rewards.
- Whether the precise Act 3 Session 1 starter should occur on the same evening as Mead Hall is GM-dependent.
- The uploaded intermission alpha pack's Mead Hall ambient actions were not updated here; they are a *separate* arc package.
