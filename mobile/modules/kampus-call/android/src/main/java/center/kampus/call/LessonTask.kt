package center.kampus.call

import android.util.Log
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReactContext
import com.facebook.react.bridge.UiThreadUtil
import com.facebook.react.jstasks.HeadlessJsTaskConfig
import com.facebook.react.jstasks.HeadlessJsTaskContext
import java.lang.ref.WeakReference

/**
 * Keeps the app's JavaScript clocks running while a lesson is on and the app is
 * not in front (A-275).
 *
 * React Native stops every JavaScript timer on Android the moment the app's
 * screen is paused: behind another app, and also as the small floating window.
 * The lesson room tells the server "I am still here" on a timer, so without
 * this the others lost the person about twenty seconds after they left the app,
 * shared screen included. The one exception React Native makes is a running
 * "headless task", so the lesson is one: started with the lesson's service,
 * ended with it, and doing nothing of its own.
 */
object LessonTask {
  private const val TAG = "KampusLessonTask"

  /** The name the app's JavaScript registers the task under. */
  const val KEY = "KampusLesson"

  private var context: WeakReference<ReactContext>? = null
  private var task: Int? = null

  fun start(reactContext: ReactContext) {
    UiThreadUtil.runOnUiThread {
      val tasks = HeadlessJsTaskContext.getInstance(reactContext)
      val running = task
      if (running != null && context?.get() === reactContext && tasks.isTaskRunning(running)) {
        return@runOnUiThread
      }
      end()
      try {
        // No time limit, and allowed while the app is in front: a lesson starts there.
        task = tasks.startTask(HeadlessJsTaskConfig(KEY, Arguments.createMap(), 0, true))
        context = WeakReference(reactContext)
      } catch (error: Exception) {
        Log.w(TAG, "The lesson's clocks will stop behind another app", error)
      }
    }
  }

  fun stop() {
    UiThreadUtil.runOnUiThread { end() }
  }

  private fun end() {
    val running = task
    val reactContext = context?.get()
    task = null
    context = null
    if (running != null && reactContext != null) {
      HeadlessJsTaskContext.getInstance(reactContext).finishTask(running)
    }
  }
}
