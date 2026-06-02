"use client";

import { useCallback, useState } from "react";
import type { ChatMessage } from "@/lib/types";

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Welcome to SOLACE. I'm your concierge — I can help you find the right treatment, share our hours, or guide you to booking. What brings you in today?",
};

/**
 * Shared concierge brain. Both the text chat widget and the voice agent
 * call this so they speak with one voice (and one /api/chat endpoint).
 */
export function useConcierge() {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [isThinking, setIsThinking] = useState(false);

  const send = useCallback(
    async (text: string): Promise<string> => {
      const trimmed = text.trim();
      if (!trimmed) return "";

      const userMsg: ChatMessage = { role: "user", content: trimmed };
      const history = [...messages, userMsg];
      setMessages(history);
      setIsThinking(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const data = (await res.json()) as { reply?: string };
        const reply =
          data.reply?.trim() ||
          "Forgive me — could you say that once more?";
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        return reply;
      } catch {
        const reply =
          "I seem to have drifted off for a moment. Please try again shortly.";
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        return reply;
      } finally {
        setIsThinking(false);
      }
    },
    [messages],
  );

  return { messages, isThinking, send };
}
