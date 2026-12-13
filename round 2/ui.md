# Food Relay: Round 2 UI design guidance

Use this with the [main roadmap](../prototype/docs/roadmap.md), [Round 2 instructions](agent.md) and [detailed build guide](step-by-step-guide.md). Use the browse-first specification for interactions and layouts; proposal visuals are historical reference. This is a working product design system, not the competition organiser's branding.

## Impact scope · 13 December 2026

By explicit user request, remove community teams and leaderboards entirely from V2. Impact pages show the mission, care points, earned badge and confirmed food/handoff totals; recipients keep their unranked shared-impact view. Remove the team card and opt-in checkbox without leaving an empty placeholder or adding a replacement ranking. See the [approved decision](direct-handoff-decision.md) for the intentional departure from the brief’s leaderboard requirement.

## Current target: browse-first V2

The [browse-first experience](browse-first-experience.md) governs current interactions. The new flow is implemented locally. Use the [browse-first checklist](../prototype/docs/browse-first/phase.md) for current checks/screenshots; earlier single-offer screenshots/tests are historical.

Recipient home is **Browse**, with text-only food cards: food name, pack contents/unit, available quantity, approximate area, relevant window and key dietary/allergen details. **No food photos, representative images, image placeholders or upload requirement.** Open details → select quantity/public point/window → review → Reserve N packs. This is acceptance; do not repeat it on Delivery. Distinguish reservation from volunteer assignment. An active-delivery card and timeline show status and next action; routes support tracking with text equivalents.

Target navigation: Recipient **Browse / My deliveries / Account**; Donor **Offers / Impact / Account** with Share food prominent; Volunteer **Deliveries / Impact / Account**. Donors manage listings and available/reserved/collected/received quantities. Volunteers see their own feasible opportunities, current stop and next action, not named-candidate comparisons.

Reduce oversized introductory cards, slogans and repeated reassurance. Keep readable palette tokens, privacy, labelled navigation, responsive layouts and food/receipt checks. The original proposal is not a layout constraint. Historical reference images below explain visual origins rather than mandatory screen composition. See the experience specification for details, empty states, matching, failure and inclusion.

## 1. Visual references reviewed

The following proposal images were visually inspected, together with the styles in [offer.html](../proposal/assets/wireframes/screens/offer.html). Exact hex values below come from the HTML/CSS, rather than estimates from screenshots.

| Image | Design evidence |
| --- | --- |
| [Donor offer](../proposal/assets/wireframes/images/01-donor-offer-surplus.png) | Cream canvas, dark olive header, lime full-width buttons, sage fields, bread-mark identity and a quantity ticket. |
| [Suggested pickup](../proposal/assets/wireframes/images/03-volunteer-suggested-pickup.png) | Muted illustrative map, teal summary card, cream sheet, clear stops/times and expandable explanations. |
| [Household collection](../proposal/assets/wireframes/images/08-household-collection-update.png) | Teal quantity summary, private partial-suggestion message, timestamp and quiet support action. |
| [Progress and impact](../proposal/assets/wireframes/images/10-volunteer-progress-and-impact.png) | Olive mission card, lime ticket, soft progress panel, segmented tabs and restrained recognition. |
| [Proposal handoff composite](../proposal/assets/wireframes/images/section-6-pickup-and-handoff.png) | Consistency across donor/partner/volunteer; peach ticket for receipt and olive/teal variations. |

Other HTML files explore [olive](../proposal/assets/wireframes/food-relay-olive.html), [plum](../proposal/assets/wireframes/food-relay-plum.html) and [slate](../proposal/assets/wireframes/food-relay-slate.html) variants. The proposal images are historical visual references. The browse-first specification governs layouts/interactions; keep palette changes deliberate and readable.

