import { test, expect } from "@playwright/test";
test("registration, sign-in, session restore and retired partner route", async ({
  page,
}) => {
  await page.goto("/register");
  await expect(
    page.getByRole("button", { name: "Receiving partner", exact: true }),
  ).toHaveCount(0);
  await page.getByLabel("Display name").fill("Demo Neighbour");
  await page.getByRole("button", { name: "Recipient", exact: true }).click();
  await page.screenshot({ path: "../docs/browse-first/registration-mobile.png", fullPage: true });
  await page.getByLabel("Email address", { exact: true }).fill("not-an-email");
  await page.getByLabel("Password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/register$/);
  expect(await page.getByLabel("Email address", { exact: true }).evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
  await page.getByLabel("Email address", { exact: true }).fill("Neighbour+Evening@Example.org");
  await page.getByLabel("Password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/recipient$/);
  await expect(page.getByText("FICTIONAL PROTOTYPE · V2", { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Food available near you" })).toBeVisible();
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
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("#content")).not.toContainText(/fictional|simulated|browser-only|no real|prototype/i);
    await expect(page.getByRole("link", { name: "Reviewer tools", exact: true })).toBeVisible();
    await page.screenshot({ path: "../docs/browse-first/account-" + width + ".png", fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.screenshot({ path: "../docs/browse-first/sign-in-mobile.png", fullPage: true });
  await page.getByLabel("Email address", { exact: true }).fill("neighbour+evening@example.org");
  await page.getByLabel("Password", { exact: true }).fill("WrongPassword");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.locator("form").getByRole("alert")).toHaveText("Email or password is incorrect.");
  await page.getByLabel("Password", { exact: true }).fill("Fictional123!");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/recipient$/);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Food available near you" }),
  ).toBeVisible();
});
