# ThanosVibs community source review

15 December 2026 · Docker Playwright, Chromium, signed out. Comparison against application revision `37d37e4`. The review sampled public pages and mapped the navigation. Counts describe the observed snapshot. Use [Netmarble notices](patches.md) for official changes and in-game evidence for gameplay rules.

## Alliance Battle

On [Alliance Battle Teams](https://thanosvibs.money/abxl), expand all days and compare each mode heading’s restriction icon labels with [rounds.js](../rounds.js) by day and mode, ignoring tag order. All 52 shared battles matched. Extreme and Legend each appear 24 times. Infinite Challenge appears without restrictions on days 3, 10, 17 and 24. Reset markers appear on days 1, 8, 15 and 22. Day 1 also shows Normal, outside our current scope. This cross-check does not establish server reset time, boss requirements or cancel timings.

Team suggestions vary by source. The first Extreme recommendation uses Misty Knight, Luna Snow and White Fox with different uniforms from ours. The first Legend team on day 21 uses Black Bolt in Fallen Soul with Crystal and Medusa. Retain our existing selections. Use the restrictions to check eligibility independently of team preference.

## Character and equipment evidence

- [Characters](https://thanosvibs.money/characters) offers type, allies, gender, side, support and new-character filters. The [public data](https://thanosvibs.money/api/characters) returned 898 rows across 294 distinct IDs. IDs group forms and can help reconcile aliases. They do not uniquely identify a uniform. Keep external IDs separate from save keys.
- Black Bolt (38) and Karnak (111) each had one unnamed uniform. The owner confirmed the two forms and their type and species after the review. See [roster](roster.md).
- [Uniforms](https://thanosvibs.money/uniforms) displayed 602 entries with cost, availability, options and release metadata.
- [CTPs](https://thanosvibs.money/ctps) displayed 15 types including Veteran. The guide includes these plus Ascent from the [official notices](patches.md). The owner confirmed Normal, Mighty and Brilliant for every type. Colours are local identifiers.

## Maintenance

Repeat the comparison after relevant updates. Record differences before changing defaults. Keep the site static and preserve manual overrides. Check redistribution permissions before importing third-party content or images.
