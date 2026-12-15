# LOC-01 · English localisation and save compatibility

The initial review covered the original `8b5baef` page and the English changes through `7bb0f16`, the head of [draft PR #1](https://github.com/Letlaka/baxbal/pull/1). The daily guide retains those migrations. Later commits added a second schedule, interface language choices and separate static scripts. See [architecture](architecture.md) for the current file and storage layout.

English is the default. The language selector changes many labels and weekdays in Portuguese and Spanish. Names, some prompts and export text remain English. Changing language reloads the page and keeps the same internal row keys. The original review predates these language controls.

## Name evidence

Compared the English choices against the [ThanosVibs roster](https://thanosvibs.money/characters) and its public [character records](https://thanosvibs.money/api/characters). The [uniform records](https://thanosvibs.money/api/uniforms) are also reachable. These are community sources. Matching a label cannot prove which character the Portuguese author meant.

| Original forms | English roster match |
| --- | --- |
| Wanda, Mercenário, Treinadora, Encantor | Scarlet Witch, Bullseye, Taskmaster, Enchantress |
| Mistica, Mistíca, Mística | Mystique |
| Doc Oc, Morgana, Proxima, Mbaku | Doctor Octopus, Morgan le Fay, Proxima Midnight, M'Baku |
| Kitty Pride, Phylla-Vel, Starlord, Antiman | Kitty Pryde, Phyla-Vell, Star-Lord, Anti-Man |
| Coulson, Hope, Rocket, Zemo, She Hulk | Phil Coulson, Hope Summers, Rocket Raccoon, Baron Zemo, She-Hulk |
| NOVA (Richard), Robbie Reyes, Miles Morales | Nova (Richard Rider), Ghost Rider (Robbie Reyes), Spider-Man (Miles Morales) |

### Owner-approved labels

On 15 December 2026 the owner accepted the following English labels. Of the 78 distinct names in the original profile’s default lists, 77 matched the English community snapshot directly.

| Legacy name | English display | Evidence and decision |
| --- | --- | --- |
| Encantor | Enchantress | [Netmarble](https://forum.netmarble.com/futurefight_en/view/2196/1664500) uses this English spelling. The roster’s Blast, Alien, Female and Villain attributes fit the original Extreme 1, Extreme 11 and Legend 12 lists. |
| Treinadora | Taskmaster | [Disney Brazil](https://imprensa.disney.com.br/novidades/com-vi%C3%BAva-negra-e-soldado-invernal-conhe%C3%A7a-o-novo-grupo-de-antiher%C3%B3is-da-marvel) names the Thunderbolts character Treinadora. [Netmarble’s May patch](https://forum.netmarble.com/futurefight_en/view/2196/1851642) identifies the Taskmaster uniform. Its Combat, Female and Human attributes fit the original team context. |
| Chama Solar | Sun Fire | Retained as a legacy label by owner decision. There is no matching character in the community dataset. Keep this name separate from Sun Bird and Sunspot and preserve its saved selections. |

The mixed Portuguese and English Agent Venom label now displays as **Guardians of the Galaxy** in the picker, team previews and exports. Old labels map to the same form when loading a save or restoring a backup.

The 48-choice palette preserves the first 18 colour IDs, including the original 12. Each of 16 groups has Brilliant, Mighty and Normal. The normal tooltip omits a grade prefix. See the [catalogue review](thanosvibs-review.md) and [official Ascent notice](patches.md).

The two confirmed round 21 forms no longer display pending warnings.

## Save migration

- Original progress and lists use `progressData` and `customLists`. Original CSV headings and role keys remain in Portuguese for compatibility. The UI displays ABX and ABL. The separate reference profile also displays ABI.
- Known aliases use exact matches. Unknown names stay literal. List deduplication keeps the first occurrence. Repeated migration is covered by [tests/legacy.cjs](../tests/legacy.cjs).
- Loading overlays usable fields on the defaults for each mode and row. A conflicting day number prevents that row from being applied. Invalid progress falls back to defaults. Saving later can replace the stored snapshot.
- The original defect collapsed two differently coloured Mystique aliases into a single assignment. The corrected implementation preserves conflicting cells and omits that character from CTP counts until explicit reassignment. Back up before clearing or resetting.
- Original assignments are cell-based. Only the reference profile has a separate equipment map for characters removed from all teams. Neither profile converts the other profile’s selections.

## Acceptance

LOC-01 is complete for the English interface and legacy saves. The owner approved the three labels and the [browser suite](testing.md#english-interface-review) passed in Chromium and Firefox. Portuguese and Spanish coverage remains partial. The [draft PR](https://github.com/Letlaka/baxbal/pull/1) covers only the earlier work.
