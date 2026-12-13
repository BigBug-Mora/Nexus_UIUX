import { test } from "node:test";
import assert from "node:assert/strict";
import { seed, reduce, restore, totals, matches, currentListing, deliveryFit, type Action, type State } from "../src/demo/model";
const reservation = (listingId = "bread", quantity = 4): Action => ({ type: "reserve", listingId, quantity, pointId: "library", start: 1070, end: 1100, reviewed: true });
const reserved = (id = "bread", n = 4) => reduce(seed(), reservation(id, n));
const assigned = () => reduce(reserved(), { type: "accept" });
const arrived = () => ["accept", "handover", "pickup", "arrive"].reduce((s, type) => reduce(s, { type } as Action), reserved());
test("distinct foods reserve the selected listing and preserve other stock", () => {
    for (const [id, quantity] of [["bread", 4], ["produce", 2], ["rice", 5]] as const) {
        const s = reserved(id, quantity);
        assert.equal(s.status, "reserved");
        assert.equal(currentListing(s)?.id, id);
        assert.equal(totals(s).reserved, quantity);
        assert.equal(totals(s).remaining, currentListing(s)!.quantity - quantity);
        for (const other of s.listings.filter(l => l.id !== id))
            assert.equal(totals(s, other.id).remaining, other.quantity);
        assert.deepEqual(reduce(s, reservation("rice", 1)), s);
    }
});
test("reservation requires deliberate review, valid stock, point, load and windows", () => {
    const s = seed();
    for (const patch of [{ reviewed: false }, { quantity: 0 }, { quantity: 13 }, { quantity: 1.5 }, { quantity: NaN }, { quantity: 9 }, { listingId: "missing" }, { pointId: "private-home" }, { end: 1080 }, { start: 1110 }]) {
        assert.deepEqual(reduce(s, { ...reservation(), ...patch } as Action), s);
    }
    const late = { ...s, now: 1075 };
    assert.deepEqual(reduce(late, reservation()), late);
    const closed = { ...s, late: true };
    assert.deepEqual(reduce(closed, reservation()), closed);
});
test("smaller available amounts are selected explicitly, never silently substituted", () => {
    const s = seed();
    s.listings[0].quantity = 3;
    assert.deepEqual(reduce(s, reservation("bread", 4)), s);
    const accepted = reduce(s, reservation("bread", 3));
    assert.equal(accepted.request.confirmed, 3);
    assert.equal(totals(accepted).remaining, 0);
});
test("normal delivery requires donor check, volunteer collection, arrival and actual receipt", () => {
    let s = seed();
    assert.deepEqual(reduce(s, { type: "accept" }), s);
    s = reduce(s, reservation());
    assert.equal(totals(s).remaining, 8);
    s = reduce(s, { type: "accept" });
    assert.equal(matches(s)[0].buffer, 17);
    assert.deepEqual(reduce(s, { type: "pickup" }), s);
    s = reduce(s, { type: "handover" });
    s = reduce(s, { type: "pickup" });
    assert.equal(s.picked, 4);
    assert.equal(totals(s).handoffs, 0);
    assert.deepEqual(reduce(s, { type: "receive", quantity: 4 }), s);
    s = reduce(s, { type: "arrive" });
    assert.equal(totals(s).handoffs, 0);
    s = reduce(s, { type: "receive", quantity: 4 });
    assert.equal(s.received, 4);
    assert.equal(totals(s).handoffs, 1);
    assert.equal(totals(s).remaining, 8);
    assert.deepEqual(reduce(s, { type: "receive", quantity: 4 }), s);
});
test("pickup deadline cancellation releases stock but cannot reoffer expired food", () => {
    const s = reduce(assigned(), { type: "cancel" });
    assert.equal(s.status, "closed");
    assert.equal(s.now, 1075);
    assert.equal(totals(s).reserved, 0);
    assert.equal(totals(s).remaining, 12);
    assert.equal(totals(s).handoffs, 0);
    assert.match(s.issue, /Please do not travel/);
    assert.equal(matches(s)[0].eligible, false);
    const resetReservation = { ...s, status: "available" as const, selectedId: null };
    assert.equal(deliveryFit(resetReservation, s.listings[0], 4, "library", 1070, 1100).eligible, false);
});
test("recipient cancellation releases only the selected listing before collection", () => {
    for (const initial of [reserved(), assigned(), reduce(assigned(), { type: "handover" })]) {
        const s = reduce(initial, { type: "decline" });
        assert.equal(s.request.confirmed, 0);
        assert.equal(totals(s).remaining, 12);
        assert.equal(totals(s).handoffs, 0);
        assert.equal(s.status, "closed");
        assert.deepEqual(restore(JSON.stringify(s)), s);
    }
    const collected = reduce(reduce(assigned(), { type: "handover" }), { type: "pickup" });
    assert.deepEqual(reduce(collected, { type: "decline" }), collected);
});
test("failed delivery never returns carried food or awards success", () => {
    const s = reduce(reduce(reduce(assigned(), { type: "handover" }), { type: "pickup" }), { type: "issue", reason: "Recipient unavailable" });
    assert.equal(s.status, "rejected");
    assert.equal(totals(s).remaining, 8);
    assert.equal(totals(s).unconfirmed, 4);
    assert.equal(totals(s).handoffs, 0);
    assert.deepEqual(restore(JSON.stringify(s)), s);
});
test("partial receipt counts only actual quantity and cannot be repeated", () => {
    const s = arrived();
    for (const quantity of [0, 5, 1.5, NaN])
        assert.deepEqual(reduce(s, { type: "receive", quantity }), s);
    const partial = reduce(s, { type: "receive", quantity: 3 });
    assert.equal(totals(partial).delivered, 3);
    assert.equal(totals(partial).unconfirmed, 1);
    assert.equal(totals(partial).handoffs, 1);
    for (let i = 0; i < 20; i++)
        assert.deepEqual(reduce(partial, { type: "receive", quantity: 4 }), partial);
});
test("donor can publish a distinct food with validation and no accidental reservation", () => {
    const s = seed(), food = { ...s.listings[1], name: "Fresh carrot packs", quantity: 3 };
    const published = reduce(s, { type: "offer", listing: food });
    assert.equal(published.listings.length, 4);
    assert.equal(published.selectedId, null);
    const selected = reduce(published, reservation("offer-4", 2));
    assert.equal(currentListing(selected)?.name, "Fresh carrot packs");
    assert.equal(totals(selected).remaining, 1);
    for (const patch of [{ ingredients: "" }, { name: " " }, { quantity: 0 }, { quantity: 41 }, { sealed: false }, { pickupEnd: 1050 }, { pickupStart: 1090, pickupEnd: 1080 }])
        assert.deepEqual(reduce(s, { type: "offer", listing: { ...food, ...patch } }), s);
});
test("handoff point affects fit and saved directions without exposing a home address", () => {
    const s = reduce(seed(), { ...reservation(), pointId: "station" } as Action);
    assert.equal(s.request.pointId, "station");
    assert.equal(matches(s)[0].arrival, 1088);
    assert.equal(matches(s)[0].buffer, 12);
    assert.deepEqual(restore(JSON.stringify(s)), s);
});
test("restore validates every stage and rejects incompatible or corrupt reservations", () => {
    let s: State = seed();
    assert.deepEqual(restore(JSON.stringify(s)), s);
    for (const action of [reservation(), { type: "accept" }, { type: "handover" }, { type: "pickup" }, { type: "arrive" }, { type: "receive", quantity: 4 }] as Action[]) {
        s = reduce(s, action);
        assert.deepEqual(restore(JSON.stringify(s)), s);
    }
    for (const raw of ["bad", "{}", JSON.stringify({ ...s, version: 2 }), JSON.stringify({ ...s, selectedId: "missing" }), JSON.stringify({ ...s, picked: 13 }), JSON.stringify({ ...s, received: 100 }), JSON.stringify({ ...s, request: null }), JSON.stringify({ ...s, events: [{}] }), JSON.stringify({ ...s, listings: [s.listings[0], s.listings[0], s.listings[1]] }), JSON.stringify({ ...seed(), selectedId: "bread" })])
        assert.deepEqual(restore(raw), seed());
});
test("feedback and recognition are idempotent and independent of volume", () => {
    let s = reduce(arrived(), { type: "receive", quantity: 1 });
    s = reduce(s, { type: "feedback", role: "Recipient" });
    assert.deepEqual(reduce(s, { type: "feedback", role: "Recipient" }), s);
    assert.equal(totals(s).handoffs * 20, 20);
    assert.equal(totals(reduce(assigned(), { type: "cancel" })).handoffs * 20, 0);
});
