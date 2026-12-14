# AUD-01 · Alliance Battle Guide comparison

14 December 2026 · [Live reference](https://alliancebattleguide.web.app/) · Local baseline `2bc679d` · LOC-01 still under review.

**Keep the local tables, left CTP sidebar, searchable inputs, day editor, rankings and PNG export.** The most important difference is the meaning of a row. Both guides use three characters but they organise rounds, positions and recommendations differently. Changing labels or simply extending a 14-day array would misplace existing teams.

## Browser evidence

The Docker Compose Playwright service ran the local Chromium and Firefox regression suite successfully. The SHA-256 of the packaged index.html matched the working file. A separate Chromium session opened file:///guide/index.html and the public URL in fresh contexts. Both used the same viewport sizes. These are width checks, without touch emulation.

| Viewport | Local | Live |
|---|---|---|
| 1440 × 960 | 12 complete ABX rows plus part of day 13. ABL follows below. | Three rounds visible, including one Infinite round. Fixed header, right palette, navigation buttons. |
| 820 × 960 | Table columns remain aligned, action buttons wrap. | The two team cards share a row and long names shorten. |
| 390 × 844 | Both tables measure 431 px inside 326 px scroll areas. Support slots require horizontal scrolling. | Modes stack vertically. Some names and uniform labels truncate. |

Recheck by counting rows in the local table bodies, then inspecting the visible round and mode headings inside the live table-container. Open the eye control beside Extreme in round 1, the mask on Luna Snow and the first character picker. Use the settings and language menus, export an empty profile, toggle theme and jump to rankings. No live progress was deliberately saved, imported or reset. No admin controls were accessed.

## Feature matrix

High means necessary for safe planning or migration. Medium improves everyday use. Low is optional. Keep identifies existing local behaviour to protect.

| Feature | Available in fork | Available in live website | Implementation differences | Priority | Dependencies | Proposed approach |
|---|---|---|---|---|---|---|
| ABX and ABL | 14 rows each | 24 of each in 28 rounds | 84 local selection cells versus 156 live across all modes | High | Verified rotation and save mapping | Keep separate tables and show round numbers |
| ABI | No | Rounds 3, 10, 17, 24 | Infinite occupies the full round in place of both other modes | High | Official mechanics and restrictions | Dedicated table with shared round IDs |
| Restrictions | Text | Icons | Local day 1 ABX Villain + Blast, ABL Speed + Human + Female. Live round 1 Extreme Speed + Hero + Female, Legend Universal + Male | High | Game sources and uniform facts | Retain readable text. Verify each row independently |
| Current round and reset | Weekday labels | Highlight, jump, weekly double-entry note | Live marks rounds 1, 8, 15, 22. Observed current round 19. Script counts from local noon on 30 Oct 2025, modulo 28 | High | Independently verify time zone and reset | Highlight rows after verification |
| Team positions | Damage Dealer, Support 1, Support 2 | Leader, Pos. 1, Pos. 2 | The first position has different semantics | High | Team model, legacy migration | Keep editable cells. Represent leadership explicitly without inferring it from damage |
| Character search | Yes | Yes | Local role lists. Live picker has search and clear. Some controls remain Portuguese in English | Keep | Daily options | Retain role lists and add an explicit clear choice |
| Roster management | Public add/remove per day and role | Public picker only | Live script limits master editing to admins. No ownership checklist verified | Keep | LocalStorage | Preserve local editor. Treat ownership as separate scope |
| Portraits | No | No distinct portraits observed | Mask controls, restriction icons and CTP images appear, not individual character art in tested slots | Low | Asset permissions | Defer portraits |
| Uniform selection | No | Yes | Round 1 Luna Snow menu showed no uniform, Summer Lilac, Lifestyle Series 1 and Mirae 2099 | High | Sourced uniform IDs and attributes | Compact control inside existing cell. No evidence of automatic eligibility checks |
| Meta and alternatives | Default choices | Eye opens two builds with Apply controls | Round 1 uses the same trio with different Luna Snow uniforms and displays per-character CTP advice | High | Dated recommendations and overrides | Optional row details. Never overwrite equipped CTPs with advice |
| CTP management | 4 groups, 12 colours | 6 groups, 18 colours | First 12 IDs match. Live adds Judgement and Ascent. Both PNGs exist locally | Medium | Verify grades and colour mapping | Extend left palette preserving existing IDs |
| Rankings | Character and CTP counts | Both plus jump control | Live code counts active characters for equipment. Empty profile showed no CTP rows | Keep | Repeated appearances, ABI model | Test counts across modes and aliases |
| Reset | Reset teams and clear colours per mode | Separate character and CTP reset paths in source | Live destructive actions untested | Medium | Backup and scope tests | Preserve existing granularity and confirmations |
| Backup | No | JSON export downloaded. Import control present | No explicit version in observed file. Import handler checks three top-level fields | High | Validated schema and migration | Add versioned local round trip before changing schedules |
| Shareable export | PNG downloaded in both browsers | HTML document downloaded | No PNG action seen in live toolbar or settings | Keep | Export layout tests | Retain PNG. HTML optional |
| Language | English | PT-BR, EN-US, ES-ES | English live picker includes Pesquisar and Limpar | Low | Translation review | Keep English default |
| Mobile navigation | Left menu, scrollable rows | Stacked cards and jump buttons | Local support cells extend beyond first viewport | Medium | Narrow-width tests | Add a scroll cue and optional jump links without changing table layout |
| Themes | Light and dark | Light and dark | Live toggle moved into settings | Keep | Contrast tests | Keep existing toggle |
| Persistence | Browser storage, manual and automatic save | Save control and Firebase integration | Different storage formats and identity handling | Keep | Static hosting, privacy | Remain local. No accounts or cloud service |
| Other links | No | Artifacts catalogue and support links | External destinations not assessed | Low | Scope review | Leave out of planning changes |

## Data and compatibility evidence

- Local requests included Tailwind, html2canvas, four repository icons and a Netmarble background. The local page reads progressData, customLists and theme. Its two CSVs and daily lists are embedded.
- The public page loaded Tailwind, Google Fonts, Firebase modules, jsDelivr PNGs, a Firebase Storage image and an advertising script. Browser traffic included Firebase identity and Firestore listener requests. No standalone public schedule CSV or roster JSON appeared in this session. No authenticated data was queried separately.
- The fresh live profile exposed theme in LocalStorage. The delivered script also references app_lang, baxbal_master_cache and baxbal_progress_cache. Cache writes and cross-device restoration were not verified.
- The downloaded JSON contained baxSelections, balSelections, colors, nickname and acknowledgedUpdates. The source renders Infinite from a special Extreme row. A separate ABI key was absent. This does not establish populated backup compatibility. HTML export returned an HTML document. Live Apply, equipment writes, import, cloud persistence and account-specific behaviour remain unverified.

## Recommended sequence

1. Verify the game schedule, reset and uniform changes independently in DATA-01. The public guide is evidence of interface behaviour only.
2. Before switching schedules, test a versioned backup and restoration of the existing profile. Preserve unknown names, conflicting CTPs and unmapped legacy days. Use stable mode and round identifiers. Never join the two schedules by array index alone.
3. Add verified ABI rows, uniform choices and optional team alternatives within the original table format. Retest mobile scrolling, rankings, saved overrides and PNG export. Keep recommendations separate from user assignments.

Do not redistribute live datasets, scripts or artwork without permission. This assessment changes no application behaviour.
