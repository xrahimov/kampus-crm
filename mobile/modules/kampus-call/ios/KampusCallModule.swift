import AVKit
import ExpoModulesCore
import Foundation
import UIKit

/*
 * A lesson that goes on while another app is in front (A-275). iOS switches an
 * app's camera off when the app leaves the screen, unless the app makes calls
 * (the "voip" background mode) and says it wants the camera kept: the others
 * then go on seeing the person, whose own screen shows the lesson as a small
 * floating picture. The switch belongs to the WebRTC library and is read when
 * a camera is opened, so it is set before the first lesson.
 */
public final class KampusCallModule: Module {
  private let window = LessonWindowWatch()
  private let sound = LessonSound()

  public func definition() -> ModuleDefinition {
    Name("KampusCall")

    Events("onWindow", "onSound")

    // Watches what the phone does with the lesson's small window while a lesson
    // is open (A-277), and writes the person's name on the window for the time
    // their camera is off. `on` false ends the watching.
    AsyncFunction("watchWindow") { [weak self] (on: Bool, name: String) in
      guard let module = self else { return }
      module.window.tell = { [weak module] report in
        module?.sendEvent("onWindow", report)
      }
      module.window.watch(on: on, name: name)
    }
    .runOnQueue(.main)

    // Keeps the lesson's sound mixed with other apps' sound while a lesson is open
    // (A-279), and says when the system took the sound all the same. `on` false ends it.
    AsyncFunction("keepSound") { [weak self] (on: Bool) in
      guard let module = self else { return }
      module.sound.tell = { [weak module] word in
        module?.sendEvent("onSound", word)
      }
      module.sound.keep(on: on)
    }
    .runOnQueue(.main)

    // Asks the WebRTC library to set its sound up mixed with other apps' from the start.
    // False when the library's configuration could not be reached.
    Function("mixSound") { () -> Bool in
      return LessonSound.mixByDefault()
    }

    OnDestroy {
      let window = self.window
      let sound = self.sound
      DispatchQueue.main.async {
        window.watch(on: false, name: "")
        sound.keep(on: false)
      }
    }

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

/*
 * What the phone did with the lesson's small window when the person left the
 * app (A-277). The window is the WebRTC library's: its video view owns a
 * picture-in-picture controller and tells nobody whether the window opened.
 * Without the window iOS switches the camera off, and the person learns of it
 * from the others. So this object finds that controller in the app's window,
 * listens to it in the library's place (the library only writes to the log),
 * and two seconds after the app went behind another one says whether the
 * window is there. JavaScript turns "it is not" into a notice.
 *
 * The library's objects are reached by name, like its options above: a
 * library that renamed them leaves this object saying "found: false", and the
 * app goes on.
 */
final class LessonWindowWatch: NSObject, AVPictureInPictureControllerDelegate {
  /** Sends a report to JavaScript. */
  var tell: (([String: Any]) -> Void)?

  private var on = false
  private var name = ""
  private var observing = false
  private weak var controller: AVPictureInPictureController?
  private var possible = false
  private var refusal = ""
  private var locked = false
  private var leave = 0

  private static let labelTag = 7277

  /** Called on the main queue. */
  func watch(on: Bool, name: String) {
    self.on = on
    self.name = name
    if on {
      observe()
      // The video view may be drawn a moment after JavaScript asked for it.
      prepare()
      DispatchQueue.main.asyncAfter(deadline: .now() + 0.7) { [weak self] in self?.prepare() }
    } else {
      unobserve()
      controller = nil
    }
  }

  private func observe() {
    guard !observing else { return }
    observing = true
    let center = NotificationCenter.default
    center.addObserver(
      self, selector: #selector(leaving), name: UIApplication.willResignActiveNotification,
      object: nil)
    center.addObserver(
      self, selector: #selector(left), name: UIApplication.didEnterBackgroundNotification,
      object: nil)
    center.addObserver(
      self, selector: #selector(back), name: UIApplication.didBecomeActiveNotification,
      object: nil)
    center.addObserver(
      self, selector: #selector(lockedNow),
      name: UIApplication.protectedDataWillBecomeUnavailableNotification, object: nil)
  }

  private func unobserve() {
    guard observing else { return }
    observing = false
    NotificationCenter.default.removeObserver(self)
  }

  /** The app is about to lose the screen: Home, another app, the lock, a call, Control Centre. */
  @objc private func leaving() {
    guard on else { return }
    refusal = ""
    locked = false
    prepare()
    possible = controller?.isPictureInPicturePossible ?? false
  }

  /**
   * The app has the screen again. The library closes the window half a second
   * after the app starts coming forward, which iOS ignores when the app is not
   * yet active by then (seen coming straight from another app): the window then
   * stayed on top of the lesson. Closing it here, once the app is active, is
   * what the library meant.
   */
  @objc private func back() {
    guard on, let controller = controller, controller.isPictureInPictureActive else { return }
    controller.stopPictureInPicture()
  }

  /** A locked phone shows no window and that is not a fault. */
  @objc private func lockedNow() {
    locked = true
  }

  /** The app is behind another one. The phone has had its chance to open the window. */
  @objc private func left() {
    guard on else { return }
    leave += 1
    let mine = leave
    DispatchQueue.main.asyncAfter(deadline: .now() + 2) { [weak self] in
      guard let self = self, self.on, mine == self.leave else { return }
      let app = UIApplication.shared
      guard app.applicationState == .background, !self.locked, app.isProtectedDataAvailable
      else { return }
      self.report(started: self.controller?.isPictureInPictureActive ?? false)
    }
  }

  private func report(started: Bool) {
    tell?([
      "started": started,
      "found": controller != nil,
      "supported": AVPictureInPictureController.isPictureInPictureSupported(),
      "possible": possible,
      "reason": refusal,
    ])
  }

  /** Finds the floating picture's controller, listens to it and writes the name on its window. */
  private func prepare() {
    guard on else { return }
    guard let host = LessonWindowWatch.host() else {
      controller = nil
      return
    }
    let inner = NSSelectorFromString("pipController")
    if host.responds(to: inner),
      let found = host.value(forKey: "pipController") as? AVPictureInPictureController
    {
      controller = found
      found.delegate = self
    } else {
      controller = nil
    }
    let back = NSSelectorFromString("fallbackView")
    if host.responds(to: back), let view = host.value(forKey: "fallbackView") as? UIView {
      write(on: view)
    }
  }

  /**
   * The library's own controller object of the one video view that floats.
   * Views are found by their class name: there is no header to build against.
   */
  private static func host() -> NSObject? {
    let windows = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .flatMap { $0.windows }
    for window in windows {
      if let found = host(in: window) { return found }
    }
    return nil
  }

  private static func host(in view: UIView) -> NSObject? {
    if NSStringFromClass(type(of: view)) == "RTCVideoView" {
      let key = NSSelectorFromString("pipController")
      if view.responds(to: key), let found = view.value(forKey: "pipController") as? NSObject {
        return found
      }
    }
    for child in view.subviews {
      if let found = host(in: child) { return found }
    }
    return nil
  }

  /**
   * What the window shows while there is no picture to show: a crossed-out
   * camera and the person's name, in the lesson room's colours. Laid out by
   * the window itself, so it stays in the middle at every size of the window.
   */
  private func write(on view: UIView) {
    if let label = view.viewWithTag(LessonWindowWatch.labelTag) as? UILabel {
      label.text = name
      return
    }
    view.backgroundColor = UIColor(red: 0.07, green: 0.10, blue: 0.20, alpha: 1)

    let icon = UIImageView(image: UIImage(systemName: "video.slash.fill"))
    icon.tintColor = UIColor(white: 1, alpha: 0.6)
    icon.contentMode = .scaleAspectFit

    let label = UILabel()
    label.tag = LessonWindowWatch.labelTag
    label.text = name
    label.textColor = UIColor(red: 0.95, green: 0.96, blue: 0.98, alpha: 1)
    label.font = UIFont.systemFont(ofSize: 15, weight: .semibold)
    label.textAlignment = .center
    label.numberOfLines = 2
    label.adjustsFontSizeToFitWidth = true
    label.minimumScaleFactor = 0.7

    let stack = UIStackView(arrangedSubviews: [icon, label])
    stack.axis = .vertical
    stack.alignment = .center
    stack.spacing = 6
    stack.translatesAutoresizingMaskIntoConstraints = false
    view.addSubview(stack)
    NSLayoutConstraint.activate([
      stack.centerXAnchor.constraint(equalTo: view.centerXAnchor),
      stack.centerYAnchor.constraint(equalTo: view.centerYAnchor),
      stack.leadingAnchor.constraint(greaterThanOrEqualTo: view.leadingAnchor, constant: 8),
      stack.trailingAnchor.constraint(lessThanOrEqualTo: view.trailingAnchor, constant: -8),
      icon.heightAnchor.constraint(equalToConstant: 22),
    ])
  }

  // MARK: The phone's word about the window

  func pictureInPictureControllerDidStartPictureInPicture(
    _ pictureInPictureController: AVPictureInPictureController
  ) {
    guard on else { return }
    leave += 1
    report(started: true)
  }

  func pictureInPictureController(
    _ pictureInPictureController: AVPictureInPictureController,
    failedToStartPictureInPictureWithError error: Error
  ) {
    let failure = error as NSError
    refusal = "\(failure.domain) \(failure.code): \(failure.localizedDescription)"
  }

  func pictureInPictureController(
    _ pictureInPictureController: AVPictureInPictureController,
    restoreUserInterfaceForPictureInPictureStopWithCompletionHandler completionHandler: @escaping (Bool) -> Void
  ) {
    completionHandler(true)
  }
}
