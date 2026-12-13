# Round 2 agent instructions

## Latest agreed direction · 13 December 2026

Follow the [browse-first experience](browse-first-experience.md): recipients browse **text-only available-food cards, with no food images**, review details, select quantity and a public handoff point/window, reserve, then track volunteer delivery and confirm receipt. This replaces generic request-first / suggested-offer acceptance in the target design. The original proposal is historical, not a redesign constraint. Exactly Donor, Volunteer and Recipient remain.

**Implemented locally:** the browse-first catalogue, listing-specific reservation and revised role workspaces now replace the request-first baseline. Current routes and walkthrough are in the V2 README. Local checks pass: 13 model/account tests, seven Edge browser scenarios, lint, TypeScript and production build. See the linked revision checklist for evidence; real-person validation, translations, report/video, hosting verification and submission remain separate. Earlier results remain labelled as baseline evidence.

We are working on **NEXUS 2026 UI/UX Round 2: DEVELOP - Build & Test Your Prototype**. This file provides the context, intended folder structure and reading order needed to continue independently. Return to [repository guidance](../agent.md) when working outside this folder.

## Current submission wording

Use product-focused account and delivery copy. Repeated prototype disclosures belong in Reviewer tools (/demo) and submission documentation. Remove the top reviewer bar; use footer access. Keep no-registration exploration, reset/role switching, food checks, quantities and recipient-confirmed receipt. The [approved copy decision](direct-handoff-decision.md) supersedes earlier header/disclosure placement. Latest browse-first hosting verification remains open; Git publication is distinct from deployment. The user deleted the old Vercel project and began a new Git import; earlier deployment records are historical.

## Read these linked documents

| Document | Purpose |
| --- | --- |
| [Approved three-role decision](direct-handoff-decision.md) | **Current architecture:** donor → volunteer → recipient; supersedes receiving-partner distribution. |
| [Main roadmap](../prototype/docs/roadmap.md) | **Major guidance document:** phase order, dependencies, checklists and completion evidence. Start implementation here. |
| [Extracted brief](brief-extracted.md) | Competition requirements, deliverables, testing, rubric and uncertainties, with PDF page references. |
| [Step-by-step guide](step-by-step-guide.md) | Detailed experience, demo rules, setup, matching, gamification, tests, report and submission procedure. |
| [Browse-first experience](browse-first-experience.md) | Current catalogue/reservation and role-workspace specification; original proposal is historical. |
| [UI guidance](ui.md) | Text-only food cards, source palette, components and responsive/accessibility guidance. |
| [Official Round 2 brief](NEXUS-2026-UIUX-Round-2-Brief.pdf) | Authoritative competition document. |
| [Separate team notice](NEXUS_UIUX_Round2.pdf) | Submission notice, including an early-bonus statement not quantified in the brief. |
| [Round 1 proposal](../proposal/round-1-proposal.md) | Outdated concept/reference material; refine freely within the challenge. |
| [Round 1 proposal DOCX](../proposal/NEXUS%202026%20Round%201%20Proposal.docx) | Alternate proposal version; appendices differ from the Markdown. |
| [Proposal image references](../proposal/assets/wireframes/images/) | Existing Food Relay visuals. Use the selections and source distinctions in `ui.md`. |

If guidance conflicts, follow the user's latest instruction and official competition requirements. For project choices, use the roadmap for sequencing and paths, `ui.md` for design and the step-by-step guide for detailed behavior. Update related documents when a decision changes rather than leaving contradictory instructions.

## Intended folder structure and connections

```text
Nexus_UIUX/
  AGENTS.md                       agent discovery entry point -> agent.md
  agent.md                        repository context -> round 2/agent.md + roadmap
  round 2/
    agent.md                      this detailed instruction and document map
    brief-extracted.md            requirements reference
    step-by-step-guide.md         detailed execution reference
    ui.md                         visual design reference
    NEXUS-2026-UIUX-Round-2-Brief.pdf
    NEXUS_UIUX_Round2.pdf
  prototype/                      current prototype workspace
    docs/
      roadmap.md                  main implementation and progress document
      phases/                     eight existing phase folders and checklists
        phase-01-scope/phase.md
        phase-02-foundation/phase.md
        phase-03-core-journey/phase.md
        phase-04-matching-exceptions/phase.md
        phase-05-gamification/phase.md
        phase-06-inclusion/phase.md
        phase-07-testing/phase.md
        phase-08-release-submission/phase.md
    app/                          preserved first prototype
    app-v2/                       preferred user-requested second prototype
  proposal/                       Round 1 reference; preserve source assets
  project/                        legacy scaffold/reference; not the new app root
```

