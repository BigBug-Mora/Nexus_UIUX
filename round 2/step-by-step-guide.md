# Round 2: build and test the three-role prototype

Follow the [approved direct-handoff decision](direct-handoff-decision.md), [roadmap](../prototype/docs/roadmap.md), [UI guidance](ui.md) and [official requirements](brief-extracted.md). The active app is [prototype/app-v2](../prototype/app-v2/README.md). The [old centre-based plan](step-by-step-guide-centre-history.md) is historical, not the current specification.

## 1. Scope and account entry

Use exactly **Donor, Volunteer and Recipient**. There is no receiving partner, coordinator dashboard, central stock, receiving-capacity reservation or distribution queue. Keep one fictional donor, volunteer and recipient per run, with sealed/labelled bakery packs in one Colombo catchment.

Welcome offers demo registration/sign-in and no-registration account shortcuts. Registration accepts any valid email domain, with matching saved-account validation, case-insensitive sign-in and duplicate checks. No verification email is sent. The header shows product navigation only; Reviewer tools is available in the footer. Accounts are frontend simulation; browser role gates are not secure authentication. Reviewer switching/reset belongs on a separate Reviewer tools page. English V2 still needs a translated-label/message pass and fluent review. A native mobile app is not required: responsive Next.js satisfies the browser-prototype route in the brief.

## 2. The complete fixed story

1. Donor publishes 12 packs with ingredients/allergens and 17:35–17:55 pickup.
2. Recipient requests 4 and states bakery suitability; agreed fictional public point is in Maradana, 17:50–18:20. No home address is collected.
3. Simulated matching checks seals/details, suitability, suggested quantity, carrier capacity and both windows. Suggest the smaller of offered/requested quantities; rank feasible volunteers by handoff buffer.
4. Recipient reviews the actual amount and explicitly accepts. Reserve 4 once; 8 remain outside the run. No volunteer or delivery is promised yet.
5. Volunteer reviews both stops, accepts, sees private public-point directions and estimates pickup 17:45 / arrival 18:03 (17-minute buffer).
6. Donor checks and confirms the 4-pack pickup handover. Volunteer checks and confirms pickup, then records arrival. Neither action creates successful impact.
7. Recipient checks and confirms actual receipt. Now 4 packs received, one completed handoff, 20 care points and badge/mission progress. Feedback records reflect this run.

If only 3 packs are offered against a request of 4, suggest 3 and let the recipient decide. Do not retain the previous automatic 3-pack allocation rule. A partial actual receipt counts only the number received; any carried remainder stays unconfirmed and its operational follow-up is unresolved in the demo.

## 3. Pages and mobile navigation

| Role | Dashboard | Focused task pages |
| --- | --- | --- |
| Donor | /donor | /donor/new, /donor/offers, /donor/impact, /donor/account |
| Volunteer | /volunteer | /volunteer/runs, /volunteer/impact, /volunteer/account |
| Recipient | /recipient | /recipient/request, /recipient/delivery, /recipient/impact, /recipient/account |

Each role also has /activity. Welcome, /login, /register and /demo are separate routes. Dashboards show the next action and relevant summaries. Use labelled mobile bottom navigation, responsive normal-flow scrolling and a desktop sidebar. Preserve cream/olive/lime/teal source identity. No partner routes or sample accounts.

## 4. State and invariants

V2 root context shares one synthetic scenario across local account changes. A versioned direct-handoff storage key ignores the incompatible centre schema; old partner accounts are filtered out. V1 and earlier evidence remain references. Refresh retains valid state/session; reset replaces food activity while keeping current valid custom accounts. Different devices/tabs do not synchronize.

