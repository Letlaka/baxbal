# Official patch register

Reviewed 15 December 2026. DATA-01 covers the daily planner from the 13 October update through the 15 December review. The table lists relevant notices and examples screened out, newest first. The forum index returned an empty page, so the audit used indexed individual Netmarble notices. This is not an exhaustive release history. The latest verified checkpoint is the 9 December server patch at 05:49 UTC. Dates below follow the forum titles. The numeric client version is unknown for these records. The checkpoint does not certify the entire community roster or exclude later releases.

| Notice date | Official source | Confirmed change | Guide impact and status |
| --- | --- | --- | --- |
| 2026-12-08 | [Server patch](https://forum.netmarble.com/futurefight_en/view/2213/1898613) | Conversion event fixed for Normal, Mighty and Brilliant Ascent | CTP-01. All three palette labels verified. Keep the existing colour IDs. Event eligibility is outside the guide. |
| 2026-12-08 | [Completed patch](https://forum.netmarble.com/futurefight_en/view/2196/1898569) | Black Bolt gained War of Kings. Karnak gained Deadly Hands and Tier-4. Infinite Challenge received a stage name display fix. | DATA-03 and AB-01. Applied 9 December at 02:56 UTC. Legend round 21 names verified. The owner confirmed both forms for the Inhuman restriction. No evidence here for a schedule change. |
| 2026-12-01 | [Supply chest notice](https://forum.netmarble.com/futurefight_en/view/75/1898380) | Preview of reward changes | No effect on battle restrictions or equipped CTPs. |
| 2026-11-24 | [Black Friday offers](https://forum.netmarble.com/futurefight_en/view/2517/1898147) | Temporary store packs | Prices and promotions are outside scope. |
| 2026-11-19 | [November issues](https://forum.netmarble.com/futurefight_en/view/75/1897902) | Ascent could not be used in a conversion event | Resolved by the December server patch. No change to the three palette grades. |
| 2026-11-17 | [War of Kings update](https://forum.netmarble.com/futurefight_en/view/2196/1897819) | Lilandra, Deathbird and Vulcan introduced with Tier-3 and Tier-4 | DATA-03. Lilandra and Deathbird have attribute records. Vulcan appears in none of the daily choices or teams. |
| 2026-11-03 | [Dark Dimension event](https://forum.netmarble.com/futurefight_en/view/76/1897586) | Temporary character growth rewards | No change to team eligibility identified. |
| 2026-10-27 | [Dormammu and Clea event](https://forum.netmarble.com/futurefight_en/view/76/1897442) | Confirms upgrades for both characters | The roster already includes The Living Dark Planet and Death of Doctor Strange. Form labels and attributes were checked separately against the community dataset. |
| 2026-10-14 | [October issues](https://forum.netmarble.com/futurefight_en/view/2216/1897028) | Friend portrait display issue | No change to the roster. |
| 2026-10-13 | [Darkness and Magic update](https://forum.netmarble.com/futurefight_en/view/2196/1896956) | Ascent introduced for Instinct Attack. Wiccan and Morgan Le Fay received uniforms and Tier-4. Agatha Harkness introduced with Tier-3 and Tier-4. | CTP-01 and DATA-03. Ascent is in the palette. Classic is already selectable for Morgan le Fay. Wiccan and Agatha are absent from the curated lists and both team sets. |

## DATA-01 reconciliation

The [community roster](https://thanosvibs.money/api/characters) returned 898 records. The [reconciliation check](../tests/reconcile.cjs) matched all 119 base forms and 331 named uniforms by ID and compared type, species, gender and alignment. Two source labels were `???`. The December notice and owner confirmation supply the names for Black Bolt (`u10500038`) and Karnak (`u10200111`). The other 329 uniform labels matched directly.

| Character | Battle lists containing the character | Battles with a reference or alternative appearance |
| --- | ---: | ---: |
| Morgan le Fay | 19 | 7 |
| Dormammu | 16 | 2 |
| Clea | 1 | 1 |
| Lilandra | 1 | 1 |
| Deathbird | 6 | 6 |
| Black Bolt | 13 | 1 |
| Karnak | 1 | 1 |
| Wiccan, Agatha Harkness and Vulcan | 0 each | 0 each |

A release alone does not establish a daily recommendation. No roster, restriction or equipment change was needed for the reviewed notices. The [community comparison](thanosvibs-review.md) covers all 52 restriction sets. Netmarble has not independently verified the guide’s recommendations. The release checkpoint remains separate from in-game cycle verification (AB-01) and publication rights (DEP-01).

## How to review the next update

1. Start at [Netmarble](https://forum.netmarble.com/futurefight_en). Check update details, subsequent fixes and known issues since the checkpoint. Add a row for each relevant notice. Record the version when stated, completion time in UTC when available, affected records and unresolved questions. Preserve previous observations.
2. Verify restrictions and reset times in game. Use [community data](roster.md) to identify differences and the public guide for team ideas. Check team selections against the active restrictions. Never infer a form's attributes from its name.
3. Update only supported records. Run the [checks](testing.md), record results below and update the [implementation register](implementation-register.md). Follow the [release checklist](maintenance.md) separately.

## Validation history

15 December 2026 · Application revision `37d37e4` on `codex/official-patch-audit`. The roster and legacy checks passed. Both [Playwright suites](testing.md) passed in Chromium and Firefox. The roster check ties the pending names to Legend round 21. Browser assertions cover the two warnings and three Ascent labels. These tests use the local snapshot. New announcements require manual review.

Follow-up on 15 December · The owner confirmed the roster and grade convention. [Closeout tests](testing.md) now require both round 21 names without warnings and all 48 palette entries.
