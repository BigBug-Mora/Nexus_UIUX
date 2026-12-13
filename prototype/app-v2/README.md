# Food Relay · Prototype 2

Mobile-first Next.js / TypeScript prototype with exactly **Donor, Volunteer and Recipient**, direct volunteer delivery, recipient-controlled receipt, local demo sign-in and focused task pages. Follow the [approved three-role decision](../../round%202/direct-handoff-decision.md). Requested as a separate version so the original [prototype 1](../app/README.md) stays available for comparison.

## Submission build and hosting

The latest local UI uses normal account/task wording and a footer **Reviewer tools** link. On welcome, expand **Explore without signing up** and select a role; sign-in also offers that exploration link. No registration is needed to review the full flow.

The user deleted the earlier Vercel project and began importing this Git repository. The previous address was [Food Relay V2](https://food-relay-nexus-v2.vercel.app); a current deployment of this latest polish has not been verified. Use main, Next.js and Root Directory **prototype/app-v2** for the new Git import. Record the actual URL and anonymous checks once the latest changes are pushed and deployed.

## Open with CMD

```cmd
cd /d C:\Users\ADMIN\Desktop\Nexus_UIUX\prototype\app-v2
npm run dev
```

Open **http://localhost:3002**. Keep CMD open; Ctrl+C stops the server. Dependencies are already installed in this workspace. On another checkout, run `npm ci` first. Node 20.9+ is required; developed with Node 24.11.1 and Next.js 16.5.1.

To run browser regressions against hosting, set `PLAYWRIGHT_BASE_URL` to the public URL before `npm run test:browser`; this skips starting a local test server. The current tests expect teams to be absent: deploy the latest revision before using them to verify hosting.

Production: `npm run build` then `npm start` (port 3002). Checks: `npm run lint`, `npm run typecheck`, `npm test`, and after building, `npm run test:browser` (installed Edge, test port 3200).

## Sign-in and registration

The welcome screen has **Get started**, **Sign in**, and a collapsible **Explore without signing up** role selector. Sign-in uses email/password fields without sample-account fill controls; its exploration link opens Reviewer tools. The sample credentials below can still be entered manually. Reviewer tools in the footer provides role switching and reset.

| Role | Demo email | Demo password |
| --- | --- | --- |
| Donor | donor@foodrelay.demo | Relay123! |
| Volunteer | volunteer@foodrelay.demo | Relay123! |
| Recipient | recipient@foodrelay.demo | Relay123! |

Registration accepts a display name, any valid email address (no domain restriction), a demo password of at least eight characters, and a role. Email is trimmed and compared without case; duplicate accounts are rejected. Existing sample addresses still work. Email ownership is not verified and no email is sent. Use a password you do not use elsewhere. Custom account verifiers are stored in localStorage; the active session uses sessionStorage. Password hashing here is a demo mechanism, **not secure production authentication**. Browser code and storage are editable. Direct role pages show a demo role gate, not server authorization. Web Crypto registration needs localhost or HTTPS; use the deployed HTTPS site for phone registration rather than a plain HTTP LAN address.

## Focused pages

| Role | Home | Main task pages | Other pages |
| --- | --- | --- | --- |
| Donor | `/donor` | `/donor/new`, `/donor/offers` | `/donor/impact`, `/donor/account`, `/donor/activity` |
| Volunteer | `/volunteer` | `/volunteer/runs` | `/volunteer/impact`, `/volunteer/account`, `/volunteer/activity` |
| Recipient | `/recipient` | `/recipient/request`, `/recipient/delivery` | `/recipient/impact`, `/recipient/account`, `/recipient/activity` |

Mobile screens use bottom navigation; desktop has a sidebar. Dashboards prioritize the next action, current status and relevant progress. Forms, matching explanations, activity and account settings have focused pages. Impact pages contain missions, points, badges and confirmed totals. Recipients have no individual leaderboard, hardship score or points incentive.

## Complete the three-role demo

1. Donor: share 12 packs, confirm sealed/labelled food and publish.
2. Reviewer tools → Recipient: open Delivery, review 4 of 4 suggested packs and ingredients, check suitability and accept. Four packs reserve once; eight stay outside the run.
3. Reviewer tools → Volunteer: review the four-pack pickup, both windows and matching reasons; accept. Detailed fictional public-point directions now appear in this assigned run.
4. Reviewer tools → Donor: My offers → check labels, seals and agreed quantity → Confirm pickup handover.
5. Reviewer tools → Volunteer: check the handover, confirm pickup, then record arrival. There are still no completed-handoff points.
6. Reviewer tools → Recipient: Delivery → check food and actual quantity → Confirm food received. Impact shows 12 offered, 4 received and one completed handoff; 20 care points and badge are awarded once.
7. Reviewer tools → Reset activity → Load cancellation case. Cancel before pickup and confirm. Reservation releases, run closes, recipient is told not to travel and no success credit is created.

A smaller offer creates a partial suggestion for explicit recipient choice. Receipt can record fewer packs than pickup; only the actual amount counts, with the rest left unconfirmed. Volunteers can stop/report unsuitable food, unreachable recipient or unsafe delivery. Recipients can refuse unsuitable delivered food. Carried food is never automatically returned to donor availability; operational follow-up is unresolved in this small demo.

There is one recipient request and one run per reset, not a central distribution queue. Recipient Request updates quantity/suitability before reservation. A trusted person can help complete that same form. The former receiving-partner account and routes have been removed entirely; they were not renamed.

## Where to make changes

- `src/app/`: actual Next.js welcome, auth and dynamic role/task routes.
- `src/components/dashboards.tsx`: role home screens.
- `src/components/donor.tsx`, `volunteer.tsx`, `recipient.tsx`: focused role tasks.
- `src/components/shell.tsx`: navigation and account screen.
- `src/components/auth.tsx`: onboarding, registration and sign-in UI.
- `src/components/impact.tsx`: recognition and activity.
- `src/app/globals.css`: cream / olive / lime / teal design system and responsive layouts.
- `src/demo/provider.tsx`: shared scenario, local accounts, session and persistence.
- `src/demo/model.ts`: food-handoff rules; `accounts.ts`: demo profile validation; `routes.ts`: valid role pages.

## Boundaries

All food, people, routes, matching and points are fictional. One synthetic direct-handoff scenario is shared across three accounts in this browser so judges can follow it. Custom accounts do not create independent businesses or households. The version-2 direct-handoff schema uses a new scenario key, ignores incompatible centre-based state, and filters out retired partner accounts. Existing valid three-role custom accounts are retained. V2 has separate storage from V1 and does not synchronize tabs/devices. Logging out keeps scenario state; resetting food activity keeps custom demo accounts.

No backend, real authentication, database, notifications, live routing or model API. English only in V2; draft Sinhala/Tamil labels remain in V1 and need future integration/review. No claim of offline support, native-app functionality or completed real-person usability testing. The competition permits a responsive browser prototype; a native mobile app is not required. A production service would need secure authentication, server authorization, shared storage and validated food-handling and direct-delivery operations.

Historical deployment verified on 12 December 2026 (the user subsequently deleted that Vercel project): **https://food-relay-nexus-v2.vercel.app**. Vercel project: food-relay-nexus-v2. This CLI deployment uploads prototype/app-v2 as its source root, so the remote Root Directory is `.`. For a future Git integration from the repository root, use **`prototype/app-v2`** instead. Keep the no-account demo entry available to reviewers. Submission, report/video and real-person testing remain open in the [roadmap](../docs/roadmap.md).

Original implementation assisted by OpenAI Codex. Design follows the repository’s Food Relay proposal and Round 2 guidance. Third-party packages: Next.js, React, TypeScript, Lucide, ESLint, tsx and Playwright (see lockfile). System fonts only; original code-drawn SVG illustrations; no external images/fonts or real personal data.

## Community teams removed · 13 December 2026

The user explicitly requested removing the team feature entirely. Active V2 has no team membership, comparison scores, standings, leaderboard, opt-in checkbox or team scoring state. Donor and volunteer Impact pages retain the mission, 20 care points once per recipient-confirmed run, badge and actual impact counts. There is no replacement ranking. Existing valid local runs are preserved while the retired team preference is discarded.

This is an intentional departure from the official brief’s leaderboard requirement, not a change to that requirement. Describe the omission honestly in the report and video. Historical V1 code and prior audit artifacts remain records of the previous version. This simplification follows the user’s feedback, not completed real-person testing.

Deployment status: this 13 December revision is verified locally; the public release has not yet been updated.

13 December local update: any valid email domain is accepted for registration; the “FICTIONAL PROTOTYPE · V2” header label is removed. This update is not yet deployed.

## Submission UI polish · 13 December 2026

Main screens use Create an account, Display name and Password, with concise errors and an ordinary Sign out action. Repeated demo/fictional/browser-only copy, the account disclaimer card, the top reviewer bar and the simulated-date chip are removed. The normal flow keeps food checks, quantities, pickup windows, estimated arrivals, recipient receipt, privacy and cancellation consequences. Distances are approximate and the route illustration is not a live map.

Reviewer tools at /demo centralizes sample role switching, Reset activity, Load cancellation case and a Prototype information disclosure. Account/activity storage is browser-local, account security is not production authentication, matching uses rules with illustrative estimates, and no real donation/messaging service is connected. Impact counts are sample scenario results. Keep these limits in the report/video; removing repetitive screen copy does not change the implementation or establish real-world outcomes.

Human usability testing, fluent translations/accessibility work, report/video and portal submission remain open in the [roadmap](../docs/roadmap.md). This UI polish is not yet pushed or verified on hosting.
