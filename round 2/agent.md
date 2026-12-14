# Round 2 working instructions

[Repository guidance](../agent.md) · [Product specification](browse-first-experience.md) · [UI guide](ui.md) · [Roadmap](../prototype/docs/roadmap.md) · [App README](../prototype/app-v2/README.md)

## Scope and precedence

The current task is NEXUS 2026 UI/UX Round 2: build and evaluate the Food Relay frontend. User instructions take precedence. The [official brief](NEXUS-2026-UIUX-Round-2-Brief.pdf) governs competition requirements; [extracted requirements](brief-extracted.md) summarise them. The product specification governs the approved browse-first journey; the UI guide governs visual decisions. The original proposal is background research, not a current implementation plan.

Use prototype/app-v2 as the only application. Keep prototype/docs/roadmap.md as the single progress checklist and prototype/docs/phases/phase-07-testing/test-session-sheet.md for real-person observations. V1, the project scaffold and historical engineering archives have been removed by user request. Keep future guidance in these current documents rather than adding duplicate phase/verification histories.

## Working rules

- Exactly Donor, Volunteer and Recipient; text-only food cards with no food images.
- One listing per reservation and direct delivery; recipients may keep multiple independent reservations and delivery records. Quantity, food identity and delivery details remain consistent across roles.
- Donor checks handover before volunteer collection; volunteer records arrival before recipient confirms actual receipt. Only actual positive receipt awards completion/impact once.
- Keep stock finite, partial actual receipt explicit, cancellation release correct and carried-but-unreceived food unconfirmed. No false stock return or completion credit.
- No receiving-partner distribution, public recipient list or hardship ranking. Recipients choose an exact delivery address or meeting place; volunteers can review it before acceptance. Donors do not see recipient addresses.
- Missions, points, badges and impact remain. Teams/leaderboards were explicitly removed by the user; disclose this intentional departure from the official brief.
- No-registration reviewer entry remains visible. Reviewer role switching/reset/disclosures stay at /demo, linked in the footer. Registration permits any valid email domain; accounts remain local, without production authentication.
- No automated test suites or Playwright configuration. Do not add/run them unless the user asks. Use browser interaction/visual review, responsive checks, lint/TypeScript/build checks as appropriate. Real-person usability sessions are separate.
- Use fictional data. Do not claim a backend, live AI/routing, messaging, cross-device synchronisation or offline support.

## Completion requirements

Record real normal and exception sessions with 3–5 people per scenario; the same people may do both. Keep actual observations, fixes and retest results. Complete the report (up to five pages excluding references, six required sections, 2–4 honest KPIs), narrated prototype video (up to five minutes), README/public link and a shared Google Drive folder with Anyone with link – Viewer access. Submit the folder link through the official portal and retain confirmation.

The brief states 14 December 2026, 11:59 PM without a timezone; plan in Asia/Colombo and confirm official timing/early-bonus details. Current hosting access, real-person sessions, fluent translations/comprehensive inclusion checks and submission remain open until recorded in the roadmap. An earlier Vercel project was deleted; never assume the old URL serves the current revision.
