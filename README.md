# Alliance Battle Guide

Open `index.html` directly with its neighbouring files. The static guide uses browser storage, Tailwind and html2canvas. Internet access is needed for the two CDN scripts. There is no build step, server or account requirement.

## Choosing a schedule

New profiles open the 28-round community reference. Existing users with progressData or customLists start on the original 14-day schedule. Use **Settings → Use 28-round guide** or **Use original 14-day guide** to switch. Both use the card layout. Teams, nicknames, lists and equipment are saved separately because the roles and rounds differ. Switching does not convert or delete the other profile.

- Click a character to search or clear the slot. Manage daily choices under Settings.
- In the 28-round guide, select the mask to choose a known uniform or the eye to compare and apply teams. Suggested CTPs remain advisory.
- Select a CTP colour and then a character, or drag the colour onto a slot. Right-click or long-press for the palette. Double-click a name to unequip.
- Download a PNG from the header or a self-contained, read-only HTML report with both rankings from Settings. Settings also links to the external MFF Artifacts Catalogue. Settings exports and restores a versioned JSON backup for the active profile. Switch to the matching schedule before restoring. Live Firebase backups use a different format and are unsupported.
- English is the default. The language selector offers Portuguese and Spanish interface labels. Names, some prompts and export text remain in English.

## Data and attribution

The [live reference](https://alliancebattleguide.web.app/) supplied the public round observations in [rounds.js](rounds.js) on 14 December 2026. These community choices are a dated planning example. Patch accuracy, optimal teams, reset times and uniform eligibility have not been independently confirmed. The 28-round character pickers use the [public guide](https://alliancebattleguide.web.app/) lists. Unedited lists from the initial 76-character version refresh on load. Custom lists and existing selections stay editable. The [roster](roster.js) covers 119 characters and 329 uniforms from [ThanosVibs](https://thanosvibs.money/characters). A warning appears if a uniform is required, the selection falls outside the displayed restrictions, or its attributes are unknown. Manual overrides remain available. See [data notes](docs/roster.md). The current round indicator follows the reference's local noon convention. The original CSV lists remain embedded in index.html.

Original project: [leonardonobr/baxbal](https://github.com/leonardonobr/baxbal). Confirm upstream, data and asset redistribution permissions before independent publication.

## Browser tests

Run `docker compose run --build --rm playwright` to test the guide in Chromium and Firefox. See [testing instructions](docs/testing.md) for individual browser runs and migration checks. Docker is only needed for containerised tests.
