> Historical centre-based design. Superseded by the [three-role decision](../../round%202/direct-handoff-decision.md). Keep as prior planning/evidence, not current instructions.

# Round 2 prototype roadmap

**This is the major guidance document for building and tracking the Food Relay prototype.** Read [Round 2 agent instructions](../../round%202/agent.md), [requirements](../../round%202/brief-extracted.md), [detailed steps](../../round%202/step-by-step-guide.md) and [UI guidance](../../round%202/ui.md) before starting a phase.

**User-requested second prototype:** [app-v2](../app-v2/README.md) adds mobile-first onboarding, demo sign-in/registration, distinct role dashboards and focused task routes. [V2 revision checklist and evidence](v2/phase.md). The original app remains for comparison; phase evidence below is historical V1 evidence unless explicitly linked to V2.

Current status (12 December 2026): working Next.js prototype implemented and locally verified. Phases 03–05 are complete. Phase 01 has scope/KPIs but needs team recruitment/official confirmation; Phase 02 needs early public deployment; Phase 06 has responsive and draft-language support but needs further inclusion checks. Phase 07 has a test kit only; Phase 08 has local checks and README preparation only. No real usability sessions, public deployment or submission are claimed. See [verification](verification.md) and [scope](scope-and-validation.md).

## Folder and progress conventions

- Prototype workspace: **`prototype/`**.
- Preferred Next.js app: [prototype/app-v2/](../app-v2/README.md). The user explicitly requested this second version; [prototype/app/](../app/README.md) remains the first prototype. Do not create app copies per phase or use `project/prototype/`.
- Main plan: this file, `prototype/docs/roadmap.md`.
- Phase docs: `prototype/docs/phases/<phase-folder>/phase.md`. All eight dedicated phase folders and checklists now exist; use the links below.
- Phase folders are for the phase plan and supporting anonymised evidence, not separate application copies. App source stays shared.
- Each phase is linked below to its own `phase.md`, which links back to this roadmap and project guidance.
- Each phase file must have task and acceptance checkboxes using the template below. Mark tasks only when actually complete, with verification/evidence. Update both the phase file and this roadmap after meaningful work.

## Product outcome and fixed demo story

A reviewer can list 12 sealed bread packs, see a feasible suggested run, accept and collect it, confirm partner receipt, allocate 3 of a household's requested 4 packs, record collection and see honest impact/reward updates. Receiving capacity starts at 20; reservation leaves 8 free. Suggested pickup is 17:45 within 17:35-17:55, arrival is 18:03 before the partner closes at 18:20. These are fictional demo inputs, not real service commitments.

Use one simulated evening and browser-persisted state shared across donor, volunteer, partner and recipient views. No real backend or model API. Main exception: pre-pickup cancellation with no feasible backup. Normal and failure paths must agree with stock, assignments, recipient messages and rewards.

## Phase overview

| Complete | Phase | Dedicated phase checklist under `docs/phases/` | Depends on | Exit result |
| --- | --- | --- | --- | --- |
| [ ] | 01 Scope and flow | [phase-01-scope/](phases/phase-01-scope/phase.md) | Requirements review | Agreed screens, rules and test recruitment plan. |
| [ ] | 02 App foundation and UI | [phase-02-foundation/](phases/phase-02-foundation/phase.md) | 01 | Responsive Next.js shell, shared components and persistent demo state. |
| [x] | 03 Complete core journey | [phase-03-core-journey/](phases/phase-03-core-journey/phase.md) | 02 | One donation reaches recipient collection and feedback. |
| [x] | 04 Matching and exceptions | [phase-04-matching-exceptions/](phases/phase-04-matching-exceptions/phase.md) | 03 | Explainable matching reacts to inputs; failure resolves coherently. |
| [x] | 05 Gamification and impact | [phase-05-gamification/](phases/phase-05-gamification/phase.md) | 03-04 | All five required elements update from verified demo events. |
| [ ] | 06 Inclusion and UI refinement | [phase-06-inclusion/](phases/phase-06-inclusion/phase.md) | 02-05 | Core experience usable across language, access and device constraints. |
| [ ] | 07 Real testing and iteration | [phase-07-testing/](phases/phase-07-testing/phase.md) | 03-06 | Two recorded real-person scenarios, fixes and retests. |
| [ ] | 08 Release and submission | [phase-08-release-submission/](phases/phase-08-release-submission/phase.md) | 07 | Public app, report/video/README and confirmed folder submission. |

For interactive Markdown task controls, use the task lists under each phase; the overview is a summary. Foundations for inclusion, tester scheduling and public deployment start early even though final acceptance is recorded later.

