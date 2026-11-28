# Phase 1 — V12 Geography pilot
Status: experimental branch, not deployed. The current V11 core uses four fixed settlement IDs, 19 provinces, four fictional kingdoms, hardcoded narrative and route restrictions; save key heirs-of-aldermere-v2, core save version 6, export HEIRS1. Replacing the IDs directly would affect trades, property, map, council, succession and existing saves.

## Delivered
- Separate world-geography.js with stable country and settlement IDs, coordinates (approximate, hand-curated), and versioned geography metadata. Four sample places for Portugal and four for England.
- Country and birthplace selectors on the new-game form. Portugal default, England and classic Aldermere selectable. Daily mode retains classic geography.
- Chosen birthplace determines the original gameplay slot. Each country maps onto four existing settlement slots; names are projected onto the existing tables. The current settlement and birthplace are displayed.
- Classic saves retain original IDs and names. New saves preserve geographical identity through JSON export; geography field is additive and no save-key/version change. No automatic conversion of existing fictional dynasties.
- Updated PWA cache identifier and file list.

## Limitations
This is not yet a real-world political simulation. Map topology, distances, economics, titles, provinces, diplomacy, chronicles and many fixed narrative names still use the fictional engine. Coordinates and modern regions are reference metadata only, not verified historical data. No claim of global coverage, country data imports, procedural town generation, era extension or accurate historical borders. Avoid publishing until device and browser testing has been done.

## Verification
Run node --check world-geography.js; node --check game.js; node tests/geography.test.js. Tests cover each pilot birthplace, state round trip, legacy save, daily challenge and actions. Manually check start selectors, reroll, new game, travel, save reload, export/import, family succession, daily and classic save on mobile, service-worker update. A test file is supplied; execution status must be checked separately.

## Next
Replace slot aliases with state-scoped geographical entities, data importer and a real settlement graph, then dynamic provinces and sovereignty. Preserve legacy mode and add explicit migrations only when the political engine supports them.
