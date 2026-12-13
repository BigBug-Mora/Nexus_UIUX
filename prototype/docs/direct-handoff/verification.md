# Current three-role engineering verification

Current working guidance is consolidated in the [roadmap](../roadmap.md). Earlier development observations below are historical; removed artifacts remain accessible through Git history. Automated suites are no longer part of this frontend.

## Evidence boundary: browse-first decision · 13 December 2026

The [browse-first experience](../../../round%202/browse-first-experience.md) and [revision checklist](../browse-first/phase.md) are now the design target: text-only food cards, no food images, listing selection and one-step reservation followed by volunteer tracking/actual receipt. The new flow is now implemented locally. All results/screenshots/hosting records below describe earlier code; current catalogue checks and screenshots are recorded in the linked browse-first checklist. No human usability findings or current hosting verification are claimed.

[Roadmap](../roadmap.md) · [Revision checklist](phase.md) · [Approved decision](../../../round%202/direct-handoff-decision.md)

Verification history: 12–13 December 2026, Asia/Colombo. The latest team-free revision is verified locally; the hosted release predates it. Active app: prototype/app-v2, Node 24.11.1 / Next.js 16.5.1. Earlier V1 and four-role V2 evidence is historical and does not replace these direct-flow checks.

## Checks recorded

- `npm test`: **10 passed**. Explicit recipient reservation, donor-before-volunteer pickup ordering, arrival-before-receipt, finite partial suggestions, actual partial receipt, duplicate prevention, suitability/load/windows, cancellation/decline, carried-food failure accounting, valid transition restore, incompatible-schema reset and three-role account validation.
- Production build with strict TypeScript passed for the new flow. The final post-copy build also passed.
- Lint passed without errors/warnings for the new flow; final lint also passed without warnings.
- Browser normal/cancellation passed on a 390px Edge viewport: 12 offered, 4 accepted/reserved, donor handover confirmed, 4 picked up, volunteer arrival with received=0, then recipient received=4 and earned completion badge. Cancellation produced no delivery promise or receipt credit.
- Browser account test passed: local recipient registration, returning sign-in, refresh/session restore, wrong-role gate and `/partner/requests` returning 404. An initial test refreshed before asynchronous sign-in navigation; the test now waits for the recipient URL before refreshing.
- Browser responsive/state test passed: current donor/volunteer/recipient task pages at 320/390/768/1440px with no document horizontal overflow, native reset-dialog keyboard behavior and isolation from the centre-era scenario key.

## Visual evidence

[Welcome mobile](welcome-mobile.png), [recipient direct delivery](recipient-delivery-mobile.png), [donor home desktop](donor-home-desktop.png). Welcome and recipient mobile screenshots were visually inspected; final screenshots were refreshed and inspected for the current wording.

The exact fictional public-point directions are absent from unassigned volunteer details and appear after assignment; donor pages contain no recipient address. No real home address or public recipient list is used. Browser gating and synthetic locations demonstrate the intended UX, not server-enforced production access control.

## Limits

No real testers, slow-network/lower-end-device evidence, fluent language review, full accessibility audit, report/video or portal submission. Accounts and state remain editable browser simulation. After-pickup failure or an unreceived remainder is tracked as unconfirmed; no operational return/disposal workflow is claimed.

## Final closeout

Final production build (including strict TypeScript) and lint passed. All 3 Edge browser cases passed together in 28.6 seconds after the final copy changes. Ten current logic/account tests passed. Current documentation links were checked with no missing targets in the 11 key guidance/README files; git diff --check reported no whitespace errors. Human validation remains Phase 07 work regardless of engineering completion.

## Public deployment · 12 December 2026

