import { devices, expect, test, type APIRequestContext, type Page } from "@playwright/test";

const mailpit = process.env.RECOVERY_E2E_MAILPIT_URL;
const site = process.env.RECOVERY_E2E_SITE;
const originalPassword = "RecoveryFixtureOriginal1!";
const newPassword = "RecoveryFixtureChanged1!";
const cookies = /^(session|(?:__Host-)?viewer_hint)$/;

function fixture(name: string) {
  return `${site}-${name}@example.test`;
}

function assertPrivate(headers: Record<string, string>) {
  expect(headers["referrer-policy"]).toBe("no-referrer");
  expect(headers["cache-control"]).toContain("private");
  expect(headers["cache-control"]).toContain("no-store");
}

async function requestLink(page: Page, email: string) {
  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(page.getByRole("heading", { name: "Check your email" })).toBeVisible();
}

async function emailLink(request: APIRequestContext, recipient: string) {
  let result: string | undefined;
  await expect.poll(async () => {
    const search = await request.get(`${mailpit}/api/v1/search`, { params: { query: `to:${recipient}` } });
    const body = await search.json() as { messages?: { ID: string }[] };
    const id = body.messages?.[0]?.ID;
    if (!id) return false;
    const response = await request.get(`${mailpit}/api/v1/message/${id}`);
    const mail = await response.json() as { Text: string; HTML: string };
    result = mail.Text.match(/https?:\/\/[^\s<]+\/reset-password\?[^\s)>]+/)?.[0]
      ?? mail.HTML.match(/href="([^"]+\/reset-password\?[^"]+)"/)?.[1]?.replaceAll("&amp;", "&");
    return Boolean(result);
  }, { timeout: 20_000 }).toBe(true);
  if (!result) throw new Error("Reset link not found in capture inbox.");
  return result;
}

async function submitReset(page: Page) {
  await page.getByLabel("New password", { exact: true }).fill(newPassword);
  await page.getByLabel("Confirm new password", { exact: true }).fill(newPassword);
  const reset = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/auth/reset-password");
  await page.getByRole("button", { name: "Reset password", exact: true }).click();
  return reset;
}

async function signIn(page: Page, email: string) {
  return page.evaluate(async (body) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return response.status;
  }, { email, password: originalPassword });
}

test.skip(!mailpit || (site !== "clearing" && site !== "job"), "Requires the isolated recovery API, capture inbox and seeded accounts.");

test("a desktop request can be previewed, completed on a phone and followed by MFA sign-in on desktop", async ({ browser, page, request, baseURL }) => {
  const email = fixture("mfa");
  await requestLink(page, email);
  const link = await emailLink(request, email);
  const token = new URL(link).searchParams.get("token");
  expect(token).toBeTruthy();

  const preview = await request.get(link, { headers: { "User-Agent": "EnterpriseMailLinkScanner" } });
  expect(preview.ok()).toBe(true);
  assertPrivate(preview.headers());
  expect(await preview.text()).not.toContain(token);
  expect(await preview.text()).not.toContain(email);

  const phone = await browser.newContext({ ...devices["Pixel 5"], baseURL });
  try {
    const mobile = await phone.newPage();
    await mobile.goto(link);
    await expect(mobile).toHaveURL(/\/reset-password$/);
    await expect(mobile.getByRole("heading", { name: "Reset your password" })).toBeVisible();
    await mobile.reload();
    await expect(mobile.getByRole("heading", { name: "Invalid reset link" })).toBeVisible();
    await mobile.goto(link);
    const response = await submitReset(mobile);
    expect(response.ok()).toBe(true);
    assertPrivate(response.headers());
    await expect(mobile.getByRole("heading", { name: "Password updated" })).toBeVisible();
    expect((await phone.cookies()).filter((cookie) => cookies.test(cookie.name))).toHaveLength(0);

    await page.goto("/login");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(newPassword);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Two-factor verification" })).toBeVisible();
    expect((await page.context().cookies()).filter((cookie) => cookies.test(cookie.name))).toHaveLength(0);
    await page.getByRole("button", { name: "Use a recovery code instead" }).click();
    await page.getByLabel("Recovery code", { exact: true }).fill("fixture-recovery-code");
    const challenge = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/auth/two-factor-challenge");
    await page.getByRole("button", { name: "Verify", exact: true }).click();
    expect((await challenge).status()).toBe(200);
    expect((await page.context().cookies()).some((cookie) => cookie.name === "session")).toBe(true);
  } finally {
    await phone.close();
  }
});

test("clears the recovered account’s cookies and preserves a different account until switching", async ({ page, request }) => {
  for (const scenario of ["same", "different"]) {
    const recovered = fixture(scenario);
    await requestLink(page, recovered);
    const link = await emailLink(request, recovered);
    const email = scenario === "same" ? recovered : fixture("other");
    expect(await signIn(page, email)).toBe(200);
    expect((await page.context().cookies()).filter((cookie) => cookies.test(cookie.name))).toHaveLength(2);
    await page.goto(link);
    await expect(page).toHaveURL(/\/reset-password$/);
    expect((await submitReset(page)).ok()).toBe(true);
    await expect(page.getByRole("heading", { name: "Password updated" })).toBeVisible();

    if (scenario === "different") {
      expect((await page.context().cookies()).filter((cookie) => cookies.test(cookie.name))).toHaveLength(2);
      await page.getByRole("button", { name: "Switch account" }).click();
      await expect(page).toHaveURL(/\/login$/);
    }
    expect((await page.context().cookies()).filter((cookie) => cookies.test(cookie.name))).toHaveLength(0);
  }
});

test("shows form feedback for expired credentials and forwards the retry delay from Laravel", async ({ page, request }) => {
  await page.goto(`/reset-password?token=expired-fixture&email=${encodeURIComponent(fixture("expired"))}`);
  const invalid = await submitReset(page);
  expect(invalid.status()).toBe(422);
  assertPrivate(invalid.headers());
  await expect(page.getByRole("alert").filter({ hasText: "invalid or has expired" })).toBeVisible();
  for (let attempt = 0; attempt < 3; attempt++) {
    expect((await request.post("/api/auth/forgot-password", { data: { email: fixture("limited") } })).ok()).toBe(true);
  }
  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill(fixture("limited"));
  const retry = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/auth/forgot-password");
  await page.getByRole("button", { name: "Send reset link" }).click();
  const response = await retry;
  expect(response.status()).toBe(429);
  expect(Number(response.headers()["retry-after"])).toBeGreaterThan(0);
  assertPrivate(response.headers());
  await expect(page.getByRole("alert").filter({ hasText: "Too many attempts." })).toBeVisible();
});
