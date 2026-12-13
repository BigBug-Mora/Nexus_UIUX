> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 03: Complete core journey

Status: Complete
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phase 02

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Build the working experience from donor listing to recipient collection before expanding features.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [x] Partner sets receiving window, categories and capacity; donor creates a validated offer.
- [x] Volunteer reviews both stops/load/windows and accepts one assignment, reserving capacity once.
- [x] Pickup confirmation changes run state; partner receipt records the actual accepted quantity.
- [x] Recipient request stays pending until stock is confirmed; partner allocates a partial quantity with a stated policy.
- [x] Recipient sees confirmed details privately and can accept or decline; partner records collection.
- [x] Donor/volunteer/recipient feedback reflects the same records and timestamps.
- [x] Verify no over-allocation, negative counts, duplicate assignments or premature stock confirmation.

## Acceptance and verification

- [x] the normal story works continuously across roles, including recipient collection; a set of individually clickable screens is insufficient.
- [x] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Browser test completed donor listing → volunteer acceptance/pickup → partner receipt → 3-of-4 allocation → recipient acceptance → partner collection → impact. Eight model tests cover finite stock, partial receipt, decline, assisted requests and duplicate-action invariants. Feedback actions are fictional records, not usability findings.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

One fictional batch per reset, max eight requests. No second allocation pass. Role views share local browser state, not authentication or a backend.

## Closeout

- [x] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
