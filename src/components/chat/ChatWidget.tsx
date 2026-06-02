"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X, Phone } from "lucide-react";
import { useConcierge } from "@/hooks/useConcierge";
import { VoiceAgent } from "@/components/voice/VoiceAgent";
import { cn } from "@/lib/utils";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const { messages, isThinking, send } = useConcierge();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isThinking, open]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || isThinking) return;
    setDraft("");
    await send(text);
  };

  return (
    <>
      {/* Launcher */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-cocoa text-ivory shadow-xl transition-transform hover:scale-105"
        aria-label={open ? "Close chat" : "Chat with SOLACE"}
        whileTap={{ scale: 0.94 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-[60] flex h-[32rem] w-[min(24rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-ivory shadow-2xl"
          >
            {/* Header */}
            <div className="section-dark flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-serif text-xl tracking-[0.2em]">SOLACE</p>
                <p className="text-[0.65rem] uppercase tracking-nav text-ivory/60">
                  Concierge · usually instant
                </p>
              </div>
              <button
                onClick={() => setVoiceOpen(true)}
                className="flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-[0.65rem] uppercase tracking-nav text-cocoa transition-transform hover:scale-105"
                aria-label="Talk to SOLACE by voice"
              >
                <Phone size={14} /> Call
              </button>
            </div>

            {/* History */}
            <div ref={scrollRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto bg-beige/30 p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <p
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "rounded-br-sm bg-cocoa text-ivory"
                        : "rounded-bl-sm bg-ivory text-cocoa shadow-sm",
                    )}
                  >
                    {m.content}
                  </p>
                </div>
              ))}
              {isThinking && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-ivory px-4 py-3 shadow-sm">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-taupe"
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-border bg-ivory p-3"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about a treatment…"
                className="flex-1 bg-transparent px-2 text-sm text-cocoa outline-none placeholder:text-taupe"
                aria-label="Message"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isThinking}
                className="grid h-9 w-9 place-items-center rounded-full bg-cocoa text-ivory transition-opacity disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {voiceOpen && <VoiceAgent onClose={() => setVoiceOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
