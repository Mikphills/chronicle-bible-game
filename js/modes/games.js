import { BOOKS } from "../data/books.js";
import { PEOPLE } from "../data/people.js";
import { TIMELINE_ROUNDS } from "../data/timeline.js";
import { CHAPTERS } from "../data/chapters.js";
import { shuffleOptions } from "./journey.js";
import { recordActivity, saveState, todayKey } from "../storage.js";

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function renderGames(container, ctx) {
  const { state, sound } = ctx;
  const dailyDone = state.dailyDoneDate === todayKey();
  const tlDone = state.completedTimelines.length;

  container.innerHTML = `
    <h1 class="page-title">Bible Games</h1>
    <p class="page-subtitle">Sharpen your memory, order history, and unlock people of faith across all 66 books.</p>

    <div class="game-grid">
      <button class="game-card" id="mode-daily" type="button">
        <div class="game-icon gold">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        </div>
        <div class="game-info">
          <h2 class="game-title">Daily Wisdom Quest</h2>
          <p class="game-desc">5 mixed story, verse & life-lesson questions from Genesis to Revelation.</p>
          <span class="game-tag">${dailyDone ? "✓ Completed today · Play again" : "+60 XP Bonus today"}</span>
        </div>
      </button>

      <button class="game-card" id="mode-timeline" type="button">
        <div class="game-icon lapis">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1.5"/><circle cx="4" cy="12" r="1.5"/><circle cx="4" cy="18" r="1.5"/></svg>
        </div>
        <div class="game-info">
          <h2 class="game-title">Timeline Builder</h2>
          <p class="game-desc">Arrange Bible events and books into true chronological order.</p>
          <span class="game-tag">${tlDone}/${TIMELINE_ROUNDS.length} rounds cleared</span>
        </div>
      </button>

      <button class="game-card" id="mode-whoami" type="button">
        <div class="game-icon crimson">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
        </div>
        <div class="game-info">
          <h2 class="game-title">Who Am I?</h2>
          <p class="game-desc">Read progressive Scripture clues to guess iconic people and unlock their cards.</p>
          <span class="game-tag">${state.unlockedPeople.length}/${PEOPLE.length} people unlocked</span>
        </div>
      </button>

      <button class="game-card" id="mode-books-quiz" type="button">
        <div class="game-icon olive">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        </div>
        <div class="game-info">
          <h2 class="game-title">66-Book Seal Rush</h2>
          <p class="game-desc">Quick 5-book quiz drawn from all Old & New Testament books to earn seals.</p>
          <span class="game-tag">${state.masteredBooks.length}/66 book seals earned</span>
        </div>
      </button>
    </div>

    <div class="section-heading">
      <h2>Timeline Rounds</h2>
      <span class="section-meta">${tlDone}/${TIMELINE_ROUNDS.length}</span>
    </div>
    <div class="era-block">
      <div class="chapter-list" style="padding:8px 10px">
        ${TIMELINE_ROUNDS.map((r, i) => {
          const done = state.completedTimelines.includes(r.id);
          return `
            <button class="chapter-row ${done ? "completed" : ""}" data-tl="${r.id}" type="button">
              <div class="chapter-num">${done ? "✓" : i + 1}</div>
              <div class="chapter-meta">
                <div class="chapter-title">${escapeHtml(r.title)}</div>
                <div class="chapter-ref">${escapeHtml(r.era)} · ${r.events.length} events</div>
              </div>
              <span style="color:var(--gold);font-weight:700;font-size:13px">${done ? "Replay" : "Play →"}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  container.querySelector("#mode-daily")?.addEventListener("click", () => {
    sound.tap();
    startDailyQuest(ctx);
  });
  container.querySelector("#mode-timeline")?.addEventListener("click", () => {
    sound.tap();
    const next = TIMELINE_ROUNDS.find((r) => !state.completedTimelines.includes(r.id)) || TIMELINE_ROUNDS[0];
    startTimelineRound(next.id, ctx);
  });
  container.querySelector("#mode-whoami")?.addEventListener("click", () => {
    sound.tap();
    startWhoAmI(ctx);
  });
  container.querySelector("#mode-books-quiz")?.addEventListener("click", () => {
    sound.tap();
    startBookRush(ctx);
  });
  container.querySelectorAll("[data-tl]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      startTimelineRound(btn.dataset.tl, ctx);
    });
  });
}

