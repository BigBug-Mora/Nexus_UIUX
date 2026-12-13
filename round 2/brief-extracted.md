# NEXUS 2026 UI/UX Round 2: extracted requirements

Read the practical plan next: [current roadmap](../prototype/docs/roadmap.md).

**Implementation note, 13 December 2026:** this document preserves the official requirements, including leaderboards. The user intentionally removed community teams and all leaderboards from active V2. That product decision does not change the brief; the report/video must disclose the omission. See the [current product specification](browse-first-experience.md).

Source: [Official Round 2 brief](NEXUS-2026-UIUX-Round-2-Brief.pdf), all 10 PDF pages, visually reviewed. This is a structured extraction and paraphrase, not a verbatim transcript. Page references below refer to PDF pages. The separate [Round 2 team notice](NEXUS_UIUX_Round2.pdf) is identified separately so its extra instructions are not confused with the brief.

## 1. Purpose and dates (pages 1-2)

- Theme: **DEVELOP: Build & Test Your Prototype**.
- Turn the Round 1 concept into a high-fidelity, interactive experience reviewers can click, test and inspect.
- A full product is not required. At least one core journey must genuinely work end to end; a more complete, polished prototype is encouraged.
- Round period: **1-14 December 2026**.
- Submission deadline: **14 December 2026, 11:59 PM**. The brief does not explicitly state a timezone; confirm through official team communications. Plan the team's work in Asia/Colombo and submit early.
- Top **6 teams** advance to the Grand Finale.
- Scores reset each round. Late submissions are not accepted.

## 2. Required prototype experience (page 3)

| Requirement | What the brief asks for |
| --- | --- |
| Interactive prototype | High-fidelity and clickable; Figma, Framer or coded. Cover donors, volunteers and recipients. |
| AI matching logic | Show matching or decision logic working. Clear rules and sample data may simulate it. |
| Gamification | Missions, points, badges, leaderboards and impact tracking; tie each to a behavior. |
| Design for everyone | Make accessibility, language, low-end-device support and recipient dignity visible in screens. |
| End-to-end journey | Reviewers must follow one donation from listing through collection to impact feedback. Static screens are insufficient. |
| Data honesty | Use fictional or clearly labelled synthetic data without real personal details. Disclose simulated AI behavior in the report. |

## 3. Submission package (page 4)

Place all three deliverables in **one Google Drive folder**. Give **Anyone with the link - Viewer** access and submit that folder link through the official portal.

| Deliverable | Required format and access |
| --- | --- |
| Technical report | One PDF, maximum **5 pages excluding references**, with the six sections below. |
| Working prototype | One prototype link and a short README containing the link and any login details. A public/view-only browser link is preferred. Evaluators must be able to open it **without login or installing software**. |
| Demo video | Narrated screen recording, maximum **5 minutes**, uploaded to the folder as a video file. |

Evaluators start with the report and video, then use the prototype link to confirm it works. A Vercel link fits the hosted-web-app option, but does not replace the report, video, README or Drive-folder submission.

## 4. Six technical-report sections (page 5)

1. **Problem and validation:** chosen problem, affected people, root causes and evidence gathered since Round 1.
2. **Solution and design:** core-flow diagram, design system and key decisions, including accessibility, language and dignity.
3. **AI and gamification:** for each feature, describe its function, needed data, what the user sees, limitations and risks.
4. **Prototype and testing:** what was built, how to open it, usability results and honest limitations.
5. **Feasibility and impact:** **2-4 KPIs**, each with a baseline, target and assumption; include a realistic build path.
6. **Disclosures and references:** datasets, libraries, assets, icons, AI tools, each member's role and a privacy note. Ground rules also require disclosure of fonts and other third-party tools/sources.

## 5. Demo-video content (page 6)

Cover these five topics in any useful order:

1. The problem: affected people and why it matters.
2. The solution: what it does and how AI and gamification shape it.
3. The prototype in use: an actual walkthrough of one complete journey, rather than slides or screenshots.
4. Usability results: tester difficulties, exception cases and subsequent changes.
5. Limitations and next steps: what is missing and what real deployment needs.

Production quality and advanced editing do not score. Give the working walkthrough the most attention.

## 6. Testing requirements (page 7)

Test with real people in **two scenarios**:

- **Normal:** complete the core journey on a typical phone: list, match, collect and view impact.
- **Stress/exception:** examples include an unsafe listing, no volunteer accepting, or poor connectivity. These are examples; the brief does not require all three.

For **each scenario**, record:

| Record | Details |
| --- | --- |
| Participants | Who tested: **3-5 people**, and their roles. Use anonymous IDs in shared evidence. |
| Task | What participants were asked to do. |
| Result | Observed completion, errors or time. |
| Changes | What was fixed afterwards. |

The brief does not say the two scenarios need separate sets of participants. A practical plan is the same 3-5 real testers completing both, with results recorded separately. Record tests: unsupported usability claims lose marks. Distinguish actual feedback from assumptions, and never present simulation as real-world impact.

## 7. Evaluation rubric (page 8)

| Criterion | Marks | What strong work demonstrates |
| --- | ---: | --- |
| Problem understanding and validation | 10 | Specific problem, root causes and credible evidence from donors, volunteers and recipients. |
| AI and gamification design | 20 | Features address real pain points; limits, fairness and safety are stated. |
| Working prototype and UX | 30 | End-to-end core journey accessible by link; greater completeness earns more. |
| Usability testing and iteration | 15 | Two scenarios, real testers, recorded observations and subsequent changes. |
| Accessibility, inclusion and dignity | 10 | Device constraints, language and recipient dignity are visible in the UI. |
| Feasibility, KPIs and impact | 10 | Realistic implementation path, measurable indicators and considered risks. |
| Integrity, disclosure and clarity | 5 | Sources and tools declared; clear writing; no fabricated data. |
| **Total** | **100** | |

## 8. Ground rules (page 9)

- Build from Round 1; refining or pivoting parts is permitted while continuing to address the challenge.
- Every figure needs a source or a clear assumption label. No fabricated data.
- Cite third-party sources, assets, icons, fonts, libraries and tools. AI support is permitted; the team must explain and defend its work.
- Work must be original. Copying or reskinning an existing application is prohibited.
- Respect privacy, food safety and responsible technology use. Use fictional or anonymised data; do not incentivise unsafe food sharing.
- Expensive tools, unnecessary AI or points, polished editing, team size and unsupported impact claims are not rewarded. Simpler methods are acceptable when justified.

Page 10 closes with an emphasis on proving that the screens work for people; it adds no submission requirement.

## 9. Additional team notice (separate one-page PDF)

The notice repeats the single-Drive-folder package and Viewer permissions. It points teams to [the official submission page](https://nexus.rotaractmora.org/ui-ux/submit) for the brief. This URL was transcribed from the supplied notice; the current portal workflow was not verified here.

The notice additionally says **early submissions receive additional points**. It gives no bonus amount or early-submission cutoff, and the 100-mark brief rubric does not explain a bonus. Submit early where possible and confirm the details with the organisers rather than inventing a scoring rule.

## 10. Items the documents leave open

- Exact deadline timezone, early-bonus rules and current portal form details.
- No mandatory backend, live AI model, specific coding framework or Figma file requirement is stated.
- No fixed screen count, prescribed UI theme, video resolution, report filename or report template is stated.
- No requirement to implement a production food-redistribution service. The prototype must still behave coherently and demonstrate the required experience.

These are boundaries of the supplied documents, not permission to skip the explicit requirements above.
