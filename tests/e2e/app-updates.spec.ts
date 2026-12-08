import { createHash } from "node:crypto";

import { expect, test, type APIResponse, type Page } from "@playwright/test";

const CEO_PHONE = process.env.SEED_ADMIN_PHONE ?? "+998900000001";
const PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Kampus!2026";
/** The one update in tests/fixtures/app-updates, and the builds it was made for. */
const UPDATE = "0e2e0000-0000-4000-8000-000000000283";
const RUNTIME = { ios: "fixture-runtime-ios", android: "fixture-runtime-android" };
const EMBEDDED = "0e2e0000-0000-4000-8000-00000000e2e0";

async function signIn(page: Page, phone: string) {
  await page.goto("/en/login");
  await page.getByLabel("Phone number").fill(phone);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/(dashboard|today)/);
}

/** The JSON parts of a multipart answer, by name. */
async function parts(response: APIResponse): Promise<Record<string, unknown>> {
  const boundary = /boundary=(.+)$/.exec(response.headers()["content-type"] ?? "")?.[1];
  expect(boundary).toBeTruthy();
  const out: Record<string, unknown> = {};
  for (const piece of (await response.text()).split(`--${boundary}`)) {
    const name = /name="([^"]+)"/.exec(piece)?.[1];
    if (name) out[name] = JSON.parse(piece.slice(piece.indexOf("\r\n\r\n") + 4));
  }
  return out;
}

/*
 * Updates for installed apps (A-283): a phone asks the server as the app
 * does at every start, downloads what it is offered, and the site owner sees
 * the update and the phones on Settings → Organisations.
 */
test.describe("updates for installed apps (A-283)", () => {
  test("a phone is offered the update made for its build, and its code matches the sum", async ({
    request,
  }) => {
    const asked = await request.get("/api/v1/app-updates/manifest", {
      headers: {
        "expo-platform": "ios",
        "expo-runtime-version": RUNTIME.ios,
        "expo-protocol-version": "1",
        "expo-current-update-id": EMBEDDED,
        "expo-embedded-update-id": EMBEDDED,
      },
    });
    expect(asked.status()).toBe(200);
    expect(asked.headers()["expo-protocol-version"]).toBe("1");
    const sent = await parts(asked);
    const manifest = sent.manifest as {
      id: string;
      runtimeVersion: string;
      launchAsset: { url: string; hash: string };
      assets: Array<{ url: string; hash: string; contentType: string }>;
    };
    expect(manifest.id).toBe(UPDATE);
    expect(manifest.runtimeVersion).toBe(RUNTIME.ios);
    expect(manifest.assets).toHaveLength(1);

    for (const file of [manifest.launchAsset, ...manifest.assets]) {
      const got = await request.get(new URL(file.url).pathname);
      expect(got.status()).toBe(200);
      expect(got.headers()["cache-control"]).toContain("immutable");
      expect(
        createHash("sha256")
          .update(await got.body())
          .digest("base64url"),
      ).toBe(file.hash);
    }
    // The update's own description is not one of its files.
    const described = await request.get(`/api/v1/app-updates/assets/${UPDATE}/update.json`);
    expect(described.status()).toBe(404);
  });

  test("a phone on the update, and a phone of another build, are told there is nothing new", async ({
    request,
  }) => {
    const phones: Array<Record<string, string>> = [
      { "expo-runtime-version": RUNTIME.android, "expo-current-update-id": UPDATE },
      { "expo-runtime-version": "a-build-nobody-made-an-update-for" },
    ];
    for (const headers of phones) {
      const asked = await request.get("/api/v1/app-updates/manifest", {
        headers: {
          "expo-platform": "android",
          "expo-protocol-version": "1",
          "expo-embedded-update-id": EMBEDDED,
          ...headers,
        },
      });
      expect(asked.status()).toBe(200);
      expect(await parts(asked)).toEqual({ directive: { type: "noUpdateAvailable" } });
    }
    const bare = await request.get("/api/v1/app-updates/manifest");
    expect(bare.status()).toBe(400);
  });

  test("the site owner sees the update and what installed apps run", async ({ page, request }) => {
    // One phone that runs the update, so the page has something to count.
    const asked = await request.get("/api/v1/app-updates/manifest", {
      headers: {
        "expo-platform": "ios",
        "expo-runtime-version": RUNTIME.ios,
        "expo-protocol-version": "1",
        "expo-current-update-id": UPDATE,
        "expo-embedded-update-id": EMBEDDED,
      },
    });
    expect(asked.status()).toBe(200);

    const anonymous = await request.get("/api/v1/system/app-updates");
    expect(anonymous.status()).toBe(401);

    await signIn(page, CEO_PHONE);
    await page.goto("/en/settings/organizations");
    const card = page.getByTestId("app-updates");
    await expect(card).toBeVisible();
    const update = card.getByTestId("app-update");
    await expect(update).toHaveCount(1);
    await expect(update).toContainText("A test update: the gradebook's header no longer overlaps");
    await expect(update).toContainText("iPhone and iPad, build fixture-");
    await expect(update).toContainText("Android, build fixture-");
    await expect(update).toContainText("commit 0123456");

    // The count is written after the phone's answer goes out: ask again until it shows.
    const build = card
      .getByTestId("app-build")
      .filter({ hasText: "iPhone and iPad, build fixture-" });
    await expect(async () => {
      await card.getByTestId("app-updates-refresh").click();
      await expect(card.getByTestId("app-updates-refresh")).toBeEnabled();
      await expect(build).toContainText("on the newest update", { timeout: 1000 });
    }).toPass({ timeout: 15_000 });
    await expect(update).toContainText(/\d+ starts? on it/);
  });
});
