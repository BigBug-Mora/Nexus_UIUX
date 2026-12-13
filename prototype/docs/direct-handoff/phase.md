# Three-role direct-handoff revision

Current working guidance is consolidated in the [roadmap](../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## New browse-first revision boundary

The [browse-first checklist](../browse-first/phase.md) now tracks the agreed text-only catalogue, selection/reservation and role refinements. No food images. The new revision is now implemented and locally verified in its own checklist; existing tasks below preserve earlier direct-handoff history. Follow the [current experience](../../../round%202/browse-first-experience.md) for new work.

Status: In progress (engineering complete; latest revision verified locally; redeployment and real-person validation remain open)
Owner: Codex (engineering); real-person validation owner to assign
Depends on: User-approved product decision and existing V2 account/page foundation

[Roadmap](../roadmap.md) · [Approved Round 2 decision](../../../round%202/direct-handoff-decision.md) · [Root guidance](../../../agent.md) · [V2 README](../../app-v2/README.md)

## Goal and scope

Remove receiving-partner distribution entirely from active V2. Exactly three accounts: Donor, Volunteer and Recipient. One direct run has explicit recipient quantity acceptance, finite reservation, donor handover check, volunteer pickup/arrival and recipient-confirmed receipt. Preserve V1 and earlier engineering records as historical references.

## Tasks

- [x] Record the approved decision in the Round 2 folder, including reasons, quantities, privacy, failure and validation limits.
- [x] Remove partner sign-in, registration choice, dashboard, task routes, capacity, stock queue and automatic allocation.
- [x] Rename Community member to Recipient and replace centre collection with private Delivery.
- [x] Implement the direct handoff, no-backup cancellation, explicit partial suggestion, actual partial receipt and safety/failed-delivery stop.
- [x] Award mission/points/badge/impact only after actual recipient receipt, once.
- [x] Remove community teams and leaderboards entirely on 13 December 2026, including UI, opt-in state and scoring; document the intentional brief deviation.
- [x] Accept any valid registration email domain and restore those accounts; remove the shared prototype header label.
- [x] Use a versioned direct schema and filter retired accounts without importing incompatible centre state.
- [x] Update active roadmap, phase checklists, instructions, UI/build guidance, README, scope/KPIs and real-test tasks.
- [x] Finish final build/lint/type and browser/visual verification after the final copy changes.

## Acceptance and verification

- [x] Ten logic/account tests pass for direct quantities, transition ordering, duplicate actions, suitability, failure, persistence and accounts.
- [x] Browser normal/cancellation, registration/session/retired routes, responsive layouts and legacy-state isolation checks passed (registration rerun after correcting an async-navigation test wait).
- [x] Final production build and final screenshots reflect the last UI wording.
- [x] Real testing, full inclusion and submission remain explicitly open; the 12 December public release is verified and the latest local revision awaits redeployment.

## Evidence and limitations

See [verification](verification.md). Product decision is a user-approved simplification hypothesis, not evidence from real testers. V2 is English-only; actual low-end device/network, fluent translations and comprehensive accessibility checks remain open. The 12 December [public deployment](https://food-relay-nexus-v2.vercel.app) was verified anonymously; it predates the team-feature removal. The 13 December team-free revision is verified locally and still awaits deployment. Also, there is no real backend/authentication or cross-device coordination. After-pickup failures and unreceived remainder handling are deliberately unresolved, with no false impact or stock return.

## Closeout

- [x] Engineering revision and final checks complete.
- [x] Main roadmap and linked guidance updated.
- [ ] Real-person scenarios completed separately under Phase 07.

- [ ] Deploy and anonymously verify the latest revision (team removal, unrestricted email domains and header-label removal); the earlier deployment evidence is not proof of this update.

- [x] Apply submission wording cleanup, footer Reviewer tools, always-visible no-registration role choices and concise account/task copy.
- [ ] Verify the latest polished revision on the newly imported Vercel project before submission.
