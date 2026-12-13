> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 07: Real testing and iteration

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phases 03-06

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Test normal and cancellation/no-backup scenarios with 3-5 real people per scenario; the same participants may do both.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [ ] Obtain observation/recording permission; use anonymous IDs and record actual participant roles.
- [ ] Run neutral tasks on a typical phone, covering the complete journey and exception separately.
- [ ] Record task, completion, errors/time, confusion and observed results per participant/scenario.
- [ ] Separate actual observations from assumptions and synthetic walkthrough outputs.
- [ ] Fix major issues and preserve before/after evidence; retest affected tasks.
- [ ] Calculate the chosen usability KPIs with sample sizes, honest baselines and remaining limits.
- [ ] Summarise findings/fixes for the report and video without exposing raw personal records.

## Acceptance and verification

- [ ] two recorded real-person test scenarios and documented changes exist. If recruitment is incomplete, leave the task open rather than manufacturing results.
- [ ] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Prepared neutral normal/cancellation tasks, consent and anonymous observation fields in [test-session-sheet.md](test-session-sheet.md). Proposed KPI definitions are in [scope and validation](../../scope-and-validation.md).

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

No people recruited, sessions run, observations recorded or retests conducted. Engineering/browser tests do not satisfy competition usability requirements.

## Closeout

- [ ] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
