import AppKit
import SwiftUI
import WebKit
import Carbon.HIToolbox
import ServiceManagement
import UniformTypeIdentifiers
import IOKit.ps

// MARK: - Apps

struct AppItem: Identifiable, Hashable { let id: String; let name: String; let isLink: Bool }

/// What goes where. Saved in the app's own preferences.
final class Store: ObservableObject {
    @Published var apps: [AppItem] = []
    @Published var menu: [String] { didSet { save("menu", menu) } }
    @Published var games: [String] { didSet { save("games", games) } }
    /// Games that aren't installed apps: [name, url]
    @Published var links: [[String]] { didSet { UserDefaults.standard.set(links, forKey: "links"); scan(); onChange?() } }
    @Published var genres: [String: String] { didSet { UserDefaults.standard.set(genres, forKey: "genres"); onChange?() } }
    var onChange: (() -> Void)?
    static let genreNames = ["Action", "Adventure", "Creative", "Puzzle", "Racing", "Sandbox", "Social", "Sports", "Strategy", "Other"]
    private static let known = ["Roblox": "Sandbox", "Roblox Studio": "Creative", "RobloxStudio": "Creative", "Among Us": "Social", "Pokémon GO": "Adventure", "Minecraft": "Sandbox", "Chess": "Strategy"]
    func genre(_ id: String) -> String { genres[id] ?? Self.known[apps.first { $0.id == id }?.name.precomposedStringWithCanonicalMapping ?? ""] ?? "Other" }

    init() {
        let d = UserDefaults.standard
        menu = d.stringArray(forKey: "menu") ?? []
        games = d.stringArray(forKey: "games") ?? []
        genres = d.dictionary(forKey: "genres") as? [String: String] ?? [:]
        links = d.array(forKey: "links") as? [[String]] ?? []
        scan()
        if d.object(forKey: "menu") == nil {
            menu = pick(["Safari", "Google Chrome", "Spotify", "WhatsApp", "Notion", "Obsidian", "iTerm", "Claude"])
            games = pick(["Roblox", "Roblox Studio", "RobloxStudio", "Among Us", "Pokémon GO", "Minecraft"])
        }
    }
    private func save(_ k: String, _ v: [String]) { UserDefaults.standard.set(v, forKey: k); onChange?() }
    private func pick(_ names: [String]) -> [String] {
        names.compactMap { n in apps.first { $0.name.compare(n, options: [.caseInsensitive, .diacriticInsensitive]) == .orderedSame }?.id }
    }

    func scan() {
        let fm = FileManager.default
        let roots = ["/Applications", "/System/Applications", "/System/Applications/Utilities", NSHomeDirectory() + "/Applications"]
        var found: [String: AppItem] = [:]
        func visit(_ dir: String, _ depth: Int) {
            for f in (try? fm.contentsOfDirectory(atPath: dir)) ?? [] where !f.hasPrefix(".") {
                let p = dir + "/" + f
                if f.hasSuffix(".app") {
                    guard p != Bundle.main.bundlePath else { continue }
                    var n = fm.displayName(atPath: p)
                    if n.hasSuffix(".app") { n = String(n.dropLast(4)) }
                    found[p] = AppItem(id: p, name: n, isLink: false)
                } else if depth > 0 {
                    var isDir: ObjCBool = false
                    if fm.fileExists(atPath: p, isDirectory: &isDir), isDir.boolValue { visit(p, depth - 1) }
                }
            }
        }
        roots.forEach { visit($0, 1) }
        let safari = "/System/Cryptexes/App/System/Applications/Safari.app"
        if !found.values.contains(where: { $0.name == "Safari" }), fm.fileExists(atPath: safari) {
            found[safari] = AppItem(id: safari, name: "Safari", isLink: false)
        }
        for l in links where l.count == 2 { found[l[1]] = AppItem(id: l[1], name: l[0], isLink: true) }
        apps = found.values.sorted { $0.name.localizedStandardCompare($1.name) == .orderedAscending }
    }
}

// MARK: - Bundled files and app icons, served to the scene

