# Food Relay

**NEXUS 2026 UI/UX Competition - Round 2 Technical Report**  
**Team:** BIGBUG  
**Prototype:** [nexus-uiux.vercel.app](https://nexus-uiux.vercel.app/)  
**Date:** 14 December 2026

## 1. Problem and validation

Food Relay addresses the coordination between people with surplus food, volunteers who can transport it, and recipients who want to choose suitable food. Our initial scope is a fictional Colombo community, using Pettah and Maradana as pickup areas.

The problem involves three connected decisions. A donor needs to describe available surplus and arrange collection within a limited window. A volunteer needs to know whether the load and journey fit their capacity and time. A recipient needs clear food contents, quantity and delivery information before committing to a reservation.

Our Round 1 desk research identified local evidence for this coordination problem. Reitemeier, Aheeyar and Drechsel's Colombo stakeholder study describes concerns around hygiene, responsibility, transport and short redistribution windows [1]. Its findings are historical and do not establish present-day demand for our prototype. The 2024 census also documents variation in digital literacy, supporting the need to evaluate understandable interfaces rather than assume equal digital access [2].

Round 2 refined the earlier receiving-partner concept into direct donor-to-recipient delivery supported by volunteers. Recipients now browse and choose food themselves. One reservation refers to one listing, with explicit quantities, a chosen delivery location and recipient-confirmed receipt.

The design focuses on helping recipients express food preferences, making volunteer fit explanations understandable, and distinguishing reserved food from confirmed delivery. These form the basis of the proposed evaluation metrics in section 5.

## 2. Solution and design

Food Relay is a responsive, interactive frontend with exactly three roles: Donor, Volunteer and Recipient. The complete journey is:

```text
Donor publishes food and pickup details
                    ↓
Recipient chooses food, quantity and delivery location, then reserves
                    ↓
Donor confirms the reserved packs are ready
                    ↓
Volunteer reviews the delivery and accepts
                    ↓
Donor checks handover → Volunteer confirms collection and arrival
                    ↓
Recipient confirms the quantity actually received
                    ↓
Received-food impact, points and achievement progress update
```

**Recipient choice.** Text-only cards show food identity, pack contents, availability, pickup information and ingredients. Recipients can browse with filters or enter the food-finding chat. Recommendations open the corresponding food details page, where recipients choose quantity and an exact address or meeting place, review the selection and reserve. Chat does not reserve automatically. Delivery is pending until donor confirmation and volunteer acceptance; estimated arrival appears after assignment.

**Donor control.** Donors publish actual surplus, including quantities, ingredients, packaging/storage information and pickup details. Available, reserved, collected and received quantities remain distinct. Preparation confirmation precedes volunteer acceptance, while the physical handover check remains a separate action. Offers can be closed without cancelling their existing deliveries.

**Volunteer decisions.** Available deliveries are organised around editable starting area, carrier capacity, today's comfortable load limit and available-until time. A suggested delivery, alternatives and fit reasons support comparison. The review page shows both stops, the exact destination, estimated commitment and acceptance constraints. After acceptance, the current stop and next action take priority. Each volunteer can hold one active delivery at a time.

**Design system and inclusion.** The interface uses warm paper backgrounds, dark readable text, teal delivery panels, lime actions, labelled controls and a consistent spacing system. Desktop side navigation becomes labelled bottom navigation on phones. Keyboard focus, error messages and text equivalents for map/status information support access; food photographs are omitted. Core touch targets are designed around 44 pixels. These design provisions do not establish comprehensive accessibility compliance. The current interface is English-only; Sinhala/Tamil translation, fluent review and low-end-device evaluation remain incomplete.

**Dignity and privacy.** Recipients choose food without public hardship rankings. Volunteers can review the exact delivery destination before accepting; donors do not see recipient addresses. Ingredient and dietary labels repeat donor information and do not certify allergy safety. Users may cancel or refuse unsuitable food without a points penalty. Only positive recipient-confirmed receipt creates completed impact. Partial receipt counts the actual amount, and collected-but-unreceived food remains unconfirmed.

## 3. AI and gamification

### AI feature 1: recipient food-finding chat

The chat helps a recipient express needs in ordinary language and compare published food. A separate page opens from the chat entry on Browse. Its prepared 14-message conversation demonstrates a vegetarian request for three people, clarification about cooking, a vegetable rice recommendation, ingredient questions, a vegetable alternative and the path to reservation.

The interface presents text-only food recommendation cards with pack contents, current stock, donor area, pickup window, ingredients and a reason for the suggestion. Each card opens its own listing's existing reservation interface. Closed, expired or depleted listings lead back to current food browsing. History and scroll position are retained per account in the current browser tab.

Inputs are the conversation and the shared listing records. The composer and suggested questions use scripted topic rules for ingredients, alternatives, vegan options, quantities, delivery and reservation information. This is a disclosed simulation, not a live language model or general conversational understanding. A future service could use language understanding to interpret requests while application rules enforce availability and explicit reservation.

Risks include misinterpreted preferences, changing stock and inappropriate dietary assumptions. Cards use current records, ingredient information stays visible, and a pack is not treated as one serving unless the donor specifies it. No allergy-safety certification, automatic substitution or confirmed delivery is promised by the chat.

### AI feature 2: volunteer delivery recommendations

Recommendations help volunteers compare donor-confirmed requests against their capacity, comfortable load limit, available time and estimated journey. The interface shows one suggestion, other suitable deliveries and excluded options with reasons. Volunteers can change preferences, review a delivery and decide whether to accept.

Inputs are listing quantity and pickup windows, delivery records, volunteer preferences and fictional area-based travel estimates. Rules first exclude infeasible options. Ranking then prioritises options with at least ten minutes of pickup slack, followed by shorter estimated total commitment, remaining pickup slack and a stable record-ID tie-breaker. These are prototype design choices, not empirically validated optimal weights or predictions.

Acceptance rechecks the constraints and saves the delivery's timing/capacity plan. Later preference changes do not alter an existing assignment. There is no trained model, live traffic, geocoding or route optimisation. Custom-address estimates are illustrative. A real service would need validated travel inputs and evaluation for systematic disadvantage to distant areas or volunteers with smaller vehicles. The interface explains its recommendation without ranking named volunteers or recipients.

### Gamification

| Mechanic | Supported behaviour, inputs and visible feedback | Limits |
| --- | --- | --- |
| Missions and personal milestones | Recipient-confirmed handoff counts advance personal progress toward the next contribution milestone. | No completion progress for an unreceived delivery; no pressure to bypass checks. |
| Care points | Donor and volunteer receive 20 points per positive recipient-confirmed handoff, shown in their personal Impact views. | Fixed credit per handoff, awarded once; no speed or food-volume bonuses. |
| Badges | Role-specific badges recognise 1, 5, 10 and 25 confirmed handoffs, with earned/locked states and next-level progress. | No recipient badges, public failure counts or ranking of need. |
| Impact tracking | Actual received packs and confirmed handoffs appear in personal summaries. | Partial receipt counts only accepted packs. Fictional activity is not measured community impact. |

All gamification inputs come from delivery outcomes and account ownership. New accounts do not inherit another account's achievement credit. Community teams and leaderboards were deliberately omitted in favour of personal progress. This is an intentional departure from the brief's leaderboard requirement, not a claim of full compliance with that item.

## 4. Prototype and testing

**Access:** [https://nexus-uiux.vercel.app/](https://nexus-uiux.vercel.app/). Welcome provides **Explore without signing up**, with Donor, Volunteer and Recipient entry. Reviewer tools in the footer provides role switching and scenario/reset controls. No registration is required to explore the intended reviewer journey. The supplied public URL has not been independently verified against the latest revision in this report.

The prototype is built with Next.js, React and TypeScript. Shared fictional listings, reservations and deliveries are stored in the browser. Implemented flows include donor publishing/readiness/handover, recipient browsing/chat/reservation/tracking/receipt, volunteer recommendations/acceptance/collection/arrival, cancellation and incomplete outcomes. Record-specific pages retain the selected delivery through navigation and refresh. There is no production backend, secure authentication, cross-device synchronisation, person-to-person messaging or real-time notification service. Maps and movement are illustrations, not live tracking.

**Engineering verification:** the recipient-chat revision passed ESLint and a production build including TypeScript. These checks cover lint rules, type consistency and production compilation. Earlier responsive checks are recorded for the preceding interface; visual review of the latest chat and volunteer redesign remains open. The prototype supports the normal handoff and a cancellation-without-backup scenario for reviewing state changes, reservation release and receipt-based impact.

## 5. Feasibility and impact

The current frontend demonstrates decisions and state transitions, rather than operational food redistribution. A production path would first establish responsible food-handling and handoff procedures, then introduce secure shared accounts, a transactional database, server-enforced stock reservations, role-based access, reliable notifications and validated travel estimates. Recipient-confirmed outcomes would remain the basis for impact and recognition.

Conversational interpretation could later use a language model over retrieved listings, with stock and reservation rules enforced separately. Delivery-risk prediction would need operational history and comparison with the current transparent baseline before adoption. Neither requires training a model for this prototype.

The following are proposed usability targets, not achieved results:

| KPI | Baseline | Target | Assumption and measurement |
| --- | --- | --- | --- |
| Unaided normal-journey completion | Not measured | At least 80% on retest | 3–5 participants per scenario; report actual completions/sample size. Convenience testers must be identified as such. |
| Correct understanding of reservation, assignment, cutoff and receipt responsibility | Not measured | Every participant answers correctly | Use neutral questions after the task; record each component rather than infer understanding from clicks. |
| Correct understanding of cancellation without an assumed replacement | Not measured | Every participant identifies that delivery is closed and no backup is promised | Use the fixed no-backup scenario; measure comprehension, not real-world recovery reliability. |

The prototype makes no claim about meals prevented from being wasted, emissions saved, unique people reached or improved delivery reliability. Its displayed packs, handoffs and rewards come from fictional activity. A real pilot would require consented operational evidence before those outcomes could be measured.

## 6. Disclosures and references

**Data and privacy.** Food, people, addresses, times, delivery history and impact records in the prototype are fictional. No operational training dataset is used. Locally entered account information, saved places and delivery state remain browser-local; chat history is tab-local. This is not production-grade authentication or privacy protection. Public submission material should contain no real recipient details.

**AI and tool use.** OpenAI Codex assisted research synthesis, design discussion, implementation, documentation and engineering checks. Web search supported the earlier desk research. The research pack records pypdf/PDFium use for document inspection; Poppler was also used to review the Round 2 brief. In-product chat and recommendations are simulated as described in section 3, without a live model connection. Team members remain responsible for reviewing and explaining the submission.

**Libraries and assets.** The lockfile records Next.js 16.5.1, React/React DOM 19.3.1, TypeScript 5.9.3, lucide-react 1.91.0 and ESLint 9.39.5. Next.js, React and ESLint are MIT-licensed; TypeScript is Apache-2.0; the installed lucide-react package declares ISC. Lucide provides interface icons. Typography uses system fonts, including Trebuchet MS/Arial fallbacks; no external font files or food photographs are included. Route/decorative illustrations are local code-drawn SVGs. Library and icon sources are listed below.

**Member responsibilities.** The following responsibilities are assigned within BIGBUG.

| Member | Responsibility |
| --- | --- |
| Situm | Problem research, validation planning and evaluation evidence. |
| Ranuja | User experience, interaction and visual design, including accessibility review. |
| Sandaru | Frontend implementation, prototype integration and technical delivery. |

### References

1. Reitemeier, M., Aheeyar, M., and Drechsel, P. (2021). *Perceptions of Food Waste Reduction in Sri Lanka's Commercial Capital, Colombo*. Sustainability, 13(2), 838. Section 3.2.5 and Box 2. [doi:10.3390/su13020838](https://doi.org/10.3390/su13020838).
2. Department of Census and Statistics, Sri Lanka. *Census of Population and Housing 2024: Final Report*. Tables 7.12–7.13. [Report](https://www.statistics.gov.lk/Resource/en/Population/CPH_2024/CPH2024_Final_Eng.pdf).
3. NEXUS 2026. *UI/UX Round 2 Brief*. Supplied competition document, especially pages 3–9. [Repository copy](../round%202/NEXUS-2026-UIUX-Round-2-Brief.pdf).
4. Frameworks and tools: [Next.js](https://nextjs.org/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Lucide](https://lucide.dev/), [ESLint](https://eslint.org/), [OpenAI Codex](https://openai.com/codex/), [pypdf](https://pypdf.readthedocs.io/), [PDFium](https://pdfium.googlesource.com/pdfium/) and [Poppler](https://poppler.freedesktop.org/).
