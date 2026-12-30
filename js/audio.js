// Gentle, warm synthesized harp & chime audio using Web Audio API (zero external MP3 files, 100% offline).

let ctx = null;

function getCtx() {
  if (!ctx && typeof window !== "undefined") {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) ctx = new AudioCtx();
  }
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playTone(freq, duration = 0.22, type = "triangle", gainPeak = 0.08, delay = 0) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function createSound(isEnabledFn) {
  return {
    tap() {
      if (!isEnabledFn()) return;
      playTone(520, 0.06, "sine", 0.035);
    },
    correct() {
      if (!isEnabledFn()) return;
      playTone(523.25, 0.22, "triangle", 0.075, 0);
      playTone(659.25, 0.26, "triangle", 0.07, 0.07);
      playTone(783.99, 0.34, "sine", 0.065, 0.14);
    },
    wrong() {
      if (!isEnabledFn()) return;
      playTone(235, 0.18, "triangle", 0.06, 0);
      playTone(196, 0.26, "sine", 0.055, 0.1);
    },
    complete() {
      if (!isEnabledFn()) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.42, "triangle", 0.075, i * 0.095));
    },
    unlock() {
      if (!isEnabledFn()) return;
      playTone(587.33, 0.25, "sine", 0.065, 0);
      playTone(880, 0.4, "triangle", 0.075, 0.09);
    }
  };
}
