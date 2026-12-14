# Architecture and data formats

## Runtime

[The page](../index.html) runs directly from disk or a static host. Tailwind and html2canvas 1.4.1 load from CDNs. [guide.css](../guide.css) and the root PNGs supply the responsive layout and icons. There is no production build, database, Firebase connection or account.

| File | Responsibility |
|---|---|
| [index.html](../index.html) | Markup, inline styles, original CSVs and lists, legacy aliases, persistence, picker events, equipment, rankings and PNG rendering |
| [rounds.js](../rounds.js) | Ordered reference battles, restrictions and two suggested teams per battle |
| [roster.js](../roster.js) | Battle choices, uniform attributes, aliases and confirmed names awaiting attributes |
| [eligibility.js](../eligibility.js) | Form lookup, restriction comparison, warning text and migration of former generated lists |
| [guide.js](../guide.js) | Profile selection, round cards, palette, team and uniform menus, translations, JSON backups and HTML reports |

These are classic scripts sharing page scope. The data and eligibility scripts load before the deferred guide script. At DOMContentLoaded the page sets up controls, seeds the active schedule, overlays browser lists and progress, reconciles CTPs and renders in the saved theme. Keep `tests/Dockerfile` and its ignore file in sync with new runtime assets.

## Uniform evidence

For restricted battles, `checkForm` compares each required tag with the selected form’s attributes. Missing attributes return `unknown`. When the character and uniform appear in `confirmedUniformNames`, `formNotice` displays **Attributes pending**. Other unknown combinations show **Unverified**. Unrestricted battles skip this check.

The [patch register](patches.md) records the evidence behind these labels. The browser reads the bundled JavaScript. No forum request or save migration is required.

## Schedules and identity

A reference record has `day`, `mode`, `restriction`, `team` and `alternative`. Each team contains three ordered tuples of character, uniform and suggested CTP. Infinite replaces both regular battles on rounds 3, 10, 17 and 24. The indicator uses a 28-day cycle from 30 October 2025 at noon on the device clock. It is calculated during rendering. Refresh an open page after the boundary.

Modes are `bax` (Extreme), `bal` (Legend) and `abi` (Infinite). Daily lists use keys such as `abi-3` with `solador` for the first slot and `suporte` for the other two. In the original guide these represent damage and support roles. In the reference guide the first slot is the leader.

Each mode in `tableData` has a `data` array and a `colors` map. Rows retain `Dia`, `Restrição`, `Solador`, `Suporte 1` and `Suporte 2`. Reference rows add a `Uniform` suffix to each slot key for its uniform. Colour keys such as `0-2-abi` use a zero-based row within the mode, a column from 2 to 4 and the mode. That example means the first Infinite slot on round 3. Reordering rows or renaming characters can invalidate saved associations. Test a migration before either change.

## Browser storage

| Key | Contents |
|---|---|
| `guideProfile` | Explicit selection of `original` or `reference`. Without a preference, existing original progress or lists select the original guide. |
| `theme`, `guideLanguage` | Shared dark or light theme and interface language (`en`, `pt`, `es`) |
| `progressData`, `customLists` | Original progress, nickname, cell colours and editable daily lists |
| `guide28.progress.v1`, `guide28.lists.v1` | Reference progress, nickname, character equipment, cell colours and editable daily lists |

Both modes of storage are local to the browser. Moving between a file URL and a hosted URL can expose a different storage area. Export each profile before moving. See [alias handling](localization-review.md) and [choice migration](roster.md).

The 28-round uniform ranking counts occupied slots by character and uniform, excluding base appearances. Equal counts sort alphabetically. Character rankings count occupied slots. Equal counts follow first appearance in Extreme and Infinite round order, then Legend. CTP rankings count each active character with a resolved assignment once. The 28-round equipment map remembers characters temporarily absent from all teams. Original progress relies on cell colours. In the reference profile, clearing a mode removes equipment from characters used in that mode across all rounds. In the original profile shared characters can regain colours from the other mode during synchronisation.

## Backup compatibility

[guide.js](../guide.js) exports `guide-14.json` or `guide-28.json`. Version 1 contains `version`, `profile` (the progress key), `tableData`, `equipment`, `lists`, `nickname`, `theme` and `language`. The profile identifier differs from the browser preference value.

Restore accepts files up to 5 MiB. It checks the profile, version, theme, language, equipment colours, expected rows and restrictions, slot strings, role lists and cell colour keys. A profile match alone does not guarantee compatibility after a schedule change. Custom names need not occur in the roster. Validation does not verify game eligibility.

After confirmation, restore writes the active progress and lists plus the shared preferences, then reloads. If a write fails, restore rolls back earlier successful writes in reverse order. A second failure during rollback can still interrupt recovery. Keep a prior backup. There is no importer for Firebase exports or an automated conversion between the two schedules.
