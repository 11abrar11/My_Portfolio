"use client";

/**
 * HeroParticles — ambient R3F canvas.
 * Warm golden sparkling aura behind the portrait + subtle blue atmospheric scatter.
 */

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

export default function HeroParticles() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.2]}
        gl={{ alpha: true, antialias: false }}
        style={{ pointerEvents: "none", background: "transparent" }}
      >
        <ambientLight intensity={0.25} />

        {/* Tier 1: Warm golden sparkles concentrated near center-right portrait */}
        <Sparkles
          count={52}
          scale={[11, 8, 4]}
          position={[1.8, 0, 0]}
          size={2.2}
          speed={0.22}
          opacity={0.55}
          color="#f5c451"
          noise={0.9}
        />

        {/* Tier 2: Bright champagne-gold flecks */}
        <Sparkles
          count={36}
          scale={[14, 10, 5]}
          size={1.25}
          speed={0.14}
          opacity={0.38}
          color="#fde68a"
          noise={1.1}
        />

        {/* Tier 3: Subtle deep blue ambient depth particles */}
        <Sparkles
          count={32}
          scale={[16, 12, 7]}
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
