# LOC-01 · English localisation and save compatibility

The initial review covered the original `8b5baef` page and the English changes through `7bb0f16`, the head of [draft PR #1](https://github.com/Letlaka/baxbal/pull/1). The current local application at `94ac292` retains those migrations. Later commits added a second schedule, interface language choices and separate static scripts. See [architecture](architecture.md) for the current file and storage layout.

English is the default. The language selector changes many labels and weekdays in Portuguese and Spanish. Names, some prompts and export text remain English. Changing language reloads the page and keeps the same internal row keys. The original review predates these language controls.

## Name evidence

Compared the English choices against the [ThanosVibs roster](https://thanosvibs.money/characters) and its public [character records](https://thanosvibs.money/api/characters). The [uniform records](https://thanosvibs.money/api/uniforms) are also reachable. These are community sources. Matching a label cannot prove which character the Portuguese author meant.

| Original forms | English roster match |
|---|---|
| Wanda, Mercenário, Treinadora, Encantor | Scarlet Witch, Bullseye, Taskmaster, Enchantress |
| Mistica, Mistíca, Mística | Mystique |
| Doc Oc, Morgana, Proxima, Mbaku | Doctor Octopus, Morgan le Fay, Proxima Midnight, M'Baku |
| Kitty Pride, Phylla-Vel, Starlord, Antiman | Kitty Pryde, Phyla-Vell, Star-Lord, Anti-Man |
| Coulson, Hope, Rocket, Zemo, She Hulk | Phil Coulson, Hope Summers, Rocket Raccoon, Baron Zemo, She-Hulk |
| NOVA (Richard), Robbie Reyes, Miles Morales | Nova (Richard Rider), Ghost Rider (Robbie Reyes), Spider-Man (Miles Morales) |

**Open identity** — Chama Solar remains provisionally displayed as Sun Fire from the draft. Neither that label nor Sunfire matched the roster. Do not merge it into Sun Bird or Sunspot. Seek a Portuguese and English in-game comparison or confirmation from the original author. Encantor and Treinadora also need bilingual confirmation. Exact matches to known shorthand in custom names are indistinguishable from legacy recommendations.

Netmarble documents [Competition](https://forum.netmarble.com/futurefight_en/view/76/1856660), [Liberation and its grades](https://forum.netmarble.com/futurefight_en/view/2196/1823916) and [Insight](https://forum.netmarble.com/futurefight_en/view/2196/1789072). The [community CTP reference](https://www.thanosvibs.money/ctps) informed the original review of Rage, Liberation, Insight and Competition. The current palette adds Judgement and Ascent. Each group has Brilliant, Mighty and normal choices. The normal tooltip omits a grade prefix. The original 12 colour IDs remain the first 12 entries in the 18-choice palette. The [official audit](patches.md) confirms all three Ascent grades. Full game inventory verification remains open.

The uniform warning **Attributes pending** appears as **Dados pendentes** in Portuguese and **Datos pendientes** in Spanish. It distinguishes a confirmed uniform name with missing attributes from an unrecognised form.

## Save migration

- Original progress and lists use `progressData` and `customLists`. Original CSV headings and role keys remain in Portuguese for compatibility. The UI displays ABX and ABL. The separate reference profile also displays ABI.
- Known aliases use exact matches. Unknown names stay literal. List deduplication keeps the first occurrence. Repeated migration is covered by [tests/legacy.cjs](../tests/legacy.cjs).
- Loading overlays usable fields on the defaults for each mode and row. A conflicting day number prevents that row from being applied. Invalid progress falls back to defaults. Saving later can replace the stored snapshot.
- The original defect collapsed two differently coloured Mystique aliases into a single assignment. The corrected implementation preserves conflicting cells and omits that character from CTP counts until explicit reassignment. Back up before clearing or resetting.
- Original assignments are cell-based. Only the reference profile has a separate equipment map for characters removed from all teams. Neither profile converts the other profile’s selections.

## Acceptance

The [browser suite](testing.md) passed on the current local branch. Independent bilingual confirmation, review of remaining untranslated text and owner approval remain open. The [public comparison](live-site-assessment.md) and local card implementation have already taken place.
