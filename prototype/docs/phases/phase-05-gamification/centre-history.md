> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 05: Gamification and impact

Status: Complete
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phases 03-04

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Connect required participation features to meaningful confirmed events.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [x] Mission progresses only on distinct partner-confirmed handoffs.
- [x] Points are credited once per eligible completed run; badge criteria are visible and functional.
- [x] Opt-in fictional team standings use a stated fair/capped scoring rule.
- [x] Impact distinguishes accepted packs, collected packs and handoffs; seeded history is labelled.
- [x] Cancelling, rejecting or stopping for safety earns no false success increment and no penalty for safe refusal.
- [x] Verify all five elements update consistently and do not invent real-world impact conversions.

## Acceptance and verification

- [x] missions, points, badges, leaderboard and impact tracking all work and have an explained purpose.
- [x] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Mission, 20 points once per partner-confirmed run, earned badge, opt-in team standings and separate accepted/collected/handoff counters are implemented. Browser walkthrough verified earned badge after receipt and recorded collection. Duplicate/rejected/cancelled actions are covered by model tests.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

Single-run evening mission. Other teams are explicitly fictional comparison data. No real-world meal/carbon conversion.

## Closeout

- [x] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
