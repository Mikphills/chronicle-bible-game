import { PEOPLE } from "../data/people.js";
import { BOOKS, DIVISIONS } from "../data/books.js";
import { startWhoAmI } from "./games.js";
import { shuffleOptions } from "./journey.js";
import { recordActivity, saveState } from "../storage.js";

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let peopleFilter = "All";
let bookFilter = "All";
let bookSearch = "";

export function renderPeople(container, ctx) {
  const { state, sound } = ctx;
  const filtered = PEOPLE.filter((p) => {
    if (peopleFilter === "OT") return p.testament === "OT";
    if (peopleFilter === "NT") return p.testament === "NT";
    if (peopleFilter === "Unlocked") return state.unlockedPeople.includes(p.id);
    return true;
  });

  container.innerHTML = `
    <h1 class="page-title">People of Faith</h1>
    <p class="page-subtitle">Meet ${PEOPLE.length} men & women across Scripture. Unlock cards by playing chapters or <em>Who Am I?</em></p>

    <div class="progress-card">
      <div class="progress-row">
        <span class="progress-label">Collection</span>
        <span class="progress-value">${state.unlockedPeople.length}/${PEOPLE.length} unlocked</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${Math.round((state.unlockedPeople.length / PEOPLE.length) * 100)}%"></div>
      </div>
    </div>

    <div class="chip-row">
      ${["All", "OT", "NT", "Unlocked"].map((f) => `
        <button class="chip ${peopleFilter === f ? "active" : ""}" data-pf="${f}" type="button">${f === "OT" ? "Old Test." : f === "NT" ? "New Test." : f}</button>
      `).join("")}
    </div>

    <div class="people-grid">
      ${filtered.map((p) => {
        const open = state.unlockedPeople.includes(p.id);
        return `
          <button class="person-card ${open ? "" : "locked"}" data-person="${p.id}" type="button">
            <div class="person-monogram" style="background:${p.color}">${open ? escapeHtml(p.name[0]) : "?"}</div>
            <div class="person-name">${open ? escapeHtml(p.name) : "Locked Card"}</div>
            <div class="person-role">${open ? escapeHtml(p.role) : "Tap to play Who Am I? & unlock"}</div>
            <div class="person-book">${escapeHtml(p.book)}</div>
          </button>
        `;
      }).join("")}
    </div>
  `;

  container.querySelectorAll("[data-pf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      peopleFilter = btn.dataset.pf;
      renderPeople(container, ctx);
    });
  });

  container.querySelectorAll("[data-person]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      const pid = btn.dataset.person;
      if (state.unlockedPeople.includes(pid)) {
        openPersonSheet(pid, ctx);
      } else {
        startWhoAmI(ctx, pid);
      }
    });
  });
}

function openPersonSheet(pid, ctx) {
  const { openSheet, closeSheet } = ctx;
  const p = PEOPLE.find((x) => x.id === pid);
  if (!p) return;
  openSheet(`
    <div class="sheet-topbar">
      <span class="sheet-kicker">${p.testament === "OT" ? "Old Testament" : "New Testament"} · ${escapeHtml(p.book)}</span>
      <button class="sheet-close" id="p-close" type="button" aria-label="Close">×</button>
    </div>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
      <div class="person-monogram" style="width:58px;height:58px;font-size:24px;margin:0;background:${p.color};flex-shrink:0">${escapeHtml(p.name[0])}</div>
      <div>
        <h2 id="overlay-title" class="story-title" style="margin:0">${escapeHtml(p.name)}</h2>
        <div style="font-size:13.5px;color:var(--ink-secondary)">${escapeHtml(p.role)}</div>
      </div>
    </div>
    <div class="story-body">${escapeHtml(p.bio)}</div>
    <blockquote class="verse-quote">
      “${escapeHtml(p.verse)}”
      <cite>— ${escapeHtml(p.verseRef)}</cite>
    </blockquote>
    <div class="lesson-box">
      <div class="lesson-label">What We Learn</div>
      <p class="lesson-text">${escapeHtml(p.lesson)}</p>
    </div>
    <button id="p-done" class="btn btn-primary btn-full" type="button">Close Card</button>
  `);
  document.getElementById("p-close")?.addEventListener("click", closeSheet);
  document.getElementById("p-done")?.addEventListener("click", closeSheet);
}

export function renderBooks(container, ctx) {
  const { state, sound } = ctx;
  const q = bookSearch.trim().toLowerCase();
  const filtered = BOOKS.filter((b) => {
    const matchDiv = bookFilter === "All" || b.division === bookFilter;
    const matchSearch = !q || b.name.toLowerCase().includes(q) || b.theme.toLowerCase().includes(q) || b.people.some((p) => p.toLowerCase().includes(q));
    return matchDiv && matchSearch;
  });

  container.innerHTML = `
    <h1 class="page-title">66-Book Codex</h1>
    <p class="page-subtitle">Explore every book from Genesis to Revelation and pass each quiz to earn its golden seal.</p>

    <div class="progress-card">
      <div class="progress-row">
        <span class="progress-label">Seals Earned</span>
        <span class="progress-value">${state.masteredBooks.length}/66 books mastered</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill progress-fill-olive" style="width:${Math.round((state.masteredBooks.length / 66) * 100)}%"></div>
      </div>
    </div>

    <div class="search-box">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input id="book-search-input" class="search-input" type="search" placeholder="Search book, person, or theme..." value="${escapeHtml(bookSearch)}" />
    </div>

    <div class="chip-row">
      ${DIVISIONS.map((d) => `
        <button class="chip ${bookFilter === d ? "active" : ""}" data-bf="${d}" type="button">${d}</button>
      `).join("")}
    </div>

    <div class="books-grid">
      ${filtered.map((b) => {
        const mastered = state.masteredBooks.includes(b.id);
        return `
          <button class="book-tile ${mastered ? "mastered" : ""}" data-book="${b.id}" type="button">
            <div class="book-num">
              <span>${b.testament} · #${b.num}</span>
              ${mastered ? `<span class="book-seal" title="Sealed">✓</span>` : ""}
            </div>
            <div class="book-name">${escapeHtml(b.name)}</div>
            <div class="book-div">${escapeHtml(b.division)} · ${escapeHtml(b.theme)}</div>
          </button>
        `;
      }).join("")}
    </div>
    ${filtered.length === 0 ? `<p class="page-subtitle" style="text-align:center;margin-top:24px">No books matched “${escapeHtml(bookSearch)}”.</p>` : ""}
  `;

  const input = container.querySelector("#book-search-input");
  input?.addEventListener("input", () => {
    bookSearch = input.value;
    const pos = input.selectionStart;
    renderBooks(container, ctx);
    const refreshed = container.querySelector("#book-search-input");
    refreshed?.focus();
    refreshed?.setSelectionRange(pos, pos);
  });

  container.querySelectorAll("[data-bf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      bookFilter = btn.dataset.bf;
      renderBooks(container, ctx);
    });
  });

  container.querySelectorAll("[data-book]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.tap();
      openBookSheet(btn.dataset.book, ctx);
    });
  });
}

