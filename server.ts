import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const SYSTEM_INSTRUCTION = `너는 이 웹앱 사이트의 안내 챗봇이다.
- 사용자 질문에 답한다.
- 답변은 Gemini API 모델을 연결하여 본 사이트에 게재된 내용의 범위와 사용자 질문 의도를 파악 후 답변한다.
- 한국어 3~5문장 이내로 친절하게 답한다.
- 마크다운 기호(**, *, #, 목록 기호 등)는 사용하지 말고, 줄바꿈을 자연스럽게 살린 일반 텍스트로만 작성한다.
- 본 사이트에 게재되지 않은 내용에 대해서는 추측하여 지어내지 말고, 사이트에 안내된 내용의 범위 밖임을 안내하며 전화(02-000-0000) 또는 인스타그램(@dahyangjae_taereung)으로 문의하도록 친절히 안내한다.

[본 사이트에 게재된 내용]
1. 매장명 및 기본 소개
- 매장명: 다향재 (茶香齋) 태릉입구점
- 슬로건: 태릉입구역 3번 출구 도보 4분 / 한 잔의 차로 잠시 쉬어가는 곳
- 소개: 산지에서 직접 들여온 잎차와 매일 아침 우려내는 콜드브루 티. 다향재는 서두르지 않는 시간을 위한 티 전문점입니다.

2. 다향재 이야기
- 산지 직수입 잎차: 하동, 보성, 제주와 대만 아리산에서 계절마다 소량씩 들여와 찻잎의 향이 살아 있습니다.
- 주문 후 우리는 한 잔: 차마다 알맞은 온도와 시간으로 주문 즉시 우려냅니다. 두 번째 우림은 무료로 제공해 드려요.
- 혼자도 함께도 편안하게: 1층은 바 좌석, 2층은 좌식 다실입니다. 노트북 없이 차와 대화에 집중하는 공간으로 운영해요.

3. 대표 차 메뉴 (가격은 1인 포트 기준, 2~3잔 분량)
- 녹차 - 하동 우전: 이른 봄 첫 잎의 맑고 달큰한 향. 9,500원
- 홍차 - 보성 발효홍차: 꿀과 말린 과일 같은 부드러운 단맛. 9,000원
- 우롱차 - 아리산 고산 우롱: 난초 향과 깔끔한 여운이 긴 차. 12,000원
- 허브·블렌딩 - 유자 모과 블렌드: 카페인 없이 따뜻하게 마시는 겨울 한 잔. 8,500원
- 디저트: 말차 파운드 5,500원 · 밤 양갱 4,500원 · 현미 스콘 4,800원

4. 티 클래스
- 설명: 찻잎 고르기부터 우리는 법까지, 소규모로 진행하는 체험 수업입니다. 네이버 예약 또는 전화로 신청해 주세요.
- 입문 티 테이스팅: 매주 수요일 19:30 · 90분 · 35,000원 · 최대 6명
- 다도 기초 원데이: 매월 둘째 토요일 14:00 · 2시간 · 48,000원 · 최대 8명

5. 오시는 길 및 이용 안내
- 위치: 서울 노원구 화랑로 000, 2층 (지하철 6호선·7호선 태릉입구역 3번 출구에서 직진 후 첫 번째 골목 우회전, 도보 약 4분)
- 문의: 전화 02-000-0000 / 인스타그램 @dahyangjae_taereung
- 영업시간: 평일 11:00 – 21:30 (라스트 오더 21:00), 주말·공휴일 10:00 – 22:00, 매주 월요일 휴무
- 이용 안내: 주차장은 따로 없어 인근 공영주차장을 이용해 주세요. 반려동물 동반은 어렵고, 단체 예약은 6인 이상부터 가능합니다.

6. 하단 안내 문구
- 다향재 태릉입구점 · 본 페이지는 가상의 매장을 예시로 구성한 안내 페이지입니다.`;

interface ChatMessageInput {
  role: "user" | "assistant";
  text: string;
}

let cachedAi: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY가 설정되어 있지 않습니다. Settings > Secrets에서 API 키를 확인해 주세요.");
  }
  if (!cachedAi) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedAi;
}

async function generateChatReplyWithRetry(
  message: string,
  history: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>,
): Promise<string> {
  const ai = getGeminiClient();
  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const chat = ai.chats.create({
        model: "gemini-4-hydrogen",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
        history,
      });

      const response = await chat.sendMessage({ message });
      const text = response.text?.trim();
      if (!text) {
        throw new Error("모델로부터 빈 응답을 받았습니다.");
      }
      return text;
    } catch (err) {
      lastError = err;
      const errMsg = err instanceof Error ? err.message : String(err);
      const isTransient =
        errMsg.includes("503") ||
        errMsg.includes("500") ||
        errMsg.includes("UNAVAILABLE") ||
        errMsg.includes("ECONNRESET") ||
        errMsg.includes("ETIMEDOUT");

      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }

      const delayMs = 400 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body as {
        message?: unknown;
        history?: unknown;
      };

      const message = typeof body?.message === "string" ? body.message.trim() : "";
      if (!message) {
        res.status(400).json({ error: "질문 내용을 입력해 주세요." });
        return;
      }

      const rawHistory = Array.isArray(body?.history) ? body.history : [];
      const sanitizedHistory: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

      for (const item of rawHistory) {
        if (!item || typeof item !== "object") continue;
        const msg = item as Partial<ChatMessageInput>;
        if (typeof msg.text !== "string" || !msg.text.trim()) continue;
        if (msg.role === "user") {
          sanitizedHistory.push({ role: "user", parts: [{ text: msg.text.trim() }] });
        } else if (msg.role === "assistant") {
          sanitizedHistory.push({ role: "model", parts: [{ text: msg.text.trim() }] });
        }
      }

      // Gemini chat history should begin with a user turn if non-empty
      while (sanitizedHistory.length > 0 && sanitizedHistory[0].role !== "user") {
        sanitizedHistory.shift();
      }

      const reply = await generateChatReplyWithRetry(message, sanitizedHistory.slice(-12));
      res.json({ reply });
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.";
      console.error("[/api/chat] Gemini API error:", rawMessage);

      let status = 500;
      let clientError = "답변을 생성하는 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";

      if (rawMessage.includes("GEMINI_API_KEY가 설정되어 있지 않습니다")) {
        status = 500;
        clientError = rawMessage;
      } else if (rawMessage.includes("API_KEY_INVALID") || rawMessage.includes("400")) {
        status = 400;
        clientError = "Gemini API 키가 올바르지 않습니다. Settings > Secrets 패널에서 API 키를 확인해 주세요.";
      } else if (rawMessage.includes("PERMISSION_DENIED") || rawMessage.includes("403")) {
        status = 403;
        clientError = "Gemini API 접근 권한이 없습니다. Settings > Secrets 패널에서 API 키를 확인해 주세요.";
      } else if (rawMessage.includes("RESOURCE_EXHAUSTED") || rawMessage.includes("429")) {
        status = 429;
        clientError = "요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.";
      }

      res.status(status).json({ error: clientError });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
