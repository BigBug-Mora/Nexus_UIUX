> Historical centre-based design. Superseded by the [three-role decision](direct-handoff-decision.md). Keep as prior planning/evidence, not current instructions.

# Round 2: step-by-step Next.js prototype guide

**Current implementation:** the user-requested [second prototype](../prototype/app-v2/README.md) lives at `prototype/app-v2/`. It adds welcome/demo registration/sign-in and separate role/task pages, with no-account reviewer entry. The original `prototype/app/` commands and route examples below describe the first build plan; follow the V2 README for current launch/navigation. Real backend authentication remains outside this competition prototype.

Use the [main roadmap](../prototype/docs/roadmap.md) for phase order and progress, [Round 2 agent instructions](agent.md) for the file map, and [UI guidance](ui.md) for design. The original app path is `prototype/app/`; active V2 iteration uses `prototype/app-v2/`. Both replace the older `project/prototype/` suggestion.

**Build a mobile-first food-handoff prototype in Next.js, use fictional data and browser state, deploy it publicly on Vercel, test it with real people, then submit the report, README/link and video together.** A real backend is unnecessary for this competition prototype.

Read the [extracted brief requirements](brief-extracted.md) for the full rules, rubric and page references. The [official brief](NEXUS-2026-UIUX-Round-2-Brief.pdf) controls requirements. The [Round 1 proposal DOCX](../proposal/NEXUS%202026%20Round%201%20Proposal.docx) and [working proposal Markdown](../proposal/round-1-proposal.md) are background, not a fixed specification. Both were reviewed; their appendices differ, so do not treat their community anecdotes as newly validated evidence.

## 1. Lock the scope and submission plan first

Keep the strongest Round 1 idea: **a donation is useful only when a volunteer can deliver it to a partner that can receive it, and the recipient gets a confirmed update before travelling**.

Use one Colombo catchment, sealed and labelled bakery packs, one receiving partner and one pickup/drop-off per run. Keep donors, volunteers and recipients visible. Add a small partner/coordinator view because someone must confirm receipt and allocate stock.

| Keep from Round 1 | Improve for Round 2 |
| --- | --- |
| Receiving windows and capacity | Show available, held and accepted quantities clearly. |
| Explainable matching | Recalculate results when demo inputs change; show why a match fails. |
| Partner-confirmed receipt | Continue through household collection and impact feedback. |
| Private partial allocation | Let recipients accept or decline the actual quantity. |
| Safety-conscious recognition | Make all five required gamification elements visible and functional. |
| Language and low-data intentions | Implement them in screens; record what was actually tested. |

New recommended additions: a role switcher, resettable scenarios, a simulated clock, a timestamped activity timeline and clear next actions. These are implementation choices, not extra organiser requirements.

**Done when:** the team agrees on the journey below, assigns owners and schedules 3-5 real testers immediately. Deadline in the brief: **14 December 2026, 11:59 PM**, timezone unstated. Confirm timezone and submit early; the separate notice mentions an unspecified early-submission bonus.

## 2. Write the one complete demo story

Use a fixed fictional evening so the demo still works after the calendar deadline:

1. Partner opens a receiving window: 17:50-18:20, capacity 20 bread packs.
2. Donor lists 12 sealed bread packs, ingredients/handling details and pickup 17:35-17:55.
3. Recipient requests 4 packs. Status is **Awaiting confirmed stock**, with no promise to travel yet.
4. Volunteer sees the load, both stops, estimated pickup 17:45, arrival 18:03 and the reason it fits.
5. Volunteer accepts. One assignment is created and 12 units of receiving capacity are held, leaving 8.
6. Donor/volunteer confirm pickup. The run changes to **In transit**.
7. Partner checks the delivery and accepts 12 packs. Volunteer check-in alone cannot do this.
8. Partner confirms 3 packs for the household's request of 4. UI explains the demo allocation policy.
9. Recipient sees 3 confirmed packs, ingredient details, landmark and collection window; accepts or declines privately.
10. Partner records collection. Donor sees 12 accepted packs; volunteer sees one confirmed handoff/credit; recipient collection records 3 packs separately.

