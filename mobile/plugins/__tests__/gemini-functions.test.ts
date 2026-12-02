import { staffSnapshot } from "@/features/shortcuts/snapshot";

import en from "../../../messages/en.json";
import ru from "../../../messages/ru.json";
import uz from "../../../messages/uz.json";

// Node's own file reading, typed here because the app's code has no Node types.
declare const __dirname: string;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs") as { readFileSync: (file: string, encoding: "utf8") => string };
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path") as { join: (...parts: string[]) => string };

interface Application {
  service?: Array<Record<string, unknown> & { $: Record<string, string> }>;
  property?: Array<{ $: Record<string, string> }>;
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require("../with-gemini-functions") as {
  addLibrary: (gradle: string) => string;
  addMemory: (jvmargs: string) => string;
  appMetadata: (instructions: string) => string;
  shownStrings: (text: string) => string;
  SHOWN: string;
  declareService: (application: Application) => Application;
  SERVICE: string;
  PACKAGE: string;
  FUNCTIONS_FILE: string;
};
// eslint-disable-next-line @typescript-eslint/no-require-imports
const voice = require("../with-voice-shortcuts") as { SHORTCUTS: Array<{ wish: string }> };

/*
 * What Gemini can ask the app for (A-274). The Kotlin is compiled only when
 * the Android app is built; these tests hold together what no compiler
 * compares: the names the plugin writes into the manifest, the note's fields
 * as JavaScript writes them, and where the code generator's version comes from.
 */

const read = (...parts: string[]) => fs.readFileSync(path.join(__dirname, "..", ...parts), "utf8");
const kotlin = read("gemini/KampusFunctions.kt");

// The lines of Expo's template the plugin looks for.
const APP = `apply plugin: "com.android.application"
apply plugin: "org.jetbrains.kotlin.android"
apply plugin: "com.facebook.react"

dependencies {
    // The version of react-native is set by the React Native Gradle Plugin
    implementation("com.facebook.react:react-android")
}
`;

describe("the Gradle files", () => {
  it("get the library and its generator in the app, once", () => {
    const once = plugin.addLibrary(APP);
    expect(once).toContain(
      'apply plugin: "org.jetbrains.kotlin.android"\napply plugin: "com.google.devtools.ksp"\n',
    );
    expect(once).toContain('implementation("androidx.appfunctions:appfunctions:1.0.0")');
    expect(once).toContain('ksp("androidx.appfunctions:appfunctions-compiler:1.0.0")');
    expect(plugin.addLibrary(once)).toBe(once);
  });

  it("load the generator before any plugin is applied, in the version Expo worked out", () => {
    const once = plugin.addLibrary(APP);
    // Gradle wants a file's `buildscript` block before everything else in it.
    expect(once.indexOf("buildscript {")).toBeGreaterThanOrEqual(0);
    expect(once.indexOf("buildscript {")).toBeLessThan(once.indexOf("apply plugin:"));
    expect(once).toContain(
      'classpath("com.google.devtools.ksp:symbol-processing-gradle-plugin:${rootProject.ext.kspVersion}")',
    );
    // No version of its own: it must fit the build's Kotlin, which Expo pairs it with.
    expect(once).not.toMatch(/symbol-processing-gradle-plugin:\d/);
    const expo = "../node_modules/expo-modules-autolinking/android/expo-gradle-plugin";
    const folder = `${expo}/expo-autolinking-plugin/src/main/kotlin/expo/modules/plugin`;
    // Expo's root plugin is what sets the name the block reads.
    expect(read(folder, "ExpoRootProjectPlugin.kt")).toContain('setIfNotExist("kspVersion")');
  });

  it("stop the build when Expo's template no longer has the lines", () => {
    expect(() => plugin.addLibrary("dependencies {}")).toThrow(/Kotlin plugin/);
    expect(() => plugin.addLibrary('apply plugin: "org.jetbrains.kotlin.android"\n')).toThrow(
      /react-android/,
    );
  });

  it("give the generator room in the build's memory, and never take any away", () => {
    expect(plugin.addMemory("-Xmx2048m -XX:MaxMetaspaceSize=512m")).toBe(
      "-Xmx2048m -XX:MaxMetaspaceSize=1024m",
    );
    expect(plugin.addMemory("-Xmx4g -XX:MaxMetaspaceSize=2g")).toBe(
      "-Xmx4g -XX:MaxMetaspaceSize=2g",
    );
    expect(plugin.addMemory("-Xmx2048m")).toBe("-Xmx2048m -XX:MaxMetaspaceSize=1024m");
    expect(plugin.addMemory("")).toBe("-XX:MaxMetaspaceSize=1024m");
  });
});

describe("the manifest", () => {
  it("names the service the library generates from the Kotlin file", () => {
    expect(kotlin).toContain(`package ${plugin.PACKAGE}\n`);
    const name = /serviceName = "(\w+)"/.exec(kotlin)?.[1];
    expect(`${plugin.PACKAGE}.${name}`).toBe(plugin.SERVICE);
    const file = /appFunctionXmlFileName = "(\w+)"/.exec(kotlin)?.[1];
    expect(`${file}.xml`).toBe(plugin.FUNCTIONS_FILE);
  });

  it("declares it so that only Android itself can bind to it, and only once", () => {
    const application = plugin.declareService(plugin.declareService({}));
    expect(application.service).toHaveLength(1);
    expect(application.service?.[0]?.$).toEqual({
      "android:name": plugin.SERVICE,
      "android:permission": "android.permission.BIND_APP_FUNCTION_SERVICE",
      "android:exported": "true",
      "tools:targetApi": "36",
    });
    expect(application.property).toEqual([
      {
        $: {
          "android:name": "android.app.appfunctions.app_metadata",
          "android:resource": "@xml/kampus_app_metadata",
        },
      },
    ]);
  });

  it("writes what the app is for with marks XML can hold", () => {
    expect(plugin.appMetadata(`A centre's "app" & more`)).toContain(
      `appfn:instructions="A centre&apos;s &quot;app&quot; &amp; more"`,
    );
  });

  it("also gives a line for people, as a string, because Google Play refuses a file without one", () => {
    const xml = plugin.appMetadata("Kampus is an app.");
    expect(xml).toContain(`appfn:displayDescription="@string/${plugin.SHOWN}"`);
    expect(xml).toContain('appfn:instructions="Kampus is an app."');
  });

  it("writes that line as an Android string, with the marks Android needs escaped", () => {
    const xml = plugin.shownStrings(`Today's "lesson" & <homework>`);
    expect(xml).toContain(
      `<string name="${plugin.SHOWN}">Today\\'s \\"lesson\\" &amp; &lt;homework></string>`,
    );
  });

  it("has a non-empty line in every language of the app", () => {
    for (const messages of [en, ru, uz]) {
      const line = (messages as { mobile: { shortcuts: { functionsAbout: string } } }).mobile
        .shortcuts.functionsAbout;
      expect(line.trim().length).toBeGreaterThan(10);
    }
  });
});

describe("the Kotlin functions", () => {
  it("read the note's fields under the names JavaScript writes", () => {
    const note = staffSnapshot(
      {
        date: "2026-11-26",
        today: "2026-11-26",
        lessons: [],
        next: {
          id: "n1",
          groupId: "g1",
          groupName: "SAT",
          date: "2026-11-27",
          startTime: "20:00",
          endTime: "21:00",
          roomName: null,
        },
        debtors: [],
        debtorCount: 0,
        debtTotal: 0,
        canMark: true,
        canSeeBalances: false,
      },
      1,
      0,
    );
    const written = new Set([
      ...Object.keys(note),
      ...note.lessons.flatMap((lesson) => Object.keys(lesson)),
      // A task's fields, which a teacher's note has none of.
      "title",
      "due",
    ]);
    const asked = [...kotlin.matchAll(/(?:get\w+|isNull|optBoolean)\("(\w+)"/g)].map((m) => m[1]);
    expect(asked.length).toBeGreaterThan(8);
    for (const field of asked) expect([field, written.has(field ?? "")]).toEqual([field, true]);
  });

  it("read the note from where the app's own module keeps it", () => {
    const store = read(
      "../modules/kampus-call/android/src/main/java/center/kampus/call/ShortcutNote.kt",
    );
    for (const constant of ["FILE", "KEY"]) {
      const value = new RegExp(`const val ${constant} = "([\\w.]+)"`);
      expect(value.exec(kotlin)?.[1]).toBe(value.exec(store)?.[1]);
    }
  });

  it("open a lesson through a link the app knows", () => {
    const link = /kampus:\/\/shortcut\/([\w-]+)/.exec(kotlin)?.[1];
    expect(voice.SHORTCUTS.map((shortcut) => shortcut.wish)).toContain(link);
  });
});
