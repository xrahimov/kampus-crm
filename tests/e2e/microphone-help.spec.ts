import { expect, test, type Page } from "@playwright/test";

const TEACHER_PHONE = "+998900000004";
const PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Kampus!2026";

async function signIn(page: Page, phone: string) {
  await page.goto("/en/login");
  await page.getByLabel("Phone number").fill(phone);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/(dashboard|groups|today)/);
}

test.describe("help on microphone and camera (A-280)", () => {
  test("opens for anyone, without signing in, in three languages", async ({ page }) => {
    await page.goto("/en/microphone");
    await expect(page).toHaveURL(/\/en\/microphone$/);
    const help = page.getByTestId("microphone-help");
    await expect(help.getByRole("heading", { level: 1 })).toHaveText("Microphone and camera");
    await expect(help).toContainText("Written for everyone");
    // One section per device, each with the path to its switch.
    for (const title of [
      "The Kampus app on an iPhone or iPad",
      "The Kampus app on Android",
      "Safari or Chrome on a phone or tablet",
      "A browser on a computer",
      "Windows and Mac: the computer's own switches",
      "When another app takes the sound",
    ]) {
      await expect(help.getByRole("heading", { level: 2, name: title })).toBeVisible();
    }
    await expect(help.locator("section#iphone")).toContainText("Settings → Apps → Kampus");
    await expect(help.locator("section#android")).toContainText("Allow only while using the app");
    // A page of its own: no way back into a manual the visitor cannot open.
    await expect(help.getByRole("link", { name: "All manuals" })).toHaveCount(0);

    await help.getByRole("link", { name: "Русский" }).click();
    await expect(page).toHaveURL(/\/ru\/microphone$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Микрофон и камера");
    await page.getByRole("link", { name: "O‘zbekcha" }).click();
    await expect(page).toHaveURL(/\/uz\/microphone$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mikrofon va kamera");
  });

  test("staff find the same article in Help", async ({ page }) => {
    await signIn(page, TEACHER_PHONE);
    await page.goto("/en/help/microphone-camera");
    await expect(page.getByTestId("help-article")).toContainText("Microphone and camera");
    await expect(page.getByRole("link", { name: "All manuals" })).toBeVisible();
  });

  test("the check before a lesson says what the browser keeps back and links to the help", async ({
    browser,
  }) => {
    const teacher = await (await browser.newContext()).newPage();
    await signIn(teacher, TEACHER_PHONE);
    const groups = (await (await teacher.request.get("/api/v1/groups?pageSize=1")).json()) as {
      items: Array<{ id: string }>;
    };
    const links = (await (
      await teacher.request.get(`/api/v1/groups/${groups.items[0]!.id}/video/links`)
    ).json()) as Array<{ token: string }>;

    // A browser that was told no for the microphone and gives the camera.
    const context = await browser.newContext();
    await context.addInitScript(() => {
      const devices = navigator.mediaDevices;
      devices.getUserMedia = (constraints?: MediaStreamConstraints) => {
        if (constraints?.audio) {
          return Promise.reject(new DOMException("Permission denied", "NotAllowedError"));
        }
        const canvas = document.createElement("canvas");
        canvas.width = 320;
        canvas.height = 240;
        canvas.getContext("2d")?.fillRect(0, 0, 320, 240);
        return Promise.resolve(canvas.captureStream(5));
      };
    });
    const student = await context.newPage();
    await student.goto(`/en/class/${links[0]!.token}`);
    await student.getByTestId("lobby-check").click();
    const note = student.getByTestId("lobby-blocked");
    await expect(note).toContainText("The browser has no access to your microphone");
    const link = note.getByTestId("lobby-blocked-help");
    await expect(link).toHaveText("How to allow the microphone and camera");
    await expect(link).toHaveAttribute("href", "/en/microphone");
    await expect(link).toHaveAttribute("target", "_blank");
  });
});
