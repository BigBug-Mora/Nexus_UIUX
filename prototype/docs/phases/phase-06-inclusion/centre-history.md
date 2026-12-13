> Historical centre-based phase record. Superseded by [current phase](phase.md) and the [direct-handoff decision](../../../../round%202/direct-handoff-decision.md). Do not apply the old architecture to V2.

# Phase 06: Inclusion and UI refinement

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Phases 02-05

[Main roadmap](../../roadmap.md) | [Root agent guidance](../../../../agent.md) | [Round 2 instructions](../../../../round%202/agent.md)

[Requirements](../../../../round%202/brief-extracted.md) | [Detailed guide](../../../../round%202/step-by-step-guide.md) | [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Refine the existing core flow rather than adding an unrelated accessibility settings screen.

All app implementation belongs in `prototype/app/` at the repository root. This folder holds phase documentation and supporting anonymised evidence, not a separate app.

## Tasks

- [ ] Core English/Sinhala/Tamil labels and critical messages switch correctly; record fluent-review status.
- [ ] Check labels, keyboard/focus, errors, dialogs, contrast, touch areas and enlarged/translated text.
- [x] Replace preview-only fixed phone scaling/clipping with responsive scrolling layouts.
- [x] Keep route essentials in text, assets lightweight and important status timestamps visible.
- [x] Implement partner-assisted phone/in-person requests using the same stock rules.
- [x] Verify private recipient details, respectful partial-allocation copy and clear decline/help options.
- [ ] Record actual low-device/slow-network checks and any limited connectivity simulation honestly.

## Acceptance and verification

- [x] the implemented screens visibly support inclusion and dignity; disclose incomplete translations or untested device claims.
- [x] Relevant behavior has been verified and actual results are recorded below.
- [x] Remaining limitations and unverified assumptions are documented.

## Evidence and changed files

12 December 2026, Asia/Colombo. Responsive checks passed all five role views at 320, 390, 768 and 1440 pixels. Browser verified Sinhala/Tamil navigation, reset-dialog initial focus, Shift+Tab trapping and Escape. Captured [desktop donor](donor-desktop.png), [mobile donor](donor-mobile.png), [volunteer route](volunteer-desktop.png) were visually inspected. Assisted requests obey identical stock rules.

Shared verification: `npm run build`, `npm run typecheck`, `npm run lint`, eight state tests and two Edge browser tests passed. See [implementation verification](../../verification.md) for commands and scope.

## Decisions, limitations and remaining work

Translations cover core navigation/actions and pending/unavailable messages; detailed English content remains. Fluent review, complete accessibility audit, text enlargement, actual low-end phones and slow-network checks remain open. Screenshots are engineering evidence, not real-person testing.

## Closeout

- [ ] All required tasks and acceptance criteria are complete.
- [x] Matching phase/task status is updated in the main roadmap.
- [x] Related agent, guide or UI documentation is updated if behavior, paths or scope changed.
