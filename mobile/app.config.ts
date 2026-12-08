import type { ConfigContext, ExpoConfig } from "expo/config";

import en from "../messages/en.json";
import ru from "../messages/ru.json";
import uz from "../messages/uz.json";

/*
 * The Kampus app for phones and tablets (A-203): one React Native project for
 * Android, iOS and the web. Native folders are generated from this file
 * (`npx expo prebuild`), never edited by hand.
 *
 * EXPO_PUBLIC_API_URL points a build at another server than the live one,
 * for example http://10.0.2.2:3000 (the computer, as the Android emulator
 * sees it).
 */
/** Counts up with every build, so a newer file installs over an older one. */
const BUILD = Number(process.env.APP_BUILD ?? "1");

/** Why the app asks for the camera and the microphone, in the app's three languages. */
const PERMISSIONS = {
  en: (en as Messages).mobile.permissions,
  ru: (ru as Messages).mobile.permissions,
  uz: (uz as Messages).mobile.permissions,
};
interface Messages {
  mobile: {
    permissions: { camera: string; microphone: string; photos: string };
    room: { shareNotice: string; shareNoticeText: string; shareChannel: string };
    shortcuts: ShortcutWords;
  };
}
/**
 * What the app is for, as an assistant on Android reads it before it chooses one of the
 * app's functions (A-274). English: it is read by Gemini, never shown to a person.
 */
const GEMINI_ABOUT =
  "Kampus is the app of a learning centre for its teachers, students and parents: " +
  "when the next lesson is, opening that lesson, and the homework that waits.";
/** The names of the shortcuts and what Siri answers with (A-273). */
interface ShortcutWords {
  nextLesson: string;
  nextLessonAbout: string;
  startLesson: string;
  startLessonAbout: string;
  homework: string;
  homeworkAbout: string;
  /** What the app's functions do, as the assistant's list shows it to a person (A-278). */
  functionsAbout: string;
  say: Record<string, string>;
}
const SHORTCUT_WORDS = {
  en: (en as Messages).mobile.shortcuts,
  ru: (ru as Messages).mobile.shortcuts,
  uz: (uz as Messages).mobile.shortcuts,
};
/**
 * A shortcut's name and description in the Shortcuts app. The Swift code holds the
 * English wording, and iOS looks the other languages up by it.
 */
function shortcutTitles(locale: keyof typeof SHORTCUT_WORDS): Record<string, string> {
  const titles: Record<string, string> = {};
  if (locale === "en") return titles;
  const english = SHORTCUT_WORDS.en;
  const local = SHORTCUT_WORDS[locale];
  for (const key of [
    "nextLesson",
    "nextLessonAbout",
    "startLesson",
    "startLessonAbout",
    "homework",
    "homeworkAbout",
  ] as const) {
    titles[english[key]] = local[key];
  }
  return titles;
}
/** The notice Android shows while the screen is shared (A-208). */
function shareWords(messages: unknown) {
  const room = (messages as Messages).mobile.room;
  return { title: room.shareNotice, text: room.shareNoticeText, channel: room.shareChannel };
}
/** Under `ios`, so the sentences reach the iPhone's question and stay out of Android's resources. */
function iosWording(locale: keyof typeof PERMISSIONS): {
  ios: Record<string, string | Record<string, string>>;
} {
  const titles = shortcutTitles(locale);
  return {
    ios: {
      NSCameraUsageDescription: PERMISSIONS[locale].camera,
      NSMicrophoneUsageDescription: PERMISSIONS[locale].microphone,
      NSPhotoLibraryUsageDescription: PERMISSIONS[locale].photos,
      // The shortcuts' names in the Shortcuts app and in Spotlight (A-273).
      ...(Object.keys(titles).length > 0 ? { "Localizable.strings": titles } : {}),
    },
  };
}

/*
 * The release build is shrunk, and the shrinker stops at a class the WebRTC
 * library names but does not ship (an optional video decoder). The library
 * keeps everything it does ship by its own rules; the loudspeaker module is
 * reached from JavaScript by name, so it is kept whole too.
 */
