"use client";

import Image from "next/image";

export function HeroPortrait() {
  return (
    <div className="hero-portrait-outer">
      {/* Golden + blue volumetric backdrop glows */}
      <div className="hp-glow-gold" />
      <div className="hp-glow-primary" />
      <div className="hp-rim-gold" />
      <div className="hp-edge-ring" />

      {/* Portrait image */}
      <div className="hp-image-wrap">
        <Image
          src="/me.png"
          alt="Mohammed Abrar Hussain — AI & Software Engineer"
          width={700}
          height={840}
          priority
          draggable={false}
          className="hp-image"
        />
      </div>
    </div>
  );
}