**Done when:** every step has an actor, screen, action and visible result. No disconnected dashboard statistics.

## 3. Sketch the screens before coding

Prefer a small set of reusable views. Routes below are suggestions; combine related screens if that makes the flow clearer.

| View | Main content/action |
| --- | --- |
| `/` | Short purpose, fictional-data notice, choose role, start/reset scenario. No real login. |
| `/donor` | Create/edit offer, inline validation and reusable details. |
| `/donor/offers/[id]` | Current status, pickup window, assigned volunteer and receipt. |
| `/volunteer` | Feasible runs, time/load information and unavailable-match reasons. |
| `/volunteer/runs/[id]` | Why suggested, accept/decline, pickup, delivery progress, cancel/report issue. |
| `/partner` | Receiving capacity/window, expected runs and incoming checks. |
| `/partner/requests` | Confirm accepted stock, allocate requests, record phone/in-person requests and collections. |
| `/recipient` | Request quantity and suitability needs; pending/confirmed/partial status. |
| `/recipient/collection` | Private confirmation, actual quantity, window, text directions, accept/decline. |
| `/impact` | Missions, points, badge criteria, opt-in team leaderboard and measured demo totals. |

Use mobile layouts first, a clear heading and one prominent next action per state. Keep the role switcher in a labelled demo toolbar, separate from normal product navigation.

**Done when:** a teammate can trace the full story and exception on sketches without guessing where to go.

## 4. Set up Next.js and a small design system

Create the app under `prototype/app` from the repository root:

```powershell
npx create-next-app@latest prototype/app --ts --tailwind --eslint --app --src-dir --use-npm
Set-Location prototype/app
npm run dev
```

Use a Node.js version supported by the generated Next.js release. Commit the lockfile. Check the generated package scripts rather than assuming a particular lint command exists. Setup reference: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation).

Define shared colors, type sizes, spacing, focus styles and components: button, form field, quantity input, status badge, donation card, timeline, alert, confirmation dialog and impact card. Choose an original visual identity; the competition PDF's green styling is not a required product theme.

Suggested source structure:

```text
src/app/                 routes and layouts
src/components/          reusable UI
src/demo/seed.ts         fictional users, offers, windows and scenarios
src/demo/provider.tsx    shared client state, reducer and persistence
src/demo/matching.ts     eligibility and ranking rules
src/demo/selectors.ts    quantities, status and impact calculations
src/i18n/               English, Sinhala and Tamil interface text
```

**Done when:** shared UI works on a narrow phone screen, by keyboard and with visible form labels.

## 5. Implement a coherent demo without a backend

Use a client-side React Context/reducer shared above all role routes. Store synthetic records in a versioned `localStorage` key after client hydration. Seed only when no valid saved state exists; provide **Reset demo** and **Load exception scenario**.

Keep IDs and references for offers, partners, volunteers, runs, requests, allocations, collections and reward events. Store quantities separately: offered, held capacity, partner-accepted, allocated and collected. Derive totals from records instead of writing unrelated numbers into cards.

| Entity | Minimum states |
| --- | --- |
| Donation/run | Draft -> Available -> Assigned -> Picked up -> Partner accepted; branches: Held for review, Cancelled/Closed, Rejected. |
| Household request | Pending stock -> Allocated/Partially allocated -> Accepted -> Collected; branches: Declined, Unfilled/Expired. |

Enforce these rules in state transitions:

- One active run per offer; repeat clicks cannot create duplicate assignments or points.
- Acceptance needs enough partner capacity. Cancellation releases held capacity once.
- Pickup does not equal receipt. Only partner confirmation increases accepted stock.
- Available stock = accepted quantity minus collected quantity minus active uncollected allocations.
- Allocation cannot exceed available stock; decline/expiry releases the uncollected allocation.
- Rejected/closed batches generate no available stock, successful-handoff credit or recipient confirmation.
- Refresh and switching roles preserve the same scenario. Do not overwrite saved state during initial hydration.