## Phase 01: Scope and flow

Convert the brief and old proposal into a small, agreed Round 2 experience. [Phase checklist](phases/phase-01-scope/phase.md).

- [x] Agree role responsibilities, screen inventory, normal story and chosen exception.
- [x] Define stock/capacity, assignment, allocation, collection and reward transitions.
- [x] Confirm the working UI direction from `round 2/ui.md` and note any deliberate changes.
- [ ] Assign team owners; recruit/schedule 3-5 real testers, aiming for all three required user perspectives.
- [x] Choose 2-4 KPIs and pre-test targets; leave unknown baselines unmeasured.
- [ ] Confirm official submission/deadline details, including the unstated timezone.

**Exit:** the team can trace every action and result, with a test plan and clear implementation scope. No claim that sketches validate the design.

## Phase 02: App foundation and UI

Create the single Next.js/TypeScript app at `prototype/app/`. Implement shared UI and demo-state infrastructure before separate dashboards. [Phase checklist](phases/phase-02-foundation/phase.md).

- [x] Scaffold the app with App Router, styling and the project's generated tooling; save lockfile.
- [x] Implement cream/olive/lime/teal tokens, typography, form controls, panels and responsive shell.
- [x] Add labelled demo role switching, scenario controls, reset and fixed demo clock.
- [x] Create synthetic records, typed state transitions and derived quantities in shared root client state (single-page role views).
- [x] Persist versioned state safely after client hydration; handle invalid/stale saved data.
- [x] Verify role navigation/refresh/reset and basic phone/keyboard operation.
- [ ] Establish an early Vercel deployment for link and mobile checks; final release belongs to Phase 08.

**Exit:** every role opens against the same scenario, with reliable persistence and a usable visual foundation. No production backend or account wall.

## Phase 03: Complete core journey

Build the working experience from donor listing to recipient collection before expanding features. [Phase checklist](phases/phase-03-core-journey/phase.md).

- [x] Partner sets receiving window, categories and capacity; donor creates a validated offer.
- [x] Volunteer reviews both stops/load/windows and accepts one assignment, reserving capacity once.
- [x] Pickup confirmation changes run state; partner receipt records the actual accepted quantity.
- [x] Recipient request stays pending until stock is confirmed; partner allocates a partial quantity with a stated policy.
- [x] Recipient sees confirmed details privately and can accept or decline; partner records collection.
- [x] Donor/volunteer/recipient feedback reflects the same records and timestamps.
- [x] Verify no over-allocation, negative counts, duplicate assignments or premature stock confirmation.

**Exit:** the normal story works continuously across roles, including recipient collection; a set of individually clickable screens is insufficient.

## Phase 04: Matching and exceptions

Make the simulated decision logic understandable, responsive to inputs and safe to decline. [Phase checklist](phases/phase-04-matching-exceptions/phase.md).

- [x] Check listing completeness/category, partner capacity, vehicle/load fit and time windows.
- [x] Rank feasible candidates with the documented heuristic and explain the ETA/buffer and uncertainty.
- [x] Provide eligible and ineligible examples; demonstrate recalculation after input/scenario changes.
- [x] Label matching/route estimates simulated and keep human review responsible for suitability.
- [x] Implement pre-pickup cancellation, released capacity, no-feasible-backup closure and clear donor/recipient updates.
- [x] Verify rejected/incomplete batches cannot promise stock or produce success credit.
- [x] Check invariant calculations and repeated-action behavior with focused verification.

**Exit:** a reviewer can explain why the suggestion fits and follow an exception to a coherent closed state.

## Phase 05: Gamification and impact

Connect required participation features to meaningful confirmed events. [Phase checklist](phases/phase-05-gamification/phase.md).

- [x] Mission progresses only on distinct partner-confirmed handoffs.
- [x] Points are credited once per eligible completed run; badge criteria are visible and functional.
- [x] Opt-in fictional team standings use a stated fair/capped scoring rule.
- [x] Impact distinguishes accepted packs, collected packs and handoffs; seeded history is labelled.
- [x] Cancelling, rejecting or stopping for safety earns no false success increment and no penalty for safe refusal.
- [x] Verify all five elements update consistently and do not invent real-world impact conversions.

**Exit:** missions, points, badges, leaderboard and impact tracking all work and have an explained purpose.

## Phase 06: Inclusion and UI refinement

Refine the existing core flow rather than adding an unrelated accessibility settings screen. [Phase checklist](phases/phase-06-inclusion/phase.md).

