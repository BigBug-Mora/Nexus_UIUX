> Historical centre-based design. Superseded by the [three-role decision](../../round%202/direct-handoff-decision.md). Keep as prior planning/evidence, not current instructions.

# Implemented scope and validation plan

[Roadmap](roadmap.md) · [Phase 01](phases/phase-01-scope/phase.md)

Implementation owner: Codex for this working session. Team member ownership, tester recruitment and organiser confirmation remain unassigned. Date: 12 December 2026, Asia/Colombo.

## Experience

One fictional evening in Colombo. Role views share a single typed state in one browser at `prototype/app/`. The single-page role navigation uses bookmarkable hashes: `#donor`, `#volunteer`, `#partner`, `#recipient`, `#impact`. This deliberately consolidates the suggested route inventory without changing the journey. The cream/olive/lime/teal palette and Trebuchet family follow the inspected proposal; desktop adds a sidebar and contextual journey panel. No backend, authentication, live map or model service.

| Role | Action | Result |
| --- | --- | --- |
| Donor | Publish 12 sealed labelled bread packs | Valid offer available for matching |
| Volunteer | Review 17:45 pickup, 18:03 arrival, 18:20 cutoff and load; accept | One run, 12 reserved capacity, 8 free |
| Volunteer | Confirm pickup | In transit; still zero stock |
| Partner | Inspect; accept actual quantity or reject | Accepted quantity alone becomes stock; one handoff credit |
| Partner | Allocate first request | Up to 3 of 4 requested packs privately confirmed |
| Recipient | Accept or decline | Accepted collection or allocation released |
| Partner | Record collection | Collected count increases without reducing stock twice |
| Donor / recipient | Confirm clarity feedback | Fictional event recorded, no claim of usability validation |

Exception: reset controls load an assigned run. Cancel before pickup; remaining candidates cannot arrive before cutoff. Close offer, release capacity, show unavailability, keep requests unconfirmed and award no points.

## Rules

Receiving starts 17:50, default cutoff 18:20. Preferences can change only before assignment. Match checks labels/seals, category, receiving capacity, carrier capacity, pickup cutoff and receiving window. Eligible candidates rank by greatest receiving buffer, with stable source order for ties. Times and distances are fictional deterministic estimates.

Available stock = accepted − active allocations − collected. Capacity free = capacity − reserved − accepted. A declined allocation returns to stock; collected allocations remain accounted for once. First allocation pass allows up to 3 packs per request in queue order. No second pass is simulated. Maximum 8 fictional requests, each 1–10 packs. One offer per reset; reward is 20 points once on positive partner receipt, independent of quantity/speed. Mission and badge each require one receipt. Team participation is opt-in; evening score cap is 20 per volunteer.

## Pre-test KPIs

| KPI | Baseline | Target | Limitation |
| --- | --- | --- | --- |
| Unaided normal scenario completion | Not measured | At least 80% on retest | Record numerator and sample size, 3–5 testers |
| Correct identification of receiving cutoff | Not measured | All testers | Comprehension only, no field timing claim |
| Exception resolved without false collection promise | Not measured | All testers | Fixed synthetic cancellation scenario only |

## Remaining human work

Assign team owners and recruit 3–5 real people per scenario (same group may do both), including donor, volunteer and recipient/community perspectives where possible. Confirm observation permission. Use the [test sheet](phases/phase-07-testing/test-session-sheet.md). Confirm official deadline timezone and early bonus terms. No participants, results or submission confirmations are inferred.