## 2. Palette extracted from the screen source

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#FDF9F3` | Main warm cream background and bottom navigation. |
| `ink` | `#282F24` | Primary text, dark header and default summary card. |
| `lime` | `#DCE992` | Main action fill, quantity tickets, header icon accents. Pair with dark text. |
| `teal` | `#174D45` | Receiving, route and recipient summary panels; use cream/light text. |
| `sage` | `#E6ECDE` | Filled inputs and selected navigation backgrounds. |
| `panel` | `#F0F1E5` | Quiet information cards and expandable details. |
| `line` | `#DEDED1` | Subtle dividers and panel outlines; not a sufficient input boundary by itself. |
| `muted-text` | `#53604F` | Secondary descriptions and timestamp text on light surfaces. |
| `field-border` | `#64745E` | Existing outline-field option; useful when stronger input definition is needed. |
| `peach` | `#FFBB8C` | Receipt ticket, occasional notification/celebration accent. |
| `olive-panel` | `#3E4032` | Alternate handoff/operational summary panel. |
| `issue-panel` | `#57362B` | Existing exception banner background, always with an explicit status label. |
| `route-end` | `#995634` | Existing drop-off marker and warm route accent. |
| `focus` | `#276656` | Existing input focus-outline color on light surfaces. |
| `preview-backdrop` | `#DEDED3` | Old screenshot surroundings; optional desktop page surround, not a mandatory app surface. |

Some older base styles use `#263226` and `#D6EB91`; the later source overrides use `#282F24` and `#DCE992`. Use the latter consistently for new shared tokens. Map imagery has its own muted sage/blue tones; do not use those as unexplained status colors.

Suggested shared CSS foundation:

```css
:root {
  --color-paper: #fdf9f3;
  --color-ink: #282f24;
  --color-lime: #dce992;
  --color-teal: #174d45;
  --color-sage: #e6ecde;
  --color-panel: #f0f1e5;
  --color-line: #deded1;
  --color-muted: #53604f;
  --color-peach: #ffbb8c;
  --color-focus: #276656;
}
```

## 3. Typography and spacing

Observed: bold, compact sans-serif headings, small uppercase role labels, readable body text and prominent numbers. The inspected screen source selects **Trebuchet MS**, with Arial/sans-serif fallbacks; exploratory serif variants are not the primary image reference.

Proposed Round 2 defaults, to verify during implementation:

- Use `"Trebuchet MS", Arial, sans-serif` for the Latin interface, plus appropriate Sinhala/Tamil fonts or system fallbacks with reliable glyph coverage. Verify real devices; do not assume a Windows font exists everywhere.
- Body 16px with about 1.5 line height; labels 14-16px; headings 28-32px on phones, wrapping naturally; key quantities 32-44px. Use tabular numerals for quantities and times.
- Keep tight heading tracking only where the script supports it; do not force Latin letter spacing or uppercase styling onto Sinhala/Tamil.
- Use a 4/8px spacing rhythm, 16-20px phone gutters and about 16-24px between sections.
- Proposed radii: 12px controls, 16px panels, 20-24px feature cards/sheets. Shadows should be subtle and optional.

These sizes are implementation recommendations, not extracted competition rules.

## 4. Layout and component direction

- **App shell:** compact dark olive header, Food Relay name/bread mark, optional notification action, readable content and bottom navigation. Add visible navigation labels alongside icons for clarity.
- **Summary card:** olive or teal background, short title, prominent clipped-corner quantity ticket and optional small spark detail. Use peach sparingly for handoff/receipt emphasis. Essential numbers must remain accessible text, never image-only content.
- **Primary button:** full-width pale lime fill and dark label, 48-52px minimum height as a working target. Reserve prominence for the next useful action. Secondary actions can be outlined or underlined.
- **Inputs:** visible labels, sage fill, adequate boundary contrast, explicit units, useful errors and preserved values. Keep help text near the field it explains.
- **Run detail:** both stops, pickup window, recipient handoff cutoff, ETA/buffer and load before acceptance. Put the matching explanation and text directions near the action.
- **Status/timeline:** explicit words and timestamps; distinguish awaiting stock, assigned, in transit, recipient accepted, reserved, in transit and received. Pair status colors with text/icons.
- **Recipient card:** text-only listing details in Browse; actual reserved versus received quantity during delivery. Show ingredients, relevant window, last update and help/cancellation. Reservation does not mean a volunteer has accepted delivery.
- **Impact:** quiet mission/progress cards and optional celebratory ticket after confirmation. Separate offered, reserved, picked-up and actual received quantities; avoid unsupported meal or carbon conversions.

## 5. Responsive behavior and access

The old HTML uses a fixed 390x844 phone canvas, scaling and clipped overflow for previews. **Do not copy those preview constraints into the Next.js app.** Use responsive normal-flow layouts, vertical scrolling and content that survives text enlargement.

Design phone-first around 360-430px, check down to 320px, and adapt comfortably to tablet/desktop. Desktop can use a centered content column or a two-column detail layout. Keep bottom navigation from covering content, support safe-area padding and allow long translations to wrap.

