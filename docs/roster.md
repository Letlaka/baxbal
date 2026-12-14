# Battle choices and form checks

## Snapshot of 14 December 2026

The 28-round default lists in [roster.js](../roster.js) come from the [public guide](https://alliancebattleguide.web.app/). Playwright observed all 156 pickers. The three positions within each of the 52 battles had identical choices. The local editor still supports separate leader and other position lists. The displayed order uses English names.

The [ThanosVibs character records](https://thanosvibs.money/api/characters) supplied type, species, gender and alignment for 119 base characters and 329 uniforms. Records were joined by character ID across aliases, including Falcon and Captain America (Sam Wilson), Hulk (Amadeus Cho) and Amadeus Cho, and Echo and Maya Lopez (Echo). Placeholder uniforms labelled ??? were omitted. The data covers the guide roster only. The game patch, source redistribution rights and actual server rules remain unconfirmed.

## Interpretation

- Each mode and round has an explicit list. The list is a starting point for planning. Team advice remains separate in [rounds.js](../rounds.js).
- An empty uniform means the base character. Named forms use their own complete attribute set. Display aliases bridge differences such as studio prefixes and punctuation. No base-form fallback is used for an unknown uniform.
- [Eligibility checks](../eligibility.js) require every displayed restriction token to match. An unrestricted round accepts any form. These checks do not cover advancement, boss skills or scoring.
- Black Bolt’s War of Kings and Karnak’s Deadly Hands in Legend round 21 have no matching records for those characters. Keep the choices unverified until a reliable source confirms them. Do not substitute the other character's attributes.
- The 14-day profile keeps its original lists. In the 28-round profile an exact match to a former generated list refreshes to the current daily choices. A changed list remains as saved, even if it contains entries outside the restrictions. The migration does not remove team selections or equipment.

## Maintenance

Compare each public picker with the current mode and day. Review changes against the roster source before editing the static maps. Keep the empty base key and append older uniform aliases where needed. Run `node tests/roster.cjs` and the [browser suite](testing.md). Recheck each unresolved form manually before removing an exception. Record the patch only when independently verified.
