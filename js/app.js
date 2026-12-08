import { QUESTION_CATEGORIES, getQuizSet } from "./questions.js";
import { initBossKey } from "./bosskey.js";
import {
  initSoundToggle,
  playClick,
  playTick,
  playCorrect,
  playWrong,
  playDeadline,
  playVictory
} from "./sound.js";
import {
  createArenaRoom,
  joinArenaRoom,
  subscribeRoom,
  sendRoomReaction,
  advanceArenaQuestion,
  requestWorkerGrade
} from "./arena.js";

const screens = {
  home: document.getElementById("screen-home"),
  lobby: document.getElementById("screen-lobby"),
  arena: document.getElementById("screen-arena"),
  result: document.getElementById("screen-result")
};

let state = {
  mode: "solo",
  playerName: "",
  roomCode: null,
  uid: null,
  isHost: false,
  questions: [],
  currentQ: 0,
  score: 0,
  streak: 0,
  answered: false,
  timerId: null,
  nextStepTimeoutId: null,
  advanceLockedQ: -1,
  questionStartLocal: 0,
  durationSec: 12,
  penaltyMs: 0,
  lastTickSec: -1,
  appliedDeadlines: new Set(),
  unsubscribe: null,
  lifelines: { fifty: true, skip: true, deadline: true },
  latestPlayers: {},
  lastRanking: []
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getPlayerName() {
  const raw = document.getElementById("input-name").value.trim();
  if (!raw) {
    alert("Bạn nhập tên hiển thị (ví dụ: Minh Marketing) trước nhé!");
    return null;
  }
  localStorage.setItem("dtkpi_name", raw);
  return raw;
}

function getSelectedQuizConfig() {
  const category = document.getElementById("select-category")?.value || "all";
  const count = Number(document.getElementById("select-count")?.value || 8);
  return { category, count };
}

// Hàm sao chép tương thích tốt cả trình duyệt nhúng của Zalo / Messenger / iOS
async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(ta);
    if (copied) return true;
  } catch {}

  window.prompt("Trình duyệt đang chặn tự chép — bạn nhấn giữ để sao chép:", text);
  return false;
}

function setFastNextNotice(message) {
  let note = document.getElementById("fast-next-banner");
  if (!note) {
    note = document.createElement("div");
    note.id = "fast-next-banner";
    note.className = "fast-next-banner hidden";
    const funBox = document.getElementById("fun-fact-box");
    if (funBox && funBox.parentNode) {
      funBox.parentNode.insertBefore(note, funBox.nextSibling);
    }
  }
  if (!message) {
    note.classList.add("hidden");
    note.textContent = "";
  } else {
    note.textContent = message;
    note.classList.remove("hidden");
  }
}

function scheduleNextStep(expectedQ, delayMs = 2200) {
  if (state.advanceLockedQ === expectedQ) return;
  state.advanceLockedQ = expectedQ;
  clearInterval(state.timerId);
  clearTimeout(state.nextStepTimeoutId);

  state.nextStepTimeoutId = setTimeout(() => {
    if (state.currentQ === expectedQ) {
      goNextStep();
    }
  }, delayMs);
}

