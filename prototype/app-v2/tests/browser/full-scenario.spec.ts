import { test, expect, type Page } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

async function role(page: Page, name: string) {
  await page.getByRole("link", { name: "Reviewer tools", exact: true }).click();
  await page.getByRole("button", { name: new RegExp("^" + name) }).click();
}
async function state(page: Page) {
  return page.evaluate(() =>
    JSON.parse(localStorage.getItem("food-relay-v2-direct-state")!),
  );
}
function metric(page: Page, label: string) {
  return page
    .locator(".metric")
    .filter({ has: page.getByText(label, { exact: true }) })
    .locator("strong");
}

async function checkImpactLayout(page: Page, roleName: string) {
  const directory = resolve("../docs/submission-ui");
  mkdirSync(directory, { recursive: true });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.getByText("FICTIONAL PROTOTYPE · V2", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Community teams" })).toHaveCount(0);
    await expect(page.getByRole("checkbox")).toHaveCount(0);
    await expect(page.locator("#content")).not.toContainText(/fictional|simulated|browser-only|no real|prototype/i);
    await expect(page.getByRole("heading", { name: "A little recognition" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: resolve(directory, roleName + "-impact-" + width + ".png"), fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
}

test("full audited evening: 12 offered, 4 delivered, feedback and all recognition", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const milestones: {
    step: string;
    status: string;
    offered: number;
    agreedQuantity: number;
    picked: number;
    received: number;
  }[] = [];
  async function record(step: string) {
    const s = await state(page);
    milestones.push({
      step,
      status: s.status,
      offered: s.quantity,
      agreedQuantity: s.request.confirmed,
      picked: s.picked,
      received: s.received,
    });
  }

  await test.step("Donor publishes 12 sealed labelled packs", async () => {
    await page.goto("/");
    await page.getByText("Explore without signing up", { exact: true }).click();
    await page.getByRole("button", { name: /^Donor/ }).click();
    await page
      .getByRole("link", { name: "Share surplus", exact: true })
      .click();
    await page.getByLabel("Quantity offered · packs").fill("12");
    await page
      .getByLabel("Ingredients & allergens")
      .fill(
        "Wheat flour, water, yeast, salt. Contains gluten; may contain sesame.",
      );
    await page.getByLabel("The packs are sealed").check();
    await page.getByRole("button", { name: "Publish offer" }).click();
    await expect(page.getByRole("status")).toContainText(
      "No food is reserved yet",
    );
    expect((await state(page)).request.confirmed).toBe(0);
    await record("Offer published");
  });
  await test.step("Recipient edits request, sees unsuitable match blocked, then accepts 4", async () => {
    await role(page, "Recipient");
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Request", exact: true })
      .click();
    await page.getByLabel("Packs requested", { exact: true }).fill("4");
    await page.getByLabel("Sealed bakery packs are suitable").uncheck();
    await page.getByRole("button", { name: "Save my request" }).click();
    await expect(
      page.getByText("No feasible delivery.", { exact: false }),
    ).toBeVisible();
    await page.getByLabel("I reviewed the ingredients").check();
    await expect(
      page.getByRole("button", { name: "Accept suggested quantity" }),
    ).toBeDisabled();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Request", exact: true })
      .click();
    await page.getByLabel("Sealed bakery packs are suitable").check();
    await page.getByRole("button", { name: "Save my request" }).click();
    await expect(
      page.getByRole("button", { name: "Accept suggested quantity" }),
    ).toBeDisabled();
    await page.getByLabel("I reviewed the ingredients").check();
    await page
      .getByRole("button", { name: "Accept suggested quantity" })
      .click();
    await expect(
      page.getByText("No volunteer has accepted yet.", { exact: false }),
    ).toBeVisible();
    await record("Recipient accepted 4");
  });
  await test.step("Volunteer accepts a feasible run; receipt and points stay zero", async () => {
    await role(page, "Volunteer");
    await page.getByRole("link", { name: "Review suggested pickup" }).click();
    await page.getByText("Why this match?", { exact: true }).click();
    await expect(
      page.getByText("17 minutes before the recipient’s cutoff.", {
        exact: false,
      }),
    ).toBeVisible();
    await expect(
      page.getByText("Ravi · Unavailable", { exact: true }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Accept pickup", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Confirm pickup", exact: true }),
    ).toHaveCount(0);
    await record("Volunteer assigned");
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Impact", exact: true })
      .click();
    await expect(metric(page, "Packs received")).toHaveText("0");
    await expect(metric(page, "Confirmed handoffs")).toHaveText("0");
    await expect(page.locator(".quantity-ticket strong")).toHaveText("0");
  });
  await test.step("Donor checks four-pack handover; volunteer separately checks and collects", async () => {
    await role(page, "Donor");
    await page.getByRole("link", { name: "Check the pickup" }).click();
    await expect(
      page.getByText("4 reserved · 8 outside this run", { exact: false }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Confirm pickup handover" }),
    ).toBeDisabled();
    await page.getByLabel("I checked the seals").check();
    await page.getByRole("button", { name: "Confirm pickup handover" }).click();
    await record("Donor checked pickup");
    await role(page, "Volunteer");
    await page.getByRole("link", { name: "View pickup details" }).click();
    await expect(
      page.getByRole("button", { name: "Confirm pickup", exact: true }),
    ).toBeDisabled();
    await page.getByLabel("The agreed quantity, seals").check();
    await page
      .getByRole("button", { name: "Confirm pickup", exact: true })
      .click();
    await record("Volunteer picked up 4");
    await page.reload();
    await expect(
      page.getByRole("button", { name: "I’ve reached the handoff point" }),
    ).toBeVisible();
  });
  await test.step("Arrival does not create receipt; recipient checks and receives exactly four", async () => {
    await page
      .getByRole("button", { name: "I’ve reached the handoff point" })
      .click();
    expect((await state(page)).received).toBe(0);
    await record("Volunteer arrived, no receipt");
    await role(page, "Recipient");
    await page
      .getByRole("link", { name: "View my delivery", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Confirm food received" }),
    ).toBeDisabled();
    await page.getByLabel("I received and checked").check();
    await page.getByLabel("Quantity actually received · packs").fill("5");
    await expect(
      page.getByRole("button", { name: "Confirm food received" }),
    ).toBeDisabled();
    await page.getByLabel("Quantity actually received · packs").fill("4");
    await page.getByRole("button", { name: "Confirm food received" }).click();
    await expect(
      page.getByRole("heading", { name: "4 packs received", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Confirm food received" }),
    ).toHaveCount(0);
    await record("Recipient confirmed 4 received");
    await page
      .getByRole("button", { name: "Confirm handoff details were clear" })
      .click();
    await expect(
      page.getByRole("button", { name: "Feedback recorded" }),
    ).toBeDisabled();
  });
  await test.step("All dashboards, mission, badge, points and impact reconcile", async () => {
    await role(page, "Volunteer");
    await page.getByRole("link", { name: "View pickup details" }).click();
    await page
      .getByRole("button", { name: "Confirm handoff details were clear" })
      .click();
    await page.getByRole("link", { name: "See your impact" }).click();
    await expect(metric(page, "Packs offered")).toHaveText("12");
    await expect(metric(page, "Packs received")).toHaveText("4");
    await expect(metric(page, "Confirmed handoffs")).toHaveText("1");
    await expect(
      page.getByText("1 of 1 confirmed handoff", { exact: true }),
    ).toBeVisible();
    await expect(page.locator(".quantity-ticket strong")).toHaveText("20");
    await expect(
      page.getByRole("heading", { name: "Care in motion · earned" }),
    ).toBeVisible();
    await page.reload();
    await expect(page.locator(".quantity-ticket strong")).toHaveText("20");
    await checkImpactLayout(page, "volunteer");
    await role(page, "Donor");
    await expect(metric(page, "Packs received")).toHaveText("4");
    await expect(metric(page, "Confirmed handoffs")).toHaveText("1");
    await page
      .getByRole("link", { name: "View my offer", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Confirm handoff details were clear" })
      .click();
    await page.goto("/donor/impact");
    await checkImpactLayout(page, "donor");
    await role(page, "Recipient");
    await page
      .getByRole("link", { name: "See the community’s shared impact" })
      .click();
    await expect(metric(page, "Packs received")).toHaveText("4");
    await expect(
      page.getByRole("heading", { name: "Community teams" }),
    ).toHaveCount(0);
  });
  const result = await state(page);
  expect(result.feedback.sort()).toEqual(["Donor", "Recipient", "Volunteer"]);
  expect(
    result.events.filter((e: { text: string }) =>
      e.text.startsWith("Recipient confirmed 4 packs received"),
    ),
  ).toHaveLength(1);
  expect(errors).toEqual([]);
  const directory = resolve("../docs/submission-ui");
  mkdirSync(directory, { recursive: true });
  writeFileSync(
    resolve(directory, "normal-result.json"),
    JSON.stringify(
      {
        baseURL: test.info().project.use.baseURL,
        milestones,
        finalState: result,
        browserErrors: errors,
      },
      null,
      2,
    ),
  );
  await page.screenshot({
    path: resolve(directory, "final-recipient-impact.png"),
    fullPage: true,
  });
});
