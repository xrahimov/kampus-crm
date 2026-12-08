import { expect, test } from "@playwright/test";

/*
 * The two files Apple and Google fetch to learn which Kampus addresses the
 * phone app opens (A-281). They ask without a sign-in, follow no redirect to a
 * language, and want JSON.
 */
test.describe("the files that let lesson links open the app (A-281)", () => {
  test("Apple's file is served at its well-known address, as JSON, to anyone", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/apple-app-site-association", { maxRedirects: 0 });
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/json");
    const details = (await res.json()).applinks.details;
    expect(details[0].appIDs).toEqual(["3Z948P849A.center.kampus.app"]);
    const paths = details[0].components.map((c: { "/": string }) => c["/"]);
    expect(paths).toContain("/class/*");
    expect(paths).toContain("/uz/student/lesson/*");
  });

  test("Google's file is served too, and names no app until the certificate is set", async ({
    request,
  }) => {
    const res = await request.get("/.well-known/assetlinks.json", { maxRedirects: 0 });
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/json");
    expect(Array.isArray(await res.json())).toBe(true);
  });
});
