import { expect, test } from "@playwright/test"

/**
 * The guardian journey. The access checks need nothing but the site. The full
 * flow needs a running API with a fresh invitation: set GUARDIAN_E2E_TOKEN to
 * the token in the emailed link (/guardian-invite/<token>) and the spec creates
 * the guardian, fills the details, uploads the papers and sends them for review.
 */

const token = process.env.GUARDIAN_E2E_TOKEN
const password = "Guardian-Pass-2026!"

// A 1x1 PNG, enough for the upload rules and the scan.
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
)

test.describe("access", () => {
  for (const path of ["/guardian", "/guardian/progress", "/admin/guardians"]) {
    test(`${path} sends an anonymous visitor to the login page`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 })
      expect([302, 307, 308]).toContain(response.status())
      expect(response.headers().location).toContain("/login")
    })
  }
})

test.describe("the invitation to become a guardian", () => {
  test.skip(!token, "Set GUARDIAN_E2E_TOKEN to a fresh invitation token to run the full flow.")

  test("a new guardian accepts, sends the papers and waits for review", async ({ page }) => {
    const unique = Date.now()

    await page.goto(`/guardian-invite/${token}`)
    await page.getByPlaceholder("Your name").fill("Pat Guardian")
    await page.getByPlaceholder("Password (12 characters or more)").fill(password)
    await page.getByPlaceholder("Confirm password").fill(password)
    await page.getByLabel("I am this player's parent or guardian and I give my consent.").check()
    await page.getByLabel("I agree to the terms and the privacy notice.").check()
    await page.getByRole("button", { name: "Give consent and create my account" }).click()

    // The email code is skipped in development; when the policy asks for it the test stops here.
    await expect(page).toHaveURL(/\/guardian$/, { timeout: 20_000 })
    await expect(page.getByText("Finish your verification").first()).toBeVisible()

    // Papers are locked behind the details, the menu is locked behind the review.
    await expect(page.getByText("Locked until our team has verified you").first()).toBeAttached()

    await page.getByLabel("Phone number").fill(`+4477009${String(unique).slice(-5)}`)
    await page.getByRole("button", { name: /date of birth/i }).first().click()
    await page.getByRole("combobox", { name: "Choose the Year" }).click()
    await page.getByRole("option", { name: "1982" }).click()
    await page.getByRole("button", { name: /December 15th, 1982/ }).click()
    await page.getByRole("button", { name: "Save details" }).click()
    await expect(page.getByText("Details saved")).toBeVisible()

    const files = page.locator('input[type="file"]')
    for (const [index, title] of ["Photo ID", "Proof of relationship"].entries()) {
      await files.nth(index).setInputFiles({ name: `${index}.png`, mimeType: "image/png", buffer: png })
      // Once the paper is stored the row offers a delete button named after it.
      await expect(page.getByRole("button", { name: `Delete ${title}` })).toBeVisible({ timeout: 20_000 })
    }

    await page.getByRole("button", { name: "Send for review" }).click()
    await expect(page.getByText("Under review")).toBeVisible({ timeout: 15_000 })
  })
})
