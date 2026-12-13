# Phase 04: Matching and exceptions

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; current engineering evidence is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: Complete for browse-first engineering scope; real-person validation and release tracked separately.
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Previous applicable roadmap phases

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Explain and recalculate direct matching, then close failure coherently. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-04-matching-exceptions/centre-history.md) remain historical references.

## Tasks

- [x] Verify listing-specific availability, suitability/load/windows, expired-stock guards, reservation versus assignment, duplicate actions, cancellation release and partial/failed receipt.

- [x] Check listing details, recipient suitability, agreed load, carrier fit and both time windows.
- [x] Rank feasible candidates by receiving buffer and explain unavailable examples with fictional estimates.
- [x] Recalculate after request quantity/suitability or demo scenario input changes.
- [x] Disclose simulation and keep human food checks with donor, volunteer and recipient.
- [x] Close the 17:55 cancellation with no feasible backup, release reservation and tell recipient not to travel.
- [x] Handle safety stop/unreachable recipient without false receipt, stock return or points.
- [x] Verify partial offers/actual receipts, persisted-state validation and repeated actions.

## Acceptance and verification

- [x] Earlier baseline exit criteria and relevant engineering checks complete.
- [x] Remaining human work and implementation limits are identified.
- [x] Current decision, roadmap and phase tasks agree.

## Evidence and changed files

Current browse-first engineering evidence: [verification](../../browse-first/verification.md), 13 model/account tests and seven Edge scenarios, lint/types/build. Earlier evidence below is historical.

Current implementation: [V2 README](../../../app-v2/README.md). See [direct-handoff verification](../../direct-handoff/verification.md) for actual checks and dates. Earlier centre-based engineering results are retained in the historical record and do not substitute for testing the revised flow.

## Decisions, limitations and remaining work

Exactly three roles. No receiving-partner capacity, central stock queue or coordinator allocation. The 12 December public release is verified; the 13 December team-free revision is verified locally and still awaits deployment. Real-person testing, full language/accessibility checks and submission remain open. Review unchecked tasks above.

## Closeout

- [x] Earlier direct-handoff baseline tasks and exit criteria complete.
- [x] Linked browse-first engineering revision and its new model/browser checks complete; see current verification.
- [x] Main roadmap reflects the current scope.
- [x] Related guidance updated for the approved three-role decision.


Additional hosted scenario coverage: [full audit (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/scenario-audit/scenario-report.md), 12 December 2026. These are engineering checks, not real-person sessions.
