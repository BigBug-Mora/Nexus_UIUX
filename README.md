# Nexus_UIUX

The active Round 2 **Food Relay** prototype is [prototype/app-v2](prototype/app-v2/README.md). Exactly **Donor, Volunteer and Recipient** share a direct handoff: text-only available-food cards → food/quantity/public-point selection → reservation → volunteer delivery → recipient-confirmed receipt. **No food images.**

The [browse-first specification](round%202/browse-first-experience.md) governs current work. The original proposal and [V1](prototype/app/README.md) are historical references. Read [agent guidance](agent.md), [roadmap](prototype/docs/roadmap.md) and [revision checklist](prototype/docs/browse-first/phase.md) for implementation/evidence and remaining human/release tasks.

```powershell
cd prototype/app-v2
npm ci
npm run dev
```

Open http://localhost:3002. Welcome offers all three roles without registration; Reviewer tools in the footer switches roles and resets the sample activity. Accounts accept any valid email domain. Missions, points, badges and impact remain; teams/leaderboards are removed by user decision and the departure from the brief must be disclosed.

The previous Vercel project was deleted. Its historical [address](https://food-relay-nexus-v2.vercel.app) is not evidence that this revision is live. Verify the current Git-import deployment before sharing the submission link. Real-person tests, report, video, fluent language/accessibility validation and portal submission remain open.
