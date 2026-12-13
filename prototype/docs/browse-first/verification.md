# Browse-first implementation verification

**Test removal · 13 December 2026:** the user requested deleting active V2 automated test files, scripts and Playwright configuration. Prior results below are historical records. Future frontend verification uses browser interaction/visual review, responsive layouts and build checks; do not add or run test suites unless requested. Real-person usability work remains open.

Date: 13 December 2026, Asia/Colombo. Active app: prototype/app-v2. Local engineering evidence only; current hosting and human usability are not verified.

[Roadmap](../roadmap.md) · [Revision checklist](phase.md) · [Experience specification](../../../round%202/browse-first-experience.md) · [App access and walkthrough](../../app-v2/README.md)

## Implemented behaviour

- Three distinct text-only food listings and optional donor-published offers; no food images or upload placeholders. Category, dietary, pickup-area and window filters, empty-result reset and missing/expired listing states work. Vegetarian includes vegan listings.
- Listing-specific details, actual quantity, public handoff point and window, review and one-step reservation. No generic prior request or second suggested-quantity acceptance. Reservation remains separate from volunteer assignment.
- Donor publishing supports contents, ingredients/allergens, quantity, packaging/storage and pickup details; each listing shows separate available/reserved/collected/received counts.
- Volunteer workspace shows the selected food, their own feasible load/windows, current stop and next action. Private recipient directions appear after assignment, without a named-candidate comparison.
- Donor handover precedes volunteer pickup; arrival precedes actual receipt. Cancellation releases reservation without reoffering expired stock. Collected failures and partial actual receipt leave remainder unconfirmed, without automatic stock return or false impact.
- Version 3 listing/reservation state is validated on restoration. Earlier food state is isolated rather than attached to a different listing; upgrade notice explains starting a new reservation while compatible accounts remain. Duplicate actions do not duplicate reservations or points.

## Checks

- **13 model/account tests passed:** distinct selection/stock; invalid quantities, load, points and windows; explicit smaller selection; required transition ordering; cancellation/expiry; recipient cancellation; failed carried food; actual partial receipt/idempotence; donor publishing; point-dependent timing; valid/corrupt/incompatible restoration; feedback/recognition; accounts.
- **7 Edge browser scenarios passed:** account registration/sign-in/session and retired routes; donor-published food through full handoff and recognition; filters/empty/infeasible selection; alternative food/public point and failed delivery; no-backup cancellation; partial receipt; responsive/keyboard/body-text/state-isolation checks.
- Production build with strict TypeScript, standalone typecheck and lint passed. No new runtime dependencies.
- Browser responsive checks cover relevant recipient/donor/volunteer routes at 320, 390, 768 and 1440px without document horizontal overflow. Basic keyboard skip-link, native dialog focus/Escape and larger-body-text checks passed. These are not a comprehensive screen-reader, text-enlargement or WCAG audit.
- Mobile catalogue, review, volunteer pickup, recipient arrival, cancellation and donor desktop screenshots were visually inspected. Desktop catalogue was also inspected. Fixed navigation overlays in full-page captures represent its viewport position; screens remain scrollable with bottom padding.

The first sandboxed Edge attempt failed before app interaction; the suite ran outside that sandbox. Early test attempts exposed dropdown-label, route-announcer and Reviewer-tools navigation assumptions in test code. Selectors/waits were corrected and the complete suite rerun. No failed run is represented as a pass.

## Evidence

[Mobile food browsing](browse-mobile.png) · [Desktop food browsing](browse-desktop.png) · [Reservation review](reservation-mobile.png) · [Volunteer pickup](volunteer-pickup-mobile.png) · [Recipient arrival](recipient-arrival-mobile.png) · [Cancellation](cancellation-mobile.png) · [Donor desktop](donor-desktop.png) · [Audited normal state](normal-result.json)

## Remaining limits

One reservation/delivery per reset in a fictional local catalogue; no backend, production authentication, cross-device/tab coordination, live routing/model API, messaging or notification service. Handoff points are limited to the fictional Maradana catchment and food preference categories are the supported sample categories. Current language is English. No real-person sessions, real-device/network results, fluent translations, comprehensive accessibility audit, latest hosting verification, report/video or submission are claimed. Operational follow-up for unreceived carried food is unresolved. Teams/leaderboards remain omitted by user decision and require disclosure.
