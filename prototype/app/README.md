> Historical first prototype using a centre-based distribution flow. The active three-role direct-handoff app is [V2](../app-v2/README.md); see the [approved decision](../../round%202/direct-handoff-decision.md). This earlier build is retained for reference.

# Food Relay

A Next.js / TypeScript Round 2 prototype for NEXUS 2026. No login required. All data is fictional; matching is deterministic simulation. No messages, maps, AI service or real donations are transmitted.

## Run

```powershell
cd prototype/app
npm ci
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`. Checks: `npm run lint`, `npm run typecheck`, `npm test`. Node 20.9 or newer required by Next.js; developed on Node 24.

## Demo

Use the labelled sidebar / mobile role controls. They switch views of the same evening, not signed-in accounts.

1. Donor: publish 12 sealed packs with ingredient details.
2. Volunteer: inspect both stops, expand matching reasons; accept then confirm pickup.
3. Partner: inspect and accept 12 packs; allocate 3 to FR-041.
4. Recipient: accept 3 of 4 packs privately.
5. Partner: record collection. Impact shows 12 accepted, 3 collected, 1 handoff, 20 points and earned badge. Opt into team standings if wanted.
6. Reset / scenarios → load assigned run. Volunteer cancels; capacity releases, pickup closes, recipient receives no collection promise and no points are awarded.

Partner preferences before assignment recalculate matches (capacity, category, carrier load, receiving cutoff and late-volunteer scenario). Partner can reject unsuitable batches or accept fewer packs. Requests use the same stock whether self-entered or assisted by phone/in person. Up to 8 fictional requests can be entered per reset.

## Persistence and limitations

Versioned localStorage preserves one browser’s scenario across refreshes. Other browsers, tabs loaded earlier, devices and private sessions do not synchronize. Reset replaces local activity after a confirmation. Fixed simulated timestamps do not represent live operations. localStorage is not offline support. English has full detail; Sinhala/Tamil core navigation, actions and critical pending/unavailable messages are draft translations needing fluent review. No claim of complete translation or real-device usability validation.

Public production URL: **not deployed yet**. Vercel import root: `prototype/app`, framework Next.js, build `npm run build`. Verify logged-out access after deployment. This source README is not a completed competition submission.

## Sources and disclosures

Original implementation assisted by OpenAI Codex. Design derives from this repository’s Food Relay Round 1 assets and Round 2 UI guidance. Next.js, React, TypeScript, ESLint, Lucide (icons), tsx and Playwright are third-party packages pinned in the lockfile. System Trebuchet MS / Arial / Nirmala UI fonts; no external font or image downloads. Local SVG route illustration is original and fictional. No real personal records or unsupported impact conversions. See [roadmap](../docs/roadmap.md) for actual phase status, testing and release work still open.
