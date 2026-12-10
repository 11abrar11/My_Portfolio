"use client";

import { RefObject, useEffect } from "react";

/**
 * Updates a DOM element's transform directly via requestAnimationFrame on mousemove
 * so pointer parallax never triggers React state re-renders.
 */
export function useMouseParallax<T extends HTMLElement>(
  targetRef: RefObject<T | null>,
  intensity: number = 0.4,
  maxDisplacementPx: number = 14
) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse), (hover: none)")
        .matches;

    if (prefersReducedMotion) return;

    const el = targetRef.current;
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const applyTransform = () => {
      rafId = null;
      const currentEl = targetRef.current;
      if (!currentEl) return;
      currentEl.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth - 0.5) * 2 * intensity;
      const normalizedY = (e.clientY / window.innerHeight - 0.5) * 2 * intensity;

      targetX = normalizedX * maxDisplacementPx;
      targetY = normalizedY * maxDisplacementPx;

      if (rafId === null) {
        rafId = requestAnimationFrame(applyTransform);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (el) {
        el.style.transform = "translate3d(0px, 0px, 0)";
      }
    };
  }, [targetRef, intensity, maxDisplacementPx]);
}