window.addEventListener("DOMContentLoaded", () => {
  initBossKey();
  initSoundToggle();
  initInstallPrompt();

  const catSelect = document.getElementById("select-category");
  if (catSelect) {
    catSelect.innerHTML = QUESTION_CATEGORIES.map(
      (c) => `<option value="${c.id}">${c.label}</option>`
    ).join("");
  }

  const savedName = localStorage.getItem("dtkpi_name");
  if (savedName) document.getElementById("input-name").value = savedName;

  const urlPin = new URLSearchParams(window.location.search).get("pin");
  if (urlPin && /^\d{6}$/.test(urlPin)) {
    const pinInput = document.getElementById("input-pin");
    pinInput.value = urlPin;
    if (!savedName) {
      document.getElementById("input-name").focus();
    } else {
      document.getElementById("btn-join-room").focus();
    }
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  document.getElementById("btn-solo").addEventListener("click", () => {
    const name = getPlayerName();
    if (!name) return;
    playClick();
    const { category, count } = getSelectedQuizConfig();
    resetMatchState("solo", name);
    state.questions = getQuizSet(count, category);
    showScreen("arena");
    renderQuestion(0);
  });

  document.getElementById("btn-create-room").addEventListener("click", async () => {
    const name = getPlayerName();
    if (!name) return;
    playClick();
    const btn = document.getElementById("btn-create-room");
    btn.disabled = true;
    btn.textContent = "Đang tạo phòng...";

    try {
      const { category, count } = getSelectedQuizConfig();
      resetMatchState("multi", name);
      const quiz = getQuizSet(count, category);
      const { roomCode, uid } = await createArenaRoom(name, quiz, 20);
      state.roomCode = roomCode;
      state.uid = uid;
      state.isHost = true;
      enterLobby(roomCode);
    } catch (err) {
      alert("Lỗi kết nối Firebase: " + err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = "🔑 Tạo phòng PIN 6 số";
    }
  });

  document.getElementById("btn-join-room").addEventListener("click", async () => {
    const name = getPlayerName();
    if (!name) return;
    const pin = document.getElementById("input-pin").value.trim();
    if (pin.length !== 6) {
      alert("Vui lòng nhập đủ 6 chữ số mã phòng!");
      return;
    }

    playClick();
    try {
      resetMatchState("multi", name);
      const { roomCode, uid } = await joinArenaRoom(pin, name);
      state.roomCode = roomCode;
      state.uid = uid;
      state.isHost = false;
      enterLobby(roomCode);
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("btn-copy-invite").addEventListener("click", () => {
    playClick();
    copyRoomInviteLink();
  });

  document.getElementById("btn-start-match").addEventListener("click", async () => {
    if (!state.isHost || !state.roomCode) return;
    playClick();
    await advanceArenaQuestion(state.roomCode, 0, false);
  });

  document.querySelectorAll(".reaction-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick();
      if (state.roomCode) sendRoomReaction(state.roomCode, btn.dataset.emoji);
    });
  });

  document.getElementById("life-fifty").addEventListener("click", useFiftyFifty);
  document.getElementById("life-skip").addEventListener("click", useSkipQuestion);
  document.getElementById("life-deadline").addEventListener("click", useSendDeadline);
  document.getElementById("btn-copy-result").addEventListener("click", () => {
    playClick();
    copyLeaderboardShare();
  });

  document.getElementById("btn-back-home").addEventListener("click", () => {
    playClick();
    if (state.unsubscribe) state.unsubscribe();
    clearInterval(state.timerId);
    clearTimeout(state.nextStepTimeoutId);
    window.history.replaceState({}, "", window.location.pathname);
    showScreen("home");
  });
});

function resetMatchState(mode, name) {
  if (state.unsubscribe) state.unsubscribe();
  clearInterval(state.timerId);
  clearTimeout(state.nextStepTimeoutId);
  state = {
    mode,
    playerName: name,
    roomCode: null,
    uid: null,
    isHost: false,
    questions: [],
    currentQ: 0,
    score: 0,
    streak: 0,
    answered: false,
    timerId: null,
    nextStepTimeoutId: null,
    advanceLockedQ: -1,
    questionStartLocal: 0,
    durationSec: 12,
    penaltyMs: 0,
    lastTickSec: -1,
    appliedDeadlines: new Set(),
    unsubscribe: null,
    lifelines: { fifty: true, skip: true, deadline: mode === "multi" },
    latestPlayers: {},
    lastRanking: []
  };
  document.getElementById("life-fifty").disabled = false;
  document.getElementById("life-skip").disabled = false;
  const deadlineBtn = document.getElementById("life-deadline");
  deadlineBtn.disabled = mode !== "multi";
  deadlineBtn.title =
    mode === "multi"
      ? "Trừ 3 giây của tất cả đối thủ trong câu này"
      : "Chỉ dùng trong phòng đấu nhiều người";
}

function enterLobby(roomCode) {
  document.getElementById("lobby-pin").textContent = roomCode;
  document.getElementById("host-controls").classList.toggle("hidden", !state.isHost);
  document.getElementById("guest-wait-msg").classList.toggle("hidden", state.isHost);
  showScreen("lobby");

  let renderedQ = -1;
  state.unsubscribe = subscribeRoom(roomCode, (roomData) => {
    state.latestPlayers = roomData.players || {};
    state.questions = Array.isArray(roomData.questions)
      ? roomData.questions
      : Object.values(roomData.questions || {});

    const status = roomData.meta?.status;
    if (status === "waiting") {
      renderLobbyPlayers(state.latestPlayers, roomData.meta?.hostId);
    } else if (status === "playing") {
      const qIdx = roomData.meta.currentQ;
      if (qIdx !== renderedQ) {
        renderedQ = qIdx;
        showScreen("arena");
        renderQuestion(qIdx);
      }

      // Kiểm tra đòn Gửi Deadline
      const qDeadlines = roomData.deadlines?.[qIdx];
      if (qDeadlines && renderedQ === qIdx) {
        Object.entries(qDeadlines).forEach(([attackerUid, info]) => {
          if (attackerUid !== state.uid && !state.appliedDeadlines.has(attackerUid)) {
            state.appliedDeadlines.add(attackerUid);
            state.penaltyMs += 3000;
            playDeadline();
            showDeadlineAlert(`🚨 ${info.senderName} vừa gửi Deadline gấp! Bạn bị trừ 3 giây!`);
          }
        });
      }

      // Tự động chuyển câu sớm khi 100% người chơi đang online đã chốt đáp án
      const qAnswers = roomData.answers?.[qIdx] || {};
      const playerEntries = Object.entries(state.latestPlayers);
      const onlineUids = playerEntries
        .filter(([, p]) => p.online !== false)
        .map(([id]) => id);
      const targetUids = onlineUids.length > 0 ? onlineUids : playerEntries.map(([id]) => id);

      if (targetUids.length > 0 && targetUids.every((id) => qAnswers[id] !== undefined)) {
        clearInterval(state.timerId);
        setFastNextNotice("⚡ Cả phòng đã trả lời xong! Chuyển câu tiếp theo sau 2 giây...");
        if (state.isHost) {
          scheduleNextStep(qIdx, 2200);
        }
      }
    } else if (status === "finished") {
      clearInterval(state.timerId);
      clearTimeout(state.nextStepTimeoutId);
      renderResults();
    }
  });
}

async function copyRoomInviteLink() {
  if (!state.roomCode) return;
  const inviteUrl = `${window.location.origin}/?pin=${state.roomCode}`;
  const msg = `⚔️ Vào làm ván Đấu Trường KPI giờ nghỉ trưa nhé!\n🔑 Mã phòng: ${state.roomCode}\n👉 Bấm vào chơi ngay: ${inviteUrl}`;
  const btn = document.getElementById("btn-copy-invite");

  const ok = await copyTextSafe(msg);
  if (ok) {
    btn.textContent = "✅ Đã chép link mời! Dán vào Zalo/Teams ngay";
    setTimeout(() => {
      btn.textContent = "🔗 Chép link mời vào phòng (1 chạm)";
    }, 2500);
  }
}

function showDeadlineAlert(message) {
  const toast = document.getElementById("deadline-toast");
  toast.textContent = message;
  toast.classList.remove("hidden");

  const arenaCard = document.getElementById("screen-arena");
  arenaCard.classList.remove("shake-hit");
  void arenaCard.offsetWidth;
  arenaCard.classList.add("shake-hit");
}

function renderLobbyPlayers(playersObj, hostId) {
  const list = document.getElementById("lobby-players");
  const entries = Object.entries(playersObj);
  document.getElementById("lobby-count").textContent = `${entries.length}/20 đồng nghiệp`;

  list.innerHTML = entries
    .map(([uid, p]) => {
      const crown = uid === hostId ? "👑 " : "💼 ";
      const react = p.reaction ? `<span style="color:#f59e0b">${p.reaction}</span>` : "";
      return `<div class="player-chip"><span>${crown}${p.name}</span>${react}</div>`;
    })
    .join("");
}

function renderQuestion(qIdx) {
  clearInterval(state.timerId);
  clearTimeout(state.nextStepTimeoutId);
  state.currentQ = qIdx;
  state.advanceLockedQ = -1;
  state.answered = false;
  state.penaltyMs = 0;
  state.lastTickSec = -1;
  state.appliedDeadlines = new Set();

  const q = state.questions[qIdx];
  if (!q) return;

  state.durationSec = q.type === "true_false" ? 6 : 12;
  state.questionStartLocal = Date.now();

  const toast = document.getElementById("deadline-toast");
  toast.classList.add("hidden");
  toast.textContent = "";
  setFastNextNotice("");
  document.getElementById("screen-arena").classList.remove("shake-hit");

  document.getElementById("arena-progress").textContent = `Câu ${qIdx + 1}/${state.questions.length}`;
  document.getElementById("arena-score").textContent = `Điểm: ${state.score} 🔥x${state.streak}`;
  document.getElementById("q-category").textContent = q.category;
  document.getElementById("q-type").textContent =
    q.type === "true_false" ? "⚡ 6 giây chớp nhoáng" : "⏱️ 12 giây";
  document.getElementById("q-text").textContent = q.question;

  const funBox = document.getElementById("fun-fact-box");
  funBox.classList.add("hidden");
  funBox.textContent = "";

  const optWrap = document.getElementById("options-list");
  optWrap.innerHTML = q.options
    .map(
      (opt, i) =>
        `<button class="option-btn" data-idx="${i}"><strong>${String.fromCharCode(
          65 + i
        )}.</strong> ${opt}</button>`
    )
    .join("");

  optWrap.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleSelectOption(Number(btn.dataset.idx)));
  });

  startQuestionTimer();
}

