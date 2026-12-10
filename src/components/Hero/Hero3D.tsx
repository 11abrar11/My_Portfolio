"use client";

/**
 * HeroParticles — ambient R3F canvas.
 * Warm golden sparkling aura behind the portrait + subtle blue atmospheric scatter.
 */

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

export default function HeroParticles() {
  const isMobileViewport = typeof window !== "undefined" && window.innerWidth < 1024;

  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={isMobileViewport ? [1, 1] : [1, 1.2]}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        style={{ pointerEvents: "none", background: "transparent" }}
      >
        <ambientLight intensity={0.25} />

        {/* Tier 1: Warm golden sparkles concentrated near center-right portrait */}
        <Sparkles
          count={isMobileViewport ? 24 : 52}
          scale={isMobileViewport ? [8, 9, 3] : [11, 8, 4]}
          position={isMobileViewport ? [0, -0.6, 0] : [1.8, 0, 0]}
          size={isMobileViewport ? 2.0 : 2.2}
          speed={0.22}
          opacity={0.55}
          color="#f5c451"
          noise={0.9}
        />

        {/* Tier 2: Bright champagne-gold flecks */}
        <Sparkles
          count={isMobileViewport ? 18 : 36}
          scale={isMobileViewport ? [9, 10, 4] : [14, 10, 5]}
          size={1.25}
          speed={0.14}
          opacity={0.38}
          color="#fde68a"
          noise={1.1}
        />

        {/* Tier 3: Subtle deep blue ambient depth particles */}
        <Sparkles
          count={isMobileViewport ? 14 : 32}
          scale={isMobileViewport ? [10, 11, 5] : [16, 12, 7]}
          size={1.5}
          speed={0.12}
          opacity={0.2}
          color="#60a5fa"
          noise={1}
        />
      </Canvas>
    </div>
  );
}
