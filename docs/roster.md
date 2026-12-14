# Battle choices and uniform checks

The 28-round guide combines official announcements with community data. A picker entry means the character was listed for a battle. A form check compares attributes against the displayed restrictions. A reference team is a community suggestion. None guarantees a score or proves current competitive standing.

## Read the picker

| Notice | Meaning | What you can do |
|---|---|---|
| Uniform required | The base character fails a rule and at least one known uniform matches | Open the mask and inspect the available forms |
| Outside restriction | The selected form conflicts with at least one displayed rule | Choose another form or retain a deliberate override |
| Attributes pending | Netmarble confirmed the uniform name. Its attributes still need verification. | Check eligibility in game |
| Unverified | The character or named form has no corresponding attribute record for a restricted battle | Verify in game before relying on the choice |
| No warning | All displayed tokens match, the round is unrestricted, or the slot is empty | Check any additional game requirements separately |

For example, Black Cat’s *Winter Criminal* matches Speed and Villain. *Queen in Black* changes her to Universal and Hero. The selector permits both and reports the mismatch on Extreme round 5. The original 14-day guide has no uniform validator.

## Sources and coverage

The community snapshot was collected on 14 December 2026. The following day’s [official audit](patches.md) verified selected changes through 9 December UTC. The full snapshot’s game version and redistribution permissions remain unconfirmed.

| Data | Source and local representation |
|---|---|
| Official names | Two character and uniform pairs in `confirmedUniformNames` await attributes. They are outside the 329 named forms below. |
| Round restrictions and advice | [Public guide](https://alliancebattleguide.web.app/) observations stored in [rounds.js](../rounds.js). Each battle has a reference team, an alternative and optional uniform and CTP advice. |
| Character choices | All 156 public pickers were inspected. The three slots agreed within each battle. [battleChoices](../roster.js) holds 52 mode-day lists using English names. The editor separates leader options from the two other positions. |
| Form attributes | [ThanosVibs records](https://thanosvibs.money/api/characters) supplied 119 base forms and 329 named uniforms for the guide roster. This is a community subset. The [roster tests](../tests/roster.cjs) include the 13 previously missing choices. |

Character IDs linked differently named forms during collection, including Falcon and Captain America (Sam Wilson), Hulk (Amadeus Cho) and Amadeus Cho, and Echo and Maya Lopez (Echo). The stored maps use names. Placeholder uniforms labelled `???` were omitted.

## Picker order and defaults

Keep named forms in `uniformFacts` in the community snapshot’s oldest-to-newest order. The picker reverses that sequence, substitutes the familiar alias at the same position and puts the two newer December names first for their respective characters. This is a local ordering convention. Review it when updating the snapshot, especially when moving pending names into the attribute records.

Automatic selection skips known mismatches, falling back to the base appearance when no listed uniform qualifies. Manual choices can still trigger warnings. The recommendations in `rounds.js` retain the source data. Team previews and Apply use the automatic selection rule.

## Matching and limitations

[uniformFacts](../roster.js) maps a character and uniform to type, species, gender and alignment, separated by ` | `. The empty key identifies the base form. `uniformAliases` maps known display variants to a record for the same character. The [checker](../eligibility.js) requires every restriction token to match exactly. An unknown named uniform never inherits base attributes. Advancement, boss mechanics, special abilities and scoring are outside this check.

The [December patch](patches.md) confirms Black Bolt’s *War of Kings* and Karnak’s *Deadly Hands* in Legend round 21. The separate `confirmedUniformNames` list explains the warning without adding either form to the 329 attribute records. Both remain selectable. Verify their Inhuman eligibility in game.

The 28-round loader compares each saved role list with the previous generated 76-character list for that battle. Only an exact match in the same order refreshes to the new choices. Changed lists remain subject to normal alias translation and deduplication. Loading the updated choices does not remove existing teams or CTP assignments.

See [maintenance](maintenance.md) for the patch review process and [architecture](architecture.md) for save keys and backup compatibility.
