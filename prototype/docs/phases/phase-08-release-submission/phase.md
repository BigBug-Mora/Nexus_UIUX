# Phase 08: Release and submission

Current working guidance is consolidated in the [roadmap](../../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Browse-first revision boundary · 13 December 2026

Follow the [current experience](../../../../round%202/browse-first-experience.md) and [revision checklist](../../browse-first/phase.md) for the next implementation. Recipients browse text-only food cards with no images, choose food/quantity/public point/window, reserve once and then track volunteer delivery. The original proposal and generic request/suggestion journey do not govern the new design. Existing completed engineering tasks below apply to the earlier implementation; they do not certify the catalogue redesign. Its implementation is complete locally; local engineering verification (13 model/account tests, seven Edge cases, lint/types/build) is tracked in the linked checklist. Real-person validation and current hosting/release tasks remain open.

Status: In progress
Owner: Codex (implementation); team / human validation owners to assign
Depends on: Previous applicable roadmap phases

[Main roadmap](../../roadmap.md) · [Root guidance](../../../../agent.md) · [Round 2 instructions](../../../../round%202/agent.md) · [Approved decision](../../../../round%202/direct-handoff-decision.md) · [UI guidance](../../../../round%202/ui.md)

## Goal and scope

Publish and submit the verified three-role competition entry. Active app: prototype/app-v2. V1 and [earlier phase evidence (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/phases/phase-08-release-submission/centre-history.md) remain historical references.

## Tasks

- [ ] After implementation/checks, update README routes/walkthrough, report/video and public hosting evidence to the browse-first version; do not present planned screens as built.

- [x] Pass final lint/type/build and normal/cancellation regression checks.
- [x] Deploy the 12 December prototype/app-v2 release to Vercel; verify signed-out access, phone navigation and nested-route refresh. Latest team-free revision deployment is tracked separately below.
- [ ] Complete the report: at most five pages excluding references, six sections and 2–4 honest KPIs; disclose the user-approved omission of teams/leaderboards.
- [ ] Record a narrated video under five minutes with the current direct flow, real findings and limitations.
- [x] Finalize README with verified public URL, demo/no-login entry, reset and browser-state limitations.
- [ ] Put report, README/link and video in one Drive folder; verify Anyone with link – Viewer access.
- [ ] Submit the Drive folder link through the official portal before the confirmed deadline and retain evidence.

## Acceptance and verification

- [ ] Required phase exit criteria and relevant engineering checks complete.
- [x] Remaining human work and implementation limits are identified.
- [x] Current decision, roadmap and phase tasks agree.

## Evidence and changed files

12 December 2026: [production site](https://food-relay-nexus-v2.vercel.app) deployed and verified anonymously with all 3 hosted browser tests (32.6 seconds). Public URL and access instructions are in the app README. Report, real-person findings, video, Drive access and portal submission remain outstanding.

Current implementation: [V2 README](../../../app-v2/README.md). See [direct-handoff verification](../../direct-handoff/verification.md) for actual checks and dates. Earlier centre-based engineering results are retained in the historical record and do not substitute for testing the revised flow.

## Decisions, limitations and remaining work

Exactly three roles. No receiving-partner capacity, central stock queue or coordinator allocation. The 12 December public release is verified; the 13 December team-free revision is verified locally and still awaits deployment. Real-person testing, full language/accessibility checks, report/video and submission remain open. Review unchecked tasks above.

## Closeout

- [ ] All required tasks and exit criteria complete.
- [x] Main roadmap reflects the current scope.
- [x] Related guidance updated for the approved three-role decision.

## Latest local revision · 13 December 2026

- [ ] Deploy and anonymously verify the latest revision: community teams removed, any valid email domain accepted, and product wording polished with footer reviewer access. The earlier verified deployment predates this revision.
