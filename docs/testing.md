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
