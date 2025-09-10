import { test, expect } from "@playwright/test";

test.describe("DemoApp Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5175");
    // Wait for the app to load
    await page.waitForSelector('[data-testid="dashboard"]', { timeout: 10000 });
  });

  test("should display the main dashboard layout", async ({ page }) => {
    // Check header
    await expect(page.locator("h1")).toContainText("DemoApp");

    // Check main sections are present
    await expect(page.locator("text=Borrower Pipeline")).toBeVisible();
    await expect(page.locator("text=Broker Overview")).toBeVisible();
  });

  test("should have functional borrower pipeline tabs", async ({ page }) => {
    // Check tabs are present
    await expect(page.locator("text=New")).toBeVisible();
    await expect(page.locator("text=In Review")).toBeVisible();
    await expect(page.locator("text=Approved")).toBeVisible();

    // Click on different tabs
    await page.click("text=In Review");
    await page.click("text=New");
  });

  test("should allow borrower selection", async ({ page }) => {
    // Wait for borrowers to load
    await page.waitForSelector("text=Sarah Dunn", { timeout: 5000 });

    // Click on a borrower
    await page.click("text=Sarah Dunn");

    // Check if borrower details are displayed
    await expect(page.locator("text=sarah.dunn@example.com")).toBeVisible({
      timeout: 5000,
    });
  });

  test("should have expandable AI explainability section", async ({ page }) => {
    // Wait for borrower to be selected
    await page.waitForSelector("text=Sarah Dunn", { timeout: 5000 });
    await page.click("text=Sarah Dunn");

    // Check AI explainability section
    await expect(page.locator("text=AI Explainability")).toBeVisible({
      timeout: 5000,
    });

    // Try to expand/collapse (accordion behavior)
    const aiSection = page.locator("[data-radix-collection-item]").first();
    if (await aiSection.isVisible()) {
      await aiSection.click();
    }
  });

  test("should display broker information", async ({ page }) => {
    // Check broker info is loaded
    await expect(page.locator("text=Robert Turner")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.locator("text=Deals")).toBeVisible();
    await expect(page.locator("text=Approval Rate")).toBeVisible();
    await expect(page.locator("text=Pending")).toBeVisible();
  });

  test("should have AI assistant toggle", async ({ page }) => {
    // Check AI assistant toggle is present
    await expect(page.locator("text=AI Assistant")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.locator("text=E Ardsassist")).toBeVisible();

    // Try to toggle the switch
    const toggle = page.locator('[role="switch"]').first();
    if (await toggle.isVisible()) {
      await toggle.click();
    }
  });

  test("should show onboarding workflow steps", async ({ page }) => {
    // Check workflow steps are present
    await expect(page.locator("text=Onboarding Workflow")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.locator("text=Deal Intake")).toBeVisible();
    await expect(page.locator("text=IDV & Credit Check")).toBeVisible();
  });

  test("should have functional action buttons", async ({ page }) => {
    // Wait for borrower to be selected
    await page.waitForSelector("text=Sarah Dunn", { timeout: 5000 });
    await page.click("text=Sarah Dunn");

    // Wait for details to load
    await page.waitForSelector("text=Request Documents", { timeout: 5000 });

    // Test action buttons exist
    await expect(page.locator("text=Request Documents")).toBeVisible();
    await expect(page.locator("text=Send to Valuer")).toBeVisible();
    await expect(page.locator("text=Approve")).toBeVisible();
    await expect(
      page.locator("text=Escalate to Credit Committee")
    ).toBeVisible();
  });
});
