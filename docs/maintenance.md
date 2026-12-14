# Maintaining and publishing the static guide

The current workflow is manual. The application reads checked-in data. It does not fetch new patches, update suggestions or deploy automatically.

## Review a game update

1. Check the [official announcements](https://forum.netmarble.com/futurefight_en) and update the [official patch register](patches.md) with the patch version, date, links and relevant changes. Leave the version unknown if you cannot verify it.
2. Compare the [public guide](https://alliancebattleguide.web.app/) with the [community roster](https://thanosvibs.money/characters). Record discrepancies separately. Check new characters, uniforms, types, species, gender, alignment, advancement, supports, leadership, equipment and battle changes. See the [source notes](roster.md) and [ThanosVibs comparison](thanosvibs-review.md).
3. Update [roster.js](../roster.js) for daily choices, attributes and aliases. Preserve the base key and older uniforms. Do not resolve ambiguous names by copying a different character’s attributes.
4. Update [rounds.js](../rounds.js) for schedule and team changes. Keep recommendations distinct from eligibility and equipped CTPs. Record the source, verification date and confidence in the change description. Document missing evidence.
5. Review [eligibility.js](../eligibility.js) before introducing a restriction outside the current attributes. Check icon names in [guide.js](../guide.js) and the root assets. Review the references and palette in [index.html](../index.html) before changing CTPs.
6. Check [storage compatibility](architecture.md). Row order, mode, restriction strings, aliases, colour IDs and even the former generated list order affect existing saves. Back up both profiles before testing. Add migration fixtures for changes to those assumptions.
7. Update [roster tests](../tests/roster.cjs) with intentional changes to the expected data. Investigate every new mismatch. For a confirmed name with missing attributes, record the source and update `confirmedUniformNames`. The current test checks this list against Legend round 21. Extend the test to the relevant battles when adding other names. Once attributes are verified, add them to `uniformFacts`, remove the pending entry and update the [browser expectations](../tests/localization.cjs).
8. Run [all checks](testing.md), inspect the exports and review both profiles at mobile, tablet and desktop widths. If new files are required, include them in the [test image](../tests/Dockerfile) and [build context](../tests/Dockerfile.dockerignore).
9. Update the [register](implementation-register.md) and affected guides. Submit a focused PR with sources, changes, test evidence, limitations, screenshots and migration implications. Obtain repository-owner approval before merging.

## Publication readiness

**Publication remains blocked.** No upstream licence file is present in this checkout. Obtain permission for upstream code, datasets and artwork before publishing an independent copy. Keep the attribution in the [README](../README.md). No Pages deployment workflow is tracked here. The proposed project URL is unverified.

After rights confirmation and release approval, use the approved revision as the static source. Keep `index.html`, `guide.css`, `guide.js`, `rounds.js`, `roster.js`, `eligibility.js` and referenced root PNGs together. No production compilation or server process is required.

The [closeout suite](../tests/closeout.cjs) exercises a local HTTP server under `/baxbal/`. Repeat the checks on the hosted site before announcing a release. Check relative script, stylesheet and image requests, CDN access, both schedules, mobile controls, storage after reload, JSON restore and HTML and PNG downloads. Use an isolated test profile. Record the published URL, release revision, evidence and rollback revision. A local file test alone cannot establish deployment success.
