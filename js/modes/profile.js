import { CHAPTERS } from "../data/chapters.js";
import { PEOPLE } from "../data/people.js";
import { getRank, resetState, saveState } from "../storage.js";

export function renderProfile(container, ctx) {
  const { state, sound, openInstallGuide, toast, onReset } = ctx;
  const { current, next, progress } = getRank(state.xp);
  const completedCh = Object.keys(state.chapters).length;
  const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;

  container.innerHTML = `
    <h1 class="page-title">Your Journey</h1>
    <p class="page-subtitle">Track wisdom earned across Genesis to Revelation.</p>

    <section class="rank-card">
      <div class="rank-emblem">${current.emblem}</div>
      <h2 class="rank-title">${current.name}</h2>
      <p class="rank-sub">${state.xp} Wisdom XP${next ? ` · ${next.minXp - state.xp} XP to ${next.name}` : " · Highest Rank Reached!"}</p>
      <div class="progress-track" style="background:rgba(255,255,255,0.18)">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
    </section>

    <div class="stats-trio">
      <div class="stat-tile">
        <div class="stat-tile-num">${completedCh}/${CHAPTERS.length}</div>
        <div class="stat-tile-label">Chapters</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-num">${state.masteredBooks.length}/66</div>
        <div class="stat-tile-label">Books Sealed</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-num">${state.totalAnswered > 0 ? `${acc}%` : "—"}</div>
        <div class="stat-tile-label">Accuracy</div>
      </div>
    </div>

    <div class="setting-card">
      <div class="setting-row">
        <div>
          <div class="setting-title">People Unlocked</div>
          <div class="setting-desc">${state.unlockedPeople.length} of ${PEOPLE.length} cards collected</div>
        </div>
        <span style="font-weight:700;color:var(--gold)">${Math.round((state.unlockedPeople.length / PEOPLE.length) * 100)}%</span>
      </div>
      <div class="setting-row">
        <div>
          <div class="setting-title">Daily Streak</div>
          <div class="setting-desc">Play once a day to keep your flame burning</div>
        </div>
        <span style="font-weight:700;color:var(--crimson)">${state.streak} day${state.streak === 1 ? "" : "s"}</span>
      </div>
      <div class="setting-row">
        <div>
          <div class="setting-title">Sound Effects</div>
          <div class="setting-desc">Soft offline harp chimes on answers</div>
        </div>
        <button id="prof-sound-btn" class="btn btn-secondary btn-sm" type="button">${state.sound ? "On" : "Off"}</button>
      </div>
    </div>

    <div class="setting-card">
      <div class="setting-row">
        <div>
          <div class="setting-title">Install Free on iPhone / iPad</div>
          <div class="setting-desc">Run full-screen offline with zero Apple subscription</div>
        </div>
        <button id="prof-install-btn" class="btn btn-primary btn-sm" type="button">Guide</button>
      </div>
      <div class="setting-row">
        <div>
          <div class="setting-title">Reset Progress</div>
          <div class="setting-desc">Clear saved stars, XP, and book seals</div>
        </div>
        <button id="prof-reset-btn" class="btn btn-danger btn-sm" type="button">Reset</button>
      </div>
    </div>

    <p style="text-align:center;font-size:11.5px;color:var(--ink-muted);margin-top:16px">
      Chronicle · Genesis to Revelation · Built as an offline-capable free iOS app (PWA).
    </p>
  `;

  container.querySelector("#prof-sound-btn")?.addEventListener("click", () => {
    state.sound = !state.sound;
    saveState(state);
    ctx.syncHeader();
    if (state.sound) sound.tap();
    renderProfile(container, ctx);
  });

  container.querySelector("#prof-install-btn")?.addEventListener("click", () => {
    sound.tap();
    openInstallGuide();
  });

  let armedReset = false;
  const resetBtn = container.querySelector("#prof-reset-btn");
  resetBtn?.addEventListener("click", () => {
    if (!armedReset) {
      armedReset = true;
      resetBtn.textContent = "Tap again";
      setTimeout(() => {
        armedReset = false;
        if (resetBtn) resetBtn.textContent = "Reset";
      }, 3500);
      return;
    }
    const fresh = resetState();
    toast("Progress reset");
    onReset(fresh);
  });
}

export function showInstallGuideSheet(ctx) {
  const { openSheet, closeSheet } = ctx;
  openSheet(`
    <div class="sheet-topbar">
      <span class="sheet-kicker">Free iOS Install · \$0 Subscription</span>
      <button class="sheet-close" id="inst-close" type="button" aria-label="Close">×</button>
    </div>
    <h2 id="overlay-title" class="story-title">Run Chronicle on Your iPhone</h2>
    <p class="page-subtitle">No \$99/year Apple Developer account or paid subscription needed. Install directly from Safari in 15 seconds:</p>

    <div class="step-row">
      <div class="step-num">1</div>
      <div class="step-body">
        <strong>Open in Safari on iPhone or iPad</strong>
        <p>Use Apple's built-in Safari browser to visit this app's free GitHub Pages link.</p>
      </div>
    </div>
    <div class="step-row">
      <div class="step-num">2</div>
      <div class="step-body">
        <strong>Tap the Share button</strong>
        <p>Look for the square icon with an upward arrow at the bottom of Safari.</p>
      </div>
    </div>
    <div class="step-row">
      <div class="step-num">3</div>
      <div class="step-body">
        <strong>Tap “Add to Home Screen”</strong>
        <p>Confirm “Add.” Chronicle appears right alongside your apps, opens full-screen without Safari bars, saves your progress, and works offline!</p>
      </div>
    </div>

    <div class="lesson-box" style="background:var(--lapis-soft);margin-top:12px">
      <div class="lesson-label" style="color:var(--lapis)">Want a Native Xcode Project Too?</div>
      <p class="lesson-text" style="color:var(--lapis)">The GitHub repo also includes an <code>ios/Chronicle/</code> SwiftUI wrapper you can build on any Mac with a free Apple ID (personal signing team) for zero cost.</p>
    </div>

    <button id="inst-done" class="btn btn-gold btn-full" type="button">Got It!</button>
  `);
  document.getElementById("inst-close")?.addEventListener("click", closeSheet);
  document.getElementById("inst-done")?.addEventListener("click", closeSheet);
}