- Stable production URL: [Food Relay V2](https://food-relay-nexus-v2.vercel.app). Dedicated project: food-relay-nexus-v2, scope sandaru-nethminas-projects.
- Deployment ID: dpl_9FyqNq5iV2DgSfWG2MBeYsxR7zwR. Vercel Ready; remote Next.js build/type check passed. Source uploaded from prototype/app-v2, remote Root Directory is a dot (.). A Git import from the repository would instead use prototype/app-v2.
- Anonymous HTTP returned 200 with no Vercel cookies/auth. Fresh Edge contexts tested the real HTTPS domain.
- All three hosted browser tests passed in 32.6 seconds: mobile three-role handoff/cancellation, custom registration/sign-in/session and retired partner route, responsive current role pages and legacy-state isolation. Nested-route refresh and no-account entry were included.
- Real-person testing, physical-device/network checks, report/video and submission remain separate outstanding work.


12 December 2026: a [full hosted scenario audit (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/scenario-audit/scenario-report.md) additionally verified request editing/suitability guards, all role feedback, receipt limits, mission/badge/points, team opt-in/out, cross-role totals and no page errors. No application fix or redeployment was needed.

## Community teams removal · 13 December 2026

User-requested local V2 revision: removed the entire community-team card, opt-in control, fictional standings, team scoring action/state and unused team-row styles. Existing valid local runs restore without resetting their progress; the retired preference is discarded. Missions, points, badges and recipient-confirmed impact remain. No replacement leaderboard was added.

Verification after the change:

- `npm test`: 10 passed, including restore of a completed run containing the retired preference.
- `npm run build`: passed, including TypeScript.
- `npm run lint`: passed.
- `npm run test:browser`: all 4 Edge cases passed in 35.6 seconds, including full receipt/feedback/recognition, cancellation, account/session checks and responsive layouts. The initial sandbox attempt failed at Edge launch before test execution; the rerun outside the sandbox passed.
- Donor and volunteer Impact pages checked at 390px and 1440px: no team heading or checkbox, recognition remains visible, no horizontal overflow. Screenshots visually inspected.

Evidence: [donor phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/team-removal/donor-impact-390.png), [donor desktop (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/team-removal/donor-impact-1440.png), [volunteer phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/team-removal/volunteer-impact-390.png), [volunteer desktop (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/team-removal/volunteer-impact-1440.png), [scenario results (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/team-removal/normal-result.json). Earlier hosted audit artifacts remain unchanged.

The user-approved scope intentionally omits the brief’s leaderboard feature; record that accurately in the report/video. This revision is local and has not been deployed. The public deployment and its earlier checks above predate removal. No real-person usability result is claimed.

## Documentation recheck · 13 December 2026

Rechecked all 54 repository Markdown documents for team/leaderboard references and current-versus-historical scope. Corrected stale test-count summaries to the four current local browser cases, qualified deployment claims across current guidance and phase files, and made the requirement omission explicit in report tasks. Added historical-context notices to the Round 1 concept entry points and old project scaffold. The official requirement extraction retains the leaderboard requirement, with a separate product-decision annotation. Prior test observations, binary source documents and preserved V1 implementation remain intact.

All 381 local Markdown links outside fenced examples resolve. No current implementation checklist requires team standings. Remaining team references describe the removal, the official requirement or clearly identified historical records. Latest team-free V2 deployment remains pending.

## Any-domain registration and header label · 13 December 2026

Registration now accepts any syntactically valid email address, with the same validator used when restoring saved accounts. Domain restrictions are removed; sample accounts remain valid. The form uses “Email address” and a general example placeholder. Existing case normalization, duplicate checks, passwords and local persistence remain. No email delivery or ownership verification was added. The shared role header no longer shows “FICTIONAL PROTOTYPE · V2” or its status dot; Demo controls remains right-aligned.

- `npm test`: 10 passed. Account checks accept general-domain addresses, plus aliases and the existing sample domain, while rejecting malformed addresses and retired roles.
- `npm run lint`: passed.
- `npm run build`: passed, including TypeScript.
- `npm run test:browser`: 4 passed in 38.3 seconds. The account test rejects malformed email, registers an address at example.org with mixed case and a plus alias, preserves it after refresh, signs out and signs back in using normalized case. Full delivery, cancellation, responsive layouts and missing team UI also pass.
- Removed label checked on recipient and donor/volunteer views; mobile registration and mobile/desktop headers visually inspected.

Evidence: [registration phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/account-ui-revision/registration-mobile.png), [donor phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/account-ui-revision/donor-impact-390.png), [donor desktop (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/account-ui-revision/donor-impact-1440.png), [scenario result (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/account-ui-revision/normal-result.json). Previous evidence remains separate.

Related README, current agent/UI/build guidance, product decision, roadmap, scope and phase checklists are updated. Documentation links were checked before this entry: 54 Markdown documents, 382 local links, no missing targets. This revision is verified locally and still awaits deployment and anonymous hosted checks.

## Submission wording and reviewer access · 13 December 2026

Applied the user-approved copy inventory to active V2. Removed repeated demo/fictional/browser-only explanations from normal screens, the About this demo account card, the entire top reviewer bar, the simulated-date chip, and sample-account fill controls. Normal account labels and validation errors replace demo labels. Welcome uses collapsible Explore without signing up; sign-in offers the same review entry. Role switching/reset remains at /demo, linked as Reviewer tools in the footer. Prototype information there and the README retain the actual implementation limits. The metadata description also uses product-focused wording.

Food suitability, quantity acceptance, timing, private directions, actual recipient receipt, failure accounting and fair scoring are preserved. Matching explanations respond correctly when a run is no longer eligible. Distances are approximate; ETAs and update times remain. Existing saved activity displays without retired demo wording. No backend, production authentication, real notification service or live AI/routing has been added.

Checks after final source changes:

- npm test: 10 passed; unchanged quantity, receipt, cancellation and account invariants.
- npm run build: passed, including TypeScript.
- npm run lint: passed.
- npm run test:browser: all 4 Edge cases passed in 33.2 seconds. Covers no-registration access through welcome and sign-in, footer role switching, full direct handoff and feedback, no-backup cancellation, unrestricted-domain registration, invalid email/wrong-password errors, sign-out/sign-in/refresh, retired role gate, reset-dialog keyboard behavior, 320/390/768/1440px layouts, sample-state isolation and old activity copy after restore.
- Initial test runs exposed selectors tied to removed login shortcuts, hidden welcome role choices and Next.js route announcements. The selectors were adapted to the actual new UI, and the complete suite then passed; no product flow workaround was added.

Screenshots visually inspected: [welcome (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/welcome-mobile.png), [registration (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/registration-mobile.png), [sign-in (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/sign-in-mobile.png), [account phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/account-390.png), [account desktop (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/account-1440.png), [donor impact phone (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/donor-impact-390.png), [donor impact desktop (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/donor-impact-1440.png), [recipient impact (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/final-recipient-impact.png) and [reviewer information (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/reviewer-tools.png). [Scenario milestones/results (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/normal-result.json) are recorded separately from previous audits.

Current decisions, README, agent/UI/build guidance, roadmap, scope and phase/testing instructions are updated. No real-person usability evidence is claimed. The user deleted the earlier Vercel project and began a new Git import. This latest polish is local, not yet pushed or verified on hosting; final public access, report/video and portal submission remain open.

## Always-visible welcome roles · 13 December 2026

Removed the welcome disclosure/dropdown. Explore without signing up is a static heading; all three role cards are immediately visible and retain their existing one-click entry. Current UI guidance, access instructions and regression selectors are updated. Production build including TypeScript and targeted ESLint passed. The existing full-scenario Edge test passed in 18.2 seconds, asserting that all three role buttons are visible before interaction and completing the handoff. [Mobile screenshot (Git history)](https://github.com/BigBug-Mora/Nexus_UIUX/blob/5afb2b8/prototype/docs/submission-ui/welcome-roles-mobile.png) was visually inspected. This refinement is local and has not yet been pushed or verified on hosting.
