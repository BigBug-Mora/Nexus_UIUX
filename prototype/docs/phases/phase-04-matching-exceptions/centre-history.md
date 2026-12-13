> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 04: Matching and exceptions

Status: Complete
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phase 03

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Make the simulated decision logic understandable, responsive to inputs and safe to decline.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [x] Check listing completeness/category, partner capacity, vehicle/load fit and time windows.
- [x] Rank feasible candidates with the documented heuristic and explain the ETA/buffer and uncertainty.
- [x] Provide eligible and ineligible examples; demonstrate recalculation after input/scenario changes.
- [x] Label matching/route estimates simulated and keep human review responsible for suitability.
- [x] Implement pre-pickup cancellation, released capacity, no-feasible-backup closure and clear donor/recipient updates.
- [x] Verify rejected/incomplete batches cannot promise stock or produce success credit.
- [x] Check invariant calculations and repeated-action behavior with focused verification.

## Acceptance and verification

- [x] a reviewer can explain why the suggestion fits and follow an exception to a coherent closed state.
- [x] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Deterministic matching checks labels, category, receiving capacity, vehicle load and both windows. Candidate explanations include rejected bicycle and recalculation from preferences. Model tests exercise capacity/category/load/cutoff/late changes. Browser cancellation closes the pickup, releases reservations and leaves requests unconfirmed.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

Matching uses fictional estimates. Cancelled-run scenario assumes no replacement can reach pickup before 17:55. Unsafe/incomplete listings are blocked by validation rather than published to a separate review queue.

## Closeout

- [x] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
