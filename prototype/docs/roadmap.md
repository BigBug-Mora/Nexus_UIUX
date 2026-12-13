# Round 2 prototype roadmap

## Next required revision: browse-first selection · 13 December 2026

The [agreed experience](../../round%202/browse-first-experience.md) supersedes the original proposal and generic request-first/suggested-quantity flow. Recipients browse **text-only available-food cards, no images**, review food, choose quantity/public point/window, reserve, then track volunteer delivery and confirm receipt. Target role navigation and donor/volunteer refinements are specified there.

**Current work:** the [browse-first revision](browse-first/phase.md) is implemented and locally verified (13 model/account tests, seven Edge browser cases, lint, TypeScript and build); real-person sessions and final release remain open. Phase 02–05 completion below refers to the earlier direct-handoff baseline, not the newly agreed experience. Earlier observations and passing checks remain historical evidence for that version.

- [x] Document the new experience, precedence and no-image decision.
- [x] Implement distinct catalogue choices, selection-dependent state, one-step reservation and delivery navigation.
- [x] Refine donor listing management and volunteer delivery workspace; preserve privacy/quantity/receipt rules.
- [x] Verify model, browser, responsive/basic keyboard and persistence behaviour for the new flow; comprehensive inclusion checks remain Phase 06 work.
- [ ] Conduct real normal/cancellation sessions and retest findings; update report/video/README to actual results.
- [ ] Deploy and anonymously verify the implemented revision; do not reuse earlier hosting evidence as proof.

This is the main implementation plan. Follow the [Round 2 instructions](../../round%202/agent.md), [approved direct-handoff decision](../../round%202/direct-handoff-decision.md), [build guide](../../round%202/step-by-step-guide.md) and [UI guidance](../../round%202/ui.md).

Current app: [prototype/app-v2](../app-v2/README.md). It has welcome/demo registration/sign-in, three role dashboards and focused task routes. Preserve [V1](../app/README.md) as the centre-based historical reference. This second version was explicitly requested by the user; do not create separate app copies for each phase.

## Current submission wording

Use product-focused account and delivery copy. Repeated prototype disclosures belong in Reviewer tools (/demo) and submission documentation. Remove the top reviewer bar; use footer access. Keep no-registration exploration, reset/role switching, food checks, quantities and recipient-confirmed receipt. The [approved copy decision](../../round%202/direct-handoff-decision.md) supersedes earlier header/disclosure placement. Latest browse-first hosting verification remains open; Git publication is tracked separately from deployment. The user deleted the old Vercel project and began a new Git import; earlier deployment records are historical.

## Implemented baseline decision and fixed story (superseded recipient entry)

Exactly **Donor → Volunteer → Recipient**. The recipient accepts the actual suggested quantity before reservation and volunteer assignment. Donor confirms the pickup check, volunteer confirms collection/arrival, and recipient checks and confirms actual receipt. No receiving partner, centre capacity, distribution queue or automatic allocation.

Default fictional story: 12 offered, 4 requested, 4 explicitly accepted and reserved, 8 remain outside this run. Pickup 17:45 within 17:35–17:55; arrival 18:03 within recipient window 17:50–18:20. Only after recipient receipt: 4 packs received, one handoff, 20 care points and earned badge. Smaller offers require explicit partial acceptance. Cancellation at 17:55 releases reservation and closes with no backup, delivery promise or points. After-pickup failure never automatically returns carried food to available donor quantity.

## Current scope revision · 13 December 2026

Community teams and leaderboards are removed entirely by explicit user request. Keep missions, points, badges and impact. This intentionally departs from the brief’s leaderboard requirement; report it honestly. The removal is local until a new deployment is verified. See [current verification](direct-handoff/verification.md).

The same local revision also accepts any valid email domain for registration/restoration and removes the “FICTIONAL PROTOTYPE · V2” header label with Reviewer tools in the footer.

## Status and evidence

Browse-first local engineering checks pass: **13 model/account tests, seven Edge browser cases, production build, TypeScript and lint**. See [current verification](browse-first/verification.md) and [revision checklist](browse-first/phase.md). Phases 02–05 cover the implemented engineering scope; complete human inclusion/testing and release remain separate. Earlier [direct-handoff evidence](direct-handoff/verification.md) and public checks describe historical versions.

The old Vercel project was deleted and the new Git import needs current deployment/access verification. No real-person sessions, fluent translations, comprehensive accessibility audit, report/video completion or competition submission are claimed.

