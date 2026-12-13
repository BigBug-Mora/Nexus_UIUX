# Current scope and validation: direct handoff

Current working guidance is consolidated in the [roadmap](roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

[Roadmap](roadmap.md) · [Approved decision](../../round%202/direct-handoff-decision.md) · [V2 README](../app-v2/README.md)

Date: 12 December 2026, Asia/Colombo. User-approved architecture: Donor, Volunteer and Recipient only. Implementation owner: Codex; team owners and tester recruitment remain to assign. The [old scope (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/scope-and-validation-centre-history.md) is historical.

## Impact scope · 13 December 2026

By explicit user request, remove community teams and leaderboards entirely from V2. Impact pages show the mission, care points, earned badge and confirmed food/handoff totals; recipients keep their unranked shared-impact view. Remove the team card and opt-in checkbox without leaving an empty placeholder or adding a replacement ranking. See the [approved decision](../../round%202/direct-handoff-decision.md) for the intentional departure from the brief’s leaderboard requirement.

## Experience and rules

The [browse-first experience](../../round%202/browse-first-experience.md) is the agreed target on 13 December 2026. It supersedes the old proposal and generic request-first/suggestion flow. **Implemented locally; current engineering checks are tracked in the revision checklist. Human validation and current hosting verification remain pending.**

Recipients browse text-only food cards with no food images, review contents/ingredients/allergens, select actual quantity and fictional public point/window, then explicitly reserve once. Default: 12 offered, 4 selected/reserved, 8 available. No prior generic request or duplicate suggestion acceptance. Show any reduced selectable amount before reservation; partial actual receipt can be recorded later.

Matching checks suitability, stock, carrier and both windows; recipient choice selects food and volunteer assignment is separate from reservation. Keep illustrative pickup 17:45 within 17:35–17:55 and arrival 18:03 within 17:50–18:20. Donor checks handover, volunteer checks/confirms pickup and arrival, recipient checks/confirms actual receipt. Only then count one handoff, actual received packs, 20 care points and badge. No receiving partner, stock queue or coordinator.

One listing per reservation/delivery, with distinct synthetic choices and consistent IDs/quantities across roles. No multi-donor cart. Before-pickup cancellation releases reservation; the 17:55 no-backup case closes delivery and says not to travel. Expired released food is not selectable. After-pickup failure leaves carried food unconfirmed without stock return/success credit. Exact public directions stay private to recipient/assigned volunteer; no home address or hardship ranking.

## Pages and architecture

Target navigation: Recipient Browse / My deliveries / Account; Donor Offers / Impact / Account with Share food prominent; Volunteer Deliveries / Impact / Account. The [revision checklist](browse-first/phase.md) tracks implementation, persistence, engineering, usability and release. The [V2 README](../app-v2/README.md) documents actual routes and the browse-first walkthrough for the implemented revision.

Keep prototype/app-v2 active. V1 was removed by user request; earlier versions remain in Git history. Retain three-role no-registration entry, any-valid-email local accounts, session/reset and footer Reviewer tools. No production backend/authentication, device/tab sync, messaging, live routing/model API or offline claim. English-only remains a limitation until integration/fluent review. Earlier checks validate the earlier flow, not the catalogue.

## Three pre-test KPIs

| KPI | Baseline | Target | Limit |
| --- | --- | --- | --- |
| Unaided normal direct-journey completion | Not measured | At least 80% on retest | Record numerator/sample size; 3–5 people |
| Correct identification of reservation versus confirmed delivery, cutoff and receipt responsibility | Not measured | All testers | Comprehension, not real delivery reliability |
| Cancellation understood without a delivery promise | Not measured | All testers | Fixed no-backup prototype scenario only |

Recruit 3–5 real people per scenario, including relevant donor/volunteer/recipient perspectives where possible. Record actual roles and permission, use neutral tasks, preserve observations, fix/retest. [Session sheet](phases/phase-07-testing/test-session-sheet.md). Team ownership, official timezone/early-bonus confirmation, real-person evidence and release/submission remain open.
