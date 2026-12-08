import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  onValue,
  onDisconnect,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRU09fttLogE0m-UBlH5twzCxfFXN_stQ",
  authDomain: "dsffre-6bb71.firebaseapp.com",
  databaseURL: "https://dsffre-6bb71-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "dsffre-6bb71",
  storageBucket: "dsffre-6bb71.firebasestorage.app",
  messagingSenderId: "419073560766",
  appId: "1:419073560766:web:e1d5e57941bb2194120eef"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

let currentUid = null;
let serverTimeOffset = 0;

onValue(ref(db, ".info/serverTimeOffset"), (snap) => {
  serverTimeOffset = snap.val() || 0;
});

export function getServerNow() {
  return Date.now() + serverTimeOffset;
}

export async function initPlayerSession() {
  if (currentUid) return currentUid;
  const cred = await signInAnonymously(auth);
  currentUid = cred.user.uid;
  return currentUid;
}

function setupPresence(roomCode, uid) {
  const onlineRef = ref(db, `rooms/${roomCode}/players/${uid}/online`);
  onValue(ref(db, ".info/connected"), (snap) => {
    if (snap.val() === true) {
      onDisconnect(onlineRef).set(false);
      set(onlineRef, true);
    }
  });
}

export async function createArenaRoom(hostName, questions, maxPlayers = 20) {
  const uid = await initPlayerSession();
  const roomCode = Math.floor(100000 + Math.random() * 900000).toString();

  // Lưu đáp án bí mật vào nhánh room_secrets (chuẩn bị cho Cloudflare Worker Tuần 3)
  const secretAnswers = {};
  questions.forEach((q, idx) => {
    secretAnswers[idx] = q.answer_index;
  });

  await set(ref(db, `rooms/${roomCode}`), {
    meta: {
      hostId: uid,
      status: "waiting",
      currentQ: 0,
      qStartTime: 0,
      maxPlayers,
      totalQuestions: questions.length,
      createdAt: serverTimestamp()
    },
    questions,
    players: {
      [uid]: {
        name: hostName,
        score: 0,
        streak: 0,
        online: true,
        reaction: ""
      }
    }
  });

  await set(ref(db, `room_secrets/${roomCode}`), { answers: secretAnswers });
  setupPresence(roomCode, uid);
  return { roomCode, uid };
}

export async function joinArenaRoom(roomCode, playerName) {
  const uid = await initPlayerSession();
  const roomRef = ref(db, `rooms/${roomCode}`);
  const snap = await get(roomRef);

  if (!snap.exists()) {
    throw new Error("Mã PIN không tồn tại hoặc phòng đã kết thúc!");
  }

  const roomData = snap.val();
  const players = roomData.players || {};
  const maxPlayers = roomData.meta?.maxPlayers || 20;

  if (!players[uid] && Object.keys(players).length >= maxPlayers) {
    throw new Error(`Phòng đã đủ sĩ số tối đa (${maxPlayers} người)!`);
  }

  if (roomData.meta?.status !== "waiting" && !players[uid]) {
    throw new Error("Trận đấu đã bắt đầu, vui lòng chờ ván sau!");
  }

  await set(ref(db, `rooms/${roomCode}/players/${uid}`), {
    name: playerName,
    score: players[uid]?.score || 0,
    streak: players[uid]?.streak || 0,
    online: true,
    reaction: ""
  });

  setupPresence(roomCode, uid);
  return { roomCode, uid };
}

export function subscribeRoom(roomCode, callback) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  return onValue(roomRef, (snap) => {
    if (snap.exists()) {
      callback(snap.val(), currentUid, getServerNow());
    }
  });
}

export async function sendRoomReaction(roomCode, emoji) {
  if (!currentUid) return;
  await update(ref(db, `rooms/${roomCode}/players/${currentUid}`), {
    reaction: `${emoji} (${new Date().getSeconds()}s)`
  });
}

export async function advanceArenaQuestion(roomCode, nextIndex, isFinished = false) {
  await update(ref(db, `rooms/${roomCode}/meta`), {
    status: isFinished ? "finished" : "playing",
    currentQ: nextIndex,
    qStartTime: serverTimestamp()
  });
}

export async function recordArenaAnswer(roomCode, qIndex, choice, elapsedMs, newScore, newStreak) {
  if (!currentUid) return;
  await set(ref(db, `rooms/${roomCode}/answers/${qIndex}/${currentUid}`), {
    choice,
    elapsedMs
  });
  await update(ref(db, `rooms/${roomCode}/players/${currentUid}`), {
    score: newScore,
    streak: newStreak
  });
}