| Complete | Phase | Dedicated checklist | Dependency |
| --- | --- | --- | --- |
| [ ] | 01 Scope and flow | [phase-01-scope](phases/phase-01-scope/phase.md) | Requirements / decision |
| [x] | 02 App foundation and UI (browse-first engineering verified) | [phase-02-foundation](phases/phase-02-foundation/phase.md) | Previous applicable phases |
| [x] | 03 Complete core journey (browse-first engineering verified) | [phase-03-core-journey](phases/phase-03-core-journey/phase.md) | Previous applicable phases |
| [x] | 04 Matching and exceptions (browse-first engineering verified) | [phase-04-matching-exceptions](phases/phase-04-matching-exceptions/phase.md) | Previous applicable phases |
| [x] | 05 Gamification and impact | [phase-05-gamification](phases/phase-05-gamification/phase.md) | Previous applicable phases |
| [ ] | 06 Inclusion and UI refinement | [phase-06-inclusion](phases/phase-06-inclusion/phase.md) | Previous applicable phases |
| [ ] | 07 Real testing and iteration | [phase-07-testing](phases/phase-07-testing/phase.md) | Previous applicable phases |
| [ ] | 08 Release and submission | [phase-08-release-submission](phases/phase-08-release-submission/phase.md) | Previous applicable phases |

## Phase tasks

Keep these synchronized with the linked phase files. Mark a whole phase complete only when its required tasks and exit checks pass. Recruitment, inclusion and public deployment preparation should begin early.

### Phase 01: Scope and flow

Agree the three-role direct-delivery scope, owners and validation plan. [Detailed checklist](phases/phase-01-scope/phase.md).

- [x] Confirm Donor, Volunteer and Recipient responsibilities and focused V2 pages.
- [x] Define recipient acceptance, finite reservation, donor handover, pickup, arrival and actual receipt transitions.
- [x] Record the removal of receiving-partner distribution and retain the cream/olive/lime/teal UI.
- [ ] Assign team owners and recruit/schedule 3–5 real people per scenario.
- [x] Choose three pre-test KPIs with unmeasured baselines.
- [ ] Confirm official deadline timezone and early-submission terms.

### Phase 02: App foundation and UI

Provide the responsive, persistent V2 shell and local demo accounts. [Detailed checklist](phases/phase-02-foundation/phase.md).

- [x] Maintain the Next.js/TypeScript app and lockfile at prototype/app-v2.
- [x] Provide exactly three demo account choices, registration/sign-in and role/task routes.
- [x] Accept any valid email domain for registration and restored accounts; remove the “FICTIONAL PROTOTYPE · V2” header label (13 December user decision).
- [x] Keep no-registration reviewer entry and separate reset/account-switch controls.
- [x] Share typed state above all role pages and restore it after hydration.
- [x] Use the versioned direct-handoff key; ignore incompatible centre scenarios and retired partner accounts.
- [x] Verify navigation, session/refresh persistence, reset and responsive layouts.
- [x] Establish public Vercel access using prototype/app-v2 as the project root.

### Phase 03: Complete core journey

Complete one direct handoff with recipient-controlled receipt. [Detailed checklist](phases/phase-03-core-journey/phase.md).

- [x] Donor publishes a validated sealed-food offer and recipient saves quantity/suitability.
- [x] Recipient reviews and explicitly accepts the actual suggestion, reserving only that quantity once.
- [x] Volunteer reviews donor/recipient windows and accepts a feasible run.
- [x] Donor checks agreed quantity and labels; volunteer separately confirms pickup.
- [x] Volunteer records arrival without awarding completion credit.
- [x] Recipient checks and confirms the actual received quantity, with partial and unsuitable-food outcomes.
- [x] Verify finite quantities, no premature receipt, duplicate guards and role feedback.

### Phase 04: Matching and exceptions

Explain and recalculate direct matching, then close failure coherently. [Detailed checklist](phases/phase-04-matching-exceptions/phase.md).

- [x] Check listing details, recipient suitability, agreed load, carrier fit and both time windows.
- [x] Rank feasible candidates by receiving buffer and explain unavailable examples with fictional estimates.
- [x] Recalculate after request quantity/suitability or demo scenario input changes.
- [x] Disclose simulation and keep human food checks with donor, volunteer and recipient.
- [x] Close the 17:55 cancellation with no feasible backup, release reservation and tell recipient not to travel.
- [x] Handle safety stop/unreachable recipient without false receipt, stock return or points.
- [x] Verify partial offers/actual receipts, persisted-state validation and repeated actions.

### Phase 05: Gamification and impact

