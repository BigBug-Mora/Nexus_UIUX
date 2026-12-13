> Historical engineering verification for the earlier centre-based design. It does not validate the current three-role flow. See [current direct-handoff verification](direct-handoff/verification.md).

Current working guidance is consolidated in the [roadmap](roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

# Local implementation verification

[Roadmap](roadmap.md) · [Scope and KPIs](scope-and-validation.md) · [Run instructions (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/app/README.md)

Verified on 12 December 2026, Asia/Colombo, with Node 24.11.1 and Next.js 16.5.1. This is engineering evidence, separate from the required real-person usability sessions.

| Check | Actual result | Scope |
| --- | --- | --- |
| `npm run build` | Passed | Production compilation, TypeScript and static App Router page generation |
| `npm run typecheck` | Passed | Strict TypeScript |
| `npm run lint` | Passed | Next.js core web vitals / TypeScript ESLint configuration |
| `npm test` | 8 passed | Complete journey, repeated actions, matching constraints, cancellation, rejection, declines, partial receipts, assisted requests, corrupt storage and stock invariants |
| `npm run test:browser` | 2 passed in installed Edge | Full normal journey, persistence on refresh, partial collection, recognition, opt-in, reset and cancellation; layouts and draft language labels |

The browser suite starts the **production build** on `127.0.0.1:3100`. Build first. It uses installed Microsoft Edge through Playwright (`channel: msedge`); install Edge or adjust the channel on other systems. The local execution environment required browser/server network access outside the command sandbox; this is an environment constraint, not application behavior.

## Browser observations

- Normal flow produced 12 accepted packs, 3 collected packs, one handoff and an earned badge, with recipient confirmation accepted before partner collection.
- Cancellation closed the assigned pickup with accepted stock zero and an explicit unavailable notice; unit checks also verified capacity release and no success credit.
- All five role views had no horizontal document overflow at 320, 390, 768 and 1440 pixels.
- Refresh retained the assigned run. Invalid persisted status safely restored the seed scenario.
- Sinhala/Tamil role labels switched; translation draft status is disclosed. This does not establish fluent linguistic accuracy.
- Reset dialog received initial focus, Shift+Tab wrapped to its final control and Escape closed it.
- [Desktop donor](phases/phase-06-inclusion/donor-desktop.png), [mobile donor](phases/phase-06-inclusion/donor-mobile.png) and [volunteer route](phases/phase-06-inclusion/volunteer-desktop.png) screenshots were captured and visually inspected. An overly broad SVG sizing selector in the route label was corrected after visual review.

## Limits and remaining checks

No real-person feedback or field impact is recorded. Fluent translation review, complete keyboard/screen-reader/contrast audit, enlarged text, actual lower-end phones, slow-network tests, deployment and signed-out production access remain open. The single-page role views share root client state instead of separate route providers; hash navigation is bookmarkable but separate `/donor` or `/partner` URLs are not implemented. Browser-local state does not synchronize devices or already-open tabs.

Phase 01 still needs team ownership/recruitment and official deadline confirmation. Phase 02 needs early deployment. Phases 03–05 have engineering completion. Phase 06 remains partial. Phase 07 has only a prepared test kit. Phase 08 still requires public deployment, real findings, the report/video and confirmed submission.