- [ ] Core English/Sinhala/Tamil labels and critical messages switch correctly; record fluent-review status.
- [ ] Check labels, keyboard/focus, errors, dialogs, contrast, touch areas and enlarged/translated text.
- [x] Replace preview-only fixed phone scaling/clipping with responsive scrolling layouts.
- [x] Keep route essentials in text, assets lightweight and important status timestamps visible.
- [x] Implement partner-assisted phone/in-person requests using the same stock rules.
- [x] Verify private recipient details, respectful partial-allocation copy and clear decline/help options.
- [ ] Record actual low-device/slow-network checks and any limited connectivity simulation honestly.

**Exit:** the implemented screens visibly support inclusion and dignity; disclose incomplete translations or untested device claims.

## Phase 07: Real testing and iteration

Test normal and cancellation/no-backup scenarios with 3-5 real people per scenario; the same participants may do both. [Phase checklist](phases/phase-07-testing/phase.md).

- [ ] Obtain observation/recording permission; use anonymous IDs and record actual participant roles.
- [ ] Run neutral tasks on a typical phone, covering the complete journey and exception separately.
- [ ] Record task, completion, errors/time, confusion and observed results per participant/scenario.
- [ ] Separate actual observations from assumptions and synthetic walkthrough outputs.
- [ ] Fix major issues and preserve before/after evidence; retest affected tasks.
- [ ] Calculate the chosen usability KPIs with sample sizes, honest baselines and remaining limits.
- [ ] Summarise findings/fixes for the report and video without exposing raw personal records.

**Exit:** two recorded real-person test scenarios and documented changes exist. If recruitment is incomplete, leave the task open rather than manufacturing results.

## Phase 08: Release and submission

Finish the complete competition package and verify reviewer access. [Phase checklist](phases/phase-08-release-submission/phase.md).

- [x] Run relevant generated lint/type/build checks and final normal/exception regression checks.
- [ ] Deploy the final app to Vercel with root directory `prototype/app`; verify logged-out access, phone use and nested-route refresh.
- [ ] Complete the PDF report: at most 5 pages excluding references, six required sections, 2-4 KPIs and disclosures.
- [ ] Record a narrated video of at most 5 minutes showing the actual deployed journey, exception, real findings/fixes and limitations.
- [ ] Prepare README with stable URL, no-login/demo/reset steps, simulation notice and single-browser state limitation.
- [ ] Put report, README/link and uploaded video in one Drive folder; check Anyone with the link - Viewer while signed out.
- [ ] Submit the Drive-folder link through the official portal before the confirmed deadline; retain confirmation.

**Exit:** public access and submission are verified. A successful deployment alone does not complete this phase.

## Template for maintaining or adding phase.md files

All eight phase checklists already exist. Use this template when expanding them or adding an agreed new phase. Keep roadmap and phase tasks aligned; document scope changes in both places.

```markdown
# Phase NN: Title

Status: Not started | In progress | Blocked | Complete
Owner: To assign
Depends on: Previous phase(s)

[Main roadmap](../../roadmap.md)
[Round 2 instructions](../../../../round%202/agent.md)
[Requirements](../../../../round%202/brief-extracted.md)
[UI guidance](../../../../round%202/ui.md)

## Goal and scope
Briefly describe the user-visible result and this phase's boundaries.

## Tasks
- [ ] Specific implementation/documentation task.
- [ ] Specific integration task.

## Acceptance and verification
- [ ] User-visible acceptance criterion verified.
- [ ] Relevant state/accessibility/error behavior verified.
- [ ] Actual checks and results recorded below.

## Evidence and changed files
Link the implementation files, anonymised observations or screenshots.
Record commands/manual checks, results and date. Do not invent evidence.

## Decisions, limitations and remaining work
Explain changed scope, blockers and unverified assumptions.

## Closeout
- [ ] Required tasks and acceptance criteria complete.
- [ ] Main roadmap updated with matching task/phase status.
- [ ] Related guidance updated if paths, behavior or design changed.
```

## Delivery priorities and timing

The brief's deadline is **14 December 2026 at 11:59 PM**, timezone unstated. Plan in Asia/Colombo and confirm official timing. On 12 December prioritise Phases 01-03 and tester scheduling; on 13 December finish Phases 04-06 and begin real tests; on 14 December finish iteration and package/submit early. These are planning targets, not completed milestones.

If time is limited, reduce animation, extra catchments, decorative screens and live integrations first. Preserve the complete journey, working matching, five gamification elements, visible inclusion, two genuine test scenarios and full submission package.
