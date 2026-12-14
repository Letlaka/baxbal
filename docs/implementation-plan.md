# Implementation plan

## Product scope

Show the active day’s teams and restrictions, let players choose uniforms and assign CTPs. Use ThanosVibs only to cross-check data for existing register actions. Skill rotations, damage calculators and extra planning tools are outside scope.

## Current baseline

The local implementation on `codex/guide-closeout` follows the [register](implementation-register.md). Earlier revisions are listed below.

| Revision | Decision or delivered change |
|---|---|
| `8b5baef` | Original Portuguese baseline used by the migration tests |
| `4e90508`, `1523d8c`, `7bb0f16` | English interface, attribution, alias handling, collision protection and tests |
| `2bc679d`, `20c7caf` | Local Docker browser service and initial comparison against the public guide |
| `2d79b12` | User selected Option B. Both profiles use round cards. The original table format remains in PNG exports. |
| `94ac292` | Battle-specific choices, form checks, menu and ranking refinements, HTML export and catalogue link |
| `88b55f1` | Backup rollback fix, local project-path checks, shared equipment and profile regression tests |
| `37d37e4` | Official patch register, pending attribute warnings and checks for Legend round 21 and Ascent grades |

The initial assessment ran before formal LOC-01 acceptance. The user then requested the card interface and the follow-up priorities. Several roadmap items therefore have partial implementations on the parity branch. No phase gains acceptance solely from a commit or passing test.

## Next work

1. **Verify the game baseline.** Extend the [official audit](patches.md) and check that the round after the 15:00 UTC reset matches the in-game day.
2. **Protect existing profiles.** Keep version 1 import coverage and the version 2 stable IDs. Test label changes and reordered records before release.
3. **Review recommendations and equipment.** Check each team against the day’s restrictions. Verify the grades and colour mappings of selectable CTPs. Preserve manual choices and separate equipment from advice.
4. **Finish acceptance.** Review translations, real touch interaction, accessibility, exported content and storage failures. Run the [test suite](testing.md) and document any remaining issues in the register.
5. **Prepare release only after authorisation.** Confirm rights, obtain owner approval for merges, then validate the static site under the intended Pages path. Follow the [maintenance checklist](maintenance.md).

Use focused branches and PRs for subsequent work. Separate the existing stacked changes deliberately so reviewers can identify what each PR adds. Preserve static hosting, direct-file use, attribution and browser-only persistence.
