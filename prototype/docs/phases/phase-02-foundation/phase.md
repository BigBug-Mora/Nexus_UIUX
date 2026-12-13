# Phase 02: App foundation and UI

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; current engineering evidence is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: Complete for browse-first engineering scope; real-person validation and release tracked separately.
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Previous applicable roadmap phases

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Provide the responsive, persistent V2 shell and local demo accounts. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-02-foundation/centre-history.md) remain historical references.

## Tasks

- [x] Implement listing-specific persisted selection/reservation state and revised role navigation; check refresh/reset/account compatibility for the new schema.

- [x] Maintain the Next.js/TypeScript app and lockfile at prototype/app-v2.
- [x] Provide exactly three demo account choices, registration/sign-in and role/task routes.
- [x] Accept any valid email domain for registration and restored accounts; remove the “FICTIONAL PROTOTYPE · V2” header label (13 December user decision).
- [x] Keep no-registration reviewer entry and separate reset/account-switch controls.
- [x] Share typed state above all role pages and restore it after hydration.
- [x] Use the versioned direct-handoff key; ignore incompatible centre scenarios and retired partner accounts.
- [x] Verify navigation, session/refresh persistence, reset and responsive layouts.
- [x] Establish public Vercel access using prototype/app-v2 as the project root.

## Acceptance and verification

- [x] Earlier baseline exit criteria and relevant engineering checks complete.
- [x] Remaining human work and implementation limits are identified.
- [x] Current decision, roadmap and phase tasks agree.

## Evidence and changed files

Current browse-first engineering evidence: [verification](../../browse-first/verification.md), 13 model/account tests and seven Edge scenarios, lint/types/build. Earlier evidence below is historical.

12 December 2026: [production site](https://food-relay-nexus-v2.vercel.app) is Ready on Vercel. Anonymous HTTP returned 200; all three hosted Edge browser tests passed, including complete direct journey, cancellation, custom sign-in/session, nested-route reload and responsive pages. CLI source root is prototype/app-v2; remote Root Directory is .

Current implementation: [V2 README](../../../app-v2/README.md). See [direct-handoff verification](../../direct-handoff/verification.md) for actual checks and dates. Earlier centre-based engineering results are retained in the historical record and do not substitute for testing the revised flow.

## Decisions, limitations and remaining work

Exactly three roles. No receiving-partner capacity, central stock queue or coordinator allocation. The 12 December public release is verified; deployment of the locally verified 13 December team-free revision remains open; real-person testing, full language/accessibility checks and submission remain open. Review unchecked tasks above.

## Closeout

- [x] Earlier direct-handoff baseline tasks and exit criteria complete.
- [x] Linked browse-first engineering revision and its new model/browser checks complete; see current verification.
- [x] Main roadmap reflects the current scope.
- [x] Related guidance updated for the approved three-role decision.
