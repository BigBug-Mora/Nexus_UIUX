# Product decision: three-role direct handoff

## Superseding recipient experience · 13 December 2026

The user agreed to [browse-first food selection](browse-first-experience.md) with **text-only food cards and no food images**. Recipients choose listed food, quantity and a public handoff point/window and explicitly reserve before volunteer assignment. Reservation is acceptance; remove the prior generic request and repeated suggested-quantity acceptance gate. This supersedes those parts of Responsibilities and Fixed normal story below, which describe the implemented baseline. The three-role, privacy, food-check, actual-receipt, finite-quantity, failure and impact rules remain. The new experience and role refinements are now implemented locally; see the linked revision checklist for current engineering evidence. Real-person and current hosting validation remain open. Original proposal screens are historical references.

Date: 12 December 2026, Asia/Colombo. Approved by the user in this chat. This decision supersedes the receiving-partner / community-centre distribution concept in the active prototype.

[Round 2 instructions](agent.md) · [Roadmap](../prototype/docs/roadmap.md) · [UI guidance](ui.md) · [V2 app](../prototype/app-v2/README.md)

## Decision and reason

Food Relay now has exactly **Donor, Volunteer and Recipient**. Remove the receiving-partner account, dashboard, receiving capacity, central stock queue, coordinator allocation and partner receipt. Do not rename that fourth role or hide it behind another screen.

The team wants a simpler mobile-first story with fewer handoffs and clearer responsibilities. The competition brief requires donor, volunteer and recipient journeys; a separate receiving organisation was our earlier design choice. This change is a product hypothesis, not a conclusion validated by real testers.

## Responsibilities

| Role | Responsibility |
| --- | --- |
| Donor | Publish sealed, labelled surplus with ingredient details. Check the agreed quantity and condition with the volunteer at pickup; confirm the handover. |
| Volunteer | Review a feasible direct delivery, accept, check pickup, transport only the agreed quantity, record arrival and report unsuitable food or unsuccessful delivery. |
| Recipient | Request an amount and suitability, review the actual suggestion, accept or decline, follow the private delivery update, check the food and confirm the actual quantity received. |

Use **Recipient** consistently in navigation and account choices. The previous “Community member” label was ambiguous because all three roles belong to the community.

## Fixed normal story

1. Donor publishes **12** sealed bread packs, pickup **17:35–17:55**, with ingredient/allergen details.
2. Recipient has requested **4** packs and an agreed fictional public handoff point in Maradana, window **17:50–18:20**.
3. Matching suggests **4** packs: the smaller of offer and request, subject to suitability, carrier capacity and both time windows. The recipient explicitly accepts the actual amount.
4. Four packs are reserved once; **8 remain outside this run**. No volunteer or arrival is promised yet.
5. Volunteer accepts the feasible run. Pickup estimate **17:45**, arrival **18:03**, buffer **17 minutes**. Location detail is visible in the assigned volunteer’s run and the recipient’s own page.
6. Donor checks and confirms the **4-pack handover**. Volunteer checks and confirms pickup; food is in transit, not completed impact.
7. Volunteer records arrival at the fictional agreed public point.
8. Recipient checks and confirms **4 packs actually received**. Only then record one completed handoff, 4 received packs, 20 care points and the earned badge. Repeated actions do not duplicate credit.

One donor, one volunteer and one recipient per run; one batch per reset. No multi-stop redistribution or second household queue. If a donor offers 3 against a request of 4, suggest 3 and ask explicitly whether the partial amount works. Do not automatically allocate 3 under the old coordinator policy.

## Quantity and failure rules

- Reservation cannot exceed either offered or requested quantity. The whole 12-pack offer does not automatically travel when the recipient requested 4.
- Before pickup, cancellation or recipient decline releases the reservation. A 17:55 cancellation has no feasible replacement before the pickup window ends; close the run and clearly tell the recipient not to travel.
- After pickup, a safety stop, unreachable recipient or rejected food creates no success credit. Carried food is not automatically returned to available donor quantity. Show unresolved follow-up honestly; no real returns or disposal workflow is simulated.
- Volunteer arrival alone is not receipt. An unanswered receipt stays unconfirmed and earns no completion credit.
- Actual receipt may be lower than pickup; only the confirmed quantity counts as received. Any remainder stays unconfirmed and excluded from impact. Follow-up for that remainder is outside this small prototype.
- Safe refusal has no penalty; no speed or volume bonus. No recipient leaderboard or hardship ranking.