// ---------- Daily Wisdom Quest ----------
export function startDailyQuest(ctx) {
  const pool = [];
  CHAPTERS.forEach((ch) => {
    ch.challenges.forEach((c) => {
      pool.push({ ...c, source: ch.ref });
    });
  });
  const picked = shuffleArray(pool).slice(0, 5);
  runQuickQuiz("Daily Wisdom Quest", picked, ctx, (score) => {
    const firstToday = ctx.state.dailyDoneDate !== todayKey();
    ctx.state.dailyDoneDate = todayKey();
    const xp = firstToday ? 60 + score * 8 : 20 + score * 5;
    return { xp, label: firstToday ? "Daily Streak Bonus Claimed!" : "Extra Practice Complete!" };
  });
}

// ---------- 66-Book Seal Rush ----------
export function startBookRush(ctx) {
  const unmastered = BOOKS.filter((b) => !ctx.state.masteredBooks.includes(b.id));
  const sourcePool = unmastered.length >= 5 ? unmastered : BOOKS;
  const chosenBooks = shuffleArray(sourcePool).slice(0, 5);
  const items = chosenBooks.map((b) => ({
    bookId: b.id,
    source: `Book #${b.num} · ${b.name}`,
    prompt: b.quiz.q,
    options: b.quiz.options,
    answer: b.quiz.answer,
    explain: b.quiz.explain,
  }));
  runQuickQuiz("66-Book Seal Rush", items, ctx, (score, perQuestion) => {
    let newSeals = 0;
    items.forEach((it, i) => {
      if (perQuestion[i] && !ctx.state.masteredBooks.includes(it.bookId)) {
        ctx.state.masteredBooks.push(it.bookId);
        newSeals += 1;
      }
    });
    return {
      xp: 25 + score * 10,
      label: newSeals > 0 ? `${newSeals} new Book Seal${newSeals > 1 ? "s" : ""} earned!` : "Great canon review!",
    };
  });
}

function runQuickQuiz(title, items, ctx, onFinish) {
  const { state, openSheet, closeSheet, sound, confetti, onStateChange } = ctx;
  let idx = 0;
  let results = [];
  let answered = false;
  let shuffled = shuffleOptions(items[0]);
  const letters = ["A", "B", "C", "D"];

  function draw() {
    const q = items[idx];
    openSheet(`
      <div class="sheet-topbar">
        <div class="q-dots">
          ${items.map((_, i) => `<span class="q-dot ${i < results.length ? (results[i] ? "done" : "wrong") : i === idx ? "active" : ""}"></span>`).join("")}
        </div>
        <span class="sheet-kicker">${escapeHtml(title)}</span>
        <button class="sheet-close" id="qq-close" type="button" aria-label="Close">×</button>
      </div>
      <div class="story-ref" style="margin-bottom:6px">${escapeHtml(q.source || "")}</div>
      <h2 id="overlay-title" class="question-prompt">${escapeHtml(q.prompt)}</h2>
      <div class="option-list" id="qq-opts">
        ${shuffled.map((o, i) => `
          <button class="option-btn" data-idx="${i}" type="button">
            <span class="option-letter">${letters[i]}</span>
            <span>${escapeHtml(o.text)}</span>
          </button>
        `).join("")}
      </div>
      <div id="qq-fb"></div>
      <button id="qq-next" class="btn btn-primary btn-full hidden" type="button">
        ${idx + 1 < items.length ? "Next →" : "See Results ★"}
      </button>
    `);

    document.getElementById("qq-close")?.addEventListener("click", closeSheet);
    document.querySelectorAll("#qq-opts .option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const pick = Number(btn.dataset.idx);
        const ok = shuffled[pick].isCorrect;
        results.push(ok);
        state.totalAnswered += 1;
        if (ok) state.totalCorrect += 1;
        document.querySelectorAll("#qq-opts .option-btn").forEach((b, bi) => {
          b.disabled = true;
          if (shuffled[bi].isCorrect) b.classList.add("correct");
          else if (bi === pick && !ok) b.classList.add("wrong");
        });
        const fb = document.getElementById("qq-fb");
        if (ok) {
          sound.correct();
          fb.innerHTML = `<div class="feedback-card correct"><strong>Correct!</strong>${escapeHtml(q.explain)}</div>`;
        } else {
          sound.wrong();
          fb.innerHTML = `<div class="feedback-card wrong"><strong>Keep learning!</strong>${escapeHtml(q.explain)}</div>`;
        }
        document.getElementById("qq-next")?.classList.remove("hidden");
      });
    });

    document.getElementById("qq-next")?.addEventListener("click", () => {
      sound.tap();
      if (idx + 1 < items.length) {
        idx += 1;
        answered = false;
        shuffled = shuffleOptions(items[idx]);
        draw();
      } else {
        const score = results.filter(Boolean).length;
        const res = onFinish(score, results);
        recordActivity(state, res.xp);
        saveState(state);
        sound.complete();
        if (score >= 3) confetti();
        onStateChange();

        openSheet(`
          <div class="sheet-topbar">
            <span class="sheet-kicker">${escapeHtml(title)}</span>
            <button class="sheet-close" id="qq-close" type="button" aria-label="Close">×</button>
          </div>
          <div class="reward-screen">
            <h2 id="overlay-title" class="story-title">${score === items.length ? "Perfect Scroll!" : `${score} of ${items.length} Correct`}</h2>
            <div class="reward-stars">
              ${[1, 2, 3].map((i) => `<span class="${i <= (score === items.length ? 3 : score >= 3 ? 2 : 1) ? "earned" : ""}">★</span>`).join("")}
            </div>
            <div class="reward-xp">+${res.xp} Wisdom XP</div>
            <p class="page-subtitle">${escapeHtml(res.label)}</p>
          </div>
          <button id="qq-done" class="btn btn-gold btn-full" type="button">Done</button>
        `);
        document.getElementById("qq-close")?.addEventListener("click", closeSheet);
        document.getElementById("qq-done")?.addEventListener("click", closeSheet);
      }
    });
  }

  draw();
}

