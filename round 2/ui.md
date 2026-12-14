# Food Relay UI guide

[Product specification](browse-first-experience.md) · [Roadmap](../prototype/docs/roadmap.md) · [App README](../prototype/app-v2/README.md)

## Task structure

Recipient chat: a labelled chat-icon entry on Browse opens a separate `/recipient/chat` page. Use a scrollable message history with a composer at the bottom and text-only food recommendation cards within assistant messages. Cards link to their own listing details and existing reservation flow. Keep donor pickup windows distinct from recipient delivery estimates, and preserve history/scroll when returning. The approved prepared conversation and scripted follow-ups are disclosed in Reviewer tools; do not imply a live model or person-to-person messaging. No volunteer chat is planned.

Recipients never choose a meeting-time window; arrival estimates appear after volunteer acceptance.

Recipient: Browse → food details → quantity/delivery location → review/reserve → delivery tracking → actual receipt. Use text-only food cards without photos, representative images or placeholders. Cards show name, pack contents/unit, availability, area, relevant window and dietary/allergen details. Keep active delivery accessible. A request first waits for donor confirmation with its quantity held. The donor ticks that the exact packs are ready and confirms pickup readiness before volunteers can accept. Keep this separate from the physical pickup handover check.

Donor: Offers / Deliveries / Impact / Profile, with Share food prominent. Keep publishing and stock quantities in Offers; group Deliveries into Needs your confirmation / Awaiting volunteer / Active deliveries / Past deliveries. Keep exact stages on the delivery cards, with no redundant attention banners inside the list. A delivery card opens a dedicated details page for status, pickup checks and outcomes, with Back to Deliveries. Keep the next action above the pickup map and show delivery progress in full without a dropdown. Volunteer: Available / My deliveries / Impact / Profile. Keep available reservations separate from active/past accepted handoffs. Recipient navigation: Browse / My deliveries / Profile, with Active/Past sections inside My deliveries. For both, selecting a card opens a dedicated delivery page with its existing map and next action; Back returns to the list. No named-volunteer ranking or recipient ranking.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| paper | #FDF9F3 | Canvas and navigation |
| ink | #282F24 | Primary text and dark panels |
| lime | #DCE992 | Primary action, paired with dark text |
| teal | #174D45 | Active delivery and route panels, paired with light text |
| sage | #E6ECDE | Fields and selected navigation |
| panel | #F0F1E5 | Secondary information |
| line | #DEDED1 | Dividers, not sole field boundaries |
| muted | #53604F | Secondary text |
| peach | #FFBB8C | Restrained receipt/recognition accent |
| focus | #276656 | Focus on light surfaces; use a light outline on dark panels |
| issue | #57362B | Explicit failure/closed-delivery panel |

The palette originated in earlier concept work. The current product specification governs layout and behaviour; old proposal screens are not a design constraint.

## Components and layout

14 December polish: task text is 16px, supporting text at least 14px, mobile navigation 13px, and interactive targets at least 44px. Keep current actions ahead of maps, filters collapsed with removable selections, factual new-offer fields empty, errors beside fields and consequential actions in labelled confirmation dialogs. Feedback offers Yes/No with an optional comment.

Use Trebuchet MS with Arial/system fallbacks. Prioritise readable food names, quantities, units, times, status and the next action. Use a 4/8px spacing rhythm, 16–20px phone gutters, comfortable card padding and large labelled controls. Aim for at least 44px touch targets. Keep essential information as text.

Use responsive normal-flow layouts from 320px phones to desktop, labelled bottom navigation and a desktop sidebar. No fixed phone canvas or clipped scrolling. Bottom navigation must not obscure the final content. Let enlarged/translated text wrap.

Primary actions use lime/dark text. Give fields visible labels and boundaries, preserve input values and put concise errors beside the relevant task. Avoid oversized slogan/introductory cards and repeated technical disclosures. Use local route illustration only to support delivery tracking, with equivalent text directions and clearly estimated arrival times. The header notification bell opens role-specific updates from existing local delivery records, with delivery links and saved read status. Recipient food chat is a disclosed UI simulation; do not imply person-to-person messaging, a push-notification service or live vehicle movement.

## Accessibility, privacy and content

Keep semantic controls, visible keyboard focus, meaningful headings, clear status text and accessible confirmation dialogs. Review contrast, screen-reader order, keyboard use and text enlargement. Status must not depend on colour or maps. Translation and actual device/network review remain roadmap tasks; English-only is a current limitation.

Show ingredients/allergens and packaging/storage details before reservation. Dietary preference labels do not certify allergy safety. Show reduced available quantity before acceptance; never silently reduce a confirmed reservation. Keep decline/cancellation, unsuitable-food refusal and problem reporting accessible without score penalties.

Do not expose recipient names or hardship rankings. Recipients enter an exact delivery address or meeting place and optional directions. Volunteers see the destination before acceptance; donor screens omit it. Recognition is secondary and follows actual receipt; no speed/volume incentives.

## Profile and reviewer entry

Use normal account labels and concise task wording. All three roles are immediately visible under Explore without signing up. Keep role switching/reset and prototype limitations in /demo Reviewer tools, linked quietly in footers. Any valid email domain is allowed for browser-local accounts. Avoid repeated demo disclosures on task pages while preserving food checks, privacy, estimated times and honest failure outcomes.

Teams/leaderboards remain removed by user request. Keep missions, points, badges and received-food impact; disclose the departure from the official brief in submission materials.
