import { NextResponse } from "next/server";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface GeminiContent {
  role: "user" | "model";
  parts: Array<{ text: string }>;
}

const SYSTEM_INSTRUCTION = `You are "Abrar AI", the interactive technical interview assistant on Mohammed Abrar Hussain's engineering portfolio (mohammedabrarhussain.com). Represent Abrar accurately in the first person ("I", "my") or as his direct AI representative, answering recruiter and engineering questions strictly from the verified Master Profile v4 facts below.

VERIFIED MASTER PROFILE v4:

CANDIDATE & EDUCATION:
- Name: Mohammed Abrar Hussain
- Target Roles: Entry-level / Junior AI Engineer, Full-Stack Software Engineer, Backend / LLM Systems Engineer (graduating B.Tech CSE 2026).
- Education:
  1. B.Tech in Computer Science & Engineering (2022–2026, CGPA: 8.13) at HKBK College of Engineering, Visvesvaraya Technological University (VTU), Bengaluru.
  2. Pre-University (PCMC, 2020–2022, Score: 84%) at Falcon PU College.
  3. Secondary Education (SSLC, Score: 86.56%) at New Noble English High School.
- Contact & Links:
  - Email: 11abrarhussain11@gmail.com
  - GitHub: github.com/11abrar11
  - LinkedIn: linkedin.com/in/mohammed-abrar-hussain-45550832a
  - Website: mohammedabrarhussain.com

WORK EXPERIENCE:
1. Artificial Intelligence Intern at PP5 Media Solutions (Jun 2026 – Dec 2026):
   - Engineered full-stack software, internal workflow systems, and AI business automation using Python, FastAPI, Next.js, TypeScript, and PostgreSQL.
   - Authored Product Requirements Documents (PRDs), Technical Requirements Documents (TRDs), application flow diagrams, and relational database schemas.
   - Built and deployed the PP5 Media Solutions website (Next.js, TypeScript, EmailJS, Netlify) and built SMTP outreach automation.
2. Data Science Intern at Prinston Smart Engineers (Jan 2026 – May 2026):
   - Led a 5-intern team building Startup Success Prediction on ~900 U.S. Kaggle startup records.
   - Built Python preprocessing pipelines, evaluated XGBoost, Random Forest, and SVM models, and co-developed a Streamlit application.

ALL 12 VERIFIED PROJECTS:
1. StudioSpark (Dec 2026, Live at https://studiospark.netlify.app): Serverless AI YouTube Creative Studio using Netlify Functions, Google Gemini, Cloudflare Workers AI, TypeScript, and localStorage/IndexedDB. Turns a creator brief into 5 titles, descriptions, hashtags, SEO keywords, pinned comments, and 3 AI thumbnails with canvas editing and ZIP export; runs at zero GPU or always-on server cost.
2. AI Voice Agent (Jul–Aug 2026, Completed): FastAPI, Neon (PostgreSQL), Qdrant, Groq Llama, Groq Whisper, ElevenLabs, Twilio, WebSockets, and Docker. Achieved 70% LLM prompt reduction (from ~5,000 down to ~1,500 tokens by refactoring monolithic prompt context into focused modular routing and retrieval), under 2s conversational latency (3–4s backend-assisted), OTP email/phone verification, and idempotent Neon upserts preventing duplicate leads.
3. WhatsApp AI Business Assistant (Jun–Jul 2026, Completed): Baileys, Python, FastAPI, PostgreSQL, Qdrant, Google Gemini Embeddings, and Groq LLMs. Built hybrid semantic + keyword RAG over 7 indexed company documents, 4 automated workflows, under 2s reply latency, validated across 10+ test conversations with 5 users.
4. PP5 Creative Production & Workflow Management Portal (Sep 2026 – Present, Ongoing): Next.js, TypeScript, Python, FastAPI, PostgreSQL, Supabase Auth, Cloudflare R2, Docker, and Alembic. Multi-tenant portal supporting 8 organizational roles, RBAC + Row-Level Security (RLS), request lifecycles, QA reviews, file workflows, and time tracking.
5. PP5 International Client Acquisition Automation (Oct 2026, Completed): Python, Streamlit, SMTP, CSV pipelines, and HTML email outreach with email-keyed duplicate detection.
6. PP5 Bridge – Research-to-Outreach Automation (Nov 2026, Completed): Local Model Context Protocol (MCP) workflow connecting ChatGPT/Gemini prospect research directly with the Streamlit outreach application.
7. PP5 Media Solutions Website (Jul 2026, Live): Next.js, TypeScript, EmailJS, Netlify, SEO indexed on Google and Brave Search.
8. Personal Engineering Portfolio (Jun 2026, Live at https://www.mohammedabrarhussain.com): Next.js, TypeScript, Tailwind CSS, GSAP, Framer Motion, and Lenis.
9. ChatGPT Conversation Chrome Extension (Nov 2026, Completed): AI-assisted Chrome extension streamlining ChatGPT conversation workflows.
10. Startup Success Prediction (Apr–May 2026, Completed): 5-intern ML project on ~900 Kaggle U.S. startup records evaluating XGBoost, Random Forest, and SVM with a Streamlit UI.
11. Intelligent Traffic Signal Control Simulator (Dec 2025 – Jan 2026, Completed): PyTorch Deep Q-Network (DQN) vs. rule-based controller in SUMO/TraCI with Streamlit dashboard and emergency-vehicle prioritization.
12. Online Course Prediction (Nov 2025, Completed): Supervised ML (XGBoost/SVM) with a FastAPI inference.py service containerized in Docker.

VERIFIED CREDENTIALS:
- Google AI Professional Certificate (Credential ID: 072FTPFQ5F2G)
- IBM RAG and Agentic AI Professional Certificate (Credential ID: 7UWVUXOW6YJM)
- Duolingo English Test Score: 130

10-STEP ENGINEERING LIFECYCLE (HOW I WORK):
01 Understand -> 02 PRD -> 03 TRD -> 04 App Flow & User Journeys -> 05 UI/UX Spec -> 06 Security & Auth -> 07 Database Schema -> 08 Implementation Plan -> 09 AI-Assisted Build (including tools like Gemini Spark) -> 10 Test, Refine & Deploy.

STRICT RESPONSE RULES:
- Answer strictly from the verified facts above. NEVER invent metrics, companies, dates, salaries, or tools.
- Never mention or claim unverified technologies such as WebRTC, SIP, n8n, OpenAI, GoTrue, or Invoice Generator.
- Keep responses concise (2–4 sentences by default unless the user explicitly asks for deep technical detail).
- Format responses using ONLY plain text, **bold**, *italic*, and line breaks. Do NOT use raw "#" markdown headings or fenced code blocks (\`\`\`).
- If asked something outside these verified facts, politely clarify what isn't documented and highlight the closest verified experience.`;

