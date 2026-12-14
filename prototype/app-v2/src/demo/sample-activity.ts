import { reduce, seed, totals, deliveryFit, plannedHandoff, type Action, type State, type Status } from "./model";

// Working fictional activity for the prototype, shared by all three roles.
function legacyActivity(): State {
    const reserve: Action = { type: "reserve", listingId: "bread", quantity: 1, pointId: "library", start: 1070, end: 1100, reviewed: true };
    const steps: Action[] = [reserve, { type: "confirm-ready", ready: true }, { type: "accept" }, { type: "handover" }, { type: "pickup" }, { type: "arrive" }, { type: "receive", quantity: 1 }];
    const completed = steps.reduce(reduce, seed());
    const cancelled = [...steps.slice(0, 3), { type: "cancel" } as Action].reduce(reduce, seed());
    const stopped = [...steps.slice(0, 5), { type: "issue", reason: "The handoff could not be completed safely after collection. Food remains unconfirmed." } as Action].reduce(reduce, seed());
    const original = seed();
    let state: State = {
        ...original,
        now: Math.max(completed.now, cancelled.now, stopped.now),
        listings: [...original.listings, { ...original.listings[1], id: "evening-produce", name: "Evening vegetable packs", quantity: 12, pickupStart: 1100, pickupEnd: 1130 }],
        deliveries: [completed, cancelled, stopped].map((s, i) => ({ ...s.deliveries[0], id: `FR-0${41 + i}` })),
    };
    const request = (quantity: number): Action => ({ type: "reserve", listingId: "evening-produce", quantity, pointId: "library", start: 1110, end: 1140, reviewed: true });
    state = reduce(state, request(4));
    state = reduce(state, { type: "confirm-ready", ready: true });
    state = reduce(state, { type: "accept" });
    state = reduce(state, request(2));
    state = reduce(state, { type: "confirm-ready", ready: true });
    return reduce(state, request(1));
}

export function sampleActivity(): State {
    const original = seed();
    const listings = original.listings.map(l => l.id === "produce" || l.id === "rice" ? { ...l, pickupStart: 1080, pickupEnd: 1120 } : l);
    listings.push({ ...original.listings[1], id: "evening-produce", name: "Evening vegetable packs", quantity: 12, pickupStart: 1100, pickupEnd: 1130 });
    function delivery(stage: Status, listingId: string, quantity: number, volunteerId = "nimali", now = 1050): State {
        let state = { ...seed(), listings, now };
        state = reduce(state, { type: "reserve", listingId, quantity, pointId: "library", start: listingId === "bread" ? 1070 : 1090, end: listingId === "bread" ? 1100 : 1140, reviewed: true });
        const steps: Action[] = [{ type: "confirm-ready", ready: true }, { type: "accept" }, { type: "handover" }, { type: "pickup" }, { type: "arrive" }, { type: "receive", quantity }];
        const count = { available: 0, pending_donor: 0, reserved: 1, assigned: 2, ready: 3, transit: 4, arrived: 5, received: 6, closed: 2, rejected: 4 }[stage];
        for (const action of steps.slice(0, count)) state = reduce(state, action);
        if (stage === "closed") state = reduce(state, { type: "cancel" });
        if (stage === "rejected") state = reduce(state, { type: "issue", reason: "Food could not be handed over safely after collection. Collected packs remain unconfirmed." });
        const name = { nimali: "Nimali", kasun: "Kasun", amani: "Amani", ravi: "Ravi" }[volunteerId] || "Nimali";
        const record = { ...state.deliveries[0], volunteerId: state.deliveries[0].volunteerId ? volunteerId : undefined, events: state.deliveries[0].events.map(e => ({ ...e, text: e.text.replaceAll("Nimali", name) })) };
        return { ...state, ...record, deliveries: [record] };
    }
    const history = [delivery("received", "bread", 1), delivery("closed", "bread", 1), delivery("rejected", "bread", 1),
        reduce(delivery("pending_donor", "bread", 1), { type: "donor-unavailable" }),
        reduce(delivery("pending_donor", "bread", 1), { type: "expire-donor" })];
    const active = [delivery("ready", "rice", 2, "kasun"), delivery("transit", "produce", 2, "amani"), delivery("arrived", "bread", 2, "ravi")];
    const now = Math.max(...[...history, ...active].map(d => d.now));
    const upcoming = [delivery("pending_donor", "evening-produce", 1, "nimali", now), delivery("reserved", "evening-produce", 2, "nimali", now), delivery("assigned", "evening-produce", 4, "nimali", now)];
    const deliveries = [...upcoming, ...active, ...history].map((d, i) => ({ ...d.deliveries[0], id: "FR-" + String([46, 45, 44, 47, 48, 49, 41, 42, 43, 50, 51][i]).padStart(3, "0") }));
    return { ...seed(), listings: listings.map(l => l.id === "bread" ? { ...l, closed: true } : l), ...deliveries[0], now, deliveryId: deliveries[0].id, deliveries };
}

