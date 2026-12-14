# Marvel Future Fight Alliance Battle Guide

Plan Alliance Battle teams, compare uniforms and track equipped CTPs in your browser. Open [index.html](index.html) from the repository directory. Keep the JavaScript, CSS and PNG files alongside it. The page loads Tailwind and html2canvas from CDNs, so you need internet access. No account, build step or backend is required.

## Choose a schedule

| Profile | Battles | Team slots | Features |
|---|---|---|---|
| 28-round guide | 24 Extreme, 24 Legend and 4 Infinite | Leader, Pos. 1, Pos. 2 | Battle-specific lists, uniform checks, team suggestions and current-round navigation |
| Original 14-day guide | 14 Extreme and 14 Legend | Damage Dealer, Support 1, Support 2 | Original daily choices and compatibility with existing saves |

Both profiles use round cards. A fresh browser starts on the 28-round guide. If the browser already has original progress or lists, it starts on the 14-day guide unless you have chosen a profile. Open **Settings** to switch. Teams, nicknames, lists and equipment stay separate. Language and theme are shared.

## Plan a team

1. Select a name to search or clear its slot. Use **Settings → Manage characters** to edit choices for a specific day and role.
2. In the 28-round profile, open the mask to choose a uniform. A warning can mean you need a different uniform, the selected form conflicts with the restriction, or the guide lacks data. You can keep a manual selection.
3. Open the eye to compare the reference team with an alternative. **Apply** changes the three selections and their uniforms. Suggested CTPs do not replace your equipment.
4. Select a palette colour and then a character, or drag the colour onto a slot. Right-click or long-press a slot for the palette. Double-click a name to unequip. Assignments follow the character across days within the profile.

## Uniforms in the 28-round guide

Open the mask to see the newest listed uniform first and **No uniform** last. New teams, resets, character changes and **Apply** use the newest listed uniform that has no known conflict with the battle. Check **Attributes pending** choices in game.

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

Back up before clearing browser storage, moving the guide or changing browsers. To restore, switch to the matching schedule, choose **Settings → Restore profile backup**, select the JSON and confirm replacement. Restoring also changes the shared theme and language. Live-site JSON, PNG and HTML files cannot be imported. See [backup compatibility](docs/architecture.md#backup-compatibility).

## Data and project status

The 28-round schedule and recommendations reflect the [public guide](https://alliancebattleguide.web.app/) observed on 14 December 2026. [Roster checks](docs/roster.md) cover 119 characters and 329 uniforms. The snapshot does not establish the latest game patch, server reset, competitive performance or full eligibility. The [official patch register](docs/patches.md) confirms the names of Black Bolt’s *War of Kings* and Karnak’s *Deadly Hands*. In Legend round 21, **Attributes pending** means the guide cannot yet confirm whether those uniforms meet the Inhuman restriction.

See the [documentation index](docs/index.md) for implementation status, data sources and maintenance. Run `docker compose run --build --rm playwright` for roster and browser tests. The [legacy check](docs/testing.md) runs separately.

Original project [leonardonobr/baxbal](https://github.com/leonardonobr/baxbal). Independent publication is pending confirmation of upstream code, data and asset permissions.
