> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 08: Release and submission

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phase 07

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Finish the complete competition package and verify reviewer access.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [x] Run relevant generated lint/type/build checks and final normal/exception regression checks.
- [ ] Deploy the final app to Vercel with root directory `prototype/app`; verify logged-out access, phone use and nested-route refresh.
- [ ] Complete the PDF report: at most 5 pages excluding references, six required sections, 2-4 KPIs and disclosures.
- [ ] Record a narrated video of at most 5 minutes showing the actual deployed journey, exception, real findings/fixes and limitations.
- [ ] Prepare README with stable URL, no-login/demo/reset steps, simulation notice and single-browser state limitation.
- [ ] Put report, README/link and uploaded video in one Drive folder; check Anyone with the link - Viewer while signed out.
- [ ] Submit the Drive-folder link through the official portal before the confirmed deadline; retain confirmation.

## Acceptance and verification

- [ ] public access and submission are verified. A successful deployment alone does not complete this phase.
- [ ] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Production build, lint, TypeScript and automated state/browser checks passed. Local [app README](../../../app/README.md) documents launch, demo, reset, simulation and limitations. Vercel import root is prototype/app.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

No production deployment or public URL verified. Report, narrated video, Drive permissions and portal submission remain outstanding; README cannot be final until it contains a verified URL.

## Closeout

- [ ] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
