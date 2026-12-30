import { loadState, saveState } from "./storage.js";
import { createSound } from "./audio.js";
import { renderJourney, playChapterOverlay } from "./modes/journey.js";
import { renderGames, startDailyQuest } from "./modes/games.js";
import { renderPeople, renderBooks } from "./modes/codex.js";
import { renderProfile, showInstallGuideSheet } from "./modes/profile.js";

let state = loadState();
let currentTab = "journey";

const sound = createSound(() => state.sound);

const mainView = document.getElementById("main-view");
const overlay = document.getElementById("overlay");
const overlayContent = document.getElementById("overlay-content");
const overlayBackdrop = document.getElementById("overlay-backdrop");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
}

// Gentle gold & parchment celebration burst
function confetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx2 = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  const colors = ["#d4a13c", "#1e3f5e", "#3d6346", "#9a372a", "#f2d68a"];
  const pieces = Array.from({ length: 46 }, () => ({
    x: w * (0.25 + Math.random() * 0.5),
    y: h * 0.35,
    vx: (Math.random() - 0.5) * 9,
    vy: -6 - Math.random() * 7,
    size: 5 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 70 + Math.random() * 25,
  }));

  let frame = 0;
  function tick() {
    ctx2.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of pieces) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vr;
      p.life -= 1;
      ctx2.save();
      ctx2.globalAlpha = Math.max(0, Math.min(1, p.life / 35));
      ctx2.translate(p.x, p.y);
      ctx2.rotate(p.rot);
      ctx2.fillStyle = p.color;
      ctx2.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx2.restore();
    }
    frame++;
    if (alive && frame < 130) requestAnimationFrame(tick);
    else ctx2.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(tick);
}

function syncHeader() {
  document.getElementById("header-streak").textContent = String(state.streak);
  document.getElementById("header-xp").textContent = String(state.xp);
  document.getElementById("sound-icon-on").classList.toggle("hidden", !state.sound);
  document.getElementById("sound-icon-off").classList.toggle("hidden", state.sound);
}

function openSheet(html) {
  overlayContent.innerHTML = html;
  overlay.classList.remove("hidden");
  overlayContent.scrollTop = 0;
}

function closeSheet() {
  overlay.classList.add("hidden");
  overlayContent.innerHTML = "";
}

function makeCtx() {
  return {
    state,
    sound,
    toast,
    confetti,
    openSheet,
    closeSheet,
    syncHeader,
    onStateChange: () => {
      syncHeader();
      renderCurrentTab(false);
    },
    openChapter: (id) => playChapterOverlay(id, makeCtx()),
    startDailyQuest: () => startDailyQuest(makeCtx()),
    openInstallGuide: () => showInstallGuideSheet(makeCtx()),
    dismissInstall: () => {
      state.installDismissed = true;
      saveState(state);
      renderCurrentTab(false);
    },
    onReset: (fresh) => {
      state = fresh;
      syncHeader();
      renderCurrentTab(true);
    },
  };
}

function renderCurrentTab(animate = true) {
  document.querySelectorAll(".tab-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === currentTab);
  });

  if (animate) {
    mainView.classList.remove("view-enter");
    void mainView.offsetWidth;
    mainView.classList.add("view-enter");
    mainView.scrollTop = 0;
  }

  const ctx = makeCtx();
  if (currentTab === "journey") renderJourney(mainView, ctx);
  else if (currentTab === "games") renderGames(mainView, ctx);
  else if (currentTab === "people") renderPeople(mainView, ctx);
  else if (currentTab === "books") renderBooks(mainView, ctx);
  else if (currentTab === "profile") renderProfile(mainView, ctx);
}

// Wire navigation & controls
document.querySelectorAll(".tab-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.dataset.tab;
    if (next === currentTab) {
      mainView.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    sound.tap();
    currentTab = next;
    renderCurrentTab(true);
  });
});

document.getElementById("brand-btn")?.addEventListener("click", () => {
  sound.tap();
  currentTab = "journey";
  renderCurrentTab(true);
});

document.getElementById("streak-pill")?.addEventListener("click", () => {
  sound.tap();
  toast(state.streak > 0 ? `${state.streak}-day Bible reading streak!` : "Complete a story or Daily Quest to start a streak!");
});

document.getElementById("xp-pill")?.addEventListener("click", () => {
  sound.tap();
  currentTab = "profile";
  renderCurrentTab(true);
});

document.getElementById("sound-toggle")?.addEventListener("click", () => {
  state.sound = !state.sound;
  saveState(state);
  syncHeader();
  if (state.sound) sound.tap();
  toast(state.sound ? "Sound on" : "Sound muted");
});

overlayBackdrop?.addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !overlay.classList.contains("hidden")) closeSheet();
});

// Boot
syncHeader();
renderCurrentTab(true);

// Register offline-first Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
