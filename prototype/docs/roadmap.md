# Food Relay roadmap

[Product specification](../../round%202/browse-first-experience.md) · [UI guide](../../round%202/ui.md) · [Official requirements](../../round%202/brief-extracted.md) · [Frontend README](../app-v2/README.md) · [Repository guidance](../../agent.md)

## Current implementation

- [x] 14 December UI audit fixes: 16px task text and readable supporting labels; shorter welcome and status copy; compact Browse with collapsed filters, removable chips and saved filter/scroll context; actions before maps; exact address/meeting-place entry with optional directions, retained on refresh and visible to volunteers before acceptance; donor destination privacy preserved. Existing saved locations remain compatible.
- [x] Blank factual offer fields, grouped form sections, field-specific errors/focus, neutral dietary options, 44px+ touch areas, accurate read-only Account wording, labelled confirmation dialogs for cancellation/decline/refusal/problem reporting, and Yes/No feedback with optional comments. Lint, production build and TypeScript passed. Browser review at 320/390/430px and 1280px checked welcome, filters, exact-address reservation/refresh, donor entry/validation/review/publication, donor confirmation, volunteer destination/action order, confirmation dialogs, partial receipt and saved negative feedback. Initial time-entry retention issue was fixed and rechecked. These are agent checks, not human usability sessions; actual-device, text-enlargement and comprehensive assistive-technology review remain open.

- [x] One Next.js frontend at prototype/app-v2 with Donor, Volunteer and Recipient.
- [x] Text-only catalogue with distinct foods, filters, contents/ingredient/storage details and unavailable states; no food images.
- [x] Exact quantity/delivery-location selection, review and one-step reservation; volunteer assignment is separate from reservation.
- [x] Multiple independent recipient reservations with ongoing/past delivery selection across roles, aggregate finite stock, individual cancellation/receipt and migration of saved single-delivery state. TypeScript, lint and production build passed for this change; browser review was stopped at user request and interaction validation remains open.
- [x] Per-request donor readiness stage with required packed/labelled quantity and pickup checkbox; volunteer availability/acceptance is blocked until donor confirmation. Stock holds, recipient cancellation, donor decline and simulated response expiry preserve quantities; decline/expiry closes the offer. Reviewer deadline control included. Existing in-flight records are retained; old unassigned reservations require confirmation. Lint and production build including TypeScript passed. Browser interaction review remains pending because local preview access has repeatedly timed out.
- [x] Removed the delivery-stage tutorial and read-only previews. Fresh/untouched sessions now have eleven working fictional records spanning every delivery stage and terminal outcome, sharing stock, actions and sample impact across all roles. Each volunteer handles one active assigned delivery at once. Existing activity is preserved; Reviewer tools can explicitly reload sample activity or clear it. Lint, TypeScript and production build passed. Inspected generated records, stock totals and save/restore retention for all populated records. Browser visual review remains pending due to the existing local-preview connection issue.
- [x] Fixed catalogue-only saved sessions being skipped by the older initialization flag. Recipient delivery lists and Volunteer Available/My deliveries now receive the shared activity on the one-time upgrade; published extra offers and existing deliveries are retained. Explicitly clearing activity stays cleared on refresh. In-memory fallback also starts populated if storage is unavailable. Lint and production build including TypeScript passed; inspected one available volunteer delivery, four accepted active/past deliveries, six recipient records and save/restore retention. Browser review was attempted but the in-app preview timed out and Chrome browser control was unavailable.
- [x] Donor Deliveries has four sections: Needs your confirmation, Awaiting volunteer, Active deliveries and Past deliveries. Exact stages and distinct cancelled/declined/expired/stopped outcomes stay on cards. Removed redundant list banners; pickup checked is explicit in detail progress. Per-record volunteer assignments allow concurrent real activity across all stages while restricting each volunteer to one active delivery and their own workspace. Unchanged older activity upgrades with stable IDs; user changes are preserved. Lint and production build including TypeScript passed. Runtime inspection confirmed four-section coverage (1/1/4/5), all eleven records retained on restore, stock release on decline, partial receipt with unconfirmed remainder, per-volunteer ownership/capacity and safe recognition of unchanged older activity. Browser visual review remains unverified due to the existing local-preview connection issue.
- [x] Removed recipient meeting-time/availability selection. New requests derive internal timing from pickup and travel; ETA appears after volunteer acceptance. Updated recipient review/list/details, volunteer summaries and maps to avoid presenting recipient-selected time windows. Existing records and all stages retained. Lint and production build including TypeScript passed; runtime inspection confirmed reservation without recipient timing, donor confirmation gate, ETA on assignment and save/restore retention. Browser visual review remains unverified due to the existing local-preview issue.
- [x] One-time existing-session population adds a working 2-pack request if Needs your confirmation is empty, preserving records and selected delivery. It reuses feasible stock or publishes a later pickup listing; internal delivery planning now supports arrival through 20:00 so later pickups remain requestable. Confirmed/declined requests are not automatically replaced. Runtime inspection verified save/restore, no duplicates and donor confirmation transition; lint and production build passed. Browser visual review remains unverified.
- [x] Renamed Account navigation/pages to Profile across all roles, retaining old route compatibility. Added editable name/email/phone and account-scoped Home/Work/custom saved places with edit/remove/default controls. Recipient delivery entry uses saved/default places; donor pickup entry can reuse saved locations and directions. Email changes preserve passwords/session identity and built-in reviewer role re-entry. Existing delivery addresses remain immutable copies. Lint, TypeScript and production build passed. Runtime inspection confirmed contact/place restore, invalid phone and duplicate Home rejection, new email lookup with preserved password, other role isolation and unchanged delivery address after saved-place edits. Browser visual review remains unverified due to the existing local-preview issue.
- [x] Donor publishing and per-listing available/reserved/collected/received quantities.
- [x] Donor navigation is Offers · Deliveries · Impact · Account in the mobile bottom bar and desktop sidebar. Published food/stock and Share food stay in Offers; /donor/deliveries shows an Active/Past list; cards open /donor/delivery?id=<delivery-id> for the individual handoff’s status, pickup checks, tracking and outcome. Active delivery progress is always visible without a dropdown. URL-based selection survives refresh, actions target that record, missing IDs show an unavailable state and Back to Deliveries returns to the list. Removed the nested view selector. Lint and production build including TypeScript passed; browser interaction/responsive review remains open because the local preview timed out.
- [x] Small donor improvements: edit open offers before reservation history, confirm closing to stop new reservations without changing existing deliveries, compact stock summaries, pickup-check navigation count and priority sorting, plain next steps and actual receipt quantity/time. Reducer guards protect edits and block new reservations on closed offers; saved state retains closures. Lint and production build including TypeScript passed. Interaction/responsive review remains open: both in-app browser and native Chrome local previews time out.
- [x] Volunteer Available and My deliveries are separate navigation items (four in total); Recipient keeps Browse / My deliveries / Account with Active/Past delivery lists. Both roles open record-specific detail pages with existing maps, handoff actions, refresh-safe IDs and Back-to-list navigation. Reservation success opens its new record directly; reviewer cancellation entry opens My deliveries. Lint and production build including TypeScript passed; browser interaction/responsive review remains open because the separate local preview on port 3003 also timed out.
- [x] Volunteer fit explanation, private directions after assignment, current stop, pickup and arrival actions.
- [x] Volunteer map UI with pickup/handoff markers, illustrative route, estimated trip time and stop summary; exact destination review before acceptance. One active delivery remains enforced. Lint and production build (including TypeScript) passed; browser visual/responsive review remains open because local preview connections timed out.
- [x] Recipient volunteer-marker map from assignment through arrival, plus donor approach-to-pickup map until collection. Marker positions follow delivery stages and are explicitly illustrative; donor maps omit recipient destinations. Browser visual/responsive review remains open because the local preview still times out.
- [x] Donor handover check and recipient-controlled actual receipt, including partial/failed delivery and duplicate-action guards.
- [x] Browser-local accounts/session/state, any-valid-email registration, refresh/reset and no-registration reviewer access.
- [x] Missions, points, badges and impact based on actual recipient receipt. Teams/leaderboards removed by user decision.
- [x] Earlier implementation was visually reviewed on mobile/desktop and passed lint, TypeScript and production build. Automated suites were subsequently removed by user request; no new automated suites are required.
- [x] Remove V1, abandoned scaffold, duplicate root PDFs, old wireframe experiments, automated test files and obsolete verification archives; consolidate current guidance.

