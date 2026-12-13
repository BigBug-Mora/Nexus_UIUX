import { test } from "node:test";
import assert from "node:assert/strict";
import {
  seed,
  reduce,
  totals,
  matches,
  restore,
  type State,
} from "../src/demo/model";
function offer() {
  const s = seed();
  return reduce(s, {
    type: "offer",
    quantity: 12,
    ingredients: s.ingredients,
    sealed: true,
  });
}
function received() {
  let s = offer();
  for (const type of ["accept", "pickup"] as const) s = reduce(s, { type });
  return reduce(s, { type: "receive", quantity: 12 });
}
test("full handoff preserves stock and credits exactly once", () => {
  let s = offer();
  assert.equal(totals(s).stock, 0);
  s = reduce(s, { type: "accept" });
  assert.equal(totals(s).free, 8);
  assert.deepEqual(reduce(s, { type: "accept" }), s);
  s = reduce(s, { type: "pickup" });
  assert.equal(totals(s).stock, 0);
  s = reduce(s, { type: "receive", quantity: 12 });
  assert.equal(totals(s).stock, 12);
  assert.deepEqual(reduce(s, { type: "receive", quantity: 12 }), s);
  s = reduce(s, { type: "allocate", id: "FR-041", quantity: 3 });
  assert.equal(totals(s).stock, 9);
  s = reduce(s, { type: "respond", id: "FR-041", accept: true });
  s = reduce(s, { type: "collect", id: "FR-041" });
  assert.equal(totals(s).collected, 3);
  assert.equal(totals(s).stock, 9);
  assert.equal(totals(s).handoffs, 1);
  assert.deepEqual(reduce(s, { type: "collect", id: "FR-041" }), s);
});
test("cancellation releases capacity and cannot create food or points", () => {
  let s = reduce(offer(), { type: "accept" });
  s = reduce(s, { type: "cancel" });
  assert.equal(s.status, "closed");
  assert.equal(totals(s).held, 0);
  assert.equal(totals(s).free, 20);
  assert.equal(totals(s).stock, 0);
  assert.equal(totals(s).handoffs, 0);
  assert.equal(s.requests[0].status, "pending");
  assert.ok(matches(s).every((m) => !m.eligible));
  assert.deepEqual(reduce(s, { type: "pickup" }), s);
});
test("constraints change matches deterministically", () => {
  const s = offer();
  assert.equal(matches(s)[0].name, "Nimali");
  assert.equal(matches(s)[0].buffer, 17);
  assert.ok(!matches(s)[1].eligible);
  for (const patch of [
    { capacity: 8 },
    { vehicle: 6 },
    { category: false },
    { cutoff: 1080 },
    { late: true },
  ]) {
    const next = reduce(s, {
      type: "settings",
      capacity: 20,
      vehicle: 16,
      category: true,
      cutoff: 1100,
      late: false,
      ...patch,
    });
    assert.ok(matches(next).every((m) => !m.eligible));
    assert.deepEqual(reduce(next, { type: "accept" }), next);
  }
});
test("rejection and unsafe listings cannot confirm stock", () => {
  const s = seed();
  assert.equal(
    reduce(s, { type: "offer", quantity: 12, ingredients: "", sealed: false }),
    s,
  );
  let r = reduce(offer(), { type: "accept" });
  r = reduce(r, { type: "pickup" });
  r = reduce(r, { type: "reject" });
  assert.equal(totals(r).stock, 0);
  assert.equal(totals(r).handoffs, 0);
});
test("declining releases allocation and over-allocation is rejected", () => {
  let s = received();
  assert.deepEqual(
    reduce(s, { type: "allocate", id: "FR-041", quantity: 13 }),
    s,
  );
  s = reduce(s, { type: "allocate", id: "FR-041", quantity: 3 });
  s = reduce(s, { type: "respond", id: "FR-041", accept: false });
  assert.equal(totals(s).stock, 12);
  assert.equal(s.requests[0].allocated, 0);
});
test("partial receipt and assisted requests use the same finite stock", () => {
  let s = reduce(offer(), { type: "accept" });
  s = reduce(s, { type: "pickup" });
  s = reduce(s, { type: "receive", quantity: 2 });
  s = reduce(s, { type: "request", quantity: 4, source: "phone" });
  s = reduce(s, { type: "allocate", id: "FR-041", quantity: 2 });
  assert.equal(totals(s).stock, 0);
  assert.deepEqual(
    reduce(s, { type: "allocate", id: "FR-042", quantity: 1 }),
    s,
  );
});
test("invalid, stale and corrupted storage safely reset", () => {
  for (const raw of [
    null,
    "bad",
    "{}",
    JSON.stringify({ ...seed(), version: 2 }),
    JSON.stringify({ ...seed(), requests: [null] }),
    JSON.stringify({ ...seed(), accepted: 99 }),
    JSON.stringify({ ...seed(), events: [{}] }),
  ])
    assert.deepEqual(restore(raw), seed());
  const s = received();
  assert.deepEqual(restore(JSON.stringify(s)), s);
});
test("random repeated actions cannot produce negative quantities", () => {
  let s: State = received();
  const actions = [
    { type: "accept" },
    { type: "receive", quantity: 12 },
    { type: "allocate", id: "FR-041", quantity: 3 },
    { type: "respond", id: "FR-041", accept: true },
    { type: "collect", id: "FR-041" },
    { type: "cancel" },
  ] as const;
  for (let i = 0; i < 500; i++) {
    s = reduce(s, actions[i % actions.length]);
    const t = totals(s);
    assert.ok(t.stock >= 0 && t.free >= 0 && t.collected <= s.accepted);
    assert.ok(t.handoffs <= 1);
  }
});
