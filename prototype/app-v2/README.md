# Food Relay · Prototype 2

Mobile-first Next.js / TypeScript prototype with **Donor, Volunteer and Recipient**. Recipients browse **text-only available-food cards, without food images**, choose an exact quantity and public handoff point/window, reserve, then track volunteer delivery and confirm actual receipt.

Follow the [current experience](../../round%202/browse-first-experience.md), [revision checklist](../docs/browse-first/phase.md) and [roadmap](../docs/roadmap.md). Preserve [V1](../app/README.md) as historical reference. The original proposal does not dictate this version's journey.

## Run and check

From this directory, run these commands individually:

```powershell
npm ci
npm run dev
```

Open http://localhost:3002. Developed with Node 24.11.1 / Next.js 16.5.1; Next.js requires Node 20.9+. Production commands: `npm run build` then `npm start`.

Checks: `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, then `npm run test:browser`. Browser regressions use installed Edge and a production server on port 3200. Windows may require running Edge outside the command sandbox. Set PLAYWRIGHT_BASE_URL only when deliberately checking a deployed copy of this revision; local tests do not prove hosting is current.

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
| Recipient | Browse · My deliveries · Account | /recipient, /recipient/food?id=bread (or another listing ID), /recipient/delivery, /recipient/account |
| Donor | Offers · Impact · Account | /donor, /donor/new, /donor/impact, /donor/account |
| Volunteer | Deliveries · Impact · Account | /volunteer, /volunteer/impact, /volunteer/account |

All roles retain /activity and /impact access from Account. Existing /donor/offers and /volunteer/runs open the same current task workspace. /recipient/request is a compatibility entry to Browse; it no longer contains a generic request form. Missing food IDs show an unavailable state; retired /partner routes return 404.

## Complete the browse-first journey

1. Enter Recipient without signing up. Browse the three available listings: bread, mixed vegetables and vegetable rice. Category, dietary preference, pickup area and window filters change the list; clear filters from an empty result.
2. Open bread, review contents/ingredients/storage, choose 4 packs and a public point/window, then Review reservation → Reserve 4 packs. This reserves once; no second suggestion acceptance. Eight packs remain unallocated. **Finding a volunteer** is distinct from confirmed volunteer assignment.
3. Reviewer tools → Volunteer: review the selected food/load, both windows and your fit explanation; Accept delivery. Exact recipient directions appear after assignment. Default estimates: pickup 17:45, arrival 18:03.
4. Reviewer tools → Donor: review the current handoff, check packaging/labels/agreed quantity and Confirm pickup handover.
5. Reviewer tools → Volunteer: separately check and Confirm pickup, then record arrival at the public point. Arrival creates no receipt or completed impact.
6. Reviewer tools → Recipient: reopen the active delivery or My deliveries, inspect food and actual quantity, then Confirm food received. Partial actual receipt records only received packs. Donor/volunteer Impact awards 20 care points, mission and badge once per positive recipient-confirmed handoff.
7. Optional: start as Donor → Share food. Enter food name/category, pack contents, quantity, ingredients/allergens, packaging/storage, collection details and pickup window; review and publish. The new listing appears in Browse and selecting it carries its own ID/details/stock through all roles.
8. Reviewer tools → Reset activity → Load cancellation case. Cancel the assigned delivery and confirm. The reservation releases at the pickup deadline, delivery closes with no backup, expired food disappears from Browse, recipient is told not to travel and no completion credit appears.

A recipient can cancel before collection. Volunteers can stop for unsuitable food, unreachable recipient or unsafe delivery; recipients can refuse unsuitable food at arrival. Carried food never automatically returns to available stock. Unreceived food and operational follow-up remain unresolved, with no false success credit.

## State and boundaries

There is **one reservation and one delivery per reset**, selecting one listing from a small synthetic catalogue. Other listings retain their own stock; no multi-donor cart, second household allocation or receiving partner. Donor publishing adds listings to this shared sample community, not independent business accounts. Handoff points are fictional public locations in Maradana; pickup areas are Pettah/Maradana. Dietary labels are donor-provided preferences, not allergy guarantees.

Version 3 food state uses `food-relay-v3-browse-state`. Earlier food scenarios are kept separate rather than mapped onto a different listing; an upgrade notice explains starting a new reservation while compatible accounts/session remain. Corrupt/incompatible new state resets safely. Account keys are unchanged. Valid current activity persists on refresh; reset restores three seed listings and clears reservation/delivery/points while retaining accounts. No tab/device synchronisation.

All food, people, route estimates and impact are fictional. No backend, production authentication, database, live AI/routing, messaging, notification service or real donations. English-only; no offline claim or completed real-person usability results. Reviewer tools discloses these limits. Production would require secure shared services and validated food-handling/delivery operations.

Community teams and leaderboards remain removed by explicit user request, an intentional departure from the brief that must be disclosed in the report/video. Missions, points, badges and actual received-food totals remain; no recipient rankings, speed/volume bonuses or safe-refusal penalties.

## Implementation and evidence

Main changes: src/demo/model.ts (listing-specific rules, validation and receipt), provider.tsx (shared state/accounts), recipient.tsx (Browse/details/reservation/delivery), donor.tsx (publishing/stock/handover), volunteer.tsx (fit/current-stop workspace), shell.tsx (role navigation) and globals.css. Model/account tests and browser scenarios are in tests/.

Local verification: **13 model/account tests, seven Edge browser scenarios, lint, standalone TypeScript and production build passed**. See [current verification and screenshots](../docs/browse-first/verification.md) and [checklist](../docs/browse-first/phase.md) for evidence and remaining release/human work. Earlier [direct-handoff verification](../docs/direct-handoff/verification.md) is historical evidence for the request-first baseline.

Implementation assisted by OpenAI Codex. Dependencies: Next.js, React, TypeScript, Lucide, ESLint, tsx and Playwright (lockfile). System fonts and local code-drawn route/decorative SVGs; no food images, external fonts or real personal data. Real-person sessions, fluent translations/comprehensive inclusion validation, report, video, current hosting verification and competition submission remain separately tracked.
