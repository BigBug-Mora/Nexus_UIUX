import { reduce, seed, type Action, type State, type Status } from "./model";

export const deliveryExamples: { status: Status; note: string }[] = [
    { status: "pending_donor", note: "Requested packs held; donor must check and pack the food before confirming." },
    { status: "reserved", note: "Food reserved; waiting for a volunteer to accept." },
    { status: "assigned", note: "Volunteer accepted; the donor needs to check the pickup." },
    { status: "ready", note: "Donor checked the handover; waiting for volunteer collection." },
    { status: "transit", note: "Volunteer collected the food and is delivering it." },
    { status: "arrived", note: "Volunteer arrived; the recipient still needs to confirm receipt." },
    { status: "received", note: "Recipient confirmed the actual quantity received." },
    { status: "closed", note: "Delivery cancelled before collection; no receipt recorded." },
    { status: "rejected", note: "Delivery stopped after collection; carried food remains unconfirmed." },
];

// Independent preview snapshots: never added to working stock, history or impact.
export function deliveryExample(id?: string): State | undefined {
    const stage = deliveryExamples.find(e => id === `example-${e.status}`)?.status;
    if (!stage) return undefined;
    let state = reduce(seed(), { type: "reserve", listingId: "bread", quantity: 4, pointId: "library", start: 1070, end: 1100, reviewed: true });
    const steps: Action[] = [{ type: "confirm-ready", ready: true }, { type: "accept" }, { type: "handover" }, { type: "pickup" }, { type: "arrive" }, { type: "receive", quantity: 4 }];
    const count = { pending_donor: 0, reserved: 1, assigned: 2, ready: 3, transit: 4, arrived: 5, received: 6, closed: 2, rejected: 4, available: 0 }[stage];
    for (const action of steps.slice(0, count)) state = reduce(state, action);
    if (stage === "closed") state = reduce(state, { type: "cancel" });
    if (stage === "rejected") state = reduce(state, { type: "issue", reason: "Example: delivery could not be completed safely after collection." });
    const record = { ...state.deliveries[0], id: id! };
    return { ...state, deliveries: [record], deliveryId: record.id };
}
