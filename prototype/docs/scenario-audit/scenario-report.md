# Hosted full-scenario audit

Date: 12 December 2026, Asia/Colombo. [Public V2](https://food-relay-nexus-v2.vercel.app) · [Roadmap](../roadmap.md) · [Current engineering verification](../direct-handoff/verification.md)

This is automated engineering verification in a fresh 390px Edge browser context, not real-person usability evidence. It tests the already deployed application; no product failure was found and no app change/redeployment was needed.

## Historical scope

This report and its artifacts describe the hosted version checked on 12 December 2026. Community teams were removed locally by user request on 13 December; its team checks are historical, not current acceptance criteria. Revised regression evidence is recorded in [current verification](../direct-handoff/verification.md).

## One complete evening

Pettah Bakery offers 12 sealed bread packs with ingredient/allergen details. A recipient requests 4 for the fictional public handoff point in Maradana, 17:50–18:20. Nimali’s simulated pickup is 17:45 and arrival 18:03, with 17 minutes before cutoff.

| Stage | Observed result |
| --- | --- |
| Donor publishes 12 packs | Available offer, no reservation, zero receipt |
| Recipient saves request with bakery suitability disabled | Ineligible suggestion is explained; acceptance remains disabled even after review checkbox |
| Recipient corrects suitability, reviews and accepts 4 | Exactly 4 agreed/reserved; no volunteer or arrival promised yet |
| Volunteer reviews and accepts | Nimali eligible; Ravi unavailable; no pickup button before donor handover check |
| Donor checks quantity/seals/labels | 4 reserved, 8 outside this run; confirmation disabled until checked |
| Volunteer checks and confirms pickup | Exactly 4 carried; refresh preserves the in-transit run |
| Volunteer records arrival | Receipt remains zero; no completion credit |
| Recipient checks actual quantity | Confirmation disabled before inspection and for 5 packs when only 4 were carried |
| Recipient confirms 4 received | Exactly one receipt event; repeat receipt control disappears |
| Feedback from all three roles | One record per role; feedback control becomes disabled |
| Mission, badge, points, impact | 12 offered, 4 received, one handoff, 20 points and earned badge; zero completion values before receipt |
| Optional team participation | Team Together changes 0 → 20 on opt-in, survives refresh, returns to 0 on opt-out |
| Other role views | Donor/recipient counts agree; recipient has no leaderboard |

Eight packs remain outside this run. The agreed amount stays 4 in the request history; it is not an active reservation after successful receipt. No JavaScript page errors were observed.

## Additional checks requested with the scenario

The three existing hosted browser cases also passed in 24.6 seconds: normal journey and no-backup cancellation; custom registration/sign-in/session restore, wrong-role gate and retired partner URL; responsive role/task pages at 320/390/768/1440px and old-state isolation. The detailed full audit passed in 21.7 seconds (18.6-second test body).

The audit test initially used a stale “collection details” feedback label; it was corrected to the actual “handoff details” control. This was a test selector correction, not an application failure. At the time of this hosted audit, the expanded regression covered request editing, suitability guards, over-receipt guards, all role feedback and all five recognition elements. The current regression source has since been updated for team removal; its new local results are recorded in the current verification.

## Evidence and limits

- [Milestones and final synthetic state](normal-result.json)
- [Final recipient impact screenshot](final-recipient-impact.png)
- Current regression source (updated since this historical audit): [full-scenario.spec.ts](../../app-v2/tests/browser/full-scenario.spec.ts)

All tested steps passed. This does not establish real-user usability, complete translation/accessibility coverage, physical low-end phone/network behavior, secure backend accounts or cross-device synchronization. Those remain the existing open work; no fabricated observations or real-world impact are added.
