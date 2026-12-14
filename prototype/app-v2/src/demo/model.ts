import { planDelivery, validPreferences, type DeliveryPreferences, type VolunteerPlan } from "./volunteer-planning";
export type Status = "available" | "pending_donor" | "reserved" | "assigned" | "ready" | "transit" | "arrived" | "received" | "closed" | "rejected";
export type Listing = {
    id: string;
    name: string;
    category: "Bakery" | "Produce" | "Prepared food";
    contents: string;
    quantity: number;
    ingredients: string;
    storage: string;
    dietary: "Not specified" | "Vegan" | "Vegetarian" | "Contains meat or fish";
    donor: string;
    donorOwner?: string;
    area: "Pettah" | "Maradana";
    pickupPoint: string;
    pickupStart: number;
    pickupEnd: number;
    sealed: boolean;
    closed?: boolean;
};
export const handoffPoints = [
    { id: "library", area: "Maradana", name: "Library forecourt", directions: "Beside the noticeboard", extraMinutes: 0 },
    { id: "station", area: "Maradana", name: "Station public forecourt", directions: "Beside the public information board", extraMinutes: 5 },
] as const;
export type DeliveryLocation = { name: string; directions: string };
export type PointId = typeof handoffPoints[number]["id"];
export const volunteers = [
    { id: "nimali", name: "Nimali" },
    { id: "kasun", name: "Kasun" },
    { id: "amani", name: "Amani" },
    { id: "ravi", name: "Ravi" },
] as const;
export type State = {
    volunteerPlan?: VolunteerPlan;
    volunteerId?: string;
    volunteerOwner?: string;
    version: 4;
    deliveries: DeliveryRecord[];
    deliveryId: string | null;
    status: Status;
    listings: Listing[];
    selectedId: string | null;
    request: {
        quantity: number;
        confirmed: number;
        pointId: PointId;
        location?: DeliveryLocation;
        start: number;
        end: number;
        plannedAt?: number;
    };
    vehicle: number;
    late: boolean;
    now: number;
    picked: number;
    received: number;
    issue: string;
    feedback: string[];
    events: {
        time: string;
        text: string;
    }[];
};
export type DeliveryRecord = Pick<State, "volunteerPlan" | "volunteerId" | "volunteerOwner" | "status" | "selectedId" | "request" | "vehicle" | "late" | "now" | "picked" | "received" | "issue" | "feedback" | "events"> & { id: string; reservationKey?: string };
function record(s: State, id: string): DeliveryRecord {
    const { volunteerPlan, volunteerId, volunteerOwner, status, selectedId, request, vehicle, late, now, picked, received, issue, feedback, events } = s;
    return { id, volunteerPlan, volunteerId, volunteerOwner, status, selectedId, request, vehicle, late, now, picked, received, issue, feedback, events };
}
export const STORAGE_KEY = "food-relay-v3-browse-state";
export const time = (m: number) => `${Math.floor(m / 60).toString().padStart(2, "0")}:${(m % 60).toString().padStart(2, "0")}`;
export function seed(): State {
    return {
        version: 4, deliveries: [], deliveryId: null, status: "available", selectedId: null,
        listings: [
            { id: "bread", name: "Sealed bread packs", category: "Bakery", contents: "4 plain bread rolls per pack", quantity: 12, ingredients: "Wheat flour, water, yeast, salt. Contains gluten; may contain sesame.", storage: "Sealed and labelled. Keep dry; use this evening.", dietary: "Vegan", donor: "Pettah neighbourhood bakery", area: "Pettah", pickupPoint: "Front counter", pickupStart: 1055, pickupEnd: 1075, sealed: true },
            { id: "produce", name: "Mixed vegetable packs", category: "Produce", contents: "Carrots, beans and pumpkin · 500 g per pack", quantity: 6, ingredients: "Carrots, green beans, pumpkin. Packed separately from other foods; cross-contact information not provided.", storage: "Washed, sealed packs. Refrigerate on receipt; cook before eating.", dietary: "Vegan", donor: "Maradana produce stall", area: "Maradana", pickupPoint: "Labelled collection counter", pickupStart: 1060, pickupEnd: 1090, sealed: true },
            { id: "rice", name: "Vegetable rice packs", category: "Prepared food", contents: "1 individual portion per sealed pack", quantity: 5, ingredients: "Rice, carrots, beans, egg, milk, salt. Contains egg and milk; may contain soy.", storage: "Freshly packed for this evening. Keep in an insulated carrier and eat promptly after handoff.", dietary: "Vegetarian", donor: "Pettah community kitchen", area: "Pettah", pickupPoint: "Collection desk", pickupStart: 1055, pickupEnd: 1080, sealed: true },
        ],
        request: { quantity: 0, confirmed: 0, pointId: "library", start: 1070, end: 1100 },
        vehicle: 8, late: false, now: 1050, picked: 0, received: 0, issue: "", feedback: [],
        events: [{ time: "17:30", text: "Available food updated" }],
    };
}
export const currentListing = (s: State) => s.listings.find(l => l.id === s.selectedId);
export const handoffPoint = (s: State) => s.request.location
    ? { ...s.request.location, area: "", extraMinutes: 0 }
    : handoffPoints.find(p => p.id === s.request.pointId)!;