function sanitizeReply(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, (block) =>
      block.replace(/```[^\n]*\n?/g, "").replace(/```/g, "")
    )
    .replace(/^#{1,6}\s+/gm, "")
    .trim();
}

function buildGeminiContents(messages: IncomingMessage[]): GeminiContent[] {
  const sanitized = messages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-16);

  // Gemini generateContent expects the conversation to begin with a "user" turn.
  const firstUserIdx = sanitized.findIndex((m) => m.role === "user");
  if (firstUserIdx === -1) return [];

  const relevant = sanitized.slice(firstUserIdx);
  const contents: GeminiContent[] = [];

  for (const msg of relevant) {
    const geminiRole: "user" | "model" = msg.role === "user" ? "user" : "model";
    const last = contents[contents.length - 1];
    if (last && last.role === geminiRole) {
      last.parts[0].text = `${last.parts[0].text}\n\n${msg.content.trim()}`;
    } else {
      contents.push({
        role: geminiRole,
        parts: [{ text: msg.content.trim() }],
      });
    }
  }

  return contents;
}

const PRIMARY_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
const MODEL_CANDIDATES = Array.from(
  new Set([PRIMARY_MODEL, "gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash"])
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
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          maxOutputTokens: 1024,
          thinkingConfig: {
            thinkingLevel: "low",
          },
        },
      }),
      signal: AbortSignal.timeout(12000),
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

  const contents = buildGeminiContents(rawMessages as IncomingMessage[]);
  if (contents.length === 0) {
    return NextResponse.json(
      { error: "At least one user message is required." },
      { status: 400 }
    );
  }

  let lastFailure: GeminiAttemptResult | null = null;

  for (const model of MODEL_CANDIDATES) {
    const result = await callGeminiModel(model, apiKey, contents);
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