final class Files: NSObject, WKURLSchemeHandler {
    let root = Bundle.main.resourceURL!.appendingPathComponent("web")
    var cache: [String: Data] = [:]
    func webView(_ w: WKWebView, start task: WKURLSchemeTask) {
        let url = task.request.url!
        var body: Data?, type = "application/octet-stream"
        if url.path == "/icon", let id = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems?.first?.value {
            type = "image/png"; body = icon(id)
        } else {
            let name = url.lastPathComponent
            if ["html", "js", "woff2", "webp"].contains(url.pathExtension) { body = try? Data(contentsOf: root.appendingPathComponent(name)) }
            // the duel's characters and their moves live one or two folders down, under chars/
            let parts = url.path.split(separator: "/").map(String.init)
            if parts.first == "chars", parts.count <= 3, !parts.contains(".."), ["vrm", "fbx", "png"].contains(url.pathExtension) {
                body = try? Data(contentsOf: root.appendingPathComponent(parts.joined(separator: "/")))
            }
            type = ["html": "text/html", "js": "text/javascript", "woff2": "font/woff2", "webp": "image/webp", "png": "image/png"][url.pathExtension] ?? type
        }
        guard let body else { task.didFailWithError(URLError(.fileDoesNotExist)); return }
        // Same-origin header keeps the icons usable as WebGL textures.
        let r = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                headerFields: ["Content-Type": type, "Content-Length": "\(body.count)", "Access-Control-Allow-Origin": "*"])!
        task.didReceive(r); task.didReceive(body); task.didFinish()
    }
    func webView(_ w: WKWebView, stop task: WKURLSchemeTask) {}
    private func icon(_ path: String) -> Data? {
        if let c = cache[path] { return c }
        let px = 256
        guard let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: px, pixelsHigh: px, bitsPerSample: 8, samplesPerPixel: 4,
                                         hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0) else { return nil }
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        NSWorkspace.shared.icon(forFile: path).draw(in: NSRect(x: 0, y: 0, width: px, height: px))
        NSGraphicsContext.restoreGraphicsState()
        let d = rep.representation(using: .png, properties: [:]); cache[path] = d; return d
    }
}

// MARK: - The desktop window

final class DesktopWindow: NSPanel {
    override var canBecomeKey: Bool { true }
    override var canBecomeMain: Bool { false }
    override func constrainFrameRect(_ r: NSRect, to s: NSScreen?) -> NSRect { r }
}

final class SceneView: WKWebView {
    var onMove: ((NSPoint) -> Void)?
    private var area: NSTrackingArea?
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let area { removeTrackingArea(area) }
        area = NSTrackingArea(rect: .zero, options: [.mouseMoved, .activeAlways, .inVisibleRect], owner: self)
        addTrackingArea(area!)
    }
    override func mouseMoved(with e: NSEvent) {
        super.mouseMoved(with: e)
        if window?.isKeyWindow == false {
            let p = convert(e.locationInWindow, from: nil)
            onMove?(NSPoint(x: p.x, y: isFlipped ? p.y : bounds.height - p.y))
        }
    }
}

// MARK: - App

final class Delegate: NSObject, NSApplicationDelegate, WKScriptMessageHandler, NSMenuDelegate, NSWindowDelegate {
    let store = Store()
    var window: DesktopWindow!, web: SceneView!, status: NSStatusItem!, settings: NSWindow?
    let music = Music(), weather = Weather()
    var previewing = 0, away = false
    var hotKey: EventHotKeyRef?, hidden: [NSRunningApplication] = [], ready = false, reload: DispatchWorkItem?
    let test = ProcessInfo.processInfo.environment["RONIN_TEST"]   // folder for self-test pictures