function startQuestionTimer() {
  const bar = document.getElementById("timer-bar");
  const totalMs = state.durationSec * 1000;

  state.timerId = setInterval(() => {
    const rawElapsed = Date.now() - state.questionStartLocal;
    const personalElapsed = rawElapsed + state.penaltyMs;
    const pct = Math.max(0, 100 - (personalElapsed / totalMs) * 100);
    bar.style.width = `${pct}%`;

    const remainingMs = Math.max(0, totalMs - personalElapsed);
    const remainingSec = Math.ceil(remainingMs / 1000);
    if (!state.answered && remainingSec > 0 && remainingSec <= 3 && remainingSec !== state.lastTickSec) {
      state.lastTickSec = remainingSec;
      playTick(remainingSec === 1);
    }

    if (personalElapsed >= totalMs && !state.answered) {
      handleSelectOption(-1);
    }

    if (rawElapsed >= totalMs) {
      clearInterval(state.timerId);
      if (state.mode === "solo" || state.isHost) {
        scheduleNextStep(state.currentQ, 2400);
      }
    }
  }, 100);
}

async function handleSelectOption(choiceIdx) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.currentQ];
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn) => (btn.disabled = true));

  let isCorrect = false;
  let correctIndex = q.answer_index;

  if (state.mode === "solo") {
    const elapsedMs = Date.now() - state.questionStartLocal;
    isCorrect = choiceIdx === correctIndex;
    if (isCorrect) {
      state.streak += 1;
      const speedBonus = Math.max(10, Math.round((state.durationSec * 1000 - elapsedMs) / 100));
      state.score += 100 + speedBonus + state.streak * 15;
    } else {
      state.streak = 0;
    }
  } else if (state.roomCode) {
    try {
      const graded = await requestWorkerGrade(state.roomCode, state.currentQ, "answer", choiceIdx);
      isCorrect = graded.isCorrect;
      correctIndex = graded.correctIndex;
      state.score = graded.score;
      state.streak = graded.streak;
    } catch (err) {
      console.error(err);
    }
  }

  if (isCorrect) {
    playCorrect();
  } else {
    playWrong();
  }

  buttons.forEach((btn, idx) => {
    if (idx === correctIndex) btn.classList.add("correct");
    if (idx === choiceIdx && !isCorrect) btn.classList.add("wrong");
  });

  document.getElementById("arena-score").textContent = `Điểm: ${state.score} 🔥x${state.streak}`;

  const funBox = document.getElementById("fun-fact-box");
  funBox.textContent = `💡 ${q.fun_fact}`;
  funBox.classList.remove("hidden");

  // Chế độ Solo tự chuyển câu sớm ngay sau 2,2 giây đọc fun_fact
  if (state.mode === "solo") {
    setFastNextNotice("⚡ Đang chuẩn bị câu tiếp theo...");
    scheduleNextStep(state.currentQ, 2200);
  }
}

