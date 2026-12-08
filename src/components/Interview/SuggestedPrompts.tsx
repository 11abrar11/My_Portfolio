"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SuggestedPrompt } from "@/data/interview-qa";

interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  onSelect: (prompt: SuggestedPrompt) => void;
  disabled?: boolean;
}

export function SuggestedPrompts({ prompts, onSelect, disabled }: SuggestedPromptsProps) {
  return (
    <div className="interview-prompts-wrap" role="list" aria-label="Suggested questions">
      <p className="text-xs text-white/55 mb-3 font-sans font-medium">
        Suggested prompts:
      </p>
      <div className="flex flex-wrap gap-2.5">
        {prompts.map((prompt, i) => (
          <motion.button
            key={prompt.id}
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
            onClick={() => !disabled && onSelect(prompt)}
            disabled={disabled}
            role="listitem"
            className={cn(
              "interview-prompt-chip",
              disabled && "opacity-40 cursor-not-allowed"
            )}
          >
            {prompt.question}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
