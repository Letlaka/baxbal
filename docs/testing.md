# Testing the guide

Run commands from the repository root. The browser suite uses isolated profiles. It does not use your saved browser data or require an application server. Internet access is required for the page's CDN scripts and for the first image build.

## Recommended checks

```sh
docker compose config --quiet
docker compose run --build --rm playwright
node tests/legacy.cjs
git diff --check
```

[Compose](../compose.yaml) runs the roster validator, then the localisation suite in Chromium and Firefox, then the closeout suite in both engines, stopping at the first failure. Use Docker Compose v2 or later. The image includes the browser binaries, Node driver, page, runtime scripts, stylesheet, PNGs and three test scripts. Keep the Playwright image digest, tag and npm version aligned in [tests/Dockerfile](../tests/Dockerfile). The current version is 1.55.1.

The separate legacy check needs Git, Node and the original `8b5baef` commit. It runs on the host because the test image excludes repository history. Node 24 was used for the host checks.

## Compare a fresh community roster

Run this optional check from the repository root when reviewing a patch. It reads a downloaded snapshot without modifying the live guide. Investigate missing IDs and differences against the [official notices](patches.md). New characters outside the curated roster require separate review.

```sh
snapshot=$(mktemp)
curl --fail --silent --show-error --location https://thanosvibs.money/api/characters --output "$snapshot" &&
node tests/reconcile.cjs "$snapshot"
```

## Run one check

```sh
node tests/roster.cjs
docker compose run --build --rm playwright node tests/localization.cjs chromium
docker compose run --build --rm playwright node tests/localization.cjs firefox
docker compose run --build --rm playwright node tests/closeout.cjs chromium
docker compose run --build --rm playwright node tests/closeout.cjs firefox
```

To run without Docker on a Unix-like host with Node and npm, install the development tools in a temporary directory.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright@1.55.1
"$tools_dir/node_modules/.bin/playwright" install chromium firefox
NODE_PATH="$tools_dir/node_modules" node tests/localization.cjs chromium
NODE_PATH="$tools_dir/node_modules" node tests/localization.cjs firefox
NODE_PATH="$tools_dir/node_modules" node tests/closeout.cjs chromium
NODE_PATH="$tools_dir/node_modules" node tests/closeout.cjs firefox
```

The localisation runner accepts `CHROME` for an existing Chromium executable and `URL` for a served test copy. By default it opens the local file. Use only an isolated copy of this application as the target. The suite modifies storage and resets teams in its test context. Firefox needs a writable home for its caches.

## Daily guide closeout

Verified on 15 December 2026 on `codex/guide-closeout`. Compose validation, both browser suites in Chromium and Firefox, both Node checks and the whitespace check passed.

| Check | Coverage |
| --- | --- |
| [Legacy comparison](../tests/legacy.cjs) | Compiles the inline script and compares the original schedules and lists after two localisation passes. Checks the first 12 colour IDs against Git history. |
| [Roster validation](../tests/roster.cjs) | Checks 52 unique battle keys, duplicates, base forms, aliases, all 13 previously missing choices, matching forms and all 119 character and 331 uniform IDs. |
| [Browser suite](../tests/localization.cjs) | Checks 28 rounds, 156 slots, four Infinite rounds, 48 palette choices, edited and generated lists, uniform warnings, team changes, CTP persistence and profile switching. |
| Persistence and exports | Exercises original Portuguese and English saves, conflicting aliases, reassignment and shared colours after an original Extreme clear, malformed and partial storage, a rejected backup and a confirmed 28-round restore. Checks HTML content and both PNG signatures. |
| Layout and controls | Tests widths of 390, 820 and 1440 pixels, mobile navigation height, paired or stacked cards, language switches, themes, management, search, equipment removal, reset and console errors. |

### Project path and restore checks

[The closeout suite](../tests/closeout.cjs) starts a temporary loopback server under `/baxbal/`. It checks loaded images and HTTP errors, an open tab crossing 15:00 UTC (17:00 Johannesburg) from round 28 to round 1, local times in UTC, Seoul and New York including a daylight-saving transition, and all 28 values of the round calculation. It exercises keyboard selection, equips Athena across Legend and Extreme, checks one ranking entry, cancels and confirms an Extreme clear, then verifies Infinite and Legend clears after reload.

Each browser applies both teams on all 52 cards through their Apply handlers. The tests check 312 selections against the displayed rules and exercise every palette colour and its ranking. An isolated 390 px touch context selects Veteran and changes Luna Snow’s uniform, then reloads.

Both profiles import a version 1 backup and restore version 2 with reversed battle order. Invalid catalogue IDs are rejected. The Node migration fixture checks renamed characters, custom labels, editable lists and colours after row reordering.

Both profiles export HTML with the expected row counts, three rankings for the 28-round guide or two for the original profile, and literal nickname markup. Both restore a downloaded backup, support cancellation and reject incompatible versions, changed restrictions and the other profile's file. A simulated persistent quota error on the second restore write exposed a partially saved profile. The fix rolls back successful writes only. The test compares every storage key with its pre-restore value.

Chromium uses Playwright mouse dragging. Headless Firefox did not reliably deliver a mouse drop, so its test dispatches drag events with a shared DataTransfer object.

Passing the roster tests means the bundled data is internally consistent with the displayed rules. It does not verify an official game patch. PNG signatures do not establish visual readability.

The [patch audit](patches.md) adds browser assertions for Legend round 21 and all three Ascent labels. When new attribute evidence arrives, update the corresponding roster and browser expectations together.

The uniform tests check Luna Snow’s picker order, slot count, manual override, bulk replacement, team application and inclusion in the HTML report.

## English interface review

The closeout suite checks the default language, nickname placeholder, both profiles’ editor headings, save notification, reset prompt, HTML report headers and the table headings used for PNG generation. It restores the old bilingual Agent Venom label and checks the approved Sun Fire entry in the original profile. The [name review](localization-review.md) records the evidence and owner decisions.

## Round 19 check

At approximately 01:47 SAST on 15 December 2026 (23:47 UTC on 14 December), the owner reported Round 19 with 15 hours and 13 minutes remaining. This matches the existing 28-day cycle and a reset at 17:00 SAST that day. The closeout test reproduces that minute and checks the transition to Round 20 at 15:00 UTC without reloading.

The test also checks the guide’s Extreme (Universal and Hero) and Legend (Combat and Alien) labels against the [previously compared schedule](thanosvibs-review.md). The owner observation covered the round and countdown only.

## Manual release checks

- Check long-press, double-tap, native Firefox drag-and-drop, full keyboard navigation, focus and contrast on real devices.
- Inspect both profiles' exported tables, HTML rankings and long names in light and dark themes.
- Test ordinary saves under storage pressure, the original Legend clear and interrupted saves. Back up first.
- If a patch changes the schedule, repeat the in-game round and reset comparison.
- Validate a hosted project-prefix build before deployment. See [maintenance](maintenance.md).
