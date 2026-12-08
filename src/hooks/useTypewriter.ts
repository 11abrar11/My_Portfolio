/**
 * useTypewriter — streams text character by character, simulating human typing
 * without triggering synchronous setState inside effects.
 */

import { useState, useEffect, useRef } from "react";

interface TypewriterOptions {
  text: string;
  baseSpeed?: number;
  enabled?: boolean;
  onComplete?: (completedText: string) => void;
}

interface TypewriterState {
  displayed: string;
  done: boolean;
}

export function useTypewriter({
  text,
  baseSpeed = 18,
  enabled = true,
  onComplete,
}: TypewriterOptions): TypewriterState {
  const [progress, setProgress] = useState<{ sourceText: string; count: number }>({
    sourceText: "",
    count: 0,
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!enabled || !text) return;

    let index = 0;

    function tick() {
      if (index >= text.length) {
        onCompleteRef.current?.(text);
        return;
      }

      const nextIndex = index + 1;
      const char = text[index];
      index = nextIndex;

      setProgress({ sourceText: text, count: nextIndex });

      let delay = baseSpeed;
      if (char === "." || char === "!" || char === "?") delay = baseSpeed * 8;
      else if (char === "," || char === ":" || char === ";") delay = baseSpeed * 4;
      else if (char === "\n") delay = baseSpeed * 3;
      else if (char === " ") delay = baseSpeed * 0.6;
      delay += (Math.random() - 0.5) * baseSpeed * 0.4;

      timerRef.current = setTimeout(tick, Math.max(4, delay));
    }

    timerRef.current = setTimeout(tick, 80);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [text, baseSpeed, enabled]);

  if (!enabled || !text || progress.sourceText !== text) {
    return { displayed: "", done: false };
  }

  return {
    displayed: text.slice(0, progress.count),
    done: progress.count >= text.length,
  };
}