const SHRINKER_RULES = [
  "-dontwarn org.webrtc.**",
  "-keep class com.zxcpoiu.incallmanager.** { *; }",
  // The lesson's own service and module (modules/kampus-call).
  "-keep class center.kampus.call.** { *; }",
  // The PDF page view (A-210) draws through native code that calls back by name.
  "-keep class io.legere.pdfiumandroid.** { *; }",
  "-keep class com.github.barteksc.pdfviewer.** { *; }",
].join("\n");

/**
 * A build pointed at a plain http server is a test build against a computer on
 * the desk (http://10.0.2.2:3000 from the Android emulator). Android refuses
 * plain http in a release build unless told otherwise; the builds that go to
 * people talk to https and keep the refusal.
 */
const PLAIN_HTTP = (process.env.EXPO_PUBLIC_API_URL ?? "").startsWith("http://");

/**
 * The site whose addresses the app opens itself (A-281): a student's personal page and a
 * group's lesson link. Apple and Google ask that site, over https, whether this app may;
 * a test build against a computer on the desk claims nothing.
 */
const SITE = process.env.EXPO_PUBLIC_API_URL ?? "https://kampus.center";
const LINK_HOST = SITE.startsWith("https://") ? new URL(SITE).host : null;
/**
 * The same paths the site publishes (`androidLinkPatterns` in src/lib/app-links.ts; a test
 * holds the two together). This file is read by Node as it stands and cannot import that one.
 */
const LINK_PATHS = ["", "/uz", "/ru", "/en"].flatMap((language) => [
  `${language}/class/.*`,
  `${language}/student/lesson/.*`,
]);

/**
 * Where the app asks for newer code (A-283): the live site for the builds people have. A test
 * build may be pointed at a computer on the desk with KAMPUS_UPDATES_URL, to try an update
 * before it is sent to anyone.
 */
const UPDATES_URL =
  process.env.KAMPUS_UPDATES_URL ??
  (LINK_HOST ? `${SITE.replace(/\/$/, "")}/api/v1/app-updates/manifest` : null);

