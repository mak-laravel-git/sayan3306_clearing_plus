import { expect, test, type BrowserContext } from "@playwright/test";

const hint = "9ab5429c96c3d2de0f5417b778f263d1";
const viewerPath = "/api/auth/viewer";
const user = { name: "Alex Example", email: "alex@example.test", role: null, avatar: null };

async function hintOnLoad(context: BrowserContext) {
  await context.addInitScript((value) => {
    document.cookie = `viewer_hint=${value}; Path=/; SameSite=Lax`;
    document.cookie = `__Host-viewer_hint=${value}; Path=/; Secure; SameSite=Lax`;
  }, hint);
}

test("a guest can browse and focus the tab without asking for auth data", async ({ page }) => {
  const checks: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path === viewerPath || path === "/api/auth/me") checks.push(path);
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  await page.evaluate(() => {
    history.pushState(null, "", "/about");
    window.dispatchEvent(new Event("focus"));
  });
  await expect(page).toHaveURL(/\/about$/);
  await page.waitForTimeout(300);
  expect(checks).toEqual([]);

  const response = await page.request.get(viewerPath);
  expect(response.status()).toBe(401);
  expect(response.headers()["cache-control"]).toMatch(/private.*no-store|no-store.*private/);
  expect(response.headers()["set-cookie"]).toBeUndefined();
});

test("the signed-in dropdown shares one fresh check and reacts to cookie removal", async ({ page, context, isMobile }) => {
  await hintOnLoad(context);
  // Opening the menu prefetches its protected links. The proxy rightly clears a viewer marker that has no real session
  // behind it, so keep those prefetches away from it: this test only exercises the marker and the viewer check.
  await page.route(/\/(account|admin|club|guardian|player|ppm|employer)(\/|$|\?)/, (route) => route.fulfill({ status: 204 }));
  let checks = 0;
  let legacyChecks = 0;
  await page.route("**/api/auth/me", async (route) => {
    legacyChecks += 1;
    await route.fulfill({ status: 500 });
  });
  await page.route(`**${viewerPath}`, async (route) => {
    checks += 1;
    await route.fulfill({ json: { user } });
  });
  await page.goto("/");
  const isClearingMobile = isMobile && (await page.getByRole("button", { name: "Open menu" }).count()) > 0;
  const profile = page.getByRole("link", { name: "Profile", exact: true });
  const account = page.getByRole("button", { name: "Account menu", exact: true });
  const signedInControl = isClearingMobile ? profile : account;

  async function openMobileMenu() {
    if (!isMobile || await signedInControl.isVisible()) return;
    if (isClearingMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
    } else {
      await page.locator("header summary").click();
    }
  }

  await openMobileMenu();
  await expect(signedInControl).toBeVisible();
  if (!isClearingMobile) {
    await account.click();
    await expect(page.getByRole("menuitem", { name: "Profile", exact: true })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: "Log out", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await page.evaluate(() => {
    history.pushState(null, "", "/about");
    window.dispatchEvent(new Event("focus"));
  });
  await expect(page).toHaveURL(/\/about$/);
  await page.waitForTimeout(300);
  expect(checks).toBe(1);
  expect(legacyChecks).toBe(0);

  await openMobileMenu();
  await expect(signedInControl).toBeVisible();
  await context.clearCookies({ name: /viewer_hint$/ });
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(signedInControl).not.toBeVisible();
  expect(checks).toBe(1);
});

test("an untrusted marker alone cannot sign a browser in", async ({ request }) => {
  const response = await request.get(viewerPath, {
    headers: { Cookie: `viewer_hint=${hint}; __Host-viewer_hint=${hint}` },
  });
  expect(response.status()).toBe(401);
  expect(await response.json()).toEqual({ message: "Unauthenticated" });
});


test("a revoked session is rechecked when stale and stops triggering new checks", async ({ page, context }) => {
  await hintOnLoad(context);
  let checks = 0;
  await page.route(`**${viewerPath}`, async (route) => {
    checks += 1;
    if (checks === 1) await route.fulfill({ json: { user } });
    else await route.fulfill({ status: 401, json: { message: "Unauthenticated" } });
  });

  const first = page.waitForResponse((response) => new URL(response.url()).pathname === viewerPath);
  await page.goto("/");
  await first;
  // Let the response handler finish before skipping the freshness interval.
  await page.waitForTimeout(300);
  await page.clock.setFixedTime(new Date(Date.now() + 121_000));
  const revoked = page.waitForResponse((response) => new URL(response.url()).pathname === viewerPath && response.status() === 401);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await revoked;
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await page.waitForTimeout(300);
  expect(checks).toBe(2);
});
