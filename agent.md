# Food Relay: repository guidance

Active frontend: [prototype/app-v2](prototype/app-v2/README.md). Read the [Round 2 instructions](round%202/agent.md), [product specification](round%202/browse-first-experience.md), [UI guide](round%202/ui.md) and [roadmap](prototype/docs/roadmap.md).

Use exactly Donor, Volunteer and Recipient. Recipients browse text-only food cards, select food/quantity/public handoff, reserve, track volunteer delivery and confirm actual receipt. No food images, receiving partner, community teams or leaderboards. Keep missions, points, badges and actual received-food impact. See the product specification for quantities, privacy and failure rules.

This is a Next.js frontend prototype with fictional data and browser-local accounts/state. No production backend, authentication, messaging or live routing. Reviewer access must require no registration; Reviewer tools stays in the footer. Any valid email domain is accepted for local accounts.

By explicit user request, automated test files, scripts and Playwright configuration are removed. Do not add or run npm test suites unless asked. Use browser interaction/visual review, responsive checks and build checks for frontend work. Real-person competition usability sessions remain required and are tracked separately.

Keep current guidance concise. The user authorised removal of V1, the abandoned scaffold, old wireframe experiments, duplicate PDFs and automated verification archives. Git history retains prior versions; do not recreate those folders or require preserving V1. Keep the active app at its current path so hosting configuration remains valid.

Update the roadmap honestly after meaningful work. Do not claim human findings, translations, deployed access or submission without evidence. Preserve current user work and research/official source documents. Use the official brief for competition requirements and the product specification for the approved experience.