All roles interact **in one browser session**. State is not shared across different devices or incognito sessions; disclose this in the README. This is acceptable demo behavior, but do not claim live coordination.

Use in-app notification previews, a local image preview and text route estimates. Label them simulated. No real SMS, geolocation, database, authentication, live map, payments or model API is needed. Do not claim offline support merely because localStorage exists; a loaded-page connectivity simulation is narrower than full offline loading.

**Done when:** changing one role's state updates the other views and a reset reliably restores the starting scenario.

## 6. Make matching visibly work

Label it **Simulated AI-assisted matching - rules and fictional route estimates**. Use deterministic logic the team can explain.

1. Check required information and eligible demo food category. Incomplete/questionable listings go to review.
2. Check partner category acceptance and remaining capacity.
3. Check vehicle/load fit and volunteer availability/travel preference.
4. Calculate pickup and delivery times from the scenario clock, travel estimates and handling durations. Include waiting if a receiving window has not opened yet.
5. Exclude runs that miss either window. Rank feasible runs by remaining arrival buffer, using shorter travel as a tie-breaker. Label this ranking as the team's demo heuristic.
6. Explain the result: for example, “12 packs fit your motorcycle; arrival 18:03 leaves 17 minutes before receiving closes.”

Include at least one eligible candidate and alternatives blocked by load or closing time. Let a reviewer change a relevant input or load a scenario and see the explanation change. Show **No feasible match** and a useful next action rather than suggesting an impossible run.

Food suitability is a human-reviewed constraint, never an AI safety certificate. Keep household identities out of ranking. Show ETA uncertainty; allow decline and cancellation without punishment.

**Done when:** matching responds to inputs, the result explains itself, and impossible assignments cannot proceed.

## 7. Add the required gamification and honest impact feedback

| Element | Demo behavior | Guardrail |
| --- | --- | --- |
| Mission | Optional team goal, e.g. 5 confirmed handoffs this demo week. | Count confirmed handoffs only; label the target as a design assumption. |
| Points | Add one contribution credit when the partner accepts a completed run. | Award once; no speed or volume bonuses. |
| Badge | Unlock a first-confirmed-handoff badge; show criteria. | No badge for merely posting an offer. |
| Leaderboard | Opt-in fictional teams compared with a stated capped scoring rule. | No recipient ranking; disclose seeded team history. |
| Impact | Show accepted packs, collected packs and confirmed handoffs separately. | Synthetic demo totals are not actual meals served, carbon savings or real-world impact. |

Existing seeded history must be labelled and separate from the current run's change. A cancelled or rejected run must not advance success counters. If a confirmed receipt is corrected, recalculate related totals/rewards.

**Done when:** the complete journey visibly changes progress and impact once, while the exception does not.

## 8. Make inclusion visible in the actual interface

- Add English/Sinhala/Tamil switching for core labels and critical status/action messages. Have fluent speakers review translations; disclose anything incomplete or unreviewed.
- Use readable type, strong contrast, generous touch areas, semantic labels, keyboard access, visible focus and text alongside status colors. Announce important status changes accessibly.
- Keep essential details in text; avoid map-only directions, large animation dependencies and mandatory image downloads. Check a typical phone and a slow network.
- Keep recipient confirmations private; no public household names, photos, hardship scores or humiliating copy. Explain partial allocations and provide a decline action.
- Show when information was last confirmed. For a connectivity simulation, retain the last confirmed state and label unsent actions as pending; never show a successful submission that did not occur.
- Provide partner-assisted phone/in-person request entry drawing from the same demo stock.

**Done when:** inclusion can be demonstrated on screen, not only described in the report.

## 9. Build and test an exception before adding extras

Primary exception: **volunteer cancels before pickup; no replacement can meet the cutoff**.

