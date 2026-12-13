import { test } from "node:test";
import assert from "node:assert/strict";
import {
  seed,
  reduce,
  restore,
  totals,
  matches,
  type State,
} from "../src/demo/model";
function offer(quantity = 12) {
  const s = seed();
  return reduce(s, {
    type: "offer",
    quantity,
    ingredients: s.ingredients,
    sealed: true,
  });
}
function reserved() {
  return reduce(offer(), { type: "respond", accept: true });
}
function assigned() {
  return reduce(reserved(), { type: "accept" });
}
function arrived() {
  let s = assigned();
  for (const type of ["handover", "pickup", "arrive"] as const)
    s = reduce(s, { type });
  return s;
}
test("direct delivery requires all three roles and recipient receipt", () => {
  let s = offer();
  assert.equal(totals(s).reserved, 0);
  assert.deepEqual(reduce(s, { type: "accept" }), s);
  s = reduce(s, { type: "respond", accept: true });
  assert.equal(totals(s).reserved, 4);
  assert.equal(totals(s).remaining, 8);
  assert.deepEqual(reduce(s, { type: "respond", accept: true }), s);
  s = reduce(s, { type: "accept" });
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
test("partial offer is accepted explicitly and cannot reserve more than requested or offered", () => {
  let s = offer(3);
  assert.equal(s.request.confirmed, 0);
  s = reduce(s, { type: "respond", accept: true });
  assert.equal(s.request.confirmed, 3);
  assert.equal(totals(s).remaining, 0);
  assert.deepEqual(
    reduce(s, { type: "updateRequest", quantity: 9, acceptsBakery: true }),
    s,
  );
});
test("cancellation releases reservation with no receipt or reward", () => {
  const s = reduce(assigned(), { type: "cancel" });
  assert.equal(s.status, "closed");
  assert.equal(totals(s).reserved, 0);
  assert.equal(totals(s).remaining, 12);
  assert.equal(totals(s).handoffs, 0);
  assert.equal(s.request.status, "unavailable");
  assert.ok(matches(s).every((m) => !m.eligible));
  assert.deepEqual(reduce(s, { type: "pickup" }), s);
});
test("recipient can decline before pickup without penalty", () => {
  for (const initial of [
    offer(),
    reserved(),
    assigned(),
    reduce(assigned(), { type: "handover" }),
  ]) {
    const s = reduce(initial, { type: "respond", accept: false });
    assert.equal(s.request.status, "declined");
    assert.equal(totals(s).reserved, 0);
    assert.equal(totals(s).remaining, 12);
    assert.equal(totals(s).handoffs, 0);
  }
});
test("matching checks recipient suitability, load and both windows", () => {
  const s = offer();
  assert.equal(matches(s)[0].name, "Nimali");
  assert.equal(matches(s)[0].buffer, 17);
  for (const patch of [{ vehicle: 2 }, { late: true }, { cutoff: 1080 }]) {
    const updated = reduce(s, {
      type: "settings",
      vehicle: 8,
      late: false,
      cutoff: 1100,
      ...patch,
    });
    assert.ok(matches(updated).every((m) => !m.eligible));
    assert.deepEqual(
      reduce(updated, { type: "respond", accept: true }),
      updated,
    );
  }
  const unsuitable = reduce(s, {
    type: "updateRequest",
    quantity: 4,
    acceptsBakery: false,
  });
  assert.ok(matches(unsuitable).every((m) => !m.eligible));
  assert.equal(
    reduce(seed(), {
      type: "offer",
      quantity: 12,
      ingredients: "",
      sealed: false,
    }).status,
    "draft",
  );
});
test("failed delivery never returns carried food to donor availability", () => {
  let s = reduce(assigned(), { type: "handover" });
  s = reduce(s, { type: "pickup" });
  s = reduce(s, { type: "issue", reason: "Recipient unavailable" });
  assert.equal(s.status, "rejected");
  assert.equal(s.picked, 4);
  assert.equal(totals(s).remaining, 8);
  assert.equal(totals(s).reserved, 0);
  assert.equal(totals(s).handoffs, 0);
  assert.equal(totals(s).unconfirmed, 4);
  assert.deepEqual(restore(JSON.stringify(s)), s);
});
test("only actual received packs count; over-receipt and repeated actions are rejected", () => {
  const s = arrived();
  assert.deepEqual(reduce(s, { type: "receive", quantity: 5 }), s);
  const partial = reduce(s, { type: "receive", quantity: 3 });
  assert.equal(totals(partial).delivered, 3);
  assert.equal(totals(partial).unconfirmed, 1);
  assert.equal(totals(partial).handoffs, 1);
  let repeated = partial;
  for (let i = 0; i < 100; i++) {
    repeated = reduce(repeated, { type: "receive", quantity: 4 });
    assert.deepEqual(repeated, partial);
  }
});
test("storage validates every transition and resets the superseded centre schema", () => {
  let s: State = seed();
  for (const action of [
    { type: "offer", quantity: 12, ingredients: s.ingredients, sealed: true },
    { type: "respond", accept: true },
    { type: "accept" },
    { type: "handover" },
    { type: "pickup" },
    { type: "arrive" },
    { type: "receive", quantity: 4 },
  ] as const) {
    s = reduce(s, action);
    assert.deepEqual(restore(JSON.stringify(s)), s);
  }
  // Retired team preferences must not reset an otherwise valid completed run.
  assert.deepEqual(restore(JSON.stringify({ ...s, optedIn: true })), s);
  for (const raw of [
    "bad",
    "{}",
    JSON.stringify({ ...seed(), version: 1 }),
    JSON.stringify({ ...seed(), received: 100 }),
    JSON.stringify({ ...seed(), request: null }),
    JSON.stringify({ ...seed(), events: [{}] }),
  ])
    assert.deepEqual(restore(raw), seed());
});
test("feedback and points are idempotent and never depend on volume", () => {
  let s = reduce(arrived(), { type: "receive", quantity: 1 });
  s = reduce(s, { type: "feedback", role: "Recipient" });
  assert.deepEqual(reduce(s, { type: "feedback", role: "Recipient" }), s);
  assert.equal(totals(s).handoffs * 20, 20);
  assert.equal(totals(reduce(assigned(), { type: "cancel" })).handoffs * 20, 0);
});
