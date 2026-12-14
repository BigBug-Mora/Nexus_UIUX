# Food Relay: AI features

Date: 14 December 2026, Asia/Colombo.

[Product specification](browse-first-experience.md) · [Official requirements](brief-extracted.md) · [Roadmap](../prototype/docs/roadmap.md)

## Purpose and current status

This document records the agreed AI features, their implemented simulation and their limits. It does not establish that a live AI service or real-world outcomes have been validated.

The two core features are **recipient food-finding chat** and **volunteer delivery recommendations**. Keep additions tied to a real user need rather than adding AI for its own sake.

The team intends to demonstrate AI behavior through an interactive UI with fictional data and clearly disclosed simulation. No live AI connection or model training is planned for this prototype. This document does not authorize implementation changes.

Implementation update, 14 December: both core interfaces are implemented as disclosed simulations. Volunteer recommendations include editable preferences, visible fit reasons, alternatives, excluded/no-match states and preference-aware acceptance with saved delivery plans. Recipient `/recipient/chat` includes the agreed 14-message conversation, a scrollable history, current-listing recommendation cards linked to real food-details/reservation pages, suggested questions and a scripted message composer. History/scroll are retained per account in the browser tab. Responses cover supported topics rather than general language understanding. All availability and pickup information comes from the shared local records; no food is reserved by the chat itself. Browser/visual review is left to the user, and no Chrome use is allowed unless explicitly requested. The descriptions below distinguish demonstrated intent from real-service capabilities.

## What the organizers expect

The [official Round 2 brief](NEXUS-2026-UIUX-Round-2-Brief.pdf), page 3, permits matching or decision logic to be simulated using clear rules and sample data. A live model and training a model are not required. The matching behavior must be shown working, rather than described only in documents.

Page 5 requires the report's AI and gamification section to explain each feature's function, required data, user-facing behavior, limitations and risks. Page 8 allocates 20 marks jointly to AI and gamification design. Page 9 accepts justified simpler methods and does not reward unnecessary AI.

The report and video must distinguish simulated behavior, existing functionality and future possibilities. Using AI tools to create the project is a separate disclosure from demonstrating AI features inside Food Relay.

## Existing matching foundation

The active app already implements rule-based checks in [model.ts](../prototype/app-v2/src/demo/model.ts):

| Existing behavior | What it does |
| --- | --- |
| Quantity and stock checks | Prevent requests exceeding available stock. |
| Carrier capacity checks | Compare the requested packs with the configured carrier capacity. |
| Timing checks | Check illustrative pickup and arrival estimates against configured windows and the supported delivery period. |
| Required information checks | Require sealed packaging and ingredient information; this does not establish food safety. |
| Fit explanations | Return concrete rejection reasons and support the volunteer's "Why this delivery fits" explanation. |
| Active delivery restriction | Prevent the represented volunteer from accepting a second active delivery. |

These are supporting rules, not separate trained AI capabilities. The selected-delivery matching function is now supplemented by comparison/ranking in the volunteer recommendation workspace. Ranking prioritises feasible options with at least ten minutes of pickup slack, then shorter estimated total commitment, remaining pickup slack and a stable ID tie-breaker. Travel estimates are illustrative, custom addresses are not geocoded, and there is no live traffic or learned delay prediction.

## 1. Recipient food-finding chat

### User need

Recipients should be able to describe what they need naturally instead of translating everything into filters. Browsing remains available alongside the chat.

### Intended experience

An optional entry on Browse lets a recipient type a request such as:

> I need something vegetarian for three people, preferably ready to eat.

The assistant interprets the request, searches actual published listings and asks a short follow-up if a meaningful preference is unclear. It returns text-only food cards with reasons and a **View food** action.

It must distinguish household size from pack quantity: three people do not automatically mean three packs. Use the donor's stated pack contents or serving information, and ask the recipient to choose when the amount is unclear.

Each result explains relevant matches and trade-offs: food category, dietary information, pack contents, available quantity and pickup information. For example, a vegetarian listing containing egg and milk must retain that information. Missing ingredient or cross-contact information remains explicit.

If nothing fits, say so. Offer available alternatives with their differences only with the recipient's agreement. Alternative suggestions belong inside this feature, not as a separate AI feature.

