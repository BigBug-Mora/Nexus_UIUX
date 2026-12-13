import { test, expect, type Page } from "@playwright/test";
async function switchRole(page: Page, role: string) {
  await page.getByRole("link", { name: "Demo controls", exact: true }).click();
  await page.getByRole("button", { name: new RegExp("^" + role) }).click();
}
test("three-role direct handoff and cancellation on mobile", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /^Donor/ })).toBeEnabled();
  await expect(
    page.getByRole("button", { name: /Receiving partner/ }),
  ).toHaveCount(0);
  await page.screenshot({
    path: "../docs/account-ui-revision/welcome-mobile.png",
    fullPage: true,
  });
  await page.getByRole("link", { name: "Sign in", exact: true }).click();
  await page.getByRole("button", { name: "Donor", exact: true }).click();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByRole("link", { name: "Share surplus", exact: true }).click();
  await page.getByLabel("The packs are sealed").check();
  await page.getByRole("button", { name: "Publish offer" }).click();
  await switchRole(page, "Recipient");
  await page
    .getByRole("link", { name: "View my delivery", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "4 of 4 packs suggested" }),
  ).toBeVisible();
  await page.getByLabel("I reviewed the ingredients").check();
  await page.getByRole("button", { name: "Accept suggested quantity" }).click();
  await switchRole(page, "Volunteer");
  await page.getByRole("link", { name: "Review suggested pickup" }).click();
  await expect(
    page.getByText("Private handoff directions", { exact: true }),
  ).toHaveCount(0);
  await page.getByText("Why this match?", { exact: true }).click();
  await expect(
    page.getByText("17 minutes before", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Accept pickup", exact: true })
    .click();
  await expect(
    page.getByText("Private handoff directions", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Confirm pickup", exact: true }),
  ).toHaveCount(0);
  await switchRole(page, "Donor");
  await page.getByRole("link", { name: "Check the pickup" }).click();
  await page.getByLabel("I checked the seals").check();
  await page.getByRole("button", { name: "Confirm pickup handover" }).click();
  await switchRole(page, "Volunteer");
  await page.getByRole("link", { name: "View pickup details" }).click();
  await page.getByLabel("The agreed quantity, seals").check();
  await page
    .getByRole("button", { name: "Confirm pickup", exact: true })
    .click();
  await page.reload();
  await page
    .getByRole("button", { name: "I’ve reached the handoff point" })
    .click();
  let state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("food-relay-v2-direct-state")!),
  );
  expect(state.received).toBe(0);
  await switchRole(page, "Recipient");
  await page
    .getByRole("link", { name: "View my delivery", exact: true })
    .click();
  await page.screenshot({
    path: "../docs/account-ui-revision/recipient-delivery-mobile.png",
    fullPage: true,
  });
  await page.getByLabel("I received and checked").check();
  await page.getByRole("button", { name: "Confirm food received" }).click();
  state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("food-relay-v2-direct-state")!),
  );
  expect(state.received).toBe(4);
  await switchRole(page, "Volunteer");
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Impact", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Care in motion · earned" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Demo controls", exact: true }).click();
  await page.getByRole("button", { name: "Reset / load cancellation" }).click();
  await page
    .getByRole("button", { name: "Load assigned pickup · cancellation test" })
    .click();
  await page
    .getByRole("button", { name: "Cancel pickup · no penalty" })
    .click();
  await page
    .getByRole("button", { name: "Confirm cancellation", exact: true })
    .click();
  await switchRole(page, "Recipient");
  await page
    .getByRole("link", { name: "View my delivery", exact: true })
    .click();
  await expect(
    page.getByText("Food unavailable for this run.", { exact: false }),
  ).toBeVisible();
});
test("registration, sign-in, session restore and retired partner route", async ({
  page,
}) => {
  await page.goto("/register");
  await expect(
    page.getByRole("button", { name: "Receiving partner", exact: true }),
  ).toHaveCount(0);
  await page.getByLabel("Fictional display name").fill("Demo Neighbour");
  await page.getByRole("button", { name: "Recipient", exact: true }).click();
  await page.screenshot({ path: "../docs/account-ui-revision/registration-mobile.png", fullPage: true });
  await page.getByLabel("Email address", { exact: true }).fill("not-an-email");
  await page.getByLabel("Demo password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Create demo account" }).click();
  await expect(page).toHaveURL(/\/register$/);
  expect(await page.getByLabel("Email address", { exact: true }).evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
  await page.getByLabel("Email address", { exact: true }).fill("Neighbour+Evening@Example.org");
  await page.getByLabel("Demo password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Create demo account" }).click();
  await expect(page).toHaveURL(/\/recipient$/);
  await expect(page.getByText("FICTIONAL PROTOTYPE · V2", { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Hello, Demo Neighbour." })).toBeVisible();
  const retired = await page.goto("/partner/requests");
  expect(retired?.status()).toBe(404);
  await page.goto("/donor/offers");
  await expect(
    page.getByRole("heading", { name: "A different community role" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return to my home" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Account", exact: true })
    .click();
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.getByLabel("Email address", { exact: true }).fill("neighbour+evening@example.org");
  await page.getByLabel("Demo password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/recipient$/);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Hello, Demo Neighbour." }),
  ).toBeVisible();
});
test("direct-delivery pages remain responsive and old scenario data is isolated", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /^Donor/ })).toBeEnabled();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.getByRole("button", { name: /^Donor/ }).click();
  await page.screenshot({
    path: "../docs/account-ui-revision/donor-home-desktop.png",
    fullPage: true,
  });
  for (const [role, routes] of [
    [
      "Donor",
      [
        "/donor",
        "/donor/new",
        "/donor/offers",
        "/donor/impact",
        "/donor/account",
      ],
    ],
    ["Volunteer", ["/volunteer", "/volunteer/runs", "/volunteer/impact"]],
    ["Recipient", ["/recipient", "/recipient/request", "/recipient/delivery"]],
  ] as const) {
    await switchRole(page, role);
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("#content")).toBeVisible();
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `${route} at ${width}`,
        ).toBeTruthy();
      }
    }
  }
  await page.getByRole("link", { name: "Demo controls", exact: true }).click();
  await page.getByRole("button", { name: "Reset / load cancellation" }).click();
  await expect(
    page.getByRole("button", { name: "Start from the beginning" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.evaluate(() =>
    localStorage.setItem(
      "food-relay-v2-state",
      JSON.stringify({ version: 1, status: "received", accepted: 12 }),
    ),
  );
  await page.reload();
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("food-relay-v2-direct-state")!)
          .received,
    ),
  ).toBe(0);
});
