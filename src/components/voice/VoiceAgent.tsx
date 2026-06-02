"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, MicOff, PhoneOff, X } from "lucide-react";
import { VoiceOrb, type VoiceState } from "@/components/voice/VoiceOrb";
import { activeVoiceConfig } from "@/lib/voiceProvider";
import { useConcierge } from "@/hooks/useConcierge";
import { Button } from "@/components/ui/button";

/**
 * Voice call UI for the SOLACE concierge.
 *
 * Current provider: Web Speech API (browser) — zero-cost demo.
 *   - SpeechRecognition  → captures the guest's speech
 *   - SpeechSynthesis    → speaks the agent's reply in a calm demo voice
 *   - both routed through the same /api/chat brain as the text chat
 *
 * // TODO: swap to Vapi / Retell / OpenAI Realtime for production voice.
 * See lib/voiceProvider.ts — implement the chosen provider behind this same
 * component surface and select it via ACTIVE_VOICE_PROVIDER.
 */
export function VoiceAgent({ onClose }: { onClose: () => void }) {
  const { send } = useConcierge();
  const [state, setState] = useState<VoiceState>("idle");
  const [supported, setSupported] = useState(true);
  const [transcript, setTranscript] = useState("");
  const [caption, setCaption] = useState("");

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const activeRef = useRef(true);

  /* Pick a calm demo voice once voices are available. */
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;
      const preferred = activeVoiceConfig.preferredVoices ?? [];
      voiceRef.current =
        preferred
          .map((name) => voices.find((v) => v.name === name))
          .find(Boolean) ??
        voices.find((v) => v.lang.startsWith("en")) ??
        voices[0] ??
        null;
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  /* Detect support + set up recognition. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    const hasSynth = "speechSynthesis" in window;
    if (!Ctor || !hasSynth) {
      setSupported(false);
      return;
    }

    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    return () => {
      activeRef.current = false;
      recognition.abort();
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window)) return resolve();
      const utter = new SpeechSynthesisUtterance(text);
      if (voiceRef.current) utter.voice = voiceRef.current;
      utter.rate = 0.94;
      utter.pitch = 1.0;
      utter.volume = 1;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    });
  }, []);

  const listen = useCallback((): Promise<string> => {
    return new Promise((resolve) => {
      const recognition = recognitionRef.current;
      if (!recognition) return resolve("");
      let finalText = "";

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) finalText += res[0].transcript;
          else interim += res[0].transcript;
        }
        setTranscript(finalText || interim);
      };
      recognition.onerror = () => resolve(finalText);
      recognition.onend = () => resolve(finalText.trim());

      try {
        recognition.start();
      } catch {
        resolve("");
      }
    });
  }, []);

  /* One conversational turn: listen → think → speak → loop. */
  const runTurn = useCallback(async () => {
    if (!activeRef.current) return;
    setState("listening");
    setTranscript("");
    const heard = await listen();
    if (!activeRef.current) return;

    if (!heard) {
      setState("idle");
      return;
    }

    setState("thinking");
    setCaption("");
    const reply = await send(heard);
    if (!activeRef.current) return;

    setState("speaking");
    setCaption(reply);
    await speak(reply);
    if (!activeRef.current) return;

    // continue the conversation
    runTurn();
  }, [listen, send, speak]);

  const start = useCallback(async () => {
    activeRef.current = true;
    const intro =
      "Hello, and welcome to SOLACE. I'm here whenever you're ready — how may I help you find a little calm today?";
    setState("speaking");
    setCaption(intro);
    await speak(intro);
    runTurn();
  }, [speak, runTurn]);

  const hangUp = useCallback(() => {
    activeRef.current = false;
    recognitionRef.current?.abort();
    if (typeof window !== "undefined") window.speechSynthesis.cancel();
    setState("idle");
    onClose();
  }, [onClose]);

  const stateLabel: Record<VoiceState, string> = {
    idle: "Tap to begin",
    listening: "Listening…",
    thinking: "One moment…",
    speaking: "Speaking…",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] grid place-items-center bg-cocoa/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Voice concierge"
    >
      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-4 w-full max-w-md rounded-[2rem] bg-ivory p-10 text-center shadow-2xl"
      >
        <button
          onClick={hangUp}
          className="absolute right-5 top-5 text-cocoa/50 hover:text-cocoa"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <p className="eyebrow">Talk to SOLACE</p>
        <h2 className="mt-2 font-serif text-3xl font-light text-cocoa">
          Your Voice Concierge
        </h2>

        {!supported ? (
          <p className="mt-8 text-sm text-muted-foreground">
            Voice isn&apos;t supported in this browser. Please try Chrome or Safari,
            or chat with us by text instead.
          </p>
        ) : (
          <>
            <div className="mt-8 grid place-items-center">
              <VoiceOrb state={state} />
            </div>

            <p className="mt-6 text-sm uppercase tracking-nav text-taupe">
              {stateLabel[state]}
            </p>

            <div className="mt-3 min-h-[3.5rem]">
              <AnimatePresence mode="wait">
                {state === "listening" && transcript && (
                  <motion.p
                    key="transcript"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm italic text-cocoa/70"
                  >
                    “{transcript}”
                  </motion.p>
                )}
                {state === "speaking" && caption && (
                  <motion.p
                    key="caption"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm leading-relaxed text-cocoa/80"
                  >
                    {caption}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              {state === "idle" ? (
                <Button onClick={start} variant="sage" size="lg">
                  <Mic size={18} /> Begin
                </Button>
              ) : (
                <Button onClick={() => runTurn()} variant="outline" size="lg">
                  <MicOff size={18} /> My turn
                </Button>
              )}
              <Button
                onClick={hangUp}
                size="icon"
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                aria-label="End call"
              >
                <PhoneOff size={18} />
              </Button>
            </div>

            <p className="mt-6 text-[0.65rem] uppercase tracking-nav text-taupe/70">
              {activeVoiceConfig.label} · demo voice
            </p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
