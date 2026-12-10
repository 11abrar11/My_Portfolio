"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const glowX = useMotionValue(-100);
  const glowY = useMotionValue(-100);

  const springGlowX = useSpring(glowX, { stiffness: 180, damping: 22, mass: 0.45 });
  const springGlowY = useSpring(glowY, { stiffness: 180, damping: 22, mass: 0.45 });

  const [isHovering, setIsHovering] = useState(false);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const isTouchOrMobile =
      window.matchMedia("(pointer: coarse), (hover: none)").matches ||
      window.innerWidth < 1024;
    if (isTouchOrMobile) return;

    const updateMousePosition = (e: MouseEvent) => {
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
      glowX.set(e.clientX - 20);
      glowY.set(e.clientY - 20);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const nextHover = Boolean(target?.closest("a, button"));
      if (nextHover !== hoveringRef.current) {
        hoveringRef.current = nextHover;
        setIsHovering(nextHover);
      }
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [dotX, dotY, glowX, glowY]);

  return (
    <>
      <motion.div
        className="custom-cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: isHovering ? 1.5 : 1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
      <motion.div
        className="custom-cursor-glow"
        style={{ x: springGlowX, y: springGlowY }}
        animate={{ scale: isHovering ? 1.5 : 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </>
  );
}
