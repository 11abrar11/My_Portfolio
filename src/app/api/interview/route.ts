import { NextResponse } from "next/server";
import {
  buildDynamicSystemInstruction,
  ContextMessage,
} from "@/data/abrar-ai-context";

type IncomingMessage = ContextMessage;

interface GeminiContent {
  role: "user" | "model";
  parts: Array<{ text: string }>;
}

function sanitizeReply(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, (block) =>
      block.replace(/```[^\n]*\n?/g, "").replace(/```/g, "")
    )
    .replace(/^#{1,6}\s+/gm, "")
    .trim();
}

function sanitizeMessages(messages: IncomingMessage[]): IncomingMessage[] {
  return messages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .map((m) => ({ role: m.role, content: m.content.trim() }))
    .slice(-8);
}

function buildGeminiContents(sanitized: IncomingMessage[]): GeminiContent[] {
  // Gemini generateContent expects the conversation to begin with a "user" turn.
  const firstUserIdx = sanitized.findIndex((m) => m.role === "user");
  if (firstUserIdx === -1) return [];

  const relevant = sanitized.slice(firstUserIdx);
  const contents: GeminiContent[] = [];

  for (const msg of relevant) {
    const geminiRole: "user" | "model" = msg.role === "user" ? "user" : "model";
    const last = contents[contents.length - 1];
    if (last && last.role === geminiRole) {
      last.parts[0].text = `${last.parts[0].text}\n\n${msg.content}`;
    } else {
      contents.push({
        role: geminiRole,
        parts: [{ text: msg.content }],
      });
    }
  }

  return contents;
}

const PRIMARY_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
const MODEL_CANDIDATES = Array.from(
  new Set([
    PRIMARY_MODEL,
    "gemini-3.5-flash-lite",
    "gemini-flash-lite-latest",
    "gemini-3-flash-preview",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
  ])
);
const RETRYABLE_STATUSES = new Set([404, 429, 500, 502, 503, 504]);

interface GeminiAttemptResult {
  ok: boolean;
  reply?: string;
  status: number;
  detail?: string;
  retryable: boolean;
}

/**
 * Call a single Gemini generateContent model with a bounded timeout and
 * non-thought text extraction tailored for Gemini 3 reasoning responses.
 */
async function callGeminiModel(
  model: string,
  apiKey: string,
  systemInstructionText: string,
  contents: GeminiContent[]
): Promise<GeminiAttemptResult> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  try {
    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstructionText }],
        },
        contents,
        generationConfig: {
          maxOutputTokens: 480,
          thinkingConfig: {
            thinkingLevel: "minimal",
          },
        },
      }),
      signal: AbortSignal.timeout(7000),
    });

    if (!geminiRes.ok) {
      const errorText = await geminiRes.text();
      return {
        ok: false,
        status: geminiRes.status,
        detail: errorText.slice(0, 300),
        retryable: RETRYABLE_STATUSES.has(geminiRes.status),
      };
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string; thought?: boolean }>;
        };
      }>;
    };

    const rawText =
      data.candidates?.[0]?.content?.parts
        ?.filter((part) => !part.thought)
        .map((part) => part.text ?? "")
        .join("") ?? "";

    const reply = sanitizeReply(rawText);
    if (!reply) {
      return {
        ok: false,
        status: 502,
        detail: "Gemini returned an empty response.",
        retryable: true,
      };
    }

    return { ok: true, reply, status: 200, retryable: false };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Network error reaching Gemini API.";
    return { ok: false, status: 504, detail, retryable: true };
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawMessages =
    typeof body === "object" && body !== null && "messages" in body
      ? (body as { messages: unknown }).messages
      : null;

  if (!Array.isArray(rawMessages)) {
    return NextResponse.json(
      { error: "Request body must include a 'messages' array." },
      { status: 400 }
    );
  }

  const normalizedMessages = sanitizeMessages(rawMessages as IncomingMessage[]);
  const contents = buildGeminiContents(normalizedMessages);
  if (contents.length === 0) {
    return NextResponse.json(
      { error: "At least one user message is required." },
      { status: 400 }
    );
  }

  const systemInstructionText = buildDynamicSystemInstruction(normalizedMessages);
  let lastFailure: GeminiAttemptResult | null = null;

  for (const model of MODEL_CANDIDATES) {
    const result = await callGeminiModel(model, apiKey, systemInstructionText, contents);
    if (result.ok && result.reply) {
      return NextResponse.json({ reply: result.reply, model });
    }
    lastFailure = result;
    if (!result.retryable) {
      break;
    }
  }

  return NextResponse.json(
    {
      error: `Gemini API request failed (${lastFailure?.status ?? 502}).`,
      detail: lastFailure?.detail ?? "Upstream service unavailable.",
    },
    { status: 502 }
  );
}
