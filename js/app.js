import { getQuizSet } from "./questions.js";
import { initBossKey } from "./bosskey.js";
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
  questionStartLocal: 0,
  durationSec: 12,
  unsubscribe: null,
  lifelines: { fifty: true, skip: true },
  latestPlayers: {}
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.add("hidden"));
  screens[name].classList.remove("hidden");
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

window.addEventListener("DOMContentLoaded", () => {
  initBossKey();
  const savedName = localStorage.getItem("dtkpi_name");
  if (savedName) document.getElementById("input-name").value = savedName;

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  document.getElementById("btn-solo").addEventListener("click", () => {
    const name = getPlayerName();
    if (!name) return;
    resetMatchState("solo", name);
    state.questions = getQuizSet(8);
    showScreen("arena");
    renderQuestion(0);
  });

  document.getElementById("btn-create-room").addEventListener("click", async () => {
    const name = getPlayerName();
    if (!name) return;
    const btn = document.getElementById("btn-create-room");
    btn.disabled = true;
    btn.textContent = "Đang tạo phòng...";

    try {
      resetMatchState("multi", name);
      const quiz = getQuizSet(8);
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

  document.getElementById("btn-start-match").addEventListener("click", async () => {
    if (!state.isHost || !state.roomCode) return;
    await advanceArenaQuestion(state.roomCode, 0, false);
  });

  document.querySelectorAll(".reaction-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.roomCode) sendRoomReaction(state.roomCode, btn.dataset.emoji);
    });
  });

  document.getElementById("life-fifty").addEventListener("click", useFiftyFifty);
  document.getElementById("life-skip").addEventListener("click", useSkipQuestion);

  document.getElementById("btn-back-home").addEventListener("click", () => {
    if (state.unsubscribe) state.unsubscribe();
    clearInterval(state.timerId);
    showScreen("home");
  });
});

function resetMatchState(mode, name) {
  if (state.unsubscribe) state.unsubscribe();
  clearInterval(state.timerId);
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
    questionStartLocal: 0,
    durationSec: 12,
    unsubscribe: null,
    lifelines: { fifty: true, skip: true },
    latestPlayers: {}
  };
  document.getElementById("life-fifty").disabled = false;
  document.getElementById("life-skip").disabled = false;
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
    } else if (status === "finished") {
      clearInterval(state.timerId);
      renderResults();
    }
  });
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
  state.currentQ = qIdx;
  state.answered = false;

  const q = state.questions[qIdx];
  if (!q) return;

  state.durationSec = q.type === "true_false" ? 6 : 12;
  state.questionStartLocal = Date.now();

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
    const elapsed = Date.now() - state.questionStartLocal;
    const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
    bar.style.width = `${pct}%`;

    if (elapsed >= totalMs) {
      clearInterval(state.timerId);
      if (!state.answered) {
        handleSelectOption(-1);
      }
      if (state.mode === "solo" || state.isHost) {
        setTimeout(() => goNextStep(), 2400);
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

  buttons.forEach((btn, idx) => {
    if (idx === correctIndex) btn.classList.add("correct");
    if (idx === choiceIdx && !isCorrect) btn.classList.add("wrong");
  });

  document.getElementById("arena-score").textContent = `Điểm: ${state.score} 🔥x${state.streak}`;

  const funBox = document.getElementById("fun-fact-box");
  funBox.textContent = `💡 ${q.fun_fact}`;
  funBox.classList.remove("hidden");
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

  document.getElementById("arena-score").textContent = `Điểm: ${state.score} 🔥x${state.streak}`;
  const funBox = document.getElementById("fun-fact-box");
  funBox.textContent = "🏖️ Đã dùng phép năm bỏ qua câu này (+80đ bảo toàn chuỗi)!";
  funBox.classList.remove("hidden");
}

function renderResults() {
  showScreen("result");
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

  board.innerHTML = ranking
    .map((p, idx) => {
      const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
      return `<div class="leaderboard-row ${idx === 0 ? "top-1" : ""}">
        <span><strong>${medal}</strong> ${p.name}</span>
        <strong>${p.score} điểm</strong>
      </div>`;
    })
    .join("");
}