- Suggested/reserved quantity cannot exceed either offer or request. One assignment per run.
- Donor handover confirmation precedes volunteer pickup; pickup alone is not delivery.
- Volunteer arrival precedes recipient receipt; only receipt earns completed-handoff credit once.
- Before-pickup decline/cancellation releases reservation. After-pickup failure never puts carried food back into donor availability automatically.
- Quantity outside the run equals offered minus the larger of active reservation or picked quantity. Carried-but-unreceived food is tracked separately and excluded from received impact.
- Rejected/incomplete listings cannot be accepted as matches. Suitability refusal, cancellation and delivery failure never earn false points or a refusal penalty.

## 5. Exception and simulation

Reset controls can load an assigned direct run. Cancel before pickup; the scenario advances to 17:55, no replacement can reach pickup in time, reservation releases, run closes, recipient is told not to travel, and no receipt/points appear.

Volunteers can report unsuitable food, unreachable recipient or unsafe delivery. Recipients can refuse unsuitable delivered food. Stop without success credit; if food was carried, disclose unresolved follow-up. There is no real returns/disposal or live support workflow. All times/route estimates/matching/notifications are simulated; last updates are visible.

## 6. Run and verify

From CMD: change directory to C:\Users\ADMIN\Desktop\Nexus_UIUX\prototype\app-v2 and run npm run dev. Open http://localhost:3002. Install on another checkout with npm ci. V2 README has full commands and demo credentials.

Run lint, typecheck, production build, model/account tests and Edge browser tests. Browser tests use the production build on port 3200. Check normal flow, partial quantities, duplicate actions, privacy before/after assignment, cancellation, safety stop, refresh/reset, 320–1440px layouts and retired partner routes. Automated tests are engineering evidence, never real usability validation.

## 7. Real testing, report and release

Recruit 3–5 real testers per normal/cancellation scenario (same people may do both). Record actual roles, permission, unaided results, time/errors, confusion, changes and retests in the [session sheet](../prototype/docs/phases/phase-07-testing/test-session-sheet.md). Check whether people understand actual-quantity acceptance, cutoff, donor handover, private directions and recipient-controlled receipt.

Pre-test KPIs: unaided normal completion target at least 80% on retest; all testers identify the recipient cutoff and receipt-confirmation responsibility; all testers resolve cancellation without a delivery promise. Baselines remain unmeasured until sessions occur.

Deploy Vercel with root prototype/app-v2; verify no-account access, mobile use and nested-route refresh while signed out. Finish a report of at most 5 pages excluding references, all six required sections, 2–4 honest KPIs and disclosures. Record a narrated demo under 5 minutes with current journey, exception, real findings/fixes and limits. Place report, README/public link and uploaded video in one Drive folder, verify Anyone with link – Viewer and submit its folder link via the portal. Retain confirmation.

The brief deadline is 14 December 2026 at 11:59 PM, timezone unstated. Plan in Asia/Colombo and confirm official timezone/early-bonus terms. No real testing, public deployment or submission is implied by this guide.

## Community teams removed · 13 December 2026

The user explicitly requested removing the team feature entirely. Active V2 has no team membership, comparison scores, standings, leaderboard, opt-in checkbox or team scoring state. Donor and volunteer Impact pages retain the mission, 20 care points once per recipient-confirmed run, badge and actual impact counts. There is no replacement ranking. Existing valid local runs are preserved while the retired team preference is discarded.

This is an intentional departure from the official brief’s leaderboard requirement, not a change to that requirement. Describe the omission honestly in the report and video. Historical V1 code and prior audit artifacts remain records of the previous version. This simplification follows the user’s feedback, not completed real-person testing.

## Submission copy and reviewer entry

Welcome → Explore without signing up expands the three role choices. Sign-in uses normal email/password fields and offers the same exploration link. Use the footer Reviewer tools link to switch role or reset activity; Reset activity → Load cancellation case starts the failure scenario. Prototype information on Reviewer tools and the README carry implementation limits. Main screens use direct task wording and keep food suitability, quantity, receipt, privacy and cancellation information. No production backend, notification service, live AI/routing or real impact is implied.
