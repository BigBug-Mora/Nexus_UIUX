> Historical V2 account/page-splitting revision, before removal of the receiving-partner concept. Its original checks remain evidence for that earlier build. Active follow-up: [three-role revision](../direct-handoff/phase.md).

# Prototype 2: Account journeys and focused mobile pages

Status: In progress
Owner: Codex (implementation); human review owner to assign
Depends on: Prototype 1 core journey, matching and recognition

[Main roadmap](../roadmap.md) · [Root guidance](../../../agent.md) · [Round 2 instructions](../../../round%202/agent.md) · [V2 README](../../app-v2/README.md)

## Goal and scope

User-requested second prototype on 12 December 2026. Preserve Prototype 1 at `prototype/app`; build V2 at `prototype/app-v2`. This is an intentional separate design version, not a duplicate app for each implementation phase.

Move from one role-switching dashboard to welcome / registration / sign-in, individual role dashboards, and actual Next.js task pages. Retain one connected fictional evening across demo accounts. Keep role switching/reset in a separate reviewer tool, with a no-account entry so reviewers do not need to register.

## Tasks

- [x] Add welcome, registration, demo sign-in, sign-out and session restore.
- [x] Add fictional account shortcuts and no-registration guest entry.
- [x] Add separate donor / volunteer / partner / recipient home routes.
- [x] Split forms, offers, pickup details, receipt, queue, collection, impact and account into focused routes.
- [x] Use mobile bottom navigation and desktop sidebar; keep reviewer controls separate.
- [x] Preserve capacity, stock, matching, private allocation, collection and duplicate-reward rules.
- [x] Isolate V2 storage and preserve V1 app files.
- [x] Finish engineering verification and visual review; record results below.
- [ ] Run real-person testing and use observations to refine this version.

## Acceptance and verification

- [x] Registration, returning sign-in, logout, refresh and role gate verified.
- [x] Full journey and cancellation verified across accounts and task URLs.
- [x] Phone / desktop layouts and key pages visually reviewed.
- [x] Browser-only account and simulation limits are disclosed.

## Evidence and changed files

Implementation is in [app-v2](../../app-v2/README.md). Source is split into role components, shared shell, auth UI, typed scenario model and root context provider. Engineering checks passed: production build (including TypeScript), lint without warnings, 10 logic/account tests, and 3 Edge browser tests. The full browser suite completed in 29.2 seconds. No real-person observations or production deployment are recorded.

Browser coverage: local custom registration; invalid-password error and successful returning login; logout; refresh/session restore; role gate; complete mobile donor→volunteer→partner→recipient→partner journey; matching explanation; inspection confirmation before receipt; partial allocation; collection; impact; cancellation with no collection promise; role/task layouts at 320/390/768/1440px; native reset dialog keyboard behavior; V1/V2 storage separation.

Visually inspected [welcome mobile](welcome-mobile.png), [donor home mobile](donor-home-mobile.png), [donor home desktop](donor-home-desktop.png) and [recipient collection](recipient-collection-mobile.png). The mobile Get started action was moved above the illustration for earlier access.

## Decisions and remaining work

V2 is English-only; integrate and fluently review Sinhala/Tamil in a later inclusion pass. Accounts and role gates are frontend simulation, not production security. All accounts share one synthetic scenario in this browser, not independent real business or household data. A native mobile app is not required for the competition; responsive Next.js remains the implementation choice. The production service would need a backend and secure account authorization.

## Closeout

- [x] Engineering implementation and checks complete.
- [x] Main roadmap and linked guidance updated.
- [ ] Human validation completed separately with real participants.
