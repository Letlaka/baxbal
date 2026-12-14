# Testing the guide

Run commands from the repository root. The browser suite uses isolated profiles. It does not use your saved browser data or require an application server. Internet access is required for the page's CDN scripts and for the first image build.

## Recommended checks

```sh
docker compose config --quiet
docker compose run --build --rm playwright
node tests/legacy.cjs
git diff --check
```

[Compose](../compose.yaml) runs the roster validator, Chromium and Firefox in that order, stopping at the first failure. Use Docker Compose v2 or later. The image includes the browser binaries, Node driver, page, runtime scripts, stylesheet, PNGs and two test scripts. Keep the Playwright image digest, tag and npm version aligned in [tests/Dockerfile](../tests/Dockerfile). The current version is 1.55.1.

The separate legacy check needs Git, Node and the original `8b5baef` commit. It runs on the host because the test image excludes repository history. Node 24 was used for the host checks.

## Run one check

```sh
node tests/roster.cjs
docker compose run --build --rm playwright node tests/localization.cjs chromium
docker compose run --build --rm playwright node tests/localization.cjs firefox
```

To run without Docker on a Unix-like host with Node and npm, install the development tools in a temporary directory.

```sh
tools_dir=$(mktemp -d)
npm install --prefix "$tools_dir" playwright@1.55.1
"$tools_dir/node_modules/.bin/playwright" install chromium firefox
NODE_PATH="$tools_dir/node_modules" node tests/localization.cjs chromium
NODE_PATH="$tools_dir/node_modules" node tests/localization.cjs firefox
```

The browser runner accepts `CHROME` for an existing Chromium executable and `URL` for a served test copy. By default it opens the local file. Use only an isolated copy of this application as the target. The suite modifies storage and resets teams in its test context. Firefox needs a writable home for its caches.

## Results at application revision 94ac292

Rerun on 14 December 2026. Compose validation, both Docker browser runs, both Node checks and the whitespace check passed.

| Check | Coverage |
|---|---|
| [Legacy comparison](../tests/legacy.cjs) | Compiles the inline script and compares the original schedules and lists after two localisation passes. Checks the first 12 colour IDs against Git history. |
| [Roster validation](../tests/roster.cjs) | Checks 52 unique battle keys, duplicates, base forms, aliases, all 13 previously missing choices, matching forms and the two expected unknown recommendations. |
| [Browser suite](../tests/localization.cjs) | Checks 28 rounds, 156 slots, four Infinite rounds, 18 palette choices, edited and generated lists, uniform warnings, team changes, CTP persistence and profile switching. |
| Persistence and exports | Exercises original Portuguese and English saves, conflicting aliases, malformed and partial storage, a rejected backup and a confirmed 28-round restore. Checks HTML content and both PNG signatures. |
| Layout and controls | Tests widths of 390, 820 and 1440 pixels, mobile navigation height, paired or stacked cards, language switches, themes, management, search, equipment removal, reset and console errors. |

Passing the roster tests means the bundled data is internally consistent with the displayed rules. It does not verify an official game patch. PNG signatures do not establish visual readability.

## Manual release checks

- Check long-press, double-tap, drag-and-drop, keyboard navigation, focus and contrast on real devices.
- Inspect both profiles' exported tables, HTML rankings and long names in light and dark themes.
- Test original-profile restore, wrong-profile files, storage quota failures and clears involving shared characters. Back up first.
- Recheck the date indicator around local noon and verify the actual game reset independently.
- Validate a hosted project-prefix build before deployment. See [maintenance](maintenance.md).