// ---------- Timeline Builder ----------
export function startTimelineRound(roundId, ctx) {
  const { state, openSheet, closeSheet, sound, confetti, onStateChange } = ctx;
  const round = TIMELINE_ROUNDS.find((r) => r.id === roundId);
  if (!round) return;

  // Shuffle until NOT already in exact order
  let order = shuffleArray(round.events);
  if (order.every((e, i) => e.id === round.events[i].id)) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  let checked = false;

  function draw() {
    const allRight = checked && order.every((e, i) => e.id === round.events[i].id);
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Timeline Builder · ${escapeHtml(round.era)}</span>
        <button class="sheet-close" id="tl-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="story-title">${escapeHtml(round.title)}</h2>
      <p class="page-subtitle">Tap ▲ / ▼ to put these events from <strong>earliest (1)</strong> to <strong>latest (${order.length})</strong>.</p>
      <div class="timeline-list">
        ${order.map((ev, i) => {
          const isMatch = checked && ev.id === round.events[i].id;
          const cls = checked ? (isMatch ? "placed-correct" : "placed-wrong") : "";
          return `
            <div class="timeline-item ${cls}">
              <div class="timeline-slot-num">${i + 1}</div>
              <div class="timeline-text">
                ${escapeHtml(ev.text)}
                ${checked ? `<div style="font-size:11px;color:var(--ink-muted);margin-top:2px">${escapeHtml(ev.ref)}</div>` : ""}
              </div>
              ${!allRight ? `
                <div class="timeline-controls">
                  <button class="mini-arrow" data-move="up" data-i="${i}" type="button" ${i === 0 ? "disabled" : ""} aria-label="Move up">▲</button>
                  <button class="mini-arrow" data-move="down" data-i="${i}" type="button" ${i === order.length - 1 ? "disabled" : ""} aria-label="Move down">▼</button>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
      ${checked ? `
        <div class="feedback-card ${allRight ? "correct" : "wrong"}">
          <strong>${allRight ? "Perfect chronology!" : "Almost there — check highlighted cards"}</strong>
          ${allRight ? escapeHtml(round.explain) : "Move the red cards up or down and tap Check Order again."}
        </div>
      ` : ""}
      ${allRight
        ? `<button id="tl-finish" class="btn btn-gold btn-full" type="button">Continue →</button>`
        : `<button id="tl-check" class="btn btn-primary btn-full" type="button">Check Order</button>`}
    `);

    document.getElementById("tl-close")?.addEventListener("click", closeSheet);
    document.querySelectorAll("[data-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.tap();
        const i = Number(btn.dataset.i);
        const dir = btn.dataset.move === "up" ? -1 : 1;
        const j = i + dir;
        if (j < 0 || j >= order.length) return;
        [order[i], order[j]] = [order[j], order[i]];
        checked = false;
        draw();
      });
    });

    document.getElementById("tl-check")?.addEventListener("click", () => {
      checked = true;
      const rightNow = order.every((e, i) => e.id === round.events[i].id);
      if (rightNow) {
        sound.complete();
        confetti();
        const firstTime = !state.completedTimelines.includes(round.id);
        if (firstTime) state.completedTimelines.push(round.id);
        recordActivity(state, firstTime ? 45 : 15);
        saveState(state);
        onStateChange();
      } else {
        sound.wrong();
      }
      draw();
    });

    document.getElementById("tl-finish")?.addEventListener("click", () => {
      sound.tap();
      const next = TIMELINE_ROUNDS.find((r) => !state.completedTimelines.includes(r.id));
      if (next) startTimelineRound(next.id, ctx);
      else closeSheet();
    });
  }

  draw();
}

// ---------- Who Am I? ----------
export function startWhoAmI(ctx, targetPersonId = null) {
  const { state, openSheet, closeSheet, sound, confetti, onStateChange } = ctx;
  const locked = PEOPLE.filter((p) => !state.unlockedPeople.includes(p.id));
  const target = targetPersonId
    ? PEOPLE.find((p) => p.id === targetPersonId)
    : (locked.length ? shuffleArray(locked)[0] : shuffleArray(PEOPLE)[0]);
  if (!target) return;

  const distractors = shuffleArray(PEOPLE.filter((p) => p.id !== target.id)).slice(0, 3);
  const options = shuffleArray([target, ...distractors]);
  let cluesShown = 1;
  let solved = false;
  let wrongIds = [];

  function draw() {
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Who Am I? · ${target.testament === "OT" ? "Old Testament" : "New Testament"}</span>
        <button class="sheet-close" id="wai-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="story-title">Guess the Person of Faith</h2>
      <p class="page-subtitle">Fewer clues used = higher Wisdom XP! Solve to unlock their card.</p>

      <div style="margin-bottom:12px">
        ${target.clues.slice(0, cluesShown).map((cl, i) => `
          <div class="clue-card">
            <span class="clue-badge">Clue ${i + 1}</span>
            <span>${escapeHtml(cl)}</span>
          </div>
        `).join("")}
      </div>

      ${!solved && cluesShown < target.clues.length ? `
        <button id="wai-more" class="btn btn-secondary btn-sm" style="margin-bottom:14px" type="button">Reveal Clue ${cluesShown + 1} of ${target.clues.length}</button>
      ` : ""}

      <div class="option-list">
        ${options.map((p) => {
          const isWrong = wrongIds.includes(p.id);
          const isWin = solved && p.id === target.id;
          return `
            <button class="option-btn ${isWin ? "correct" : ""} ${isWrong ? "wrong" : ""}" data-pid="${p.id}" type="button" ${solved || isWrong ? "disabled" : ""}>
              <span class="person-monogram" style="width:32px;height:32px;font-size:13px;margin:0;background:${p.color}">${escapeHtml(p.name[0])}</span>
              <span><strong>${escapeHtml(p.name)}</strong><br><small style="color:var(--ink-muted)">${escapeHtml(p.role)}</small></span>
            </button>
          `;
        }).join("")}
      </div>

      ${solved ? `
        <div class="lesson-box">
          <div class="lesson-label">${escapeHtml(target.name)} · ${escapeHtml(target.book)}</div>
          <p class="lesson-text" style="margin-bottom:6px">${escapeHtml(target.bio)}</p>
          <p class="lesson-text"><strong>Lesson:</strong> ${escapeHtml(target.lesson)}</p>
        </div>
        <button id="wai-next" class="btn btn-gold btn-full" type="button">Next Person →</button>
      ` : ""}
    `);

    document.getElementById("wai-close")?.addEventListener("click", closeSheet);
    document.getElementById("wai-more")?.addEventListener("click", () => {
      sound.tap();
      cluesShown += 1;
      draw();
    });
    document.querySelectorAll("[data-pid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pid;
        if (pid === target.id) {
          solved = true;
          sound.unlock();
          confetti();
          const xp = Math.max(15, 50 - (cluesShown - 1) * 12 - wrongIds.length * 8);
          if (!state.unlockedPeople.includes(target.id)) {
            state.unlockedPeople.push(target.id);
          }
          recordActivity(state, xp);
          saveState(state);
          onStateChange();
          draw();
        } else {
          wrongIds.push(pid);
          sound.wrong();
          if (cluesShown < target.clues.length) cluesShown += 1;
          draw();
        }
      });
    });
    document.getElementById("wai-next")?.addEventListener("click", () => {
      sound.tap();
      startWhoAmI(ctx);
    });
  }

  draw();
}
