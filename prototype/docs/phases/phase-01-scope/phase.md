# Phase 01: Scope and flow

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; local engineering verification (13 model/account tests, seven Edge cases, lint/types/build) is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Requirements and approved product decision

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Agree the three-role direct-delivery scope, owners and validation plan. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-01-scope/centre-history.md) remain historical references.

## Tasks

- [ ] Confirmed catalogue/reservation scope is recorded in the browse-first specification; validate the hypothesis with real people before claiming an improvement.

- [x] Confirm Donor, Volunteer and Recipient responsibilities and focused V2 pages.
- [x] Define recipient acceptance, finite reservation, donor handover, pickup, arrival and actual receipt transitions.
- [x] Record the removal of receiving-partner distribution and retain the cream/olive/lime/teal UI.
- [ ] Assign team owners and recruit/schedule 3–5 real people per scenario.
- [x] Choose three pre-test KPIs with unmeasured baselines.
- [ ] Confirm official deadline timezone and early-submission terms.

## Acceptance and verification

- [ ] Required phase exit criteria and relevant engineering checks complete.
- [x] Remaining human work and implementation limits are identified.
- [x] Current decision, roadmap and phase tasks agree.

## Evidence and changed files

Current implementation: [V2 README](../../../app-v2/README.md). See [direct-handoff verification](../../direct-handoff/verification.md) for actual checks and dates. Earlier centre-based engineering results are retained in the historical record and do not substitute for testing the revised flow.

## Decisions, limitations and remaining work

Exactly three roles. No receiving-partner capacity, central stock queue or coordinator allocation. The 12 December public release is verified; the 13 December team-free revision is verified locally and still awaits deployment. Real-person testing, full language/accessibility checks and submission remain open. Review unchecked tasks above.

## Closeout

- [ ] All required tasks and exit criteria complete.
- [x] Main roadmap reflects the current scope.
- [x] Related guidance updated for the approved three-role decision.
