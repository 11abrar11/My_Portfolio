"use client";

/**
 * AIInterview — Section 02 ("Chat with Abrar AI")
 *
 * Split White (#F7F7F5) & Black (#050507) editorial layout with DP avatar,
 * dark frosted glassmorphic chat window straddling the split, suggested prompts on
 * the dark bottom-left, and a brief desktop GSAP scroll-pin pause so visitors stop
 * naturally at the chatbot.
 */

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";
import { ChatMessage } from "./ChatMessage";
import { SuggestedPrompts } from "./SuggestedPrompts";
import { INTRO_GREETING, SUGGESTED_PROMPTS, SuggestedPrompt } from "@/data/interview-qa";
import { Send } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Phase = "skeleton" | "intro-streaming" | "idle" | "thinking" | "streaming";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function getTimestamp(): string {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function AIInterview() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasTriggeredRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const [phase, setPhase] = useState<Phase>("skeleton");
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [activeAnswer, setActiveAnswer] = useState<string>("");
  const [inputValue, setInputValue] = useState("");
  const [askedPromptIds, setAskedPromptIds] = useState<Set<string>>(() => new Set());

  const isStreaming = phase === "streaming" || phase === "intro-streaming";
  const isThinking = phase === "thinking";
  const isBusy = isStreaming || isThinking || phase === "skeleton";

  const currentPrompts = useMemo(() => {
    return SUGGESTED_PROMPTS.filter((p) => !askedPromptIds.has(p.id));
  }, [askedPromptIds]);

  const handleStreamComplete = useCallback((finalizedText: string) => {
    if (!finalizedText) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: finalizedText,
        timestamp: getTimestamp(),
      },
    ]);
    setActiveAnswer("");
    setPhase("idle");
  }, []);

  const { displayed: streamedText, done: streamDone } = useTypewriter({
    text: activeAnswer,
    baseSpeed: 12,
    enabled: isStreaming && activeAnswer.length > 0,
    onComplete: handleStreamComplete,
  });

  const scrollToBottom = useCallback(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "auto",
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamedText, phase, scrollToBottom]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
      abortControllerRef.current?.abort();
    };
  }, []);

  useGSAP(
    () => {
      const entryTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (hasTriggeredRef.current) return;
          hasTriggeredRef.current = true;

          const timer = setTimeout(() => {
            setActiveAnswer(INTRO_GREETING);
            setPhase("intro-streaming");
          }, 220);

          timersRef.current.push(timer);
        },
      });

      const mm = gsap.matchMedia();

      // Phone-only entrance reveal without changing desktop layout/sticky stage
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        if (chatWindowRef.current) {
          gsap.fromTo(
            chatWindowRef.current,
            { opacity: 0.25, y: 24, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: chatWindowRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });

      return () => {
        entryTrigger.kill();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const sendQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed || isBusy) return;

      const userTurn: ChatTurn = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: getTimestamp(),
      };

      const nextHistory = [...messages, userTurn];
      setMessages(nextHistory);
      setInputValue("");
      setPhase("thinking");

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const res = await fetch("/api/interview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        const data = (await res.json()) as { reply?: string; error?: string };

        if (!res.ok || !data.reply) {
          const fallbackMsg =
            res.status === 503
              ? "Abrar AI's live Gemini endpoint is waiting for `GEMINI_API_KEY` on the server. Meanwhile, you can explore all **12 projects** and my **10-step workflow** right below."
              : data.error ||
                "Unable to reach the Gemini interview service right now. Please try again shortly.";

          setActiveAnswer(fallbackMsg);
          setPhase("streaming");
          return;
        }

        setActiveAnswer(data.reply);
        setPhase("streaming");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setActiveAnswer(
          "Network error while contacting Abrar AI. Please check your connection and try again."
        );
        setPhase("streaming");
      }
    },
    [isBusy, messages]
  );

  const handlePromptSelect = useCallback(
    (prompt: SuggestedPrompt) => {
      if (isBusy) return;
      setAskedPromptIds((prev) => new Set(prev).add(prompt.id));
      void sendQuestion(prompt.question);
    },
    [isBusy, sendQuestion]
  );

  const handleInputSubmit = useCallback(() => {
    if (!inputValue.trim() || isBusy) return;
    void sendQuestion(inputValue);
  }, [inputValue, isBusy, sendQuestion]);

  return (
    <section ref={sectionRef} id="interview" className="interview-section">
      {/* Pinned 100vh stage on desktop (NO CSS position: sticky) */}
      <div ref={stageRef} className="interview-stage">
        {/* Split White (#F7F7F5) Top / Black (#050507) Bottom Backdrop */}
        <div className="interview-split-top" aria-hidden="true" />
        <div className="interview-split-bottom" aria-hidden="true" />

        <div className="interview-inner">
          {/* Left Side: White Header Zone + Dark Suggested Prompts Zone */}
          <div className="interview-left-col">
            <div className="interview-header">
              <span className="interview-label">
                02 / AI INTERVIEW — CHAT WITH ABRAR AI
              </span>
              <div className="interview-heading-row">
                <h2 className="interview-heading">CHAT WITH ABRAR AI</h2>
                <span className="interview-live-pill">
                  <span className="interview-status-dot" />
                  <span>LIVE SESSION</span>
                </span>
              </div>
              <p className="interview-subheading">
                Ask me anything about my projects, architecture decisions, or PRD-to-deployment workflow.
              </p>
            </div>

            {/* Suggested Prompts sit over the dark bottom-left zone */}
            {phase !== "skeleton" && currentPrompts.length > 0 && (
              <div className="interview-prompts-left">
                <SuggestedPrompts
                  prompts={currentPrompts}
                  onSelect={handlePromptSelect}
                  disabled={isBusy}
                />
              </div>
            )}
          </div>

          {/* Right Side: Dark Frosted Glassmorphic Chat Window straddling White/Black */}
          <div ref={chatWindowRef} className="interview-chat-window">
            <div className="interview-chrome">
              <div className="interview-chrome-title">
                <div className="interview-chrome-dp">
                  <Image
                    src="/me.png"
                    alt="Abrar AI"
                    width={28}
                    height={28}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span>Abrar AI</span>
                <span className="interview-chrome-subtitle">• Gemini 3.5 Flash Lite</span>
              </div>
              <div className="interview-status-badge">
                <span className="interview-status-dot" />
                <span>Online</span>
              </div>
            </div>

            <div
              ref={chatScrollRef}
              className="interview-messages"
              role="log"
              aria-live="polite"
              data-lenis-prevent="true"
            >
              <AnimatePresence mode="popLayout">
                {phase === "skeleton" && (
                  <motion.div
                    key="skeleton"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="interview-skeleton-wrap"
                  >
                    <div className="interview-skeleton skeleton-short" />
                    <div className="interview-skeleton skeleton-long" />
                    <div className="interview-skeleton skeleton-medium" />
                  </motion.div>
                )}

                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
                  >
                    <ChatMessage
                      role={msg.role}
                      content={msg.content}
                      timestamp={msg.timestamp}
                    />
                  </motion.div>
                ))}

                {isThinking && (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChatMessage
                      role="assistant"
                      content=""
                      timestamp={getTimestamp()}
                      thinking
                    />
                  </motion.div>
                )}

                {isStreaming && streamedText && (
                  <motion.div
                    key="stream"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChatMessage
                      role="assistant"
                      content={streamedText}
                      timestamp={getTimestamp()}
                      streaming={!streamDone}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="interview-input-bar">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleInputSubmit()}
                placeholder="Ask Abrar anything..."
                disabled={isBusy}
                className="interview-input"
                aria-label="Ask Abrar AI a question"
              />
              <button
                type="button"
                onClick={handleInputSubmit}
                disabled={!inputValue.trim() || isBusy}
                className="interview-send-btn"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