Tie all recognition to actual recipient receipt, once. [Detailed checklist](phases/phase-05-gamification/phase.md).

- [x] Complete the mission only after a positive recipient-confirmed handoff.
- [x] Credit 20 care points and the visible badge once per completed run, independent of volume/speed.
- [x] Remove community teams, leaderboard, opt-in control and team state entirely following the user decision on 13 December 2026.
- [x] Separate offered packs, actual received packs and confirmed handoffs.
- [x] Leave cancellation, safety stops, unanswered receipt and rejected delivery without success credit or refusal penalty.
- [x] Verify idempotence, partial-quantity impact and no unsupported conversions.

### Phase 06: Inclusion and UI refinement

Make the direct flow clear, private and usable on phones. [Detailed checklist](phases/phase-06-inclusion/phase.md).

- [ ] Integrate English/Sinhala/Tamil critical labels and messages in V2 and obtain fluent review.
- [ ] Complete keyboard, screen-reader, contrast, error and enlarged-text checks.
- [x] Verify responsive layouts across the current role/task pages at 320/390/768/1440px.
- [x] Keep lightweight illustrative routes with text equivalents and relevant update times and estimated arrival labels.
- [x] Allow a trusted person to assist through the same recipient request form; no fourth account.
- [x] Keep the exact fictional public point private to the recipient and assigned volunteer; no home addresses.
- [x] Make partial suggestions, explicit acceptance, safe decline, unsuccessful delivery and help understandable.
- [x] Apply the user-approved submission copy cleanup; centralize reviewer information and controls, retain safety/status guidance, and remove the top reviewer bar.
- [x] Show Donor, Volunteer and Recipient directly under Explore without signing up, without a dropdown.
- [ ] Record actual low-end-device and slow-network checks without claiming offline support.

### Phase 07: Real testing and iteration

Record real normal and cancellation sessions for the three-role design. [Detailed checklist](phases/phase-07-testing/phase.md).

- [ ] Recruit 3–5 real people per scenario; record actual roles and observation/recording permission.
- [ ] Run the complete direct normal journey and no-backup cancellation on a typical phone.
- [ ] Record unaided completion, time/errors, confusion and cutoff/receipt comprehension.
- [ ] Separate observations from product assumptions and automated engineering checks.
- [ ] Fix major findings, preserve before/after evidence and retest affected tasks.
- [ ] Calculate pre-test KPIs from actual numerator/denominator and sample sizes.
- [ ] Summarize genuine findings/fixes for report and video.

### Phase 08: Release and submission

Publish and submit the verified three-role competition entry. [Detailed checklist](phases/phase-08-release-submission/phase.md).

- [x] Pass final lint/type/build and normal/cancellation regression checks.
- [x] Deploy the 12 December prototype/app-v2 release to Vercel; verify signed-out access, phone navigation and nested-route refresh. Latest team-free revision deployment is tracked separately below.
- [ ] Complete the report: at most five pages excluding references, six sections and 2–4 honest KPIs; disclose the user-approved omission of teams/leaderboards.
- [ ] Record a narrated video under five minutes with the current direct flow, real findings and limitations.
- [x] Finalize README with verified public URL, demo/no-login entry, reset and browser-state limitations.
- [ ] Put report, README/link and video in one Drive folder; verify Anyone with link – Viewer access.
- [ ] Submit the Drive folder link through the official portal before the confirmed deadline and retain evidence.

## Delivery and remaining human work

The supplied brief states **14 December 2026, 11:59 PM**, timezone unstated. Plan in Asia/Colombo and confirm official timing / early-bonus terms. Protect the complete three-role journey, working matching, missions, points, badges and impact (leaderboards intentionally removed by user decision), inclusion, two real-person scenarios and full report/video/README package. Cut decoration and extra catchments first.

Reports/videos must describe the implemented version of the browse-first direct-delivery design once built; if it is not completed, disclose that and describe the actual request-first app. Do not depict the old partner queue or an unimplemented catalogue as current. Preserve actual observations and historical engineering evidence, with explicit version labels. Never claim recruitment, translation fluency, public access or submission from a plan alone.

## Latest hosted scenario check

12 December 2026: [full scenario audit](scenario-audit/scenario-report.md) passed on the public site, including all three roles and all recognition elements. No blocking application failure was found; no production code change or redeployment was necessary. Real-person testing remains open.

## Latest local revision · 13 December 2026

- [ ] Deploy and anonymously verify the latest revision: community teams removed, any valid email domain accepted, and product wording polished with footer reviewer access. The earlier verified deployment predates this revision.