Use semantic controls, visible focus, clear errors, accessible dialog behavior and reduced-motion support. Verify contrast for every actual text/control pairing. Use dark text on lime/peach; pale lime on cream is decorative, not readable text. Subtle panel lines do not replace sufficient control boundaries. Focus on dark surfaces needs a lighter treatment than the light-surface focus token.

Prefer a light local SVG route illustration with equivalent text directions to a heavy live map. Label distances as approximate and arrival times as estimates. Centralize the explanation of sample routes on Reviewer tools and in submission documentation. Decorative bread/spark/ticket art should not interrupt screen-reader reading. Keep role switching and reset on Reviewer tools, accessible from a quiet footer link.

## 6. Content and dignity

Use direct action/status wording such as “Accept pickup,” “Awaiting confirmed stock,” “3 of 4 packs confirmed,” and “Pickup closed: no volunteer can arrive before 18:20.” Explain the next action and consequences. Confirm before destructive demo actions where accidental activation would lose work.

No public recipient names, hardship rankings, guilt messaging or pressure to take unsafe runs. Do not use lime/celebration styling for an unresolved safety concern. Declining, cancelling or stopping for safety must remain available without score penalties. Fictional-data and matching-simulation labels should be visible and unobtrusive.

## 7. UI acceptance checklist for future phases

- [ ] Shared components use the agreed cream/olive/lime/teal tokens consistently.
- [ ] Core screens follow the browse-first tasks, with text-only food cards, no food images and no fixed-canvas clipping.
- [ ] Every role sees a clear current status, meaningful quantity and next action.
- [ ] Focus, keyboard, labels, contrast, touch targets and text enlargement are checked.
- [ ] Sinhala/Tamil text, wrapping and critical-message review are checked and limitations recorded.
- [ ] Map information has a text equivalent and remains lightweight.
- [ ] Available quantity is clear before reservation; cancellation, partial actual receipt and refusal use respectful copy.
- [ ] Decorations and celebrations never obscure safety information or misstate impact.

Track implementation completion in the roadmap and relevant future `phase.md`; this checklist is a design acceptance reference, not a claim that the UI is already built.

## Registration and header update · 13 December 2026

By user request, registration accepts any valid email address; it is no longer restricted to `@foodrelay.demo`. Registration and saved-account restoration use the same validation, so accounts with other domains survive refresh and can sign in again. Existing sample accounts remain available. Email is normalized for case-insensitive sign-in and duplicate checks. Accounts remain local to this browser; no verification email or production authentication was added.

Remove the “FICTIONAL PROTOTYPE · V2” label and its status dot from the shared role-page header. The later submission-polish decision below supersedes this placement: remove the top bar and move Reviewer tools to the footer, with limitations centralized there. This revision is local until deployed and anonymously verified.

## Submission UI wording · 13 December 2026

Approved by the user after reviewing the copy inventory. Use natural account and task labels: Create an account, Display name, Password and concise validation messages. Remove repeated demo/fictional/browser-only explanations from welcome, account, task, activity and impact screens. Remove the entire top reviewer bar, the global simulated-date chip, sample-account fill controls on sign-in and the About this demo account card. Sign out remains on Account. Welcome shows all three role choices directly under Explore without signing up; sign-in also links to that route.

Keep the no-registration review flow, with Reviewer tools in the welcome and role-page footers at /demo. Role switching and reset stay there. Prototype information on that page centralizes sample-data, local-account, no-backend, rule-based matching, illustrative route, no-message and English-only limitations. README/report/video must preserve these facts. Natural product wording is not a claim of production authentication, real coordination or measured community impact.

Keep food suitability checks, ingredients, quantity acceptance, pickup/arrival states, actual recipient receipt, cancellation consequences and privacy. Approximate distances, estimated arrivals and update times remain. Incomplete deliveries and unreceived packs remain explicitly unconfirmed; do not imply a recovery or notification service was added. Existing saved activity is displayed without retired demo wording. No scoring or food-state rules change.

This is a UI revision for the submission prototype. Real-person testing, report, video, translations, final hosting verification and portal submission remain separately tracked work. The user deleted the earlier Vercel project and began a Git import; do not assume the old deployment is current or that this local revision is live.

Welcome role visibility refinement: by user request, Explore without signing up is a static heading with Donor, Volunteer and Recipient immediately visible. There is no disclosure arrow, dropdown or extra click before choosing a role.
