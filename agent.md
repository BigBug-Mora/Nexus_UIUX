# NEXUS: current project guidance

We are in **Round 2 of the NEXUS 2026 UI/UX competition: build and test the prototype**. Round 1 is completed background work. Do not treat the old proposal, old project scaffold or Round 1 deadlines as the current task specification.

## Current submission wording

Use product-focused account and delivery copy. Repeated prototype disclosures belong in Reviewer tools (/demo) and submission documentation. Remove the top reviewer bar; use footer access. Keep no-registration exploration, reset/role switching, food checks, quantities and recipient-confirmed receipt. The [approved copy decision](round%202/direct-handoff-decision.md) supersedes earlier header/disclosure placement. Latest local polish is not yet pushed or verified on hosting. The user deleted the old Vercel project and began a new Git import; earlier deployment records are historical.

## Start here

1. Open the [round 2 folder](round%202/) and read [Round 2 agent instructions](round%202/agent.md).
2. Use the [main prototype roadmap](prototype/docs/roadmap.md) to choose and track the next phase. It is the major implementation guidance document.
3. Follow the [UI design guidance](round%202/ui.md) for visual decisions, based on inspected proposal images and their source styles.

## Working agreement

- Build a high-fidelity **Next.js** prototype, with fictional data, shared client state and simulated matching. A real backend is outside the agreed scope.
- Host publicly on **Vercel**, with no required real reviewer account. Demo sign-in is permitted when a no-registration demo entry is available. The competition also needs real-person usability tests, a report and a narrated demo video.
- The prototype workspace is **`prototype/`**. Preferred second prototype: `prototype/app-v2/`; preserved first prototype: `prototype/app/`; main documentation: `prototype/docs/`. Do not create a competing app under the older `project/prototype/` scaffold.
- All eight phase folders now exist under [prototype/docs/phases/](prototype/docs/phases/), each with a `phase.md` task and acceptance checklist. Open them through the [roadmap](prototype/docs/roadmap.md), and update both the active phase file and roadmap as work is completed.
- Keep roadmap and phase checkboxes honest. Planning a feature does not mean implementing or testing it.
- The official brief governs competition requirements; the roadmap governs build order; the UI file governs the working design system. The proposal can be refined or partially pivoted while continuing to address the challenge.

## Current product decision

Use exactly **Donor, Volunteer and Recipient**, with direct delivery and recipient-confirmed receipt. There is no receiving-partner role, centre capacity or distribution queue. The [approved decision](round%202/direct-handoff-decision.md) supersedes that earlier architecture. Update V2; preserve V1 as a historical reference.

## Community teams decision · 13 December 2026

The user removed community teams and leaderboards entirely from active V2. Keep missions, points, badges and impact. Do not restore team UI or team scoring state. The [approved decision](round%202/direct-handoff-decision.md) records this intentional departure from the brief and the need to disclose it. Previous hosted evidence describes the earlier version until redeployment is verified.

## Registration and header decision · 13 December 2026

Allow any valid email domain for local registration and account restoration. Remove the “FICTIONAL PROTOTYPE · V2” header label; move the Reviewer tools link to the footer. See the [approved decision](round%202/direct-handoff-decision.md). The latest local revision still awaits deployment.

## Current work state

The user-requested second Food Relay prototype is implemented at [prototype/app-v2/](prototype/app-v2/README.md), with welcome/demo registration/sign-in, role home pages and focused task routes. Its [current revision checklist](prototype/docs/direct-handoff/phase.md) records checks and limits. The first prototype remains at [prototype/app/](prototype/app/README.md). Earlier centre-based engineering checks are historical. Current three-role checks and limitations are tracked in [direct-handoff verification](prototype/docs/direct-handoff/verification.md). The [public V2 prototype](https://food-relay-nexus-v2.vercel.app) was deployed and anonymously verified on 12 December; it predates the team-feature removal. Local V2 passed 10 logic/account tests, four browser tests, build, TypeScript and lint on 13 December. Phases 02–05 pass their engineering exit checks for the approved scope; redeployment of the latest revision remains open. Scope/team tasks and inclusion validation keep Phases 01/06 open. Phase 07 has a prepared real-person test sheet but no sessions; Phase 08 has verified deployment/access checks and the public-link README; report, video, sharing and submission remain outstanding. Read the [roadmap](prototype/docs/roadmap.md) and [current verification](prototype/docs/direct-handoff/verification.md) before continuing.

The complete file map, requirements, phase structure and progress-update rules are in [round 2/agent.md](round%202/agent.md).
