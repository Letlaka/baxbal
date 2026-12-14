# Official patch register

Reviewed 15 December 2026. This is a selective audit of changes affecting the guide, newest first. The latest verified checkpoint is the 9 December server patch at 05:49 UTC. Dates below follow the forum titles. The numeric client version is unknown for these records. The checkpoint does not certify the entire community roster or exclude later releases.

| Notice date | Official source | Confirmed change | Guide impact and status |
|---|---|---|---|
| 2026-12-08 | [Server patch](https://forum.netmarble.com/futurefight_en/view/2213/1898613) | Conversion event fixed for Normal, Mighty and Brilliant Ascent | CTP-01. All three palette labels verified. Keep the existing colour IDs. Event eligibility is outside the guide. |
| 2026-12-08 | [Completed patch](https://forum.netmarble.com/futurefight_en/view/2196/1898569) | Black Bolt gained War of Kings. Karnak gained Deadly Hands and Tier-4. Infinite Challenge received a stage name display fix. | DATA-03 and AB-01. Applied 9 December at 02:56 UTC. Legend round 21 names verified. The owner confirmed both forms for the Inhuman restriction. No evidence here for a schedule change. |
| 2026-11-17 | [War of Kings update](https://forum.netmarble.com/futurefight_en/view/2196/1897819) | Lilandra, Deathbird and Vulcan introduced with Tier-3 and Tier-4 | DATA-03. Lilandra and Deathbird have attribute records. Vulcan needs a relevance review before adding battle choices. |
| 2026-10-13 | [Darkness and Magic update](https://forum.netmarble.com/futurefight_en/view/2196/1896956) | Ascent introduced for Instinct Attack. Wiccan and Morgan Le Fay received uniforms and Tier-4. Agatha Harkness introduced with Tier-3 and Tier-4. | CTP-01 and DATA-03. Ascent is in the palette. Review Morgan le Fay’s forms and assess Wiccan and Agatha for the curated lists. |

## How to review the next update

1. Start at [Netmarble](https://forum.netmarble.com/futurefight_en). Check update details, subsequent fixes and known issues since the checkpoint. Add a row for each relevant notice. Record the version when stated, completion time in UTC when available, affected records and unresolved questions. Preserve previous observations.
2. Verify restrictions and reset times in game. Use [community data](roster.md) to identify differences and the public guide for team ideas. Check team selections against the active restrictions. Never infer a form's attributes from its name.
3. Update only supported records. Run the [checks](testing.md), record results below and update the [implementation register](implementation-register.md). Follow the [release checklist](maintenance.md) separately.

## Validation history

15 December 2026 · Application revision `37d37e4` on `codex/official-patch-audit`. The roster and legacy checks passed. Both [Playwright suites](testing.md) passed in Chromium and Firefox. The roster check ties the pending names to Legend round 21. Browser assertions cover the two warnings and three Ascent labels. These tests use the local snapshot. New announcements require manual review.

Follow-up on 15 December · The owner confirmed the roster and grade convention. [Closeout tests](testing.md) now require both round 21 names without warnings and all 48 palette entries.