async function goNextStep() {
  const nextIdx = state.currentQ + 1;
  const isFinished = nextIdx >= state.questions.length;

  if (state.mode === "solo") {
    if (isFinished) {
      renderResults();
    } else {
      renderQuestion(nextIdx);
    }
  } else if (state.isHost && state.roomCode) {
    await advanceArenaQuestion(state.roomCode, nextIdx, isFinished);
  }
}

async function useFiftyFifty() {
  if (!state.lifelines.fifty || state.answered) return;
  const q = state.questions[state.currentQ];
  if (q.options.length <= 2) return;

  playClick();
  state.lifelines.fifty = false;
  document.getElementById("life-fifty").disabled = true;

  let wrongIndices = [];
  if (state.mode === "solo") {
    wrongIndices = q.options
      .map((_, i) => i)
      .filter((i) => i !== q.answer_index)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
  } else if (state.roomCode) {
    const res = await requestWorkerGrade(state.roomCode, state.currentQ, "fifty");
    wrongIndices = res.eliminated || [];
  }

  document.querySelectorAll(".option-btn").forEach((btn, idx) => {
    if (wrongIndices.includes(idx)) {
      btn.disabled = true;
      btn.style.opacity = "0.25";
    }
  });
}

async function useSkipQuestion() {
  if (!state.lifelines.skip || state.answered) return;
  state.lifelines.skip = false;
  document.getElementById("life-skip").disabled = true;
  state.answered = true;

  document.querySelectorAll(".option-btn").forEach((btn) => (btn.disabled = true));

  if (state.mode === "solo") {
    state.score += 80;
  } else if (state.roomCode) {
    const graded = await requestWorkerGrade(state.roomCode, state.currentQ, "skip");
    state.score = graded.score;
    state.streak = graded.streak;
  }

  playCorrect();
  document.getElementById("arena-score").textContent = `Điểm: ${state.score} 🔥x${state.streak}`;
  const funBox = document.getElementById("fun-fact-box");
  funBox.textContent = "🏖️ Đã dùng phép năm bỏ qua câu này (+80đ bảo toàn chuỗi)!";
  funBox.classList.remove("hidden");

  if (state.mode === "solo") {
    setFastNextNotice("⚡ Đang chuẩn bị câu tiếp theo...");
    scheduleNextStep(state.currentQ, 2000);
  }
}

