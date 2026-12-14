# AUD-01 · Local and live guide comparison

Both local schedules use responsive round cards. The original 14-day data remains available, and PNG export retains the table format. The user selected this design after the initial comparison.

## Scope and evidence

The [public guide](https://alliancebattleguide.web.app/) was observed on 14 December 2026. The original assessment at `2bc679d` compared two local tables with 28 live rounds. The local interface changed at `2d79b12`. This matrix reflects the follow-up work through `94ac292`. It compares the **28-round profile** unless stated otherwise.

Chromium captures used 1440 × 960, 820 × 960 and 390 × 844 viewports. On desktop both guides pair Extreme and Legend. Infinite spans the row. At tablet width long names can truncate. On mobile the modes stack. The local guide places jump controls above the cards to avoid covering selections. The [automated tests](testing.md) exercise both local browser engines. The public comparison used Chromium.

A read-only Chromium recheck on 14 December 2026 counted 156 character slots, 52 team controls and 18 palette choices on the public page. These counts match the local 28-round profile.

The public session exposed character and uniform pickers, team previews, language and settings controls, rankings, HTML downloads and empty-profile JSON export. No admin functions or live import, reset, equipment or save operations were tested. Public observations establish interface behaviour only. They cannot confirm gameplay rules or continued live-site behaviour.

The [15 December audit](patches.md) updated the local warning for two Legend round 21 uniforms. The public observations below remain dated 14 December.

## Feature matrix

P1 covers planning data, P2 covers interface and interaction, and P3 covers secondary tools. “Keep” records intentional local features.

| Feature | Local fork | Public guide | Implementation difference | Priority | Dependencies | Next action |
|---|---|---|---|---|---|---|
| Schedule | 24 Extreme, 24 Legend, 4 Infinite | Same counts observed | Local guide can also switch to the original 14-day profile | P1 | Verified rotation | Validate game schedule before revising it |
| Infinite | Full-width rounds 3, 10, 17, 24 | Same placement | Local uses a dedicated abi mode. Live renders special Extreme rows. | P1 | Game mechanics | Check boss requirements |
| Restrictions and time | Icons, round marker, weekly reset hints | Icons, current-round jump, double-entry note | Local mirrors the observed device-noon calculation | P1 | Server time evidence | Confirm boundary and time zone |
| Character lists | Editable per battle and role | Daily lists, public search and clear | The 76-choice fallback from the first card version was replaced with the 52 observed lists | P1 | [Roster](roster.md) | Track changes and protect edits |
| Uniforms | Mask picker, attributes and mismatch warnings | Mask picker with selected uniform labels | Local includes additional forms. Live enforcement of eligibility was not established. | P1 | Form-specific records | Verify attributes for the [two confirmed uniforms](patches.md) |
| Team suggestions | Reference and alternative with Apply and gear icons | Current Meta and Alternative with Apply | Local preserves equipment independently of advice | P1 | Patch and build evidence | Verify recommendations |
| Character management | Public local list editor | Master editor hidden from public session | No owned-character or owned-uniform inventory verified | Keep | LocalStorage | Retain manual overrides |
| Portraits | No character art | No individual character portraits observed in tested slots | Masks indicate uniform controls | Deferred | Artwork rights | Do not infer portrait support |
| CTPs | Six groups and 18 colour choices | Same groups and identifiers observed | Local uses repository icons and a mobile palette button | P2 | Equipment inventory | Preserve colour IDs |
| Settings and reset | Profile switch, editor, mode clears, selection reset | Settings include backup and reset actions | Local reference-mode clears affect shared characters across rounds | P2 | Backups | Check destructive actions on test data |
| Language | EN, PT, ES with partial translations | PT-BR, EN-US, ES-ES | Some English live controls displayed Portuguese strings | P2 | Translation review | Review prompts and exports |
| Theme and navigation | Sticky header, right palette, mobile shortcut row | Header, right palette, floating jumps | Local light mode also lightens ranking panels | P2 | Device and contrast tests | Preserve readability |
| Rankings | Numbered character and CTP panels | Two numbered panels | Counts depend on selected slots and active equipment | P3 | Duplicate handling | Retest ties and conflicts |
| Shared reports | Header PNG and Settings HTML | HTML download, no PNG control observed | Local HTML includes both rankings | P3 | Browser downloads | Keep both formats |
| External links | Language-specific artifacts catalogue | Catalogue and project support | No local donation action | P3 | Link availability | Recheck catalogue links periodically |
| Storage | Browser-only profiles | Firebase scripts and identity and Firestore traffic observed | No local sign-in or cloud sync | Keep | Static hosting | Preserve local operation |
| Backup | Versioned profile JSON | JSON download and import control | Formats differ. Live sample lacked a version field. | P1 | [Backup schema](architecture.md#backup-compatibility) | Keep validation and confirmation |

## Evidence behind the changes

- The first card comparison found 156 corresponding default slots and matching displayed uniform labels. Nine character naming variants explained 25 differences. Examples include Phil Coulson versus Coulson and Scarlet Witch versus Wanda.
- All three public pickers within each battle offered the same choices. Round 1 Extreme listed 8 characters and Legend 14. Both round 2 lists contained 112. Infinite round 3 contained 111. Counts exclude the clear action.
- The comparison of 41 distinct uniform menus found 13 missing choices across 11 characters. [Roster tests](../tests/roster.cjs) now check those choices using the community roster names.
- Public requests included Tailwind, fonts, advertising, Firebase, jsDelivr icons and Firebase Storage. No standalone schedule CSV or roster JSON appeared in that session. The local application loads its data from static scripts.
- The live JSON sample included `baxSelections`, `balSelections`, `colors`, `nickname` and `acknowledgedUpdates`. The delivered page referenced `app_lang`, `theme`, `baxbal_master_cache` and `baxbal_progress_cache`. This does not demonstrate cloud recovery or compatibility with local saves.

To repeat the comparison, use fresh browser profiles, select the 28-round guide and compare the same viewport, language, theme and round. Inspect the round 1 Extreme leader picker, Luna Snow’s mask, the team preview, an Infinite battle, Settings and rankings. Record dates and distinguish public observations from local test results.
