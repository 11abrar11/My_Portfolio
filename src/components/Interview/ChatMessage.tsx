"use client";

/**
 * ChatMessage — renders a single message bubble inside the dark frosted glass chat window.
 * Assistant bubbles use Mohammed Abrar Hussain's DP (/me.png) and label.
 */

import { memo } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  streaming?: boolean;
  thinking?: boolean;
}

function renderContent(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const nodes: React.ReactNode[] = [];

  lines.forEach((line, li) => {
    if (line.trim() === "") {
      nodes.push(<br key={`br-${li}`} />);
      return;
    }

    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    const inline = parts.map((part, pi) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={pi}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={pi}>{part.slice(1, -1)}</em>;
      }
      return <span key={pi}>{part}</span>;
    });

    nodes.push(
      <span key={`line-${li}`} className="block">
        {inline}
      </span>
    );
  });

  return nodes;
}

export const ChatMessage = memo(function ChatMessage({
  role,
  content,
  timestamp,
  streaming = false,
  thinking = false,
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={cn("flex gap-3 w-full", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="interview-avatar interview-avatar-dp flex-shrink-0 mt-1" aria-hidden="true">
          <Image
            src="/me.png"
            alt="Abrar AI"
            width={32}
            height={32}
            className="w-full h-full object-cover object-top"
          />
        </div>
      )}

      <div className={cn("flex flex-col gap-1 max-w-[84%]", isUser && "items-end")}>
        <div
          className={cn(
            "interview-bubble",
            isUser ? "interview-bubble-user" : "interview-bubble-assistant"
          )}
        >
          {!isUser && <span className="interview-bubble-sender">Abrar AI:</span>}
          {thinking ? (
            <div className="interview-thinking" aria-label="Thinking">
              <span />
              <span />
              <span />
            </div>
          ) : (
            <div className="interview-content">
              {renderContent(content)}
              {streaming && <span className="interview-cursor" aria-hidden="true" />}
            </div>
          )}
        </div>
        <span className="text-[11px] text-white/40 px-1">{timestamp}</span>
      </div>

      {isUser && (
        <div className="interview-avatar interview-avatar-user flex-shrink-0 mt-1" aria-hidden="true">
          <span className="text-[11px] font-bold text-white/85">You</span>
        </div>
      )}
    </div>
  );
});