const validLocation = (location: DeliveryLocation) => !!location && typeof location.name === "string" && location.name.trim().length > 0 && location.name.length <= 200 && typeof location.directions === "string" && location.directions.length <= 300;
export const activeDelivery = (s: State) => ["pending_donor", "reserved", "assigned", "ready", "transit", "arrived"].includes(s.status);
export const donorDeadline = (s: State) => Math.min((s.request.plannedAt ?? s.now) + 5, (currentListing(s)?.pickupEnd ?? s.now) - 10);
export function totals(s: State, id = s.selectedId) {
    const listing = s.listings.find(l => l.id === id);
    const records = s.deliveries.filter(d => d.selectedId === id);
    const reserved = records.reduce((n, d) => n + (activeDelivery({ ...s, ...d }) && !d.picked ? d.request.confirmed : 0), 0);
    const picked = records.reduce((n, d) => n + d.picked, 0);
    const delivered = records.reduce((n, d) => n + d.received, 0);
    return { reserved, remaining: (listing?.quantity || 0) - reserved - picked, picked, delivered,
        unconfirmed: picked - delivered, handoffs: records.filter(d => d.status === "received" && d.received > 0).length };
}
export function deliveryFit(s: State, listing: Listing, quantity: number, pointId: PointId, start: number, end: number) {
    const point = handoffPoints.find(p => p.id === pointId);
    const pickup = s.late ? listing.pickupEnd + 20 : Math.max(s.now + 10, listing.pickupStart + 10);
    const arrival = pickup + (listing.area === "Pettah" ? 18 : 12) + (point?.extraMinutes || 0);
    const reasons: string[] = [];
    if (!listing.sealed || !listing.ingredients.trim())
        reasons.push("Packaging and ingredient details are required");
    if (listing.pickupEnd <= s.now)
        reasons.push("The pickup window has closed");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > totals(s, listing.id).remaining)
        reasons.push("Choose a quantity within the available stock");
    if (quantity > s.vehicle)
        reasons.push(`The volunteer's carrier holds up to ${s.vehicle} packs`);
    if (pickup > listing.pickupEnd)
        reasons.push("The volunteer cannot reach pickup before it closes");
    if (!point || !Number.isInteger(start) || !Number.isInteger(end) || start < 1070 || end > 1200 || start >= end || arrival < start || arrival > end)
        reasons.push("Estimated arrival falls outside the supported delivery period");
    return { name: "Nimali", vehicle: "Motorcycle · insulated carrier", load: s.vehicle, pickup, arrival, buffer: end - arrival, reasons, eligible: reasons.length === 0 };
}
export function plannedHandoff(s: State, listing: Listing, pointId: PointId) {
    const arrival = deliveryFit(s, listing, 1, pointId, 1070, 1200).arrival;
    return { start: Math.max(1070, arrival - 5), end: Math.min(1200, arrival + 15) };
}
export function matches(s: State) {
    const listing = currentListing(s);
    if (!listing)
        return [];
    // The stock is already reserved; assess the agreed load against the original availability.
    const fitState = { ...s, deliveries: [], now: ["pending_donor", "reserved"].includes(s.status) ? s.now : (s.request.plannedAt ?? 1050), late: false, status: "available" as Status, picked: 0 };
    const fit = { ...deliveryFit(fitState, listing, s.request.quantity, s.request.pointId, s.request.start, s.request.end), name: volunteers.find(v => v.id === s.volunteerId)?.name || "Nimali" };
    if (s.volunteerPlan) {
        const planned = planDelivery({ ...fitState, now: s.volunteerPlan.readyAt }, listing, s.volunteerPlan);
        Object.assign(fit, { pickup: s.volunteerPlan.pickup, arrival: s.volunteerPlan.arrival, load: s.volunteerPlan.capacity,
            buffer: s.request.end - s.volunteerPlan.arrival, eligible: planned.eligible, reasons: planned.reasons });
    }
    if (["closed", "rejected"].includes(s.status))
        return [{ ...fit, eligible: false, reasons: ["This delivery is closed; no replacement is promised"] }];
    return [fit];
}
export type Action = { type: "select-delivery"; id: string } | {
    type: "confirm-ready";
    ready: boolean;
} | {
    type: "donor-unavailable" | "expire-donor";
} | {
    type: "edit-offer";
    listing: Listing;
} | {
    type: "close-offer";
    listingId: string;
} | {
    type: "offer";
    owner?: string;
    listing: Omit<Listing, "id">;
} | {
    type: "reserve";
    listingId: string;
    quantity: number;
    pointId: PointId;
    location?: DeliveryLocation;
    start?: number;
    end?: number;
    reviewed: boolean;
    reservationKey?: string;
} | {
    type: "accept";
    owner?: string;
    preferences?: DeliveryPreferences;
} | {
    owner?: string;
    type: "handover" | "pickup" | "arrive" | "cancel" | "decline";
} | {
    type: "receive";
    quantity: number;
} | {
    type: "issue";
    reason: string;
} | {
    type: "feedback";
    role: string;
    answer: "Yes" | "No";
    comment?: string;
};
const integer = (v: unknown, min: number, max: number): v is number => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;
export function validListing(l: Listing) {
    return !!l && [l.id, l.name, l.contents, l.ingredients, l.storage, l.donor, l.pickupPoint].every(v => typeof v === "string" && v.trim().length > 0 && v.length <= 1000)
        && ["Bakery", "Produce", "Prepared food"].includes(l.category) && ["Not specified", "Vegan", "Vegetarian", "Contains meat or fish"].includes(l.dietary)
        && (l.donorOwner === undefined || (typeof l.donorOwner === "string" && l.donorOwner.length <= 254))
        && ["Pettah", "Maradana"].includes(l.area) && integer(l.quantity, 1, 40) && l.sealed === true && (l.closed === undefined || typeof l.closed === "boolean")
        && integer(l.pickupStart, 1050, 1140) && integer(l.pickupEnd, l.pickupStart + 5, 1170);
}
function reduceCurrent(s: State, a: Action): State {
    let next = s, message = "", stamp = s.now;
    const listing = currentListing(s), fit = matches(s)[0];
    if (a.type === "offer" && s.listings.length < 12) {
        const nextListing = { ...a.listing, donorOwner: a.owner, id: `offer-${s.listings.length + 1}` };
        if (!validListing(nextListing) || nextListing.pickupEnd <= s.now)
            return s;
        next = { ...s, listings: [...s.listings, nextListing] };
        message = `Donor published ${nextListing.name}: ${nextListing.quantity} packs`;
    }
    if (a.type === "reserve" && s.status === "available" && !s.selectedId && a.reviewed === true) {
        const food = s.listings.find(l => l.id === a.listingId);
        if (!food || (a.location !== undefined && !validLocation(a.location))) return s;
        const planning = plannedHandoff(s, food, a.pointId);
        const start = a.start ?? planning.start, end = a.end ?? planning.end;
        if (!deliveryFit(s, food, a.quantity, a.pointId, start, end).eligible) return s;
        if (Math.min(s.now + 5, food.pickupEnd - 10) <= s.now) return s;
        next = { ...s, selectedId: food.id, status: "pending_donor", request: { quantity: a.quantity, confirmed: a.quantity, pointId: a.pointId, ...(a.location ? { location: { name: a.location.name.trim(), directions: a.location.directions.trim() } } : {}), start, end, plannedAt: s.now } };
        message = `Recipient reserved ${a.quantity} packs of ${food.name}; waiting for donor confirmation`;
    }
    if (a.type === "confirm-ready" && s.status === "pending_donor" && a.ready && s.now < donorDeadline(s) && fit?.eligible) {
        next = { ...s, status: "reserved" };
        message = "Donor confirmed the requested packs are ready for pickup; finding a volunteer";
    }
    if ((a.type === "donor-unavailable" || a.type === "expire-donor") && s.status === "pending_donor" && listing) {
        const expired = a.type === "expire-donor";
        stamp = expired ? Math.max(s.now, donorDeadline(s)) : s.now;
        next = { ...s, status: "closed", request: { ...s.request, confirmed: 0 }, listings: s.listings.map(l => l.id === listing.id ? { ...l, closed: true } : l), issue: expired ? "The donor did not confirm before the response deadline. Your hold was released. Do not travel; no volunteer was assigned." : "The donor could not prepare the requested food. Your hold was released. Do not travel; no volunteer was assigned." };
        message = expired ? "Donor confirmation expired; hold released and offer closed to new requests" : "Donor declined preparation; hold released and offer closed to new requests";
    }
    if (a.type === "accept" && s.status === "reserved" && listing) {
        const proposal = a.preferences ? planDelivery(s, listing, a.preferences) : undefined;
        if (proposal ? !proposal.eligible : !fit?.eligible) return s;
        next = { ...s, volunteerPlan: proposal?.plan, vehicle: proposal?.plan.capacity ?? s.vehicle, volunteerId: "nimali", volunteerOwner: a.owner, status: "assigned", request: { ...s.request, plannedAt: s.now,
            ...(proposal ? { start: Math.max(1070, proposal.plan.arrival - 5), end: Math.min(1200, proposal.plan.arrival + 15) } : {}) } };
        message = `Nimali accepted the ${s.request.confirmed}-pack delivery`;
        stamp = 1052;
    }
    if (a.type === "handover" && s.status === "assigned") {
        next = { ...s, status: "ready" };
        message = `Donor checked ${s.request.confirmed} packs of ${listing?.name} at pickup`;
        stamp = fit.pickup;
    }
    if (a.type === "pickup" && s.status === "ready") {
        next = { ...s, status: "transit", picked: s.request.confirmed };
        message = `Volunteer collected ${s.request.confirmed} packs; receipt is unconfirmed`;
        stamp = fit.pickup;
    }
    if (a.type === "arrive" && s.status === "transit") {
        next = { ...s, status: "arrived" };
        message = "Volunteer arrived at the delivery location; awaiting recipient receipt";
        stamp = fit.arrival;
    }
    if (a.type === "receive" && s.status === "arrived" && integer(a.quantity, 1, s.picked)) {
        next = { ...s, status: "received", received: a.quantity };
        message = `Recipient confirmed ${a.quantity} packs received; handoff credited once${a.quantity < s.picked ? `; ${s.picked - a.quantity} pack(s) remain unconfirmed` : ""}`;
        stamp = fit.arrival + 2;
    }
    if (a.type === "decline" && ["pending_donor", "reserved", "assigned", "ready"].includes(s.status)) {
        next = { ...s, status: "closed", request: { ...s.request, confirmed: 0 }, issue: "You cancelled before collection. Your food reservation was released; no delivery is expected." };
        message = "Recipient cancelled; reservation released without penalty";
    }
    if (a.type === "cancel" && ["assigned", "ready"].includes(s.status) && listing) {
        stamp = listing.pickupEnd;
        next = { ...s, status: "closed", late: true, request: { ...s.request, confirmed: 0 }, issue: `Pickup closed at ${time(stamp)}. No replacement volunteer can reach pickup in time. Please do not travel.` };
        message = "Volunteer cancelled before collection; reservation released, delivery closed";
    }
    if (a.type === "issue" && ["assigned", "ready", "transit", "arrived"].includes(s.status) && a.reason.trim()) {
        next = { ...s, status: "rejected", request: { ...s.request, confirmed: 0 }, issue: a.reason.trim() };
        message = `Delivery stopped: ${a.reason.trim()}. No receipt recorded`;
    }
    if (a.type === "feedback" && ["Yes", "No"].includes(a.answer) && s.status === "received" && ["Donor", "Volunteer", "Recipient"].includes(a.role) && !s.feedback.includes(a.role)) {
        next = { ...s, feedback: [...s.feedback, a.role] };
        message = `${a.role} feedback · Details clear: ${a.answer}${a.comment?.trim() ? ". " + a.comment.trim().slice(0, 500) : ""}`;
    }
    if (!message)
        return s;
    stamp = Math.max(stamp, s.now);
    return { ...next, now: stamp, events: [...s.events, { time: time(stamp), text: message }] };
}
function restoreSingle(raw: string | null): State {
    try {
        const s: State = JSON.parse(raw || "null");
        if (!s || s.version !== 4 || !["available", "pending_donor", "reserved", "assigned", "ready", "transit", "arrived", "received", "closed", "rejected"].includes(s.status))
            return seed();
        if (!Array.isArray(s.listings) || s.listings.length < 3 || s.listings.length > 12 || !s.listings.every(validListing) || new Set(s.listings.map(l => l.id)).size !== s.listings.length)
            return seed();
        if (s.volunteerOwner !== undefined && (typeof s.volunteerOwner !== "string" || s.volunteerOwner.length > 254)) return seed();
        if (s.volunteerId !== undefined && !volunteers.some(v => v.id === s.volunteerId)) return seed();
        if (!integer(s.vehicle, 1, 40) || !integer(s.now, 1050, 1439) || typeof s.late !== "boolean" || typeof s.issue !== "string")
            return seed();
        if (s.volunteerPlan !== undefined) {
            const p = s.volunteerPlan, food = currentListing(s);
            if (!validPreferences(p) || !food || !integer(p.readyAt, 1050, s.now) || !integer(p.pickup, p.readyAt, 1200) || !integer(p.arrival, p.pickup, 1200) || p.capacity !== s.vehicle) return seed();
            const expected = planDelivery({ ...s, now: p.readyAt }, food, p);
            if (!expected.eligible || expected.plan.pickup !== p.pickup || expected.plan.arrival !== p.arrival) return seed();
        }
        const r = s.request, l = currentListing(s);
        if (!r || !integer(r.quantity, 0, 40) || !integer(r.confirmed, 0, r.quantity) || !handoffPoints.some(p => p.id === r.pointId) || !integer(r.start, 1070, 1199) || !integer(r.end, r.start + 1, 1200))
            return seed();
        if (r.location !== undefined && !validLocation(r.location)) return seed();
        if (r.plannedAt !== undefined && !integer(r.plannedAt, 1050, s.now)) return seed();
        if (!integer(s.picked, 0, l?.quantity || 0) || !integer(s.received, 0, s.picked))
            return seed();
        if (s.status === "available") {
            if (s.selectedId !== null || r.quantity || r.confirmed || s.picked || s.received)
                return seed();
        }
        else if (!l || !integer(r.quantity, 1, l.quantity))
            return seed();
        if ((activeDelivery(s) || s.status === "received") && (r.confirmed !== r.quantity || r.confirmed < 1 || !matches({ ...s, status: "assigned" })[0]?.eligible))
            return seed();
        if (["closed", "rejected"].includes(s.status) && r.confirmed !== 0)
            return seed();
        if (["available", "pending_donor", "reserved", "assigned", "ready", "closed"].includes(s.status) && s.picked !== 0)
            return seed();
        if (["transit", "arrived", "received"].includes(s.status) && s.picked !== r.confirmed)
            return seed();
        if ((s.status === "received") !== (s.received > 0))
            return seed();
        if (s.status === "rejected" && s.picked !== 0 && s.picked !== r.quantity)
            return seed();
        if (!Array.isArray(s.events) || !s.events.length || !s.events.every(e => e && typeof e.text === "string" && typeof e.time === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e.time)))
            return seed();
        if (!Array.isArray(s.feedback) || new Set(s.feedback).size !== s.feedback.length || !s.feedback.every(x => ["Donor", "Volunteer", "Recipient"].includes(x)) || (s.status !== "received" && s.feedback.length))
            return seed();
        return s;
    }
    catch {
        return seed();
    }
}

