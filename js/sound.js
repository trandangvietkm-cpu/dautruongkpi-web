let audioCtx = null;
let isMuted = localStorage.getItem("dtkpi_muted") === "true";
let isStealthMode = false;

function getAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended" && !isMuted && !isStealthMode) {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.12, delay = 0) {
  if (isMuted || isStealthMode) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function initSoundToggle() {
  const btn = document.getElementById("btn-sound");
  if (!btn) return;

  function syncButtonUI() {
    btn.textContent = isMuted ? "🔇" : "🔊";
    btn.classList.toggle("muted", isMuted);
    btn.title = isMuted ? "Đang tắt tiếng (Bấm để bật)" : "Đang bật âm thanh (Bấm để tắt)";
  }

  syncButtonUI();

  btn.addEventListener("click", () => {
    isMuted = !isMuted;
    localStorage.setItem("dtkpi_muted", String(isMuted));
    syncButtonUI();

    if (isMuted && audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    } else if (!isMuted) {
      playClick();
    }
  });
}

export function setStealthAudio(active) {
  isStealthMode = active;
  if (!audioCtx) return;

  if (active && audioCtx.state === "running") {
    audioCtx.suspend().catch(() => {});
  } else if (!active && !isMuted && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

export function playClick() {
  playTone(620, 0.06, "triangle", 0.08);
}

export function playTick(isFinalSecond = false) {
  playTone(isFinalSecond ? 1040 : 780, 0.07, "square", 0.05);
}

export function playCorrect() {
  playTone(523.25, 0.12, "triangle", 0.12, 0);     // C5
  playTone(659.25, 0.12, "triangle", 0.12, 0.09);  // E5
  playTone(783.99, 0.22, "triangle", 0.14, 0.18);  // G5
}

export function playWrong() {
  playTone(240, 0.16, "sawtooth", 0.09, 0);
  playTone(175, 0.26, "sawtooth", 0.09, 0.13);
}

export function playDeadline() {
  playTone(880, 0.1, "sawtooth", 0.1, 0);
  playTone(660, 0.1, "sawtooth", 0.1, 0.11);
  playTone(880, 0.14, "sawtooth", 0.11, 0.22);
}

export function playVictory() {
  playTone(523.25, 0.12, "triangle", 0.12, 0);     // C5
  playTone(659.25, 0.12, "triangle", 0.12, 0.11);  // E5
  playTone(783.99, 0.12, "triangle", 0.12, 0.22);  // G5
  playTone(1046.5, 0.38, "triangle", 0.15, 0.34);  // C6
}