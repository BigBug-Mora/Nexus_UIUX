# Food Relay: browse-first experience

Date: 13 December 2026, Asia/Colombo. Status: implemented frontend; current hosting and real-person validation remain open. Automated suites have been removed by user request.

[Round 2 instructions](agent.md) · [UI guide](ui.md) · [Roadmap](../prototype/docs/roadmap.md) · [App README](../prototype/app-v2/README.md)

## Decision and precedence

Location selection UI: saved-place cards recall the account’s Home/Work/custom address and directions. Use my current location and Choose on map open a local illustrated picker with selectable places, local search, address/directions editing and explicit confirmation. Save this place stores a named location inline, with an optional default; Profile keeps editing/removal/default management. Recipient defaults still prefill reservations; existing delivery addresses remain independent snapshots. Donor pickup and Profile place entry reuse the controls. Volunteer Open in Maps opens a local location preview for the current stop. These are UI interactions only: no device location, Google Maps, external navigation or geocoding is connected.

14 December UI decisions: recipients choose an exact address or meeting place, with optional directions. Volunteers may review the exact destination before accepting; donors do not see it. Existing saved meeting places remain compatible. Custom locations are not geocoded: route art and times remain illustrative. This supersedes the earlier public-only/location-disclosure rules.

Recipients browse available food as **text-only cards**, open a listing, choose quantity and a delivery location, reserve, then track volunteer delivery and confirm actual receipt. **No food photos, representative images, image placeholders or image-upload requirement.** Familiar food-browsing and delivery-tracking patterns inform the interaction; do not copy or reskin Uber branding or screens.

This supersedes the generic request-first / suggested-quantity acceptance journey in active design guidance. The original proposal, V1 and centre-based documents are historical references, not constraints on this redesign. Retain exactly Donor, Volunteer and Recipient, direct handoff, privacy, finite quantities, food checks and recipient-confirmed impact. Missions, points, badges and impact remain; teams and leaderboards remain removed.

V2 now implements three distinct seed listings plus donor-published offers, text-only browsing/filters, details/review, listing-specific reservation and the revised role workspaces. Multiple independent reservations/deliveries are supported, with one listing per reservation. Earlier development evidence is available in Git history; current progress is recorded in the roadmap. Translations, real-person validation and current hosting verification are not claimed.

## Recipient: browse, choose, reserve and receive

Recipient chat update, 14 December: Browse has a labelled chat-icon entry to `/recipient/chat`, a dedicated scrollable conversation page with the agreed 14-message history, text-only listing recommendations, suggested follow-ups and a message composer using scripted topic rules. Cards read current stock, donor pickup windows and ingredients, opening their own `/recipient/food?id=<listing-id>` pages. Closed/expired/depleted listings direct back to current Browse. Conversation and scroll position survive return/refresh per account in the current browser tab. Chat never reserves automatically; quantity, delivery location, review and explicit reservation remain on food details. Reviewer tools and submission documents disclose the prepared conversation and absence of a live model. There is no volunteer chat. Browser/visual review remains for the user; no Chrome use unless explicitly requested.

Recipients do not select a meeting time or availability window. The service plans timing around donor readiness, the pickup window and volunteer travel. Before assignment, show that arrival time is pending; after acceptance, show estimated arrival, with collection and arrival updates. Existing saved timing fields remain internal planning bounds and must not be presented as recipient-chosen availability.

1. **Browse:** make the recipient home the food catalogue. Ask for an exact delivery location during reservation; location permission must not block browsing. Keep ongoing reservations/deliveries easy to reopen through a compact card; reserving additional food does not replace existing deliveries.
2. **Food cards:** show name, pack contents/unit, available quantity, approximate donor area, relevant handoff window and key dietary/allergen information. Distinguish donor pickup windows from recipient arrival estimates; do not promise arrival before assignment.
3. **Food details:** show full donor-provided contents, ingredients/allergens, packaging/storage details, available amount and pickup window. Missing allergen information remains explicit; preference filters do not certify allergy safety.
4. **Selection:** choose a whole quantity within actual availability, an exact delivery location (address or meeting place), with optional directions. A trusted person may assist in the same flow; no fourth role or hardship application.
5. **Review and reserve:** show food, quantity and delivery location together. Use **Reserve 4 packs**, reflecting the selected quantity/unit. Explain beside the action that volunteer delivery is not yet confirmed. This deliberate action is acceptance; remove the prior generic request form and repeated suggested-quantity acceptance gate.
6. **Delivery:** Waiting for donor confirmation → Finding a volunteer → Volunteer assigned → Food collected → Arrived → Receipt confirmed. Show relevant updates, assigned volunteer details, estimated arrival when supported and a route illustration with equivalent text directions. Current status and next action dominate.
7. **Receipt:** after arrival, check food suitability and actual received quantity. Allow partial actual receipt or unsuitable-food refusal. Only positive recipient-confirmed receipt creates completed impact, once.

