package center.kampus.call

import android.app.Activity
import android.app.PictureInPictureParams
import android.content.pm.PackageManager
import android.os.Build
import android.util.Log
import android.util.Rational

/**
 * The lesson as a small window that floats over other apps (A-275). Android
 * calls it picture-in-picture: the whole app shrinks into the window, and the
 * app's JavaScript draws only the person who leads the lesson in it.
 *
 * The window is allowed only while someone is in a lesson. From Android 12 the
 * phone opens it by itself when the person goes to another app; on Android 8 to
 * 11 the app asks for it at the moment the person leaves (`leaving`).
 */
object LessonWindow {
  private const val TAG = "KampusLessonWindow"

  /** Android refuses a window that is longer than 2.39 times its other side. */
  private const val LONGEST = 2.39

  @Volatile
  var allowed = false
    private set

  private var shape = Rational(16, 9)

  /** Whether this phone has floating windows at all (Android 8, and not every device). */
  fun possible(activity: Activity): Boolean =
    Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
      activity.packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)

  /** The window's shape, kept inside what Android takes. */
  fun shapeOf(width: Int, height: Int): Rational {
    if (width <= 0 || height <= 0) return Rational(16, 9)
    val ratio = width.toDouble() / height.toDouble()
    return when {
      ratio > LONGEST -> Rational(239, 100)
      ratio < 1 / LONGEST -> Rational(100, 239)
      else -> Rational(width, height)
    }
  }

  /** Says whether leaving the app should open the window, and in which shape. */
  fun allow(activity: Activity, on: Boolean, width: Int, height: Int): Boolean {
    if (!possible(activity)) return false
    allowed = on
    shape = shapeOf(width, height)
    return try {
      activity.setPictureInPictureParams(params(on))
      true
    } catch (error: Exception) {
      Log.w(TAG, "The floating window could not be set up", error)
      false
    }
  }

  /** The person is leaving the app: Android 8 to 11 open the window only when asked. */
  fun leaving(activity: Activity) {
    if (!allowed || !possible(activity)) return
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) return
    try {
      activity.enterPictureInPictureMode(params(true))
    } catch (error: Exception) {
      Log.w(TAG, "The floating window did not open", error)
    }
  }

  private fun params(auto: Boolean): PictureInPictureParams {
    val builder = PictureInPictureParams.Builder().setAspectRatio(shape)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
      builder.setAutoEnterEnabled(auto)
      // The window shows a redrawn page, not one video stretched: no cross-fade between sizes.
      builder.setSeamlessResizeEnabled(false)
    }
    return builder.build()
  }
}
