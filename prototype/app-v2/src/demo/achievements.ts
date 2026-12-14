import type { State } from "./model";
import type { Role } from "./accounts";

// Untagged historical activity belongs only to the built-in identities it represents.
// Never infer ownership from editable display names or assign it to new accounts.
export function personalAchievements(state: State, role: Role, owner: string) {
  const listings = state.listings.filter(l => l.donorOwner ? l.donorOwner === owner : owner === "donor@foodrelay.demo" && l.id === "bread");
  const ids = new Set(listings.map(l => l.id));
  const records = state.deliveries.filter(d => d.status === "received" && d.received > 0 && (
    role === "donor" ? ids.has(d.selectedId || "") : role === "volunteer" && (d.volunteerOwner ? d.volunteerOwner === owner : owner === "volunteer@foodrelay.demo" && (d.volunteerId ?? "nimali") === "nimali")
  ));
  const areas = [...new Set(records.flatMap(d => {
    const listing = state.listings.find(l => l.id === d.selectedId);
    return listing ? [listing.area] : [];
  }))];
  return { handoffs: records.length, packs: records.reduce((sum, d) => sum + d.received, 0), areas };
}