## Frontend polish and inclusion

- [ ] Complete keyboard, screen-reader, contrast, error, touch-target and text-enlargement review on the current frontend.
- [ ] Integrate Sinhala/Tamil critical labels/messages and obtain fluent review; current app remains English-only.
- [ ] Record actual phone, low-end-device and slow-network observations; do not claim offline support.
- [ ] Apply findings while keeping food choice, reservation versus assignment, privacy and actual receipt understandable.

Use browser interaction/visual review, responsive checks and build checks. Do not add/run npm test suites unless the user explicitly asks.

## Real-person usability

- [ ] Assign team owners and recruit 3–5 real people for each normal/exception scenario; same participants may do both.
- [ ] Run the current browse-first normal handoff and no-backup cancellation using the [session sheet](phases/phase-07-testing/test-session-sheet.md).
- [ ] Record actual roles, permission, unaided results, time/errors, confusion and reservation/cutoff/receipt comprehension.
- [ ] Fix meaningful findings, preserve observations and record retests. No sessions or findings are currently claimed.

## Validation KPIs

| KPI | Baseline | Target | Limit |
| --- | --- | --- | --- |
| Unaided normal journey completion | Not measured | At least 80% on retest | Record numerator/sample size; 3–5 participants |
| Correct distinction between reservation and delivery confirmation, cutoff and receipt responsibility | Not measured | All participants | Comprehension, not real delivery reliability |
| Cancellation understood without an assumed replacement/delivery promise | Not measured | All participants | Fixed no-backup prototype scenario |

## Hosting and submission

- [ ] Verify current Vercel Git-import deployment, with root prototype/app-v2: signed-out role entry, phone use and nested-route refresh. Old project/URL is not current evidence.
- [ ] Confirm official deadline timezone and early-submission terms. Brief: 14 December 2026, 11:59 PM, timezone unstated; plan in Asia/Colombo.
- [ ] Finish report: maximum five pages excluding references, all six sections, 2–4 KPIs, actual findings, feasibility and disclosures.
- [ ] Disclose fictional data, browser-local accounts/state, rule-based matching/illustrative routes, English-only scope and deliberate leaderboard omission. No backend/live coordination or measured community impact is claimed.
- [ ] Record narrated working-prototype video of up to five minutes with journey, exception, actual findings and limitations.
- [ ] Put report, current README/public link and uploaded video in one Google Drive folder; verify Anyone with link – Viewer access.
- [ ] Submit folder link through the official portal and retain confirmation.

Current product boundaries and walkthrough are maintained in the linked specification and app README. Keep historical development details in Git history rather than recreating separate verification/phase archives.
