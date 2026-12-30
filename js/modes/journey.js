import { ERAS, CHAPTERS } from "../data/chapters.js";
import { PEOPLE } from "../data/people.js";
import { BOOKS } from "../data/books.js";
import { recordActivity, saveState } from "../storage.js";

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function shuffleOptions(item) {
  const mapped = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer }));
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }
  return mapped;
}

function renderStars(count) {
  return [1, 2, 3].map((i) => `<span class="${i <= count ? "earned" : ""}" aria-hidden="true">★</span>`).join("");
}

export function renderJourney(container, ctx) {
  const { state, openChapter, openInstallGuide, dismissInstall, sound } = ctx;
  const completedCount = Object.keys(state.chapters).length;
  const totalChapters = CHAPTERS.length;
  const pct = Math.round((completedCount / totalChapters) * 100);
  const nextChapter = CHAPTERS.find((c) => !state.chapters[c.id]) || CHAPTERS[0];
  const totalStars = Object.values(state.chapters).reduce((sum, c) => sum + (c.stars || 0), 0);

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const showInstallBanner = !isStandalone && !state.installDismissed;

  let html = `
    <section class="hero-card">
      <img src="./assets/hero-banner.jpg" alt="Sunlit ancient hills leading to a distant city" />
      <div class="hero-scrim"></div>
      <div class="hero-content">
        <div class="hero-eyebrow">${completedCount === 0 ? "Genesis to Revelation" : `Chapter ${nextChapter.num} · ${escapeHtml(nextChapter.ref)}`}</div>
        <h1 class="hero-title">${completedCount === 0 ? "Walk Through the Bible" : escapeHtml(nextChapter.title)}</h1>
        <p class="hero-desc">${completedCount === 0 ? "Discover 30 stories, 30 iconic people, and all 66 books—turning Scripture into timeless daily wisdom." : "Continue your journey through Scripture, earn stars, and unlock wisdom for today."}</p>
        <div class="hero-actions">
          <button id="hero-play-btn" class="btn btn-gold" type="button">
            ${completedCount === 0 ? "Begin Chapter 1" : completedCount === totalChapters ? "Replay Chapter 1" : `Play Chapter ${nextChapter.num}`}
            <span aria-hidden="true">→</span>
          </button>
          <button id="hero-daily-btn" class="btn btn-soft" type="button">Daily Quest</button>
        </div>
      </div>
    </section>

    <section class="progress-card" aria-label="Journey progress">
      <div class="progress-row">
        <span class="progress-label">Story Journey</span>
        <span class="progress-value">${completedCount}/${totalChapters} chapters · ${totalStars}/${totalChapters * 3} ★</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${pct}%"></div>
      </div>
    </section>
  `;

  if (showInstallBanner) {
    html += `
      <aside class="install-banner">
        <div class="install-banner-text">
          <strong>Test free on your iPhone</strong>
          Install to Home Screen in Safari—no subscription needed.
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          <button id="banner-install-btn" class="btn btn-primary btn-sm" type="button">How</button>
          <button id="banner-dismiss-btn" class="icon-btn" type="button" aria-label="Dismiss install hint" style="width:30px;height:30px;font-size:15px">×</button>
        </div>
      </aside>
    `;
  }

  for (const era of ERAS) {
    const eraChapters = CHAPTERS.filter((c) => c.eraId === era.id);
    const eraDone = eraChapters.filter((c) => state.chapters[c.id]).length;
    html += `
      <article class="era-block">
        <div class="era-header ${era.art ? "has-art" : ""}">
          ${era.art ? `<img src="${era.art}" alt="" class="era-art" loading="lazy" /><div class="era-art-scrim"></div>` : ""}
          <div class="era-info">
            <div class="era-range">${escapeHtml(era.range)}</div>
            <h2 class="era-title">${escapeHtml(era.title)}</h2>
          </div>
          <span class="era-badge">${eraDone}/${eraChapters.length}</span>
        </div>
        <div class="chapter-list">
          ${eraChapters.map((ch) => {
            const done = state.chapters[ch.id];
            const isNext = ch.id === nextChapter.id && !done;
            return `
              <button class="chapter-row ${done ? "completed" : ""} ${isNext ? "next-up" : ""}" data-chapter="${ch.id}" type="button">
                <div class="chapter-num">${done ? "✓" : ch.num}</div>
                <div class="chapter-meta">
                  <div class="chapter-title">${escapeHtml(ch.title)}</div>
                  <div class="chapter-ref">${escapeHtml(ch.ref)}</div>
                </div>
                <div class="chapter-stars" aria-label="${done ? done.stars : 0} out of 3 stars">
                  ${renderStars(done ? done.stars : 0)}
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </article>
    `;
  }

  container.innerHTML = html;

  container.querySelector("#hero-play-btn")?.addEventListener("click", () => {
    sound.tap();
    openChapter(nextChapter.id);
  });
  container.querySelector("#hero-daily-btn")?.addEventListener("click", () => {
    sound.tap();
    ctx.startDailyQuest();
  });
  container.querySelector("#banner-install-btn")?.addEventListener("click", () => {
    sound.tap();
    openInstallGuide();
  });
  container.querySelector("#banner-dismiss-btn")?.addEventListener("click", () => {
    sound.tap();
    dismissInstall();
  });
  container.querySelectorAll("[data-chapter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      openChapter(btn.dataset.chapter);
    });
  });
}

export function playChapterOverlay(chapterId, ctx) {
  const { state, openSheet, closeSheet, sound, confetti, toast, onStateChange } = ctx;
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return;

  let phase = "story"; // story -> challenge -> reward
  let idx = 0;
  let results = [];
  let answered = false;
  let currentShuffled = [];

  function drawStory() {
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Chapter ${ch.num} of ${CHAPTERS.length}</span>
        <button class="sheet-close" id="ch-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="story-title">${escapeHtml(ch.title)}</h2>
      <div class="story-ref">${escapeHtml(ch.ref)}</div>
      <div class="story-body">${escapeHtml(ch.story)}</div>
      <blockquote class="verse-quote">
        “${escapeHtml(ch.verse)}”
        <cite>— ${escapeHtml(ch.verseRef)}</cite>
      </blockquote>
      <div class="lesson-box">
        <div class="lesson-label">Key Lesson to Carry</div>
        <p class="lesson-text">${escapeHtml(ch.lesson)}</p>
      </div>
      <button id="ch-start-quiz" class="btn btn-gold btn-full" type="button">Play Chapter Challenge (${ch.challenges.length} rounds) →</button>
    `);
    document.getElementById("ch-close")?.addEventListener("click", closeSheet);
    document.getElementById("ch-start-quiz")?.addEventListener("click", () => {
      sound.tap();
      phase = "challenge";
      idx = 0;
      results = [];
      answered = false;
      currentShuffled = shuffleOptions(ch.challenges[0]);
      drawChallenge();
    });
  }

  function drawChallenge() {
    const q = ch.challenges[idx];
    const letters = ["A", "B", "C", "D"];
    const tagMap = { quiz: "Story Check", verse: "Complete the Verse", wisdom: "Wisdom Choice" };
    openSheet(`
      <div class="sheet-topbar">
        <div class="q-dots" aria-label="Question ${idx + 1} of ${ch.challenges.length}">
          ${ch.challenges.map((_, i) => {
            const cls = i < results.length ? (results[i] ? "done" : "wrong") : i === idx ? "active" : "";
            return `<span class="q-dot ${cls}"></span>`;
          }).join("")}
        </div>
        <span class="sheet-kicker">${tagMap[q.type] || "Challenge"}</span>
        <button class="sheet-close" id="ch-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="question-prompt">${escapeHtml(q.prompt)}</h2>
      <div class="option-list" id="opt-list">
        ${currentShuffled.map((opt, i) => `
          <button class="option-btn" data-idx="${i}" type="button">
            <span class="option-letter">${letters[i]}</span>
            <span>${escapeHtml(opt.text)}</span>
          </button>
        `).join("")}
      </div>
      <div id="feedback-slot"></div>
      <button id="ch-next-btn" class="btn btn-primary btn-full hidden" type="button">
        ${idx + 1 < ch.challenges.length ? "Next Question →" : "Finish Chapter ★"}
      </button>
    `);

    document.getElementById("ch-close")?.addEventListener("click", closeSheet);
    document.querySelectorAll("#opt-list .option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = currentShuffled[chosen].isCorrect;
        results.push(isCorrect);
        state.totalAnswered += 1;
        if (isCorrect) state.totalCorrect += 1;

        document.querySelectorAll("#opt-list .option-btn").forEach((b, bi) => {
          b.disabled = true;
          if (currentShuffled[bi].isCorrect) b.classList.add("correct");
          else if (bi === chosen && !isCorrect) b.classList.add("wrong");
        });

        const slot = document.getElementById("feedback-slot");
        if (isCorrect) {
          sound.correct();
          slot.innerHTML = `<div class="feedback-card correct"><strong>Well done!</strong>${escapeHtml(q.explain)}</div>`;
        } else {
          sound.wrong();
          slot.innerHTML = `<div class="feedback-card wrong"><strong>Good try — let's learn!</strong>${escapeHtml(q.explain)}</div>`;
        }
        document.getElementById("ch-next-btn")?.classList.remove("hidden");
      });
    });

    document.getElementById("ch-next-btn")?.addEventListener("click", () => {
      sound.tap();
      if (idx + 1 < ch.challenges.length) {
        idx += 1;
        answered = false;
        currentShuffled = shuffleOptions(ch.challenges[idx]);
        drawChallenge();
      } else {
        drawReward();
      }
    });
  }

  function drawReward() {
    const score = results.filter(Boolean).length;
    const stars = score === ch.challenges.length ? 3 : score >= 2 ? 2 : 1;
    const prev = state.chapters[ch.id];
    const xpGain = prev ? (stars > prev.stars ? (stars - prev.stars) * 20 : 15) : 35 + stars * 15;

    state.chapters[ch.id] = {
      stars: Math.max(prev?.stars || 0, stars),
      completedAt: new Date().toISOString(),
    };

    let newlyUnlockedPerson = null;
    if (ch.unlockPerson && !state.unlockedPeople.includes(ch.unlockPerson)) {
      state.unlockedPeople.push(ch.unlockPerson);
      newlyUnlockedPerson = PEOPLE.find((p) => p.id === ch.unlockPerson) || null;
    }

    let newlySealedBook = null;
    if (ch.bookId && !state.masteredBooks.includes(ch.bookId) && stars >= 2) {
      state.masteredBooks.push(ch.bookId);
      newlySealedBook = BOOKS.find((b) => b.id === ch.bookId) || null;
    }

    recordActivity(state, xpGain);
    saveState(state);
    sound.complete();
    confetti();
    onStateChange();

    const nextCh = CHAPTERS.find((c) => c.num === ch.num + 1);
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Chapter Complete</span>
        <button class="sheet-close" id="ch-close" type="button" aria-label="Close">×</button>
      </div>
      <div class="reward-screen">
        <h2 id="overlay-title" class="story-title">${stars === 3 ? "Mastered!" : stars === 2 ? "Great Journey!" : "Chapter Read!"}</h2>
        <div class="reward-stars">${[1, 2, 3].map((i) => `<span class="${i <= stars ? "earned" : ""}" style="animation-delay:${i * 90}ms">★</span>`).join("")}</div>
        <div class="reward-xp">+${xpGain} Wisdom XP · ${score}/${ch.challenges.length} Correct</div>
      </div>
      ${newlyUnlockedPerson ? `
        <div class="progress-card" style="background:var(--gold-soft);border-color:rgba(184,132,36,0.3);margin-bottom:12px">
          <div class="lesson-label" style="color:#8c6010">Character Card Unlocked</div>
          <div style="font-family:var(--font-display);font-weight:700;font-size:16px">${escapeHtml(newlyUnlockedPerson.name)} — ${escapeHtml(newlyUnlockedPerson.role)}</div>
        </div>
      ` : ""}
      ${newlySealedBook ? `
        <div class="progress-card" style="background:var(--lapis-soft);border-color:rgba(30,63,94,0.2);margin-bottom:12px">
          <div class="lesson-label" style="color:var(--lapis)">Book Seal Earned</div>
          <div style="font-family:var(--font-display);font-weight:700;font-size:16px">Book #${newlySealedBook.num}: ${escapeHtml(newlySealedBook.name)}</div>
        </div>
      ` : ""}
      <div class="lesson-box">
        <div class="lesson-label">Takeaway for Today</div>
        <p class="lesson-text">${escapeHtml(ch.lesson)}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${nextCh ? `<button id="ch-go-next" class="btn btn-gold btn-full" type="button">Next: ${escapeHtml(nextCh.title)} →</button>` : ""}
        <button id="ch-done-btn" class="btn btn-secondary btn-full" type="button">Back to Journey</button>
      </div>
    `);

    document.getElementById("ch-close")?.addEventListener("click", closeSheet);
    document.getElementById("ch-done-btn")?.addEventListener("click", () => {
      sound.tap();
      closeSheet();
    });
    document.getElementById("ch-go-next")?.addEventListener("click", () => {
      sound.tap();
      if (nextCh) {
        toast(`Starting Chapter ${nextCh.num}`);
        playChapterOverlay(nextCh.id, ctx);
      }
    });
  }

  drawStory();
}