function expireDonorHolds(s: State): State {
    let current = s;
    for (const delivery of current.deliveries) {
        const projected = { ...current, ...delivery, now: current.now };
        if (delivery.status !== "pending_donor" || current.now < donorDeadline(projected)) continue;
        const expired = reduceCurrent(projected, { type: "expire-donor" });
        current = { ...current, listings: expired.listings, deliveries: current.deliveries.map(d => d.id === delivery.id ? { ...record(expired, d.id), reservationKey: d.reservationKey } : d) };
        if (current.deliveryId === delivery.id) current = { ...current, ...record(expired, delivery.id) };
    }
    return current;
}

// Top-level delivery fields project the selected record for the role workspaces.
// Stock and history always use the independent records.
export function reduce(s: State, a: Action): State {
    s = expireDonorHolds(s);
    if (a.type === "edit-offer") {
        const previous = s.listings.find(l => l.id === a.listing.id);
        if (!previous || previous.closed || previous.pickupEnd <= s.now || s.deliveries.some(d => d.selectedId === previous.id) || !validListing(a.listing) || a.listing.closed || a.listing.pickupEnd <= s.now) return s;
        return { ...s, listings: s.listings.map(l => l.id === previous.id ? { ...a.listing } : l) };
    }
    if (a.type === "close-offer") {
        const previous = s.listings.find(l => l.id === a.listingId);
        if (!previous || previous.closed) return s;
        return { ...s, listings: s.listings.map(l => l.id === a.listingId ? { ...l, closed: true } : l) };
    }
    if (a.type === "select-delivery") {
        const delivery = s.deliveries.find(d => d.id === a.id);
        return delivery ? { ...s, ...delivery, deliveryId: delivery.id, now: Math.max(s.now, delivery.now) } : s;
    }
    if (a.type === "accept" && s.deliveries.some(d => d.id !== s.deliveryId && (d.volunteerId ?? "nimali") === "nimali" && ["assigned", "ready", "transit", "arrived"].includes(d.status))) return s;
    if (a.type === "reserve") {
        if (s.listings.find(l => l.id === a.listingId)?.closed) return s;
        if (a.reservationKey && s.deliveries.some(d => d.reservationKey === a.reservationKey)) return s;
        const blank = seed();
        const fresh = { ...s, volunteerPlan: undefined, volunteerId: undefined, volunteerOwner: undefined, vehicle: blank.vehicle, status: blank.status, selectedId: null, request: blank.request, late: false, picked: 0, received: 0, issue: "", feedback: [], events: [] };
        const next = reduceCurrent(fresh, a);
        if (next === fresh) return s;
        const id = `FR-${String(41 + s.deliveries.length).padStart(3, "0")}`;
        return { ...next, deliveryId: id, deliveries: [...s.deliveries, { ...record(next, id), reservationKey: a.reservationKey }] };
    }
    const next = reduceCurrent(s, a);
    if (next === s || !s.deliveryId || a.type === "offer") return next;
    return expireDonorHolds({ ...next, deliveries: s.deliveries.map(d => d.id === s.deliveryId ? { ...record(next, d.id), reservationKey: d.reservationKey } : d) });
}
export function restore(raw: string | null): State {
    try {
        const saved = JSON.parse(raw || "null");
        if (!saved) return seed();
        if (saved.version === 3) {
            const upgraded = restoreSingle(JSON.stringify({ ...saved, version: 4, deliveries: [], deliveryId: null }));
            if (!upgraded.selectedId) return upgraded;
            const migrated = upgraded.status === "reserved" ? { ...upgraded, status: "pending_donor" as Status } : upgraded;
            return { ...migrated, deliveryId: "FR-041", deliveries: [record(migrated, "FR-041")] };
        }
        if (saved.version !== 4 || !Array.isArray(saved.deliveries) || new Set(saved.deliveries.map((d: DeliveryRecord) => d.id)).size !== saved.deliveries.length) return seed();
        const base = restoreSingle(JSON.stringify({ ...seed(), listings: saved.listings, now: saved.now }));
        if (JSON.stringify(base.listings) !== JSON.stringify(saved.listings) || base.now !== saved.now) return seed();
        const deliveries: DeliveryRecord[] = [];
        for (const d of saved.deliveries) {
            if (!d || typeof d.id !== "string" || !/^FR-\d+$/.test(d.id)) return seed();
            const valid = restoreSingle(JSON.stringify({ ...base, ...d, deliveries: [], deliveryId: null }));
            if (!valid.selectedId || valid.now > saved.now) return seed();
            if (d.reservationKey !== undefined && typeof d.reservationKey !== "string") return seed();
            const migrated = valid.status === "reserved" && !valid.events.some(e => e.text.startsWith("Donor confirmed the requested")) ? { ...valid, status: "pending_donor" as Status } : valid;
            deliveries.push({ ...record(migrated, d.id), reservationKey: d.reservationKey });
        }
        const state = { ...base, deliveries };
        if (state.listings.some(l => totals(state, l.id).remaining < 0)) return seed();
        const busy = deliveries.filter(d => ["assigned", "ready", "transit", "arrived"].includes(d.status));
        if (new Set(busy.map(d => d.volunteerId ?? "nimali")).size !== busy.length) return seed();
        if (!deliveries.length) return state;
        const selected = deliveries.find(d => d.id === saved.deliveryId);
        return selected ? expireDonorHolds({ ...state, ...selected, deliveryId: selected.id, now: saved.now }) : seed();
    } catch { return seed(); }
}
