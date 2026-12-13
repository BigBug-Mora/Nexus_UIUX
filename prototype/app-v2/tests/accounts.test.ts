import { test } from "node:test";
import assert from "node:assert/strict";
import {
  passwordDigest,
  restoreAccounts,
  demoAccounts,
  isRole,
  isEmail,
} from "../src/demo/accounts";
test("custom account verifier is stable without persisting raw passwords", async () => {
  const first = await passwordDigest("Fictional123!");
  assert.equal(first.length, 64);
  assert.equal(first, await passwordDigest("Fictional123!"));
  assert.notEqual(first, await passwordDigest("WrongPassword"));
  const account = {
    name: "Demo neighbour",
    email: "neighbour@foodrelay.demo",
    role: "recipient",
    digest: first,
  };
  assert.deepEqual(restoreAccounts(JSON.stringify([account])), [account]);
  for (const email of ["person@gmail.com", "Neighbour+evening@Example.org", "helper@ngo.org.lk", account.email]) {
    assert.equal(isEmail(email), true);
    assert.deepEqual(restoreAccounts(JSON.stringify([{ ...account, email }])), [{ ...account, email }]);
  }
  for (const email of ["", "not-an-email", "person@@example.com", "person name@example.com", "person@-example.com", null]) {
    assert.equal(isEmail(email), false);
  }
  assert.deepEqual(restoreAccounts("invalid"), []);
  assert.deepEqual(
    restoreAccounts(
      JSON.stringify([
        { ...account, role: "admin" },
        { ...account, email: "not-an-email" },
      ]),
    ),
    [],
  );
  assert.equal(isRole("partner"), false);
  assert.equal(isRole("admin"), false);
  assert.equal(new Set(demoAccounts.map((a) => a.email)).size, 3);
});
