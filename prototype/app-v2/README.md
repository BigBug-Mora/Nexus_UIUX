# Food Relay · Prototype 2

Mobile-first Next.js / TypeScript prototype with **Donor, Volunteer and Recipient**. Recipients browse **text-only available-food cards, without food images**, choose an exact quantity and delivery location, reserve, then track volunteer delivery and confirm actual receipt.

Follow the [current experience](../../round%202/browse-first-experience.md), [roadmap](../docs/roadmap.md). V1 and obsolete development archives were removed; Git history retains earlier versions. The original proposal does not dictate this version's journey.

## Mobile UI update · 14 December

Larger task text, shorter copy, compact welcome/Browse, retained filters and browse position, actions before maps, labelled confirmations, grouped blank offer entry with field errors, neutral dietary labels, read-only account wording and Yes/No feedback are implemented. Recipients enter an exact delivery address or meeting place plus optional directions. Volunteers see that destination before acceptance; donors do not. Existing saved locations remain compatible. Custom addresses are not geocoded; maps and journey estimates are illustrative.

## Recipient food chat

Recipient Browse includes a chat entry opening `/recipient/chat`. It starts with a scrollable 14-message food-finding conversation. Text-only recommendation cards use current donor listings, stock and pickup windows and open `/recipient/food?id=<listing-id>` for the existing quantity/location/review/reservation flow. Closed, expired or depleted food links back to current Browse instead of offering a reservation.

Suggested questions and the message composer support scripted follow-ups about ingredients, vegetarian alternatives, vegan options, quantity, delivery and reserving. This is a UI simulation without a live language model. The conversation never reserves food automatically or promises allergy safety or delivery before volunteer acceptance. History and scroll position are retained per account in the current browser tab. Reviewer tools disclose these limits. Visual review is left to the user; do not open Chrome unless explicitly requested.

## Run and check

From this directory, run these commands individually:

```powershell
npm ci
npm run dev
```

Open http://localhost:3002. Developed with Node 24.11.1 / Next.js 16.5.1; Next.js requires Node 20.9+. Production commands: `npm run build` then `npm start`.

Frontend checks: browser interaction/visual review, responsive layouts, `npm run lint`, `npm run typecheck` and `npm run build`. Automated test files, test scripts and Playwright configuration were removed by user request; do not add or run test suites unless requested.

## Hosting and reviewer access

