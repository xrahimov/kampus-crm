Pod::Spec.new do |s|
  s.name           = 'KampusCall'
  s.version        = '1.0.0'
  s.summary        = 'What only native code can do for a Kampus lesson'
  s.description    = "On iPhone and iPad: opens the system sheet that starts sharing the screen, hears from the broadcast extension when sharing begins and ends, keeps the camera on while a lesson floats over another app, says whether the phone opened that floating window, and keeps the lesson's sound going while another app plays its own."
  s.license        = 'UNLICENSED'
  s.author         = 'Kampus'
  s.homepage       = 'https://kampus.center'
  s.platforms      = { :ios => '16.4' }
  s.swift_version  = '5.9'
  s.source         = { :path => '.' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'
  s.frameworks = 'ReplayKit', 'AVKit', 'AVFoundation'

  s.source_files = '**/*.{h,m,swift}'
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule'
  }
end
