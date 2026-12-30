import SwiftUI
import WebKit

/// Hosts the bundled Chronicle web app (or live GitHub Pages URL) natively on iPhone/iPad.
/// Can be built and run directly on a physical iOS device with a FREE Apple ID in Xcode
/// (no $99/year paid Apple Developer subscription required).
struct ContentView: UIViewRepresentable {
    /// Set to your GitHub Pages URL for always-fresh updates, or keep nil to load bundled web files.
    private let remoteURL: URL? = URL(string: "https://Mikphills.github.io/chronicle-bible-game/")

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.websiteDataStore = .default()

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.scrollView.bounces = false
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 250/255, green: 245/255, blue: 235/255, alpha: 1.0)

        if let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") {
            webView.loadFileURL(indexURL, allowingReadAccessTo: indexURL.deletingLastPathComponent())
        } else if let remoteURL = remoteURL {
            webView.load(URLRequest(url: remoteURL))
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