1. Start from an assigned run and let the volunteer cancel.
2. Release held capacity and show the donor that reassignment is being checked.
3. Recalculate candidates using the scenario time; none fits.
4. Close the pickup, explain the reason and leave no active assignment.
5. Keep household requests unconfirmed; explicitly say the food is unavailable rather than sending a collection promise.
6. Award no successful-handoff point or impact increment. Show a clear recovery route or reset.

Also verify that incomplete listings are held for review and partial allocations cannot overdraw stock. Poor-connectivity simulation is an optional extra after the required normal and chosen exception paths work.

**Done when:** testers can understand the failure and next action without inventing their own workaround.

## 10. Run recorded usability tests with 3-5 real people

Recruit people with donor, volunteer and recipient/community-organiser perspectives where possible. Record their actual roles; if they are convenience testers role-playing, say so. Use the same group for both scenarios if practical. Obtain permission for observation/recording and keep identifiable raw material out of the public submission.

Ask neutral tasks: “List this batch and find its pickup status,” “Choose a run and explain its cutoff,” “Decide whether this partial allocation is useful,” and “Handle cancellation without a feasible backup.” Do not coach people through the interface. Ensure the test sessions collectively cover the full normal journey and the exception, with 3-5 participants recorded for each scenario.

Use this evidence table, one row per participant/task/scenario:

| ID and actual role | Scenario/task | Completed unaided? | Time/errors/observation | Change made | Retest result |
| --- | --- | --- | --- | --- | --- |
| To be recorded | To be recorded | Not tested | Not measured | Pending | Not tested |

Fix the main problems, then retest affected tasks. Preserve anonymised notes and before/after screen evidence; prepare a concise summary for the report and video. Observations collected now can support “evidence since Round 1”; the old desk research cannot substitute for new tests.

**Done when:** both scenarios have real observations, recorded fixes and honest limitations. Never fill the table with invented results.

## 11. Deploy to Vercel and check public access

1. Run the generated lint script if present, a TypeScript check and `npm run build`; fix relevant failures.
2. Check the core state rules, especially cancellation, allocation limits and duplicate reward prevention. A small automated check is useful for these calculations; verify UI behavior manually on a phone too.
3. Push the app source to the team's repository. Import it in Vercel with the project root set to **`prototype/app`**, and use the detected Next.js settings.
4. Publish a production deployment. Inspect Deployment Protection so the submitted URL opens without a Vercel account or password. Verify access in a logged-out/incognito browser rather than relying on your signed-in session.
5. Test that URL on mobile: start, switch roles, complete the journey, refresh a nested route, run the exception and reset. Each new browser should initialise its own demo safely.
6. Record the stable production URL in the report and submission README. Keep it available through judging; avoid last-minute behavior changes after recording the video.

