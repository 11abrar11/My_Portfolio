"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import { ArrowRight, Download } from "lucide-react";
import { useLenis } from "lenis/react";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { HeroPortrait } from "./HeroPortrait";

const HeroParticles = dynamic(() => import("./Hero3D"), { ssr: false });

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const nameLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const lightingRef = useRef<HTMLDivElement>(null);

  const lenis = useLenis();
  useMouseParallax(parallaxRef, 0.4, 15);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([portraitRef.current, roleRef.current, taglineRef.current, buttonsRef.current], {
        opacity: 0,
      });
      gsap.set([roleRef.current, taglineRef.current], { y: 14 });
      gsap.set(nameLineRefs.current, { opacity: 0, y: 64 });
      gsap.set(lightingRef.current, { opacity: 0 });
      gsap.set(particlesRef.current, { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(particlesRef.current, {
        opacity: 1,
        duration: 1.4,
        ease: "power1.inOut",
      });

      tl.to(
        lightingRef.current,
        { opacity: 1, duration: 1.5, ease: "power2.inOut" },
        "-=1.0"
      );

      tl.to(
        portraitRef.current,
        {
          opacity: 1,
          duration: 1.15,
          ease: "power2.out",
        },
        "-=1.1"
      );

      tl.to(
        roleRef.current,
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.85"
      );

      tl.fromTo(
        nameLineRefs.current,
        {
          opacity: 0,
          y: 64,
          clipPath: "inset(100% -50% -50% -50%)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(-50% -50% -50% -50%)",
          duration: 0.85,
          stagger: 0.14,
          ease: "power4.out",
        },
        "-=0.5"
      );

      tl.to(
        taglineRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.35"
      );

      tl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.35"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleExploreProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="hero-section relative w-full min-h-screen bg-[#050507] text-white overflow-hidden flex items-center"
    >
      {/* Layer 0: Architectural square hairline grid */}
      <div className="hero-square-grid" />

      {/* Layer 1: Atmospheric depth + golden sparkle glow */}
      <div className="hero-depth-radial" />

      {/* Layer 2: R3F golden + blue ambient sparkles */}
      <div ref={particlesRef} className="absolute inset-0 z-[1] pointer-events-none">
        <HeroParticles />
      </div>

      {/* Layer 3: Portrait lighting halo */}
      <div ref={lightingRef} className="hero-portrait-lighting-halo" />

      {/* Main layout */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 pt-24 pb-16 lg:pt-14 lg:pb-16 h-full min-h-screen flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_52%] gap-10 lg:gap-8 items-center">
          {/* Left column: Typography */}
          <div className="flex flex-col justify-center space-y-5">
            <div ref={roleRef}>
              <span className="hero-role-pill">AI &amp; Software Engineer</span>
            </div>

            <h1 className="hero-name-group leading-none space-y-1">
              <span className="hero-name-line-wrap block relative z-10">
                <span
                  ref={(el) => {
                    nameLineRefs.current[0] = el;
                  }}
                  className="block font-heading font-bold tracking-tight text-white/95 hero-name-size"
                >
                  Mohammed
                </span>
              </span>

              <span className="hero-name-line-wrap block relative z-20">
                <span
                  ref={(el) => {
                    nameLineRefs.current[1] = el;
                  }}
                  className="block font-signature hero-name-abrar hero-name-size-abrar"
                >
                  Abrar
                </span>
              </span>

              <span className="hero-name-line-wrap block relative z-10">
                <span
                  ref={(el) => {
                    nameLineRefs.current[2] = el;
                  }}
                  className="block font-heading font-bold tracking-tight text-white/95 hero-name-size"
                >
                  Hussain
                </span>
              </span>
            </h1>

            <p
              ref={taglineRef}
              className="text-[14.5px] sm:text-[15.5px] text-slate-300/90 max-w-[440px] leading-[1.7] font-sans tracking-[0.008em]"
            >
              Building end-to-end AI products from PRD to live deployment—combining product engineering, full-stack systems, and LLM orchestration.
            </p>

            {/* Dual CTAs: Explore Projects + Download Resume */}
            <div ref={buttonsRef} className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                onClick={handleExploreProjects}
                className="hero-btn hero-btn-explore group flex items-center justify-center decoration-transparent"
              >
                <span className="relative z-10">Explore Projects</span>
                <ArrowRight className="relative z-10 ml-2 h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-[4px]" />
              </a>

              <a
                href="/Mohammed_Abrar_Hussain_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hero-btn hero-btn-secondary group flex items-center justify-center decoration-transparent"
              >
                <span className="relative z-10">Download Resume</span>
                <Download className="relative z-10 ml-2 h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-y-[2px]" />
              </a>
            </div>
          </div>

          {/* Right column: Portrait with RAF-driven parallax */}
          <div ref={portraitRef} className="flex items-center justify-center lg:justify-end">
            <div ref={parallaxRef} className="hero-parallax-wrap w-full">
              <HeroPortrait />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