The recipient opens the existing food details, reviews the quantity and delivery location, and explicitly reserves. The assistant does not automatically reserve food or substitute another listing.

### Inputs and AI role

- The recipient's message and any answers in the conversation.
- Published listing names, categories, contents, units, dietary descriptions, ingredients, storage details, stock and pickup windows.
- Delivery location only where needed and provided; do not claim location-based feasibility from an address that has not been geocoded.

In a real service, a language model could interpret conversational preferences and explain retrieved matches. Application rules would enforce actual stock, listing availability and reservation constraints. The prototype can simulate this behavior using supported fictional conversations and data.

### Limits

- Never invent listings, ingredients, stock, donor statements or delivery promises.
- Do not guarantee allergy safety or provide medical suitability advice.
- Do not rank people by hardship or require sensitive personal information to find food.
- Show no-match and clarification behavior, rather than always returning a successful recommendation.
- Keep food choice under the recipient's control and preserve one listing per reservation.

## 2. Volunteer delivery recommendations

### User need

Help a volunteer identify deliveries they can realistically carry and complete, instead of checking every available delivery themselves.

### Intended experience

Compare available, donor-confirmed deliveries against the volunteer's capacity, availability and estimated travel. Recommend feasible options and explain the relevant reasons and trade-offs.

An illustrative explanation could be:

> Four packs fit your eight-pack carrier. Estimated pickup leaves ten minutes before the donor's collection window closes.

The UI should show why an option fits, any tight timing and the delivery details needed for an informed decision. The volunteer chooses whether to accept. If no delivery fits, show that result without implying an assignment or replacement exists.

### Inputs and AI role

- Confirmed food quantity, handling requirements, pickup location and window, and recipient delivery location.
- Volunteer capacity, availability and active assignment status.
- Estimated travel times and the time remaining before pickup closes.

Capacity and timing rules remain hard constraints. In a real service, a model could estimate trip duration or missed-window risk from operational data and help rank eligible deliveries. The implemented prototype uses the transparent ranking described above with fictional area-based travel inputs, without an AI score or invented confidence percentage.

### Limits

- Current fixed estimates cannot establish real travel feasibility for arbitrary addresses.
- Do not present invented confidence percentages or claim an optimal route.
- Explain timing uncertainty and never reward unsafe speed.
- Consider whether ranking repeatedly disadvantages distant areas or volunteers with smaller vehicles.
- Do not change recipient food choices, assign volunteers automatically or promise a backup.

## Additional feature discussed: donor listing assistant

This was discussed as a possible addition, rather than one of the two core commitments above. Settle its inclusion before implementation.

A donor could describe existing surplus in one message. The assistant would prepare editable listing fields and ask about missing quantities, pack contents, ingredients or pickup details. The donor would review and confirm before publication. It must never invent allergens, storage history or safety assurances.

This would support sharing food when surplus exists; it is not a donation planning or demand forecasting feature.

## Ideas excluded from the current direction

- Surplus/demand forecasting: does not address the immediate workflow of donors sharing food when they have surplus.
- Voice assistance: not selected for the current scope.
- A conversational delivery-problem assistant: recording an absent recipient or partial receipt does not itself solve the operational problem. Use the existing direct controls and honest unresolved outcomes.
- Delay prediction/recovery and automatic redistribution: not committed; they would need a defined operating process and real alternatives before claiming a useful recovery capability.

## UI demonstration and submission notes

For recipient chat, demonstrate a match, an ambiguous request requiring clarification and a no-match or insufficient-stock result. For volunteer recommendations, demonstrate a suitable delivery and an option excluded by capacity or timing. These are proposed walkthroughs, not completed usability sessions.

Keep fictional-data and simulation explanations in Reviewer tools and submission materials, as required by the product guidance. Normal role screens should remain useful service screens without claiming live tracking or unsupported capabilities.

Suggested report wording:

> Food Relay demonstrates recipient food discovery through a conversational interface and volunteer delivery recommendations. The prototype simulates these AI behaviors using fictional data and explicit rules. It does not connect to a live AI model. Stock, capacity and timing constraints are enforced separately, and users confirm their own selections and actions.

Describe both interfaces as implemented simulations, with recipient chat using a prepared conversation and scripted follow-ups. Do not claim live conversational understanding or prediction. Real-person usability and visual validation remain unverified for these changes.