const LAPIS = "#17234b";
const TURQUOISE = "#58d4d0";
const PORCELAIN = "#f7f9fc";
const NIGHT = "#0c111f";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Kampus",
  slug: "kampus",
  version: "1.0.0",
  scheme: "kampus",
  // Phones stand upright; tablets turn freely (teachers prop an iPad on its side).
  orientation: "default",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  // Small fixes reach installed apps without a store build (A-283): at each start the app asks
  // Kampus's own server for newer JavaScript made for this very native build, and uses it from
  // the start after. The fingerprint names the native build: change anything native and an
  // update made before no longer fits, so phones wait for the store. A test build against a
  // computer on the desk asks nobody, unless it is told whom.
  runtimeVersion: { policy: "fingerprint" },
  updates: {
    enabled: UPDATES_URL !== null,
    ...(UPDATES_URL ? { url: UPDATES_URL } : {}),
    checkAutomatically: "ON_LOAD",
    // Never make a person wait for the network at the start: what was downloaded last time opens.
    fallbackToCacheTimeout: 0,
  },
  backgroundColor: PORCELAIN,
  ios: {
    bundleIdentifier: "center.kampus.app",
    // kai's Apple Developer team (A-269). Not a secret: it is printed in every signed
    // app. With it Xcode signs the app and its screen-share extension by itself.
    appleTeamId: "3Z948P849A",
    buildNumber: String(BUILD),
    supportsTablet: true,
    // Kampus addresses open the app, once Apple has read the site's list of them (A-281).
    ...(LINK_HOST ? { associatedDomains: [`applinks:${LINK_HOST}`] } : {}),
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      CFBundleLocalizations: ["uz", "ru", "en"],
      // The lesson room (A-207) and homework answers (A-212). The sentences are
      // the English ones; `locales` below gives iOS the Uzbek and Russian wording.
      NSCameraUsageDescription: PERMISSIONS.en.camera,
      NSMicrophoneUsageDescription: PERMISSIONS.en.microphone,
      // A photo of the notebook as a homework answer (A-212).
      NSPhotoLibraryUsageDescription: PERMISSIONS.en.photos,
      // A lesson keeps its sound when the teacher looks at another app for a moment, and
      // floats there as a small picture. "voip" says the app makes calls: only then does
      // iOS (18 and later) leave the camera on behind another app (A-275).
      UIBackgroundModes: ["audio", "voip"],
      // Siri hears "Kampus" as the word it knows: people may say either (A-273).
      INAlternativeAppNames: [
        { INAlternativeAppName: "Campus", INAlternativeAppNamePronunciationHint: "campus" },
        { INAlternativeAppName: "Кампус" },
      ],
    },
  },
  locales: {
    en: iosWording("en"),
    ru: iosWording("ru"),
    uz: iosWording("uz"),
  },
  android: {
    package: "center.kampus.app",
    versionCode: BUILD,
    adaptiveIcon: {
      backgroundColor: TURQUOISE,
      foregroundImage: "./assets/android-icon-foreground.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    // The same addresses on Android (A-281). Google checks the site's list when the app is
    // installed; until it agrees, these addresses keep opening the browser.
    ...(LINK_HOST
      ? {
          intentFilters: [
            {
              action: "VIEW",
              autoVerify: true,
              data: LINK_PATHS.map((pathPattern) => ({
                scheme: "https",
                host: LINK_HOST,
                pathPattern,
              })),
              category: ["BROWSABLE", "DEFAULT"],
            },
          ],
        }
      : {}),
    // The lesson room (A-207): camera, microphone, the loudspeaker and headsets.
    permissions: [
      "android.permission.CAMERA",
      "android.permission.RECORD_AUDIO",
      "android.permission.MODIFY_AUDIO_SETTINGS",
      "android.permission.ACCESS_NETWORK_STATE",
      "android.permission.BLUETOOTH_CONNECT",
      "android.permission.WAKE_LOCK",
      // Sharing the screen (A-208) runs as a service with a visible notice.
      "android.permission.FOREGROUND_SERVICE",
      "android.permission.FOREGROUND_SERVICE_MEDIA_PROJECTION",
      "android.permission.POST_NOTIFICATIONS",
    ],
  },
  web: {
    output: "single",
    favicon: "./assets/favicon.png",
    name: "Kampus",
    shortName: "Kampus",
    themeColor: LAPIS,
    backgroundColor: PORCELAIN,
  },
  plugins: [
    "expo-router",
    "expo-secure-store",
    "expo-localization",
    "expo-font",
    "expo-web-browser",
    [
      "expo-build-properties",
      { android: { extraProguardRules: SHRINKER_RULES, usesCleartextTraffic: PLAIN_HTTP } },
    ],
    // The camera that reads student badges (A-264). The sentences are the lesson room's own,
    // which name the badges too; `locales` above gives iOS the Uzbek and Russian wording.
    [
      "expo-camera",
      {
        cameraPermission: PERMISSIONS.en.camera,
        microphonePermission: PERMISSIONS.en.microphone,
      },
    ],
    [
      "./plugins/with-screen-share",
      { words: { en: shareWords(en), ru: shareWords(ru), uz: shareWords(uz) } },
    ],
    // A lesson floats over other apps as a small window on Android (A-275).
    "./plugins/with-floating-lesson",
    // Google Play's upload key signs a release when the build is given one (A-268).
    "./plugins/with-release-signing",
    // Siri on iPhone and iPad; the code is in `app-intents/` (A-273).
    "expo-app-intents",
    // The words of those shortcuts, and Android's list under the app's picture.
    [
      "./plugins/with-voice-shortcuts",
      {
        words: SHORTCUT_WORDS,
        phrases: { ru: require("./plugins/voice/siri-phrases.ru.json") as Record<string, string> },
      },
    ],
    // What Gemini can ask the app for on Android 16 and later (A-274).
    [
      "./plugins/with-gemini-functions",
      {
        instructions: GEMINI_ABOUT,
        shown: {
          en: SHORTCUT_WORDS.en.functionsAbout,
          ru: SHORTCUT_WORDS.ru.functionsAbout,
          uz: SHORTCUT_WORDS.uz.functionsAbout,
        },
      },
    ],
    [
      "expo-splash-screen",
      {
        backgroundColor: PORCELAIN,
        image: "./assets/splash-icon.png",
        imageWidth: 96,
        dark: { backgroundColor: NIGHT, image: "./assets/splash-icon.png" },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    // Swift in `app-intents/` is compiled into the app itself: Apple reads the
    // Siri shortcuts out of the app at build time and does not look inside libraries.
    inlineModules: { watchedDirectories: ["app-intents"] },
  },
});
