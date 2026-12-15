# Architecture and data formats

## Runtime

[The page](../index.html) runs directly from disk or a static host. Tailwind and html2canvas 1.4.1 load from CDNs. [guide.css](../guide.css) and the root PNGs supply the responsive layout and icons. There is no production build, database, Firebase connection or account.

| File | Responsibility |
| --- | --- |
| [index.html](../index.html) | Markup, inline styles, original CSVs and lists, legacy aliases, persistence, picker events, equipment, rankings and PNG rendering |
| [rounds.js](../rounds.js) | Ordered reference battles, restrictions and two suggested teams per battle |
| [roster.js](../roster.js) | Battle choices, form attributes and uniform aliases |
| [identity.js](../identity.js) | Permanent character and form identifiers, save conversion and battle keys |
| [eligibility.js](../eligibility.js) | Form lookup, restriction comparison, warning text and migration of former generated lists |
| [guide.js](../guide.js) | Profile selection, round cards, palette, team and uniform menus, translations, JSON backups and HTML reports |

These are classic scripts sharing page scope. The data and eligibility scripts load before the deferred guide script. At DOMContentLoaded the page sets up controls, seeds the active schedule, overlays browser lists and progress, reconciles CTPs and renders in the saved theme. Keep `tests/Dockerfile` and its ignore file in sync with new runtime assets.

## Uniform evidence

For restricted battles, `checkForm` compares every required tag with the selected form. Missing attributes return `unknown` and display **Unverified**. Unrestricted battles skip this check.

The [patch register](patches.md) records the evidence behind these labels. The browser reads the bundled JavaScript. No forum request or save migration is required.

## Schedules and identity

A reference record has `day`, `mode`, `restriction`, `team` and `alternative`. Each team contains three ordered tuples of character, uniform and suggested CTP. Infinite replaces both regular battles on rounds 3, 10, 17 and 24. The indicator counts 24-hour periods from the existing round-one date, 30 October 2025, anchored at 15:00 UTC. The [event tracker](https://ezzygamestats.com/games/digital-games/marvel-future-fight/tools/mff-event-time-tool.html) lists this time for Alliance Battle entries. The browser formats the next reset in the device time zone, including the offset on the target date. The timer refreshes on page visibility changes and updates the marker without rebuilding team cards. The clock depends on the device clock being correct.

Modes are `bax` (Extreme), `bal` (Legend) and `abi` (Infinite). Daily lists use keys such as `abi-3` with `solador` for the first slot and `suporte` for the other two. In the original guide these represent damage and support roles. In the reference guide the first slot is the leader.

In memory, `tableData` retains the original fields and positional colour keys. [identity.js](../identity.js) converts them at the storage boundary. Version 2 uses mode and day (for example `abi-3`) and stores colour on each slot. Known characters and uniforms use tagged IDs. Unlisted names stay literal, including a custom name such as `c38`. List entries and equipment use the same character references. IDs were seeded from the community snapshot and frozen locally. Never renumber them when changing labels or sorting rows.

## Browser storage

| Key | Contents |
| --- | --- |
| `guideProfile` | Explicit selection of `original` or `reference`. Without a preference, existing original progress or lists select the original guide. |
| `theme`, `guideLanguage` | Shared dark or light theme and interface language (`en`, `pt`, `es`) |
| `progressData`, `customLists` | Original progress, nickname, cell colours and editable daily lists |
| `guide28.progress.v1`, `guide28.lists.v1` | Reference progress, nickname, character equipment, cell colours and editable daily lists |

Both modes of storage are local to the browser. Moving between a file URL and a hosted URL can expose a different storage area. Export each profile before moving. See [alias handling](localization-review.md) and [choice migration](roster.md).

The 28-round uniform ranking counts occupied slots by character and uniform, excluding base appearances. Equal counts sort alphabetically. Character rankings count occupied slots. Equal counts follow first appearance in Extreme and Infinite round order, then Legend. CTP rankings count each active character with a resolved assignment once. The 28-round equipment map remembers characters temporarily absent from all teams. Original progress relies on cell colours. In the reference profile, clearing a mode removes equipment from characters used in that mode across all rounds. In the original profile shared characters can regain colours from the other mode during synchronisation.

## Backup compatibility

The guide exports `guide-14.json` or `guide-28.json`. Version 2 contains profile, battles, equipment, lists, nickname, theme and language. Local storage key names remain unchanged for discovery. Version 1 progress and lists load through the old layout and convert on save. A confirmed version 1 backup restore writes version 2 immediately. Older builds cannot read version 2. Retain a version 1 backup before upgrading.

Restore accepts files up to 5 MiB. It checks profile, version, theme, language, equipment, battles, restrictions, slot data, lists and colours. Unknown catalogue references are rejected. The original version 1 row order must still match when importing an old backup.

After confirmation, restore writes the active progress and lists plus the shared preferences, then reloads. If a write fails, restore rolls back earlier successful writes in reverse order. A second failure during rollback can still interrupt recovery. Keep a prior backup. There is no importer for Firebase exports or an automated conversion between the two schedules.