Use a few useful filters: category, dietary preference and donor pickup window. Search is optional when catalogue size justifies it. A large map is not the browsing home. Empty/unavailable/expired states explain what is available and allow changing area/filters; do not add nonfunctional alerts or subscriptions.

If fewer packs are available than desired, show the actual selectable amount before reservation. Never silently reduce an accepted reservation or add a second partial-suggestion acceptance gate.

Implemented navigation: **Browse · My deliveries · Profile**. Impact/history is accessible from completed deliveries or Account. Routes: /recipient for Browse, /recipient/food?id=<listing-id> for food selection, /recipient/delivery for the Active/Past list, /recipient/delivery?id=<delivery-id> for a dedicated delivery page and /recipient/profile for Account. /recipient/request opens Browse as a compatibility entry.

## Donor: publish and manage pickups

Prioritise active offers, pickups requiring attention and **Share food**. Capture actual food name/category, pack contents/unit, quantity, ingredients/allergens, packaging/storage details, pickup point and window; review before publishing. Remove the read-only bakery-only assumption in the implemented catalogue.

Show **available, reserved, collected and received** quantities as separate meanings. Replace “outside this run” in product copy with meaningful availability. At pickup, show assigned volunteer and agreed amount; preserve donor handover confirmation before volunteer collection. Recipient directions stay private.

Implemented navigation: **Offers · Deliveries · Impact · Profile**, with Share food prominent in Offers. Offers shows published food and stock; /donor/deliveries groups records into Needs your confirmation, Awaiting volunteer, Active deliveries and Past deliveries. Every card retains its precise stage and links to its working details. Selecting a card opens /donor/delivery?id=<delivery-id> for that handoff’s pickup checks, tracking and outcome, with Back to Deliveries. Keep the list separate from the selected delivery’s details.

Donors may edit open offers only before any reservation history. Closing an offer stops new reservations, including direct listing links, while keeping existing deliveries and their quantities intact. Closed offers stay closed on refresh. Highlight pickups needing the donor’s check and place them first in Deliveries.

Donor confirmation is required for each new request: hold the exact quantity, then require a ready-for-pickup checkbox confirming packed food, labels, pickup point and window. Only confirmation exposes the delivery to volunteers. Donors have up to five scenario minutes, capped at ten minutes before pickup closes; reject requests that leave no confirmation time. Declining or expiration releases the hold and closes the offer to new requests. Existing pickup handover checks remain separate. There is no real-time clock or notification service: Reviewer tools simulates the deadline, and overdue holds also expire when scenario time advances or state restores. Old unassigned reservations require donor confirmation; already assigned/collected deliveries keep their stage.

## Volunteer: choose a feasible delivery, then focus on the current stop

Before assignment, show opportunities with pickup and exact delivery locations, donor pickup window and estimated arrival, agreed load and carrying requirements, estimated journey duration and a short fit explanation. Use **Accept delivery**. Show the signed-in volunteer's fit rather than a public comparison of named candidates.

After acceptance, prioritise current stop, permitted directions and one next action. Donor checks handover; volunteer checks/confirms collection, transports and records arrival; recipient checks actual receipt. Keep cancellation/problem reporting accessible. Chat, live vehicle tracking and turn-by-turn navigation must not appear functional unless implemented.

Implemented navigation: **Available · My deliveries · Impact · Profile**. /volunteer lists reservations awaiting acceptance; /volunteer/deliveries separates active and past accepted handoffs. Each card opens /volunteer/delivery?id=<delivery-id> with its map, current stop and actions. Back returns to Available before acceptance or My deliveries afterward. Keep lists separate from details, preserve record selection on refresh and show unavailable states for missing records.

## Matching, quantities, persistence and failure

Volunteer recommendation update, 14 December: Available now compares donor-confirmed requests using saved, account-local starting area, carrier capacity, today's comfortable pack limit and available-until time. Recommend feasible options with at least ten minutes of pickup slack first, then shorter estimated total commitment, remaining pickup slack and a stable ID tie-breaker. Show one recommendation, other suitable options, excluded options with reasons, and no-match/current-delivery states. Preferences do not change existing assignments. Pre-acceptance review exposes exact stops, visible fit reasons and estimated total commitment. Acceptance rechecks preferences and saves a delivery-specific timing/capacity plan used by subsequent maps/status estimates. Starting-area travel is a fictional area-based estimate; custom addresses remain ungeocoded. Extra donor-confirmed fictional requests support comparison while retaining current activity. Visual review is left to the user; no Chrome use unless explicitly requested.

