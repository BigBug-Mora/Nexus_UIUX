# Phase 07: Real testing and iteration

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; local engineering verification (13 model/account tests, seven Edge cases, lint/types/build) is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Previous applicable roadmap phases

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Record real normal and cancellation sessions for the three-role design. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-07-testing/centre-history.md) remain historical references.

## Tasks

- [ ] After implementation, run the updated browse-first normal/cancellation tasks and record food-choice, exact-quantity and reservation-versus-delivery comprehension.

- [ ] Recruit 3–5 real people per scenario; record actual roles and observation/recording permission.
- [ ] Run the complete direct normal journey and no-backup cancellation on a typical phone.
- [ ] Record unaided completion, time/errors, confusion and cutoff/receipt comprehension.
- [ ] Separate observations from product assumptions and automated engineering checks.
- [ ] Fix major findings, preserve before/after evidence and retest affected tasks.
- [ ] Calculate pre-test KPIs from actual numerator/denominator and sample sizes.
- [ ] Summarize genuine findings/fixes for report and video.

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
