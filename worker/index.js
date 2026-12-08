const DB_URL = "https://dsffre-6bb71-default-rtdb.asia-southeast1.firebasedatabase.app";
const ROOM_TTL_MS = 24 * 60 * 60 * 1000; // Tự động xóa phòng sau 24 giờ

let cachedToken = null;
let tokenExpiry = 0;

function base64UrlEncode(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function getFirebaseAdminToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < tokenExpiry - 60) {
    return cachedToken;
  }

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: env.FIREBASE_CLIENT_EMAIL,
      scope: "https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now
    })
  );

  const unsignedToken = `${header}.${payload}`;
  const pem = env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
    .replace(/-----BEGIN PRIVATE KEY-----/, "")
    .replace(/-----END PRIVATE KEY-----/, "")
    .replace(/\s+/g, "");

  const binaryDer = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    binaryDer.buffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(unsignedToken)
  );

  const jwt = `${unsignedToken}.${base64UrlEncode(signature)}`;
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    throw new Error("Không thể xác thực Firebase Admin Token");
  }

  cachedToken = tokenData.access_token;
  tokenExpiry = now + (tokenData.expires_in || 3600);
  return cachedToken;
}

async function rtdbRequest(path, token, method = "GET", body = null, extraQuery = "") {
  const cleanPath = path ? `/${path}.json` : `/.json`;
  const query = extraQuery ? `${extraQuery}&access_token=${token}` : `access_token=${token}`;
  const res = await fetch(`${DB_URL}${cleanPath}?${query}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  return res.json();
}

async function cleanupExpiredRooms(env) {
  const token = await getFirebaseAdminToken(env);
  const [roomsShallow, secretsShallow] = await Promise.all([
    rtdbRequest("rooms", token, "GET", null, "shallow=true"),
    rtdbRequest("room_secrets", token, "GET", null, "shallow=true")
  ]);

  const now = Date.now();
  const deletes = {};
  const roomCodes = roomsShallow ? Object.keys(roomsShallow) : [];

  await Promise.all(
    roomCodes.map(async (code) => {
      const createdAt = await rtdbRequest(`rooms/${code}/meta/createdAt`, token);
      if (!createdAt || now - Number(createdAt) > ROOM_TTL_MS) {
        deletes[`rooms/${code}`] = null;
        deletes[`room_secrets/${code}`] = null;
      }
    })
  );

  // Dọn thêm các bản ghi đáp án mồ côi nếu phòng đã bị xóa
  if (secretsShallow) {
    Object.keys(secretsShallow).forEach((code) => {
      if (!roomsShallow || !roomsShallow[code]) {
        deletes[`room_secrets/${code}`] = null;
      }
    });
  }

  if (Object.keys(deletes).length > 0) {
    await rtdbRequest("", token, "PATCH", deletes);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/grade" && request.method === "POST") {
      try {
        const { roomCode, uid, qIndex, action, choice } = await request.json();
        if (!roomCode || !uid || typeof qIndex !== "number") {
          return Response.json({ error: "Thiếu dữ liệu trận đấu" }, { status: 400 });
        }

        const token = await getFirebaseAdminToken(env);
        const [secretAnswer, meta, question, player, deadlines] = await Promise.all([
          rtdbRequest(`room_secrets/${roomCode}/answers/${qIndex}`, token),
          rtdbRequest(`rooms/${roomCode}/meta`, token),
          rtdbRequest(`rooms/${roomCode}/questions/${qIndex}`, token),
          rtdbRequest(`rooms/${roomCode}/players/${uid}`, token),
          rtdbRequest(`rooms/${roomCode}/deadlines/${qIndex}`, token)
        ]);

        if (secretAnswer === null || !meta || !player) {
          return Response.json({ error: "Không tìm thấy dữ liệu phòng đấu" }, { status: 404 });
        }

        if (action === "fifty") {
          const totalOpts = question?.options?.length || 4;
          const wrongIndices = [];
          for (let i = 0; i < totalOpts; i++) {
            if (i !== secretAnswer) wrongIndices.push(i);
          }
          wrongIndices.sort(() => Math.random() - 0.5);
          return Response.json({ eliminated: wrongIndices.slice(0, 2) });
        }

        if (action === "deadline") {
          await rtdbRequest(`rooms/${roomCode}/deadlines/${qIndex}/${uid}`, token, "PUT", {
            senderName: player.name || "Đồng nghiệp",
            sentAt: Date.now()
          });
          return Response.json({ ok: true });
        }

        const existingAns = await rtdbRequest(`rooms/${roomCode}/answers/${qIndex}/${uid}`, token);
        if (existingAns !== null) {
          return Response.json({
            isCorrect: existingAns.isCorrect,
            correctIndex: secretAnswer,
            score: player.score || 0,
            streak: player.streak || 0
          });
        }

        const baseDurationSec = question?.type === "true_false" ? 6 : 12;
        const attackerCount = deadlines
          ? Object.keys(deadlines).filter((attackerId) => attackerId !== uid).length
          : 0;
        const effectiveDurationMs = Math.max(3000, (baseDurationSec - attackerCount * 3) * 1000);

        const qStartTime = meta.qStartTime || Date.now();
        const elapsedMs = Math.max(0, Date.now() - qStartTime);

        let newScore = player.score || 0;
        let newStreak = player.streak || 0;
        let isCorrect = false;

        if (action === "skip") {
          newScore += 80;
          isCorrect = true;
        } else {
          isCorrect = Number(choice) === Number(secretAnswer) && elapsedMs <= effectiveDurationMs + 1200;
          if (isCorrect) {
            newStreak += 1;
            const speedBonus = Math.max(10, Math.round((effectiveDurationMs - elapsedMs) / 100));
            newScore += 100 + speedBonus + newStreak * 15;
          } else {
            newStreak = 0;
          }
        }

        await Promise.all([
          rtdbRequest(`rooms/${roomCode}/answers/${qIndex}/${uid}`, token, "PUT", {
            choice: action === "skip" ? -2 : choice,
            elapsedMs,
            isCorrect
          }),
          rtdbRequest(`rooms/${roomCode}/players/${uid}`, token, "PATCH", {
            score: newScore,
            streak: newStreak
          })
        ]);

        return Response.json({
          isCorrect,
          correctIndex: secretAnswer,
          score: newScore,
          streak: newStreak
        });
      } catch (err) {
        return Response.json({ error: err.message }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(cleanupExpiredRooms(env));
  }
};