The earlier Vercel project was deleted; its historical address was [Food Relay V2](https://food-relay-nexus-v2.vercel.app). This new revision must be checked on the current Git-import deployment before sharing it as the submission. For a repository-root Git import, use Next.js and Root Directory **prototype/app-v2**. A Git push alone does not verify deployment.

Welcome shows Donor, Volunteer and Recipient directly under **Explore without signing up**. Sign-in also links to that entry. No registration is required. Footer **Reviewer tools** at /demo provides role switching, reset and the cancellation scenario. Prototype information centralises implementation limitations.

## Sign-in and registration

The welcome screen has **Get started**, **Sign in**, and an always-visible **Explore without signing up** role selector. Sign-in uses email/password fields without sample-account fill controls; its exploration link opens Reviewer tools. The sample credentials below can still be entered manually. Reviewer tools in the footer provides role switching and reset.

| Role | Demo email | Demo password |
| --- | --- | --- |
| Donor | donor@foodrelay.demo | Relay123! |
| Volunteer | volunteer@foodrelay.demo | Relay123! |
| Recipient | recipient@foodrelay.demo | Relay123! |

Registration accepts a display name, any valid email address (no domain restriction), a demo password of at least eight characters, and a role. Email is trimmed and compared without case; duplicate accounts are rejected. Existing sample addresses still work. Email ownership is not verified and no email is sent. Use a password you do not use elsewhere. Custom account verifiers are stored in localStorage; the active session uses sessionStorage. Password hashing here is a demo mechanism, **not secure production authentication**. Browser code and storage are editable. Direct role pages show a demo role gate, not server authorization. Web Crypto registration needs localhost or HTTPS; use the deployed HTTPS site for phone registration rather than a plain HTTP LAN address.

## Pages and navigation

| Role | Primary navigation | Task routes |
| --- | --- | --- |
| Recipient | Browse · My deliveries · Profile | /recipient, /recipient/food?id=bread (or another listing ID), /recipient/delivery, /recipient/delivery?id=<delivery-id>, /recipient/profile |
| Donor | Offers · Deliveries · Impact · Profile | /donor, /donor/deliveries, /donor/delivery?id=<delivery-id>, /donor/new, /donor/impact, /donor/profile |
| Volunteer | Available · My deliveries · Impact · Profile | /volunteer, /volunteer/deliveries, /volunteer/delivery?id=<delivery-id>, /volunteer/impact, /volunteer/profile |

All roles retain /activity and /impact access from Account. Existing /donor/offers and /volunteer/runs open the same current task workspace. /recipient/request is a compatibility entry to Browse; it no longer contains a generic request form. Missing food IDs show an unavailable state; retired /partner routes return 404.

Donor navigation provides **Offers** for published food details, stock quantities and Share food, and **Deliveries** grouped into Needs your confirmation, Awaiting volunteer, Active deliveries and Past deliveries. Selecting a card opens /donor/delivery?id=<delivery-id> with that delivery’s status, pickup checks, tracking and receipt outcome. Back to Deliveries returns to the list; refreshing retains the record in the URL. Missing or cleared IDs show an unavailable state. These are separate pages in both the mobile bottom bar and desktop sidebar.

Volunteer Available lists reservations waiting for acceptance; My deliveries separates active and past accepted handoffs. Recipient My deliveries separates active and past reservations. Cards open a dedicated /<role>/delivery?id=<delivery-id> page with the relevant map and actions; no delivery list appears alongside the details. Record-specific actions and URL selection preserve the chosen delivery on refresh, and Back returns to the appropriate list. Missing or cleared records show an unavailable state.

Donors can edit open offers with no reservation history at /donor/edit?id=<listing-id>, using the existing review form. Food and pickup details are locked once a reservation exists. Close offer asks for confirmation, hides the food from new reservations and retains existing deliveries and stock commitments; it does not cancel a delivery or reopen an offer. Closed offers persist on refresh. Deliveries displays the number needing a pickup check, lists those first and gives plain next-step messages. Completed handoffs show the actual received quantity and recorded receipt time.

Recipient timing is service-led: choose food, quantity and delivery location, with no meeting-time selector. Arrival remains pending before volunteer assignment; after acceptance, the delivery page shows estimated arrival and subsequent collection/arrival updates. The donor pickup window remains visible as donor collection information. Older saved timing values are internal planning bounds.

## Badge catalogue

Donors and volunteers can select their current-level badge in the top bar to open /donor/badges or /volunteer/badges. This is the only navigation entry to the catalogue; the main Impact item remains unchanged. Each role has four distinct badges, with earned/locked/current state, point requirements, next-level progress and the existing Impact content at the bottom. Levels unlock at 20, 100, 200 and 500 care points, earned through 1, 5, 10 and 25 recipient-confirmed handoffs. Recipients have no badge button or badge route.

## Location picker

Saved places appear as selectable cards in delivery/pickup forms. Use my current location and Choose on map open a local map-style confirmation dialog, including saved-place/meeting-point search, selectable pins and editable address/directions. Save this place offers Home, Work or a custom name and an optional default without leaving the form. Profile uses the same location controls. Volunteer Open in Maps opens a local current-stop location preview. These are UI-only interactions: device location, Google Maps, external navigation and geocoding are not connected.

## Profile and saved places

All roles use /<role>/profile; older /<role>/account links still open Profile. Edit name, email and optional phone. Email changes also change the sign-in email while retaining the password, places and role. Built-in reviewer profiles retain edits across role switching. Home, Work and custom places support addresses, optional directions, editing, removal and one default (up to 10). Recipient reservations prefill the default and can select another saved place or enter a different location. Donor pickup forms can reuse saved addresses and directions. Reservations copy the selected address: later profile edits/removal do not change existing deliveries. Profiles and places remain browser-local and are scoped to the signed-in account; no phone/email verification or geocoding is implemented.

## Complete the browse-first journey

1. Enter Recipient without signing up. Browse the three available listings: bread, mixed vegetables and vegetable rice. Category, dietary preference, pickup area and window filters change the list; clear filters from an empty result.
2. Open bread, review contents/ingredients/storage, choose 4 packs, enter an exact address or meeting place and optional directions, then Review reservation → Reserve 4 packs. This reserves once; no second suggestion acceptance. Eight packs remain available. Return to Browse to reserve another food while this reservation waits, then select either record in My deliveries. **Finding a volunteer** is distinct from confirmed volunteer assignment.
3. Reviewer tools → Donor → Deliveries: open the new request, check and pack the requested food, tick ready for pickup and Confirm ready for pickup. Then Reviewer tools → Volunteer → Available: open a delivery card, then review the selected food/load, pickup window and estimated arrival, illustrative map preview and your fit explanation; Accept delivery. The delivery summary shows the exact destination before acceptance and follows pickup/delivery status. It is a static UI illustration, without live tracking or Google Maps integration. Default estimates: pickup 17:45, arrival 18:03.
4. Reviewer tools → Donor → Deliveries: select a delivery card to open its details and view the volunteer’s illustrative approach-to-pickup map, then review the handoff, check packaging/labels/agreed quantity and Confirm pickup handover. The donor map shows only pickup and disappears after collection; recipient handoff details remain private.
5. Reviewer tools → Volunteer → My deliveries: open the accepted delivery, separately check and Confirm pickup, then record arrival at the delivery location. Recipient → My deliveries → select that delivery shows a volunteer marker from assignment through arrival, with position and text changing by delivery stage. Positions are illustrative, not live GPS. Arrival creates no receipt or completed impact.
6. Reviewer tools → Recipient → My deliveries: open the delivery card, inspect food and actual quantity, then Confirm food received. Partial actual receipt records only received packs. Donor/volunteer Impact awards 20 care points, mission and badge once per positive recipient-confirmed handoff.
7. Optional: start as Donor → Share food. Enter food name/category, pack contents, quantity, ingredients/allergens, packaging/storage, collection details and pickup window; review and publish. The new listing appears in Browse and selecting it carries its own ID/details/stock through all roles.
8. Reviewer tools → Reset activity → Load cancellation case. Cancel the assigned delivery and confirm. The reservation releases at the pickup deadline, delivery closes with no backup, expired food disappears from Browse, recipient is told not to travel and no completion credit appears.

A recipient can cancel before collection. Volunteers can stop for unsuitable food, unreachable recipient or unsafe delivery; recipients can refuse unsuitable food at arrival. Carried food never automatically returns to available stock. Unreceived food and operational follow-up remain unresolved, with no false success credit.

## State and boundaries

Recipients can keep **multiple independent reservations and deliveries**, each selecting one listing from the synthetic catalogue. My deliveries lists ongoing and past records; each has its own quantity, point/window, progress, cancellation and receipt. Stock aggregates all records, including repeated reservations of the same food. Each volunteer handles one assigned delivery at a time; other reservations wait without losing their food. There is no multi-donor cart or receiving partner. Donor publishing adds listings to this shared sample community, not independent business accounts. Existing records use fictional meeting places in Maradana; new reservations accept an exact address or meeting place. Pickup areas are Pettah/Maradana. Dietary labels are donor-provided preferences, not allergy guarantees.

New requests hold stock in Waiting for donor confirmation. Donors must tick ready for pickup and confirm before volunteers see or accept the delivery. Decline or response expiry releases the hold and closes the offer; the five-minute scenario deadline is capped ten minutes before pickup closes. Reviewer tools explicitly simulates no response because there is no live clock or notification service. Old unassigned saved reservations move to donor confirmation; in-flight deliveries keep their stage.

Version 4 food state retains the storage key `food-relay-v3-browse-state`. Valid version 3 reservations migrate into a delivery record, preserving their listing, progress and receipt. Earlier incompatible food scenarios remain separate; compatible accounts/session remain. Corrupt/incompatible new state resets safely. Account keys are unchanged. Valid current activity persists on refresh; reset restores three seed listings and clears reservation/delivery/points while retaining accounts. No tab/device synchronisation.

All food, people, route estimates and impact are fictional. No backend, production authentication, database, live AI/routing, messaging, notification service or real donations. English-only; no offline claim or completed real-person usability results. Reviewer tools discloses these limits. Production would require secure shared services and validated food-handling/delivery operations.

Community teams and leaderboards remain removed by explicit user request, an intentional departure from the brief that must be disclosed in the report/video. Missions, points, badges and actual received-food totals remain; no recipient rankings, speed/volume bonuses or safe-refusal penalties.

## Implementation and evidence

Main changes: src/demo/model.ts (listing-specific rules, validation and receipt), provider.tsx (shared state/accounts), recipient.tsx (Browse/details/reservation/delivery), donor.tsx (publishing/stock/handover), volunteer.tsx (fit/current-stop workspace), shell.tsx (role navigation) and globals.css. Automated test suites have been removed by user request.

Use the [roadmap](../docs/roadmap.md) for current progress, frontend checks, real-person validation and release tasks. Earlier automated test files/results and verification archives have been removed by user request.

Implementation assisted by OpenAI Codex. Dependencies: Next.js, React, TypeScript, Lucide and ESLint (lockfile). System fonts and local code-drawn route/decorative SVGs; no food images, external fonts or real personal data. Real-person sessions, fluent translations/comprehensive inclusion validation, report, video, current hosting verification and competition submission remain separately tracked.


Fresh sessions start with eleven working fictional delivery records, shared across roles: one at every normal stage, plus received, cancelled, stopped, donor-declined and expired outcomes. Active stages belong to different volunteers; the signed-in volunteer sees only their own accepted deliveries. These affect stock and sample impact normally and can progress through the regular actions. An extra evening listing keeps new requests feasible after the historical handoffs. Existing activity is preserved; an untouched empty catalogue is populated once. An unchanged earlier six-record dataset upgrades automatically while retaining matching delivery IDs and selection; changed records are preserved. Reviewer tools → Reset activity → Load sample deliveries explicitly reloads this activity. Start from the beginning still clears delivery activity.

Older catalogue-only sessions are upgraded once even if the previous initialization flag exists; extra published offers are retained. Existing deliveries are preserved, and an explicit empty reset stays empty on refresh. If browser storage is unavailable, the current page still starts with populated activity.