- Recipient choice selects the food. Matching checks listing completeness, stated suitability, exact quantity, carrier capacity, donor pickup timing and travel feasibility. Explain concrete reasons; no unexplained AI scores or automatic food substitutions.
- One listing per reservation and direct delivery; no multi-donor cart, multi-stop redistribution or receiving partner. Use a small set of distinct synthetic listings with selection-dependent state, not several cards opening the same bakery run.
- Keep the illustrative normal case: 12 offered, 4 selected/reserved, 8 available; pickup 17:45 within 17:35–17:55; estimated arrival 18:03 within 17:50–18:20. Chosen listing ID and quantity carry consistently through all roles.
- Reservation cannot exceed available stock; guard duplicate actions. Remaining quantities aggregate all reservations and collected stock. My deliveries lists ongoing and past records; cancellation and receipt affect only the selected delivery. Each volunteer can accept one assigned delivery at a time; concurrent stages use different assigned volunteers.
- Reservation and volunteer assignment are distinct. Reject known infeasible combinations before reservation; estimated feasibility does not promise volunteer acceptance.
- Before-pickup cancellation releases the reservation. The existing 17:55 no-backup scenario closes delivery and says not to travel. An expired listing does not become selectable merely because stock is released; no automatic reassignment promise.
- After-pickup failure leaves carried food unconfirmed without automatic stock return or success credit. Do not imply a real recovery/disposal/support operation.
- Preserve compatible local accounts and handle incompatible scenario persistence explicitly. Never silently attach a restored reservation to another listing.

## Personal achievements

The Donor/Volunteer top-bar level badge is the only navigation entry to the separate badge catalogue at /donor/badges or /volunteer/badges. Impact stays in the main navigation with its existing layout. The catalogue shows current level, progress, all four role-specific badges and earning requirements, followed by the same personal Impact component. Donor badges: First share, Table setter, Generous heart, Sharing champion. Volunteer badges: First delivery, Helping hand, Relay regular, Relay champion. Levels require 20/100/200/500 points (1/5/10/25 confirmed handoffs). The header and catalogue use the same badge rules and icons as Impact. Recipients have no badge link or badge route.

Donor and Volunteer Impact focuses on the signed-in account: all-time care points (20 per positive recipient-confirmed handoff), actual packs received, confirmed handoffs, an encouraging personal story, pickup areas, next milestone and badges at 1/5/10 handoffs. Further milestones begin at 25 handoffs. Credit uses persisted account ownership; existing untagged bread/Nimali activity belongs only to the matching built-in account. New accounts start without shared achievement credit. Partial receipt counts only actual packs, and each completed handoff is credited once. No unique-person counts, daily averages, percentile claims or public rankings without supporting records. Recipients retain their existing food summary without achievement mechanics.

## Visual, inclusion and recognition requirements

14 December notifications: a bell beside Profile opens two prioritised role-specific updates from existing local delivery records. Donor preparation and handover checks appear here as well as the delivery navigation count. Recipient arrival/collection and Volunteer pickup/available-delivery updates link to their own delivery. Read status is saved per local account; these are in-app updates, without a push or real-time notification service.

Keep readable cream/olive/lime/teal styling unless a tested reason supports changing it. The old proposal is not a layout constraint. Reduce oversized introductory cards, slogans and repeated reassurance. Prioritise food, units, times, status and actions; no food imagery.

Use responsive normal flow, labelled navigation, visible focus, semantic cards/controls, clear errors and large touch targets. Status cannot rely on colour or maps. Keep reviewer controls and simulation disclosures in Reviewer tools and submission documentation. Provide language access at entry/Account when translations actually exist; English-only remains a limitation until implementation and fluent review. Check enlarged text, keyboard/screen-reader use and slower devices/networks; no offline claim.

No public recipient names, hardship ranking or recipient ratings. Recipients may choose their home, workplace or a meeting place as their exact delivery location. Recognition remains secondary to the handoff, with no speed/volume incentives or safe-refusal penalties. Keep points/badges/missions tied to actual recipient receipt.

Profile holds editable name, email and phone plus Home/Work/custom saved places and a default. Saved places can fill delivery or pickup details, with manual entry still available. Recipient addresses remain hidden from donors; editing a saved place never changes an existing delivery address. Older account routes remain compatible.

## Validation and submission

Review the working frontend before usability sessions. Do not add/run automated test suites unless the user asks. Test with 3–5 real people per normal/cancellation scenario (same people may do both). Observe unaided food choice, ingredient comprehension, exact reservation, reservation versus delivery confirmation, handover, actual receipt and cancellation. Use the [session sheet](../prototype/docs/phases/phase-07-testing/test-session-sheet.md) and [roadmap KPIs](../prototype/docs/roadmap.md#validation-kpis); baselines are unmeasured.

Update README walkthrough/routes, report, video and deployed evidence to what is actually implemented. Official requirements remain unchanged, including the separately disclosed leaderboard omission. This design is a hypothesis to validate, not a claimed usability result.
