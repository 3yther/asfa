#!/bin/zsh
# Builds Ronin.app next to this script. Needs Apple's Command Line Tools.
# After editing web/src, run:  npm install && npm run web
set -e
setopt nullglob
cd "${0:A:h}"
B=build/Ronin.app/Contents
rm -rf build/Ronin.app; mkdir -p $B/MacOS $B/Resources/web
cp web/dist/*.{html,js,woff2,webp,mp4,jpg} $B/Resources/web/

[ -f app/Ronin.icns ] && cp app/Ronin.icns $B/Resources/
cat > $B/Info.plist <<P
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>CFBundleExecutable</key><string>Ronin</string><key>CFBundleIdentifier</key><string>local.amir.ronin</string><key>CFBundleName</key><string>Ronin</string>
<key>CFBundleIconFile</key><string>Ronin</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleShortVersionString</key><string>1.0</string><key>CFBundleVersion</key><string>1</string>
<key>LSMinimumSystemVersion</key><string>14.0</string><key>LSUIElement</key><true/><key>NSAppleEventsUsageDescription</key><string>So Ronin can play, pause and skip your music, open the restart and shut down windows, and hide the Dock if you ask it to.</string><key>NSMicrophoneUsageDescription</key><string>So you can say what to log in ASFA. Ronin listens only after you press the microphone, and the sound never leaves this Mac.</string><key>NSSpeechRecognitionUsageDescription</key><string>So Ronin can turn what you say into text for ASFA, on this Mac.</string><key>NSHighResolutionCapable</key><true/><key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict></dict></plist>
P
swiftc -O -swift-version 5 -target arm64-apple-macosx14.0 app/main.swift -o $B/MacOS/Ronin
codesign --force --sign - build/Ronin.app
echo "Built $PWD/build/Ronin.app"
