import AVFoundation
import Foundation
import UIKit

/*
 * The lesson's sound beside other apps' sound (A-279). A lesson used to hold
 * the device's sound alone: the moment another app played anything (a video,
 * a listening track, a voice message), iOS took the sound away from Kampus,
 * microphone included, and gave it back only when the person returned. A
 * teacher who shares the screen and plays something from another app is
 * exactly there. A session that "mixes with others" is not interrupted by
 * another app's playing, so the lesson's session is made such a one, and kept
 * so: two libraries set the session up in their own way during a lesson, each
 * without the mixing, and each change is put right here.
 *
 * What still takes the sound (a phone call, Siri, an alarm) is told to
 * JavaScript, so that the person finds a notice in the lesson when they are
 * back.
 */
final class LessonSound: NSObject {
  /** Sends a word about the sound to JavaScript. */
  var tell: (([String: Any]) -> Void)?

  private var on = false
  private var observing = false
  private var stopped = false
  private var stoppedAt = Date()
  private var reason = 0
  private var repairs = 0

  /** Mixed with other apps, a headset's microphone allowed, the loudspeaker when there is no headset. */
  private static let options: AVAudioSession.CategoryOptions = [
    .mixWithOthers, .allowBluetooth, .defaultToSpeaker,
  ]
  /** A library that fights back is given up on after this many repairs in one lesson. */
  private static let repairLimit = 40

  /**
   * Tells the WebRTC library to set its sessions up mixed from now on. The
   * library's configuration object is reached by name, like its options in
   * `KampusCallModule`: a missing class leaves the library as it was. False
   * when it could not be reached.
   */
  @discardableResult
  static func mixByDefault() -> Bool {
    guard let found = NSClassFromString("RTCAudioSessionConfiguration") else { return false }
    let named = found as AnyObject
    let shared = NSSelectorFromString("webRTCConfiguration")
    guard named.responds(to: shared),
      let configuration = named.perform(shared)?.takeUnretainedValue() as? NSObject,
      configuration.responds(to: NSSelectorFromString("setCategoryOptions:")),
      configuration.responds(to: NSSelectorFromString("setMode:"))
    else {
      return false
    }
    configuration.setValue(NSNumber(value: options.rawValue), forKey: "categoryOptions")
    configuration.setValue(AVAudioSession.Mode.videoChat.rawValue, forKey: "mode")
    return true
  }

  /** Called on the main queue: a lesson began (`on`) or was left. */
  func keep(on: Bool) {
    self.on = on
    if on {
      repairs = 0
      stopped = false
      observe()
      mix()
    } else {
      unobserve()
    }
  }

  private func observe() {
    guard !observing else { return }
    observing = true
    let center = NotificationCenter.default
    center.addObserver(
      self, selector: #selector(routeChanged(_:)), name: AVAudioSession.routeChangeNotification,
      object: nil)
    center.addObserver(
      self, selector: #selector(interrupted(_:)), name: AVAudioSession.interruptionNotification,
      object: nil)
    center.addObserver(
      self, selector: #selector(inFront), name: UIApplication.didBecomeActiveNotification,
      object: nil)
  }

  private func unobserve() {
    guard observing else { return }
    observing = false
    NotificationCenter.default.removeObserver(self)
  }

  /** Makes the session a mixing one, if it is not. */
  private func mix() {
    let session = AVAudioSession.sharedInstance()
    if session.category == .playAndRecord, session.categoryOptions.contains(.mixWithOthers) {
      return
    }
    do {
      try session.setCategory(.playAndRecord, mode: .videoChat, options: LessonSound.options)
    } catch {
      // The session stays as the libraries left it: the lesson works, without the mixing.
    }
  }

  /** Someone set the session up anew; if the mixing went with it, it is put back. */
  @objc private func routeChanged(_ note: Notification) {
    guard let raw = note.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt,
      AVAudioSession.RouteChangeReason(rawValue: raw) == .categoryChange
    else { return }
    DispatchQueue.main.async { [weak self] in
      guard let self = self, self.on, self.repairs < LessonSound.repairLimit else { return }
      if !AVAudioSession.sharedInstance().categoryOptions.contains(.mixWithOthers) {
        self.repairs += 1
        self.mix()
      }
    }
  }

  /** The system took the sound (a call, Siri, an alarm) or gave it back. */
  @objc private func interrupted(_ note: Notification) {
    guard let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
      let kind = AVAudioSession.InterruptionType(rawValue: raw)
    else { return }
    let why = (note.userInfo?[AVAudioSessionInterruptionReasonKey] as? UInt).map { Int($0) } ?? 0
    DispatchQueue.main.async { [weak self] in
      guard let self = self, self.on else { return }
      if kind == .began {
        guard !self.stopped else { return }
        self.stopped = true
        self.stoppedAt = Date()
        self.reason = why
        self.tell?(["state": "stopped", "reason": why, "seconds": 0])
      } else {
        self.returned()
      }
    }
  }

  /** iOS does not always say that an interruption ended; the app being in front again says it. */
  @objc private func inFront() {
    guard on, stopped else { return }
    returned()
  }

  private func returned() {
    guard stopped else { return }
    stopped = false
    let seconds = max(0, Int(Date().timeIntervalSince(stoppedAt).rounded()))
    tell?(["state": "back", "reason": reason, "seconds": seconds])
    mix()
  }
}
