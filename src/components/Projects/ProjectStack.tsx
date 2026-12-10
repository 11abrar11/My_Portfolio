"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X, ArrowRight } from "lucide-react";
import { DEFAULT_GITHUB_URL, PROJECTS, ProjectData } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const CARD_STEP = 286;

function statusClassName(status: ProjectData["status"]): string {
  switch (status) {
    case "Live":
      return "project-status-pill is-live";
    case "Ongoing":
      return "project-status-pill is-ongoing";
    default:
      return "project-status-pill is-completed";
  }
}

export function ProjectStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndexRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectData;
    index: number;
  } | null>(null);

  const lenis = useLenis();

  // Pause/resume Lenis and wire Escape key when Banner Box Modal opens/closes
  useEffect(() => {
    if (!selectedProject) return;

    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [selectedProject, lenis]);

  // Single GSAP ScrollTrigger for desktop (>= 1024px); clean vertical stack below 1024px
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const cards = cardsRef.current.filter(Boolean) as HTMLButtonElement[];
        if (!sectionRef.current || !stageRef.current || cards.length === 0) return;

        const maxIdx = cards.length - 1;
        const proxy = { value: 0 };

        const positionCards = (activeFloat: number) => {
          for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            const offset = i - activeFloat;
            const absOffset = Math.abs(offset);
            const clampedDist = Math.min(1, absOffset);

            const y = offset * CARD_STEP;
            const scale = 1 - clampedDist * 0.06;
            const opacity = absOffset > 2.2 ? 0 : 1 - clampedDist * 0.72;
            const zIndex = 20 - Math.round(absOffset * 5);

            gsap.set(card, {
              y,
              scale,
              opacity,
              zIndex,
              pointerEvents: absOffset > 1.6 ? "none" : "auto",
            });
          }
        };

        positionCards(0);

        const tween = gsap.to(proxy, {
          value: maxIdx,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
          },
          onUpdate: () => {
            positionCards(proxy.value);
            const rounded = Math.max(0, Math.min(maxIdx, Math.round(proxy.value)));
            if (rounded !== lastIndexRef.current) {
              lastIndexRef.current = rounded;
              setActiveIndex(rounded);
            }
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      // Mobile-only (< 1024px) smooth card reveals without changing desktop pinned scrub
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const mobileCards = gsap.utils.toArray<HTMLElement>(
          ".project-mobile-card",
          sectionRef.current
        );
        mobileCards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 26, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const formattedCounter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    PROJECTS.length
  ).padStart(2, "0")}`;

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      {/* Subtle static editorial grid background */}
      <div className="projects-bg" aria-hidden="true" />

      {/* Desktop: GSAP-pinned 100vh stage (NO CSS position: sticky) */}
      <div ref={stageRef} className="projects-stage">
        <div className="projects-stage-inner">
          {/* Top Eyebrow */}
          <div className="projects-top-bar">
            <span className="projects-eyebrow">03 / Selected Engineering Work</span>
            <span className="projects-hint">Scroll to scrub · Click any project for full architecture</span>
          </div>

          {/* 3-Column Desktop Composition */}
          <div className="projects-desktop-grid">
            {/* Left Column: Active Counter, Status & Summary */}
            <div className="projects-left-col">
              <div className="projects-counter">{formattedCounter}</div>

              <div className="projects-meta-row">
                <span className="projects-left-category">{activeProject.category}</span>
                <span className={statusClassName(activeProject.status)}>
                  {activeProject.status}
                </span>
              </div>

              <p className="projects-left-summary">{activeProject.summary}</p>

              <div className="projects-metric-badge">
                <span className="projects-metric-dot" />
                <span>{activeProject.metricBadge}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedProject({ project: activeProject, index: activeIndex })
                }
                className="projects-inspect-btn"
              >
                <span>Open Architecture Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Center Column: Moving Vertical Stack of 12 Thumbnail Showcase Cards */}
            <div className="projects-center-col">
              <div className="projects-deck-viewport">
                {PROJECTS.map((project, i) => (
                  <button
                    key={project.id}
                    type="button"
                    ref={(el) => {
                      cardsRef.current[i] = el;
                    }}
                    onClick={() => setSelectedProject({ project, index: i })}
                    className="project-deck-card text-left"
                    aria-label={`Open details for ${project.title}`}
                  >
                    <div className="project-deck-media">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 580px"
                        className="project-deck-thumb-img"
                        priority={i < 3}
                      />
                      <div className="project-deck-scrim" aria-hidden="true" />
                    </div>

                    <div className="project-deck-card-top">
                      <span className="project-deck-index">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="project-deck-date">{project.date}</span>
                    </div>

                    <div className="project-deck-overlay-footer">
                      <div className="project-deck-caption">
                        <span className="project-deck-category">{project.category}</span>
                        <h3 className="project-deck-title">{project.title}</h3>
                      </div>

                      <div className="project-deck-card-bottom">
                        <div className="project-deck-pills">
                          {project.tech.slice(0, 3).map((t) => (
                            <span key={t} className="project-deck-pill">
                              {t}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="project-deck-pill">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                        <span className="project-deck-open">
                          Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Clean 12-Title Index */}
            <div className="projects-right-col" role="list" aria-label="Project directory">
              {PROJECTS.map((project, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="listitem"
                    onClick={() => setSelectedProject({ project, index: i })}
                    className={`projects-index-item ${isActive ? "is-active" : ""}`}
                  >
                    <span className="projects-index-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="projects-index-title">{project.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile (<= 768px): Unpinned Clean Vertical Stack */}
          <div className="projects-mobile-stack">
            <h2 className="projects-mobile-heading">Selected Engineering Work</h2>
            {PROJECTS.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject({ project, index: i })}
                className="project-mobile-card text-left"
              >
                <div className="project-mobile-thumb">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="project-deck-card-top">
                  <span className="project-deck-index">
                    {String(i + 1).padStart(2, "0")} / 12
                  </span>
                  <span className={statusClassName(project.status)}>{project.status}</span>
                </div>
                <span className="project-deck-category">{project.category}</span>
                <h3 className="project-deck-title">{project.title}</h3>
                <p className="project-deck-summary">{project.summary}</p>
                <div className="project-deck-card-bottom">
                  <span className="projects-mobile-metric">{project.metricBadge}</span>
                  <span className="project-deck-open">
                    Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Banner Box Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="project-modal-backdrop"
            data-lenis-prevent="true"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.project.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="project-modal-box"
              data-lenis-prevent="true"
            >
              {/* Modal Top Bar */}
              <div className="project-modal-header">
                <div className="project-modal-badges">
                  <span className="project-modal-counter">
                    {String(selectedProject.index + 1).padStart(2, "0")} /{" "}
                    {String(PROJECTS.length).padStart(2, "0")}
                  </span>
                  <span className="project-modal-date">
                    {selectedProject.project.date}
                  </span>
                  <span className={statusClassName(selectedProject.project.status)}>
                    {selectedProject.project.status}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="project-modal-close"
                  aria-label="Close project modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="project-modal-body" data-lenis-prevent="true">
                <div className="project-modal-banner">
                  <Image
                    src={selectedProject.project.thumbnail}
                    alt={`${selectedProject.project.title} architecture visual`}
                    fill
                    sizes="(max-width: 820px) 92vw, 720px"
                    className="object-cover"
                  />
                </div>
                <p className="project-modal-category">
                  {selectedProject.project.category}
                </p>
                <h3 id="project-modal-title" className="project-modal-title">
                  {selectedProject.project.title}
                </h3>

                <p className="project-modal-overview">
                  {selectedProject.project.overview}
                </p>

                {/* Verified Metrics */}
                <div className="project-modal-metrics-grid">
                  {selectedProject.project.metrics.map((metric) => (
                    <div key={metric.label} className="project-modal-metric-card">
                      <span className="project-modal-metric-label">{metric.label}</span>
                      <span className="project-modal-metric-detail">
                        {metric.detail}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 4-Node Horizontal Architecture Diagram */}
                <div className="project-modal-arch-section">
                  <span className="project-modal-section-label">
                    System Architecture Flow
                  </span>
                  <div className="project-modal-arch-row">
                    {selectedProject.project.archNodes.map((node, ni) => (
                      <div key={node} className="project-modal-arch-item">
                        <div className="project-modal-arch-node">{node}</div>
                        {ni < selectedProject.project.archNodes.length - 1 && (
                          <ArrowRight className="project-modal-arch-arrow" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="project-modal-tech-section">
                  <span className="project-modal-section-label">Tech Stack</span>
                  <div className="project-modal-tech-list">
                    {selectedProject.project.tech.map((t) => (
                      <span key={t} className="project-modal-tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="project-modal-footer">
                <a
                  href={selectedProject.project.githubUrl ?? DEFAULT_GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal-link-secondary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  <span>GitHub</span>
                </a>

                {selectedProject.project.liveUrl && (
                  <a
                    href={selectedProject.project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-modal-link-primary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
