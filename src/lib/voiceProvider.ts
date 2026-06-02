/*
 * Voice provider configuration.
 *
 * The default provider is "webspeech" — a zero-cost demo that uses the
 * browser's SpeechSynthesis (agent voice) + SpeechRecognition (user voice),
 * both routed through the same /api/chat brain as the text concierge.
 *
 * // TODO: swap to Vapi / Retell / OpenAI Realtime for production voice.
 * Add a new entry to VOICE_PROVIDERS, implement a matching client behind the
 * VoiceAgent component, and flip ACTIVE_VOICE_PROVIDER (or wire it to an env).
 */

export type VoiceProviderId = "webspeech" | "vapi" | "retell" | "openai-realtime";

export interface VoiceProviderConfig {
  id: VoiceProviderId;
  label: string;
  /** true when fully implemented and selectable in the UI */
  ready: boolean;
  /** Preferred SpeechSynthesis voice names, in priority order (webspeech only). */
  preferredVoices?: string[];
  notes?: string;
}

export const VOICE_PROVIDERS: Record<VoiceProviderId, VoiceProviderConfig> = {
  webspeech: {
    id: "webspeech",
    label: "Web Speech (demo)",
    ready: true,
    // Calm, warm-sounding voices commonly available across platforms.
    preferredVoices: [
      "Samantha",
      "Serena",
      "Google UK English Female",
      "Microsoft Aria Online (Natural) - English (United States)",
      "Karen",
      "Moira",
    ],
    notes: "Zero-cost browser demo. No custom voice; quality varies by OS.",
  },
  vapi: {
    id: "vapi",
    label: "Vapi",
    ready: false,
    notes: "// TODO: implement Vapi web client + ANTHROPIC/VAPI keys.",
  },
  retell: {
    id: "retell",
    label: "Retell",
    ready: false,
    notes: "// TODO: implement Retell web client.",
  },
  "openai-realtime": {
    id: "openai-realtime",
    label: "OpenAI Realtime",
    ready: false,
    notes: "// TODO: implement Realtime WebRTC session.",
  },
};

/** The provider the VoiceAgent currently uses. */
export const ACTIVE_VOICE_PROVIDER: VoiceProviderId = "webspeech";

export const activeVoiceConfig = VOICE_PROVIDERS[ACTIVE_VOICE_PROVIDER];
