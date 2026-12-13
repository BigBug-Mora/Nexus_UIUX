> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 01: Scope and flow

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Requirements review

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Convert the brief and old proposal into a small, agreed Round 2 experience.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [x] Agree role responsibilities, screen inventory, normal story and chosen exception.
- [x] Define stock/capacity, assignment, allocation, collection and reward transitions.
- [x] Confirm the working UI direction from `round 2/ui.md` and note any deliberate changes.
- [ ] Assign team owners; recruit/schedule 3-5 real testers, aiming for all three required user perspectives.
- [x] Choose 2-4 KPIs and pre-test targets; leave unknown baselines unmeasured.
- [ ] Confirm official submission/deadline details, including the unstated timezone.

## Acceptance and verification

- [ ] the team can trace every action and result, with a test plan and clear implementation scope. No claim that sketches validate the design.
- [ ] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Scope, roles, state rules, visual direction and three pre-test KPIs are recorded in [scope and validation](../../scope-and-validation.md). The implemented complete journey is verified by browser regression.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

Team owners and real tester scheduling are not assigned. Official timezone / early-bonus details remain unconfirmed.

## Closeout

- [ ] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
