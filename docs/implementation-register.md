# Implementation register

| ID and scope | Status | Branch | PR | Dependencies | Acceptance criteria | Validation results | Outstanding issues |
|---|---|---|---|---|---|---|---|
| LOC-01 English UI and saves | Under Review | feature/english-localization | [1](https://github.com/Letlaka/baxbal/pull/1) | original saves and terminology | English UI, intact selections and colours, passing browsers | [Legacy and browser checks passed](testing.md) | [Alias evidence and visual review](localization-review.md) |
| AUD-01 public feature comparison | Under Review | chore/live-site-assessment | — | Local 2bc679d, LOC-01 pending | observed matrix with evidence, priorities and gaps | [Chromium comparison and local Firefox regression](live-site-assessment.md) | Recheck if accepted baseline changes. Live writes untested |
| DATA-01 character sources | Not Started | chore/character-data-assessment | — | AUD-01 | independently dated patch and missing roster/uniform inventory | — | source rights |
| DATA-02 static data | Not Started | refactor/static-data | — | DATA-01 | unique IDs, validated references, compatible saves | — | file loading |
| FEAT-01 parity | Under Review | feature/live-site-parity | — | AUD-01, DATA-02 pending | confirmed features and safe backup round trips | [Option B tests](testing.md) and [roster checks](roster.md) | Snapshot only. Check patch, translations, touch and rights |
| DATA-03 roster | Not Started | feature/character-uniform-update | — | DATA-02, FEAT-01 | sourced attributes and portraits per uniform | — | asset rights |
| AB-01 schedules | Not Started | feature/battle-schedules | — | DATA-03 | verified rotations and eligibility with overrides | — | reset and boss rules |
| META-01 teams | Not Started | feature/meta-recommendations | — | AB-01 | sourced advice separate from eligibility | — | patch confidence |
| CTP-01 equipment | Not Started | feature/ctp-management | — | META-01 | verified grades, consistent colours and counts | — | inventory |
| QA-01 regression suite | Not Started | test/regression-suite | — | CTP-01 | browser, data and security checks pass | — | expand baseline |
| DEP-01 Pages | Blocked | chore/github-pages | — | QA-01 and permissions | deployed prefix, assets and storage verified | — | redistribution unconfirmed |
| MAINT-01 patch process | Not Started | chore/patch-maintenance | — | DEP-01 | repeatable source review, checks, changelog and approved release | — | automation feasibility |
