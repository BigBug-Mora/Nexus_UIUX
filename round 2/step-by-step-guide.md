# Round 2: build and test the three-role prototype

Follow the [approved direct-handoff decision](direct-handoff-decision.md), [roadmap](../prototype/docs/roadmap.md), [UI guidance](ui.md) and [official requirements](brief-extracted.md). The active app is [prototype/app-v2](../prototype/app-v2/README.md). The [old centre-based plan (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/round%202/step-by-step-guide-centre-history.md) is historical, not the current specification.

## 1. Scope and account entry

Use exactly **Donor, Volunteer and Recipient**. There is no receiving partner, coordinator dashboard, central stock, receiving-capacity reservation or distribution queue. Keep one fictional donor, volunteer and recipient per run, in one Colombo catchment. The target catalogue supports distinct food listings; the bakery-only case is the existing implementation baseline.

Welcome offers demo registration/sign-in and no-registration account shortcuts. Registration accepts any valid email domain, with matching saved-account validation, case-insensitive sign-in and duplicate checks. No verification email is sent. The header shows product navigation only; Reviewer tools is available in the footer. Accounts are frontend simulation; browser role gates are not secure authentication. Reviewer switching/reset belongs on a separate Reviewer tools page. English V2 still needs a translated-label/message pass and fluent review. A native mobile app is not required: responsive Next.js satisfies the browser-prototype route in the brief.

## 2. Implemented browse-first story

Follow the [agreed experience](browse-first-experience.md) and [revision checklist](../prototype/docs/browse-first/phase.md). Current source implements this flow. Three food listings are available after reset; publishing another donor listing is optional and selecting it uses its own food details and stock.

1. Donor publishes actual food name, pack contents/unit, quantity, ingredients/allergens, packaging/storage and pickup details. Default example: 12 sealed bread packs, pickup 17:35–17:55.
2. Recipient browses text-only available-food cards, without images. Open details; choose 4 packs, fictional Maradana public point and 17:50–18:20 availability.
3. Check known suitability, stock, carrier and timing constraints. Review exact selection and **Reserve 4 packs** once; 8 remain available. No prior generic request or second suggested-quantity acceptance step.
4. Show Finding a volunteer separately from Volunteer assigned. Volunteer reviews their own feasible opportunity, agreed load and both windows, then accepts delivery. Private recipient directions appear after assignment. Illustrative pickup 17:45 / estimated arrival 18:03 remain.
5. Donor checks/confirms four-pack handover; volunteer separately checks/confirms collection and records arrival.
6. Recipient checks actual food/quantity and confirms receipt. Only then count actual received packs, one handoff, 20 care points and badge/mission progress, once.

Show reduced selectable availability before reservation and require a deliberate choice. Never silently reduce a confirmed amount. Partial actual receipt counts only received food; carried remainder stays unconfirmed. One selected listing per reservation/delivery; no multi-donor cart. Distinct catalogue cards must select distinct listing-dependent state, not all open the same bakery run.

## 3. Pages and navigation

Target navigation: Recipient **Browse / My deliveries / Account**; Donor **Offers / Impact / Account** with Share food prominent; Volunteer **Deliveries / Impact / Account**. Recipient home becomes Browse. Keep active delivery easy to reopen, food selection focused and volunteer current-stop actions prominent. No food images; route illustration with text equivalents belongs in delivery tracking.

Current routes are in the [V2 README](../prototype/app-v2/README.md). /recipient opens Browse, /recipient/food?id=<listing-id> opens details/selection, and /recipient/delivery opens My deliveries. /recipient/request now opens Browse as a compatibility entry; the suggestion gate is removed. Preserve welcome, /login, /register, no-registration role entry, Account, impact/activity access and footer /demo Reviewer tools. No partner routes/accounts.

## 4. State and invariants

V2 root context shares one synthetic catalogue and one reservation/delivery across local account changes. Version 3 food state uses food-relay-v3-browse-state and does not map earlier food activity onto a different listing. An upgrade notice explains starting a new reservation while valid accounts/session remain; old partner accounts are filtered out. V1 and earlier evidence remain references. Refresh retains valid state/session; reset replaces food activity while keeping current valid custom accounts. Different devices/tabs do not synchronize.

- Selected/reserved quantity cannot exceed current availability. Bind listing ID and quantity to reservation/delivery; guard duplicates and incompatible persisted state. One assignment per run.
- Donor handover confirmation precedes volunteer pickup; pickup alone is not delivery.
- Volunteer arrival precedes recipient receipt; only receipt earns completed-handoff credit once.
- Before-pickup decline/cancellation releases reservation. After-pickup failure never puts carried food back into donor availability automatically.
- For one active run, available quantity equals offered minus the larger of active reservation or picked quantity. Use available/reserved/collected/received product labels. Carried-but-unreceived food is separate and excluded from impact; expired released stock is not selectable.
- Rejected/incomplete listings cannot be accepted as matches. Suitability refusal, cancellation and delivery failure never earn false points or a refusal penalty.

## 5. Exception and simulation

Reset controls can load an assigned direct run. Cancel before pickup; the scenario advances to 17:55, no replacement can reach pickup in time, reservation releases, run closes, recipient is told not to travel, and no receipt/points appear.

Volunteers can report unsuitable food, unreachable recipient or unsafe delivery. Recipients can refuse unsuitable delivered food. Stop without success credit; if food was carried, disclose unresolved follow-up. There is no real returns/disposal or live support workflow. All times/route estimates/matching/notifications are simulated; last updates are visible.

## 6. Run and verify

From CMD: change directory to C:\Users\ADMIN\Desktop\Nexus_UIUX\prototype\app-v2 and run npm run dev. Open http://localhost:3002. Install on another checkout with npm ci. V2 README has full commands and demo credentials.

By user request, V2 automated test files, test scripts and Playwright configuration are removed. Do not recreate or run test suites unless asked. Use lint, TypeScript/build checks and browser interaction/visual review for frontend changes. Review selection, quantities, privacy, cancellation, receipt, refresh and responsive layouts through the interface. Earlier automated evidence remains historical; real-person usability validation is separate.

## 7. Real testing, report and release

Recruit 3–5 real testers per normal/cancellation scenario (same people may do both). Record actual roles, permission, unaided results, time/errors, confusion, changes and retests in the [session sheet](../prototype/docs/phases/phase-07-testing/test-session-sheet.md). After implementing the revision, check unaided food selection, ingredient comprehension, exact reservation, reservation versus delivery confirmation, cutoff, donor handover, private directions and recipient-controlled receipt.

Pre-test KPIs: unaided normal completion target at least 80% on retest; all testers identify the recipient cutoff and receipt-confirmation responsibility; all testers resolve cancellation without a delivery promise. Baselines remain unmeasured until sessions occur.

Deploy Vercel with root prototype/app-v2; verify no-account access, mobile use and nested-route refresh while signed out. Finish a report of at most 5 pages excluding references, all six required sections, 2–4 honest KPIs and disclosures. Record a narrated demo under 5 minutes with current journey, exception, real findings/fixes and limits. Place report, README/public link and uploaded video in one Drive folder, verify Anyone with link – Viewer and submit its folder link via the portal. Retain confirmation.

The brief deadline is 14 December 2026 at 11:59 PM, timezone unstated. Plan in Asia/Colombo and confirm official timezone/early-bonus terms. No real testing, public deployment or submission is implied by this guide.

## Community teams removed · 13 December 2026

The user explicitly requested removing the team feature entirely. Active V2 has no team membership, comparison scores, standings, leaderboard, opt-in checkbox or team scoring state. Donor and volunteer Impact pages retain the mission, 20 care points once per recipient-confirmed run, badge and actual impact counts. There is no replacement ranking. Existing valid local runs are preserved while the retired team preference is discarded.

This is an intentional departure from the official brief’s leaderboard requirement, not a change to that requirement. Describe the omission honestly in the report and video. Historical V1 code and prior audit artifacts remain records of the previous version. This simplification follows the user’s feedback, not completed real-person testing.

## Submission copy and reviewer entry

Welcome → Explore without signing up shows all three role choices directly, without a dropdown. Sign-in uses normal email/password fields and offers the same exploration link. Use the footer Reviewer tools link to switch role or reset activity; Reset activity → Load cancellation case starts the failure scenario. Prototype information on Reviewer tools and the README carry implementation limits. Main screens use direct task wording and keep food suitability, quantity, receipt, privacy and cancellation information. No production backend, notification service, live AI/routing or real impact is implied.
