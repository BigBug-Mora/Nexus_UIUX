# Current scope and validation: direct handoff

[Roadmap](roadmap.md) · [Approved decision](../../round%202/direct-handoff-decision.md) · [V2 README](../app-v2/README.md)

Date: 12 December 2026, Asia/Colombo. User-approved architecture: Donor, Volunteer and Recipient only. Implementation owner: Codex; team owners and tester recruitment remain to assign. The [old scope](scope-and-validation-centre-history.md) is historical.

## Impact scope · 13 December 2026

By explicit user request, remove community teams and leaderboards entirely from V2. Impact pages show the mission, care points, earned badge and confirmed food/handoff totals; recipients keep their unranked shared-impact view. Remove the team card and opt-in checkbox without leaving an empty placeholder or adding a replacement ranking. See the [approved decision](../../round%202/direct-handoff-decision.md) for the intentional departure from the brief’s leaderboard requirement.

## Experience and rules

One fictional donor offers 12 packs; one recipient requests 4, reviews and explicitly accepts a 4-pack match; 4 reserve once and 8 stay outside the run. One volunteer accepts, donor confirms pickup handover, volunteer confirms pickup/arrival, recipient checks and confirms actual receipt. Only then count one handoff, 4 received packs, 20 care points and earned badge. No receiving partner, stock queue, centre capacity or coordinator allocation.

Fixed pickup 17:45 within 17:35–17:55; recipient arrival 18:03 within 17:50–18:20 (17-minute buffer). Match the smaller of offered/requested amount subject to suitability/load/windows. Recipient may decline a partial match. Exact fictional public-point directions appear in the recipient view and assigned volunteer run, not public listings or donor views. No home address is used.

Cancel at 17:55 before pickup: no feasible backup, reservation released, recipient told not to travel, no success credit. Safety/unreachable-recipient failure after pickup leaves carried food unconfirmed and excluded from received impact; no automatic return to donor availability. No speed/volume bonuses, refusal penalties or recipient rankings.

Local registration accepts any valid email address with no domain restriction; email ownership is not verified. The shared header retains Demo controls and omits the prototype/version label.

## Pages and architecture

Active app: prototype/app-v2; preserved V1: prototype/app. Welcome /login /register, three role homes, focused offers/pickup/request/delivery/impact/account/activity routes and separate /demo controls. Root context, local demo accounts/session and versioned direct-handoff state; no backend or secure production authentication. V2 resets incompatible centre-based scenario state while retaining valid three-role custom accounts. No device/tab synchronization, live messaging/routing/AI or offline claim. English-only V2 needs language integration and fluent review.

## Three pre-test KPIs

| KPI | Baseline | Target | Limit |
| --- | --- | --- | --- |
| Unaided normal direct-journey completion | Not measured | At least 80% on retest | Record numerator/sample size; 3–5 people |
| Correct recipient cutoff and receipt-role identification | Not measured | All testers | Comprehension, not real delivery reliability |
| Cancellation understood without a delivery promise | Not measured | All testers | Fixed no-backup prototype scenario only |

Recruit 3–5 real people per scenario, including relevant donor/volunteer/recipient perspectives where possible. Record actual roles and permission, use neutral tasks, preserve observations, fix/retest. [Session sheet](phases/phase-07-testing/test-session-sheet.md). Team ownership, official timezone/early-bonus confirmation, real-person evidence and release/submission remain open.
