import { reduce, seed, type Action, type State } from "./model";

// Working fictional activity for the prototype, shared by all three roles.
export function sampleActivity(): State {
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