    func applicationDidFinishLaunching(_ n: Notification) {
        if test == nil, let id = Bundle.main.bundleIdentifier, NSRunningApplication.runningApplications(withBundleIdentifier: id).count > 1 { NSApp.terminate(nil); return }
        NSApp.mainMenu = editMenu()
        let conf = WKWebViewConfiguration()
        conf.setURLSchemeHandler(Files(), forURLScheme: "ronin")
        conf.userContentController.add(self, name: "ronin")
        web = SceneView(frame: .zero, configuration: conf)
        // The self-test draws even when other windows cover it.
        if test != nil, web.responds(to: NSSelectorFromString("_setWindowOcclusionDetectionEnabled:")) { web.setValue(false, forKey: "windowOcclusionDetectionEnabled") }
        web.underPageBackgroundColor = NSColor(red: 0.02, green: 0.035, blue: 0.047, alpha: 1)
        web.onMove = { [weak self] p in self?.send(["type": "move", "x": p.x, "y": p.y]) }
        window = DesktopWindow(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        window.backgroundColor = .black; window.hasShadow = false; window.hidesOnDeactivate = false; window.isReleasedWhenClosed = false
        window.becomesKeyOnlyIfNeeded = false; window.animationBehavior = .none
        window.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle, .fullScreenNone]
        window.contentView = web
        applyLevel(); place()
        web.load(URLRequest(url: URL(string: "ronin://app/index.html")!))
        window.orderFront(nil)
        store.onChange = { [weak self] in self?.changed() }

        let c = NotificationCenter.default, ws = NSWorkspace.shared.notificationCenter
        c.addObserver(self, selector: #selector(place), name: NSApplication.didChangeScreenParametersNotification, object: nil)
        c.addObserver(self, selector: #selector(visibility), name: NSWindow.didChangeOcclusionStateNotification, object: window)
        c.addObserver(self, selector: #selector(power), name: .NSProcessInfoPowerStateDidChange, object: nil)
        ws.addObserver(self, selector: #selector(sleep), name: NSWorkspace.screensDidSleepNotification, object: nil)
        ws.addObserver(self, selector: #selector(visibility), name: NSWorkspace.screensDidWakeNotification, object: nil)
        ws.addObserver(self, selector: #selector(activated(_:)), name: NSWorkspace.didActivateApplicationNotification, object: nil)
        if test == nil { statusItem(); registerHotKey() }
    }

    // Sits just above the Finder's desktop icons and below every normal window.
    var showFiles: Bool { get { UserDefaults.standard.bool(forKey: "showFiles") } set { UserDefaults.standard.set(newValue, forKey: "showFiles"); applyLevel() } }
    func applyLevel() {
        let key: CGWindowLevelKey = showFiles ? .desktopWindow : .desktopIconWindow
        window.level = NSWindow.Level(Int(CGWindowLevelForKey(key)) + (showFiles ? 0 : 1))
    }

    @objc func place() {
        guard let s = NSScreen.screens.first else { return }
        window.setFrame(s.frame, display: true)
        if ready { send(["type": "insets", "insets": insets()]) }
    }
    func insets() -> [String: CGFloat] {
        guard let s = NSScreen.screens.first else { return [:] }
        let f = s.frame, v = s.visibleFrame
        return ["top": f.maxY - v.maxY, "bottom": v.minY - f.minY, "left": v.minX - f.minX, "right": f.maxX - v.maxX]
    }
    @objc func visibility() { send(["type": "pause", "on": test == nil && !window.occlusionState.contains(.visible)]) }
    func startExtras() {
        music.onChange = { [weak self] t in self?.send(["type": "music", "track": t ?? NSNull()]) }
        weather.onChange = { [weak self] in self?.sendStatus() }
        sendStatus()
        if test == nil { music.start() } else { send(["type": "music", "track": ["app": "Spotify", "name": "Test song", "artist": "Self-test", "playing": true]]) }
        weather.start()
        Timer.scheduledTimer(withTimeInterval: 60, repeats: true) { [weak self] _ in self?.sendStatus() }
        // The ronin sits down once the mouse and keyboard have been still for three minutes, and stands when you're back.
        Timer.scheduledTimer(withTimeInterval: 2, repeats: true) { [weak self] _ in
            guard let self else { return }
            let gone = CGEventSource.secondsSinceLastEventType(.combinedSessionState, eventType: CGEventType(rawValue: ~0)!) > 180
            if gone != self.away { self.away = gone; self.send(["type": "away", "on": gone]) }
        }
        // macOS tells us the moment the battery level or charger changes, so this never lags the menu bar.
        if let src = IOPSNotificationCreateRunLoopSource({ ctx in Unmanaged<Delegate>.fromOpaque(ctx!).takeUnretainedValue().sendStatus() }, Unmanaged.passUnretained(self).toOpaque())?.takeRetainedValue() { CFRunLoopAddSource(CFRunLoopGetMain(), src, .defaultMode) }
    }
    func sendStatus() {
        var m: [String: Any] = ["type": "status"]
        if let w = weather.current { m["weather"] = w }
        m["place"] = ["lat": weather.lat, "lon": weather.lon]
        let info = IOPSCopyPowerSourcesInfo().takeRetainedValue()
        for s in IOPSCopyPowerSourcesList(info).takeRetainedValue() as Array {
            if let d = IOPSGetPowerSourceDescription(info, s)?.takeUnretainedValue() as? [String: Any], d[kIOPSTypeKey] as? String == kIOPSInternalBatteryType,
               let c = d[kIOPSCurrentCapacityKey] as? Int, let x = d[kIOPSMaxCapacityKey] as? Int, x > 0 {
                m["battery"] = Int((Double(c) * 100 / Double(x)).rounded()); m["charging"] = d[kIOPSIsChargingKey] as? Bool ?? false
            }
        }
        send(m)
    }

    func powerAction(_ a: String) {
        switch a {
        case "lock":
            typealias Lock = @convention(c) () -> Int32
            if let h = dlopen("/System/Library/PrivateFrameworks/login.framework/Versions/Current/login", RTLD_LAZY), let s = dlsym(h, "SACLockScreenImmediate") { _ = unsafeBitCast(s, to: Lock.self)() }
            else { run("/usr/bin/pmset", ["displaysleepnow"]) { _, _ in } }
        case "sleep": run("/usr/bin/pmset", ["sleepnow"]) { _, _ in }
        // These bring up macOS's own "are you sure" window, so a stray click can't lose work.
        case "restart": script("tell application \"loginwindow\" to «event aevtrrst»")
        case "shutdown": script("tell application \"loginwindow\" to «event aevtrsdn»")
        default: break
        }
    }
    func script(_ s: String, _ done: ((String) -> Void)? = nil) {
        run("/usr/bin/osascript", ["-e", s]) { out, ok in
            if ok { done?(out) } else {
                let al = NSAlert(); al.messageText = "Ronin needs permission for that"
                al.informativeText = "Open System Settings, then Privacy & Security, then Automation, and switch on everything under Ronin."
                NSApp.activate(); al.runModal()
            }
        }
    }

    // Hides the Dock and menu bar, remembering how they were so it can be undone.
    var clean: Bool { UserDefaults.standard.object(forKey: "cleanBefore") != nil }
    @objc func toggleClean() {
        let d = UserDefaults.standard
        if let old = d.stringArray(forKey: "cleanBefore"), old.count == 2 {
            script("tell application \"System Events\" to tell dock preferences\nset autohide to \(old[0] == "true")\nset autohide menu bar to \(old[1] == "true")\nend tell") { _ in d.removeObject(forKey: "cleanBefore"); self.settle() }
        } else {
            script("tell application \"System Events\" to tell dock preferences\nset a to autohide\nset b to autohide menu bar\nset autohide to true\nset autohide menu bar to true\nreturn (a as text) & \",\" & (b as text)\nend tell") { o in
                let p = o.trimmingCharacters(in: .whitespacesAndNewlines).components(separatedBy: ","); if p.count == 2 { d.set(p, forKey: "cleanBefore") }; self.settle()
            }
        }
    }
    func settle() { for t in [0.5, 1.5, 3] { DispatchQueue.main.asyncAfter(deadline: .now() + t) { self.place() } } }

    @objc func sleep() { send(["type": "pause", "on": true]) }
    @objc func power() { DispatchQueue.main.async { self.send(["type": "power", "low": ProcessInfo.processInfo.isLowPowerModeEnabled]) } }
    @objc func activated(_ n: Notification) {
        if let a = n.userInfo?[NSWorkspace.applicationUserInfoKey] as? NSRunningApplication, a != .current { hidden.removeAll { $0 == a } }
    }

    func send(_ m: [String: Any]) {
        guard ready, let d = try? JSONSerialization.data(withJSONObject: m), let s = String(data: d, encoding: .utf8) else { return }
        web.evaluateJavaScript("ronin.receive(\(s)),0")
    }
    func sendAll(intro: Bool) {
        func url(_ a: AppItem) -> String {
            var c = URLComponents(string: "ronin://app/icon")!; c.queryItems = [URLQueryItem(name: "id", value: a.id)]; return c.string!
        }
        send(["type": "init", "intro": intro, "insets": insets(), "menu": store.menu, "games": store.games,
              "genres": Dictionary(store.games.map { ($0, store.genre($0)) }, uniquingKeysWith: { a, _ in a }),
              "apps": store.apps.map { ["id": $0.id, "name": $0.name, "icon": $0.isLink ? "" : url($0)] }])
    }
    func changed() {
        reload?.cancel(); let w = DispatchWorkItem { [weak self] in self?.sendAll(intro: false) }
        reload = w; DispatchQueue.main.asyncAfter(deadline: .now() + 0.3, execute: w)
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let b = m.body as? [String: Any], let t = b["type"] as? String else { return }
        switch t {
        case "ready": ready = true; sendAll(intro: test == nil); power(); visibility(); startExtras(); if test != nil { selfTest() }
        case "launch": if let id = b["id"] as? String { launch(id) }
        case "settings": openSettings()
        case "music": if let a = b["action"] as? String { music.act(a) }
        case "power": if let a = b["action"] as? String { powerAction(a) }
        case "log": NSLog("scene: %@", b["msg"] as? String ?? "")
        default: break
        }
    }
    func launch(_ id: String) {
        // Only things already in the list can be opened.
        guard let a = store.apps.first(where: { $0.id == id }) else { return }
        if a.isLink { if let u = URL(string: a.id) { NSWorkspace.shared.open(u) }; return }
        let conf = NSWorkspace.OpenConfiguration(); conf.activates = true
        NSWorkspace.shared.openApplication(at: URL(fileURLWithPath: a.id), configuration: conf) { _, err in
            if let err { DispatchQueue.main.async {
                let al = NSAlert(); al.messageText = "\(a.name) didn't open"; al.informativeText = err.localizedDescription; NSApp.activate(); al.runModal()
            } }
        }
    }

    // MARK: Menu bar and shortcut

    func statusItem() {
        status = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        let i = NSImage(size: NSSize(width: 18, height: 18), flipped: false) { _ in
            NSColor.black.setStroke(); NSColor.black.setFill()
            let p = NSBezierPath(); p.lineWidth = 1.7; p.lineCapStyle = .round
            p.move(to: NSPoint(x: 1.5, y: 14)); p.curve(to: NSPoint(x: 16.5, y: 14), controlPoint1: NSPoint(x: 6, y: 12.4), controlPoint2: NSPoint(x: 12, y: 12.4))
            p.move(to: NSPoint(x: 3.6, y: 10)); p.line(to: NSPoint(x: 14.4, y: 10))
            p.move(to: NSPoint(x: 5.4, y: 13)); p.line(to: NSPoint(x: 4.8, y: 2)); p.move(to: NSPoint(x: 12.6, y: 13)); p.line(to: NSPoint(x: 13.2, y: 2)); p.stroke(); return true
        }
        i.isTemplate = true; i.accessibilityDescription = "Ronin"; status.button?.image = i
        let m = NSMenu(); m.delegate = self; status.menu = m
    }
    func menuNeedsUpdate(_ m: NSMenu) {
        guard m === status.menu else { return }
        m.removeAllItems()
        func add(_ t: String, _ s: Selector, _ on: Bool? = nil, _ key: String = "", _ mod: NSEvent.ModifierFlags = []) {
            let i = NSMenuItem(title: t, action: s, keyEquivalent: key); i.keyEquivalentModifierMask = mod; i.target = self; if let on { i.state = on ? .on : .off }; m.addItem(i)
        }
        add("Go to Desktop", #selector(toggleDesktop), nil, " ", [.control, .option])
        add("Choose Apps and Town…", #selector(openSettings))
        add("Replay Intro", #selector(replay))
        let pv = NSMenuItem(title: "Preview a Look", action: nil, keyEquivalent: ""), sub = NSMenu()
        for (i, l) in looks.enumerated() {
            if l.0 == "-" { sub.addItem(.separator()); continue }
            let it = NSMenuItem(title: l.0, action: #selector(preview(_:)), keyEquivalent: ""); it.target = self; it.tag = i; it.state = i == previewing ? .on : .off; sub.addItem(it); if i == 0 { sub.addItem(.separator()) }
        }
        pv.submenu = sub; m.addItem(pv)
        m.addItem(.separator())
        add("Hide Dock and Menu Bar", #selector(toggleClean), clean)
        add("Show Files on Desktop", #selector(toggleFiles), showFiles)
        add("Open at Login", #selector(toggleLogin), SMAppService.mainApp.status == .enabled)
        m.addItem(.separator())
        add("Quit Ronin", #selector(quit))
    }
    // Each look pretends the sun, weather, month or the person's absence is different. The first is the real thing.
    var looks: [(String, [String: Any])] {
        func w(_ rain: Double = 0, _ snow: Double = 0, _ cloud: Double = 0.15, _ temp: Double = 14, _ thunder: Bool = false) -> [String: Any] { ["rain": rain, "snow": snow, "cloud": cloud, "temp": temp, "thunder": thunder] }
        return [("Live (Real Time and Weather)", [:]),
            ("Sunrise", ["sun": 1.5, "rising": true, "wx": w(0, 0, 0.25, 9)]), ("Daytime", ["sun": 32, "wx": w()]), ("Sunset", ["sun": 1.2, "wx": w(0, 0, 0.25)]), ("Dusk", ["sun": -5, "wx": w()]), ("Night", ["sun": -30, "wx": w()]),
            ("-", [:]),
            ("Rain", ["sun": 14, "wx": w(0.85, 0, 1, 11)]), ("Thunderstorm", ["sun": -20, "wx": w(1, 0, 1, 14, true)]), ("Snow", ["sun": 12, "wx": w(0, 0.8, 0.9, 0)]), ("Frost", ["sun": 13, "wx": w(0, 0, 0.1, -2)]), ("Heatwave", ["sun": 45, "month": 6, "wx": w(0, 0, 0, 32)]),
            ("-", [:]),
            ("Spring Blossom", ["sun": 12, "month": 3, "wx": w()]), ("Summer Fireflies", ["sun": -30, "month": 6, "phase": 180, "wx": w(0, 0, 0.1, 19)]), ("Autumn Leaves", ["sun": 4, "month": 9, "wx": w(0, 0, 0.2, 12)]),
            ("-", [:]),
            ("Ronin Sits by Lantern", ["sun": -30, "away": true, "wx": w()]), ("Ronin Sits in the Rain", ["sun": -30, "away": true, "wx": w(0.7, 0, 1, 11)])]
    }
    @objc func preview(_ i: NSMenuItem) {
        previewing = i.tag; let l = looks[i.tag]
        if i.tag == 0 { send(["type": "preview", "look": NSNull(), "label": ""]) }
        else { send(["type": "preview", "label": l.0, "look": l.1]); if !anyHidden() { toggleDesktop() } }
    }
    @objc func quit() { NSApp.terminate(nil) }
    @objc func replay() { if !anyHidden() { toggleDesktop() }; send(["type": "pause", "on": false]); send(["type": "intro"]) }
    @objc func toggleFiles() { showFiles.toggle() }
    @objc func toggleLogin() {
        do { if SMAppService.mainApp.status == .enabled { try SMAppService.mainApp.unregister() } else { try SMAppService.mainApp.register() } }
        catch { let a = NSAlert(); a.messageText = "Couldn't change Open at Login"; a.informativeText = error.localizedDescription; NSApp.activate(); a.runModal() }
    }
    func anyHidden() -> Bool { hidden.contains { !$0.isTerminated && $0.isHidden } }
    /// Tucks every window away, or brings back the ones it tucked away.
    @objc func toggleDesktop() {
        if anyHidden() { hidden.forEach { $0.unhide() }; hidden.first?.activate(); hidden = []; return }
        hidden = NSWorkspace.shared.runningApplications.filter { $0.activationPolicy == .regular && !$0.isHidden && $0 != .current && $0.bundleIdentifier != "com.apple.finder" }
        let front = NSWorkspace.shared.frontmostApplication
        hidden.sort { a, _ in a == front }
        hidden.forEach { $0.hide() }
        window.makeKey(); web.window?.makeFirstResponder(web)
    }
    func registerHotKey() {
        var spec = EventTypeSpec(eventClass: OSType(kEventClassKeyboard), eventKind: UInt32(kEventHotKeyPressed))
        InstallEventHandler(GetApplicationEventTarget(), { _, _, ctx in
            let d = Unmanaged<Delegate>.fromOpaque(ctx!).takeUnretainedValue(); DispatchQueue.main.async { d.toggleDesktop() }; return noErr
        }, 1, &spec, Unmanaged.passUnretained(self).toOpaque(), nil)
        RegisterEventHotKey(UInt32(kVK_Space), UInt32(controlKey | optionKey), EventHotKeyID(signature: 0x524F_4E4E, id: 1), GetApplicationEventTarget(), 0, &hotKey)
    }
    func editMenu() -> NSMenu {
        let main = NSMenu(), item = NSMenuItem(), e = NSMenu(title: "Edit"); main.addItem(item); item.submenu = e
        e.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x"); e.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        e.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v"); e.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        e.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        return main
    }
    @objc func openSettings() {
        store.scan()
        if settings == nil {
            let w = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 640, height: 700), styleMask: [.titled, .closable, .resizable], backing: .buffered, defer: false)
            w.title = "Apps and Town"; w.isReleasedWhenClosed = false; w.contentView = NSHostingView(rootView: SettingsView(store: store, weather: weather)); w.center(); settings = w
        }
        NSApp.activate(); settings?.makeKeyAndOrderFront(nil)
    }

    // MARK: Self-test

    func selfTest() {
        func shot(_ name: String, _ then: @escaping () -> Void) {
            web.takeSnapshot(with: nil) { img, _ in
                if let t = img?.tiffRepresentation, let r = NSBitmapImageRep(data: t) { try? r.representation(using: .jpeg, properties: [.compressionFactor: 0.8])?.write(to: URL(fileURLWithPath: self.test! + "/\(name).jpg")) }
                then()
            }
        }
        func after(_ s: Double, _ f: @escaping () -> Void) { DispatchQueue.main.asyncAfter(deadline: .now() + s, execute: f) }
        after(5) { print("STATUS", self.weather.lat, self.weather.lon, self.weather.current ?? [:]); fflush(stdout)
            self.web.evaluateJavaScript("document.querySelector('#wx').innerText+' | sun '+ronin.sunHeight(Date.now(),\(self.weather.lat),\(self.weather.lon)).h.toFixed(1)") { r, _ in print("SHOWN", r ?? ""); fflush(stdout) } }
        after(6) { self.web.evaluateJavaScript("ronin.pace()") { r, _ in print("PACE", r ?? ""); fflush(stdout) }; shot("home") { self.send(["type": "preview", "label": "Rain", "look": ["sun": 14, "rising": false, "wx": ["rain": 0.85, "snow": 0, "cloud": 1, "temp": 11, "thunder": false]]]); after(5) { shot("rain") {
            self.web.evaluateJavaScript("ronin.scroll(true),0"); after(1.5) { shot("apps") {
                // the sword's Easter egg: catch the screen mid-cut
                self.web.evaluateJavaScript("ronin.scroll(false),ronin.go('home'),ronin.receive({type:'preview',look:null}),String(ronin.duel.ready)+(ronin.duel.ready?(ronin.duel.seek(2.75),' started'):'')") { r, _ in print("DUEL", r ?? "none"); fflush(stdout) }
                after(0.3) { shot("duel") { after(9) { shot("duel2") {
                self.web.evaluateJavaScript("JSON.stringify(ronin.info())+ronin.bench()") { r, _ in
                    print("INFO", r ?? "none", "menu", self.store.menu.count, "games", self.store.games.count, "insets", self.insets()); fflush(stdout); NSApp.terminate(nil)
                } } } } } } } } } } }
    }
}

// MARK: - Music, weather, helpers

func run(_ path: String, _ args: [String], _ done: @escaping (String, Bool) -> Void) {
    let p = Process(), pipe = Pipe(); p.executableURL = URL(fileURLWithPath: path); p.arguments = args; p.standardOutput = pipe; p.standardError = FileHandle.nullDevice
    DispatchQueue.global().async {
        do { try p.run() } catch { DispatchQueue.main.async { done("", false) }; return }
        let d = pipe.fileHandleForReading.readDataToEndOfFile(); p.waitUntilExit()
        DispatchQueue.main.async { done(String(decoding: d, as: UTF8.self), p.terminationStatus == 0) }
    }
}

/// Follows Spotify or Apple Music. Both announce song changes themselves; the buttons need the person's permission.
final class Music {
    var onChange: (([String: Any]?) -> Void)?
    private let ids = ["Spotify": "com.spotify.client", "Music": "com.apple.Music"]
    private var app = "Spotify", track: [String: Any]?
    private func running(_ a: String) -> Bool { !NSRunningApplication.runningApplications(withBundleIdentifier: ids[a]!).isEmpty }
    func start() {
        let c = DistributedNotificationCenter.default()
        c.addObserver(self, selector: #selector(spotify(_:)), name: .init("com.spotify.client.PlaybackStateChanged"), object: nil, suspensionBehavior: .deliverImmediately)
        c.addObserver(self, selector: #selector(apple(_:)), name: .init("com.apple.Music.playerInfo"), object: nil, suspensionBehavior: .deliverImmediately)
        let w = NSWorkspace.shared.notificationCenter
        for n in [NSWorkspace.didLaunchApplicationNotification, NSWorkspace.didTerminateApplicationNotification] { w.addObserver(self, selector: #selector(apps), name: n, object: nil) }
        apps()
    }
    @objc private func apps() {
        if running(app), track != nil { return }
        track = nil
        guard let a = ["Spotify", "Music"].first(where: running) else { onChange?(nil); return }
        app = a; set(nil, nil, false)
        if UserDefaults.standard.bool(forKey: "musicAllowed") { read() }
    }
    private func set(_ n: String?, _ a: String?, _ p: Bool) { track = ["app": app, "name": n ?? "", "artist": a ?? "", "playing": p]; onChange?(track) }
    @objc private func spotify(_ n: Notification) { heard("Spotify", n) }
    @objc private func apple(_ n: Notification) { heard("Music", n) }
    private func heard(_ a: String, _ n: Notification) {
        let i = n.userInfo ?? [:], s = i["Player State"] as? String ?? ""
        if s == "Stopped" { if app == a { track = nil; DispatchQueue.main.asyncAfter(deadline: .now() + 1) { self.apps() } }; return }
        if a != app, s != "Playing" { return }
        app = a; set(i["Name"] as? String, i["Artist"] as? String, s == "Playing")
    }
    private func read() {
        let a = app
        run("/usr/bin/osascript", ["-e", "tell application \"\(a)\" to return (name of current track) & linefeed & (artist of current track) & linefeed & (player state as text)"]) { o, ok in
            let l = o.components(separatedBy: "\n"); if ok, a == self.app, l.count >= 3 { self.set(l[0], l[1], l[2] == "playing") }
        }
    }
    func act(_ a: String) {
        guard running(app), let cmd = ["toggle": "playpause", "next": "next track", "previous": "previous track"][a] else { return }
        run("/usr/bin/osascript", ["-e", "tell application \"\(app)\" to \(cmd)"]) { _, ok in
            if ok { UserDefaults.standard.set(true, forKey: "musicAllowed"); DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { self.read() } }
            else {
                UserDefaults.standard.set(false, forKey: "musicAllowed")
                let al = NSAlert(); al.messageText = "Ronin can't control \(self.app) yet"
                al.informativeText = "Open System Settings, then Privacy & Security, then Automation, and switch on \(self.app) under Ronin."; NSApp.activate(); al.runModal()
            }
        }
    }
}

/// Local weather from open-meteo.com (free, no account). It updates its readings every 15 minutes; we ask every 10.
final class Weather {
    var lat: Double
    var lon: Double
    init() {
        let saved = UserDefaults.standard.array(forKey: "coordinates") as? [Double] ?? []
        if saved.count == 2 { lat = saved[0]; lon = saved[1] } else { lat = 51.51; lon = -0.13 }
    }
    var now: [String: Any]?, at = Date.distantPast, onChange: (() -> Void)?
    static var placeName: String { UserDefaults.standard.string(forKey: "place") ?? "London" }
    /// Old readings are dropped rather than shown as if they were current.
    var current: [String: Any]? { Date().timeIntervalSince(at) < 5400 ? now : nil }
    /// Looks a town up and moves the weather and the sun there.
    func move(to name: String, _ done: @escaping (String?) -> Void) {
        var c = URLComponents(string: "https://geocoding-api.open-meteo.com/v1/search")!; c.queryItems = [URLQueryItem(name: "name", value: name), URLQueryItem(name: "count", value: "1")]
        URLSession.shared.dataTask(with: c.url!) { d, _, _ in DispatchQueue.main.async {
            guard let d, let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let r = (j["results"] as? [[String: Any]])?.first, let a = r["latitude"] as? Double, let o = r["longitude"] as? Double, let n = r["name"] as? String else { done(nil); return }
            let full = [n, r["admin2"] as? String ?? r["admin1"] as? String, r["country"] as? String].compactMap { $0 }.joined(separator: ", "), u = UserDefaults.standard
            self.lat = (a * 100).rounded() / 100; self.lon = (o * 100).rounded() / 100; u.set([self.lat, self.lon], forKey: "coordinates"); u.set(full, forKey: "place"); self.now = nil; self.load(); done(full)
        } }.resume()
    }
    func start() {
        load(); Timer.scheduledTimer(withTimeInterval: 600, repeats: true) { [weak self] _ in self?.load() }
        NSWorkspace.shared.notificationCenter.addObserver(forName: NSWorkspace.didWakeNotification, object: nil, queue: .main) { [weak self] _ in DispatchQueue.main.asyncAfter(deadline: .now() + 8) { self?.load() } }
    }
    private func load(_ tries: Int = 3) {
        let u = URL(string: "https://api.open-meteo.com/v1/forecast?latitude=\(lat)&longitude=\(lon)&current=temperature_2m,weather_code,cloud_cover,precipitation")!
        URLSession.shared.dataTask(with: u) { d, _, _ in
            DispatchQueue.main.async {
                guard let d, let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let c = j["current"] as? [String: Any],
                      let t = c["temperature_2m"] as? Double, let code = c["weather_code"] as? Int else {
                    if tries > 0 { DispatchQueue.main.asyncAfter(deadline: .now() + 30) { self.load(tries - 1) } }; return
                }
                let cloud = (c["cloud_cover"] as? Double ?? 0) / 100
                let wet = c["precipitation"] as? Double ?? 0
                var (text, rain, snow): (String, Double, Double) = switch code {
                case 0: ("Clear", 0, 0)
                case 1: ("Mostly clear", 0, 0)
                case 2: ("Partly cloudy", 0, 0)
                case 3: ("Cloudy", 0, 0)
                case 45, 48: ("Fog", 0, 0)
                case 51...57: ("Drizzle", 0.3, 0)
                case 61, 66, 80: ("Light rain", 0.45, 0)
                case 63, 81: ("Rain", 0.7, 0)
                case 65, 67, 82: ("Heavy rain", 1, 0)
                case 71, 77, 85: ("Light snow", 0, 0.45)
                case 73: ("Snow", 0, 0.7)
                case 75, 86: ("Heavy snow", 0, 1)
                case 95...99: ("Thunderstorm", 1, 0)
                default: ("", 0, 0)
                }
                if wet >= 0.1, rain == 0, snow == 0 { (text, rain) = ("Light rain", 0.45) }   // rain has been measured even if the summary missed it
                self.at = Date()
                self.now = ["temp": t, "thunder": code >= 95, "text": text, "rain": rain, "snow": snow, "cloud": max(cloud, rain > 0 || snow > 0 ? 0.8 : 0)]; self.onChange?()
            }
        }.resume()
    }
}

// MARK: - Settings

struct SettingsView: View {
    @ObservedObject var store: Store
    let weather: Weather
    @State private var place = ""
    @State private var placeNote = Weather.placeName
    @State private var find = ""
    @State private var name = ""
    @State private var link = ""
    private var shown: [AppItem] { find.isEmpty ? store.apps : store.apps.filter { $0.name.localizedCaseInsensitiveContains(find) } }
    private func setPlace() { let p = place.trimmingCharacters(in: .whitespaces); guard p.count > 1 else { return }; weather.move(to: p) { n in placeNote = n ?? "Couldn't find that place"; if n != nil { place = "" } } }
    private var validLink: Bool { guard let u = URL(string: link.trimmingCharacters(in: .whitespaces)), let s = u.scheme?.lowercased() else { return false }; return ["https", "http", "steam", "roblox", "minecraft"].contains(s) && !name.trimmingCharacters(in: .whitespaces).isEmpty }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Ticked apps appear down the left, up to eight. Everything else is in All apps.").foregroundStyle(.secondary)
            TextField("Find an app", text: $find).textFieldStyle(.roundedBorder)
            List(shown) { a in
                HStack(spacing: 12) {
                    if a.isLink { Image(systemName: "link").frame(width: 28, height: 28) }
                    else { Image(nsImage: NSWorkspace.shared.icon(forFile: a.id)).resizable().frame(width: 28, height: 28) }
                    Text(a.name).lineLimit(1)
                    Spacer()
                    Toggle("Menu", isOn: on(\.menu, a.id)).disabled(store.menu.count >= 8 && !store.menu.contains(a.id))
                    if a.isLink { Button("Remove") { store.menu.removeAll { $0 == a.id }; store.games.removeAll { $0 == a.id }; store.links.removeAll { $0.last == a.id } } }
                }.toggleStyle(.checkbox).padding(.vertical, 2)
            }
            Text("Weather and sunset for").font(.headline)
            HStack {
                TextField("Town", text: $place).frame(width: 190).onSubmit(setPlace)
                Button("Set", action: setPlace).disabled(place.trimmingCharacters(in: .whitespaces).count < 2)
                Text(placeNote).foregroundStyle(.secondary).lineLimit(1)
            }.textFieldStyle(.roundedBorder)
            Text("Add a website").font(.headline)
            HStack {
                TextField("Name", text: $name).frame(width: 150)
                TextField("https://…", text: $link)
                Button("Add") {
                    let u = link.trimmingCharacters(in: .whitespaces); store.links.removeAll { $0.last == u }
                    store.links.append([name.trimmingCharacters(in: .whitespaces), u]); if !store.menu.contains(u), store.menu.count < 8 { store.menu.append(u) }; name = ""; link = ""
                }.disabled(!validLink)
            }.textFieldStyle(.roundedBorder)
        }.padding(20).frame(minWidth: 600, minHeight: 460)
    }
    private func on(_ k: ReferenceWritableKeyPath<Store, [String]>, _ id: String) -> Binding<Bool> {
        Binding(get: { store[keyPath: k].contains(id) }, set: { v in if v { if !store[keyPath: k].contains(id) { store[keyPath: k].append(id) } } else { store[keyPath: k].removeAll { $0 == id } } })
    }
}

let app = NSApplication.shared
let delegate = Delegate()
app.delegate = delegate
app.setActivationPolicy(.accessory)
app.run()
