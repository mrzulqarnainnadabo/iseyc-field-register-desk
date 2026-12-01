import { test, expect } from "@playwright/test";

test("public homepage is the branded post-event Reflection Room", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/The Reflection Room/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://from-girlhood-to-greatness.onrender.com");
  await expect(page.getByRole("heading", { name: /The gathering has ended.*Your journey hasn’t/i })).toBeVisible();
  await expect(page.getByText(/Accepting My Greatness — From Becoming Her to Believing in Her/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Revisit the memories/ }).first()).toHaveAttribute("href", "https://shooterphotography76.pixieset.com/empowerwithhafsa/");
  await expect(page.getByRole("link", { name: /Open the event gallery/ })).toHaveAttribute("href", "https://shooterphotography76.pixieset.com/empowerwithhafsa/");
  await expect(page.getByRole("heading", { name: /Make space for.*what comes next/i })).toBeVisible();
  await expect(page.getByText("HER EXPERIENCE · HER GROWTH · HER VOICE")).toBeVisible();
  await expect(page.getByRole("link", { name: /Staff access/ })).toBeVisible();
});

test("reflection flow advances one question at a time and submits only after a rating", async ({ page }) => {
  await page.goto("/");
  const flow = page.locator(".reflection-flow");
  await expect(flow.getByText("01 / 06")).toBeVisible();
  await flow.getByRole("heading", { name: "What are you carrying with you?" }).waitFor();
  await flow.getByRole("button", { name: /Continue/ }).click();
  await expect(flow.getByRole("heading", { name: "What did you discover about yourself?" })).toBeVisible();
  await flow.getByRole("button", { name: /Continue/ }).click();
  await expect(flow.getByRole("heading", { name: /What is one thing you want to do differently/ })).toBeVisible();
  await flow.getByRole("button", { name: /Continue/ }).click();
  await expect(flow.getByRole("heading", { name: /How did the gathering feel for you/ })).toBeVisible();
  await flow.getByRole("button", { name: "Continue" }).click();
  await expect(flow.locator('[role="alert"]')).toContainText("Choose a rating");
  await flow.getByRole("button", { name: "5" }).click();
  await flow.getByRole("button", { name: "Continue" }).click();
  await expect(flow.getByRole("heading", { name: /What should we improve or explore next/ })).toBeVisible();
  await flow.getByRole("button", { name: "Continue" }).click();
  await expect(flow.getByRole("heading", { name: /Would you like to leave a few words/ })).toBeVisible();
  await expect(flow.getByText(/only be shared publicly if you explicitly give permission/)).toBeVisible();
});

test("mobile Reflection Room layout has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const widths = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport);
  expect(widths.body).toBeLessThanOrEqual(widths.viewport);
  await expect(page.getByRole("link", { name: /Share your reflection/ })).toBeVisible();
});

test("legacy feedback URL redirects to the Reflection Room", async ({ page }) => {
  await page.goto("/feedback");
  await expect(page).toHaveURL(/#reflect$/);
  await expect(page.getByRole("heading", { name: /Make space for.*what comes next/i })).toBeVisible();
});

test("reflection API validates input and rejects persistence failure without false success", async ({ page, request }) => {
  const invalid = await request.post("/api/feedback", { data: {} });
  expect(invalid.status()).toBe(400);
  await page.goto("/");
  const flow = page.locator(".reflection-flow");
  for (let i = 0; i < 3; i += 1) await flow.getByRole("button", { name: /Continue/ }).click();
  await flow.getByRole("button", { name: "5" }).click();
  await flow.getByRole("button", { name: /Continue/ }).click();
  await flow.getByRole("button", { name: /Continue/ }).click();
  await flow.getByRole("button", { name: /Send my reflection/ }).click();
  await expect(flow.locator('[role="alert"]')).toContainText("could not be saved");
  await expect(flow.getByText("Your reflection is with us")).toHaveCount(0);
});

test("staff reflection data is protected", async ({ request }) => {
  const response = await request.get("/api/staff/feedback");
  expect(response.status()).toBe(401);
});

test("30-day reflection is date-gated and offers a separate anonymous return journey", async ({ page, request }) => {
  const invalid = await request.post("/api/feedback/follow-up", { data: {} });
  expect(invalid.status()).toBe(400);
  await page.goto("/30-day");
  await expect(page).toHaveTitle(/30-day reflection/i);
  await expect(page.getByRole("heading", { name: /The gathering was a moment/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /What has changed since then/ })).toBeVisible();
  await page.getByRole("button", { name: /Share my 30-day reflection/ }).click();
  await expect(page.locator(".followup-form .form-error")).toContainText("Share at least one part");
  await page.setViewportSize({ width: 360, height: 800 });
  const widths = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport);
});
