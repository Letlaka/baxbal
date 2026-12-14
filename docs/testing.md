# English localisation checks

## Browser tests with Docker Compose

From the repository root, run both browsers with Docker Compose v2 or later.

```sh
docker compose run --build --rm playwright
```

The service runs Chromium followed by Firefox and exits on the first failure. Each run uses isolated browser profiles. Keep `--build` to include the latest page, images and test script. Docker reuses the driver installation layer. No host Node installation, browser installation or listening port is required. The page loads from disk and needs internet access for Tailwind, html2canvas and the background image.

To isolate one engine, run either command.

```sh
docker compose run --build --rm playwright node tests/localization.cjs chromium
docker compose run --build --rm playwright node tests/localization.cjs firefox
```

On 2026-12-14 the Compose run passed in both engines with no page exceptions or console errors. Chromium exported a 2790 × 1814 PNG and Firefox exported a 2686 × 1814 PNG. Dimensions are observations, not fixed test expectations.

Keep the image tag, digest and Playwright package in `tests/Dockerfile` aligned when upgrading. The test image excludes Git history. Run the separate legacy comparison on the host.

## Host checks

From the repository root with Node 24, Git and the original commit available, run the following commands. Playwright is development-only. The page still opens directly from disk. Allow network access to the existing Tailwind, html2canvas and background hosts.

```sh
node tests/legacy.cjs
npm install --prefix /tmp/baxqa playwright@1.55.1
/tmp/baxqa/node_modules/.bin/playwright install chromium firefox
NODE_PATH=/tmp/baxqa/node_modules node tests/localization.cjs chromium
NODE_PATH=/tmp/baxqa/node_modules node tests/localization.cjs firefox
git diff --check
```

Set CHROME for an existing Chromium executable or URL to test a served copy. Firefox needs a writable home for font caches. Tests use isolated profiles.

On 2026-12-14 the original 8b5baef CSV rows and daily lists matched after two migration passes, including list deduplication. All 12 palette IDs matched. Chromium (Playwright build 1187) and Firefox (1490) passed at 390, 820 and 1440 pixels wide. Both exercised fresh storage, conflicting aliases, saved English state, literal custom names, partial and invalid JSON, management, search, selection, CTP assignment and removal, reset, menu and theme controls. No page exceptions or console errors on the final run. Desktop PNG headers measured 2790 × 1814 and 2872 × 1814 respectively.

The initial Chromium run reproduced a second Mystique colour changing from #9966FF to #6600CC. The corrected test checks both reloads and cross-mode propagation for Scarlet Witch. Two remote boss images returned 404 and caused export errors. Text now identifies the bosses and the four sidebar icons use repository assets.

These checks cover viewport sizing and interaction, not pixel comparison, real touch gestures, drag-and-drop, every ranking or per-mode clearing. Inspect exported text and colours manually before release.

## Option B checks

The Docker image packages index.html, guide.css, guide.js, rounds.js and local PNGs. The same command now exercises the 28-round view first, then switches profiles and runs the original regression cases. The original measurements above refer to the previous layout.

Check 24 Extreme, 24 Legend and four Infinite cards, 156 slots, six CTP groups, the current marker and the mobile stacking breakpoint. Inspect a uniform choice, both team actions, equipment after removing and returning a character, JSON export, invalid import, confirmed restoration, language switches and PNG downloads. Verify old storage selects the original schedule when no profile preference is set. Test the legacy CSV and colour IDs with `node tests/legacy.cjs`.

Manual follow-up includes physical touch gestures, translated prompts, PNG readability, device time zones and game data. Reference mode uses guide28.progress.v1 and guide28.lists.v1. The original mode retains progressData and customLists. Theme, guideLanguage and guideProfile are browser preferences.

On 14 December 2026 both Docker engines passed the expanded suite. The separate legacy comparison passed. Compared Chromium captures at 1440 × 960, 820 × 960 and 390 × 844 with the live reference.

## Battle picker and export regression

The Compose service runs `node tests/roster.cjs` before both browser runs. This validates the 52 lists, referenced attributes, 13 previously missing uniforms and two explicit unresolved labels. It verifies that every listed character has a matching form for the displayed restrictions.

Browser coverage includes refreshing unchanged generated lists, preserving custom edits, selecting Summer Lilac, switching Black Cat between Queen in Black and Winter Criminal, and downloading an escaped HTML report with all four Infinite entries and rankings. The original PNG workflow remains covered.

On 14 December 2026 the roster checks, legacy comparison and both container browsers passed. The 390 px viewport test verifies that mobile shortcuts fit on one row above the cards.
