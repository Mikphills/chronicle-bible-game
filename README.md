# Chronicle — Genesis to Revelation

An interactive Bible story, character, timeline, and wisdom game covering **all 66 books from Genesis to Revelation** — designed to run right on your **iPhone or iPad for \$0** (no paid Apple Developer account or monthly subscription required).

---

## Run on Your iPhone for Free (No Subscription!)

### Option 1: Install as a Full-Screen iOS App via Safari *(Fastest — \$0, No Computer Needed)*
1. Open the live GitHub Pages link on your iPhone or iPad using **Safari**:
   **https://mikphills.github.io/chronicle-bible-game/**
2. Tap the **Share** button (square with an upward arrow).
3. Tap **Add to Home Screen** → **Add**.
4. Launch **Chronicle** from your Home Screen! It opens full-screen without Safari bars, includes custom artwork, plays soft offline sound effects, saves your progress automatically, and works even **offline**.

### Option 2: Direct Download via GitHub Action & Releases
Every push (or manual click of **Actions → Build & Release Chronicle → Run workflow**) builds and publishes downloadable files in the cloud sandbox:
- **Latest Release page:** https://github.com/Mikphills/chronicle-bible-game/releases/tag/latest
- **Offline iOS package (`Chronicle-iOS-unsigned.ipa`):** Built on GitHub's `macos-latest` runner with all game files & icon bundled inside. Install on iPhone with a **free Apple ID** (no \$99/yr subscription) using **AltStore**, **SideStore**, or **Sideloadly**.
- **Offline Web App bundle (`chronicle-bible-game-pwa.zip`):** Ready to run anywhere offline.
- Or clone directly:
  ```bash
  git clone https://github.com/Mikphills/chronicle-bible-game.git
  ```

### Option 3: Build a Native iOS App with a Free Apple ID *(Mac + Xcode, \$0)*
Apple lets you sideload your own apps directly to your iPhone using a **free personal Apple ID** (no \$99/year subscription required; personal certificates renew every 7 days):
1. On a Mac, open **Xcode** → **Create a New Project** → **iOS App (SwiftUI)**.
2. Copy the three files from `ios/Chronicle/` (`ChronicleApp.swift`, `ContentView.swift`, `Info.plist`) into the project (and optionally add the root web files as a folder reference named `web` for 100% bundled offline play).
3. Under **Signing & Capabilities**, select your **free Personal Team** (just your normal Apple ID).
4. Plug in your iPhone, press **Run (▶)**, then trust your developer profile under **Settings → General → VPN & Device Management**.

---

## What's Inside the Game

- **Story Journey (10 Eras · 30 Chapters · 90 Challenges):** Play chronologically from *Creation & Noah* through *Exodus*, *Judges*, *David & Elijah*, *Esther & Job*, *Psalms & Proverbs*, *Isaiah, Daniel & Jonah*, *The Life of Jesus*, *Acts*, and *Revelation*. Every chapter includes a story retelling, key verse, life lesson, and 3 interactive challenge rounds (Story Check, Verse Completion, Wisdom Choice).
- **66-Book Codex:** Browse, search, and filter every single book from Genesis (#1) to Revelation (#66), complete with summary, key people, theme, verse, lesson, and a mastery quiz to earn each book's green seal.
- **People of Faith (30 Collectible Cards):** Meet Noah, Abraham, Sarah, Joseph, Moses, Miriam, Rahab, Deborah, Gideon, Ruth, Hannah, Samuel, David, Solomon, Elijah, Esther, Nehemiah, Job, Daniel, Jonah, Mary, John the Baptist, Peter, Mary Magdalene, Barnabas, Lydia, Paul, Timothy, and John.
- **5 Interactive Game Modes:**
  1. **Story Journey** (campaign with 1–3 stars per chapter)
  2. **Daily Wisdom Quest** (5 mixed questions for your daily streak)
  3. **Timeline Builder** (10 rounds ordering Bible events & books chronologically)
  4. **Who Am I?** (progressive 3-clue character guessing game)
  5. **66-Book Seal Rush** (rapid canon mastery quiz)
- **Native-Style iOS Craft:** Warm illuminated-manuscript design, custom watercolor artwork, iOS safe-area support, synthesized offline Web Audio harp/chime sound effects, confetti celebrations, and persistent progress (`localStorage`).

---

## Project Structure

```text
├── index.html                  # iOS-ready PWA shell
├── manifest.webmanifest        # Home Screen app metadata & icons
├── sw.js                       # Offline-first service worker
├── css/styles.css              # Illuminated parchment design system
├── js/
│   ├── app.js                  # State, tab router, sheets, confetti
│   ├── audio.js                # Offline Web Audio chimes
│   ├── storage.js              # Progress, streaks, and Wisdom ranks
│   ├── data/                   # books.js (66), chapters.js (30), people.js (30), timeline.js (10)
│   └── modes/                  # journey.js, games.js, codex.js, profile.js
├── assets/                     # Generated watercolor banners & app icons
├── ios/Chronicle/              # SwiftUI WKWebView wrapper for free Xcode testing
└── .github/workflows/          # Automatic GitHub Pages deployment
```
