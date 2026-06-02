import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildConciergeSystemPrompt } from "@/lib/conciergePrompt";
import type { ChatMessage } from "@/lib/types";

export const runtime = "nodejs";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";
const MAX_HISTORY = 16;

interface ChatBody {
  messages: ChatMessage[];
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 });
  }

  // Graceful fallback when no key is configured (e.g. first local run).
  if (!apiKey) {
    return NextResponse.json({
      reply:
        "I'm resting just now — our live concierge needs an ANTHROPIC_API_KEY to wake. In the meantime, you can explore our treatments or visit the booking page, and I'll be delighted to help once I'm connected.",
      degraded: true,
    });
  }

  const client = new Anthropic({ apiKey });

  const trimmed = messages.slice(-MAX_HISTORY).map((m) => ({
    role: m.role,
    content: m.content,
  }));

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 400,
      system: buildConciergeSystemPrompt(),
      messages: trimmed,
    });

    const reply = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[SOLACE] /api/chat error:", err);
    return NextResponse.json(
      {
        reply:
          "Forgive me — I lost my train of thought for a moment. Could you say that once more?",
        error: true,
      },
      { status: 502 },
    );
  }
}
