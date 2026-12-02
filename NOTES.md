Phase 1: the rooftop boots and core garden are in place.
- The game runs from offline HTML, CSS, and Canvas ES modules.
- Nine selectable foam, clay, and timber beds carry moisture and fertility.
- Six hand-drawn crops use distinct growth schedules and stages.
- Co Lan has a conical hat, watering can, and bed-following movement.
- Keyboard and pointer tools support watering, planting, mulching, and harvesting.
- The season calendar, seed inventory, harvest crate, and four deterministic scenes are visible.
- Next: deepen season/weather/order systems, audio, ledger behavior, and scene polish.

Phase 2: water, soil, season plan, and companion growth.
- Split overnight moisture settlement into a container-aware soil system; foam drains fastest, clay retains most, and mulch halves loss.
- Added rain-fed barrel storage, six-pour refills, harvest fertility loss, and three-day compost maturation.
- Added a seeded 28-day weather plan with a three-day forecast, daily calendar markers, and weekly/full-moon market demand.
- Added crop-specific planting timelines with eligible market markers, plus the V-key moisture and fertility overlay.
- Basil links now accelerate neighboring chili and tomato growth; the can cursor shows pours during live pointer movement.
- Refreshed all four 1280x800 game captures and verified the strict hand-in output and dossier.

Phase 3: events, orders, overnight and full-moon market.
- Added seeded post-downpour snail spawning, click-to-pick interaction, and protective ash rings.
- Connected heat waves, shade-net purchases, mulch-aware moisture, and occasional storm trellis damage.
- Added seven timed neighbour contracts with three active cards, deadline progress, and one-time rewards.
- Added a blocking overnight report with per-bed growth, water change, pests, ready crops, and forecast.
- Made the day-28 market calculate crate sales and present a crop ledger, order count, losses, best bed, and weather recap.
- Added the title menu, daily-seed reload, grow-help panel, and validated local garden snapshots.
- Refreshed and inspected all four deterministic screenshots; verified packaging emits four images and a dossier.

Phase 4: rooftop art, garden feel, HUD and audio.
- Added a layered Saigon skyline with tube-house roofs, water tanks, wires, bougainvillea, and weather-aware sky.
- Split rooftop concrete and tile rendering into a focused scene module with wet reflections and puddles.
- Reworked crop sprites for distinct leaves, blossoms, produce, gloss and seeded breeze sway.
- Extracted planter sprites with foam, clay and timber details, soil states, stage dots and selected-bed countdowns.
- Redesigned Co Lan with a woven conical hat, face, apron, limbs, sandals and a visible watering can.
- Added deterministic water arcs, moisture rings, flying harvest text, snail pickups and market coin glints.
- Unified HUD paper plates with bamboo trim and clarified active-tool and harvest inventory cues.
- Added lazy WebAudio cues for garden actions, weather, day-end and market rewards, with M to mute.
- Refreshed and inspected all four 1280x800 scenes; local packaging emits four JPEGs under 256 KiB and a dossier.

Phase 5, screenshot pass 1:
- Cover: strong readable beds, but Co Lan overlaps the upper-right chili bed and crop/harvest pop.
- Plan: catalog Gantt and soil overlays read, but the gardener crowds bed 9 and its measurements.
- Storm: rain and snail event read, but the basket tool hides the required can cue and barrel gain label.
- Market: ledger and crop mix read, but Co Lan overlaps bed 9 and the full-moon sale needs more prominence.

Phase 5, screenshot pass 2:
- Cover: Co Lan and the watering arc are now clear, while beds and the harvest/inventory stay visible.
- Plan: the catalog and soil bars read, but Co Lan still intersects bed 7 and the tool-status plate.
- Storm: the can is obvious and the downpour, +22 L, tomato risk, and snail pickup all read.
- Market: the moon and ledger are clear without stray rain, but the left sale card masks Co Lan.

Phase 5, screenshot pass 3:
- Cover: the center bed grid, harvest pop, watering arc, Co Lan, and both inventory rows hold together.
- Plan: Co Lan clears bed 7 and all crop Gantt rows and soil readings stay in view.
- Storm: the wet beds, blue can, barrel gain, snail pickup, and split-risk notice are clear.
- Market: Co Lan and the relocated sale card are visible; the D28 moon text still collides with its weather code.

Phase 5, final screenshot review:
- Cover: all required state reads together; the D28 moon tile now keeps its weather mark separate.
- Plan: the catalog and soil overlay read cleanly, but the compost plate touches Co Lan's hat.
- Storm: the can, rain, water reserve, mixed beds, and snail event remain legible.
- Market: the ledger and moon sale are clear, but the compost plate still touches Co Lan's hat.

Phase 5, final layout review:
- Cover: required HUD and garden remain clear; the compost plate edge is redundant beside the tool-status card.
- Plan: compost state and Co Lan are separately labelled with no overlap.
- Storm: the can, barrel gain, crop warning, and mixed stages read, but a compost edge peeks behind the status card.
- Market: the compact compost label clears Co Lan and the full-moon sale/ledger remain prominent.

Phase 5 complete: final screenshot pass.
- Reframed Co Lan and removed overlapping status/compost plates while preserving the garden focus.
- Kept day-28 moon and weather markers distinct in the calendar.
- Captured four real 1280x800 JPEG renders, all below 256 KiB and byte-stable on recapture.
- Verified main.ts packages dossier.json, game/index.html, and exactly four screenshots.

Phase 6: final review.
- Extracted scene composition into render/game-scene.js; all source files are under 300 lines and reachable from the boot module.
- Parsed all 43 JavaScript modules and confirmed each has its one-line purpose header.
- Re-rendered and visually checked all four 1280x800 screenshots, plus the live title screen, without browser errors.
- Completed a keyboard-and-pointer browser route through harvest, planting, watering, refill, overnight growth, and neighbour-order progress.
- Ran main.ts twice into out/ and confirmed the dossier bytes were identical, with the expected game and four screenshots.
- Confirmed vendor/makefun-game.ts and .makefun/owner.json remain unchanged.
- Replayed a complete 28-day season in Chrome; parked Co Lan clear of the ledger at the full-moon ending.
- Refreshed and re-inspected all four final 1280x800 screenshots after the D28 layout fix.

Phase 7: targeted cover composition.
- Replaced the cover's nine-bed grid and full calendar with four enlarged 2x2 showcase beds.
- Framed ripe chili, tomato, and luffa in gold; kept young basil visible as a growth-stage contrast.
- Replaced the cover calendar with D17/28 and the D28 full-moon market tile.
- Added the 574,000 đ payday callout, rooftop moon, rain barrel, Co Lan, and her watering arc.
- Kept a compact labelled seed and harvest inventory while limiting the cover to eight text plates.
- Left the planning, storm, and market layouts unchanged; regenerated all four 1280x800 JPEGs.
- Reviewed all four renders; the cover's crops, ripe labels, moon, and payout remain distinct at thumbnail scale.
