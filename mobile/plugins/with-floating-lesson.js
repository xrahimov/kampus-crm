/*
 * The lesson as a small window over other apps (A-275), in the generated
 * Android project. Android lets an app shrink into a floating window
 * (picture-in-picture) only when its main screen says so in the manifest, and
 * the screen must not be started again when its size changes, or the lesson
 * would begin anew every time the window opens or closes.
 *
 * The rest is code: `modules/kampus-call` tells Android when the window is
 * wanted, and the lesson room draws itself small in it. An iPhone needs no
 * change to its project for the window itself; what it needs is in
 * `app.config.ts` (the "voip" background mode, which lets it keep the camera).
 */

const { AndroidConfig, withAndroidManifest } = require("expo/config-plugins");

/** The kinds of change the screen takes without starting again. */
const KEPT = ["screenSize", "smallestScreenSize", "screenLayout", "orientation"];

/** Marks the app's main screen as one that may float, and keeps it alive through resizing. */
function allowFloating(activity) {
  activity.$["android:supportsPictureInPicture"] = "true";
  activity.$["android:resizeableActivity"] = "true";
  const kept = String(activity.$["android:configChanges"] || "")
    .split("|")
    .filter(Boolean);
  for (const kind of KEPT) if (!kept.includes(kind)) kept.push(kind);
  activity.$["android:configChanges"] = kept.join("|");
  return activity;
}

module.exports = function withFloatingLesson(config) {
  return withAndroidManifest(config, (mod) => {
    allowFloating(AndroidConfig.Manifest.getMainActivityOrThrow(mod.modResults));
    return mod;
  });
};
module.exports.allowFloating = allowFloating;
module.exports.KEPT = KEPT;
