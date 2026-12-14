# LOC-01 review · 2026-12-14

Reviewed the README and single-page diff from 8b5baef through 4e90508 and 1523d8c. No remaining Portuguese UI copy found. Legacy row headings and role keys are internal. CSV defaults, daily choices, colour lookup, browser rendering, rankings, local persistence and html2canvas export remain in index.html. No new runtime dependencies.

## Name evidence

Compared the English choices against the [ThanosVibs roster](https://thanosvibs.money/characters) and its public [character records](https://thanosvibs.money/api/characters). The [uniform records](https://thanosvibs.money/api/uniforms) are also reachable. These are community sources. Matching a label cannot prove which character the Portuguese author meant.

| Original forms | English roster match |
|---|---|
| Wanda, Mercenário, Treinadora, Encantor | Scarlet Witch, Bullseye, Taskmaster, Enchantress |
| Mistica, Mistíca, Mística | Mystique |
| Doc Oc, Morgana, Proxima, Mbaku | Doctor Octopus, Morgan le Fay, Proxima Midnight, M'Baku |
| Kitty Pride, Phylla-Vel, Starlord, Antiman | Kitty Pryde, Phyla-Vell, Star-Lord, Anti-Man |
| Coulson, Hope, Rocket, Zemo, She Hulk | Phil Coulson, Hope Summers, Rocket Raccoon, Baron Zemo, She-Hulk |
| NOVA (Richard), Robbie Reyes, Miles Morales | Nova (Richard Rider), Ghost Rider (Robbie Reyes), Spider-Man (Miles Morales) |

**Open identity** — Chama Solar remains provisionally displayed as Sun Fire from the draft. Neither that label nor Sunfire matched the roster. Do not merge it into Sun Bird or Sunspot. Seek a Portuguese and English in-game comparison or confirmation from the original author. Encantor and Treinadora also need bilingual confirmation. Exact matches to known shorthand in custom names are indistinguishable from legacy recommendations.

Netmarble documents [Competition](https://forum.netmarble.com/futurefight_en/view/76/1856660), [Liberation and its grades](https://forum.netmarble.com/futurefight_en/view/2196/1823916) and [Insight](https://forum.netmarble.com/futurefight_en/view/2196/1789072). The [community CTP reference](https://www.thanosvibs.money/ctp) covers all four including Rage. Tooltips and ranking labels use C.T.P. of followed by the item name with Mighty or Brilliant for reforged grades. Sidebar N means normal. No full inventory or patch currency claim.

## Compatibility and acceptance

Keep progressData, customLists and theme. Apply exact aliases, deduplicate choices in first-seen order and keep unknown text literal. Merge usable fields by original day position. Leave malformed progress untouched on initial render. Explicit saves replace the stored snapshot. Assignments live in cells. A character absent from every selected team has no independent equipment record. Conflicting colours remain in their cells and are excluded from equipment counts until reassignment. The legacy clear-mode action and reset during unresolved conflicts need further review.

[Regression results](testing.md) support review. Acceptance remains open pending terminology and visual review. Start AUD-01 from the accepted revision. No merger or deployment authorised. Upstream attribution remains in the README. No licence file was present in the checkout and GitHub reported no detected upstream licence. Obtain code and artwork permissions separately before publishing.
