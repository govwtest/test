import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const INITIAL_GREETING = "안녕하세요!  무엇이든 물어보세요.";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: INITIAL_GREETING,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const historyForRequest = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: historyForRequest,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "답변을 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
        );
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : "답변을 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: errorText,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="fixed right-4 bottom-4 sm:right-5 sm:bottom-5 z-50 flex flex-col items-end gap-3 max-w-[calc(100vw-32px)]">
      {isOpen && (
        <section
          aria-label="다향재 안내 챗봇"
          className="w-[calc(100vw-32px)] sm:w-[360px] h-[480px] max-h-[calc(100vh-110px)] bg-[#FBF9F3] border border-[#DAD3BE] rounded-2xl shadow-[0_12px_32px_rgba(38,48,42,0.22)] flex flex-col overflow-hidden"
        >
          <div className="bg-[#2F4A3A] text-[#F4F1E8] px-4 py-3 flex items-center justify-between">
            <div className="font-['Noto_Serif_KR',serif] font-bold text-[16px]">
              다향재 안내 챗봇
            </div>
            <button
              type="button"
              aria-label="챗봇 닫기"
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full text-[#F4F1E8] hover:bg-white/10 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[14px] leading-[1.6] whitespace-pre-wrap break-words ${
                    msg.role === "user"
                      ? "bg-[#2F4A3A] text-[#F4F1E8] rounded-br-sm"
                      : "bg-[#E7E1CF] text-[#26302A] rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[82%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm text-[14px] leading-[1.6] bg-[#E7E1CF] text-[#4A554E]">
                  답변을 준비하고 있어요…
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-[#DAD3BE] bg-[#FBF9F3] flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              aria-label="질문 입력"
              placeholder="질문을 입력해 주세요"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 min-w-0 h-11 px-3.5 bg-white border border-[#BDB59C] rounded-full text-[14px] text-[#26302A] placeholder:text-[#7A847D] focus:outline-none focus:border-[#2F4A3A]"
            />
            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={isLoading || !input.trim()}
              className="h-11 px-4 rounded-full bg-[#2F4A3A] text-[#F4F1E8] text-[14px] font-medium shrink-0 cursor-pointer hover:bg-[#243B2E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              전송
            </button>
          </div>
        </section>
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? "챗봇 닫기" : "챗봇 열기"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-12 px-5 rounded-full bg-[#2F4A3A] text-[#F4F1E8] border-2 border-[#D9C9A3] shadow-[0_6px_16px_rgba(38,48,42,0.28)] flex items-center gap-2 text-[15px] font-medium cursor-pointer hover:bg-[#243B2E] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>챗봇</span>
      </button>
    </div>
  );
}
