import { expect, test, type Page } from "@playwright/test";

const CEO_PHONE = process.env.SEED_ADMIN_PHONE ?? "+998900000001";
const PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Kampus!2026";

async function signIn(page: Page, phone: string) {
  await page.goto("/en/login");
  await page.getByLabel("Phone number").fill(phone);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/(dashboard|today)/);
}

/*
 * Fault reports from the phone app (A-282): the app posts one without a
 * sign-in, and the site owner reads it on Settings → Organisations.
 */
test.describe("fault reports from the phone app (A-282)", () => {
  test("the app reports a fault and the site owner reads it, without the key that was in it", async ({
    page,
    request,
  }) => {
    // Letters only: a long run of digits reads like a phone number and is cut out.
    const mark = `e2e-${Array.from({ length: 8 }, () => "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)]).join("")}`;
    const sent = await request.post("/api/v1/public/app-faults", {
      data: {
        app: {
          platform: "android",
          version: "1.0.0",
          build: "33",
          osVersion: "16",
          device: "Pixel 9",
          locale: "uz-UZ",
        },
        faults: [
          {
            kind: "error",
            message: `${mark} could not open /class/Abcdefgh_ijklmnop-1234/homework`,
            stack: "Error: x\n    at HomeworkScreen (index.android.bundle:1:4242)",
            screen: "/student/homework/[token]",
            at: new Date().toISOString(),
            count: 2,
          },
        ],
      },
    });
    expect(sent.status()).toBe(200);
    expect(await sent.json()).toEqual({ kept: 1 });

    // Nobody but the site owner may read the list.
    const anonymous = await request.get("/api/v1/system/app-faults");
    expect(anonymous.status()).toBe(401);

    await signIn(page, CEO_PHONE);
    await page.goto("/en/settings/organizations");
    const card = page.getByTestId("app-faults");
    await expect(card).toBeVisible();
    await expect(card.getByTestId("app-faults-summary")).toBeVisible();
    const line = card.getByTestId("app-fault").filter({ hasText: mark });
    await expect(line).toHaveCount(1);
    await expect(line).toContainText("could not open /class/…/homework");
    await expect(line).not.toContainText("Abcdefgh_ijklmnop-1234");
    await expect(line).toContainText("2 times");
    await expect(line).toContainText("nobody signed in");

    await line.locator("summary").click();
    await expect(line).toContainText("1.0.0 (33)");
    await expect(line).toContainText("Android 16, Pixel 9");
    await expect(line).toContainText("/student/homework/[token]");
    await expect(line).toContainText("at HomeworkScreen");

    // Refresh asks the server again and keeps the line.
    await card.getByTestId("app-faults-refresh").click();
    await expect(card.getByTestId("app-faults-refresh")).toBeEnabled();
    await expect(card.getByTestId("app-fault").filter({ hasText: mark })).toHaveCount(1);
  });
});