## Privacy, inclusion and prototype boundaries

Use a fictional agreed public point, never a real home address or public recipient list. Explain the handoff area before acceptance; reveal detailed directions to the assigned volunteer and recipient. A trusted person may help fill in the recipient’s same request form; this does not introduce a fourth account or central queue.

V2 remains a responsive Next.js frontend with local demo accounts and shared browser state. Native mobile software and a real backend are not required for this competition prototype. Secure production authentication, address access controls, messaging, operational checks and shared storage would require further work.

The new scenario uses a versioned direct-handoff storage key and resets incompatible centre-based state; V1 app files and earlier engineering evidence remain historical references. Old partner accounts are no longer offered and are rejected by the active role validator. Donor, volunteer and recipient demo/custom accounts remain usable.

## Validation still required

Run real normal and cancellation scenarios with 3–5 people per scenario; record whether participants understand quantity acceptance, the donor pickup check, private directions and recipient confirmation. Include safety / unreachable-recipient comprehension in follow-up testing. Do not treat automated tests or this agreed note as real usability evidence.

## Community teams removed · 13 December 2026

The user explicitly requested removing the team feature entirely. Active V2 has no team membership, comparison scores, standings, leaderboard, opt-in checkbox or team scoring state. Donor and volunteer Impact pages retain the mission, 20 care points once per recipient-confirmed run, badge and actual impact counts. There is no replacement ranking. Existing valid local runs are preserved while the retired team preference is discarded.

This is an intentional departure from the official brief’s leaderboard requirement, not a change to that requirement. Describe the omission honestly in the report and video. Historical V1 code and prior audit artifacts remain records of the previous version. This simplification follows the user’s feedback, not completed real-person testing.

## Registration and header update · 13 December 2026

By user request, registration accepts any valid email address; it is no longer restricted to `@foodrelay.demo`. Registration and saved-account restoration use the same validation, so accounts with other domains survive refresh and can sign in again. Existing sample accounts remain available. Email is normalized for case-insensitive sign-in and duplicate checks. Accounts remain local to this browser; no verification email or production authentication was added.

Remove the “FICTIONAL PROTOTYPE · V2” label and its status dot from the shared role-page header. The later submission-polish decision below supersedes this placement: remove the top bar and move Reviewer tools to the footer, with limitations centralized there. This revision is local until deployed and anonymously verified.

## Submission UI wording · 13 December 2026

Approved by the user after reviewing the copy inventory. Use natural account and task labels: Create an account, Display name, Password and concise validation messages. Remove repeated demo/fictional/browser-only explanations from welcome, account, task, activity and impact screens. Remove the entire top reviewer bar, the global simulated-date chip, sample-account fill controls on sign-in and the About this demo account card. Sign out remains on Account. Welcome shows all three role choices directly under Explore without signing up; sign-in also links to that route.

Keep the no-registration review flow, with Reviewer tools in the welcome and role-page footers at /demo. Role switching and reset stay there. Prototype information on that page centralizes sample-data, local-account, no-backend, rule-based matching, illustrative route, no-message and English-only limitations. README/report/video must preserve these facts. Natural product wording is not a claim of production authentication, real coordination or measured community impact.

Keep food suitability checks, ingredients, quantity acceptance, pickup/arrival states, actual recipient receipt, cancellation consequences and privacy. Approximate distances, estimated arrivals and update times remain. Incomplete deliveries and unreceived packs remain explicitly unconfirmed; do not imply a recovery or notification service was added. Existing saved activity is displayed without retired demo wording. No scoring or food-state rules change.

This is a UI revision for the submission prototype. Real-person testing, report, video, translations, final hosting verification and portal submission remain separately tracked work. The user deleted the earlier Vercel project and began a Git import; do not assume the old deployment is current or that this local revision is live.

Welcome role visibility refinement: by user request, Explore without signing up is a static heading with Donor, Volunteer and Recipient immediately visible. There is no disclosure arrow, dropdown or extra click before choosing a role.
