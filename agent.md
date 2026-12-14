# Food Relay: repository guidance

Active frontend: [prototype/app-v2](prototype/app-v2/README.md). Read the [Round 2 instructions](round%202/agent.md), [product specification](round%202/browse-first-experience.md), [UI guide](round%202/ui.md), [AI features and simulation scope](round%202/ai-features.md) and [roadmap](prototype/docs/roadmap.md).

Submission materials belong in `submission/`. Its [technical report](submission/technical-report.md) is the Markdown source for BIGBUG's required report PDF, not an additional competition deliverable. Keep it factual and limited to the brief's six sections. Final packaging also requires the [prototype link/short README](submission/README.md) and narrated video, as specified in the official brief.

## Submission agenda reminders

Read the [submission agenda and reminder template](prototype/docs/submission-agenda.md). Start future project replies with a short reminder of its unchecked submission tasks, even when a teammate asks about something else, then handle the requested work. Do not block work for the reminder or repeat completed tasks. Keep the agenda current with evidence. Preserve the Markdown report source; a checked five-page PDF is now in `submission/`. The team performs browser checks; do not open Chrome unless explicitly requested.

## Video submission scripts

Write a video submission script only when requested. Before drafting, review all project-owned source/code files in the active app and all project documentation, including the official competition brief. Prioritise the [AI features document](round%202/ai-features.md), [roadmap](prototype/docs/roadmap.md), [product specification](round%202/browse-first-experience.md), [UI guide](round%202/ui.md), [app README](prototype/app-v2/README.md), and every current file in [submission](submission/), especially the [technical report](submission/technical-report.md) and [prototype-access README](submission/README.md). Exclude dependencies and generated build files from the code review.

Use the current implementation and recorded evidence to produce the requested script, rather than relying on chat memory, an old proposal or a generic template. Reconcile the narration and on-screen steps with the AI simulations, actual role flows, roadmap status and submission report. Follow the brief's five-minute limit and required video topics, accurately distinguish implemented/simulated/planned behavior, and do not invent test findings or claim unverified functionality. Do not open Chrome unless explicitly requested.

## Fundamental product rule

Build every role as a believable working service experience. Judges entering Donor, Volunteer or Recipient must see populated, coherent food, requests, deliveries and history, with the normal actions that role would use. Use working fictional records shared consistently across roles and preserved through navigation and refresh. Delivery lists contain deliveries that open their own actionable detail pages; never substitute numbered stage demonstrations, read-only examples or tutorials for actual records.

Keep normal role screens in the user's perspective. Do not label their content or activity as "prototype", "sample", "example" or "demo", or insert reviewer explanations into task flows. Keep implementation limitations, fictional-data disclosures, simulation controls and reviewer instructions in Reviewer tools and submission documentation. Preserve honest task information such as estimated arrival, pending confirmation, food safety and unresolved outcomes; never imply an unimplemented feature works. This rule guides future design and implementation decisions.

Use exactly Donor, Volunteer and Recipient. Recipients browse text-only food cards, select food/quantity/delivery, reserve, track volunteer delivery and confirm actual receipt. No food images, receiving partner, community teams or leaderboards. Keep missions, points, badges and actual received-food impact. See the product specification for quantities, privacy and failure rules.

This is a Next.js frontend prototype with fictional data and browser-local accounts/state. No production backend, authentication, messaging or live routing. Reviewer access must require no registration; Reviewer tools stays in the footer. Any valid email domain is accepted for local accounts.

By explicit user request, automated test files, scripts and Playwright configuration are removed. Do not add or run npm test suites unless asked. Use browser interaction/visual review, responsive checks and build checks for frontend work. Real-person competition usability sessions remain required and are tracked separately.

Keep current guidance concise. The user authorised removal of V1, the abandoned scaffold, old wireframe experiments, duplicate PDFs and automated verification archives. Git history retains prior versions; do not recreate those folders or require preserving V1. Keep the active app at its current path so hosting configuration remains valid.

Update the roadmap honestly after meaningful work. Do not claim human findings, translations, deployed access or submission without evidence. Preserve current user work and research/official source documents. Use the official brief for competition requirements and the product specification for the approved experience.
