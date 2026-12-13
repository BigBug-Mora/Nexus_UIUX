# Browse-first food selection revision

**Test removal · 13 December 2026:** the user requested deleting active V2 automated test files, scripts and Playwright configuration. Prior results below are historical records. Future frontend verification uses browser interaction/visual review, responsive layouts and build checks; do not add or run test suites unless requested. Real-person usability work remains open.

Status: Engineering complete and locally verified; real-person validation and release/submission remain open.
Owner: Codex (implementation); team / real-person validation owners to assign.
Depends on: [Agreed experience](../../../round%202/browse-first-experience.md), existing three-role V2 foundation.

[Roadmap](../roadmap.md) · [Root guidance](../../../agent.md) · [Round 2 instructions](../../../round%202/agent.md) · [UI guidance](../../../round%202/ui.md) · [V2 README](../../app-v2/README.md)

## Scope

Replace generic request-first matching with text-only food cards, explicit selection/reservation and volunteer delivery tracking. No food images. Preserve V1, earlier evidence and existing local edits. The request-first single-offer flow is now historical; V2 uses three seed listings and optional donor-published listings, with one delivery per reset.

## Tasks and acceptance

- [x] Record the user decision and connect active product, UI, scope, build, roadmap and testing guidance.
- [x] Add distinct synthetic listing IDs/details, availability and selection-dependent reservation/delivery state; handle persistence compatibility without reassigning saved reservations.
- [x] Build text-only Browse home, area selection, useful filters, details and empty/unavailable states; no food images/placeholders.
- [x] Choose actual quantity, public point/window, review and reserve once; remove generic request and duplicate suggestion-acceptance gate.
- [x] Separate reservation from delivery confirmation and provide My deliveries / persistent active-delivery access.
- [x] Support donor listing-specific food/pack contents, ingredients/allergens, quantity, packaging/storage and pickup details; show available/reserved/collected/received quantities.
- [x] Show volunteer's own feasibility, agreed load/windows, Accept delivery and current-stop focus; reveal private directions after assignment.
- [x] Carry listing ID/quantity through all roles; guard duplicate actions, expired/insufficient stock, partial actual receipt, cancellation and post-pickup failure without false impact.
- [x] Retain no-registration entry, accounts, reviewer controls, privacy and no-team/leaderboard scope.
- [x] Run lint/types/build and meaningful model/browser checks for selection, normal delivery, cancellation, persistence and responsive/accessibility behaviour; record evidence.
- [ ] Run real normal/cancellation sessions under Phase 07, preserve findings and retest changes.
- [x] Update actual README walkthrough/routes and current local verification to the implemented revision.
- [ ] Complete report/video and latest deployment evidence for the implemented revision.

## Evidence and limits

See [current verification](verification.md): 13 model/account tests, seven Edge browser scenarios, lint, TypeScript and production build pass; selected screenshots were visually inspected.

Implementation on 13 December 2026. Current checks and screenshots are recorded separately from earlier direct-handoff evidence. No human usability findings or current deployment are claimed. All unchecked work stays open.
