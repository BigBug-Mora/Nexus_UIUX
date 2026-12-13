import { test, expect } from "@playwright/test";
test("normal journey, persistence, recognition and cancellation", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Publish offer" })).toBeEnabled();
  await page.screenshot({path:'../docs/phases/phase-06-inclusion/donor-desktop.png',fullPage:true});
  await page.getByRole("button", { name: "Publish offer" }).click();
  await page.getByRole("button", { name: "Volunteer", exact: true }).click();
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:'../docs/phases/phase-06-inclusion/volunteer-desktop.png',fullPage:true});
  await page.getByText("Why this match?", { exact: true }).click();
  await expect(
    page.getByText("17 minutes before cutoff", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Accept pickup", exact: true })
    .click();
  await page.reload();
  await page
    .getByRole("button", { name: "Confirm pickup", exact: true })
    .click();
  await page.getByRole("button", { name: "Partner", exact: true }).click();
  await page.getByRole("button", { name: "Confirm inspected receipt" }).click();
  await page.getByRole("button", { name: "Allocate 3", exact: true }).click();
  await page.getByRole("button", { name: "Recipient", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "3 of 4 packs", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Accept collection", exact: true })
    .click();
  await page.getByRole("button", { name: "Partner", exact: true }).click();
  await page.getByRole("button", { name: "Record collection" }).click();
  await page.getByRole("button", { name: "Our impact", exact: true }).click();
  await expect(
    page.getByText("Care in motion · earned", { exact: true }),
  ).toBeVisible();
  const stored = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("food-relay-v1")!),
  );
  expect(stored.accepted).toBe(12);
  expect(stored.requests[0].status).toBe("collected");
  await page.getByLabel("Include my demo activity").check();
  await page.getByRole("button", { name: "Reset / scenarios" }).click();
  await page
    .getByRole("button", { name: "Load assigned run · cancellation test" })
    .click();
  await page
    .getByRole("button", { name: "Cancel pickup · no penalty" })
    .click();
  await expect(
    page.getByText("Food unavailable. This pickup closed", { exact: false }),
  ).toBeVisible();
  const closed = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("food-relay-v1")!),
  );
  expect(closed.status).toBe("closed");
  expect(closed.accepted).toBe(0);
});
test("phone layouts, translated labels and invalid storage", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Publish offer" }),
  ).toBeEnabled();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for(const role of ['Donor','Volunteer','Partner','Recipient','Our impact']){
      await page.getByRole('button',{name:role,exact:true}).click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button',{name:'Donor',exact:true}).click();
  await page.screenshot({path:'../docs/phases/phase-06-inclusion/donor-mobile.png',fullPage:true});
  await page.getByRole('button',{name:'Reset / scenarios'}).click();
  await expect(page.getByRole('button',{name:'Reset to the beginning',exact:true})).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button',{name:'Keep current evening'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel("Interface language").selectOption("si");
  await expect(
    page.getByRole("button", { name: "පරිත්‍යාගශීලී", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Interface language").selectOption("ta");
  await expect(
    page.getByRole("button", { name: "நன்கொடையாளர்", exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.evaluate(() =>
    localStorage.setItem("food-relay-v1", '{"version":1,"status":"broken"}'),
  );
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Publish offer" }),
  ).toBeVisible();
});
