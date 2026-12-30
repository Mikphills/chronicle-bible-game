// LocalStorage persistence, XP/Rank progression, and daily streak tracking.

const KEY = "chronicle_bible_game_v1";

export const RANKS = [
  { name: "Seeker", minXp: 0, emblem: "I" },
  { name: "Pilgrim", minXp: 150, emblem: "II" },
  { name: "Listener", minXp: 350, emblem: "III" },
  { name: "Scribe", minXp: 650, emblem: "IV" },
  { name: "Watchman", minXp: 1050, emblem: "V" },
  { name: "Steward", minXp: 1550, emblem: "VI" },
  { name: "Herald", minXp: 2150, emblem: "VII" },
  { name: "Elder of Wisdom", minXp: 2900, emblem: "VIII" },
];

export function defaultState() {
  return {
    xp: 0,
    streak: 0,
    lastPlayDate: null,
    sound: true,
    installDismissed: false,
    chapters: {},          // { [chapterId]: { stars: 1-3, completedAt: iso } }
    unlockedPeople: ["noah", "abraham"], // starter cards so People tab immediately shines
    masteredBooks: [],     // array of book ids
    completedTimelines: [],// array of timeline ids
    dailyDoneDate: null,
    totalCorrect: 0,
    totalAnswered: 0,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetState() {
  const fresh = defaultState();
  saveState(fresh);
  return fresh;
}

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function recordActivity(state, xpGain = 0) {
  const today = todayKey();
  if (state.lastPlayDate !== today) {
    state.streak = state.lastPlayDate === yesterdayKey() ? state.streak + 1 : 1;
    state.lastPlayDate = today;
  }
  state.xp += xpGain;
  saveState(state);
}

export function getRank(xp) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progress };
}
