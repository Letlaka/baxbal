# Implementation plan

## Current baseline

The local implementation is on `feature/live-site-parity` at `94ac292`. The branch includes the earlier localisation and assessment work. [PR #1](https://github.com/Letlaka/baxbal/pull/1) is a draft for the initial English localisation. Review the [register](implementation-register.md) before deciding what to merge.

| Revision | Decision or delivered change |
|---|---|
| `8b5baef` | Original Portuguese baseline used by the migration tests |
| `4e90508`, `1523d8c`, `7bb0f16` | English interface, attribution, alias handling, collision protection and tests |
| `2bc679d`, `20c7caf` | Local Docker browser service and initial comparison against the public guide |
| `2d79b12` | User selected Option B. Both profiles use round cards. The original table format remains in PNG exports. |
| `94ac292` | Battle-specific choices, form checks, menu and ranking refinements, HTML export and catalogue link |

The initial assessment ran before formal LOC-01 acceptance. The user then requested the card interface and the follow-up priorities. Several roadmap items therefore have partial implementations on the parity branch. No phase gains acceptance solely from a commit or passing test.

## Next work

1. **Verify the game baseline.** Extend the [official audit](patches.md) beyond the December checkpoint. Compare the [snapshot](roster.md) with official notes and in-game restrictions, especially the two forms with pending attributes, the reset time and Infinite mechanics. Record unknowns separately.
2. **Protect existing profiles.** Replace positional or name-based identifiers only with a tested migration. Exercise old backups, unknown names, changed restrictions, absent characters and conflicting colours. Keep separate 14-day and 28-round saves.
3. **Review recommendations and equipment.** Record sources, patch, confidence and alternatives. Check CTP grades, new items and colour mappings. Preserve manual choices and separate equipment from advice.
4. **Finish acceptance.** Review translations, real touch interaction, accessibility, exported content and storage failures. Run the [test suite](testing.md) and document any remaining issues in the register.
5. **Prepare release only after authorisation.** Confirm rights, obtain owner approval for merges, then validate the static site under the intended Pages path. Follow the [maintenance checklist](maintenance.md).

Use focused branches and PRs for subsequent work. Separate the existing stacked changes deliberately so reviewers can identify what each PR adds. Preserve static hosting, direct-file use, attribution and browser-only persistence.
