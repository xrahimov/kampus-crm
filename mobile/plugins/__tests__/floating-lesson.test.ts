// Node's own file reading, typed here because the app's code has no Node types.
declare const __dirname: string;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs") as { readFileSync: (file: string, encoding: "utf8") => string };
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path") as { join: (...parts: string[]) => string };

interface Activity {
  $: Record<string, string>;
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require("../with-floating-lesson") as {
  allowFloating: (activity: Activity) => Activity;
  KEPT: string[];
};

/*
 * The lesson over other apps (A-275). The window itself can only be seen on a
 * device; these tests hold what no compiler compares: what the plugin writes
 * into Android's manifest, the names JavaScript and Kotlin call each other by,
 * and the iPhone's settings the camera depends on.
 */

const read = (...parts: string[]) =>
  fs.readFileSync(path.join(__dirname, "..", "..", ...parts), "utf8");

describe("the main screen in Android's manifest", () => {
  it("may float, and is not started again when its size changes", () => {
    const activity = plugin.allowFloating({
      $: {
        "android:name": ".MainActivity",
        "android:configChanges": "keyboard|keyboardHidden|orientation|screenSize|uiMode",
      },
    });
    expect(activity.$["android:supportsPictureInPicture"]).toBe("true");
    expect(activity.$["android:resizeableActivity"]).toBe("true");
    const kept = (activity.$["android:configChanges"] ?? "").split("|");
    for (const kind of plugin.KEPT) expect(kept).toContain(kind);
    // What Expo's template had stays, once each.
    expect(kept).toEqual(expect.arrayContaining(["keyboard", "keyboardHidden", "uiMode"]));
    expect(new Set(kept).size).toBe(kept.length);
  });

  it("writes the list when the template has none", () => {
    const activity = plugin.allowFloating({ $: { "android:name": ".MainActivity" } });
    expect(activity.$["android:configChanges"]).toBe(plugin.KEPT.join("|"));
  });

  it("is switched on in the app's configuration", () => {
    expect(read("app.config.ts")).toContain('"./plugins/with-floating-lesson"');
  });
});

describe("the names the two sides call each other by", () => {
  const kotlin = read(
    "modules/kampus-call/android/src/main/java/center/kampus/call/KampusCallModule.kt",
  );
  const swift = read("modules/kampus-call/ios/KampusCallModule.swift");
  const script = read("modules/kampus-call/index.ts");

  it("Android has what JavaScript asks for", () => {
    for (const name of ["setFloating", "isFloating"]) {
      expect(kotlin).toContain(`Function("${name}")`);
      expect(script).toContain(`native?.${name}?.(`);
    }
    expect(kotlin).toContain('Events("onFloating")');
    expect(kotlin).toContain('sendEvent("onFloating"');
    expect(script).toContain('addListener?.("onFloating"');
  });

  it("the iPhone has what JavaScript asks for, under the same module name", () => {
    expect(swift).toContain('Name("KampusCall")');
    expect(kotlin).toContain('Name("KampusCall")');
    expect(swift).toContain('Function("keepCamera")');
    expect(script).toContain("native?.keepCamera?.()");
    expect(read("modules/kampus-call/expo-module.config.json")).toContain("KampusCallModule");
  });

  it("the iPhone asks the video library for the switch it really has", () => {
    // The library's own name for it; a renamed switch would silently do nothing.
    const library = read("node_modules/react-native-webrtc/ios/RCTWebRTC/WebRTCModuleOptions.h");
    expect(library).toContain("enableMultitaskingCameraAccess");
    expect(swift).toContain('"enableMultitaskingCameraAccess"');
    expect(swift).toContain('NSClassFromString("WebRTCModuleOptions")');
  });
});

describe("the lesson's sound beside other apps' sound on an iPhone (A-279)", () => {
  const swift = read("modules/kampus-call/ios/KampusCallModule.swift");
  const sound = read("modules/kampus-call/ios/LessonSound.swift");
  const script = read("modules/kampus-call/index.ts");

  it("the iPhone has what JavaScript asks for", () => {
    expect(swift).toContain('Function("mixSound")');
    expect(script).toContain("native?.mixSound?.()");
    expect(swift).toContain('AsyncFunction("keepSound")');
    expect(script).toContain("native?.keepSound?.(on)");
    expect(swift).toContain('Events("onWindow", "onSound")');
    expect(swift).toContain('sendEvent("onSound"');
    expect(script).toContain('addListener?.("onSound"');
  });

  it("the session mixes with others, and is put back when a library undoes it", () => {
    expect(sound).toContain(".mixWithOthers");
    expect(sound).toContain("AVAudioSession.routeChangeNotification");
    expect(sound).toContain(".categoryChange");
    expect(sound).toContain("AVAudioSession.interruptionNotification");
    // The video library's own configuration, reached by name like its options.
    expect(sound).toContain('NSClassFromString("RTCAudioSessionConfiguration")');
    expect(sound).toContain('NSSelectorFromString("webRTCConfiguration")');
  });

  it("the module's description is a string Ruby can read", () => {
    // An apostrophe inside single quotes ends the string early, and `pod install` stops there;
    // no check in the cloud installs pods.
    const lines = read("modules/kampus-call/ios/KampusCall.podspec").split("\n");
    const sentences = /^\s*s\.(name|summary|description|license|author|homepage)\s*=/;
    const broken = lines
      .filter((one) => sentences.test(one))
      .filter((line) => {
        const value = line.slice(line.indexOf("=") + 1).trim();
        const quote = value[0]!;
        return !value.endsWith(quote) || value.slice(1, -1).includes(quote);
      });
    expect(broken).toEqual([]);
  });

  it("the words JavaScript reads are the words native code sends", () => {
    for (const key of ['"state"', '"reason"', '"seconds"', '"stopped"', '"back"']) {
      expect(sound).toContain(key);
    }
    expect(script).toContain('state: "stopped" | "back"');
  });
});

describe("the room's clocks behind other apps on Android", () => {
  const folder = "modules/kampus-call/android/src/main/java/center/kampus/call";
  const task = read(folder, "LessonTask.kt");
  const kotlin = read(folder, "KampusCallModule.kt");
  const script = read("modules/kampus-call/index.ts");

  it("the task has one name on both sides", () => {
    expect(task).toContain('const val KEY = "KampusLesson"');
    expect(script).toContain('export const LESSON_TASK = "KampusLesson"');
    expect(script).toContain("AppRegistry.registerHeadlessTask(LESSON_TASK");
  });

  it("starts with the lesson's service and ends with it", () => {
    const start = kotlin.slice(
      kotlin.indexOf('Function("start")'),
      kotlin.indexOf('Function("stop")'),
    );
    const stop = kotlin.slice(kotlin.indexOf('Function("stop")'), kotlin.indexOf("setFloating"));
    expect(start).toContain("LessonTask.start(");
    expect(start).toContain("CallService.start(");
    expect(stop).toContain("LessonTask.stop()");
    expect(stop).toContain("CallService.stop(");
    // A reloaded or closed app leaves no task behind.
    expect(kotlin.slice(kotlin.indexOf("OnDestroy {"))).toContain("LessonTask.stop()");
  });

  it("the module is built with React Native's classes, which the task is made of", () => {
    // Without this line the Kotlin does not compile; only a device build would say so.
    expect(task).toContain("import com.facebook.react.jstasks.HeadlessJsTaskContext");
    expect(read("modules/kampus-call/android/build.gradle")).toContain(
      "implementation 'com.facebook.react:react-android'",
    );
  });

  it("has no time limit and may start while the app is in front", () => {
    expect(task).toContain("HeadlessJsTaskConfig(KEY, Arguments.createMap(), 0, true)");
  });
});

describe("the iPhone's settings", () => {
  it("keeps sound behind other apps and says the app makes calls, which keeps the camera", () => {
    const config = read("app.config.ts");
    expect(config).toMatch(/UIBackgroundModes: \["audio", "voip"\]/);
  });
});
