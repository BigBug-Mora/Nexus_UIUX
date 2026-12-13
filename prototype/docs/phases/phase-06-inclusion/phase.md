# Phase 06: Inclusion and UI refinement

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; local engineering verification (13 model/account tests, seven Edge cases, lint/types/build) is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Previous applicable roadmap phases

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Make the direct flow clear, private and usable on phones. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-06-inclusion/centre-history.md) remain historical references.

## Tasks

- [ ] Check text-only food cards, units/allergen messages, labelled revised navigation, enlarged text and reservation/delivery status comprehension; no image placeholders.

- [ ] Integrate English/Sinhala/Tamil critical labels and messages in V2 and obtain fluent review.
- [ ] Complete keyboard, screen-reader, contrast, error and enlarged-text checks.
- [x] Verify responsive layouts across the current role/task pages at 320/390/768/1440px.
- [x] Keep lightweight illustrative routes with text equivalents and relevant update times and estimated arrival labels.
- [x] Allow a trusted person to assist through the same recipient request form; no fourth account.
- [x] Keep the exact fictional public point private to the recipient and assigned volunteer; no home addresses.
- [x] Make partial suggestions, explicit acceptance, safe decline, unsuccessful delivery and help understandable.
- [x] Apply the user-approved submission copy cleanup; centralize reviewer information and controls, retain safety/status guidance, and remove the top reviewer bar.
- [x] Show Donor, Volunteer and Recipient directly under Explore without signing up, without a dropdown.
- [ ] Record actual low-end-device and slow-network checks without claiming offline support.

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