The roadmap and all eight phase folders/checklists now exist in the prototype documentation tree. V1 and the earlier four-role V2 have historical engineering records. The active three-role app at `prototype/app-v2/` has its own [direct-handoff verification](../prototype/docs/direct-handoff/verification.md). [Public V2 deployment](https://food-relay-nexus-v2.vercel.app) was verified on 12 December. The 13 December removal of community teams is locally verified but not yet deployed. Human validation and the report/video/submission package remain open; use the roadmap for task-level status. Do not duplicate app source per phase. The user explicitly requested a second design version: active iteration now uses `prototype/app-v2/`, while `prototype/app/` is preserved as the first version. The [current revision checklist](../prototype/docs/direct-handoff/phase.md) tracks the approved three-role flow. Open the linked phase documents through the [roadmap](../prototype/docs/roadmap.md).

All file references should be clickable relative Markdown links when targets exist. Label future paths as planned plain code until created, then add links. Each existing `phase.md` links back to the roadmap, root guidance and this instruction file; maintain those connections.

## Product and implementation boundaries

- Follow the [approved direct-handoff decision](direct-handoff-decision.md). Exactly three roles: **Donor, Volunteer and Recipient**. No receiving-partner account, community-centre stock, coordinator allocation or receipt gate.
- Target core journey: donor listing → recipient browses text-only cards (no food images), reviews food and selects actual quantity/public point/window → explicit reservation → volunteer accepts feasible delivery → donor checks handover → volunteer confirms pickup/arrival → recipient checks actual receipt → impact/feedback. The request-first implementation is the historical baseline; V2 now implements the browse-first journey.
- One fictional Colombo run links one donor, volunteer and recipient. Target: 12 offered, 4 selected/reserved, 4 carried and received, 8 available. Pickup 17:45 within 17:35–17:55; illustrative arrival 18:03 within recipient window 17:50–18:20. Show actual selectable availability before reservation; no silent reduction or repeated suggestion-acceptance gate. Distinct catalogue listings need selection-dependent state.
- Active app: prototype/app-v2. Preserve prototype/app and historical engineering evidence. V2 has role home pages and separate task routes; reviewer tools are separate from ordinary product navigation.
- Local registration accepts any valid email address, without an @foodrelay.demo restriction; saved accounts must retain that support after refresh. The shared header omits “FICTIONAL PROTOTYPE · V2” with Reviewer tools in the footer.
- Next.js/TypeScript, mobile-first, fictional data, local demo accounts and versioned localStorage. No production backend/authentication, SMS, live routing or model API. No-account entry must remain available to reviewers. Different browsers/devices do not synchronize.
- Recipient acceptance reserves only the agreed amount. Volunteer assignment and arrival do not count as delivered food. Only actual recipient receipt creates completed-handoff points, badge/mission progress and received-pack counts, once.
- Before-pickup cancellation releases reserved food; the 17:55 no-backup case closes and tells the recipient not to travel. After-pickup failure leaves carried food unconfirmed; never automatically put it back into donor availability or award success.
- The fictional agreed handoff point is public; no real home address or public recipient list. Exact directions belong in the recipient view and assigned volunteer run. Use the label Recipient instead of Community member.
- Missions, points, badges and impact remain in scope. The user removed community teams and all leaderboards on 13 December 2026; do not restore them. This intentionally departs from the brief’s leaderboard requirement; disclose that in the report. No speed/volume incentive or penalty for safe refusal. No recipient hardship ranking.
- A trusted person may assist with the same recipient food-selection/reservation flow. This is not a fourth coordinator account. English-only V2 still needs Sinhala/Tamil integration and fluent review.

## Phase and checkbox workflow

1. Read the roadmap and choose the next phase with unmet prerequisites. Recruit testers early; do not postpone scheduling until the testing phase.
2. Open the phase's existing dedicated folder and `phase.md` through the roadmap. Assign an owner and set its status when work actually starts.
3. Maintain links from the roadmap to each phase file and back to the roadmap, this file and relevant requirements/UI sections. Use the roadmap template for any agreed additional phase.
4. Break the phase into small `- [ ]` tasks and acceptance checks. Keep evidence, changed files, actual verification and limitations in that phase document.
5. Mark `- [x]` only for completed work supported by evidence. Leave partial tasks unchecked and explain remaining work. Never mark usability, deployment or submission complete from a plan alone.
6. Update the roadmap's phase tasks/status after meaningful work. A phase's overall checkbox is complete only when all required tasks and its exit criteria pass.
7. If scope, paths or design change, update the roadmap and relevant guide/UI instructions together. Preserve historical test observations; record what changed afterwards.

## Competition completion criteria

- Public, clickable core journey and meaningful working matching/gamification.
- Normal and exception usability scenarios recorded with **3-5 real testers per scenario**; the same people can test both. Record actual roles, tasks, outcomes, fixes and retests. Do not invent feedback or impact.
- Technical report: **up to 5 pages excluding references**, all six required sections, **2-4 KPIs** with baseline/target/assumption, disclosures and member roles.
- Narrated working-prototype video: **up to 5 minutes**, including real test findings and limitations.
- README containing the public prototype URL, access/demo steps and limitations; no login required.
- Report, README/link and uploaded video in one Google Drive folder with **Anyone with the link - Viewer** access; submit its link through the official portal and retain confirmation.

The brief states **14 December 2026, 11:59 PM** without an explicit timezone. Confirm through official communications and plan using Asia/Colombo. The separate notice mentions an unspecified early-submission bonus; do not invent its rules. The prototype now has local automated engineering checks. Public V2 deployment and anonymous browser checks were completed for the 12 December release. The team-free revision still needs deployment and anonymous verification; real-person tests and competition submission remain incomplete.
