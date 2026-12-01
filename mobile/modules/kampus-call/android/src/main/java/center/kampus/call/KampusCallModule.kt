package center.kampus.call

import android.app.Activity
import android.os.Build
import androidx.core.app.OnPictureInPictureModeChangedProvider
import androidx.core.app.PictureInPictureModeChangedInfo
import androidx.core.util.Consumer
import com.facebook.react.bridge.ReactContext
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * What the app's JavaScript may ask for: start and stop the lesson's foreground
 * service (A-208) together with the task that keeps the room's clocks running
 * behind other apps, and let the lesson float over other apps as a small window
 * (A-275).
 */
class KampusCallModule : Module() {
  /** Hears Android say that the app went into, or came out of, its small window. */
  private val heard = Consumer<PictureInPictureModeChangedInfo> { info ->
    sendEvent("onFloating", mapOf("on" to info.isInPictureInPictureMode))
  }
  private var hearing: OnPictureInPictureModeChangedProvider? = null

  override fun definition() = ModuleDefinition {
    Name("KampusCall")

    Events("onFloating")

    Function("start") { title: String, text: String, channel: String ->
      val context = appContext.reactContext
      // The room keeps talking to the server while the app is not in front.
      (context as? ReactContext)?.let { LessonTask.start(it) }
      if (context == null) false else CallService.start(context, title, text, channel)
    }

    Function("stop") {
      val context = appContext.reactContext
      LessonTask.stop()
      if (context == null) false else CallService.stop(context)
    }

    // Whether leaving the app during a lesson opens the small window, and its shape.
    Function("setFloating") { on: Boolean, width: Int, height: Int ->
      val activity = appContext.currentActivity
      if (activity == null || !LessonWindow.possible(activity)) {
        false
      } else {
        activity.runOnUiThread {
          hear(activity)
          LessonWindow.allow(activity, on, width, height)
        }
        true
      }
    }

    // True while the app is the small window.
    Function("isFloating") {
      val activity = appContext.currentActivity
      activity != null &&
        Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
        activity.isInPictureInPictureMode
    }

    OnUserLeavesActivity {
      appContext.currentActivity?.let { LessonWindow.leaving(it) }
    }

    OnActivityDestroys {
      unhear()
    }

    OnDestroy {
      unhear()
      LessonTask.stop()
      appContext.reactContext?.let { CallService.stop(it) }
    }
  }

  private fun hear(activity: Activity) {
    val provider = activity as? OnPictureInPictureModeChangedProvider ?: return
    if (hearing === provider) return
    unhear()
    provider.addOnPictureInPictureModeChangedListener(heard)
    hearing = provider
  }

  private fun unhear() {
    hearing?.removeOnPictureInPictureModeChangedListener(heard)
    hearing = null
  }
}