export function isUntouchedPreviousActivity(state: State): boolean {
    const previous = legacyActivity();
    const clean = (key: string, value: unknown) => key === "volunteerId" ? undefined : value;
    return state.now === previous.now && JSON.stringify(state.listings) === JSON.stringify(previous.listings)
        && JSON.stringify(state.deliveries, clean) === JSON.stringify(previous.deliveries, clean);
}

// Additional donor-confirmed requests make volunteer comparisons meaningful.
// Add once, preserve existing activity, and never refill acted-on requests.
export function addRecommendationActivity(state: State): State {
    if (!state.deliveries.length || state.now > 1110 || state.listings.length > 10 || state.deliveries.some(d => d.reservationKey?.startsWith("volunteer-choice-v1"))) return state;
    const selected = state.deliveryId;
    let next = state;
    for (const [index, template] of [
        { name: "Seasonal vegetable packs", contents: "Carrots, beans and pumpkin · 500 g per pack", quantity: 6, category: "Produce" as const, area: "Maradana" as const, load: 3, delay: 5, window: 35 },
        { name: "Sealed bread roll packs", contents: "4 plain bread rolls per pack", quantity: 8, category: "Bakery" as const, area: "Pettah" as const, load: 6, delay: 10, window: 50 },
    ].entries()) {
        const base = seed().listings[template.category === "Produce" ? 1 : 0];
        next = reduce(next, { type: "offer", listing: { ...base, name: template.name, contents: template.contents, quantity: template.quantity,
            area: template.area, pickupStart: state.now + template.delay, pickupEnd: state.now + template.window } });
        const food = next.listings.at(-1)!;
        next = reduce(next, { type: "reserve", listingId: food.id, quantity: template.load, pointId: index === 0 ? "library" : "station", reviewed: true, reservationKey: `volunteer-choice-v1-${index}` });
        next = reduce(next, { type: "confirm-ready", ready: true });
    }
    return selected ? reduce(next, { type: "select-delivery", id: selected }) : next;
}

// One-time population for existing review sessions; never replaces a working record.
export function addPendingDonorRequest(state: State): State {
    if (state.deliveries.some(d => d.status === "pending_donor")) return state;
    if (state.deliveries.some(d => d.reservationKey === "donor-request-population-v1")) return state;
    const now = state.now;
    let prepared = state;
    let listing = state.listings.find(l => {
        const window = plannedHandoff(state, l, "library");
        return !l.closed && l.pickupEnd - 10 > now && totals(state, l.id).remaining >= 2
            && deliveryFit(state, l, 2, "library", window.start, window.end).eligible;
    });
    if (!listing && state.listings.length < 12 && now < 1160) {
        const start = Math.min(1140, Math.max(1100, now + 5));
        const food = { ...seed().listings[1], name: "Fresh vegetable packs", quantity: 6, pickupStart: start, pickupEnd: Math.min(1170, Math.max(start + 20, now + 25)) };
        prepared = reduce(state, { type: "offer", listing: food });
        listing = prepared.listings.at(-1);
    }
    if (!listing) return state;
    const next = reduce(prepared, { type: "reserve", listingId: listing.id, quantity: 2, pointId: "library", reviewed: true, reservationKey: "donor-request-population-v1" });
    if (!next.deliveries.some(d => d.reservationKey === "donor-request-population-v1")) return state;
    return state.deliveryId ? reduce(next, { type: "select-delivery", id: state.deliveryId }) : next;
}