async function useSendDeadline() {
  if (!state.lifelines.deadline || state.mode !== "multi" || !state.roomCode) return;
  state.lifelines.deadline = false;
  document.getElementById("life-deadline").disabled = true;

  try {
    await requestWorkerGrade(state.roomCode, state.currentQ, "deadline");
    playDeadline();
    const toast = document.getElementById("deadline-toast");
    toast.textContent = "📩 Đã gửi Deadline gấp! Toàn bộ đối thủ vừa bị trừ 3 giây!";
    toast.classList.remove("hidden");
  } catch (err) {
    console.error(err);
  }
}

function getOfficeTitle(rankIdx, totalPlayers, score) {
  if (rankIdx === 0) return "👑 Chiến Thần KPI";
  if (totalPlayers >= 2 && rankIdx === totalPlayers - 1) return "🧋 Nhà Tài Trợ Trà Sữa";
  if (score >= 600) return "🔥 Trùm Chạy Deadline";
  return "💼 Dân Văn Phòng Thanh Lịch";
}

function launchConfetti() {
  const colors = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#a855f7"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3500);
  }
}

function renderResults() {
  clearInterval(state.timerId);
  clearTimeout(state.nextStepTimeoutId);
  showScreen("result");
  launchConfetti();
  playVictory();
  const board = document.getElementById("result-leaderboard");

  let ranking = [];
  if (state.mode === "solo") {
    ranking = [
      { name: `${state.playerName} (Bạn)`, score: state.score },
      { name: "Trưởng phòng AI (Bot)", score: 780 },
      { name: "Thực tập sinh GenZ (Bot)", score: 620 }
    ];
  } else {
    ranking = Object.values(state.latestPlayers);
  }

  ranking.sort((a, b) => b.score - a.score);
  state.lastRanking = ranking;

  board.innerHTML = ranking
    .map((p, idx) => {
      const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
      const title = getOfficeTitle(idx, ranking.length, p.score);
      return `<div class="leaderboard-row ${idx === 0 ? "top-1" : ""}">
        <div class="player-rank-info">
          <span><strong>${medal}</strong> ${p.name}</span>
          <span class="player-title">${title}</span>
        </div>
        <strong>${p.score} điểm</strong>
      </div>`;
    })
    .join("");
}

async function copyLeaderboardShare() {
  if (!state.lastRanking.length) return;
  const lines = state.lastRanking.map((p, idx) => {
    const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
    const title = getOfficeTitle(idx, state.lastRanking.length, p.score);
    return `${medal} ${p.name}: ${p.score} điểm (${title})`;
  });

  const shareText = [
    "🏆 BẢNG VÀNG ĐẤU TRƯỜNG KPI",
    ...lines,
    "👉 Ai đủ bản lĩnh phục thù thì vào làm ván mới tại: https://dautruongkpi.com"
  ].join("\n");

  const btn = document.getElementById("btn-copy-result");
  const ok = await copyTextSafe(shareText);
  if (ok) {
    btn.textContent = "✅ Đã sao chép! Dán vào Zalo/Teams ngay";
    setTimeout(() => {
      btn.textContent = "📋 Chép bảng điểm gửi Zalo / Teams";
    }, 2500);
  }
}

function initInstallPrompt() {
  const btnInstall = document.getElementById("btn-install");
  if (!btnInstall) return;
  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    btnInstall.classList.remove("hidden");
  });

  btnInstall.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    playClick();
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      btnInstall.classList.add("hidden");
    }
    deferredPrompt = null;
  });

  window.addEventListener("appinstalled", () => {
    btnInstall.classList.add("hidden");
  });
}