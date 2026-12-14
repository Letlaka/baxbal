# Marvel Future Fight Alliance Battle Guide

Plan Alliance Battle teams, compare uniforms and track equipped CTPs in your browser. Open [index.html](index.html) from the repository directory. Keep the JavaScript, CSS and PNG files alongside it. The page loads Tailwind and html2canvas from CDNs, so you need internet access. No account, build step or backend is required.

## Choose a schedule

| Profile | Battles | Team slots | Features |
|---|---|---|---|
| 28-round guide | 24 Extreme, 24 Legend and 4 Infinite | Leader, Pos. 1, Pos. 2 | Battle-specific lists, uniform checks, team suggestions and current-round navigation |
| Original 14-day guide | 14 Extreme and 14 Legend | Damage Dealer, Support 1, Support 2 | Original daily choices and compatibility with existing saves |

Both profiles use round cards. A fresh browser starts on the 28-round guide. If the browser already has original progress or lists, it starts on the 14-day guide unless you have chosen a profile. Open **Settings** to switch. Teams, nicknames, lists and equipment stay separate. Language and theme are shared.

## Daily reset

Alliance Battle entries reset at **15:00 UTC** according to the [EzzyGameStats reset tracker](https://ezzygamestats.com/games/digital-games/marvel-future-fight/tools/mff-event-time-tool.html). The guide shows your device’s local time, the next reset with its local date and time zone, and a countdown. In Johannesburg this is 17:00. The current round changes automatically in the 28-round guide. Weekday labels follow the game schedule.

## Plan a team

1. Select a name to search or clear its slot. Use **Settings → Manage characters** to edit choices for a specific day and role.
2. In the 28-round profile, open the mask to choose a uniform. A warning can mean you need a different uniform, the selected form conflicts with the restriction, or the guide lacks data. You can keep a manual selection.
3. Open the eye to compare the reference team with an alternative. **Apply** changes the three selections and their uniforms. Suggested CTPs do not replace your equipment.
4. Select a palette colour and then a character, or drag the colour onto a slot. Right-click or long-press a slot for the palette. Double-click a name to unequip. Assignments follow the character across days within the profile.

## Uniforms in the 28-round guide

Open the mask to see the newest listed uniform first and **No uniform** last. New teams, resets, character changes and **Apply** skip uniforms that conflict with the battle restrictions.

Existing saves keep your choices. To update every round at once, choose **Settings → Equip latest uniforms** and confirm. This replaces manual uniform choices, including **No uniform**, while preserving characters and CTPs. You can still change individual slots afterwards.

**Uniform Ranking** counts how many slots use each character and uniform together. Empty slots and base appearances are excluded.

English is the default. Portuguese and Spanish cover many interface labels. Some prompts, names and report text remain in English. Settings also links to the external MFF Artifacts Catalogue.

## Keep or share a copy

| Control | Result |
|---|---|
| **Save** | Saves progress in this browser. Save list edits with **Save and Close** in the character editor. |
| **PNG** | Downloads an image of the active schedule in table form. |
| **Settings → Export HTML** | Downloads a self-contained, read-only report with all rankings for the active profile. |
| **Settings → Export profile backup** | Downloads restorable JSON for the active profile. Export each profile separately. |

Export a backup of each profile before moving the guide or changing browsers. To restore, switch to the matching schedule, choose **Settings → Restore profile backup**, select the JSON and confirm. This also restores shared theme and language. The guide reads version 1 and 2 backups and writes version 2. Keep your old backups if you need to return to an earlier build. See [backup compatibility](docs/architecture.md#backup-compatibility).

## Data and project status

The 28-round schedule and teams reflect the [public guide](https://alliancebattleguide.web.app/) observed on 14 December 2026. [Roster checks](docs/roster.md) cover 119 characters and 331 named uniforms. The palette has 16 CTP types. Each group runs from Brilliant (largest) through Mighty to Normal (smallest). Scroll for additional types. The guide checks displayed restrictions. The [Round 19 observation](docs/testing.md#round-19-check) confirms the cycle alignment. The guide does not predict scores.

See the [documentation index](docs/index.md) for implementation status, data sources and maintenance. Run `docker compose run --build --rm playwright` for roster and browser tests. The [legacy check](docs/testing.md) runs separately.

Original project [leonardonobr/baxbal](https://github.com/leonardonobr/baxbal). Independent publication is pending confirmation of upstream code, data and asset permissions.
