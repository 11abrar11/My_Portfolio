"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(
          [
            particlesRef.current,
            lightingRef.current,
            portraitRef.current,
            roleRef.current,
            taglineRef.current,
            buttonsRef.current,
            ...nameLineRefs.current,
          ],
          { opacity: 1, y: 0, scale: 1, clearProps: "clipPath" }
        );
        return;
      }

      gsap.set([roleRef.current, taglineRef.current, buttonsRef.current], { y: 14 });
      gsap.set(nameLineRefs.current, {
        y: 64,
        clipPath: "inset(100% -50% -50% -50%)",
      });
      gsap.set(portraitRef.current, { y: 12, scale: 0.96 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(particlesRef.current, {
        opacity: 1,
        duration: 1.25,
        ease: "power1.inOut",
      });

      tl.to(
        lightingRef.current,
        { opacity: 1, duration: 1.35, ease: "power2.inOut" },
        "-=0.95"
      );

      tl.to(
        portraitRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power2.out",
        },
        "-=1.05"
      );

      tl.to(
        roleRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
        "-=0.8"
      );

      tl.to(
        nameLineRefs.current,
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(-50% -50% -50% -50%)",
          duration: 0.8,
          stagger: 0.13,
          ease: "power4.out",
        },
        "-=0.45"
      );

      tl.to(
        taglineRef.current,
        { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
        "-=0.35"
      );

      tl.to(
        buttonsRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
        "-=0.35"
      );
    },
    { scope: containerRef }
  );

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
      <div
        ref={particlesRef}
        className="hero-intro-hidden absolute inset-0 z-[1] pointer-events-none"
      >
        <HeroParticles />
      </div>

      {/* Layer 3: Portrait lighting halo */}
      <div ref={lightingRef} className="hero-intro-hidden hero-portrait-lighting-halo" />

      {/* Main layout */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 pt-24 pb-16 lg:pt-14 lg:pb-16 h-full min-h-screen flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_52%] gap-10 lg:gap-8 items-center">
          {/* Left column: Typography */}
          <div className="flex flex-col justify-center space-y-5">
            <div ref={roleRef} className="hero-intro-hidden">
              <span className="hero-role-pill">AI &amp; Software Engineer</span>
            </div>

            <h1 className="hero-name-group leading-none space-y-1">
              <span className="hero-name-line-wrap block relative z-10">
                <span
                  ref={(el) => {
                    nameLineRefs.current[0] = el;
                  }}
                  className="hero-intro-hidden block font-heading font-bold tracking-tight text-white/95 hero-name-size"
                >
                  Mohammed
                </span>
              </span>

              <span className="hero-name-line-wrap block relative z-20">
                <span
                  ref={(el) => {
                    nameLineRefs.current[1] = el;
                  }}
                  className="hero-intro-hidden block font-signature hero-name-abrar hero-name-size-abrar"
                >
                  Abrar
                </span>
              </span>

              <span className="hero-name-line-wrap block relative z-10">
                <span
                  ref={(el) => {
                    nameLineRefs.current[2] = el;
                  }}
                  className="hero-intro-hidden block font-heading font-bold tracking-tight text-white/95 hero-name-size"
                >
                  Hussain
                </span>
              </span>
            </h1>

            <p
              ref={taglineRef}
              className="hero-intro-hidden text-[14.5px] sm:text-[15.5px] text-slate-300/90 max-w-[440px] leading-[1.7] font-sans tracking-[0.008em]"
            >
              Building end-to-end AI products from PRD to live deployment—combining product engineering, full-stack systems, and LLM orchestration.
            </p>

            {/* Primary CTA: Explore Projects */}
            <div ref={buttonsRef} className="hero-intro-hidden flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                onClick={handleExploreProjects}
                className="hero-btn hero-btn-explore group flex items-center justify-center decoration-transparent"
              >
                <span className="hero-btn-sheen" aria-hidden="true" />
                <span className="relative z-10">Explore Projects</span>
                <ArrowRight className="hero-btn-arrow relative z-10 ml-2.5 h-[15px] w-[15px]" />
              </a>
            </div>
          </div>

          {/* Right column: Portrait with RAF-driven parallax */}
          <div
            ref={portraitRef}
            className="hero-intro-hidden flex items-center justify-center lg:justify-end"
          >
            <div ref={parallaxRef} className="hero-parallax-wrap w-full">
              <HeroPortrait />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
