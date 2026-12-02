import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("shows validation errors and focuses nothing destructive on empty submit", async ({ page }) => {
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Please choose an option.")).toBeVisible();
    await expect(page.getByText(/at least 20 characters/)).toBeVisible();
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
  });

  test("rejects an invalid email", async ({ page }) => {
    await page.getByLabel("Work email").fill("not-an-email");
    await page.getByLabel("Work email").blur();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  });

  test("submits a valid enquiry and shows the success state", async ({ page }) => {
    await page.getByLabel("Name").fill("Ada Example");
    await page.getByLabel("Work email").fill("ada@example.com");
    await page.getByLabel("Company (optional)").fill("Example Ltd");
    await page.getByRole("radio", { name: "Discovery sprint" }).check();
    await page
      .getByLabel("What are you trying to achieve?")
      .fill("We want to automate intake of supplier invoices into our ERP system.");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("status")).toContainText("Thank you");
    await page.getByRole("button", { name: "Send another message" }).click();
    await expect(page.getByLabel("Name")).toHaveValue("");
  });
});
