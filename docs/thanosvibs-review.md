# ThanosVibs community source review

15 December 2026 · Docker Playwright, Chromium, signed out. Comparison against application revision `37d37e4`. The review sampled public pages and mapped the navigation. Counts describe the observed snapshot. Use [Netmarble notices](patches.md) for official changes and in-game evidence for gameplay rules.

## Alliance Battle

On [Alliance Battle Teams](https://thanosvibs.money/abxl), expand all days and compare each mode heading’s restriction icon labels with [rounds.js](../rounds.js) by day and mode, ignoring tag order. All 52 shared battles matched. Extreme and Legend each appear 24 times. Infinite Challenge appears without restrictions on days 3, 10, 17 and 24. Reset markers appear on days 1, 8, 15 and 22. Day 1 also shows Normal, outside our current scope. This cross-check does not establish server reset time, boss requirements or cancel timings.

The page offers mode, character and restriction filters, an icon view, expansion and a Cancels control. It distinguishes general, beginner and swap-play teams. The first Extreme recommendation uses Misty Knight, Luna Snow and White Fox with different uniforms from ours. The first Legend team on day 21 uses Black Bolt in Fallen Soul with Crystal and Medusa. Retain our existing selections. Consider optional alternatives with source, date, roles and equipment requirements. Resolve aliases such as Echo and Maya Lopez (Echo) before comparing teams automatically.

## Character and equipment evidence

- [Characters](https://thanosvibs.money/characters) offers type, allies, gender, side, support and new-character filters. The [public data](https://thanosvibs.money/api/characters) returned 898 rows across 294 distinct IDs. IDs group forms and can help reconcile aliases. They do not uniquely identify a uniform. Keep external IDs separate from save keys.
- Black Bolt (38) and Karnak (111) each have a placeholder uniform named `???`. Karnak’s War of Kings row is flagged as a base record. Never join by uniform label alone. Keep both [round 21 warnings](roster.md) until named attributes are verified.
- [Uniforms](https://thanosvibs.money/uniforms) displayed 602 entries with cost, availability, options and release metadata. Record season and cost for budget alternatives, with a date for time-sensitive availability.
- [Supports](https://thanosvibs.money/supports) displayed 361 entries. Model affected allies, activation conditions, effect, value and duration separately. Deathbird’s Uncanny X-Men leadership lists a 50% physical attack boost restricted to Combat.
- [Rotations](https://thanosvibs.money/rotations) separates general, proc and Rage advice and identifies authors. Link to attributed advice where relevant. Test performance before ranking it.

- [CTPs](https://thanosvibs.money/ctps) lists 15 item types with stats and reforging commentary. Compare with our six types (18 grade choices). Verify each grade against official sources before extending the palette. Preserve existing colour IDs.
- [Tier lists](https://thanosvibs.money/tierlist) include community equipment suggestions. [History](https://thanosvibs.money/updates) offers update filters, but its records had not loaded during the sample. Cross-check dates with official notices.

## Wider site

The navigation also covers roster tracking, artifacts, cards, emblems, Odin’s Blessings, world bosses, story, calculators, update artwork, popularity, portraits, community links and games. These were surveyed at menu level. Roster ownership and gear filters could help personalise suggestions. Leave unrelated modes and account features outside the planner.

## Maintenance

Repeat the comparison after relevant updates. Record differences before changing defaults. Keep the site static and preserve manual overrides. Check redistribution permissions before importing third-party content or images.