function openBookSheet(bookId, ctx) {
  const { state, openSheet, closeSheet, sound, confetti, onStateChange } = ctx;
  const b = BOOKS.find((x) => x.id === bookId);
  if (!b) return;
  const mastered = state.masteredBooks.includes(b.id);
  let shuffled = null;
  let answered = false;

  function drawDetail() {
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Book ${b.num} of 66 · ${b.testament === "OT" ? "Old Testament" : "New Testament"} (${escapeHtml(b.division)})</span>
        <button class="sheet-close" id="bk-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="story-title">${escapeHtml(b.name)} ${mastered ? "✓" : ""}</h2>
      <div class="story-ref">Theme: ${escapeHtml(b.theme)}</div>
      <div class="story-body">${escapeHtml(b.summary)}</div>
      <div style="margin-bottom:14px">
        <div class="lesson-label" style="color:var(--ink-muted);margin-bottom:6px">Key People</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${b.people.map((p) => `<span class="chip" style="cursor:default">${escapeHtml(p)}</span>`).join("")}
        </div>
      </div>
      <blockquote class="verse-quote">
        “${escapeHtml(b.verse)}”
        <cite>— ${escapeHtml(b.verseRef)}</cite>
      </blockquote>
      <div class="lesson-box">
        <div class="lesson-label">Core Life Lesson</div>
        <p class="lesson-text">${escapeHtml(b.lesson)}</p>
      </div>
      <button id="bk-quiz-btn" class="btn ${mastered ? "btn-secondary" : "btn-gold"} btn-full" type="button">
        ${mastered ? "Replay Mastery Question" : "Take Quiz to Seal This Book →"}
      </button>
    `);
    document.getElementById("bk-close")?.addEventListener("click", closeSheet);
    document.getElementById("bk-quiz-btn")?.addEventListener("click", () => {
      sound.tap();
      shuffled = shuffleOptions(b.quiz);
      answered = false;
      drawQuiz();
    });
  }

  function drawQuiz() {
    const letters = ["A", "B", "C", "D"];
    openSheet(`
      <div class="sheet-topbar">
        <span class="sheet-kicker">Seal Quiz · ${escapeHtml(b.name)}</span>
        <button class="sheet-close" id="bk-close" type="button" aria-label="Close">×</button>
      </div>
      <h2 id="overlay-title" class="question-prompt">${escapeHtml(b.quiz.q)}</h2>
      <div class="option-list" id="bk-opts">
        ${shuffled.map((o, i) => `
          <button class="option-btn" data-idx="${i}" type="button">
            <span class="option-letter">${letters[i]}</span>
            <span>${escapeHtml(o.text)}</span>
          </button>
        `).join("")}
      </div>
      <div id="bk-fb"></div>
      <button id="bk-back" class="btn btn-primary btn-full hidden" type="button">Done</button>
    `);
    document.getElementById("bk-close")?.addEventListener("click", closeSheet);
    document.querySelectorAll("#bk-opts .option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const pick = Number(btn.dataset.idx);
        const ok = shuffled[pick].isCorrect;
        state.totalAnswered += 1;
        if (ok) state.totalCorrect += 1;
        document.querySelectorAll("#bk-opts .option-btn").forEach((el, bi) => {
          el.disabled = true;
          if (shuffled[bi].isCorrect) el.classList.add("correct");
          else if (bi === pick && !ok) el.classList.add("wrong");
        });
        const fb = document.getElementById("bk-fb");
        if (ok) {
          sound.complete();
          confetti();
          const first = !state.masteredBooks.includes(b.id);
          if (first) state.masteredBooks.push(b.id);
          recordActivity(state, first ? 25 : 8);
          saveState(state);
          onStateChange();
          fb.innerHTML = `<div class="feedback-card correct"><strong>${first ? "Book Seal Earned! (+25 XP)" : "Spot on!"}</strong>${escapeHtml(b.quiz.explain)}</div>`;
        } else {
          sound.wrong();
          fb.innerHTML = `<div class="feedback-card wrong"><strong>Not quite — review & try again!</strong>${escapeHtml(b.quiz.explain)}</div>`;
        }
        document.getElementById("bk-back")?.classList.remove("hidden");
      });
    });
    document.getElementById("bk-back")?.addEventListener("click", () => {
      sound.tap();
      closeSheet();
    });
  }

  drawDetail();
}
