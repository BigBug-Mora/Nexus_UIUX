# NEXUS: current project guidance

## Latest agreed direction · 13 December 2026

Follow the [browse-first experience](round%202/browse-first-experience.md): recipients browse **text-only available-food cards, with no food images**, review details, select quantity and a public handoff point/window, reserve, then track volunteer delivery and confirm receipt. This replaces generic request-first / suggested-offer acceptance in the target design. The original proposal is historical, not a redesign constraint. Exactly Donor, Volunteer and Recipient remain.

**Implemented locally:** the browse-first catalogue, listing-specific reservation and revised role workspaces now replace the request-first baseline. Current routes and walkthrough are in the V2 README. Local checks pass: 13 model/account tests, seven Edge browser scenarios, lint, TypeScript and production build. See the linked revision checklist for evidence; real-person validation, translations, report/video, hosting verification and submission remain separate. Earlier results remain labelled as baseline evidence.

We are in **Round 2 of the NEXUS 2026 UI/UX competition: build and test the prototype**. Round 1 is completed background work. Do not treat the old proposal, old project scaffold or Round 1 deadlines as the current task specification.

## Current submission wording

Use product-focused account and delivery copy. Repeated prototype disclosures belong in Reviewer tools (/demo) and submission documentation. Remove the top reviewer bar; use footer access. Keep no-registration exploration, reset/role switching, food checks, quantities and recipient-confirmed receipt. The [approved copy decision](round%202/direct-handoff-decision.md) supersedes earlier header/disclosure placement. Latest browse-first hosting verification remains open; Git publication is distinct from deployment. The user deleted the old Vercel project and began a new Git import; earlier deployment records are historical.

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

Use exactly **Donor, Volunteer and Recipient**, with text-only food browsing/selection, direct volunteer delivery and recipient-confirmed receipt as the target. No food images. There is no receiving-partner role, centre capacity or distribution queue. The [browse-first experience](round%202/browse-first-experience.md) supersedes request-first entry and the original proposal; the [direct-handoff decision](round%202/direct-handoff-decision.md) supplies retained safety/quantity rules. Update V2; preserve V1 as historical reference.

## Community teams decision · 13 December 2026

The user removed community teams and leaderboards entirely from active V2. Keep missions, points, badges and impact. Do not restore team UI or team scoring state. The [approved decision](round%202/direct-handoff-decision.md) records this intentional departure from the brief and the need to disclose it. Previous hosted evidence describes the earlier version until redeployment is verified.

## Registration and header decision · 13 December 2026

Allow any valid email domain for local registration and account restoration. Remove the “FICTIONAL PROTOTYPE · V2” header label; move the Reviewer tools link to the footer. See the [approved decision](round%202/direct-handoff-decision.md). The latest local revision still awaits deployment.

## Current work state

Active V2 now implements [browse-first food selection](round%202/browse-first-experience.md), with three seed listings, text-only cards/filters, listing-specific reservation, donor publishing, volunteer current-stop delivery and actual recipient receipt. Follow the [browse-first checklist](prototype/docs/browse-first/phase.md) for verification and remaining work. Current source uses version 3 food state and retains compatible local accounts; earlier food state is kept separate. V1 and [earlier direct-handoff evidence](prototype/docs/direct-handoff/verification.md) are historical.

No current hosting verification or real-person test results are implied. The earlier Vercel project was deleted. Human sessions, fluent translations/comprehensive accessibility checks, report, video and competition submission remain open.

The complete file map, requirements, phase structure and progress-update rules are in [round 2/agent.md](round%202/agent.md).
