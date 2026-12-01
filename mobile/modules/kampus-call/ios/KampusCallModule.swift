import ExpoModulesCore
import Foundation

/*
 * A lesson that goes on while another app is in front (A-275). iOS switches an
 * app's camera off when the app leaves the screen, unless the app makes calls
 * (the "voip" background mode) and says it wants the camera kept: the others
 * then go on seeing the person, whose own screen shows the lesson as a small
 * floating picture. The switch belongs to the WebRTC library and is read when
 * a camera is opened, so it is set before the first lesson.
 */
public final class KampusCallModule: Module {
  public func definition() -> ModuleDefinition {
    Name("KampusCall")

    // Asks the WebRTC library to keep the camera while the app is behind another one.
    // False when the library has no such switch (an older or a different build).
    Function("keepCamera") { () -> Bool in
      return KampusCallModule.keepCamera()
    }
  }

  /**
   * The library's options object is reached by name: its header is not part of
   * what this small module is built against, and a missing class must not stop
   * the app from starting.
   */
  static func keepCamera() -> Bool {
    guard let named = NSClassFromString("WebRTCModuleOptions") else { return false }
    let options = named as AnyObject
    let shared = NSSelectorFromString("sharedInstance")
    guard options.responds(to: shared),
      let instance = options.perform(shared)?.takeUnretainedValue() as? NSObject
    else {
      return false
    }
    let setter = NSSelectorFromString("setEnableMultitaskingCameraAccess:")
    guard instance.responds(to: setter) else { return false }
    instance.setValue(true, forKey: "enableMultitaskingCameraAccess")
    return true
  }
}