References: [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Deployment Protection](https://vercel.com/docs/deployment-protection).

**Done when:** a person without your accounts can open the link and finish both scenarios without installation.

## 12. Write the report in five pages, plus references

Use all six required section names. Suggested page allocation:

| Page | Content |
| --- | --- |
| 1 | Problem and validation: scope, three affected groups, credible historical evidence and new observations. |
| 2 | Solution and design: core-flow diagram, small design system, inclusion/dignity decisions. |
| 3 | AI and gamification: rules, data, visible UI, feature purposes, fairness, safety and limits. |
| 4 | Prototype and testing: public link/access, two scenario results and changes with evidence. |
| 5 | Feasibility and impact; disclosures: KPIs, realistic next build stages, limitations, member roles, tool/asset declaration and privacy note. |
| References after page 5 | Source/asset/font/library/tool citations. Keep substantive required content within the five-page body. |

Choose 2-4 KPIs. These are **suggested targets to agree before testing**, not measured achievements:

| KPI | Baseline | Proposed target | Assumption/limit |
| --- | --- | --- | --- |
| Unaided normal-task completion | First test: to be measured | At least 80% on retest | Small usability sample; report numerator/denominator. |
| Correct cutoff identification | First test: to be measured | Every tester can identify it | Checks comprehension, not actual on-time delivery. |
| Exception handled without a false collection promise | First test: to be measured | Every tester reaches a clear closed/unavailable state | Scenario-specific prototype evidence. |
| Real partner-confirmed on-time handoff rate | Unknown; needs pilot | Team/partner to agree after baseline | Future field KPI, not established by synthetic runs. |

For feasibility, distinguish today's browser-only prototype from a future rollout needing partner-approved procedures, authentication, shared storage, real notifications, audit records and verified operational data. Recheck any old research claim before presenting it as current. Remove or qualify unsupported community claims; do not turn a proposed waiver into a claim of legal protection.

**Done when:** the report has all six sections, genuine test findings, 2-4 complete KPI definitions and explicit simulation disclosures.

## 13. Record a narrated video under five minutes

Suggested running order: 0:00-0:25 problem; 0:25-0:45 solution; 0:45-3:20 actual complete prototype journey with matching and gamification; 3:20-4:05 exception; 4:05-4:40 real test results and fixes; 4:40-4:55 limits and next steps.

Record the deployed app, including the recipient outcome. State that data and AI behavior are simulated. Show what testers struggled with and what changed. Prioritise a legible cursor, readable phone-sized UI and clear voice over advanced editing.

**Done when:** the video is an uploaded playable file, has voice, covers all five required topics and is no longer than five minutes.

## 14. Package and submit the full entry

Create one Google Drive folder containing:

```text
Technical-Report.pdf
README.txt             production URL, no-login instructions, demo steps and limitations
Demo-Video.mp4          or another reliably playable uploaded video format
```

Names above are suggestions, not mandated filenames. README content should explain role switching, normal/exception scenario controls, reset, fictional data, simulated matching and the one-browser state limitation. State “No login required”; never include personal account credentials.

Set the folder to **Anyone with the link - Viewer**. Open the folder and every item signed out. Confirm the report link, video playback and prototype access. Submit the **Drive folder link** through the official portal, then retain the confirmation. Do not submit only the Vercel link.

**Done when:** the portal confirms submission and all three deliverables remain publicly viewable as intended.

## Suggested remaining schedule: 12-14 December 2026

| Date, Asia/Colombo | Priority |
| --- | --- |
| 12 December | Lock scope, book testers, sketch, build shared state and the full normal journey; deploy early. |
| 13 December | Finish matching, all gamification elements, inclusion and exception; test with real people and fix problems; draft report. |
| 14 December, early | Retest, final public-link checks, finish PDF/video/README and submit with a buffer. |

If time is tight, cut decorative animation, live integrations, extra catchments and advanced analytics first. Protect the complete journey, matching explanation, five gamification elements, visible inclusion, two real-person test scenarios and all submission deliverables.

## Final checklist

- [ ] One donation works from listing through pickup, partner receipt, recipient collection and feedback.
- [ ] Donor, volunteer and recipient journeys are visible; partner confirmation controls stock.
- [ ] Matching reacts to inputs and clearly identifies simulated behavior.
- [ ] Missions, points, badges, leaderboard and impact have purposes and working states.
- [ ] Accessibility, language, low-data considerations and dignity appear in the UI.
- [ ] Both scenarios have recorded tests with 3-5 real people, observations and fixes.
- [ ] Public Vercel URL works without login; synthetic state resets reliably.
- [ ] Report is at most five pages excluding references and includes all six sections and 2-4 KPIs.
- [ ] Video is narrated, under five minutes and shows the deployed prototype in use.
- [ ] All tools, sources, assets, roles, privacy limits and assumptions are disclosed.
- [ ] Drive folder contains report, README/prototype link and video; Viewer access checked signed out.
- [ ] Folder link submitted through the official portal before the confirmed deadline.

This guide is a plan, not a claim that the app, user testing, deployment or competition submission has already been completed.
