import type { Listing, State } from "./model";

export type DeliveryPreferences = { startArea: "Pettah" | "Maradana"; capacity: number; maxLoad: number; availableUntil: number };
export type VolunteerPlan = DeliveryPreferences & { readyAt: number; pickup: number; arrival: number };
export const defaultPreferences: DeliveryPreferences = { startArea: "Maradana", capacity: 8, maxLoad: 8, availableUntil: 1140 };
export function validPreferences(p: DeliveryPreferences): boolean {
    return !!p && ["Pettah", "Maradana"].includes(p.startArea) && Number.isInteger(p.capacity) && p.capacity >= 1 && p.capacity <= 40
        && Number.isInteger(p.maxLoad) && p.maxLoad >= 1 && p.maxLoad <= p.capacity
        && Number.isInteger(p.availableUntil) && p.availableUntil >= 1050 && p.availableUntil <= 1200;
}
// Fictional area-based estimates, shared by recommendations and accepted delivery snapshots.
// Custom addresses are not geocoded. These are not live routing data.
export function planDelivery(s: State, listing: Listing, p: DeliveryPreferences) {
    const approach = p.startArea === listing.area ? 6 : 12;
    const trip = (listing.area === "Pettah" ? 18 : 12) + (!s.request.location && s.request.pointId === "station" ? 5 : 0);
    const pickup = Math.max(s.now + approach, listing.pickupStart + 10);
    const arrival = pickup + trip;
    const reasons: string[] = [];
    if (!validPreferences(p)) reasons.push("Update your delivery preferences");
    if (!listing.sealed || !listing.ingredients.trim()) reasons.push("Packaging and ingredient details need confirmation");
    if (s.request.quantity > p.capacity) reasons.push(`This ${s.request.quantity}-pack load exceeds your ${p.capacity}-pack carrier`);
    else if (s.request.quantity > p.maxLoad) reasons.push(`This ${s.request.quantity}-pack load exceeds your ${p.maxLoad}-pack limit today`);
    if (pickup > listing.pickupEnd || listing.pickupEnd <= s.now) reasons.push("Estimated pickup is after collection closes");
    if (arrival > p.availableUntil) reasons.push("Estimated delivery is after your available time");
    if (arrival < 1070 || arrival > 1200) reasons.push("Estimated arrival is outside the supported delivery period");
    const plan: VolunteerPlan = { ...p, readyAt: s.now, pickup, arrival };
    return { plan, approach, trip, total: arrival - s.now, pickupBuffer: listing.pickupEnd - pickup,
        availabilityBuffer: p.availableUntil - arrival, reasons, eligible: reasons.length === 0 };
}
