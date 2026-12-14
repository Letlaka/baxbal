# Implementation register

Show the active day’s teams and restrictions, let players choose uniforms and assign CTPs. Use ThanosVibs only to cross-check data for existing register actions. Skill rotations, damage calculators and extra planning tools are outside scope.

Application baseline reviewed on 15 December 2026 on `codex/guide-closeout`. Branches identify where the relevant work was introduced. PR references reflect the 14 December review, when [draft #1](https://github.com/Letlaka/baxbal/pull/1) was the only open PR observed. A dash means no PR identified. See the [plan](implementation-plan.md) for revision history.

| ID and scope | Status | Development branch | PR | Dependencies | Acceptance criteria | Validation results | What closes the action |
|---|---|---|---|---|---|---|---|
| LOC-01 English interface and saves | Under Review | `feature/english-localization` | [1](https://github.com/Letlaka/baxbal/pull/1) | Historical names and storage | English terminology, preserved selections and colours | [Legacy and browser checks](testing.md) passed locally. Docker setup is beyond the draft head. | [Alias confirmation](localization-review.md), owner review |
| AUD-01 public comparison | Completed | `chore/live-site-assessment`, updated on `feature/live-site-parity` | — | LOC-01 baseline | Evidence, priorities and unresolved differences | [Comparison](live-site-assessment.md) covers three widths and public controls | Owner confirmed the public comparison. Live writes and restricted features excluded from scope. |
| DATA-01 source assessment | In Progress | `feature/live-site-parity`, `codex/official-patch-audit` | — | AUD-01, official patch evidence | Dated patch and inventory of changes | [Four official notices](patches.md) through 9 December UTC | Check intervening releases, reconcile the full snapshot and record reuse rights |
| DATA-02 static organisation | Completed | `codex/guide-closeout` | — | DATA-01, migration design | Stable records and compatible saves | [Version 2](architecture.md#backup-compatibility) keys battles by mode and day. Roster tests cover ID uniqueness, renames, reordering and custom labels. Both profiles import version 1. | Closed for the daily guide |
| FEAT-01 live interface and controls | Completed | `codex/guide-closeout` | — | AUD-01, partial DATA-02 | Round cards, editing, backups and exports | [Playwright](testing.md) checked responsive cards, touch selection, uniform controls, equipment, profiles, restore and exports. Physical device and accessibility review remains with QA-01. | Closed for the daily guide |
| DATA-03 roster and uniforms | Completed | `codex/guide-closeout` | — | DATA-01, DATA-02 | Sourced forms and eligibility | Owner confirmed the roster, including Black Bolt (Universal, Inhuman) and Karnak (Speed, Inhuman). 119 characters and 331 uniforms validated. Artwork rights remain with DEP-01. | Closed for the daily guide |
| AB-01 rotation and restrictions | In Progress | `feature/live-site-parity` | — | DATA-03, game rules | Verified schedules, reset, eligibility and overrides | [All 52 restriction sets match](thanosvibs-review.md). [15:00 UTC reset](architecture.md#schedules-and-identity) with automatic rollover and local times | Check the cycle anchor against the active day and restrictions in game |
| META-01 teams | Completed | `codex/guide-closeout` | — | AB-01, roster evidence | Eligible teams with independent equipment | Both browsers applied 104 teams and checked 312 selected forms. Team changes preserve assigned gear. This confirms eligibility under the bundled rules only. | Closed for the daily guide |
| CTP-01 equipment | Completed | `codex/guide-closeout` | — | Item sources, legacy colours | Complete palette, grade colours and counts | 16 types with owner-confirmed Normal, Mighty and Brilliant grades. Both browsers assigned and ranked 48 distinct colours. Original 18 IDs retained. | Closed for the daily guide |
| QA-01 regression suite | In Progress | `codex/regression-suite`, `codex/official-patch-audit` | — | Implemented features | Browser, data, accessibility and security checks | [Current test evidence](testing.md) passed | Finish [manual checks](testing.md#manual-release-checks), review security and run checks in CI |
| DEP-01 Pages | Blocked | Planned `chore/github-pages` | — | QA-01, permissions and approval | Published site verified under the project prefix | File and local HTTP /baxbal/ checks passed | Confirm rights, approve release, configure Pages and verify the published URL |
| MAINT-01 repeatable patch review | In Progress | `feature/live-site-parity`, `codex/official-patch-audit` | — | Reliable sources and release approval | Demonstrated patch review, checks and release | [First audit](patches.md) and local validation | Complete an approved release and document rollback |


## Closeout evidence

Six actions are complete for the daily guide. The [public comparison](live-site-assessment.md) and [roster](roster.md) have owner confirmation. The remaining work covers localisation, broader source review, in-game cycle confirmation, release QA, publication and a complete release cycle.

See [testing](testing.md) for browser evidence and manual release checks. Completion does not authorise merging or deployment.
