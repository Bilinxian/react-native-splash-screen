require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "react-native-splash-screen"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.author       = 'crazycodeboy'
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.platform     = :ios, "15.1"
  s.source       = { :git => "https://github.com/crazycodeboy/react-native-splash-screen", :tag => "v#{s.version}" }
  s.source_files  = "ios/*.{h,m,mm}"

  # 新架构：拉取 React-Codegen / RCT-Folly 等依赖，并生成 RNSplashScreenSpec
  install_modules_dependencies(s)
end
