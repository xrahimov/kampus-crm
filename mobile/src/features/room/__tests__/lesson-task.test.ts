/*
 * The task that keeps the room's clocks running on Android while the app is
 * not in front (A-275). Native code starts and ends it; what JavaScript owes is
 * a task under the agreed name that does not end by itself, because React
 * Native stops the clocks again the moment the task's promise settles.
 */

const mockNative = { module: null as object | null };
jest.mock("expo", () => ({ requireOptionalNativeModule: () => mockNative.module }));

type Task = (data: unknown) => Promise<void>;

function load(os: "android" | "ios") {
  const calls: { key: string; provider: () => Task }[] = [];
  let name = "";
  // A fresh copy of the module each time: it registers the task when it is first read.
  jest.isolateModules(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const native = require("react-native") as typeof import("react-native");
    native.Platform.OS = os;
    jest
      .spyOn(native.AppRegistry, "registerHeadlessTask")
      .mockImplementation((key, provider) => void calls.push({ key, provider }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    name = (require("../../../../modules/kampus-call") as { LESSON_TASK: string }).LESSON_TASK;
  });
  return { name, calls };
}

describe("the lesson's task", () => {
  it("is registered on Android under the name native code starts", () => {
    const { name, calls } = load("android");
    expect(name).toBe("KampusLesson");
    expect(calls.map((call) => call.key)).toEqual(["KampusLesson"]);
  });

  it("does not end by itself", async () => {
    const { calls } = load("android");
    const task = calls[0]?.provider();
    if (!task) throw new Error("no task");
    let settled = false;
    void task({}).then(
      () => (settled = true),
      () => (settled = true),
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(settled).toBe(false);
  });

  it("is not registered on an iPhone, which keeps a call alive by itself", () => {
    expect(load("ios").calls).toHaveLength(0);
  });
});
